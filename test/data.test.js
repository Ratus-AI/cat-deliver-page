import test from "node:test";
import assert from "node:assert/strict";
import { rules } from "../lib/data/rules.js";
import { locations } from "../lib/data/locations.js";
import { sources } from "../lib/data/sources.js";

const STATUSES = new Set(["published", "verified", "historical", "needs_confirmation"]);
const CATEGORIES = new Set(["railway", "permit", "station", "breed"]);
const ROLES = new Set(["declaration_point", "consultation", "station", "clinic"]);

test("三份数据非空", () => {
  assert.ok(rules.length >= 50, `规则数 ${rules.length}`);
  assert.ok(locations.length >= 78, `机构数 ${locations.length}`);
  assert.ok(sources.length >= 36, `来源数 ${sources.length}`);
});

test("id 唯一", () => {
  for (const [name, arr] of [["rules", rules], ["locations", locations], ["sources", sources]]) {
    const ids = arr.map((x) => x.id);
    assert.equal(new Set(ids).size, ids.length, `${name} 有重复 id`);
  }
});

test("所有枚举字段合法", () => {
  for (const r of rules) {
    assert.ok(STATUSES.has(r.status), `规则 ${r.id} status=${r.status} 非法`);
    assert.ok(CATEGORIES.has(r.category), `规则 ${r.id} category=${r.category} 非法`);
  }
  for (const l of locations) {
    assert.ok(STATUSES.has(l.status), `机构 ${l.id} status=${l.status} 非法`);
    if (l.locationRole) assert.ok(ROLES.has(l.locationRole), `机构 ${l.id} role=${l.locationRole} 非法`);
  }
  for (const s of sources) assert.ok(STATUSES.has(s.status), `来源 ${s.id} status 非法`);
});

test("所有 sourceIds 都能在 sources 里找到（无悬空引用）", () => {
  const have = new Set(sources.map((s) => s.id));
  const bad = [];
  for (const x of [...rules, ...locations]) {
    for (const id of x.sourceIds || []) if (!have.has(id)) bad.push(`${x.id} -> ${id}`);
  }
  assert.deepEqual(bad, [], `悬空 sourceIds: ${bad.join(", ")}`);
});

test("每条规则至少有一个来源", () => {
  const noSrc = rules.filter((r) => !r.sourceIds || r.sourceIds.length === 0).map((r) => r.id);
  assert.deepEqual(noSrc, [], `缺来源的规则: ${noSrc.join(", ")}`);
});

test("来源都有可点的 http(s) URL", () => {
  for (const s of sources) {
    assert.match(s.url, /^https?:\/\//, `${s.id} url 不合法: ${s.url}`);
  }
});

test("上海 16 个区都有带地址的办理点", () => {
  const need = ["浦东新区","黄浦区","徐汇区","长宁区","普陀区","虹口区","杨浦区","宝山区","闵行区","嘉定区","金山区","松江区","青浦区","奉贤区","崇明区","静安区"];
  const ok = new Set(locations.filter((l) => l.city === "上海" && l.address).map((l) => l.district));
  const missing = need.filter((d) => !ok.has(d));
  assert.deepEqual(missing, [], `缺少地址的区: ${missing.join(", ")}`);
});

test("北京 28 个申报点，且都有地址与电话", () => {
  const bj = locations.filter((l) => l.city === "北京" && l.locationRole === "declaration_point");
  assert.equal(bj.length, 28, `北京申报点数 ${bj.length}`);
  for (const l of bj) {
    assert.ok(l.address, `${l.title} 缺地址`);
    assert.ok(l.phone, `${l.title} 缺电话`);
  }
});

test("长宁现址是新渔东路，旧址降级为历史依据", () => {
  const now = locations.find((l) => l.city === "上海" && l.district === "长宁区" && l.address && l.address.includes("新渔东路"));
  assert.ok(now, "找不到新渔东路那条");
  assert.equal(now.status, "verified");
  const old = locations.find((l) => (l.address || "").includes("泉口路"));
  assert.ok(old, "旧址记录应保留作对照");
  assert.equal(old.status, "historical");
});

test("短鼻是告知义务，不是待确认的禁运", () => {
  const r = rules.find((x) => x.ruleKey === "pet.shortnose.rail.disclose");
  assert.ok(r, "缺少短鼻规则");
  assert.equal(r.status, "published");
  assert.match(r.description, /主动告知/);
  assert.ok(!rules.some((x) => x.ruleKey === "pet.shortnose.rail.pending"), "旧的 pending 规则应已替换");
});

test("猫犬材料分支：北京与上海各有 cat/dog 清单", () => {
  const carry = rules.filter((r) => r.ruleKey === "permit.carry.documents" && r.materials?.length);
  const key = (r) => `${r.city}/${r.petType}`;
  const has = new Set(carry.map(key));
  for (const k of ["北京/cat", "北京/dog", "上海/cat", "上海/dog"]) {
    assert.ok(has.has(k), `缺少材料分支 ${k}`);
  }
});

test("上海猫的材料里不出现抗体检测（只有犬需要）", () => {
  const shCat = rules.filter((r) => r.ruleKey === "permit.carry.documents" && r.city === "上海" && r.petType === "cat");
  assert.ok(shCat.length > 0);
  for (const r of shCat) {
    const text = JSON.stringify(r.materials);
    assert.ok(!text.includes("抗体"), `${r.id} 把抗体报告塞进了猫的清单`);
  }
});

test("关键 ruleKey 存在（引擎依赖）", () => {
  const need = [
    "pet.weight.max","pet.shoulder.max","pet.length.max","pet.species.scope",
    "trip.together.count","trip.alone.count","pet.shortnose.rail.disclose",
    "permit.changning.rabies.window","document.permit.required",
    "station.crossdistrict.check","booking.live.required","station.handover.appointment",
    "permit.paperless.scope","permit.declare.exhibition",
  ];
  const have = new Set(rules.map((r) => r.ruleKey));
  const missing = need.filter((k) => !have.has(k));
  assert.deepEqual(missing, [], `引擎依赖的 ruleKey 缺失: ${missing.join(", ")}`);
});
