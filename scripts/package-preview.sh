#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
out="${1:?Pass an output tar.gz path}"
stage=$(mktemp -d)
dir="$stage/mazowe-preview"
mkdir -p "$dir/scripts"
cp scripts/cloud-preview.sh "$dir/scripts/"
cp Dockerfile.preview "$dir/Dockerfile"
printf 'scripts/\n.env*\n.git/\n' > "$dir/.gcloudignore"
mkdir -p .next/standalone/.next
cp -a .next/static .next/standalone/.next/
cp -a public .next/standalone/
tar -czf "$dir/app.tar.gz" -C .next/standalone .
tar -czf "$out" -C "$stage" mazowe-preview
