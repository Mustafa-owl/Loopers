import { schedule } from "@netlify/functions";
import { getScheduledApp } from "../lib/scheduled-app.mjs";

export const config = { includedFiles: ["../database/migrations/**/*"] };

export const handler = schedule("*/30 * * * *", async () => {
  if (process.env.NEWS_FEED === "off") return;

  const { services } = await getScheduledApp();
  try {
    const result = await services.newsfeed.run();
    if (result.found) console.log(`[news] found ${result.found} new stories`);
  } catch (error) {
    console.error("[news] failed:", error);
    await services.monitor.serverError(error, "news sites");
    throw error;
  }
});
