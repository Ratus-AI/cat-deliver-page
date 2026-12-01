import test from "node:test";
import assert from "node:assert/strict";
import { filterRules, filterLocations, filterKnowledge } from "../lib/filter.js";
import { rules } from "../lib/data/rules.js";
import { locations } from "../lib/data/locations.js";

// 小样本，行为断言不依赖真实数据量
const R = [
  { id: "r1", title: "体重上限", description: "15kg", category: "railway", city: "全国", status: "published" },
  { id: "r2", title: "长宁猫材料", description: "居住证明", category: "permit", city: "上海", district: "长宁区", status: "published",
    materials: [{ title: "居住证明", detail: "租房合同或房产证" }, { title: "身份证", detail: "原件" }] },
  { id: "r3", title: "旧公告", description: "2018 口径", category: "permit", city: "上海", status: "historical" },
  { id: "r4", title: "车站交接", description: "开车前2小时", category: "station", city: "全国", status: "needs_confirmation" },
];
const L = [
  { id: "l1", title: "长宁申报点", address: "新渔东路186号", phone: "62388023", city: "上海", district: "长宁区", status: "verified", locationRole: "declaration_point" },
  { id: "l2", title: "北京南站营业部", address: null, phone: "95572", city: "北京", status: "needs_confirmation", locationRole: "station" },
  { id: "l3", title: "旧黄浦点", address: "徐家汇路565号", city: "上海", status: "historical", locationRole: "declaration_point" },
];

test("空条件返回全部，且顺序不变", () => {
  assert.deepEqual(filterRules(R, {}).map((x) => x.id), ["r1", "r2", "r3", "r4"]);
  assert.deepEqual(filterLocations(L, {}).map((x) => x.id), ["l1", "l2", "l3"]);
});

test("页签：铁路承运只出 railway 规则，且不展示任何机构", () => {
  assert.deepEqual(filterRules(R, { tab: "railway" }).map((x) => x.id), ["r1"]);
  assert.deepEqual(filterLocations(L, { tab: "railway" }), []);
});

test("页签：地方办证排除车站营业部，车站交接只留营业部", () => {
  assert.deepEqual(filterRules(R, { tab: "permit" }).map((x) => x.id), ["r2", "r3"]);
  assert.deepEqual(filterLocations(L, { tab: "permit" }).map((x) => x.id), ["l1", "l3"]);
  assert.deepEqual(filterLocations(L, { tab: "station" }).map((x) => x.id), ["l2"]);
  assert.deepEqual(filterRules(R, { tab: "station" }).map((x) => x.id), ["r4"]);
});

test("城市筛选对规则和机构分别生效", () => {
  assert.deepEqual(filterRules(R, { city: "上海" }).map((x) => x.id), ["r2", "r3"]);
  assert.deepEqual(filterLocations(L, { city: "上海" }).map((x) => x.id), ["l1", "l3"]);
  assert.deepEqual(filterRules(R, { city: "北京" }), []);
});

test("状态筛选", () => {
  assert.deepEqual(filterRules(R, { status: "historical" }).map((x) => x.id), ["r3"]);
  assert.deepEqual(filterLocations(L, { status: "verified" }).map((x) => x.id), ["l1"]);
});

test("关键词命中规则正文", () => {
  assert.deepEqual(filterRules(R, { q: "15kg" }).map((x) => x.id), ["r1"]);
  assert.deepEqual(filterRules(R, { q: "长宁" }).map((x) => x.id), ["r2"]);
});

test("关键词命中规则 materials（搜材料名能搜到清单项）", () => {
  assert.deepEqual(filterRules(R, { q: "租房合同" }).map((x) => x.id), ["r2"]);
});

test("关键词命中机构地址与电话", () => {
  assert.deepEqual(filterLocations(L, { q: "新渔东路" }).map((x) => x.id), ["l1"]);
  assert.deepEqual(filterLocations(L, { q: "95572" }).map((x) => x.id), ["l2"]);
});

test("关键词首尾空格被忽略；空串等于不过滤", () => {
  assert.deepEqual(filterRules(R, { q: "  15kg  " }).map((x) => x.id), ["r1"]);
  assert.equal(filterRules(R, { q: "   " }).length, R.length);
});

test("四维同时生效（AND）", () => {
  const out = filterKnowledge({ rules: R, locations: L }, { q: "居住", city: "上海", status: "published", tab: "permit" });
  assert.deepEqual(out.rules.map((x) => x.id), ["r2"]);
  assert.deepEqual(out.locations.map((x) => x.id), []);
  assert.equal(out.total, 1);
});

test("无命中时返回空且 total=0", () => {
  const out = filterKnowledge({ rules: R, locations: L }, { q: "不存在的关键词" });
  assert.deepEqual(out.rules, []);
  assert.deepEqual(out.locations, []);
  assert.equal(out.total, 0);
});

test("null/缺失字段不会让筛选抛错", () => {
  const dirty = [{ id: "x", title: null, description: undefined, city: null, status: null }];
  assert.doesNotThrow(() => filterRules(dirty, { q: "a" }));
  assert.doesNotThrow(() => filterLocations([{ id: "y", address: null, phone: undefined }], { q: "a" }));
});

// ---- 对真实数据的守卫 ----
test("真实数据：空条件 = 规则 50 + 机构 78", () => {
  const out = filterKnowledge({ rules, locations }, {});
  assert.equal(out.rules.length, rules.length);
  assert.equal(out.locations.length, locations.length);
  assert.equal(out.total, rules.length + locations.length);
});

test("真实数据：搜「新渔东路」只命中长宁现址，不命中旧址", () => {
  const out = filterKnowledge({ rules, locations }, { q: "新渔东路", tab: "permit" });
  assert.equal(out.locations.length, 1);
  assert.match(out.locations[0].address, /新渔东路/);
  assert.equal(out.locations[0].status, "verified");
});

test("真实数据：城市=上海 时机构全部属于上海", () => {
  const out = filterKnowledge({ rules, locations }, { city: "上海" });
  assert.ok(out.locations.length >= 49 - 1, `上海机构数 ${out.locations.length}`);
  for (const l of out.locations) assert.equal(l.city, "上海");
  for (const r of out.rules) assert.equal(r.city, "上海");
});

test("真实数据：车站交接页签下只有营业部", () => {
  const out = filterKnowledge({ rules, locations }, { tab: "station" });
  for (const l of out.locations) assert.equal(l.locationRole, "station");
});

test("真实数据：每个页签都不会同时漏光规则与机构（铁路承运除外）", () => {
  for (const tab of ["all", "permit", "station", "breed"]) {
    const out = filterKnowledge({ rules, locations }, { tab });
    assert.ok(out.total > 0, `页签 ${tab} 无任何结果`);
  }
});
