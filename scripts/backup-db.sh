#!/bin/bash
# SQLite 在线备份（WAL 安全）：./scripts/backup-db.sh [输出目录]
set -euo pipefail
cd "$(dirname "$0")/.."
DB="${DATABASE_PATH:-${DATA_DIR:-$PWD/data}/maohaizi.sqlite}"
OUT="${1:-$PWD/backups}"
mkdir -p "$OUT"
[ -f "$DB" ] || { echo "找不到数据库：$DB" >&2; exit 1; }
STAMP=$(date +%Y%m%d-%H%M%S)
TARGET="$OUT/maohaizi-$STAMP.sqlite"
sqlite3 "$DB" ".backup '$TARGET'"
echo "已备份 → $TARGET ($(du -h "$TARGET" | cut -f1))"
