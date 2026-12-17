import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import vm from "node:vm";

async function loadFilters() {
  const EU = {
    param: () => null,
    normalize: (value) => String(value).normalize("NFKC").toLowerCase(),
  };
  const document = {
    readyState: "loading",
    querySelector: () => null,
    addEventListener: () => {},
  };
  const context = vm.createContext({ window: { EU }, document });
  const mapSource = await readFile(new URL("../public/assets/js/pages/map.js", import.meta.url), "utf8");
  const areasSource = await readFile(new URL("../public/assets/js/pages/areas.js", import.meta.url), "utf8");
  vm.runInContext(mapSource, context, { filename: "map.js" });
  vm.runInContext(areasSource, context, { filename: "areas.js" });
  return EU;
}

const areas = [
  { slug: "ankawa", name: { en: "Ankawa" } },
  { slug: "dream-city", name: { en: "Dream City" } },
  { slug: "shorsh", name: { en: "Shorsh" } },
];

const reports = {
  ankawa: { electricity: true, water: false },
  "dream-city": { electricity: false, water: true },
  shorsh: { electricity: true, water: true },
};

const hasReport = (area, service) => reports[area.slug][service];

test("the both-services map filter keeps all areas when no area is selected", async () => {
  const EU = await loadFilters();
  assert.deepEqual(Array.from(EU.MapFilters.filterAreas(areas, "both", "all", hasReport), (a) => a.slug), [
    "ankawa",
    "dream-city",
    "shorsh",
  ]);
});

test("water plus one area returns only that area's water reports", async () => {
  const EU = await loadFilters();
  assert.deepEqual(Array.from(EU.MapFilters.filterAreas(areas, "water", "dream-city", hasReport), (a) => a.slug), [
    "dream-city",
  ]);
  assert.deepEqual(Array.from(EU.MapFilters.filterAreas(areas, "water", "ankawa", hasReport)), []);
});

test("several service and area combinations are combined with AND logic", async (t) => {
  const EU = await loadFilters();
  const cases = [
    ["electricity", "ankawa", ["ankawa"]],
    ["water", "ankawa", []],
    ["electricity", "dream-city", []],
    ["water", "dream-city", ["dream-city"]],
    ["both", "shorsh", ["shorsh"]],
    ["both", "all", ["ankawa", "dream-city", "shorsh"]],
  ];
  for (const [service, area, expected] of cases) {
    await t.test(`${service} / ${area}`, () => {
      assert.deepEqual(
        Array.from(EU.MapFilters.filterAreas(areas, service, area, hasReport), (item) => item.slug),
        expected,
      );
    });
  }
});

test("the areas page combines search, service, and only-problems filters", async () => {
  const EU = await loadFilters();
  const statuses = {
    ankawa: { electricity: { state: "out" }, water: { state: "none" } },
    "dream-city": { electricity: { state: "none" }, water: { state: "trouble" } },
    shorsh: { electricity: { state: "none" }, water: { state: "none" } },
  };
  const result = EU.AreaFilters.filterAreaRows(areas, "ank", true, "water", (area) => statuses[area.slug]);
  assert.deepEqual(Array.from(result, (area) => area.slug), []);
  const waterResults = EU.AreaFilters.filterAreaRows(areas, "d", true, "water", (area) => statuses[area.slug]);
  assert.deepEqual(Array.from(waterResults, (area) => area.slug), ["dream-city"]);
});

test("unknown filter values are rejected with an error", async () => {
  const EU = await loadFilters();
  assert.throws(() => EU.MapFilters.filterAreas(areas, "gas", "all", hasReport), {
    name: "RangeError",
    message: "Unknown service filter: gas",
  });
  assert.throws(() => EU.MapFilters.filterAreas(areas, "water", "not-a-real-area", hasReport), {
    name: "RangeError",
    message: "Unknown area filter: not-a-real-area",
  });
});
