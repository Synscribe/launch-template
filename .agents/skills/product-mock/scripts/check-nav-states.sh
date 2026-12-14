#!/usr/bin/env bash
# ./check-nav-states.sh <url> [width]   — clicks every [data-nav] specimen and
# diffs its closed state against the same stage with the panel removed.
#
# `dev-browser run` takes no script arguments, so the url is substituted into a
# throwaway copy of the probe rather than passed on the command line.
set -euo pipefail
here="$(cd "$(dirname "$0")" && pwd)"
url="${1:-http://127.0.0.1:3062/index.html}"
width="${2:-1340}"
tmp="$(mktemp -d)"; trap 'rm -rf "$tmp"' EXIT
sed -e "s|__URL__|$url|" -e "s|__WIDTH__|$width|" "$here/check-nav-states.js" > "$tmp/probe.js"
rm -f "$HOME/.dev-browser/tmp/"navstate-*.png
dev-browser --headless --timeout 300 run "$tmp/probe.js"
python3 "$here/check-nav-states.py"
