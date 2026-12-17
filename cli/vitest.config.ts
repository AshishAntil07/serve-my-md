import path from "path";
import { defineConfig } from "vitest/config";
import fs from "node:fs";

const env = fs
  .readFileSync(path.resolve(__dirname, ".env.test"), "utf-8")
  .split("\n")
  .reduce(
    (env, fullLine) => {
      const line = fullLine.split("#")[0]; // to ignore inline comments
      const [key, value] = line.split("=");
      if (key && value) {
        env[key.trim()] = value.trim();
      }
      return env;
    },
    {} as Record<string, string>,
  );

console.log("Loaded environment variables:", env);

process.env = { ...process.env, ...env };

export default defineConfig({
  test: {
    globals: true,
    environment: "node",
    testTimeout: 1000,
    sequence: {
      concurrent: false,
    },
    hookTimeout: 25000,
    globalSetup: [path.resolve(__dirname, "tests/global-setup.ts")],
    root: path.resolve(__dirname, "."),
  },
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
});
