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

export async function getMarkdownFiles(
  baseUrl: string,
  pairChildren?: RouteTree[],
): Promise<string[] | { routeTree: RouteTree[]; files: string[] }> {
  const state = appState.getState();

  const files = await fs.readdir(baseUrl, { withFileTypes: true });
  const routeTree = pairChildren || [];

  const promises = [];
  for (const file of files) {
    const filePath = path.join(baseUrl, file.name);
    if (
      state.shouldIgnore(filePath.slice(state.options.directory.length)) ||
      filePath === state.finalConfig.publicPath
    )
      continue;

    if (file.isDirectory()) {
      const isGrouper = file.name.startsWith("(") && file.name.endsWith(")");

      const dirPair: RouteTree = {
        label: isGrouper ? file.name.slice(1, -1) : file.name,
        children: [],
        pathSegment: file.name,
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
        pathSegment: file.name,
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

export function getRouteFromPath(sourcePath: string): string {
  const pathSegments = sourcePath.split("/").filter((segment) => !!segment);

  const routeTree: RouteTree = {
    label: "dummy",
    pathSegment: "",
    children: [],
  };

  let currentNode = routeTree;

  pathSegments.forEach((segment, i) => {
    currentNode.children!.push({
      label: segment,
      pathSegment: segment,
      children: i === pathSegments.length - 1 ? null : [],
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
    route.pathSegment = getPath(cleanName(route.pathSegment))
      .slice((state.finalConfig.baseRoute || "/").length) // slicing cuz getpath returns baseroute prefixed and we don't want that in segments
      .replaceAll("/", "");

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
 * limitation of this one(cuz i forgot to mention and it costed me my good minutes) -
 * - can't replace an "index.md"
 * - includes a prefixed baseRoute(which is expected and is not a limitation but a characteristic)
 *
 *
 *
 * lemme sort the fk out fo this -
 * - it is doing full-fledged path parsing cuz it us used in one place(parseMD i believe) for that fucking purpose
 * - it is used for path segment parsing cuz
 *    - it's just good at replacing .md thingies
 *    - trims indices from paths(and segments if any)
 *    - filters wrapper segments from path.
 *    - slugifies the segments
 */
export function getPath(filepath: string): string {
  const state = appState.getState();

  let transformedPath = filepath
    .replace(state.options.directory, "")
    .replace(/\\/g, "/")
    .replace(/\/index.md$/, "")
    .replace(/\.md$/, "");

  if (state.finalConfig.trimIndexFromPath) {
    transformedPath = trimIndexFromPath(transformedPath);
  }

  return path.join(
    state.finalConfig.baseRoute || "/",
    slugify(transformedPath)
      .split("/")
      .filter((s) => !(s.startsWith("(") && s.endsWith(")")))
      .join("/") || "/",
  );
}
