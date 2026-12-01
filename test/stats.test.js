import test from "node:test";
import assert from "node:assert/strict";
import { summarize } from "../lib/stats.js";

const NOW = new Date("2026-11-30T12:00:00.000Z");
const at = (d) => `2026-11-${String(d).padStart(2, "0")}T10:00:00.000Z`;

const ev = (kind, extra = {}) => ({ at: at(29), kind, payload: {}, ...extra });
const trip = (o = {}) => ({ city: "上海", species: "cat", purpose: "transport", petCount: 1, done: [], createdAt: at(29), ...o });

test("空数据不崩，全部归零", () => {
  const r = summarize({ days: 30, now: NOW });
  assert.equal(r.usage.trips, 0);
  assert.equal(r.usage.checkStarts, 0);
  assert.equal(r.trips.avgPetCount, 0);
  assert.equal(r.trips.avgPetCount, 0);
  assert.deepEqual(r.timeline, []);
  assert.equal(r.funnel[0].pct, 100);
});

test("漏斗百分比按「开始自查」为基", () => {
  const events = [
    ev("check_start"), ev("check_start"), ev("check_start"), ev("check_start"),
    ev("check_result"), ev("check_result"),
    ev("trip_saved"),
  ];
  const f = summarize({ events, trips: [], now: NOW }).funnel;
  assert.equal(f[0].count, 4);
  assert.equal(f[1].count, 2);
  assert.equal(f[1].pct, 50);
  assert.equal(f[2].count, 1);
  assert.equal(f[2].pct, 25);
});

test("零开始自查时不会除零", () => {
  const f = summarize({ events: [], trips: [], now: NOW }).funnel;
  assert.ok(f.every((x) => Number.isFinite(x.pct)));
});

test("规则命中按 ruleKey 计数并排序", () => {
  const events = [
    ev("check_result", { payload: { blocks: [{ ruleKey: "a" }, { ruleKey: "b" }], warns: [], pendings: [] } }),
    ev("check_result", { payload: { blocks: [{ ruleKey: "a" }], warns: [{ ruleKey: "w1" }], pendings: [] } }),
    ev("check_result", { payload: { blocks: [{ ruleKey: "a" }] } }),
  ];
  const r = summarize({ events, now: NOW });
  assert.deepEqual(r.outcomes.topBlocks, [{ key: "a", count: 3 }, { key: "b", count: 1 }]);
  assert.deepEqual(r.outcomes.topWarns, [{ key: "w1", count: 1 }]);
});

test("payload 里直接放字符串数组也能统计", () => {
  const events = [ev("check_result", { payload: { blocks: ["x", "y"] } })];
  const r = summarize({ events, now: NOW });
  assert.deepEqual(r.outcomes.topBlocks, [{ key: "x", count: 1 }, { key: "y", count: 1 }]);
});

test("payload 损坏或缺失时跳过，不抛错", () => {
  const events = [
    { at: at(29), kind: "check_result", payload: null },
    { at: at(29), kind: "check_result" },
    { at: at(29), kind: "check_result", payload: { blocks: "oops" } },
  ];
  assert.doesNotThrow(() => summarize({ events, now: NOW }));
  assert.deepEqual(summarize({ events, now: NOW }).outcomes.topBlocks, []);
});

test("城市/物种/用途分布", () => {
  const trips = [
    trip({ city: "上海" }), trip({ city: "上海" }), trip({ city: "北京" }),
    trip({ species: "dog" }), trip({ purpose: "exhibition" }),
  ];
  const r = summarize({ trips, now: NOW });
  // 5 条里 4 条是上海（默认值也是上海），1 条北京
  assert.deepEqual(r.trips.byCity, [{ key: "上海", count: 4 }, { key: "北京", count: 1 }]);
  assert.equal(r.trips.bySpecies.length, 2);
  assert.ok(r.trips.byPurpose.some((x) => x.key === "exhibition"));
});

test("缺失字段归到「未知」而不是丢掉", () => {
  const r = summarize({ trips: [{ id: "1", done: [] }], now: NOW });
  assert.deepEqual(r.trips.byCity, [{ key: "未知", count: 1 }]);
});

test("平均勾选项数与完成度", () => {
  const trips = [trip({ done: ["a", "b", "c"] }), trip({ done: [] }), trip({ done: ["a"] })];
  const r = summarize({ trips, now: NOW });
  assert.equal(r.usage.avgDoneItems, 1.3); // 4/3 按一位小数收敛
  assert.equal(r.funnel[3].count, 2); // 有 2 条勾过
});

test("按天时间线合并事件与行程，日期升序", () => {
  const events = [{ at: at(27), kind: "check_start", payload: {} }];
  const trips = [trip({ createdAt: at(29) }), trip({ createdAt: at(27) })];
  const r = summarize({ events, trips, now: NOW });
  assert.deepEqual(r.timeline, [
    { date: "2026-11-27", count: 2 },
    { date: "2026-11-29", count: 1 },
  ]);
});

test("范围元信息包含 days / since / until", () => {
  const r = summarize({ days: 7, now: NOW });
  assert.equal(r.range.days, 7);
  assert.ok(r.range.since < r.range.until);
});
