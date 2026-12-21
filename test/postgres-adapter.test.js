import assert from "node:assert/strict";
import test from "node:test";
import { PGlite } from "@electric-sql/pglite";
import { createPostgresDatabase } from "../server/db/postgres.js";

test("Postgres statements bind placeholders and preserve quoted question marks", async () => {
  const client = new PGlite();
  const db = createPostgresDatabase(client);

  try {
    await db.exec("CREATE TABLE items (id BIGINT GENERATED ALWAYS AS IDENTITY, value TEXT)");
    await db.prepare("INSERT INTO items (value) VALUES (?)").run("why?");
    assert.deepEqual(await db.prepare("SELECT value FROM items WHERE value = '?' OR value = ?").pluck().all("why?"), [
      "why?",
    ]);
  } finally {
    await db.close();
  }
});

test("Postgres transactions commit and roll back asynchronously", async () => {
  const client = new PGlite();
  const db = createPostgresDatabase(client);

  try {
    await db.exec("CREATE TABLE items (value TEXT)");
    await db.transaction(async () => {
      await db.prepare("INSERT INTO items VALUES (?)").run("kept");
    })();

    await assert.rejects(
      db.transaction(async () => {
        await db.prepare("INSERT INTO items VALUES (?)").run("rolled back");
        throw new Error("stop");
      })(),
      /stop/,
    );

    assert.deepEqual(await db.prepare("SELECT value FROM items").pluck().all(), ["kept"]);
  } finally {
    await db.close();
  }
});

test("Postgres exec accepts migration files with multiple statements", async () => {
  const client = new PGlite();
  const db = createPostgresDatabase(client);

  try {
    await db.exec("CREATE TABLE items (value TEXT); INSERT INTO items VALUES ('ready');");
    assert.deepEqual(await db.prepare("SELECT value FROM items").pluck().all(), ["ready"]);
  } finally {
    await db.close();
  }
});
