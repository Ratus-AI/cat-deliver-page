import test from "node:test";
import assert from "node:assert/strict";
import { guard, json, badRequest, notFound } from "../lib/api-helpers.js";

test("guard：正常返回原响应", async () => {
  const h = guard(async () => json({ ok: true }));
  const res = await h(new Request("http://t/"));
  assert.equal(res.status, 200);
  assert.deepEqual(await res.json(), { ok: true });
});

test("guard：抛错被兜住，返回 500 且不把栈暴露成 HTML", async () => {
  const h = guard(async () => {
    throw new Error("boom");
  });
  const res = await h(new Request("http://t/"));
  const d = await res.json();
  assert.equal(res.status, 500);
  assert.equal(d.ok, false);
  assert.equal(d.error, "internal_error");
  assert.equal(d.message, "boom");
});

test("badRequest / notFound 的状态码与负载", async () => {
  const b = badRequest([{ field: "x", message: "y" }]);
  assert.equal(b.status, 400);
  assert.equal((await b.json()).error, "invalid_input");
  const n = notFound();
  assert.equal(n.status, 404);
  assert.equal((await n.json()).error, "not_found");
});
