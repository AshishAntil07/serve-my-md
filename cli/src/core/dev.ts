import { appState } from "@/lib/context.js";
import type { DevArgs, VirtualFileRegistry } from "@/types/index.js";
import { createServer, IncomingMessage, ServerResponse } from "http";
import { WebSocketServer } from "ws";
import { watch } from "chokidar";
import { buildSite } from "./build.js";
import path from "path";
import { logger } from "@/lib/index.js";
import { DIST_DIRNAME, distDir } from "@/constants.js";
import { traverseRecursive } from "@/utils/index.js";
import { existsSync, readFileSync } from "fs";
import mime from "mime-types";

const wsInjection = `<script>
(() => {
  const protocol = location.protocol === "https:" ? "wss:" : "ws:";
  const url = \`\${protocol}//\${location.host}\`;

  function connect() {
    const ws = new WebSocket(url);

    ws.addEventListener("message", ({ data }) => {
      if (data === "reload") {
        document.getElementById("invalidateStore")?.click();
      }
    });

    ws.addEventListener("close", () => {
      setTimeout(connect, 1000);
    });

    ws.addEventListener("error", () => {
      ws.close();
    });
  }

  connect();
})();
</script>`;

function injectWsInjection(content: Buffer | string): Buffer | string {
  const isBuffer = Buffer.isBuffer(content);
  const html = isBuffer ? content.toString("utf8") : content;

  const headCloseIndex = html.toLowerCase().lastIndexOf("</head>");
  if (headCloseIndex !== -1) {
    const injected =
      html.slice(0, headCloseIndex) + wsInjection + html.slice(headCloseIndex);

    return isBuffer ? Buffer.from(injected, "utf8") : injected;
  }

  const headOpenMatch = /<head[^>]*>/i.exec(html);
  if (headOpenMatch) {
    const index = headOpenMatch.index + headOpenMatch[0].length;
    const injected = html.slice(0, index) + wsInjection + html.slice(index);

    return isBuffer ? Buffer.from(injected, "utf8") : injected;
  }

  const injected = wsInjection + html;
  return isBuffer ? Buffer.from(injected, "utf8") : injected;
}

export default async function dev(): Promise<void> {
  const state = appState.getState();
  const { directory, port } = state.options as DevArgs;

  const virtualFileRegistry: VirtualFileRegistry = new Map();

  const server = createServer(devHandler({ virtualFileRegistry }));
  const wss = new WebSocketServer({ server });

  const watcher = watch(directory, {
    ignored: state.shouldIgnore,
    ignoreInitial: true,
  });

  // initial population
  await buildVirtualFileRegistry(directory, state, virtualFileRegistry);
  logger.log(
    `Registry keys: ${Array.from(virtualFileRegistry.keys()).sort().join("\n")}`,
    "info",
  );

  let timeout: ReturnType<typeof setTimeout>;

  watcher.on("all", (_event, _path) => {
    clearTimeout(timeout);

    timeout = setTimeout(async () => {
      virtualFileRegistry.clear();
      await buildVirtualFileRegistry(directory, state, virtualFileRegistry);

      wss.clients.forEach((client) => {
        if (client.readyState === client.OPEN) {
          client.send("reload");
        }
      });
    }, 300);
  });

  server.listen(port, () => {
    console.log(`Development server running at http://localhost:${port}`);
  });

  return Promise.resolve();
}

