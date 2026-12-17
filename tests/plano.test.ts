import { test } from "node:test";
import assert from "node:assert/strict";
import { buildPlan, DEMO } from "../src/plano.ts";
import { chartSvg } from "../src/grafico.ts";
test("demo plan has 7 graduated days", () => {
  const p = buildPlan(DEMO);
  assert.equal(p.days.length, 7);
  assert.equal(p.start_level, 2); assert.equal(p.end_level, 4);
  assert.ok(p.total_minutes > 0);
  assert.ok(Math.abs((p.adherence ?? 0) - 4 / 7) < 1e-9);
  assert.deepEqual(p.barrier_tips, ["shyness", "evenings"]);
  assert.equal(new Set(p.days.map((d) => d.activity)).size, 7);
});
test("validation", () => {
  assert.throws(() => buildPlan({ minutes_per_day: 0, comfort: 2, interests: [] }));
  assert.throws(() => buildPlan({ minutes_per_day: 30, comfort: 9, interests: [] }));
});
test("minutes capped per day", () => {
  const p = buildPlan({ minutes_per_day: 10, comfort: 5, interests: ["helping"] });
  assert.ok(p.days.every((d) => d.minutes <= 10));
});
test("chart deterministic", () => assert.equal(chartSvg(), chartSvg()));
