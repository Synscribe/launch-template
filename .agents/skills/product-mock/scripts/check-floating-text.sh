#!/usr/bin/env bash
# Floating-text gate: no visible text may sit directly on the photographic
# stage — every text node needs an opaque (or genuinely frosted) ancestor
# surface inside the stage. Exits non-zero on any floating text — gate on the
# exit code, not on reading the printout.
#
#   ./check-floating-text.sh <config.json | '{"url":...}'>
#
# The argument is a path to a JSON config file, or the JSON itself. Fields
# (kuote gallery values as the example):
#   url            "http://localhost:3100/dev/kuote/gallery"
#   cellSelector   "[id^='gallery-']"   — one element per visual
#   idPrefix       "gallery-"           — stripped from cell ids for the report
#   scopeSelector  ".kuote-scope"       — the micro-UI scope inside each cell
#
# The frost exception is fixed, not config: background alpha >= .6 AND a real
# backdrop-filter blur. Tint without blur is not a surface.
set -euo pipefail
CONFIG="${1:?usage: check-floating-text.sh <config.json | json-string>}"
HERE="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
mkdir -p ~/.dev-browser/tmp
if [ -f "$CONFIG" ]; then cp "$CONFIG" ~/.dev-browser/tmp/floating-text-config.json
else printf '%s' "$CONFIG" > ~/.dev-browser/tmp/floating-text-config.json; fi

out="$(mktemp)"; trap 'rm -f "$out"' EXIT
dev-browser --headless --timeout 240 run "$HERE/check-floating-text.js" | tee "$out"
# the exit code IS the gate: non-zero unless the sweep ended in PASS
grep -q '^VERDICT: PASS' "$out"
