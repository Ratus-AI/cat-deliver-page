import { createTrip, listTrips, getTrip } from "../../../lib/db.js";
import { validateTrip } from "../../../lib/validation.js";
import { getDb, guard, badRequest } from "../../../lib/api-helpers.js";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export const GET = guard(async (req) => {
  const url = new URL(req.url);
  const clientId = (url.searchParams.get("clientId") || "").trim();
  // clientId 是这台设备的匿名凭证；没有它就拒绝，绝不能退化成“列出全部”
  if (!clientId) return badRequest([{ field: "clientId", message: "缺少设备标识" }]);
  const limit = Math.min(Math.max(Number(url.searchParams.get("limit")) || 50, 1), 200);
  return Response.json({ ok: true, trips: listTrips(getDb(), { clientId, limit }) });
});

export const POST = guard(async (req) => {
  const body = await req.json().catch(() => null);
  const checked = validateTrip(body);
  if (!checked.ok) return badRequest(checked.errors);
  if (!checked.value.clientId) return badRequest([{ field: "clientId", message: "缺少设备标识" }]);
  const db = getDb();
  if (checked.value.id && getTrip(db, checked.value.id)) {
    return Response.json({ ok: false, error: "exists" }, { status: 409 });
  }
  const trip = createTrip(db, checked.value);
  return Response.json({ ok: true, trip }, { status: 201 });
});
