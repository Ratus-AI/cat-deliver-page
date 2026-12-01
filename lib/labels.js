export const CATEGORY_LABEL = {
  railway: "铁路承运",
  permit: "地方办证",
  station: "车站交接",
  breed: "品种与状态",
};

export const CATEGORY_TABS = [
  { key: "all", label: "全部资料" },
  { key: "railway", label: "铁路承运" },
  { key: "permit", label: "地方办证" },
  { key: "station", label: "车站交接" },
  { key: "breed", label: "品种与状态" },
];

export const STATUS_LABEL = {
  published: "公开资料",
  verified: "官方原文已核",
  historical: "历史依据",
  needs_confirmation: "待确认",
};

export const STATUS_FILTERS = [
  { key: "", label: "请选择" },
  { key: "all", label: "全部状态" },
  { key: "published", label: "公开资料" },
  { key: "verified", label: "官方原文已核" },
  { key: "historical", label: "历史依据" },
  { key: "needs_confirmation", label: "待确认" },
];

export const CITY_FILTERS = [
  { key: "", label: "请选择" },
  { key: "all", label: "全部城市" },
  { key: "上海", label: "上海" },
  { key: "北京", label: "北京" },
  { key: "广州", label: "广州" },
  { key: "深圳", label: "深圳" },
  { key: "杭州", label: "杭州" },
  { key: "南京", label: "南京" },
  { key: "武汉", label: "武汉" },
  { key: "成都", label: "成都" },
];

export const badgeClass = (status) => `evidence-badge ${status}`;

export const bracketMeta = (item) => {
  const cat = CATEGORY_LABEL[item.category] || "资料";
  const place = item.district ? `${item.city} / ${item.district}` : item.city || "全国";
  return `${cat} · ${place}`;
};

export const fmtDate = (d) =>
  d ? `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}` : "—";

export const parseDate = (s) => {
  if (typeof s !== "string") return null;
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(s.trim());
  if (!m) return null;
  const [, y, mo, d] = m.map(Number);
  const dt = new Date(y, mo - 1, d);
  if (Number.isNaN(dt.getTime())) return null;
  // 防止 2026-13-40 这类溢出值被 Date 自动滚成 2027-02-08
  if (dt.getFullYear() !== y || dt.getMonth() !== mo - 1 || dt.getDate() !== d) return null;
  return dt;
};

export const addDays = (dt, n) => {
  const d = new Date(dt.getTime());
  d.setDate(d.getDate() + n);
  return d;
};

export const diffDays = (a, b) =>
  Math.round((a.getTime() - b.getTime()) / 86400000);