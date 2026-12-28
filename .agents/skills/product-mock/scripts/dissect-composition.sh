#!/usr/bin/env bash
# Measure a page's skeleton — columns, mass, measure, repetition, and how many
# DISTINCT section shapes it uses.
#   ./dissect-composition.sh https://example.com example-com
#   ./dissect-composition.sh http://127.0.0.1:3066/b.html cand-b --no-bank
# Writes references/dissections/<slug>.comp.json unless --no-bank, and prints
# the grammar you write the composition notes from. Never guess a skeleton
# this script can measure.
set -euo pipefail
URL="${1:?usage: dissect-composition.sh <url> <slug> [--no-bank]}"
SLUG="${2:?usage: dissect-composition.sh <url> <slug> [--no-bank]}"
BANK="${3:-}"
HERE="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
OUT="$HERE/../references/dissections"
mkdir -p "$OUT" ~/.dev-browser/tmp
printf '%s' "$URL" > ~/.dev-browser/tmp/composition-target.txt

dev-browser --headless --timeout 180 run "$HERE/dissect-composition.js" > /dev/null

DEST=~/.dev-browser/tmp/composition-out.json
if [ "$BANK" != "--no-bank" ]; then
  cp "$DEST" "$OUT/$SLUG.comp.json"
  DEST="$OUT/$SLUG.comp.json"
fi

python3 -I - "$DEST" "$SLUG" <<'PYEOF'
import json, sys
d = json.load(open(sys.argv[1]))
print(f"\n{sys.argv[2]}  —  {d['url']}")
print(f"{d['height']}px tall, {len(d['sections'])} sections")
# What was discarded is part of the reading. A page of nine compact sections
# measures as two without this line, and then gets failed for "too few
# sections" — a verdict about the measurement, not about the page.
_ds = d.get('droppedShort', 0)
if _ds:
    print(f"  !! {_ds} block(s) under 160px tall were NOT counted as sections. "
          f"If those are real sections, this reading undercounts the page.")
if not d['sections']:
    print("  !! nothing was measured — every number below is meaningless.")
print()
print(f"{'#':>2} {'y':>6} {'h':>5} {'cols':>4} {'al':>2} {'meas':>4} {'rep':>5} {'med':>3} {'disp':>4} {'dens':>4}  sig")
for s in d['sections']:
    rep = f"{s['rep']}{s['repAxis']}" if s['rep'] >= 3 else "-"
    print(f"{s['i']:>2} {s['y']:>6} {s['h']:>5} {s['colsMedian']:>4} {s['align']:>2} "
          f"{str(s['measure'] or '-'):>4} {rep:>5} {s['media']:>3} {s['display']:>4} {s['density']:>4}  {s['sig']}")
print(f"\ncolumn profile   {d['columnProfile']}   (one digit per section)")
print(f"skeletons        {d['distinctSkeletons']} distinct across {len(d['sections'])} sections")
print(f"dominant share   {d['dominantShare']:.0%}  ({d['signatures'][0][0]} x{d['signatures'][0][1]})" if d['signatures'] else "")
print("signatures       " + "  ".join(f"{k} x{v}" for k, v in d['signatures']))
print(f"\nsequence         {d['sigSequence']}")

# Per-section look: the paint the signature is blind to.
if d['sections']:
    print()
    print(f"{'#':>2}  {'mShare':>6} {'ground':>6} {'bleed':>9} {'ui':>3} {'over':>5}")
    for s in d['sections']:
        lk = s.get('look') or {}
        print(f"{s['i']:>2}  {lk.get('mShare', 0):>6.0%} {lk.get('ground', '-'):>6} "
              f"{lk.get('bleed', '-'):>9} {lk.get('ui', 0):>3} {str(lk.get('uiOver', False)):>5}")

# Page-level look: which family carries the page.
L = d.get('look')
if L:
    print()
    print("look")
    print(f"  carry (guess)   {L['carryGuess']}  —  {L['why']}")
    print(f"  media share     {L['mediaShare']:.0%} of a section   kinds {L['mediaKinds']}")
    print(f"  grounds         {L['imageGroundSections']} image ({L['fullBleedSections']} full-bleed), "
          f"{L['containedSections']} contained")
    print(f"  micro-UI        {L['uiTotal']} element(s), {L['uiOverlaySections']} section(s) with UI over media")
    print(f"  display max     {L['displayMax']}px")
    if L.get('dominantMedia'):
        print("  dominant media  (judge photo vs illustration by eye — the script will not guess)")
        for u in L['dominantMedia']:
            print(f"    - {u}")
PYEOF
echo
echo "Raw: $DEST"
