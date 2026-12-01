// API 层集成测试：临时数据库 + 直接调用 route handler（不起服务）
// 参考 xhs-model-page 的 tests/api.test.ts 做法，但补上它没有的 db 层直测。
import test from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, rmSync } from "node:fs";
import os from "node:os";
import path from "node:path";

const dir = mkdtempSync(path.join(os.tmpdir(), "mhz-api-"));
process.env.DATABASE_PATH = path.join(dir, "test.sqlite");
process.env.DATA_DIR = dir;

const { GET: health } = await import("../app/api/health/route.js");
const { GET: tripsGet, POST: tripsPost } = await import("../app/api/trips/route.js");
const tripsId = await import("../app/api/trips/[id]/route.js");
const { POST: eventsPost } = await import("../app/api/events/route.js");
const { GET: statsGet } = await import("../app/api/stats/route.js");

const BASE = "http://test.local";
const CID = "test-client";
const req = (url, method = "GET", body) =>
  new Request(`${BASE}${url}`, {
    method,
    headers: { "content-type": "application/json" },
    ...(body === undefined ? {} : { body: JSON.stringify(body) }),
  });
const ctx = (id) => ({ params: Promise.resolve({ id }) });

const created = [];

test.after(() => rmSync(dir, { recursive: true, force: true }));

test("GET /api/health 返回数据库状态与计数", async () => {
  const res = await health();
  const d = await res.json();
  assert.equal(res.status, 200);
  assert.equal(d.ok, true);
  assert.equal(d.schemaVersion, d.expectedSchemaVersion);
  assert.equal(typeof d.counts.trips, "number");
});

test("POST /api/trips 创建成功返回 201", async () => {
  const res = await tripsPost(req("/api/trips", "POST", { species: "cat", city: "上海", petName: "糯米", clientId: CID }));
  const d = await res.json();
  assert.equal(res.status, 201);
  assert.equal(d.trip.species, "cat");
  assert.equal(d.trip.petName, "糯米");
  created.push(d.trip.id);
});

test("POST /api/trips 非法入参返回 400 且带 errors", async () => {
  const res = await tripsPost(req("/api/trips", "POST", { species: "rabbit", city: "上海" }));
  const d = await res.json();
  assert.equal(res.status, 400);
  assert.equal(d.error, "invalid_input");
  assert.ok(d.errors.some((e) => e.field === "species"));
});

test("POST /api/trips body 不是 JSON 时返回 400 而不是 500", async () => {
  const bad = new Request(`${BASE}/api/trips`, { method: "POST", headers: { "content-type": "application/json" }, body: "{oops" });
  const res = await tripsPost(bad);
  assert.equal(res.status, 400);
});

test("GET /api/trips 列出刚建的行程", async () => {
  const res = await tripsGet(req(`/api/trips?clientId=${CID}`));
  const d = await res.json();
  assert.equal(d.ok, true);
  assert.ok(d.trips.length >= 1);
});

test("GET /api/trips 缺 clientId 返回 400，不泄露全部行程", async () => {
  const res = await tripsGet(req("/api/trips"));
  assert.equal(res.status, 400);
  const d = await res.json();
  assert.equal(d.error, "invalid_input");
});

test("GET /api/trips?limit 生效但不越界", async () => {
  const d = await (await tripsGet(req(`/api/trips?clientId=${CID}&limit=1`))).json();
  assert.equal(d.trips.length, 1);
  const big = await (await tripsGet(req(`/api/trips?clientId=${CID}&limit=99999`))).json();
  assert.ok(big.trips.length <= 200);
});

test("GET /api/trips/[id] 命中与 404", async () => {
  const ok = await tripsId.GET(req(`/api/trips/${created[0]}?clientId=${CID}`), ctx(created[0]));
  assert.equal(ok.status, 200);
  const miss = await tripsId.GET(req(`/api/trips/nope?clientId=${CID}`), ctx("nope"));
  assert.equal(miss.status, 404);
});

