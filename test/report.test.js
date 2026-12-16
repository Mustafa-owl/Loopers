import test from "node:test";
import assert from "node:assert/strict";
import { openDatabase } from "../server/db/index.js";
import { createReports } from "../server/services/reports.js";
import { createRateLimiter } from "../server/services/rate-limit.js";

const power = { area: "ankawa", service: "electricity", problem: "no_power" };
const phone = { device: "first", ip: "shared" };

function setup(t) {
  const db = openDatabase(":memory:");
  t.after(() => db.close());
  const now = Date.now;
  return createReports({
    db,
    now,
    limits: createRateLimiter({ db, now }),
    photos: { approvedFor: () => [] },
    live: { publish() {} },
    push: { outage: async () => {} },
  });
}

test("a blank optional note still gives the resident the desk number", (t) => {
  const reports = setup(t);
  const saved = reports.create({ ...power, note: "  " }, phone);
  assert.equal(saved.report.note, null);
  assert.ok(saved.no > 0);
  assert.equal(saved.no, reports.get(saved.id).no);
  assert.equal(saved.report.confirmed, false);
});

test("invalid selections fail before using the phone's allowance", (t) => {
  const reports = setup(t);
  const invalid = [
    null,
    {},
    { ...power, area: "" },
    { ...power, area: ["ankawa"] },
    { ...power, service: "" },
    { ...power, problem: "no_water" },
    { ...power, note: {} },
  ];
  for (const input of invalid) {
    assert.throws(() => reports.create(input, phone), { status: 400, reason: "bad" });
  }
  assert.equal(reports.create(power, phone).merged, false);
});

test("a second immediate send cannot add a person or create a new outage", (t) => {
  const reports = setup(t);
  const first = reports.create(power, phone);
  assert.throws(() => reports.create(power, phone), { status: 409, reason: "already", extra: { id: first.id } });
  assert.equal(reports.get(first.id).people, 1);
});

test("a long water report keeps only the first 280 characters", (t) => {
  const reports = setup(t);
  const note = "low pressure ".repeat(1000);
  const result = reports.create({ area: "gulan", service: "water", problem: "no_water", note }, phone);
  assert.equal(reports.get(result.id).note, note.slice(0, 280).trim());
});

test("a neighbour joining the outage gets the original desk number", (t) => {
  const reports = setup(t);
  const first = reports.create(power, phone);
  const second = reports.create(power, { ...phone, device: "second" });
  assert.equal(second.merged, true);
  assert.equal(second.id, first.id);
  assert.equal(second.no, reports.get(first.id).no);
  assert.equal(second.report.people, 2);
});
