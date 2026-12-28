#!/usr/bin/env bash
# Measure one site's footer and write the record.
#
# WHY THIS EXISTS
# `references/dissections/` held 12 nav records and zero footer records, while
# SKILL.md named footer.design as a source from the start. "Use the footer
# library for reference" therefore resolved to browsing, glancing and building
# from memory, and the footer that shipped had a 216px wordmark — larger than
# any heading on an 11,144px page — link columns of 178/82/47px sized by their
# longest link, a column holding one link, a 0px gap between links, and no
# change of ground. Every number a browser default.
#
# A gallery with no dissections behind it is not a library. This is the
# instrument that makes the records, the way dissect-nav.sh made the nav ones.
#
#   ./dissect-footer.sh <url> <slug> [footer-selector]
#
# Writes references/dissections/<slug>.footer.json and prints the summary to
# read while writing the prose record. Ten of these, then a "what held across
# the ten" table with counts per finding — the nav-patterns.nav.md shape — and
# ONLY THEN a check-footer.sh whose thresholds come off that table. Writing a
# threshold before the ten exist is the invented-ceiling mistake this harness
# exists to stop.
#
# THE SEVEN MEASUREMENTS, and why each one is on the list
#   wordmark ratio     its size against the largest heading on the page
#   column track       what sizes the link columns: a declared track, or the
#                      longest link in each
#   items per column   including how many columns hold exactly one
#   link rhythm        the median vertical gap between links in a column
#   ground change      does the footer change surface, or just run off the page
#   height share       the footer as a percentage of the page
#   legal band         is the legal row its own band, with its own ground/rule
# Plus every image, with its box, ratio and role — a rebuild SLOTS those on a
# token and never copies the file, so the mechanism transfers and the
# reference's photography does not.
#
# What fails: no footer found; a footer with no columns and no text, which
# means the selector found something that is not a footer.
set -euo pipefail
URL="${1:?usage: dissect-footer.sh <url> <slug> [footer-selector]}"
SLUG="${2:?usage: dissect-footer.sh <url> <slug> [footer-selector]}"
FSEL="${3:-}"
HERE="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
OUT="$HERE/../references/dissections/$SLUG.footer.json"
mkdir -p ~/.dev-browser/tmp "$(dirname "$OUT")"
python3 -I -c 'import json,sys; json.dump({"url":sys.argv[1],"footerSelector":sys.argv[2] or None}, open(sys.argv[3],"w"))' \
  "$URL" "$FSEL" "$HOME/.dev-browser/tmp/dissect-footer-config.json"

out="$(mktemp)"; trap 'rm -f "$out"' EXIT
dev-browser --headless --timeout 240 run "$HERE/dissect-footer.js" | tee "$out"
grep -q '^VERDICT: PASS' "$out"

# Keep the JSON body only, so the record is machine-readable for the summary.
python3 -I - "$out" "$OUT" "$URL" <<'PY'
import json, sys, re
raw = open(sys.argv[1]).read()
start = raw.find("{")
end = raw.rfind("}")
body = json.loads(raw[start:end + 1])
body["_url"] = sys.argv[3]
json.dump(body, open(sys.argv[2], "w"), indent=2)
open(sys.argv[2], "a").write("\n")
print(f"\nwritten  {sys.argv[2]}")
PY
