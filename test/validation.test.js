import test from "node:test";
import assert from "node:assert/strict";
import { validateTrip, validateEvents, validateStatsQuery, EVENT_KIND_LIST } from "../lib/validation.js";

const good = { species: "cat", city: "上海" };
const errs = (r) => r.errors.map((e) => e.field);

test("合法行程通过，并补齐默认值", () => {
  const r = validateTrip(good);
  assert.equal(r.ok, true);
  assert.equal(r.value.purpose, "transport");
  assert.equal(r.value.mode, "together");
  assert.equal(r.value.petCount, 1);
  assert.deepEqual(r.value.done, []);
});

test("species 只接受 cat / dog", () => {
  assert.equal(validateTrip({ ...good, species: "rabbit" }).ok, false);
  assert.ok(errs(validateTrip({ ...good, species: "rabbit" })).includes("species"));
  assert.equal(validateTrip({ ...good, species: "dog" }).ok, true);
});

test("city 必填且去空格、截断", () => {
  assert.equal(validateTrip({ species: "cat" }).ok, false);
  assert.equal(validateTrip({ species: "cat", city: "   " }).ok, false);
  assert.equal(validateTrip({ species: "cat", city: "  上海  " }).value.city, "上海");
  assert.equal(validateTrip({ species: "cat", city: "长".repeat(60) }).value.city.length, 40);
});

test("日期：空值可接受，非法格式与溢出日期拒收", () => {
  assert.equal(validateTrip({ ...good, date: "" }).ok, true);
  assert.equal(validateTrip({ ...good, date: "2026/12/20" }).ok, false);
  assert.equal(validateTrip({ ...good, date: "2026-13-40" }).ok, false);
  assert.equal(validateTrip({ ...good, date: "2026-02-31" }).ok, false, "2 月 31 日不能滚成 3 月");
  assert.equal(validateTrip({ ...good, date: "2026-04-31" }).ok, false, "4 月 31 日不能滚成 5 月");
  assert.equal(validateTrip({ ...good, date: "2024-02-29" }).ok, true, "闰年 2 月 29 日合法");
  assert.equal(validateTrip({ ...good, date: "2026-12-20" }).ok, true);
});

test("purpose / mode 枚举", () => {
  assert.equal(validateTrip({ ...good, purpose: "exhibition" }).ok, true);
  assert.equal(validateTrip({ ...good, purpose: "party" }).ok, false);
  assert.equal(validateTrip({ ...good, mode: "alone" }).ok, true);
  assert.equal(validateTrip({ ...good, mode: "teleport" }).ok, false);
});

test("petCount 边界：1–6 通过，0/7/小数/负数拒收", () => {
  for (const n of [1, 3, 6]) assert.equal(validateTrip({ ...good, petCount: n }).ok, true, `count=${n}`);
  for (const n of [0, 7, 1.5, -1]) assert.equal(validateTrip({ ...good, petCount: n }).ok, false, `count=${n}`);
});

test("done 必须是字符串数组", () => {
  assert.equal(validateTrip({ ...good, done: ["a"] }).ok, true);
  assert.equal(validateTrip({ ...good, done: "a" }).ok, false);
  assert.equal(validateTrip({ ...good, done: [1, 2] }).ok, false);
});

test("多个错误一次全报出来", () => {
  const r = validateTrip({ species: "x", city: "", date: "bad", petCount: 99 });
  assert.equal(r.ok, false);
  assert.ok(r.errors.length >= 4, `只报了 ${r.errors.length} 个`);
});

test("非对象输入不崩", () => {
  for (const v of [null, undefined, 0, "x", []]) {
    assert.doesNotThrow(() => validateTrip(v));
    assert.equal(validateTrip(v).ok, false);
  }
});

test("事件：合法批量通过", () => {
  const r = validateEvents({ events: [{ kind: "check_start" }, { kind: "trip_saved", city: "上海" }] });
  assert.equal(r.ok, true);
  assert.equal(r.value.length, 2);
  assert.equal(r.value[1].city, "上海");
});