test("别的 clientId 读改删同一 id 一律 404", async () => {
  const other = await (await tripsPost(req("/api/trips", "POST", { species: "dog", city: "北京", clientId: "other-client" }))).json();
  const id = other.trip.id;
  assert.equal((await tripsId.GET(req(`/api/trips/${id}?clientId=${CID}`), ctx(id))).status, 404);
  assert.equal((await tripsId.PATCH(req(`/api/trips/${id}`, "PATCH", { clientId: CID, petName: "越权" }), ctx(id))).status, 404);
  assert.equal((await tripsId.DELETE(req(`/api/trips/${id}?clientId=${CID}`, "DELETE"), ctx(id))).status, 404);
  // 用正确的 clientId 仍可访问
  assert.equal((await tripsId.GET(req(`/api/trips/${id}?clientId=other-client`), ctx(id))).status, 200);
});

test("PATCH /api/trips/[id] 合并更新，未传字段保留", async () => {
  const res = await tripsId.PATCH(req(`/api/trips/${created[0]}`, "PATCH", { clientId: CID, done: ["declare"] }), ctx(created[0]));
  const d = await res.json();
  assert.equal(res.status, 200);
  assert.deepEqual(d.trip.done, ["declare"]);
  assert.equal(d.trip.petName, "糯米");
});

test("PATCH 非法字段返回 400（不会把脏数据写进去）", async () => {
  const res = await tripsId.PATCH(req(`/api/trips/${created[0]}`, "PATCH", { clientId: CID, species: "rabbit" }), ctx(created[0]));
  assert.equal(res.status, 400);
});

test("DELETE 成功后再删返回 404", async () => {
  const id = created[0];
  assert.equal((await tripsId.DELETE(req(`/api/trips/${id}?clientId=${CID}`, "DELETE"), ctx(id))).status, 200);
  assert.equal((await tripsId.DELETE(req(`/api/trips/${id}?clientId=${CID}`, "DELETE"), ctx(id))).status, 404);
});

test("POST /api/events 批量写入", async () => {
  const res = await eventsPost(
    req("/api/events", "POST", {
      events: [
        { kind: "check_start", city: "上海", species: "cat" },
        { kind: "check_result", payload: { blocks: [{ ruleKey: "pet.weight.max" }] } },
        { kind: "trip_saved" },
      ],
    })
  );
  const d = await res.json();
  assert.equal(res.status, 201);
  assert.equal(d.inserted, 3);
});

test("POST /api/events 非法 kind 返回 400", async () => {
  const res = await eventsPost(req("/api/events", "POST", { events: [{ kind: "hack" }] }));
  assert.equal(res.status, 400);
});

test("GET /api/stats 汇总出漏斗与规则命中", async () => {
  const res = await statsGet(req("/api/stats?days=30"));
  const d = await res.json();
  assert.equal(res.status, 200);
  assert.equal(d.funnel.length, 4);
  assert.ok(d.usage.checkStarts >= 1);
  assert.ok(d.outcomes.topBlocks.some((x) => x.key === "pet.weight.max"));
  assert.ok(Array.isArray(d.timeline));
});

test("GET /api/stats?days 越界被夹紧，不报错", async () => {
  for (const q of ["?days=0", "?days=9999", "?days=abc"]) {
    const res = await statsGet(req(`/api/stats${q}`));
    assert.equal(res.status, 200, q);
  }
});

test("POST 带客户端 id 时服务端沿用该 id（离线同步靠它幂等）", async () => {
  const id = "client-owned-1";
  const res = await tripsPost(req("/api/trips", "POST", { id, species: "cat", city: "上海", clientId: CID }));
  const d = await res.json();
  assert.equal(res.status, 201);
  assert.equal(d.trip.id, id);
});

test("重复 POST 同一个 id 返回 409（客户端据此改 PATCH）", async () => {
  const id = "client-owned-2";
  await tripsPost(req("/api/trips", "POST", { id, species: "cat", city: "上海", clientId: CID }));
  const again = await tripsPost(req("/api/trips", "POST", { id, species: "cat", city: "上海", clientId: CID }));
  assert.equal(again.status, 409);
  const d = await again.json();
  assert.equal(d.error, "exists");
});
