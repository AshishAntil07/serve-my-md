import build from "@/core/build.js";
import { logger } from "./index.js";
import dev from "@/core/dev.js";

const commands = {
  async build() {
    return new Promise<void>(async (resolve, reject) => {
      const didBuild = await build().catch((err) => {
        console.log("lala lalalaaa")
        reject(err);
      });
      
      if (didBuild === true) {
        logger.log("Completed successfully.");
        resolve();
      } else {
        logger.error("Failed.");
        reject("unknown error");
      }
    });
  },
  async dev() {
    dev().catch((err) => {
      logger.error(`Development server crashed: ${err}`);
    })
  },
};

export default commands;
