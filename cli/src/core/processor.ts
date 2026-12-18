import { appState, routeState } from "@/lib/context.js";
import {
  cacheBoundary,
  getIdentifier,
  getTitleFromPath,
  slugifyText,
  traverseRecursive,
} from "@/utils/index.js";
import type { SearchIndexPage, Route } from "@shared/index.js";
import constants from "@shared/constants.json" with { type: "json" };
import Token from "markdown-it/lib/token.mjs";
import fs from "fs/promises";
import { unescapeAll } from "markdown-it/lib/common/utils.mjs";

const DataAttributes = constants.DataAttributes;

export async function parseMD(
  filepath: string,
): Promise<{ searchIndex: SearchIndexPage; route: Route }> {
  const state = appState.getState();
  const rState = routeState.getState();

  const path = rState.files[filepath.slice(state.options.directory.length)];

  const tokens = state.mdParser.parse(await fs.readFile(filepath, "utf-8"), {});

  const { tokens: processedTokens, searchIndex } = await processTokens(tokens, {
    searchIndex: {
      title: getTitleFromPath(filepath),
      route: path,
      sections: [
        {
          title: "",
          anchor: "",
          preview: "",
          keywords: [],
        },
      ],
    },
  });

  const content = state.mdParser.renderer.render(processedTokens, state.mdParser.options, {});

  return {
    route: {
      path,
      content,
      identifier: getIdentifier(), //? a randomass string which is guaranteed to be unique
    },
    searchIndex,
  };
}

enum Concern {
  Keyword,
  Heading,
  None,
}

interface ProcessorState {
  searchIndex: SearchIndexPage;
  concern: Concern;
  keywordDepth: number;
  tokens: Token[];
  currentTokenIndex?: number;
}

const processors: Record<
  Token["type"],
  (token: Token, state: ProcessorState) => void
> = {
  text: processText,
  heading_open: processHeadingOpen,
  heading_close: processHeadingClose,
  link_open: processLinkOpen,
  // fence: processFence,
  code_inline: processCodeInline,
  em_open: processKeywordOpen,
  strong_open: processKeywordOpen,
  em_close: processKeywordClose,
  strong_close: processKeywordClose,
  async image(token, _) {
    const astate = appState.getState();
    const getPublicAssets = cacheBoundary<
      Promise<Set<string>>,
      string | undefined
    >(async (publicPath) => {
      const publicAssets: Set<string> = new Set();
      if (!publicPath) return publicAssets;

      await traverseRecursive(publicPath, async (item) => {
        publicAssets.add(item.slice(publicPath!.length));
      });

      return publicAssets;
    });

    return processImage(
      token,
      await getPublicAssets(astate.finalConfig.publicPath),
    );
  },
  inline: async (token, state) => {
    if (token.children && token.children.length)
      await processTokens(token.children, { ...state, tokens: token.children });
  },
};

/**
 * @param initialState Only used for recursive calls, to pass in the search index that is being built up. Make sure to pass the "same tokens" for both the token param and the token field in state, state tokens will be the final values.
 */
async function processTokens(
  tokens: Token[],
  initialState?: Partial<ProcessorState>,
): Promise<{
  tokens: Token[];
  searchIndex: SearchIndexPage;
}> {
  const processorState: ProcessorState = {
    searchIndex: {
      route: "",
      title: "",
      sections: [
        {
          title: "",
          anchor: "",
          preview: "",
          keywords: [],
        },
      ],
    },
    tokens,
    keywordDepth: 0,
    concern: Concern.None,
    ...initialState,
  };

  async function processor(tokens: Token[]) {
    processorState.keywordDepth = 0;

    const promises = [];

    for (
      processorState.currentTokenIndex = 0;
      processorState.currentTokenIndex < tokens.length;
      processorState.currentTokenIndex++
    ) {
      const token: Token = tokens[processorState.currentTokenIndex];

      promises.push(processors[token.type]?.(token, processorState));
    }

    await Promise.all(promises);
  }

  await processor(tokens);

  return { tokens, searchIndex: processorState.searchIndex };
}

