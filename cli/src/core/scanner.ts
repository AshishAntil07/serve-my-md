import type { RouteTree } from "@shared/index.js";
import fs from "fs/promises";
import { appState } from "@/lib/context.js";
import path from "path";
import {
  makeRoutesOfNestedPaths,
  cleanName,
  trimIndexFromPath,
  slugify,
} from "@/utils/index.js";

/**
 * this `prefixUrl` is not `state.finalConfig.baseRoute`, these are different. baseUrl is just the preluding cumulated path reaching up to the current file/folder.
 */
export async function getMarkdownFiles(
  prefixUrl: string,
  pairChildren?: RouteTree[],
): Promise<string[] | { routeTree: RouteTree[]; files: string[] }> {
  const state = appState.getState();

  const files = await fs.readdir(prefixUrl, { withFileTypes: true });
  const routeTree = pairChildren || [];

  const promises = [];
  for (const file of files) {
    const filePath = path.join(prefixUrl, file.name);
    const relativePath = path.relative(state.options.directory, filePath);
    
    if (
      state.shouldIgnore(relativePath) ||
      filePath === state.finalConfig.publicPath
    )
      continue;

    if (file.isDirectory()) {
      const isGrouper = file.name.startsWith("(") && file.name.endsWith(")");

      const dirPair: RouteTree = {
        label: isGrouper ? file.name.slice(1, -1) : file.name,
        children: [],
        path: relativePath,
        isGrouper,
      };
      routeTree.push(dirPair);
      promises.push(
        getMarkdownFiles(filePath, dirPair.children as RouteTree[]),
      );
    } else if (file.name.endsWith(".md")) {
      routeTree.push({
        label: file.name,
        children: null,
        isIndex: file.name === "index.md",
        path: relativePath,
      });
      promises.push(Promise.resolve([filePath]));
    }
  }

  if (state.finalConfig.sortRoutes)
    routeTree.sort((a, b) => {
      if (a.label === "index.md") return -1;
      if (b.label === "index.md") return 1;

      if (a.isGrouper && !b.isGrouper) return 1;
      if (b.isGrouper && !a.isGrouper) return -1;

      return a.label.localeCompare(b.label);
    });

  const filess = (await Promise.all(promises)).flat() as string[];

  return pairChildren ? filess : { routeTree, files: filess };
}

// getPath does the same thing, this diffes in a way that it doesn't prepend the baseRoute.
export function getRouteFromPath(sourcePath: string): string {
  const pathSegments = sourcePath.split("/").filter((segment) => !!segment);

  const routeTree: RouteTree = {
    label: "dummy",
    path: "",
    children: [],
  };

  let currentNode = routeTree;

  pathSegments.forEach((segment, i) => {
    currentNode.children!.push({
      label: segment,
      path: pathSegments.slice(0, i+1).join("/"),
      children: i === pathSegments.length - 1 ? null : [],
      isGrouper: segment.startsWith("(") && segment.endsWith(")"),
      isIndex: segment === "index.md"
    });
    currentNode = currentNode.children![0];
  });

  cleanNestedPaths(routeTree.children!);

  return makeRoutesOfNestedPaths(routeTree.children!).at(-1)!;
}

export function cleanNestedPaths(routeTree: RouteTree[]): void {
  const state = appState.getState();

  for (const route of routeTree) {
    if (state.finalConfig.trimIndexFromPath) {
      route.label = trimIndexFromPath(route.label);
    }
    route.label = cleanName(route.label);
    route.path = getPath(route.path);

    if (route.children) {
      cleanNestedPaths(route.children);
      if (
        route.children?.length === 1 &&
        ["", "index.md"].includes(route.children?.[0]?.label)
      ) {
        route.children = null;
      }
    }
  }
}

/**
 * if you want a full-fledged final output route/path string use `getRouteFromPath` instead.
 *
 * lemme sort the fk out fo this -
 * - it is doing full-fledged path parsing cuz it us used at places(parseMD and processLinkOpen) for that fucking purpose
 * - it is used for path segment parsing cuz
 *    - it's just good at replacing .md thingies
 *    - trims indices from paths(and segments if any)
 *    - filters wrapper segments from path.
 *    - slugifies the segments
 *    - basically does everything for the pathification of the string/segment/whatever. can be used directly, and that's a todo.
 */
export function getPath(filepath: string): string {
  const state = appState.getState();

  let transformedPath = (
    state.finalConfig.trimIndexFromPath ? trimIndexFromPath(filepath) : filepath
  ).replace(/\\/g, "/");

  if (!transformedPath.startsWith("/")) transformedPath = "/" + transformedPath;

  transformedPath = transformedPath
    .replace(state.options.directory, "")
    .replace(/\/index.md$/, "")
    .replace(/\.md$/, "");

  return path.join(
    state.finalConfig.baseRoute || "/",
    slugify(transformedPath)
      .split("/")
      .filter((s) => !(s.startsWith("(") && s.endsWith(")")))
      .join("/") || "/",
  );
}
