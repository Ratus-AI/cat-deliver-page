import { getTrip, updateTrip, deleteTrip } from "../../../../lib/db.js";
import { validateTrip } from "../../../../lib/validation.js";
import { getDb, guard, badRequest, notFound } from "../../../../lib/api-helpers.js";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export const GET = guard(async (_req, ctx) => {
  const { id } = await ctx.params;
  const trip = getTrip(getDb(), id);
  return trip ? Response.json({ ok: true, trip }) : notFound();
});

export const PATCH = guard(async (req, ctx) => {
  const { id } = await ctx.params;
  const db = getDb();
  const cur = getTrip(db, id);
  if (!cur) return notFound();

  const body = await req.json().catch(() => null);
  const merged = { ...cur, ...(body && typeof body === "object" ? body : {}) };
  const checked = validateTrip(merged);
  if (!checked.ok) return badRequest(checked.errors);

  const trip = updateTrip(db, id, checked.value);
  return Response.json({ ok: true, trip });
});

export const DELETE = guard(async (_req, ctx) => {
  const { id } = await ctx.params;
  return deleteTrip(getDb(), id) ? Response.json({ ok: true }) : notFound();
});
