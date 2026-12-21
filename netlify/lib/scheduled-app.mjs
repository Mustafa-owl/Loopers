import { getStore } from "@netlify/blobs";
import { getDatabase } from "@netlify/database";
import { config } from "../../server/config.js";
import { createApp } from "../../server/app.js";

let appPromise;

export function getScheduledApp() {
  if (!appPromise) {
    appPromise = createApp(config, {
      photoStore: getStore("report-photos"),
      databaseClient: getDatabase(),
    }).catch((error) => {
      appPromise = null;
      throw error;
    });
  }
  return appPromise;
}
