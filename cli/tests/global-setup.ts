import path from "path";
import {
  FIXTURES_DIR,
  buildFixture,
  getFixtureDirs,
  writeExpected,
} from "./e2e/lib.js";

export default async function setup(): Promise<void> {
  const updateExpected = process.env.UPDATE_EXPECTED === "1";

  for (const name of getFixtureDirs()) {
    const fixtureDir = path.join(FIXTURES_DIR, name);

    console.log(`[e2e setup] building ${name}...`);
    buildFixture(fixtureDir);

    if (updateExpected) {
      console.log(`[e2e setup] writing .expect for ${name}...`);
      writeExpected(fixtureDir);
    }
  }
}
