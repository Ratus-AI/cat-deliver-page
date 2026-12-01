import { listTripsSince, listEvents } from "../../../lib/db.js";
import { validateStatsQuery } from "../../../lib/validation.js";
import { summarize } from "../../../lib/stats.js";
import { getDb, guard } from "../../../lib/api-helpers.js";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export const GET = guard(async (req) => {
  const { days } = validateStatsQuery(new URL(req.url).searchParams);
  const since = new Date(Date.now() - days * 86400000).toISOString();
  const db = getDb();
  const summary = summarize({ trips: listTripsSince(db, since), events: listEvents(db, { sinceISO: since }), days });
  return Response.json({ ok: true, ...summary });
});
