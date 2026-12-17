import test from "node:test";
import assert from "node:assert/strict";
import { openDatabase } from "../server/db/index.js";
import { createReports } from "../server/services/reports.js";
import { createRateLimiter } from "../server/services/rate-limit.js";

test("a second Me too from the same phone removes its vote instead of adding another person", (t) => {
  const db = openDatabase(":memory:");
  t.after(() => db.close());
  const now = Date.now;
  const reports = createReports({
    db,
    now,
    limits: createRateLimiter({ db, now }),
    photos: { approvedFor: () => [] },
    live: { publish() {} },
    push: { outage: async () => {} },
  });
  const outage = { area: "ankawa", service: "electricity", problem: "no_power" };
  const { id } = reports.create(outage, { device: "resident", ip: "shared" });
  const neighbour = { device: "neighbour", ip: "shared" };
  const tap = { id, kind: "metoo" };
  const first = reports.vote(tap, neighbour);
  assert.equal(first.report.people, 2);
  assert.equal(first.report.confirmed, true);
  const second = reports.vote(tap, neighbour);
  assert.equal(second.myVote, null);
  assert.equal(second.report.people, 1);
  assert.equal(second.report.confirmed, false);
});
