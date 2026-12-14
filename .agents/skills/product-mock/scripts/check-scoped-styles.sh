#!/usr/bin/env bash
# Route-leak gate: no bare element selectors outside the declared global
# sheets. Usage: check-scoped-styles.sh <config.json | '{"dir":...}'>
set -euo pipefail
exec python3 -I "$(dirname "$0")/check-scoped-styles.py" "$1"
