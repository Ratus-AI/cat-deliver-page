import { DATABASE_PATH, SCHEMA_VERSION } from "../../../lib/db.js";
import { getDb, guard } from "../../../lib/api-helpers.js";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export const GET = guard(async () => {
  const db = getDb();
  const trips = db.prepare("SELECT COUNT(*) AS n FROM trips").get().n;
  const events = db.prepare("SELECT COUNT(*) AS n FROM events").get().n;
  const version = db.prepare("SELECT MAX(version) AS v FROM schema_migrations").get().v;
  return Response.json({
    ok: true,
    service: "maohaizi-notebook",
    time: new Date().toISOString(),
    database: DATABASE_PATH,
    schemaVersion: version,
    expectedSchemaVersion: SCHEMA_VERSION,
    counts: { trips, events },
  });
});
