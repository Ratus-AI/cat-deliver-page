import { rules } from "./data/rules.js";
import { addDays, diffDays, fmtDate, parseDate } from "./labels.js";

const byKey = (k) => rules.find((r) => r.ruleKey === k);

/**
 * 出行自查判定
 * pet:  { species, breed, weightKg, shoulderCm, bodyLengthCm, birthDate, states[], health, shortNose, protectedWild, rabiesDate }
 * trip: { date, city, district, mode: together|alone, petCount, hasPermit, trainNo }
 */
export function evaluate(pet, trip) {
  const findings = [];
  const push = (level, ruleKey, title, detail) => {
    const r = byKey(ruleKey);
    findings.push({ level, ruleKey, title: title || r?.title, detail, status: r?.status });
  };

  const isCat = pet.species === "cat";
  const isDog = pet.species === "dog";

  // ---- 身份与体型 ----
  if (!isCat && !isDog) {
    push("block", "pet.species.scope", null, "本服务只针对家庭驯养猫犬，其他动物没有通用入口。");
  }
  if (num(pet.weightKg) > 15) {
    push("block", "pet.weight.max", null, `登记体重 ${num(pet.weightKg)}kg，超过单只 15kg 上限（含运输箱）。`);
  }
  if (num(pet.shoulderCm) > 40) {
    push("block", "pet.shoulder.max", null, `登记肩高 ${num(pet.shoulderCm)}cm，超过 40cm 上限（含运输箱）。`);
  }
  if (num(pet.bodyLengthCm) > 52) {
    push("block", "pet.length.max", null, `登记身长 ${num(pet.bodyLengthCm)}cm，超过 52cm 上限（含运输箱）。`);
  }

  // ---- 状态 ----
  const states = pet.states || [];
  if (states.includes("pregnant")) push("block", "pet.pregnancy.historical", null, "承运方公开说明把孕期列为不承运情形。");
  if (states.includes("sick")) push("block", "pet.health.review", null, "不适状态不能由工具判断适运，需兽医与承运方确认。");
  if (states.includes("lactating")) push("warn", "pet.lactation.historical", null, "哺乳期是独立条件，不能与分娩后 7 天合并。");
  if (states.includes("postpartum7")) push("warn", "pet.postpartum.historical", null, "分娩后 7 天内需单独识别。");
  if (states.includes("unknown")) push("pending", "pet.health.review", "状态还不能确定", "先做一次体检，再按兽医结论核对适运条件。");
  if (states.includes("under15w")) {
    push("warn", "pet.age.historical", "托运时不超过 15 周龄", "你勾选了「不超过 15 周龄」这一历史边界；2025 承运说明把它列为需重点确认的情形，请以出生日期和出发日精确核算。");
  }
  if (states.includes("heat")) {
    push("pending", "pet.health.review", "发情期需要承运方确认", "发情期不在公开禁运清单里，但现场状态可能影响受理，出发前向承运方确认。");
  }
  if (states.includes("surgery")) {
    push("pending", "pet.health.review", "术后恢复期需要确认", "术后恢复期是否适运由兽医和承运方判断，工具不能给出适运结论。");
  }

  // ---- 年龄 ----
  const birth = parseDate(pet.birthDate);
  const depart = parseDate(trip.date);
  if (birth && depart) {
    const days = diffDays(depart, birth);
    const weeks = days / 7;
    const months = days / 30.4;
    if (months < 3) {
      push("block", "pet.age.historical", "不足 3 月龄", `按出发日计算约 ${perWeek(weeks)}，官方口径把 3 月龄以下列为禁运。`);
    } else if (weeks <= 15) {
      push("warn", "pet.age.historical", null, `按出发日计算约 ${perWeek(weeks)}；2025 承运说明的边界是「不超过 15 周」，需向承运方确认。`);
    }
  }

  // ---- 品种 ----
  if (pet.breed === "unknown" || !pet.breed) {
    push("pending", "pet.breed.unknown", null, "品种未知或混种需明确记录，不能自动补成普通猫犬。");
  }
  if (pet.shortNose === "yes") {
    push("warn", "pet.shortnose.rail.disclose", "短鼻类需要主动告知",
      "官方问答要求：短鼻类猫犬因呼吸道较短，交由工作人员重点关注，办理与交接时主动说明品种即可。铁路不禁运短鼻；禁运的是航空公司。");
  }
  if (isDog && pet.restrictedBreed === "yes") {
    push("pending", "pet.dogbreed.historical", null, "烈性犬及混种需按承运方当前名单复核。");
  }
  if (pet.protectedWild === "yes") {
    push("block", "pet.wildcat.historical", null, "保护野生猫类不属于普通宠物托运范围。");
  }

  // ---- 数量与模式 ----
  const count = num(trip.petCount) || 1;
  // 一个人能处理的极限是 3 只：同行 2 只 + 单独托运 1 只。
  // 3 只不是不能办，是要拆成两条线、两套证件；超过 3 只才真的一个人带不了。
  if (trip.mode === "together") {
    if (count > 3) {
      push("block", "trip.together.count", null, "一个人最多处理 3 只（同行 2 只 + 托运 1 只）；超过 3 只需要多位成人同行，证件也要一起办。");
    } else if (count === 3) {
      push("warn", "trip.together.count", "3 只需要拆开安排", "同行 2 只走一趟额度，另 1 只单独托运；两套检疫证明要分别办，别混在一起。");
    }
  }
  if (trip.mode === "alone" && count > 1) {
    push("block", "trip.alone.count", null, "单独行每人每趟最多 1 只；再多一个人带不了，需要拆成多人或多趟。");
  }

  // ---- 免疫与证明时效 ----
  const rabies = parseDate(pet.rabiesDate);
  if (!rabies) {
    push("pending", "permit.changning.rabies.window", "还没有狂犬免疫记录", "多数地区要求免疫在保护期内；上海长宁另有「超过 21 天」的地方门槛，具体以当地受理口径为准。");
  } else if (depart) {
    const elapsed = diffDays(depart, rabies);
    if (elapsed < 21) {
      push("block", "permit.changning.rabies.window", null, `接种日到出发日只有 ${elapsed} 天，未满 21 天；长宁明确不予受理，其他区也建议先问。`);
    } else if (elapsed > 365) {
      push("warn", "permit.changning.rabies.window", null, `接种已 ${elapsed} 天，超过 1 年需重新免疫。`);
    } else {
      push("ok", "permit.changning.rabies.window", "免疫时点正常", `接种后 ${elapsed} 天，落在「满 21 天、未满 1 年」区间内。`);
    }
  }

  if (trip.hasPermit !== "yes") {
    push("pending", "document.permit.required", null, "交接时必须出示有效期内的检疫证明；预约成功不代表材料已完成。");
  }

  // ---- 用途与出证形式 ----
  if (trip.purpose === "exhibition") {
    push("warn", "permit.declare.exhibition", null, "展览／演出／比赛用途须提前 15 天申报，不是 3 天。");
  }
  if (trip.city === "上海") {
    push("pending", "permit.paperless.scope", null, "上海无纸化 A 证只覆盖安徽/江苏/浙江/山东/河南；发往其他省市须提前说明要纸质版。");
  }

  // ---- 永远需要人工确认的三条 ----
  push("pending", "station.crossdistrict.check", null, "地方能签发不等于本次证明已获车站验收，跨区办证与车站验收是两层。");
  push("pending", "booking.live.required", null, "本工具没有接入铁路实时仓位或票价，车次与仓位必须以 12306 本次查询为准。");
  push("pending", "station.handover.appointment", null, "到站交接按官方订单约定时间，旧攻略的到站时间不通用。");

  // ---- 时间线 ----
  const timeline = buildTimeline({ depart, rabies, city: trip.city, district: trip.district });

  return {
    findings,
    blocks: findings.filter((f) => f.level === "block"),
    warns: findings.filter((f) => f.level === "warn"),
    pendings: findings.filter((f) => f.level === "pending"),
    oks: findings.filter((f) => f.level === "ok"),
    timeline,
    checklist: buildChecklist({ city: trip.city, species: pet.species, district: trip.district }),
  };
}

