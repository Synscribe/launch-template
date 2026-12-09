#!/usr/bin/env bash
# Route-sweep design-conformance check. Measures every route against the brand
# rules and exits non-zero if any route fails — gate CI or a pre-ship pass on
# the exit code, not on reading the printout.
#
#   ./check-conformance.sh <config.json | '{"base":...}'>
#
# The argument is a path to a JSON config file, or the JSON itself. Fields
# (all site-specific values live here, with the kuote values as the example):
#   base         "http://localhost:3100"
#   routes       ["/", "/uses", "/blog", "/contact", "/dev/kuote/gallery", ...]
#   tokens       { "243,240,232": "paper", "75,65,57": "ink", ... }
#                the full palette as "r,g,b" -> name; opaque paints outside it fail
#   fontFamily   "Inter"      — family whose weights are capped
#   maxWeight    500          — weights above this on that family = faux bold
#   emphasisRGB  [42, 68, 48] — the heading-emphasis colour (kuote: forest)
#   tokenScope   ".kuote-scope"  — micro-UI scope selector
#   scopeVar     "--k-ink"       — var that must resolve inside each scope
#   bannedCopy   ["\\bfree plan\\b","\\bstart free\\b","\\bfree tier\\b","\\btrial\\b",
#                 "\\bProgressive\\b","\\bGUARD\\b","\\bCover Whale\\b", ...]
#                matched CASE-INSENSITIVELY — "Free plan" slipped a cs pass once
#   bannedCopyCaseSensitive  ["\\bSubmitted\\b","\\bBound\\b"]
#                deliberate cs match: lowercase "bound" is ordinary English
set -euo pipefail
CONFIG="${1:?usage: check-conformance.sh <config.json | json-string>}"
HERE="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
mkdir -p ~/.dev-browser/tmp
if [ -f "$CONFIG" ]; then cp "$CONFIG" ~/.dev-browser/tmp/conformance-config.json
else printf '%s' "$CONFIG" > ~/.dev-browser/tmp/conformance-config.json; fi

out="$(mktemp)"; trap 'rm -f "$out"' EXIT
dev-browser --headless --timeout 420 run "$HERE/check-conformance.js" | tee "$out"
# the exit code IS the gate: non-zero unless the sweep ended in PASS
grep -q '^VERDICT: PASS' "$out"
