import { execFileSync } from "child_process";
import {
  copyFileSync,
  existsSync,
  mkdirSync,
  readdirSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from "fs";
import path from "path";
import { fileURLToPath } from "url";

export const __dirname = path.dirname(fileURLToPath(import.meta.url));

export const TESTS_DIR = path.join(__dirname, "..");
export const FIXTURES_DIR = path.join(TESTS_DIR, "fixtures", "md");
export const ROOT_DIR = path.join(TESTS_DIR, "..", "..");
export const BIN_PATH = path.join(ROOT_DIR, "bin", "index.js");

export const EXPECTED_DIRNAME = ".expect";
export const ROUTES_SNAPSHOT = path.join("page_data", "routes.json");

/** Heavy fixtures kept for metrics/stress runs only. */
export const SKIP_FIXTURES = new Set<string>(["mostly"]);

/** Directories containing build tooling output that is not deterministic. */
const EXCLUDED_DIRS = new Set(["assets"]);

type SmmConfig = {
  outDir?: string;
  baseRoute?: string;
};

type RegistryEntry = {
  path: string;
  identifier: string;
};

export function getFixtureDirs(): string[] {
  return readdirSync(FIXTURES_DIR, { withFileTypes: true })
    .filter((entry) => entry.isDirectory() && !entry.name.startsWith("."))
    .map((entry) => entry.name)
    .filter((name) => !SKIP_FIXTURES.has(name))
    .sort();
}

export function readSmmConfig(fixtureDir: string): SmmConfig {
  const configPath = path.join(fixtureDir, "smm.config.json");

  if (!existsSync(configPath)) return {};

  return JSON.parse(readFileSync(configPath, "utf-8")) as SmmConfig;
}

export function getOutputRoot(fixtureDir: string): string {
  const config = readSmmConfig(fixtureDir);

  return path.join(
    fixtureDir,
    config.outDir || "dist",
    config.baseRoute || "/",
  );
}

export function getExpectedDir(fixtureDir: string): string {
  return path.join(fixtureDir, EXPECTED_DIRNAME);
}

/**
 * Files whose names depend on the order concurrent parses finish. They are
 * compared through the normalized routes snapshot instead of by path.
 */
function isVolatileRouteFile(relativePath: string): boolean {
  const normalized = relativePath.split(path.sep).join("/");

  return (
    normalized === "page_data/registry.json" ||
    normalized.startsWith("page_data/routes/")
  );
}

function isRoutesSnapshot(relativePath: string): boolean {
  return relativePath === ROUTES_SNAPSHOT;
}

function listFiles(
  root: string,
  skip: (relativePath: string) => boolean = () => false,
  relativePath = "",
): string[] {
  const directory = path.join(root, relativePath);

  return readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const relative = path.join(relativePath, entry.name);

    if (entry.isDirectory()) {
      if (EXCLUDED_DIRS.has(entry.name)) return [];

      return listFiles(root, skip, relative);
    }

    if (!entry.isFile()) return [];

    // Source maps are emitted by Vite alongside its assets.
    if (entry.name.endsWith(".map")) return [];
    if (skip(relative)) return [];

    return [relative];
  });
}

function readNormalizedRoutes(outputRoot: string): unknown[] {
  const pageData = path.join(outputRoot, "page_data");
  const registryPath = path.join(pageData, "registry.json");
  const routesDir = path.join(pageData, "routes");
  const registry = JSON.parse(
    readFileSync(registryPath, "utf-8"),
  ) as RegistryEntry[];

  const routeFiles = existsSync(routesDir) ? readdirSync(routesDir) : [];

  if (routeFiles.length !== registry.length) {
    throw new Error(
      `expected ${registry.length} route files but found ${routeFiles.length}`,
    );
  }

  return registry
    .map((entry) => {
      const routePath = path.join(routesDir, `${entry.identifier}.json`);

      if (!existsSync(routePath)) {
        throw new Error(
          `registry references missing route file "${entry.identifier}.json"`,
        );
      }

      const route = JSON.parse(readFileSync(routePath, "utf-8")) as Record<
        string,
        unknown
      >;

      // Identifiers are assigned by whichever parse resolves first, so they
      // are not stable between runs.
      delete route.identifier;

      return route;
    })
    .sort((a, b) => {
      const byPath = String(a.path).localeCompare(String(b.path));

      return byPath !== 0
        ? byPath
        : JSON.stringify(a).localeCompare(JSON.stringify(b));
    });
}