async function buildVirtualFileRegistry(
  directory: string,
  state: ReturnType<typeof appState.getState>,
  virtualFileRegistry: VirtualFileRegistry,
): Promise<VirtualFileRegistry> {
  const targetDist = path.join(
    directory,
    state.finalConfig.outDir || DIST_DIRNAME,
  );

  if (state.finalConfig.publicPath) {
    if (!existsSync(state.finalConfig.publicPath)) {
      logger.log(
        `Public directory ${state.finalConfig.publicPath} does not exist. Skipping public file registration.`,
        "warn",
      );
    } else {
      logger.log(
        `Registering public files from ${state.finalConfig.publicPath}`,
        "info",
      );
    }

    await traverseRecursive(state.finalConfig.publicPath, async (filePath) => {
      const relativePath = path.relative(
        state.finalConfig.publicPath!,
        filePath,
      );
      const virtualPath = path.join(
        state.finalConfig.baseRoute || "/",
        relativePath,
      );

      const contentType = mime.lookup(filePath) || "application/octet-stream";

      virtualFileRegistry.set(virtualPath, {
        content: () => {
          const buffer: Buffer = readFileSync(filePath);
          const value = {
            content: buffer,
            contentType,
          };

          // store shit if it's less than 10MB, otherwise just serve it from disk
          if (buffer.byteLength / (1024 * 1024) < 10) {
            virtualFileRegistry.set(virtualPath, value);
          }

          return value;
        },
        contentType,
      });
    });
  }

  await buildSite(
    { directory, interactive: false },
    state,
    async (filePath, content, contentType) => {
      virtualFileRegistry.set(
        path.join("/", path.relative(targetDist, filePath)),
        { content, contentType },
      );
    },
  );

  //traverses the web dist dir for the assets(css and js) that the site requests
  await traverseRecursive(distDir, async (filePath) => {
    const relativePath = path.relative(distDir, filePath);
    const virtualPath = path.join(
      state.finalConfig.baseRoute || "/",
      relativePath,
    );

    const contentType = mime.lookup(filePath) || "application/octet-stream";

    virtualFileRegistry.set(virtualPath, {
      content: () => {
        const buffer: Buffer = readFileSync(filePath);
        const value = {
          content: buffer,
          contentType,
        };

        if (buffer.byteLength / (1024 * 1024) < 10) {
          virtualFileRegistry.set(virtualPath, value);
        }

        return value;
      },
      contentType,
    });
  });

  return virtualFileRegistry;
}

function devHandler(context: { virtualFileRegistry: VirtualFileRegistry }) {
  const { virtualFileRegistry } = context;
  const state = appState.getState();
  const baseUrl = state.finalConfig.baseRoute || "/";

  return (
    req: IncomingMessage,
    res: ServerResponse<IncomingMessage> & {
      req: IncomingMessage;
    },
  ) => {
    if (!req.url) {
      res.writeHead(400, { "Content-Type": "text/plain" });
      res.end("400 Bad Request: Missing URL");
      return;
    }

    logger.log(`Incoming request: ${req.url}`, "info");

    if (!req.url.startsWith(baseUrl)) {
      logger.log(
        `Redirecting request for ${req.url} to ${path.join(baseUrl, req.url)}`,
        "warn",
      );
      res.writeHead(301, {
        "Content-Type": "text/plain",
        Location: path.join(baseUrl, req.url),
      });
      res.end("Site's baseRoute is set to " + baseUrl);
      return;
    }

    // const relativeRequestUrl = req.url.slice(baseUrl.length) || "/";
    const relativeRequestUrl = req.url;

    const possibleFilePaths = [
      relativeRequestUrl,
      relativeRequestUrl + ".html",
      path.join(relativeRequestUrl, "index.html"),
    ];

    logger.log(`Resolved file paths: ${possibleFilePaths.join(", ")}`, "info");

    const matchedFilePath = possibleFilePaths.find((filePath) => {
      if (virtualFileRegistry.has(filePath)) return true;
    });
    const registryValue = matchedFilePath
      ? virtualFileRegistry.get(matchedFilePath)
      : undefined;

    if (registryValue && matchedFilePath!) {
      const contentType =
        mime.lookup(matchedFilePath) ||
        registryValue.contentType ||
        "application/octet-stream";

      res.setHeader("Content-Type", contentType);

      const isHtml =
        contentType.startsWith("text/html") ||
        /\.html?$/i.test(matchedFilePath);

      if (registryValue.content instanceof Function) {
        const value = registryValue.content();
        const content = value.content;
        res.end(
          isHtml && !(content instanceof Function)
            ? injectWsInjection(content)
            : content,
        );
      } else {
        res.end(
          isHtml
            ? injectWsInjection(registryValue.content)
            : registryValue.content,
        );
      }

      return;
    }

    res.writeHead(404, {
      "Content-Type": "text/plain",
      "cache-control": "no-cache",
    });
    res.end("404 Not Found");
  };
}
