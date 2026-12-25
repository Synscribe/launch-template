#!/usr/bin/env bash
# Type gate — fails a page that uses a face outside the roster, a weight over the
# law, or a display size with no tightened tracking.
#   ./check-fonts.sh http://127.0.0.1:3090/brand/directions/a.html
#
# The roster is type-system.md (Inter, Petrona + a small curated set — never
# Fraunces / Space Grotesk / ad-libbed faces); the weight (300-400, no bold) and
# "tracking tightens with size" laws are jaz-taste-and-type.md. Run it on every
# direction (stage 2) and every built route (stage 5). Exits non-zero on FAIL.
set -uo pipefail
URL="${1:?usage: check-fonts.sh <url>}"
HERE="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
mkdir -p ~/.dev-browser/tmp
printf '%s' "$URL" > ~/.dev-browser/tmp/fonts-target.txt
dev-browser --headless --timeout 120 run "$HERE/check-fonts.js"
[ "$(cat ~/.dev-browser/tmp/fonts-verdict.txt 2>/dev/null)" = PASS ]
