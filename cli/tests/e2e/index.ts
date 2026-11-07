import { describe, expect, it } from "vitest";
import { compareFixture } from "./lib.js";

export { __dirname } from "./lib.js";

export function runE2ETests(options: {
  name: string;
  fixtureDir: string;
}): void {
  const { name, fixtureDir } = options;

  describe(`e2e: ${name}`, () => {
    it("matches the expected output", () => {
      expect(compareFixture(fixtureDir)).toEqual([]);
    });
  });
}
