#!/usr/bin/env bash
# Prove a cloned footer matches the live page pixel for pixel, and that its
# motion came with it.
#
#   ./check-clone-fidelity.sh <url> <slug> [port] [threshold-percent]
#
# Runs in two phases: the screenshots have to land in the served folder before
# a page can load them to diff. Racing a copy loop against the browser was the
# first design and it was flaky by construction.
#
# The diff compares the live footer against the VERIFICATION TWIN
# (_verify/<slug>.html), which keeps the reference's own colours, images and
# name. The shipped clone differs from the live page on purpose, so diffing it
# would measure the templating rather than the fidelity; both are built from the
# same DOM and the same CSS, so a matching twin proves the shipped clone too.
set -euo pipefail
URL="${1:?usage: check-clone-fidelity.sh <url> <slug> [port] [threshold]}"
SLUG="${2:?}"
PORT="${3:-3078}"
TH="${4:-1.5}"
HERE="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
LIB="${FOOTER_LIBRARY_DIR:-$HERE/../../../../artifacts/footer-library}"
CFG="$HOME/.dev-browser/tmp/clone-fidelity-config.json"

if [ ! -f "$LIB/_verify/$SLUG.html" ]; then
  echo "  FAIL  no verification twin at _verify/$SLUG.html — re-run clone-footer.sh"
  echo "VERDICT: FAIL"
  exit 1
fi
mkdir -p ~/.dev-browser/tmp "$LIB/_verify/shots"
printf '<!doctype html><meta charset="utf-8"><title>diff</title><body></body>' > "$LIB/_verify/_diff.html"

raw1="$(mktemp)"; raw2="$(mktemp)"
trap 'rm -f "$raw1" "$raw2"' EXIT

# --- phase 1: screenshot the live footer and the twin at each width ----------
python3 -I "$HERE/_fidelity_cfg.py" shoot "$CFG" "$URL" "$SLUG" "$PORT" "$TH"
dev-browser --headless --timeout 300 run "$HERE/check-clone-fidelity.js" > "$raw1" 2>&1 || true
if ! grep -q '^VERDICT: PASS' "$raw1"; then
  tail -8 "$raw1"
  echo "VERDICT: FAIL — could not capture both screenshots for $SLUG"
  exit 1
fi

cp ~/.dev-browser/tmp/fid-"$SLUG"-*.png "$LIB/_verify/shots/" 2>/dev/null || true

# --- phase 2: diff the pairs -------------------------------------------------
python3 -I "$HERE/_fidelity_cfg.py" diff "$CFG" "$URL" "$SLUG" "$PORT" "$TH" "$raw1"
dev-browser --headless --timeout 300 run "$HERE/check-clone-fidelity.js" > "$raw2" 2>&1 || true

grep -E '^(  (ok|FAIL|note)|          missing)' "$raw2" || true
grep -E '^VERDICT' "$raw2" || echo "VERDICT: FAIL — the diff phase produced no verdict"
grep -q '^VERDICT: PASS' "$raw2"
