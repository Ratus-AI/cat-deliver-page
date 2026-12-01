-- 毛孩子出行手账 · SQLite schema (v1)
-- 运行时由 lib/db.js 自动迁移；本文件是可审阅的 DDL 副本
-- sqlite3 data/maohaizi.sqlite < db/schema.sql

PRAGMA journal_mode = WAL;

CREATE TABLE IF NOT EXISTS schema_migrations (
  version    INTEGER PRIMARY KEY,
  applied_at TEXT NOT NULL
);

-- 一次出行（自查 → 保存的行程）
CREATE TABLE IF NOT EXISTS trips (
  id          TEXT PRIMARY KEY,
  created_at  TEXT NOT NULL,
  updated_at  TEXT NOT NULL,
  client_id   TEXT NOT NULL DEFAULT '',
  pet_name    TEXT NOT NULL DEFAULT '',
  species     TEXT NOT NULL,                     -- cat | dog
  breed       TEXT NOT NULL DEFAULT '',
  city        TEXT NOT NULL,                     -- 办证城市
  district    TEXT NOT NULL DEFAULT '',
  depart_date TEXT,                              -- YYYY-MM-DD
  train_no    TEXT NOT NULL DEFAULT '',
  purpose     TEXT NOT NULL DEFAULT 'transport', -- transport | exhibition
  mode        TEXT NOT NULL DEFAULT 'together',  -- together | alone
  pet_count   INTEGER NOT NULL DEFAULT 1,
  done        TEXT NOT NULL DEFAULT '[]'         -- 已勾选的清单项 id
);
CREATE INDEX IF NOT EXISTS idx_trips_created ON trips(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_trips_city    ON trips(city);
CREATE INDEX IF NOT EXISTS idx_trips_client  ON trips(client_id);

-- 埋点：漏斗与规则命中。匿名，不存证件与个人信息
CREATE TABLE IF NOT EXISTS events (
  id        INTEGER PRIMARY KEY AUTOINCREMENT,
  at        TEXT NOT NULL,
  kind      TEXT NOT NULL,   -- check_start | check_result | trip_saved | library_search | export
  client_id TEXT NOT NULL DEFAULT '',
  city      TEXT,
  species   TEXT,
  payload   TEXT NOT NULL DEFAULT '{}'
);
CREATE INDEX IF NOT EXISTS idx_events_kind_at ON events(kind, at DESC);
CREATE INDEX IF NOT EXISTS idx_events_at      ON events(at DESC);
