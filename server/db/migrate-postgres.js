import fs from "node:fs";
import path from "node:path";
import { config } from "../config.js";
import { createPostgresDatabase } from "./postgres.js";

const migrationDir = path.join(config.root, "netlify", "database", "migrations");
const lockKey = "487203865";

export async function migratePostgresDatabase(client) {
  const db = createPostgresDatabase(client);
  const embedded = !client.pool && typeof client.exec === "function";
  const lockConnection = client.pool ? await client.pool.connect() : null;

  try {
    if (lockConnection) await lockConnection.query("SELECT pg_advisory_lock($1)", [lockKey]);

    await db.exec("CREATE TABLE IF NOT EXISTS schema_migrations (name TEXT PRIMARY KEY, ran_at BIGINT NOT NULL)");
    const done = new Set((await db.prepare("SELECT name FROM schema_migrations").all()).map(({ name }) => name));
    const files = fs
      .readdirSync(migrationDir)
      .filter((file) => file.endsWith(".sql"))
      .sort();

    for (const name of files) {
      if (done.has(name)) continue;
      const sql = fs.readFileSync(path.join(migrationDir, name), "utf8");
      if (embedded) {
        await client.exec(sql);
        await db.prepare("INSERT INTO schema_migrations (name, ran_at) VALUES (?, ?)").run(name, Date.now());
      } else {
        await db.transaction(async () => {
          await db.exec(sql);
          await db.prepare("INSERT INTO schema_migrations (name, ran_at) VALUES (?, ?)").run(name, Date.now());
        })();
      }
    }
  } finally {
    if (lockConnection) {
      await lockConnection.query("SELECT pg_advisory_unlock($1)", [lockKey]);
      lockConnection.release();
    }
  }
}
