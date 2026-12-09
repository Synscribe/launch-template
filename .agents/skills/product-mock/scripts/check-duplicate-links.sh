#!/usr/bin/env bash
# Two chrome links with different labels resolving to one destination.
#   ./check-duplicate-links.sh <config.json | json-string>
# e.g. { "urls": ["http://localhost:3100/"], "allow": [["home","kuote"]] }
set -euo pipefail
CONFIG="${1:?usage: check-duplicate-links.sh <config.json | json-string>}"
HERE="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
mkdir -p ~/.dev-browser/tmp
if [ -f "$CONFIG" ]; then cp "$CONFIG" ~/.dev-browser/tmp/duplicate-links-config.json
else printf '%s' "$CONFIG" > ~/.dev-browser/tmp/duplicate-links-config.json; fi
out="$(mktemp)"; trap 'rm -f "$out"' EXIT
dev-browser --headless --timeout 240 run "$HERE/check-duplicate-links.js" | tee "$out"
grep -q '^VERDICT: PASS' "$out"
