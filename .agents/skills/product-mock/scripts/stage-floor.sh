#!/usr/bin/env bash
# Painted-extent stage floor: proves no cell's painted content leaves its
# stage box at any of four animation phases, and reports how short the stage
# could go ("is there a minimum height that won't cut the animation?" is a
# measurement, not a taste call). Transparent wrappers are skipped — they
# stretch to the stage and lie.
#
#   ./stage-floor.sh <config.json | json-string>
#
# kuote worked example:
#   { "url": "http://localhost:3100/dev/kuote/gallery",
#     "cellSelector": "[id^='gallery-']", "idPrefix": "gallery-",
#     "stageSelector": "[style*='isolation']" }
set -euo pipefail
CONFIG="${1:?usage: stage-floor.sh <config.json | json-string>}"
HERE="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
mkdir -p ~/.dev-browser/tmp
if [ -f "$CONFIG" ]; then cp "$CONFIG" ~/.dev-browser/tmp/stage-floor-config.json
else printf '%s' "$CONFIG" > ~/.dev-browser/tmp/stage-floor-config.json; fi

out="$(mktemp)"; trap 'rm -f "$out"' EXIT
dev-browser --headless --timeout 240 run "$HERE/stage-floor.js" | tee "$out"
grep -q '^VERDICT: PASS' "$out"
