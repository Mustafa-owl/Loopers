import { schedule } from "@netlify/functions";
import { getScheduledApp } from "../lib/scheduled-app.mjs";

export const config = { includedFiles: ["../database/migrations/**/*"] };

export const handler = schedule("*/10 * * * *", async () => {
  const { tidy } = await getScheduledApp();
  if (!(await tidy())) throw new Error("Housekeeping did not complete successfully");
});
