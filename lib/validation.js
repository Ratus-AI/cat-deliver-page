// 入参校验：纯函数，不碰数据库，便于单测。
const SPECIES = ["cat", "dog"];
const PURPOSE = ["transport", "exhibition"];
const MODE = ["together", "alone"];
const EVENT_KINDS = ["check_start", "check_result", "trip_saved", "library_search", "export"];

const isStr = (v) => typeof v === "string";
const isDate = (v) => {
  if (!isStr(v)) return false;
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(v.trim());
  if (!m) return false;
  const [, y, mo, d] = m.map(Number);
  const dt = new Date(y, mo - 1, d);
  // new Date(2026, 1, 31) 会滚成 3 月 3 日，必须反查字段
  return !Number.isNaN(dt.getTime()) && dt.getFullYear() === y && dt.getMonth() === mo - 1 && dt.getDate() === d;
};

/** 行程输入校验，返回 { ok, value } 或 { ok:false, errors:[{field,message}] } */
export function validateTrip(input) {
  const errors = [];
  const src = input && typeof input === "object" ? input : {};
  const v = {};

  if (!SPECIES.includes(src.species)) errors.push({ field: "species", message: "必须是 cat 或 dog" });
  else v.species = src.species;

  if (!isStr(src.city) || !src.city.trim()) errors.push({ field: "city", message: "缺少办证城市" });
  else v.city = src.city.trim().slice(0, 40);

  if (src.date != null && src.date !== "") {
    if (!isDate(src.date)) errors.push({ field: "date", message: "出发日期格式应为 YYYY-MM-DD" });
    else v.date = src.date.trim();
  } else v.date = "";

  if (src.purpose != null && !PURPOSE.includes(src.purpose)) errors.push({ field: "purpose", message: "用途不合法" });
  else v.purpose = src.purpose || "transport";

  if (src.mode != null && !MODE.includes(src.mode)) errors.push({ field: "mode", message: "托运模式不合法" });
  else v.mode = src.mode || "together";

  const count = src.petCount == null ? 1 : Number(src.petCount);
  if (!Number.isInteger(count) || count < 1 || count > 6) errors.push({ field: "petCount", message: "宠物数量应为 1–6" });
  else v.petCount = count;

  for (const [k, max] of [["petName", 24], ["breed", 40], ["district", 40], ["trainNo", 16], ["clientId", 64]]) {
    if (src[k] != null && !isStr(src[k])) errors.push({ field: k, message: "应为字符串" });
    else v[k] = (src[k] || "").trim().slice(0, max);
  }

  // 客户端生成 id 用于离线幂等同步；必须限制字符集，避免拼进 URL 时出问题
  if (src.id != null) {
    if (!isStr(src.id) || !/^[A-Za-z0-9_-]{1,64}$/.test(src.id)) {
      errors.push({ field: "id", message: "id 只能包含字母数字下划线短横，长度 1–64" });
    } else v.id = src.id;
  }

  if (src.done != null) {
    if (!Array.isArray(src.done) || src.done.some((x) => !isStr(x))) {
      errors.push({ field: "done", message: "done 应为字符串数组" });
    } else v.done = src.done.slice(0, 200).map((x) => x.slice(0, 64));
  } else v.done = [];

  return errors.length ? { ok: false, errors } : { ok: true, value: v };
}

/** 事件批量校验：上限 50 条，非法条目整批拒收（避免脏数据混进来） */
export function validateEvents(input) {
  const errors = [];
  const list = Array.isArray(input) ? input : input?.events;
  if (!Array.isArray(list)) return { ok: false, errors: [{ field: "events", message: "应为数组" }] };
  if (list.length === 0) return { ok: false, errors: [{ field: "events", message: "不能为空" }] };
  if (list.length > 50) return { ok: false, errors: [{ field: "events", message: "单次最多 50 条" }] };

  const value = [];
  for (const [i, e] of list.entries()) {
    if (!e || typeof e !== "object") {
      errors.push({ field: `events[${i}]`, message: "应为对象" });
      continue;
    }
    if (!EVENT_KINDS.includes(e.kind)) {
      errors.push({ field: `events[${i}].kind`, message: `必须是 ${EVENT_KINDS.join(" / ")}` });
      continue;
    }
    if (e.at != null && (!isStr(e.at) || Number.isNaN(Date.parse(e.at)))) {
      errors.push({ field: `events[${i}].at`, message: "at 必须是可解析的时间字符串" });
      continue;
    }
    value.push({
      kind: e.kind,
      at: isStr(e.at) ? e.at : undefined,
      clientId: isStr(e.clientId) ? e.clientId.slice(0, 64) : "",
      city: isStr(e.city) ? e.city.slice(0, 40) : null,
      species: SPECIES.includes(e.species) ? e.species : null,
      payload: e.payload && typeof e.payload === "object" ? e.payload : {},
    });
  }
  return errors.length ? { ok: false, errors } : { ok: true, value };
}

/** 统计查询参数 */
export function validateStatsQuery(searchParams) {
  const raw = Number(searchParams?.get?.("days") ?? 30);
  const days = Number.isFinite(raw) ? Math.min(Math.max(Math.trunc(raw), 1), 365) : 30;
  return { days };
}

export const EVENT_KIND_LIST = EVENT_KINDS;
