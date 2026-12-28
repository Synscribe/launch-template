#!/usr/bin/env bash
# Clone a live footer and templatise it in one step.
#
#   ./clone-footer.sh <url> <slug> <BrandName> [footer-selector]
#
# Writes artifacts/footer-library/clones/<slug>.html — the reference's real
# markup and CSS, with the company name, every colour, every image and the font
# families replaced by variables, so it reads the PROJECT's design guide
# instead of carrying the reference's brand.
set -euo pipefail
URL="${1:?usage: clone-footer.sh <url> <slug> <BrandName> [selector]}"
SLUG="${2:?}"; BRAND="${3:-}"; FSEL="${4:-}"
HERE="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
OUTDIR="${FOOTER_LIBRARY_DIR:-$HERE/../../../../artifacts/footer-library}/clones"
mkdir -p ~/.dev-browser/tmp "$OUTDIR"
python3 -I -c 'import json,sys; json.dump({"url":sys.argv[1],"brand":sys.argv[2],"footerSelector":sys.argv[3] or None}, open(sys.argv[4],"w"))' \
  "$URL" "$BRAND" "$FSEL" "$HOME/.dev-browser/tmp/clone-footer-config.json"

raw="$(mktemp)"; json="$(mktemp)"; trap 'rm -f "$raw" "$json"' EXIT
dev-browser --headless --timeout 240 run "$HERE/clone-footer.js" > "$raw" 2>&1 || true
grep -q '^VERDICT: PASS' "$raw" || { tail -6 "$raw"; echo "VERDICT: FAIL — clone failed"; exit 1; }
awk '/^CLONE_JSON_START$/{f=1;next}/^CLONE_JSON_END$/{f=0}f' "$raw" > "$json"
python3 -I -c 'import json,sys; d=json.load(open(sys.argv[1])); d["_url"]=sys.argv[2]; json.dump(d,open(sys.argv[1],"w"))' "$json" "$URL"
python3 -I "$HERE/templatise-footer.py" "$json" "$OUTDIR/$SLUG.html" --brand "$BRAND" --slug "$SLUG"
grep -E '^VERDICT' "$raw"