test("事件：非法 at 整批拒收", () => {
  assert.equal(validateEvents({ events: [{ kind: "check_start", at: "不是日期" }] }).ok, false);
  assert.equal(validateEvents({ events: [{ kind: "check_start", at: "2026-12-01T10:00:00.000Z" }] }).ok, true);
});

test("事件：非法 kind 被整批拒收", () => {
  const r = validateEvents({ events: [{ kind: "check_start" }, { kind: "hack" }] });
  assert.equal(r.ok, false);
  assert.ok(r.errors[0].message.includes("check_start"));
});

test("事件：空数组、超 50 条、非数组都拒收", () => {
  assert.equal(validateEvents({ events: [] }).ok, false);
  assert.equal(validateEvents({ events: Array.from({ length: 51 }, () => ({ kind: "check_start" })) }).ok, false);
  assert.equal(validateEvents({ events: "x" }).ok, false);
  assert.equal(validateEvents(null).ok, false);
});

test("事件：payload 非对象时置空，不影响整批", () => {
  const r = validateEvents({ events: [{ kind: "check_start", payload: "oops" }] });
  assert.equal(r.ok, true);
  assert.deepEqual(r.value[0].payload, {});
});

test("事件类型清单稳定（仓库与统计口径共用）", () => {
  assert.deepEqual(EVENT_KIND_LIST, ["check_start", "check_result", "trip_saved", "library_search", "export"]);
});

test("统计查询：默认 30 天，越界被夹紧", () => {
  const q = (v) => validateStatsQuery(new URLSearchParams(v ? { days: v } : {}));
  assert.equal(q().days, 30);
  assert.equal(q("1").days, 1);
  assert.equal(q("9999").days, 365);
  assert.equal(q("0").days, 1);
  assert.equal(q("abc").days, 30);
});

test("字符串字段传了非字符串时报错（而不是静默变空）", () => {
  for (const [field, bad] of [["petName", 123], ["breed", {}], ["district", []], ["trainNo", true], ["clientId", 9]]) {
    const r = validateTrip({ ...good, [field]: bad });
    assert.equal(r.ok, false, `${field} 应被拒`);
    assert.ok(errs(r).includes(field), `${field} 未出现在错误里`);
  }
});

test("字符串字段正常时被 trim 并截断到上限", () => {
  const r = validateTrip({ ...good, petName: "  糯米  ", trainNo: "G".repeat(40) });
  assert.equal(r.ok, true);
  assert.equal(r.value.petName, "糯米");
  assert.equal(r.value.trainNo.length, 16);
});

test("可选 id：合法字符集通过，非法或超长拒收", () => {
  assert.equal(validateTrip({ ...good, id: "1796040776553-abc" }).value.id, "1796040776553-abc");
  assert.equal(validateTrip({ ...good, id: "a".repeat(64) }).ok, true);
  for (const bad of ["a".repeat(65), "有中文", "a/b", "a b", "a;drop"]) {
    assert.equal(validateTrip({ ...good, id: bad }).ok, false, `id=${bad} 应被拒`);
  }
});

test("不传 id 时不生成 id（交给服务端）", () => {
  assert.equal("id" in validateTrip(good).value, false);
});

test("事件：条目不是对象时带下标报错", () => {
  const r = validateEvents({ events: [{ kind: "check_start" }, null, "x", 42] });
  assert.equal(r.ok, false);
  const fields = r.errors.map((e) => e.field);
  assert.ok(fields.includes("events[1]"), `实际 ${fields}`);
  assert.ok(fields.includes("events[2]"));
  assert.ok(fields.includes("events[3]"));
});

test("事件：合法条目的 at / clientId / species 被规整", () => {
  const r = validateEvents({
    events: [{ kind: "check_start", at: "2026-01-01T00:00:00.000Z", clientId: "c".repeat(80), species: "dog" }],
  });
  assert.equal(r.ok, true);
  assert.equal(r.value[0].clientId.length, 64);
  assert.equal(r.value[0].species, "dog");
  assert.equal(r.value[0].at, "2026-01-01T00:00:00.000Z");
});

test("事件：非法 species 置 null（不整批拒绝）", () => {
  const r = validateEvents({ events: [{ kind: "check_start", species: "rabbit" }] });
  assert.equal(r.ok, true);
  assert.equal(r.value[0].species, null);
});
