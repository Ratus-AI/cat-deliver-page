// SQLite 访问层：连接、迁移、CRUD。唯一碰数据库的文件。
import Database from "better-sqlite3";
import { mkdirSync } from "node:fs";
import path from "node:path";
import { randomUUID } from "node:crypto";

export const SCHEMA_VERSION = 1;

export const DATA_DIR = process.env.DATA_DIR
  ? path.resolve(process.env.DATA_DIR)
  : path.join(process.cwd(), "data");

export const DATABASE_PATH = process.env.DATABASE_PATH
  ? path.resolve(process.env.DATABASE_PATH)
  : path.join(DATA_DIR, "maohaizi.sqlite");

const MIGRATIONS = [
  // v1：初始表。与 db/schema.sql 保持一致。
  `
  CREATE TABLE IF NOT EXISTS schema_migrations (
    version    INTEGER PRIMARY KEY,
    applied_at TEXT NOT NULL
  );
  CREATE TABLE IF NOT EXISTS trips (
    id          TEXT PRIMARY KEY,
    created_at  TEXT NOT NULL,
    updated_at  TEXT NOT NULL,
    client_id   TEXT NOT NULL DEFAULT '',
    pet_name    TEXT NOT NULL DEFAULT '',
    species     TEXT NOT NULL,
    breed       TEXT NOT NULL DEFAULT '',
    city        TEXT NOT NULL,
    district    TEXT NOT NULL DEFAULT '',
    depart_date TEXT,
    train_no    TEXT NOT NULL DEFAULT '',
    purpose     TEXT NOT NULL DEFAULT 'transport',
    mode        TEXT NOT NULL DEFAULT 'together',
    pet_count   INTEGER NOT NULL DEFAULT 1,
    done        TEXT NOT NULL DEFAULT '[]'
  );
  CREATE INDEX IF NOT EXISTS idx_trips_created ON trips(created_at DESC);
  CREATE INDEX IF NOT EXISTS idx_trips_city    ON trips(city);
  CREATE INDEX IF NOT EXISTS idx_trips_client  ON trips(client_id);
  CREATE TABLE IF NOT EXISTS events (
    id        INTEGER PRIMARY KEY AUTOINCREMENT,
    at        TEXT NOT NULL,
    kind      TEXT NOT NULL,
    client_id TEXT NOT NULL DEFAULT '',
    city      TEXT,
    species   TEXT,
    payload   TEXT NOT NULL DEFAULT '{}'
  );
  CREATE INDEX IF NOT EXISTS idx_events_kind_at ON events(kind, at DESC);
  CREATE INDEX IF NOT EXISTS idx_events_at      ON events(at DESC);
  `,
];

/** 打开数据库并跑迁移。测试传 :memory: 或临时路径。 */
export function openDatabase(file = DATABASE_PATH) {
  if (file !== ":memory:") mkdirSync(path.dirname(file), { recursive: true });
  const db = new Database(file);
  db.pragma("busy_timeout = 5000");
  db.pragma("journal_mode = WAL");
  db.pragma("foreign_keys = ON");
  migrate(db);
  return db;
}

export function migrate(db) {
  db.exec(`CREATE TABLE IF NOT EXISTS schema_migrations (version INTEGER PRIMARY KEY, applied_at TEXT NOT NULL)`);
  const applied = new Set(db.prepare("SELECT version FROM schema_migrations").all().map((r) => r.version));
  for (let v = 1; v <= MIGRATIONS.length; v += 1) {
    if (applied.has(v)) continue;
    db.transaction(() => {
      db.exec(MIGRATIONS[v - 1]);
      db.prepare("INSERT INTO schema_migrations (version, applied_at) VALUES (?, ?)").run(v, new Date().toISOString());
    })();
  }
  return MIGRATIONS.length;
}

// ---------- trips ----------
const rowToTrip = (r) =>
  r && {
    id: r.id,
    createdAt: r.created_at,
    updatedAt: r.updated_at,
    clientId: r.client_id,
    petName: r.pet_name,
    species: r.species,
    breed: r.breed,
    city: r.city,
    district: r.district,
    date: r.depart_date || "",
    trainNo: r.train_no,
    purpose: r.purpose,
    mode: r.mode,
    petCount: r.pet_count,
    done: (() => {
      const v = safeJson(r.done, []);
      return Array.isArray(v) ? v : [];
    })(),
  };

