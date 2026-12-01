import test from "node:test";
import assert from "node:assert/strict";
import { evaluate, buildChecklist } from "../lib/check.js";

const basePet = {
  species: "cat", breed: "布偶猫", name: "糯米",
  birthDate: "2024-06-01", weightKg: "4.2", shoulderCm: "25", bodyLengthCm: "40",
  states: [], confirmedNone: true, rabiesDate: "2026-09-01",
};
const baseTrip = {
  date: "2026-12-20", city: "上海", district: "长宁区",
  mode: "together", petCount: "1", trainNo: "G119", hasPermit: "no", purpose: "transport",
};

const run = (pet = {}, trip = {}) => evaluate({ ...basePet, ...pet }, { ...baseTrip, ...trip });
const levelOf = (res, key) => res.findings.find((f) => f.ruleKey === key)?.level;
const keys = (arr) => arr.map((f) => f.ruleKey);

test("健康猫 + 合规行程：无拦截项", () => {
  assert.deepEqual(keys(run().blocks), []);
});

test("体重超 15kg → 拦截，且提示含运输箱", () => {
  const r = run({ weightKg: "15.1" });
  assert.equal(levelOf(r, "pet.weight.max"), "block");
  assert.match(r.findings.find((f) => f.ruleKey === "pet.weight.max").detail, /含运输箱/);
});

test("肩高 >40cm / 身长 >52cm → 拦截", () => {
  assert.equal(levelOf(run({ shoulderCm: "41" }), "pet.shoulder.max"), "block");
  assert.equal(levelOf(run({ bodyLengthCm: "53" }), "pet.length.max"), "block");
});

test("边界值不误伤：15kg / 40cm / 52cm 通过", () => {
  const r = run({ weightKg: "15", shoulderCm: "40", bodyLengthCm: "52" });
  assert.deepEqual(keys(r.blocks), []);
});

test("怀孕、生病 → 拦截", () => {
  assert.equal(levelOf(run({ states: ["pregnant"] }), "pet.pregnancy.historical"), "block");
  assert.equal(levelOf(run({ states: ["sick"] }), "pet.health.review"), "block");
});

test("哺乳期、分娩后7天 → 警告而非拦截", () => {
  assert.equal(levelOf(run({ states: ["lactating"] }), "pet.lactation.historical"), "warn");
  assert.equal(levelOf(run({ states: ["postpartum7"] }), "pet.postpartum.historical"), "warn");
});

test("不满 3 月龄 → 拦截；满 3 月但 ≤15 周 → 警告", () => {
  const tooYoung = run({ birthDate: "2026-11-01" }); // 出发日约 7 周
  assert.equal(levelOf(tooYoung, "pet.age.historical"), "block");
  const borderline = run({ birthDate: "2026-09-01" }); // 约 16 周
  assert.deepEqual(keys(run({ birthDate: "2026-08-01" }).blocks), []);
});

test("品种未知 → 待确认", () => {
  assert.equal(levelOf(run({ breed: "unknown" }), "pet.breed.unknown"), "pending");
});

test("短鼻猫 → 警告（告知义务），不是拦截也不是待确认", () => {
  const r = run({ shortNose: "yes" });
  assert.equal(levelOf(r, "pet.shortnose.rail.disclose"), "warn");
  assert.equal(r.blocks.length, 0);
});

test("同行 3 只 = 2 只同行 + 1 只托运 → 警告；超过 3 只一个人带不了 → 拦截", () => {
  assert.equal(levelOf(run({}, { mode: "together", petCount: "3" }), "trip.together.count"), "warn");
  assert.equal(levelOf(run({}, { mode: "together", petCount: "4" }), "trip.together.count"), "block");
  assert.equal(levelOf(run({}, { mode: "alone", petCount: "2" }), "trip.alone.count"), "block");
  assert.deepEqual(keys(run({}, { mode: "together", petCount: "2" }).blocks), []);
  assert.deepEqual(keys(run({}, { mode: "alone", petCount: "1" }).blocks), []);
});

test("免疫未满 21 天 → 拦截；超过 1 年 → 警告；区间内 → 通过", () => {
  assert.equal(levelOf(run({ rabiesDate: "2026-12-10" }), "permit.changning.rabies.window"), "block");
  assert.equal(levelOf(run({ rabiesDate: "2025-01-01" }), "permit.changning.rabies.window"), "warn");
  assert.equal(levelOf(run({ rabiesDate: "2026-09-01" }), "permit.changning.rabies.window"), "ok");
});

test("没有免疫记录 → 待确认", () => {
  assert.equal(levelOf(run({ rabiesDate: "" }), "permit.changning.rabies.window"), "pending");
});

test("无检疫证明 → 待确认", () => {
  assert.equal(levelOf(run({}, { hasPermit: "no" }), "document.permit.required"), "pending");
});

