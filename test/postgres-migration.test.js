import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";
import { PGlite } from "@electric-sql/pglite";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const migration = path.join(ROOT, "netlify", "database", "migrations", "20261221000000_create-erbil-utilities.sql");

test("the Netlify Postgres migration creates the full schema and seed data", async () => {
  const db = new PGlite();

  try {
    await db.exec(fs.readFileSync(migration, "utf8"));

    const tables = await db.query("SELECT tablename FROM pg_tables WHERE schemaname = 'public' ORDER BY tablename");
    const names = tables.rows.map((row) => row.tablename);

    assert.deepEqual(names, [
      "alerts_sent",
      "audit_log",
      "chat_messages",
      "chats",
      "errors",
      "generator_checks",
      "generator_prices",
      "generators",
      "news",
      "news_sources",
      "news_suggestions",
      "notices",
      "photos",
      "popups",
      "push_subscriptions",
      "rate_events",
      "report_spots",
      "reports",
      "request_notes",
      "requests",
      "sessions",
      "settings",
      "sites",
      "sms_sent",
      "sms_subscriptions",
      "users",
      "votes",
      "word_reviewers",
      "word_reviews",
    ]);

    const sources = await db.query("SELECT name FROM news_sources ORDER BY name");
    assert.deepEqual(
      sources.rows.map((row) => row.name),
      ["964media", "KRG Ministry of Electricity", "Kurdistan24", "Rudaw", "Runaki", "Shafaq News"],
    );
  } finally {
    await db.close();
  }
});
