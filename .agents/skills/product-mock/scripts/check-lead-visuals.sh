#!/usr/bin/env bash
# First-visual uniqueness ("the twins"): across a directory page's cards,
# warns when neighbours share a visual and fails when one visual carries
# more than maxShare (default 34%) of all leads.
#
#   ./check-lead-visuals.sh <config.json | json-string>
#
# kuote worked example:
#   { "url": "http://localhost:3100/uses",
#     "cardSelector": ".fc, [class*='card']",
#     "idAttr": "data-visual-id" }
set -euo pipefail
CONFIG="${1:?usage: check-lead-visuals.sh <config.json | json-string>}"
HERE="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
mkdir -p ~/.dev-browser/tmp
if [ -f "$CONFIG" ]; then cp "$CONFIG" ~/.dev-browser/tmp/lead-visuals-config.json
else printf '%s' "$CONFIG" > ~/.dev-browser/tmp/lead-visuals-config.json; fi

out="$(mktemp)"; trap 'rm -f "$out"' EXIT
dev-browser --headless --timeout 240 run "$HERE/check-lead-visuals.js" | tee "$out"
grep -q '^VERDICT: PASS' "$out"
