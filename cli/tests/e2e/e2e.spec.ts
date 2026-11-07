import path from "path";
import { runE2ETests } from "./index.js";
import { FIXTURES_DIR, getFixtureDirs } from "./lib.js";

for (const name of getFixtureDirs()) {
  runE2ETests({
    name,
    fixtureDir: path.join(FIXTURES_DIR, name),
  });
}