export function ensureCliBuilt(): void {
  if (existsSync(BIN_PATH)) return;

  execFileSync("pnpm", ["build"], {
    cwd: ROOT_DIR,
    stdio: "inherit",
  });
}

export function buildFixture(fixtureDir: string): void {
  ensureCliBuilt();

  execFileSync("pnpm", ["start", "build", "-d", fixtureDir], {
    cwd: ROOT_DIR,
    stdio: process.env.DEBUG === "true" ? "inherit" : "ignore",
  });
}

/** Regenerate `.expect` from the fixture's current build output. */
export function writeExpected(fixtureDir: string): void {
  const outputRoot = getOutputRoot(fixtureDir);
  const expectedDir = getExpectedDir(fixtureDir);

  if (!existsSync(outputRoot)) {
    throw new Error(`cannot snapshot missing output directory: ${outputRoot}`);
  }

  rmSync(expectedDir, { recursive: true, force: true });

  for (const relative of listFiles(outputRoot, isVolatileRouteFile)) {
    const destination = path.join(expectedDir, relative);

    mkdirSync(path.dirname(destination), { recursive: true });
    copyFileSync(path.join(outputRoot, relative), destination);
  }

  const routesSnapshot = path.join(expectedDir, ROUTES_SNAPSHOT);

  mkdirSync(path.dirname(routesSnapshot), { recursive: true });
  writeFileSync(
    routesSnapshot,
    JSON.stringify(readNormalizedRoutes(outputRoot)),
    "utf-8",
  );
}

/** Return a list of human-readable differences between output and `.expect`. */
export function compareFixture(fixtureDir: string): string[] {
  const outputRoot = getOutputRoot(fixtureDir);
  const expectedDir = getExpectedDir(fixtureDir);

  if (!existsSync(expectedDir)) {
    return [`missing expected directory: ${expectedDir}`];
  }

  if (!existsSync(outputRoot)) {
    return [`missing build output: ${outputRoot}`];
  }

  const problems: string[] = [];
  const expectedFiles = listFiles(expectedDir, isRoutesSnapshot).sort();
  const actualFiles = listFiles(outputRoot, isVolatileRouteFile).sort();

  const expectedSet = new Set(expectedFiles);
  const actualSet = new Set(actualFiles);

  for (const file of expectedFiles) {
    if (!actualSet.has(file)) problems.push(`missing file: ${file}`);
  }

  for (const file of actualFiles) {
    if (!expectedSet.has(file)) problems.push(`unexpected file: ${file}`);
  }

  for (const file of expectedFiles) {
    if (!actualSet.has(file)) continue;

    const expected = readFileSync(path.join(expectedDir, file));
    const actual = readFileSync(path.join(outputRoot, file));

    if (!expected.equals(actual)) {
      problems.push(`content mismatch: ${file}`);
    }
  }

  const routesSnapshot = path.join(expectedDir, ROUTES_SNAPSHOT);

  if (!existsSync(routesSnapshot)) {
    problems.push(`missing routes snapshot: ${ROUTES_SNAPSHOT}`);
  } else {
    try {
      const expectedRoutes = JSON.parse(
        readFileSync(routesSnapshot, "utf-8"),
      );
      const actualRoutes = readNormalizedRoutes(outputRoot);

      if (JSON.stringify(expectedRoutes) !== JSON.stringify(actualRoutes)) {
        problems.push(`content mismatch: ${ROUTES_SNAPSHOT}`);
      }
    } catch (error) {
      problems.push(
        `could not compare routes: ${
          error instanceof Error ? error.message : String(error)
        }`,
      );
    }
  }

  return problems;
}
