import { getTrip, updateTrip, deleteTrip } from "../../../../lib/db.js";
import { validateTrip } from "../../../../lib/validation.js";
import { getDb, guard, badRequest, notFound } from "../../../../lib/api-helpers.js";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

// clientId 是设备匿名凭证，等价于这趟行程的访问令牌。
// 所有按 id 的读写都要求匹配；不匹配统一返回 404，不暴露“存在但不属于你”。
const ownedTrip = (id, clientId) => {
  if (!clientId) return null;
  const trip = getTrip(getDb(), id);
  return trip && trip.clientId === clientId ? trip : null;
};

export const GET = guard(async (req, ctx) => {
  const { id } = await ctx.params;
  const clientId = (new URL(req.url).searchParams.get("clientId") || "").trim();
  const trip = ownedTrip(id, clientId);
  return trip ? Response.json({ ok: true, trip }) : notFound();
});

export const PATCH = guard(async (req, ctx) => {
  const { id } = await ctx.params;
  const body = await req.json().catch(() => null);
  const clientId =
    body && typeof body === "object" ? String(body.clientId || "").trim() : "";
  const cur = ownedTrip(id, clientId);
  if (!cur) return notFound();

  const db = getDb();
  const merged = { ...cur, ...body };
  const checked = validateTrip(merged);
  if (!checked.ok) return badRequest(checked.errors);

  const trip = updateTrip(db, id, checked.value);
  return Response.json({ ok: true, trip });
});

export const DELETE = guard(async (req, ctx) => {
  const { id } = await ctx.params;
  const clientId = (new URL(req.url).searchParams.get("clientId") || "").trim();
  if (!ownedTrip(id, clientId)) return notFound();
  return deleteTrip(getDb(), id) ? Response.json({ ok: true }) : notFound();
});