const num = (v) => (v === "" || v == null ? NaN : Number(v));
const perWeek = (w) => `${Math.floor(w)} 周（${w.toFixed(1)} 周）`;
const perDay = (d) => `${d} 天`;

function buildTimeline({ depart, rabies, city, district }) {
  if (!depart) return null;
  const declareBy = addDays(depart, -3); // 提前 3 天申报
  const permitEarliest = addDays(depart, -4); // A 证 5 天，含出证当日
  const vaccineLatest = addDays(declareBy, -21); // 申报日时已满 21 天
  const antibodyLatest = addDays(declareBy, -4); // 犬：抗体报告 10–14 天

  return {
    depart: fmtDate(depart),
    vaccineLatest: fmtDate(vaccineLatest),
    declareBy: fmtDate(declareBy),
    permitEarliest: fmtDate(permitEarliest),
    antibodyLatest: fmtDate(antibodyLatest),
    rabiesAge: rabies ? perDay(diffDays(depart, rabies)) : null,
    validityNote: "动物A证（跨省）有效期不超过 5 天，自出证当日计算；上海长宁旧表述写 7 天，与浦东/普陀口径冲突，按 5 天排期。",
    localNote:
      city === "上海"
        ? "上海 16 区统一口径：提前 3 天申报、多数当场办结；闵行需提前至少 3 个工作日预约，宝山 2 个工作日。"
        : city === "北京"
          ? "北京 2026 版名录未公布统一有效期，按证面载明执行；猫犬材料分支分开核对。"
          : "该城市的公开细则尚未收录，先按全国通用规则准备，并向当地受理点确认。",
  };
}

