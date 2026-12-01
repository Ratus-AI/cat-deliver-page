// 同步层测试：用假的 fetch 和假 window，验证「联网同步 / 断网降级」两条路径
import test from "node:test";
import assert from "node:assert/strict";
import { NOTEBOOK_KEY, readTrips, writeTrips, syncTrips, pushTrip, pushDone, removeTrip, saveFromCheck, tripLabel } from "../lib/store.js";

const mkStorage = (init = {}) => {
  const map = new Map(Object.entries(init));
  return {
    map,
    getItem: (k) => (map.has(k) ? map.get(k) : null),
    setItem: (k, v) => map.set(k, String(v)),
    removeItem: (k) => map.delete(k),
  };
};

/** 同时装好 window.localStorage 与 fetch，跑完还原 */
const withEnv = async (storage, fetchImpl, fn) => {
  const prevW = globalThis.window;
  const prevF = globalThis.fetch;
  globalThis.window = { localStorage: storage };
  globalThis.fetch = fetchImpl;
  try {
    return await fn();
  } finally {
    if (prevW === undefined) delete globalThis.window;
    else globalThis.window = prevW;
    if (prevF === undefined) delete globalThis.fetch;
    else globalThis.fetch = prevF;
  }
};

const okFetch = (body) => async () => ({ ok: true, json: async () => body });
const failFetch = () => async () => {
  throw new Error("offline");
};
const statusFetch = (status) => async () => ({ ok: false, status, json: async () => ({}) });

const local = (trips) => mkStorage({ [NOTEBOOK_KEY]: JSON.stringify(trips) });

/** 直接读假存储里的内容（withEnv 退出后 window 已还原，不能再调 readTrips） */
const stored = (s) => {
  const raw = s.map.get(NOTEBOOK_KEY);
  return raw ? JSON.parse(raw) : [];
};

test("syncTrips：合并服务端与本地，服务端条目已同步", async () => {
  const s = local([{ id: "local-only", done: [], pendingSync: true }]);
  const merged = await withEnv(
    s,
    okFetch({ trips: [{ id: "remote", city: "北京", done: [] }] }),
    () => syncTrips()
  );
  const ids = merged.map((t) => t.id).sort();
  assert.deepEqual(ids, ["local-only", "remote"]);
  assert.equal(merged.find((t) => t.id === "remote").pendingSync, false);
  assert.equal(merged.find((t) => t.id === "local-only").pendingSync, true);
  // 已回写本地
  assert.equal(stored(s).length, 2);
});

test("syncTrips：服务端同 id 时以服务端为准（覆盖本地）", async () => {
  const s = local([{ id: "x", petName: "旧的", done: [], pendingSync: true }]);
  const merged = await withEnv(s, okFetch({ trips: [{ id: "x", petName: "新的", done: ["a"], pendingSync: false }] }), () =>
    syncTrips()
  );
  assert.equal(merged.length, 1);
  assert.equal(merged[0].petName, "新的");
  assert.deepEqual(merged[0].done, ["a"]);
});

test("syncTrips：网络失败时退回本地，不抛错", async () => {
  const s = local([{ id: "a", done: [] }]);
  const merged = await withEnv(s, failFetch(), () => syncTrips());
  assert.deepEqual(merged.map((t) => t.id), ["a"]);
});

test("syncTrips：HTTP 500 也退回本地", async () => {
  const s = local([{ id: "a", done: [] }]);
  const merged = await withEnv(s, statusFetch(500), () => syncTrips());
  assert.deepEqual(merged.map((t) => t.id), ["a"]);
});

test("pushTrip：POST 成功即标记已同步", async () => {
  const s = local([{ id: "t1", species: "cat", city: "上海", done: [], pendingSync: true }]);
  const ok = await withEnv(s, okFetch({ ok: true }), () => pushTrip(stored(s)[0]));
  assert.equal(ok, true);
  assert.equal(stored(s)[0].pendingSync, false);
});

test("pushTrip：POST 冲突时改 PATCH 兜底", async () => {
  const s = local([{ id: "t1", species: "cat", city: "上海", done: [], pendingSync: true }]);
  const calls = [];
  const fetchImpl = async (url, init) => {
    calls.push(init?.method || "GET");
    if (calls.length === 1) return { ok: false, status: 409, json: async () => ({}) }; // POST 冲突
    return { ok: true, json: async () => ({ ok: true }) };
  };
  const ok = await withEnv(s, fetchImpl, () => pushTrip(stored(s)[0]));
  assert.equal(ok, true);
  assert.deepEqual(calls, ["POST", "PATCH"]);
  assert.equal(stored(s)[0].pendingSync, false);
});

