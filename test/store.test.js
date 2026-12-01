import test from "node:test";
import assert from "node:assert/strict";
import { makeTrip, progressOf, readTrips, writeTrips, saveFromCheck, NOTEBOOK_KEY } from "../lib/store.js";

test("makeTrip 补齐默认值并生成唯一 id", () => {
  const a = makeTrip({ petName: "糯米" });
  assert.equal(a.species, "cat");
  assert.equal(a.city, "上海");
  assert.deepEqual(a.done, []);
  const b = makeTrip({ petName: "糯米" });
  assert.notEqual(a.id, b.id, "两次生成的 id 不能相同");
});

test("progressOf：只统计清单里真实存在的项", () => {
  const items = [{ id: "a" }, { id: "b" }, { id: "c" }, { id: "d" }];
  assert.deepEqual(progressOf({ done: [] }, items), { done: 0, total: 4, pct: 0 });
  assert.deepEqual(progressOf({ done: ["a", "b"] }, items), { done: 2, total: 4, pct: 50 });
  // 陈旧 id 不能虚增进度
  assert.deepEqual(progressOf({ done: ["a", "zzz"] }, items), { done: 1, total: 4, pct: 25 });
});

test("progressOf：空清单不除零", () => {
  assert.deepEqual(progressOf({ done: [] }, []), { done: 0, total: 0, pct: 0 });
});

test("没有 window（服务端渲染）时读写不抛错", () => {
  assert.deepEqual(readTrips(), []);
  assert.doesNotThrow(() => writeTrips([{ id: "1" }]));
});

// ---- 用假 window 覆盖真实读写路径 ----
const withWindow = (impl, fn) => {
  const prev = globalThis.window;
  globalThis.window = impl;
  try {
    return fn();
  } finally {
    if (prev === undefined) delete globalThis.window;
    else globalThis.window = prev;
  }
};

const fakeStorage = (init = {}) => {
  const map = new Map(Object.entries(init));
  return {
    store: map,
    getItem: (k) => (map.has(k) ? map.get(k) : null),
    setItem: (k, v) => map.set(k, String(v)),
    removeItem: (k) => map.delete(k),
  };
};

test("readTrips：读取已存行程", () => {
  const s = fakeStorage({ [NOTEBOOK_KEY]: JSON.stringify([{ id: "a", done: [] }]) });
  withWindow({ localStorage: s }, () => {
    assert.deepEqual(readTrips(), [{ id: "a", done: [] }]);
  });
});

test("readTrips：无数据返回空数组", () => {
  withWindow({ localStorage: fakeStorage() }, () => assert.deepEqual(readTrips(), []));
});

test("readTrips：JSON 损坏时不抛错，返回空数组", () => {
  const s = fakeStorage({ [NOTEBOOK_KEY]: "{不是合法 json" });
  withWindow({ localStorage: s }, () => assert.deepEqual(readTrips(), []));
});

test("readTrips：存的不是数组时返回空数组", () => {
  const s = fakeStorage({ [NOTEBOOK_KEY]: JSON.stringify({ hijack: true }) });
  withWindow({ localStorage: s }, () => assert.deepEqual(readTrips(), []));
});

test("writeTrips：写入后能读回，且键名正确", () => {
  const s = fakeStorage();
  withWindow({ localStorage: s }, () => {
    writeTrips([{ id: "x", done: [] }]);
    assert.deepEqual(readTrips(), [{ id: "x", done: [] }]);
    assert.ok(s.store.has(NOTEBOOK_KEY));
  });
});

test("writeTrips：配额满（setItem 抛错）时静默失败", () => {
  const boom = { getItem: () => null, setItem: () => { throw new Error("QuotaExceededError"); } };
  withWindow({ localStorage: boom }, () => {
    assert.doesNotThrow(() => writeTrips([{ id: "x" }]));
  });
});

test("saveFromCheck：真的落库、排在最前、并补出标题", () => {
  const s = fakeStorage({ [NOTEBOOK_KEY]: JSON.stringify([{ id: "old" }]) });
  withWindow({ localStorage: s }, () => {
    const t = saveFromCheck({ petName: "糯米", trainNo: "G119", date: "2026-12-20" });
    assert.equal(t.title, "糯米的出行清单");
    assert.equal(t.petName, "糯米");
    assert.equal(t.trainNo, "G119");
    const all = readTrips();
    assert.equal(all.length, 2, "应在旧记录之外新增 1 条");
    assert.equal(all[0].id, t.id, "新记录应排在最前");
    assert.equal(all[1].id, "old");
  });
});

test("saveFromCheck：没有宠物名时用「这趟」兜底", () => {
  const s = fakeStorage();
  withWindow({ localStorage: s }, () => {
    const t = saveFromCheck({});
    assert.equal(t.title, "这趟的出行清单");
  });
});

test("saveFromCheck：自定义 title 优先", () => {
  const s = fakeStorage();
  withWindow({ localStorage: s }, () => {
    assert.equal(saveFromCheck({ title: "我自己起的" }).title, "我自己起的");
  });
});

test("store：连续保存两趟，最新在前且互不覆盖", () => {
  const s = fakeStorage();
  withWindow({ localStorage: s }, () => {
    const a = saveFromCheck({ petName: "糯米" });
    const b = saveFromCheck({ petName: "豆包" });
    const all = readTrips();
    assert.equal(all.length, 2);
    assert.deepEqual(all.map((t) => t.petName), ["豆包", "糯米"]);
    assert.notEqual(a.id, b.id);
  });
});
