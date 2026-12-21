import assert from "node:assert/strict";
import test from "node:test";
import { PGlite } from "@electric-sql/pglite";
import { migratePostgresDatabase } from "../server/db/migrate-postgres.js";

test("the Netlify Postgres migration creates the full schema and seed data", async () => {
  const db = new PGlite();

  try {
    await migratePostgresDatabase(db);
    await migratePostgresDatabase(db);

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
      "schema_migrations",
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

    const columns = await db.query(
      "SELECT table_name, column_name FROM information_schema.columns WHERE table_schema = 'public' AND column_name IN ('session_no', 'spot_no') ORDER BY table_name",
    );
    assert.deepEqual(
      columns.rows.map(({ table_name, column_name }) => [table_name, column_name]),
      [
        ["report_spots", "spot_no"],
        ["sessions", "session_no"],
      ],
    );
  } finally {
    await db.close();
  }
});
