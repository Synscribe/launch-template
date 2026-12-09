#!/usr/bin/env bash
# Second-ground gate: no visual renders its own photographic ground — the
# shared frame owns the one ground, and a second one inside it is the double
# border the founder caught twice.
#
#   ./check-single-ground.sh <config.json | json-string>
#
# kuote worked example:
#   { "dir": "src/components/visuals/kuote",
#     "component": "PhotoGround",
#     "allowed": ["_kit", "_surface"] }
set -euo pipefail
HERE="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
python3 "$HERE/check-single-ground.py" "${1:?usage: check-single-ground.sh <config.json|json>}"
