#!/bin/bash
# 可靠地（重新）启动生产服务：先按端口精确杀、确认端口空闲、再起、再校验 chunk 一致性。
# 用法：./scripts/serve.sh [端口]   默认 4000
set -euo pipefail
cd "$(dirname "$0")/.."
PORT="${1:-4000}"

echo "→ 清理端口 $PORT"
for pid in $(lsof -nP -tiTCP:$PORT -sTCP:LISTEN 2>/dev/null || true); do
  echo "   kill -9 $pid"
  kill -9 "$pid" 2>/dev/null || true
done
for _ in $(seq 1 20); do
  lsof -nP -tiTCP:$PORT -sTCP:LISTEN >/dev/null 2>&1 || break
  sleep 0.25
done
if lsof -nP -tiTCP:$PORT -sTCP:LISTEN >/dev/null 2>&1; then
  echo "✗ 端口 $PORT 仍被占用，放弃" >&2; exit 1
fi
echo "   端口空闲 ✅"

echo "→ 启动 next start -p $PORT"
nohup node node_modules/next/dist/bin/next start -p "$PORT" > /tmp/mhz-next.log 2>&1 &
for _ in $(seq 1 60); do
  curl -sf -o /dev/null "http://127.0.0.1:$PORT/" && break
  sleep 0.5
done
curl -sf -o /dev/null "http://127.0.0.1:$PORT/" || { echo "✗ 启动失败，日志：" >&2; cat /tmp/mhz-next.log >&2; exit 1; }

echo "→ 校验构建产物一致性"
DISK=$(grep -o 'chunks/app/layout-[a-z0-9]*\.js' .next/server/app/index.html | head -1)
SERVED=$(curl -s "http://127.0.0.1:$PORT/" | grep -o 'chunks/app/layout-[a-z0-9]*\.js' | head -1)
if [ "$DISK" != "$SERVED" ]; then
  echo "✗ hash 不一致：disk=$DISK served=$SERVED" >&2; exit 1
fi
# 逐个抽 chunk，确认没有一个返回 4xx
BAD=0
for c in $(curl -s "http://127.0.0.1:$PORT/" | grep -o '/_next/static/chunks/[^"]*\.js' | sort -u | head -12); do
  code=$(curl -s -o /dev/null -w "%{http_code}" "http://127.0.0.1:$PORT$c")
  [ "$code" = "200" ] || { echo "   ✗ $code $c"; BAD=1; }
done
[ "$BAD" = "0" ] && echo "   全部 chunk 200 ✅"
echo "✅ 服务就绪： http://localhost:$PORT"
