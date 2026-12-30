#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
export NEXT_PUBLIC_SUPABASE_URL=http://127.0.0.1:5559 NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=local-test-only
export DATABASE_URL=postgresql://postgres:ci@127.0.0.1:5478/mazowe_ci
export NEXT_TELEMETRY_DISABLED=1
node_modules/.bin/prisma migrate deploy
node_modules/.bin/next build
node tests/auth-fixture.cjs &
auth=$!
cp -a .next/static .next/standalone/.next/
cp -a public .next/standalone/
HOSTNAME=127.0.0.1 PORT=3100 node .next/standalone/server.js &
server=$!
trap 'kill "$server" "$auth" 2>/dev/null || true' EXIT
curl -fsS --retry 10 --retry-connrefused --retry-delay 1 http://127.0.0.1:3100/ -o /dev/null
kill -0 "$auth" "$server"
python tests/portal.py
python tests/guide.py
