import { getClientId } from "./client.js";
import { withBasePath } from "./base-path.js";

// 手账存储层：本地优先 + 服务端持久化。
// 断网、隐私模式下照常能用（本地）；联网后自动补同步。
export const NOTEBOOK_KEY = "mhz-notebook-v1";

export const readTrips = () => {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(NOTEBOOK_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed)
      ? parsed
          .filter((t) => t && typeof t === "object" && typeof t.id === "string")
          .map((t) => ({ ...t, done: Array.isArray(t.done) ? t.done : [] }))
      : [];
  } catch {
    return [];
  }
};

export const writeTrips = (trips) => {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(NOTEBOOK_KEY, JSON.stringify(trips));
  } catch {
    /* 配额满或隐私模式：静默失败 */
  }
};

export const makeTrip = (draft) => ({
  id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
  title: "",
  petName: "",
  species: "cat",
  city: "上海",
  district: "",
  date: "",
  trainNo: "",
  purpose: "transport",
  done: [],
  pendingSync: true,
  ...draft,
});

/** 标题是派生值：数据库不存它，避免同步后本地标题被服务端覆盖丢失 */
export const tripLabel = (trip) =>
  trip?.title || `${trip?.petName || "这趟"}的出行清单`;

/** 进度：只统计清单里真实存在的项，陈旧 id 不虚增 */
export const progressOf = (trip, items) => {
  const ids = new Set(items.map((i) => i.id));
  const doneIds = (trip.done || []).filter((d) => ids.has(d));
  const pct = items.length ? Math.round((doneIds.length / items.length) * 100) : 0;
  return { done: doneIds.length, total: items.length, pct };
};

// ---------- 服务端同步（失败即降级，不抛错）----------
const api = async (path, init) => {
  const res = await fetch(withBasePath(path), { ...init, headers: { "content-type": "application/json", ...(init?.headers || {}) } });
  if (!res.ok) throw new Error(`${res.status}`);
  return res.json();
};

const toServer = (t) => ({
  id: t.id,
  clientId: typeof window !== "undefined" ? getClientId() : "",
  petName: t.petName,
  species: t.species,
  breed: t.breed || "",
  city: t.city,
  district: t.district,
  date: t.date,
  trainNo: t.trainNo,
  purpose: t.purpose || "transport",
  mode: t.mode || "together",
  petCount: t.petCount ?? 1,
  done: t.done || [],
});

/** 拉服务端行程，按 id 合并进本地（本地有、服务端没有的保留为待同步） */
export async function syncTrips() {
  try {
    // 只拉本设备的行程：不带 clientId 会把别人的数据也拉进本地
    const cid = getClientId();
    const data = await api(`/api/trips?limit=200&clientId=${encodeURIComponent(cid)}`);
    const local = readTrips();
    const localById = new Map(local.map((t) => [t.id, t]));
    // 服务端不存 title（派生值），同步时保留本地自定义标题，避免被远端覆盖丢失
    const remote = (data.trips || []).map((t) => ({
      ...t,
      title: localById.get(t.id)?.title || t.title || "",
      pendingSync: false,
    }));
    const byId = new Map(remote.map((t) => [t.id, t]));
    for (const t of local) if (!byId.has(t.id)) byId.set(t.id, t);
    const merged = [...byId.values()].sort((a, b) => String(b.createdAt || b.id).localeCompare(String(a.createdAt || a.id)));
    writeTrips(merged);
    // 上次离线保存的行程 pendingSync=true：联网后自动补推，否则永远只留在本机
    const retry = merged.filter((t) => t.pendingSync && t.species && t.city);
    if (retry.length) {
      await Promise.allSettled(retry.map((t) => pushTrip(t)));
      return readTrips();
    }
    return merged;
  } catch {
    return readTrips();
  }
}

/** 新建并落库 */
export const saveFromCheck = (draft) => {
  const trip = makeTrip({ ...draft, title: draft.title || `${draft.petName || "这趟"}的出行清单` });
  writeTrips([trip, ...readTrips()]);
  pushTrip(trip);
  return trip;
};

/** 把一条本地行程推到服务端（幂等：POST 冲突就 PATCH） */
export async function pushTrip(trip) {
  const body = toServer(trip);
  try {
    await api("/api/trips", { method: "POST", body: JSON.stringify(body) });
    markSynced(trip.id, true);
    return true;
  } catch {
    try {
      await api(`/api/trips/${encodeURIComponent(trip.id)}`, { method: "PATCH", body: JSON.stringify(body) });
      markSynced(trip.id, true);
      return true;
    } catch {
      return false;
    }
  }
}

/** 只同步勾选状态（最高频的写） */
export async function pushDone(trip) {
  try {
    await api(`/api/trips/${encodeURIComponent(trip.id)}`, {
      method: "PATCH",
      body: JSON.stringify(toServer(trip)),
    });
    markSynced(trip.id, true);
    return true;
  } catch {
    return false;
  }
}

export async function removeTrip(id) {
  try {
    const cid = getClientId();
    await api(`/api/trips/${encodeURIComponent(id)}?clientId=${encodeURIComponent(cid)}`, { method: "DELETE" });
  } catch {
    /* 本地照样删 */
  }
  writeTrips(readTrips().filter((t) => t.id !== id));
}

function markSynced(id, synced) {
  writeTrips(readTrips().map((t) => (t.id === id ? { ...t, pendingSync: !synced } : t)));
}