function processText(token: Token, state: ProcessorState) {
  const lastSection =
    state.searchIndex.sections[state.searchIndex.sections.length - 1];
  if (state.concern === Concern.Heading) {
    lastSection.title += token.content;
    return;
  }
  if (state.concern === Concern.Keyword) {
    token.content
      .split(" ")
      .forEach((word) => word && lastSection.keywords.push(word));
  }
  if (lastSection.preview.length < 250) {
    lastSection.preview += token.content;
    lastSection.preview = lastSection.preview.slice(0, 250);
  }
}

async function processHeadingOpen(token: Token, state: ProcessorState) {
  const headingToken = state.tokens[state.currentTokenIndex! + 1];

  if (headingToken && headingToken.type === "inline") {
    state.concern = Concern.Heading;
    const headingText = headingToken.content;
    const slugifiedHeading = slugifyText(headingText);

    token.attrSet("id", slugifiedHeading);

    const linkOpen = new Token("link_open", "a", 1);
    linkOpen.attrSet("href", `#${slugifiedHeading}`);
    linkOpen.attrSet("class", "heading-anchor");

    const linkClose = new Token("link_close", "a", -1);

    const existingChildren = headingToken.children || [];
    headingToken.children = [linkOpen, ...existingChildren, linkClose];

    state.searchIndex.sections.push({
      title: "", //? Will be populated automatically by following recursive call
      anchor: slugifiedHeading,
      preview: "",
      keywords: [],
    });
  }
}

function processHeadingClose(_: Token, state: ProcessorState) {
  state.concern = Concern.None;
}

function processLinkOpen(token: Token, _: ProcessorState) {
  const hrefAttr = token.attrGet("href");
  const rState = routeState.getState();

  if (!hrefAttr) return;

  const pathname = hrefAttr.split(/[?#]/)[0];

  if (
    pathname.endsWith(".md") &&
    !hrefAttr.startsWith("http://") &&
    !hrefAttr.startsWith("https://") &&
    !hrefAttr.startsWith("//")
  ) {
    const toSearch = pathname.replaceAll("%20", " ");

    if (!(toSearch in rState.files)) {
      token.attrPush([DataAttributes.DATA_INVALID_REFERENCE, pathname]);
      token.attrSet("href", "#");
    } else {
      const newHref = rState.files[toSearch] + hrefAttr.slice(pathname.length);
      token.attrSet("href", newHref);
    }
  }
}

// function processFence(token: Token, state: ProcessorState) {
//   const rawInfo = token.info || '';
//   const info = unescapeAll(rawInfo).trim();
//   const [lang = '', ...rest] = info.split(/\s+/);
//   const meta = rest.join(' ');

  
// }

function processCodeInline(token: Token, state: ProcessorState) {
  const codeContent = token.content;
  if (!codeContent) return;
  const lastSection =
    state.searchIndex.sections[state.searchIndex.sections.length - 1];
  if (state.concern === Concern.Heading) {
    lastSection.title += codeContent;
    return;
  }
  codeContent
    .split(" ")
    .forEach((word) => word && lastSection.keywords.push(word));
}

function processKeywordOpen(_: Token, state: ProcessorState) {
  state.concern =
    state.concern === Concern.None ? Concern.Keyword : state.concern;
  state.keywordDepth++;
}

function processKeywordClose(_: Token, state: ProcessorState) {
  if (!--state.keywordDepth)
    state.concern =
      state.concern === Concern.Keyword ? Concern.None : state.concern;
}

function processImage(token: Token, publicAssets: Set<string>) {
  const srcAttr = token.attrGet("src");

  if (!srcAttr || !publicAssets.has(srcAttr)) {
    token.attrPush([DataAttributes.DATA_INVALID_SOURCE, srcAttr || "null"]);
  }
}
