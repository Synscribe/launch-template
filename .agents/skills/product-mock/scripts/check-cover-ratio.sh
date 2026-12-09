#!/usr/bin/env bash
# Artwork displayed off its native aspect (cropped "zoomed in" covers).
#   ./check-cover-ratio.sh <config.json | json-string>
# e.g. { "urls": ["http://localhost:3100/blog"], "selector": ".cover img" }
set -euo pipefail
CONFIG="${1:?usage: check-cover-ratio.sh <config.json | json-string>}"
HERE="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
mkdir -p ~/.dev-browser/tmp
if [ -f "$CONFIG" ]; then cp "$CONFIG" ~/.dev-browser/tmp/cover-ratio-config.json
else printf '%s' "$CONFIG" > ~/.dev-browser/tmp/cover-ratio-config.json; fi
out="$(mktemp)"; trap 'rm -f "$out"' EXIT
dev-browser --headless --timeout 240 run "$HERE/check-cover-ratio.js" | tee "$out"
grep -q '^VERDICT: PASS' "$out"
