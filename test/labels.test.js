import test from "node:test";
import assert from "node:assert/strict";
import { fmtDate, parseDate, addDays, diffDays, STATUS_LABEL, CATEGORY_LABEL, bracketMeta, badgeClass } from "../lib/labels.js";

test("parseDate：正常日期", () => {
  const d = parseDate("2026-12-20");
  assert.equal(d.getFullYear(), 2026);
  assert.equal(d.getMonth(), 11); // 0-based
  assert.equal(d.getDate(), 20);
});

test("parseDate：空值与垃圾输入返回 null", () => {
  for (const v of [null, undefined, "", "2026", "abc", "2026-13-40"]) {
    assert.equal(parseDate(v), null, `输入 ${v} 应返回 null`);
  }
});

test("fmtDate 与 parseDate 互逆", () => {
  for (const s of ["2026-01-01", "2026-02-28", "2026-12-31"]) {
    assert.equal(fmtDate(parseDate(s)), s);
  }
});

test("addDays 跨月、跨年、闰年", () => {
  assert.equal(fmtDate(addDays(parseDate("2026-01-31"), 1)), "2026-02-01");
  assert.equal(fmtDate(addDays(parseDate("2026-12-31"), 1)), "2027-01-01");
  assert.equal(fmtDate(addDays(parseDate("2028-02-28"), 1)), "2028-02-29"); // 闰年
  assert.equal(fmtDate(addDays(parseDate("2026-03-01"), -1)), "2026-02-28");
});

test("diffDays 正确且方向一致", () => {
  assert.equal(diffDays(parseDate("2026-12-20"), parseDate("2026-12-17")), 3);
  assert.equal(diffDays(parseDate("2026-01-01"), parseDate("2026-01-01")), 0);
  assert.equal(diffDays(parseDate("2026-01-01"), parseDate("2026-01-02")), -1);
});

test("状态标签覆盖数据里出现的所有 status", () => {
  for (const k of ["published", "verified", "historical", "needs_confirmation"]) {
    assert.ok(STATUS_LABEL[k], `${k} 缺少中文标签`);
  }
});

test("分类标签覆盖数据里出现的所有 category", () => {
  for (const k of ["railway", "permit", "station", "breed"]) {
    assert.ok(CATEGORY_LABEL[k], `${k} 缺少中文标签`);
  }
});

test("bracketMeta：有区带区，无区只带城市，都没有则全国", () => {
  assert.equal(bracketMeta({ category: "permit", city: "上海", district: "长宁区" }), "地方办证 · 上海 / 长宁区");
  assert.equal(bracketMeta({ category: "railway", city: "全国" }), "铁路承运 · 全国");
  assert.equal(bracketMeta({ category: "unknown-cat", city: "" }), "资料 · 全国");
});

test("格式化不会把已格式化的日期再次解析错", () => {
  assert.equal(fmtDate(parseDate(fmtDate(parseDate("2026-12-20")))), "2026-12-20");
});

test("badgeClass：状态直接映射成 CSS 类名", () => {
  assert.equal(badgeClass("published"), "evidence-badge published");
  assert.equal(badgeClass("verified"), "evidence-badge verified");
});

test("所有出现在数据里的 status 都能生成徽章类名", () => {
  for (const s of Object.keys(STATUS_LABEL)) {
    assert.match(badgeClass(s), /^evidence-badge \w+$/);
  }
});
