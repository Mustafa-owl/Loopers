import assert from "node:assert/strict";
import test from "node:test";
import { config } from "../server/config.js";
import { createApp } from "../server/app.js";

test("SQLite supports the app's asynchronous transaction callbacks", async () => {
  const built = await createApp({ ...config, dbFile: ":memory:", secretKey: "sqlite-test" });
  try {
    await built.services.chats.start(
      { service: "water", area: "ankawa", reason: "long", lang: "en", message: "No water for days" },
      { device: "test-device", ip: "127.0.0.1" },
    );

    assert.equal((await built.db.prepare("SELECT COUNT(*) AS n FROM chats").get()).n, 1);
    assert.equal((await built.db.prepare("SELECT COUNT(*) AS n FROM chat_messages").get()).n, 1);
  } finally {
    await built.close();
  }
});