const safeJson = (s, fallback) => {
  try {
    const v = JSON.parse(s);
    return v ?? fallback;
  } catch {
    return fallback;
  }
};

export function createTrip(db, input) {
  const now = new Date().toISOString();
  const id = input.id || randomUUID();
  db.prepare(
    `INSERT INTO trips (id, created_at, updated_at, client_id, pet_name, species, breed, city, district,
                        depart_date, train_no, purpose, mode, pet_count, done)
     VALUES (@id, @now, @now, @client_id, @pet_name, @species, @breed, @city, @district,
             @depart_date, @train_no, @purpose, @mode, @pet_count, @done)`
  ).run({
    id,
    now,
    client_id: input.clientId || "",
    pet_name: input.petName || "",
    species: input.species,
    breed: input.breed || "",
    city: input.city,
    district: input.district || "",
    depart_date: input.date || null,
    train_no: input.trainNo || "",
    purpose: input.purpose || "transport",
    mode: input.mode || "together",
    pet_count: input.petCount ?? 1,
    done: JSON.stringify(input.done || []),
  });
  return getTrip(db, id);
}

export function getTrip(db, id) {
  return rowToTrip(db.prepare("SELECT * FROM trips WHERE id = ?").get(id));
}

export function listTrips(db, { clientId = "", limit = 50 } = {}) {
  const rows = clientId
    ? db.prepare("SELECT * FROM trips WHERE client_id = ? ORDER BY created_at DESC LIMIT ?").all(clientId, limit)
    : db.prepare("SELECT * FROM trips ORDER BY created_at DESC LIMIT ?").all(limit);
  return rows.map(rowToTrip);
}

export function updateTrip(db, id, patch) {
  const cur = getTrip(db, id);
  if (!cur) return null;
  const next = { ...cur, ...patch, updatedAt: new Date().toISOString() };
  db.prepare(
    `UPDATE trips SET updated_at=@updated_at, pet_name=@pet_name, species=@species, breed=@breed,
       city=@city, district=@district, depart_date=@depart_date, train_no=@train_no,
       purpose=@purpose, mode=@mode, pet_count=@pet_count, done=@done WHERE id=@id`
  ).run({
    id,
    updated_at: next.updatedAt,
    pet_name: next.petName || "",
    species: next.species,
    breed: next.breed || "",
    city: next.city,
    district: next.district || "",
    depart_date: next.date || null,
    train_no: next.trainNo || "",
    purpose: next.purpose || "transport",
    mode: next.mode || "together",
    pet_count: next.petCount ?? 1,
    done: JSON.stringify(next.done || []),
  });
  return getTrip(db, id);
}

export function deleteTrip(db, id) {
  return db.prepare("DELETE FROM trips WHERE id = ?").run(id).changes > 0;
}

// ---------- events ----------
export function addEvent(db, e) {
  const at = e.at || new Date().toISOString();
  const info = db
    .prepare("INSERT INTO events (at, kind, client_id, city, species, payload) VALUES (?, ?, ?, ?, ?, ?)")
    .run(at, e.kind, e.clientId || "", e.city || null, e.species || null, JSON.stringify(e.payload || {}));
  return { id: info.lastInsertRowid, at, ...e };
}

export function addEvents(db, list) {
  const insert = db.prepare("INSERT INTO events (at, kind, client_id, city, species, payload) VALUES (?, ?, ?, ?, ?, ?)");
  const now = new Date().toISOString();
  const tx = db.transaction((items) => {
    for (const e of items) {
      insert.run(e.at || now, e.kind, e.clientId || "", e.city || null, e.species || null, JSON.stringify(e.payload || {}));
    }
    return items.length;
  });
  return tx(list);
}

export function listEvents(db, { sinceISO, kind = "" } = {}) {
  const rows = kind
    ? db.prepare("SELECT * FROM events WHERE at >= ? AND kind = ? ORDER BY at DESC").all(sinceISO, kind)
    : db.prepare("SELECT * FROM events WHERE at >= ? ORDER BY at DESC").all(sinceISO);
  return rows.map((r) => ({ ...r, payload: safeJson(r.payload, {}) }));
}

export function listTripsSince(db, sinceISO) {
  return db.prepare("SELECT * FROM trips WHERE created_at >= ? ORDER BY created_at DESC").all(sinceISO).map(rowToTrip);
}
