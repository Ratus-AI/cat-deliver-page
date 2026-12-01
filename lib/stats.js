// 使用量统计：纯函数，输入是数据库里查出来的行，输出是可直接渲染的结构。
// 统计口径尽量简单，能用一行话说清楚：
//   多少人开始自查 → 多少人拿到结论 → 多少人保存了行程（漏斗）
//   大家卡在哪个拦截项（规则命中率）
//   哪些城市/物种/用途最多
//   清单完成度分布（说明工具是否被真用）

const dayKey = (iso) => String(iso).slice(0, 10);

const inc = (map, key, by = 1) => map.set(key, (map.get(key) || 0) + by);
const top = (map, n = 10) =>
  [...map.entries()].sort((a, b) => b[1] - a[1]).slice(0, n).map(([key, count]) => ({ key, count }));

/** 从 check_result 事件的 payload 里数规则命中 */
function countFindings(events, field) {
  const m = new Map();
  for (const e of events) {
    if (e.kind !== "check_result") continue;
    const arr = e.payload?.[field];
    if (!Array.isArray(arr)) continue;
    for (const item of arr) {
      const key = typeof item === "string" ? item : item?.ruleKey;
      if (key) inc(m, key);
    }
  }
  return m;
}

const pct = (a, b) => (b > 0 ? Math.round((a / b) * 1000) / 10 : 0);

export function summarize({ trips = [], events = [], days = 30, now = new Date() } = {}) {
  const since = new Date(now.getTime() - days * 86400000).toISOString();

  const startCount = events.filter((e) => e.kind === "check_start").length;
  const resultCount = events.filter((e) => e.kind === "check_result").length;
  const savedCount = events.filter((e) => e.kind === "trip_saved").length;
  const searchCount = events.filter((e) => e.kind === "library_search").length;
  const exportCount = events.filter((e) => e.kind === "export").length;

  // 按天
  const byDay = new Map();
  for (const e of events) if (e.kind === "check_start") inc(byDay, dayKey(e.at));
  for (const t of trips) inc(byDay, dayKey(t.createdAt || t.created_at));
  const timeline = [...byDay.entries()].sort(([a], [b]) => (a < b ? -1 : 1)).map(([date, count]) => ({ date, count }));

  // 分布
  const byCity = new Map();
  const bySpecies = new Map();
  const byPurpose = new Map();
  for (const t of trips) {
    inc(byCity, t.city || "未知");
    inc(bySpecies, t.species || "未知");
    inc(byPurpose, t.purpose || "transport");
  }

  // 清单完成度
  const ratios = trips.map((t) => {
    const done = Array.isArray(t.done) ? t.done.length : 0;
    return done;
  });
  const avgDone = ratios.length ? Math.round((ratios.reduce((a, b) => a + b, 0) / ratios.length) * 10) / 10 : 0;
  const completedTrips = ratios.filter((n) => n > 0).length;

  const blocks = countFindings(events, "blocks");
  const warns = countFindings(events, "warns");
  const pendings = countFindings(events, "pendings");

  return {
    range: { days, since, until: now.toISOString() },
    funnel: [
      { step: "开始自查", count: startCount, pct: 100 },
      { step: "拿到结论", count: resultCount, pct: pct(resultCount, startCount) },
      { step: "保存行程", count: savedCount, pct: pct(savedCount, startCount) },
      { step: "勾过清单", count: completedTrips, pct: pct(completedTrips, Math.max(trips.length, 1)) },
    ],
    usage: {
      trips: trips.length,
      events: events.length,
      checkStarts: startCount,
      checkResults: resultCount,
      tripSaves: savedCount,
      librarySearches: searchCount,
      exports: exportCount,
      avgDoneItems: avgDone,
    },
    trips: {
      byCity: top(byCity),
      bySpecies: top(bySpecies),
      byPurpose: top(byPurpose),
      avgPetCount: trips.length
        ? Math.round((trips.reduce((a, t) => a + (Number(t.petCount) || 1), 0) / trips.length) * 10) / 10
        : 0,
    },
    outcomes: {
      topBlocks: top(blocks, 10),
      topWarns: top(warns, 10),
      topPendings: top(pendings, 10),
    },
    timeline,
  };
}
