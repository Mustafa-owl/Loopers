import { onShutdown, onStart } from "@netlify/server";
import { getStore } from "@netlify/blobs";
import { getDatabase } from "@netlify/database";
import { config as appConfig } from "../../server/config.js";
import { createApp } from "../../server/app.js";

export const config = {
  path: "/*",
  includedFiles: ["../../views/**/*", "../../public/**/*", "../database/migrations/**/*"],
};

let built;
let server;

onStart(async () => {
  const runtimeConfig = {
    ...appConfig,
    host: "0.0.0.0",
    port: Number(process.env.PORT || appConfig.port),
  };
  built = await createApp(runtimeConfig, {
    photoStore: getStore("report-photos"),
    databaseClient: getDatabase(),
  });

  if ((await built.services.users.count()) === 0) {
    const password = await built.services.users.createFirstAdmin({
      username: runtimeConfig.firstAdmin.username,
      password: runtimeConfig.firstAdmin.password || null,
    });
    console.log("[startup] created the first team admin");
    if (!runtimeConfig.firstAdmin.password) {
      console.log(`[startup] admin username: ${runtimeConfig.firstAdmin.username}`);
      console.log(`[startup] temporary admin password: ${password}`);
    }
  }

  await built.tidy();
  await new Promise((resolve, reject) => {
    server = built.app.listen(runtimeConfig.port, runtimeConfig.host, resolve);
    server.once("error", reject);
  });
});

onShutdown(async ({ drained }) => {
  if (server) {
    server.close();
    await drained;
  }
  await built?.close();
});