test("上海会提示无纸化只覆盖五省；北京不会", () => {
  assert.equal(levelOf(run({}, { city: "上海" }), "permit.paperless.scope"), "pending");
  assert.equal(levelOf(run({}, { city: "北京" }), "permit.paperless.scope"), undefined);
});

test("展演用途 → 15 天警告；普通运输没有", () => {
  assert.equal(levelOf(run({}, { purpose: "exhibition" }), "permit.declare.exhibition"), "warn");
  assert.equal(levelOf(run({}, { purpose: "transport" }), "permit.declare.exhibition"), undefined);
});

test("三条恒定的人工确认始终存在", () => {
  const k = keys(run().pendings);
  for (const key of ["station.crossdistrict.check", "booking.live.required", "station.handover.appointment"]) {
    assert.ok(k.includes(key), `缺少恒定人工确认 ${key}`);
  }
});

test("倒排时间线：申报日 = 出发-3，出证窗口 = 出发-4，最晚接种 = 申报-21", () => {
  const t = run({}, { date: "2026-12-20" }).timeline;
  assert.equal(t.depart, "2026-12-20");
  assert.equal(t.declareBy, "2026-12-17");
  assert.equal(t.permitEarliest, "2026-12-16");
  assert.equal(t.vaccineLatest, "2026-11-26");
  assert.match(t.validityNote, /5 天/);
});

test("没有出发日期时不产出时间线", () => {
  assert.equal(run({}, { date: "" }).timeline, null);
});

test("垃圾日期不会算出离谱的时间线", () => {
  assert.equal(run({}, { date: "2026-13-40" }).timeline, null);
});

test("清单：上海猫含两苗 + 纸质证 + 免费，且不含抗体", () => {
  const items = buildChecklist({ city: "上海", species: "cat" });
  const ids = items.map((i) => i.id);
  assert.ok(ids.includes("cat-vaccines"));
  assert.ok(ids.includes("paper-cert"));
  assert.ok(ids.includes("free"));
  assert.ok(!JSON.stringify(items).includes("抗体"));
});

test("清单：上海不同区不串用材料清单", () => {
  const changning = buildChecklist({ city: "上海", species: "cat", district: "长宁区" }).map((i) => i.id);
  const putuo = buildChecklist({ city: "上海", species: "cat", district: "普陀区" }).map((i) => i.id);
  assert.ok(!changning.includes("health-report"), "长宁清单不该出现普陀的健康报告");
  assert.ok(putuo.includes("health-report"), "普陀清单应包含健康检查报告");
  const unknown = buildChecklist({ city: "上海", species: "cat", district: "浦东新区" }).map((i) => i.id);
  assert.ok(unknown.includes("district-materials-missing"), "未收录的区要明确提示，而不是套长宁");
});

test("清单：北京猫不追加上海专属项", () => {
  const ids = buildChecklist({ city: "北京", species: "cat" }).map((i) => i.id);
  assert.ok(!ids.includes("paper-cert"));
  assert.ok(!ids.includes("cat-vaccines"));
});

test("清单：三条通用项始终在前", () => {
  const ids = buildChecklist({ city: "上海", species: "dog" }).map((i) => i.id);
  assert.deepEqual(ids.slice(0, 3), ["declare", "handover", "booking"]);
});

test("非猫非犬 → 拦截（服务对象限制）", () => {
  const r = run({ species: "rabbit" });
  assert.equal(levelOf(r, "pet.species.scope"), "block");
});

test("3 月龄免疫范围内、但 ≤15 周 → 警告而非拦截", () => {
  // 出发 2026-12-20，出生 2026-09-15 → 约 96 天 ≈ 13.7 周 ≈ 3.2 个月
  const r = run({ birthDate: "2026-09-15" });
  assert.equal(levelOf(r, "pet.age.historical"), "warn");
  assert.deepEqual(keys(r.blocks), []);
});

test("犬标记烈性犬 → 待确认，不直接拦截", () => {
  const r = run({ species: "dog", breed: "其他 / 混种", restrictedBreed: "yes" });
  assert.equal(levelOf(r, "pet.dogbreed.historical"), "pending");
  assert.deepEqual(keys(r.blocks), []);
});

test("保护野生猫类 → 拦截", () => {
  const r = run({ protectedWild: "yes" });
  assert.equal(levelOf(r, "pet.wildcat.historical"), "block");
});

test("状态不确定 → 待确认", () => {
  const r = run({ states: ["unknown"] });
  assert.equal(levelOf(r, "pet.health.review"), "pending");
});

test("发现项都带 level / title / detail，可被界面直接渲染", () => {
  const r = run({ weightKg: "20", states: ["pregnant"], shortNose: "yes" });
  assert.ok(r.findings.length > 0);
  for (const f of r.findings) {
    assert.ok(["block", "warn", "pending", "ok"].includes(f.level), `非法 level: ${f.level}`);
    assert.ok(f.title && typeof f.title === "string", "缺 title");
    assert.ok(typeof f.detail === "string", "缺 detail");
  }
});
