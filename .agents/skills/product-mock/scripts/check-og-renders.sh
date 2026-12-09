#!/usr/bin/env bash
# Share cards render and their text band is legible (Satori drops layers
# silently — only the pixels tell the truth).
#   ./check-og-renders.sh <config.json | json-string>
# e.g. { "base": "http://localhost:3100",
#        "routes": ["/", "/uses", "/features", "/blog", "/contact"],
#        "expectRotation": true }
set -euo pipefail
CONFIG="${1:?usage: check-og-renders.sh <config.json | json-string>}"
HERE="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
mkdir -p ~/.dev-browser/tmp
if [ -f "$CONFIG" ]; then cp "$CONFIG" ~/.dev-browser/tmp/og-renders-config.json
else printf '%s' "$CONFIG" > ~/.dev-browser/tmp/og-renders-config.json; fi
out="$(mktemp)"; trap 'rm -f "$out"' EXIT
dev-browser --headless --timeout 300 run "$HERE/check-og-renders.js" | tee "$out"
grep -q '^VERDICT: PASS' "$out"
