#!/usr/bin/env bash
# Visual-family audit: measures every visual in a gallery (word count, radius
# inventory, root opacity, ground rotation) and proves the stage is one fixed,
# immobile box. Exits non-zero if any cell busts its budget or the stage
# deforms — gate on the exit code, not on reading the printout.
#
#   ./audit-visual-family.sh <config.json | '{"url":...}'>
#
# The argument is a path to a JSON config file, or the JSON itself. Fields
# (kuote gallery values as the example):
#   url            "http://localhost:3100/dev/kuote/gallery"
#   cellSelector   "[id^='gallery-']"   — one element per visual
#   idPrefix       "gallery-"           — stripped from cell ids for the report
#   scopeSelector  ".kuote-scope"       — the micro-UI scope inside each cell
#   wordBudget     70                   — max words of copy per visual
#   allowedRadii   ["26px","18px","11px","3px","999px"]  — the only corner
#                  radii the family may paint; anything else fails
#   liveCellSelector "[data-visual-id]" — optional; the cells as addressed on
#                  the live (animated) pass, if different from cellSelector
set -euo pipefail
CONFIG="${1:?usage: audit-visual-family.sh <config.json | json-string>}"
HERE="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
mkdir -p ~/.dev-browser/tmp
if [ -f "$CONFIG" ]; then cp "$CONFIG" ~/.dev-browser/tmp/visual-family-config.json
else printf '%s' "$CONFIG" > ~/.dev-browser/tmp/visual-family-config.json; fi

out="$(mktemp)"; trap 'rm -f "$out"' EXIT
dev-browser --headless --timeout 240 run "$HERE/audit-visual-family.js" | tee "$out"
# the exit code IS the gate: non-zero unless the audit ended in PASS
grep -q '^VERDICT: PASS' "$out"