export function buildChecklist({ city, species, district = "" }) {
  const list = rules.filter(
    (r) => r.ruleKey === "permit.carry.documents" && r.materials && r.materials.length && r.city === city
  );
  // 上海按区收录不同的材料清单：必须优先匹配区，不能拿长宁的清单套给普陀。
  // 没填区或填了未收录的区时，只给通用项并明确提示，不猜一个区。
  const normDistrict = (v) => String(v || "").trim().replace(/[区县市]$/, "");
  const forSpecies =
    (district && list.find((r) => r.petType === species && normDistrict(r.district) === normDistrict(district))) ||
    list.find((r) => r.petType === species && !r.district) ||
    null;
  const items = (forSpecies?.materials || []).map((m) => ({
    id: m.id,
    title: m.title,
    detail: m.detail,
    label: m.label,
    important: !!m.important,
    conditional: !!m.conditional,
  }));

  const common = [
    {
      id: "declare",
      title: "提前 3 天申报检疫",
      detail: "《动物检疫管理办法》第八条要求运输动物提前三天向所在地动物卫生监督机构申报；申报与出证时间分别核对。",
      label: "全国规则",
    },
    {
      id: "handover",
      title: "开车前至少 2 小时到出发站中铁快运营业部",
      detail: "携带身份证、检疫证明与宠物；人宠分开，宠物进专用快运柜。",
      label: "铁路承运",
    },
    {
      id: "booking",
      title: "12306 约宠物托运仓位",
      detail: "同行：提前 2 天及以上购票并线上预约；单独行：托运日前 2–5 天，12306／95572／中铁快运小程序。",
      label: "铁路承运",
    },
  ];
  const extra = [];
  if (city === "上海" && !district) {
    extra.push({
      id: "district-required",
      title: "先填写办证区",
      detail: "上海各区材料清单不同，填写饲养地所属区后再核对，不要默认按长宁准备。",
      label: "必填",
      important: true,
    });
  }
  if (city === "上海" && district && !forSpecies) {
    extra.push({
      id: "district-materials-missing",
      title: `${district}的公开材料清单尚未收录`,
      detail: "目前只收录了长宁区、普陀区的公开清单，以及北京的分支材料。请先按全国通用项准备，并向当地区受理点确认本区清单，不要直接套用其他区的材料。",
      label: "待补充",
      important: true,
    });
  }
  if (city === "上海" && species === "cat") {
    extra.push({
      id: "cat-vaccines",
      title: "免疫证明需含狂犬病 + 猫瘟",
      detail: "普陀原文把猫的免疫证明列为狂犬病与猫泛白细胞减少症（猫瘟）；长宁只写狂犬。按两苗准备最稳。",
      label: "上海口径",
    });
  }
  if (city === "上海") {
    extra.push({
      id: "paper-cert",
      title: "确认要不要纸质检疫证明",
      detail: "无纸化 A 证只覆盖安徽/江苏/浙江/山东/河南；发往北京等其他省市，需要纸质版要提前与办理人员说明。",
      label: "容易漏",
    });
  }
  extra.push({
    id: "free",
    title: "出证免费",
    detail: "浦东与普陀官方均写明出具检疫证明与健康报告书不收费；遇到收费要核实。",
    label: "费用",
  });
  return [...common, ...items, ...extra];
}
