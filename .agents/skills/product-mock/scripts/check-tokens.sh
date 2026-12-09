#!/usr/bin/env bash
# Token-existence gate: every var(--name) in the sources must resolve to a
# definition in the token sheets or sources. The --k-inset lesson: a token
# referenced family-wide but defined nowhere rendered every inset surface
# transparent for days, and no visual check names the cause.
#
#   ./check-tokens.sh <config.json | '{"tokenSheets":[...],"sources":[...]}'>
#
# kuote worked example:
#   { "tokenSheets": ["src/app/globals.css",
#                     "src/components/visuals/kuote/kuote-tokens.css"],
#     "sources":     ["src/components", "src/app"] }
set -euo pipefail
HERE="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
python3 "$HERE/check-tokens.py" "${1:?usage: check-tokens.sh <config.json|json>}"