test("pushTrip：两条路都失败时保留待同步标记，不抛错", async () => {
  const s = local([{ id: "t1", species: "cat", city: "上海", done: [], pendingSync: true }]);
  const ok = await withEnv(s, failFetch(), () => pushTrip(stored(s)[0]));
  assert.equal(ok, false);
  assert.equal(stored(s)[0].pendingSync, true, "失败不能标成已同步");
});

test("pushDone：只发 PATCH，成功即清标记", async () => {
  const s = local([{ id: "t1", species: "cat", city: "上海", done: ["a"], pendingSync: true }]);
  let method = "";
  const fetchImpl = async (_u, init) => {
    method = init.method;
    return { ok: true, json: async () => ({ ok: true }) };
  };
  assert.equal(await withEnv(s, fetchImpl, () => pushDone(stored(s)[0])), true);
  assert.equal(method, "PATCH");
  assert.equal(stored(s)[0].pendingSync, false);
});

test("pushDone：失败返回 false 且不清标记", async () => {
  const s = local([{ id: "t1", done: [], pendingSync: true }]);
  assert.equal(await withEnv(s, failFetch(), () => pushDone(stored(s)[0])), false);
  assert.equal(stored(s)[0].pendingSync, true);
});

test("removeTrip：服务端失败也要删掉本地", async () => {
  const s = local([{ id: "a", done: [] }, { id: "b", done: [] }]);
  await withEnv(s, failFetch(), () => removeTrip("a"));
  assert.deepEqual(stored(s).map((t) => t.id), ["b"]);
});

test("removeTrip：成功时发 DELETE 并删本地", async () => {
  const s = local([{ id: "a", done: [] }]);
  let method = "";
  const fetchImpl = async (_u, init) => {
    method = init.method;
    return { ok: true, json: async () => ({ ok: true }) };
  };
  await withEnv(s, fetchImpl, () => removeTrip("a"));
  assert.equal(method, "DELETE");
  assert.deepEqual(stored(s), []);
});

test("saveFromCheck：本地立刻可读，且已排队同步", async () => {
  const s = local([]);
  const trip = await withEnv(s, failFetch(), () => saveFromCheck({ petName: "糯米", city: "上海" }));
  assert.equal(stored(s).length, 1);
  assert.equal(stored(s)[0].id, trip.id);
  assert.equal(trip.pendingSync, true, "断网时仍标记待同步，下次再推");
  assert.equal(trip.title, "糯米的出行清单");
});

test("writeTrips：存储抛错时静默（隐私模式）", async () => {
  const boom = { getItem: () => null, setItem: () => { throw new Error("denied"); } };
  await withEnv(boom, failFetch(), () => {
    assert.doesNotThrow(() => writeTrips([{ id: "x" }]));
  });
});

test("syncTrips：请求必须带 clientId（不能把别人的行程拉进来）", async () => {
  const s = local([]);
  let url = "";
  const fetchImpl = async (u) => {
    url = u;
    return { ok: true, json: async () => ({ trips: [] }) };
  };
  await withEnv(s, fetchImpl, () => syncTrips());
  assert.match(url, /clientId=/, `实际请求：${url}`);
});

test("pushTrip：请求体里带 clientId", async () => {
  const s = local([{ id: "t1", species: "cat", city: "上海", done: [] }]);
  let body = null;
  const fetchImpl = async (_u, init) => {
    body = JSON.parse(init.body);
    return { ok: true, json: async () => ({ ok: true }) };
  };
  await withEnv(s, fetchImpl, () => pushTrip(stored(s)[0]));
  assert.ok("clientId" in body, "请求体缺 clientId");
});

test("tripLabel：优先用已有标题，否则按宠物名派生", () => {
  assert.equal(tripLabel({ title: "自定义" }), "自定义");
  assert.equal(tripLabel({ petName: "糯米" }), "糯米的出行清单");
  assert.equal(tripLabel({}), "这趟的出行清单");
  assert.equal(tripLabel(null), "这趟的出行清单");
});

test("tripLabel：服务端覆盖导致 title 丢失时仍能显示宠物名", () => {
  const fromServer = { id: "x", petName: "豆包", title: undefined };
  assert.equal(tripLabel(fromServer), "豆包的出行清单");
});
