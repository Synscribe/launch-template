#!/usr/bin/env bash
# Section-spacing sweep: is every page on the design book's spacing, and are
# all the pages on the SAME spacing? Exits non-zero unless the sweep ends in
# PASS — gate on the exit code.
#
# WHY THIS EXISTS
# verify-build.sh has a rhythm check, but it reads one page and infers the unit
# from that same page, so a page that is consistently wrong passes, and two
# pages on two different rhythms both pass. Nothing compared a page with the
# number the founder approved, or one route with another. "Spacing is neither
# too big nor squished" was left to the eye, on the launch checklist.
#
#   ./check-section-spacing.sh <config.json | '{"base":...}'>
#
# THE NUMBERS COME FROM THE DESIGN BOOK, NOT FROM THE CONFIG
# The pulse and the gutter are read out of the client's brand/style-guide.md:
#
#   Section pulse: 96px desktop / 64px mobile. Gutter: 20px mobile.
#   Section pulse: 96px desktop / 64px mobile. Gutter: 112px desktop / 20px mobile.
#
# A config may repeat them (`pulse`, `gutter`), but a value that disagrees with
# the book fails the run before any page loads. Otherwise the gate could be
# cleared by editing the config, which is the "spacing numbers were retuned
# until the rhythm check agreed" move from the Peekshifts build.
#
# Config fields:
#   base             "http://localhost:3000"
#   routes           ["/", "/features", "/uses", "/contact"]
#   styleGuide       "../brand/style-guide.md" — resolved against the config
#                    file's own directory (the default, for a config in gates/)
#   sectionSelector  which elements count as sections
#                    (default: "main > section, main > .hero, main > div[id]")
#   ignoreSelector   sections left out, e.g. a logo strip that hugs the hero on
#                    purpose. Every exempt section is printed, so an exemption
#                    is visible rather than quiet.
#   settle           ms to wait after load (default 1200)
#
# WHAT IT CHECKS, at 1440 and at 390, on every route:
#   seam    the ink-to-ink gap between neighbouring sections is the pulse or
#           its double — "one unit and its double", the library's rule
#   gutter  at 390 the content sits the book's gutter from each screen edge
#   edge    at 1440 every section's content starts on one left edge and runs
#           one width, on every route. The book carries no desktop number
#           unless it is written in the second form above; without it the
#           edges are checked against each other and the output says so.
#   breach  no text sits inside the gutter
set -euo pipefail
CONFIG="${1:?usage: check-section-spacing.sh <config.json | json-string>}"
HERE="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
mkdir -p ~/.dev-browser/tmp
OUT=~/.dev-browser/tmp/section-spacing-config.json
if [ -f "$CONFIG" ]; then cp "$CONFIG" "$OUT"; CFGDIR="$(cd "$(dirname "$CONFIG")" && pwd)"
else printf '%s' "$CONFIG" > "$OUT"; CFGDIR="$PWD"; fi

# Read the book first. A book with no numbers, or a config that disagrees with
# it, stops here: there is nothing honest to measure the pages against.
python3 -I - "$OUT" "$CFGDIR" <<'PY'
import json, pathlib, re, sys
p = pathlib.Path(sys.argv[1]); cfgdir = pathlib.Path(sys.argv[2])
cfg = json.loads(p.read_text())
ref = cfg.get("styleGuide") or "../brand/style-guide.md"
sg = pathlib.Path(ref)
if not sg.is_absolute():
    sg = cfgdir / sg
def stop(msg):
    print(f"FAIL  {msg}")
    print("\nVERDICT: FAIL — no page was measured")
    sys.exit(1)
if not sg.exists():
    stop(f"the design book {ref} does not exist — spacing has nothing to be checked against")
text = sg.read_text()
pm = re.search(r"Section pulse:\s*(\d+)px\s*desktop\s*/\s*(\d+)px\s*mobile", text)
gm = re.search(r"Gutter:\s*(?:(\d+)px\s*desktop\s*/\s*)?(\d+)px\s*mobile", text)
if not pm or not gm:
    stop(f"{sg.name} has no section pulse and gutter in its Spacing section "
         "(still the untouched template?) — write the measured numbers there first")
book = {"pulse": {"desktop": int(pm.group(1)), "mobile": int(pm.group(2))},
        "gutter": {"desktop": int(gm.group(1)) if gm.group(1) else None, "mobile": int(gm.group(2))}}
for key in ("pulse", "gutter"):
    mine = cfg.get(key)
    if mine is None:
        continue
    if not isinstance(mine, dict):
        mine = {"desktop": mine, "mobile": mine}
    for vp in ("desktop", "mobile"):
        if mine.get(vp) is not None and mine[vp] != book[key][vp]:
            stop(f"the config says {key} {mine[vp]}px ({vp}) but {sg.name} says "
                 f"{book[key][vp]}px — the config disagrees with the design book. "
                 "Change the book with the founder, never the config")
cfg["book"] = book
cfg["bookName"] = sg.name
p.write_text(json.dumps(cfg))
g = book["gutter"]
print(f"  design book {sg.name}: pulse {book['pulse']['desktop']}/{book['pulse']['mobile']}px, "
      f"gutter {str(g['desktop']) + '/' if g['desktop'] else ''}{g['mobile']}px")
PY

out="$(mktemp)"; trap 'rm -f "$out"' EXIT
dev-browser --headless --timeout 420 run "$HERE/check-section-spacing.js" | tee "$out"
# the exit code IS the gate: non-zero unless the sweep ended in PASS
grep -q '^VERDICT: PASS' "$out"
