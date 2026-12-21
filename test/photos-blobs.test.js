import assert from "node:assert/strict";
import test from "node:test";
import { openDatabase } from "../server/db/index.js";
import { createPhotos } from "../server/services/photos.js";

test("photos use the configured blob store for upload, read, and rejection", async () => {
  const db = openDatabase(":memory:");
  const objects = new Map();
  const store = {
    async set(key, value) {
      objects.set(key, Buffer.from(value));
    },
    async get(key) {
      const value = objects.get(key);
      return value ? value.buffer.slice(value.byteOffset, value.byteOffset + value.byteLength) : null;
    },
    async delete(key) {
      objects.delete(key);
    },
    async list() {
      return { blobs: [...objects.keys()].map((key) => ({ key })) };
    },
  };
  const photos = createPhotos({
    db,
    config: { uploadsDir: "/unused" },
    limits: { count: () => 0, record() {} },
    now: () => 1_000_000,
    store,
  });

  try {
    await db
      .prepare(
        "INSERT INTO reports (id, area, service, problem, created_by, started_at, last_activity_at) VALUES (?, ?, ?, ?, ?, ?, ?)",
      )
      .run("report", "ankawa", "electricity", "noPower", "device", 1_000_000, 1_000_000);
    await db
      .prepare(
        "INSERT INTO users (username, display_name, role, password_hash, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?)",
      )
      .run("admin", "Admin", "admin", "unused", 1_000_000, 1_000_000);
    const image = Buffer.from([0xff, 0xd8, 0xff, 0xd9]);
    const photo = await photos.add(
      { id: "report", status: "open", created_by: "device", started_at: 1_000_000 },
      image,
      { device: "device" },
    );
    const record = await photos.get(photo.id);

    assert.deepEqual(await photos.read(record), image);
    assert.equal(objects.size, 1);

    await photos.review(record, "rejected", { id: 1 });
    assert.equal(objects.size, 0);
  } finally {
    db.close();
  }
});
