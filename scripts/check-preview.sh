#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
stage=$(mktemp -d)
bash scripts/package-preview.sh "$stage/preview.tar.gz"
tar -xzf "$stage/preview.tar.gz" -C "$stage"
docker build -t mazowe-preview:ci "$stage/mazowe-preview"
id=$(docker run -d --rm -p 127.0.0.1:8088:8080 mazowe-preview:ci)
trap 'docker stop "$id" >/dev/null' EXIT
url=http://127.0.0.1:8088
curl -fsS --retry 12 --retry-connrefused --retry-delay 1 "$url/" > "$stage/home"
grep -Fq 'Mazowe College' "$stage/home"
curl -fsS "$url/apply" > "$stage/portal"
grep -Fq 'New applications are closed' "$stage/portal"
curl -fsS "$url/images/hero-maize-field.png" -o /dev/null
