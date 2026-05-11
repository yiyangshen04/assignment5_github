#!/usr/bin/env bash
set -euo pipefail

URL="${1:-https://quickpizza.grafana.com/}"
OUT_DIR="reports"

mkdir -p "$OUT_DIR" results

npx --yes lighthouse@latest "$URL" \
  --only-categories=performance \
  --output=json \
  --output=html \
  --output-path="$OUT_DIR/quickpizza-mobile" \
  --chrome-flags="--headless=new" \
  2>&1 | tee results/mobile-lighthouse-output.txt

npx --yes lighthouse@latest "$URL" \
  --preset=desktop \
  --only-categories=performance \
  --output=json \
  --output=html \
  --output-path="$OUT_DIR/quickpizza-desktop" \
  --chrome-flags="--headless=new" \
  2>&1 | tee results/desktop-lighthouse-output.txt
