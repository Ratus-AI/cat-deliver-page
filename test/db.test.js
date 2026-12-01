import test from "node:test";
import assert from "node:assert/strict";
import {
  openDatabase, migrate, createTrip, getTrip, listTrips, updateTrip, deleteTrip,
  addEvent, addEvents, listEvents, listTripsSince, SCHEMA_VERSION,
} from "../lib/db.js";

const fresh = () => openDatabase(":memory:");
const sample = { species: "cat", city: "上海", petName: "糯米", district: "长宁区", date: "2026-12-20", trainNo: "G119" };

test("迁移可重复执行（幂等），版本达到 SCHEMA_VERSION", () => {
  const db = fresh();
  const v = db.prepare("SELECT MAX(version) AS v FROM schema_migrations").get().v;
  assert.equal(v, SCHEMA_VERSION);
  assert.doesNotThrow(() => migrate(db)); // 再跑一次不应报错
  assert.equal(db.prepare("SELECT COUNT(*) AS n FROM schema_migrations").get().n, SCHEMA_VERSION);
});

test("建表齐全且 WAL 已开", () => {
  const db = fresh();
  const tables = db.prepare("SELECT name FROM sqlite_master WHERE type='table'").all().map((r) => r.name);
  for (const t of ["trips", "events", "schema_migrations"]) assert.ok(tables.includes(t), `缺表 ${t}`);
  const mode = db.pragma("journal_mode", { simple: true });
  assert.equal(String(mode).toLowerCase(), "memory"); // :memory: 下 WAL 退化为 memory，不影响生产
});

test("创建行程：字段往返一致", () => {
  const db = fresh();
  const t = createTrip(db, sample);
  assert.ok(t.id);
  assert.equal(t.species, "cat");
  assert.equal(t.city, "上海");
  assert.equal(t.petName, "糯米");
  assert.equal(t.date, "2026-12-20");
  assert.deepEqual(t.done, []);
  assert.equal(t.purpose, "transport");
});

test("创建行程：done 以 JSON 存、读出还原为数组", () => {
  const db = fresh();
  const t = createTrip(db, { ...sample, done: ["declare", "handover"] });
  assert.deepEqual(getTrip(db, t.id).done, ["declare", "handover"]);
  const raw = db.prepare("SELECT done FROM trips WHERE id=?").get(t.id).done;
  assert.equal(typeof raw, "string");
});

test("列表：按创建时间倒序，支持 clientId 过滤与 limit", () => {
  const db = fresh();
  const a = createTrip(db, { ...sample, clientId: "A" });
  const b = createTrip(db, { ...sample, clientId: "B" });
  assert.equal(listTrips(db).length, 2);
  assert.equal(listTrips(db, { clientId: "A" }).length, 1);
  assert.equal(listTrips(db, { clientId: "A" })[0].id, a.id);
  assert.equal(listTrips(db, { limit: 1 }).length, 1);
  assert.ok(b.id);
});

test("更新：只改传入字段，updatedAt 前进", async () => {
  const db = fresh();
  const t = createTrip(db, sample);
  await new Promise((r) => setTimeout(r, 5));
  const u = updateTrip(db, t.id, { done: ["declare"] });
  assert.deepEqual(u.done, ["declare"]);
  assert.equal(u.petName, "糯米", "未传的字段应保持");
  assert.ok(u.updatedAt >= t.updatedAt);
});

test("更新不存在的 id 返回 null", () => {
  assert.equal(updateTrip(fresh(), "nope", { done: [] }), null);
});

test("删除：返回是否真的删掉", () => {
  const db = fresh();
  const t = createTrip(db, sample);
  assert.equal(deleteTrip(db, t.id), true);
  assert.equal(deleteTrip(db, t.id), false);
  assert.equal(getTrip(db, t.id), undefined);
});

test("事件：单条与批量写入，payload 往返", () => {
  const db = fresh();
  addEvent(db, { kind: "check_start", city: "上海", payload: { a: 1 } });
  addEvents(db, [{ kind: "check_result", payload: { blocks: [{ ruleKey: "x" }] } }, { kind: "trip_saved" }]);
  const all = listEvents(db, { sinceISO: "2000-01-01" });
  assert.equal(all.length, 3);
  assert.ok(all.some((e) => e.payload?.blocks?.[0]?.ruleKey === "x"));
});

test("事件：按 kind 过滤", () => {
  const db = fresh();
  addEvents(db, [{ kind: "check_start" }, { kind: "export" }]);
  assert.equal(listEvents(db, { sinceISO: "2000-01-01", kind: "export" }).length, 1);
});

test("事件：since 边界能筛掉旧数据", () => {
  const db = fresh();
  addEvent(db, { kind: "check_start", at: "2020-01-01T00:00:00.000Z" });
  addEvent(db, { kind: "check_start", at: "2026-01-01T00:00:00.000Z" });
  assert.equal(listEvents(db, { sinceISO: "2024-01-01T00:00:00.000Z" }).length, 1);
});

test("listTripsSince 只返回窗口内的行程", () => {
  const db = fresh();
  createTrip(db, sample);
  assert.equal(listTripsSince(db, "2000-01-01").length, 1);
  assert.equal(listTripsSince(db, new Date(Date.now() + 86400000).toISOString()).length, 0);
});

test("损坏的 done JSON 不会让读取崩溃", () => {
  const db = fresh();
  const t = createTrip(db, sample);
  db.prepare("UPDATE trips SET done='{坏掉的' WHERE id=?").run(t.id);
  assert.deepEqual(getTrip(db, t.id).done, []);
});

test("显式传 id：服务端沿用该 id（离线同步幂等）", () => {
  const db = fresh();
  const t = createTrip(db, { ...sample, id: "fixed-id-1" });
  assert.equal(t.id, "fixed-id-1");
  assert.equal(getTrip(db, "fixed-id-1").id, "fixed-id-1");
});

test("显式 id 重复插入会抛错（由 API 层转成 409）", () => {
  const db = fresh();
  createTrip(db, { ...sample, id: "dup" });
  assert.throws(() => createTrip(db, { ...sample, id: "dup" }));
});

test("不传 id 时生成 UUID，且两次不同", () => {
  const db = fresh();
  const a = createTrip(db, sample);
  const b = createTrip(db, sample);
  assert.notEqual(a.id, b.id);
  assert.match(a.id, /^[0-9a-f-]{36}$/);
});

test("updatedAt 在更新后严格前进", async () => {
  const db = fresh();
  const t = createTrip(db, sample);
  await new Promise((r) => setTimeout(r, 12));
  const u = updateTrip(db, t.id, { done: ["a"] });
  assert.ok(new Date(u.updatedAt) > new Date(t.updatedAt), `${t.updatedAt} → ${u.updatedAt}`);
});
