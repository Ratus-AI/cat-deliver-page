// 资料小书架的四维筛选：关键词 × 城市 × 状态 × 分类。
// 抽成纯函数，页面只负责渲染，测试可以直接打。

const HIT_RULE = ["title", "description", "guideNote", "district", "city"];
const HIT_LOCATION = ["title", "address", "phone", "hours", "notes", "description", "district", "city"];

/** 规则里 materials 的标题与说明也参与关键词命中（例如搜"居住证明"能找出长宁猫的清单项） */
const ruleHaystack = (r) => {
  const extra = (r.materials || []).flatMap((m) => [m.title, m.detail]);
  return [...HIT_RULE.map((k) => r[k]), ...extra].filter(Boolean).map(String);
};

const locationHaystack = (l) => HIT_LOCATION.map((k) => l[k]).filter(Boolean).map(String);

const hit = (parts, kw) => !kw || parts.some((s) => s.includes(kw));

/** 分类页签对机构记录的可见性：铁路承运/品种与状态 不展示机构 */
const locationVisible = (tab, role) => {
  if (tab === "all") return true;
  if (tab === "permit") return role !== "station";
  if (tab === "station") return role === "station";
  return false;
};

export function filterRules(rules, { q = "", city = "all", status = "all", tab = "all" } = {}) {
  const kw = String(q).trim();
  return rules.filter((r) => {
    if (tab !== "all" && r.category !== tab) return false;
    if (city !== "all" && r.city !== city) return false;
    if (status !== "all" && r.status !== status) return false;
    return hit(ruleHaystack(r), kw);
  });
}

export function filterLocations(locations, { q = "", city = "all", status = "all", tab = "all" } = {}) {
  const kw = String(q).trim();
  return locations.filter((l) => {
    if (!locationVisible(tab, l.locationRole)) return false;
    if (city !== "all" && l.city !== city) return false;
    if (status !== "all" && l.status !== status) return false;
    return hit(locationHaystack(l), kw);
  });
}

export function filterKnowledge({ rules, locations }, opts = {}) {
  const ruleHits = filterRules(rules, opts);
  const locationHits = filterLocations(locations, opts);
  return { rules: ruleHits, locations: locationHits, total: ruleHits.length + locationHits.length };
}
