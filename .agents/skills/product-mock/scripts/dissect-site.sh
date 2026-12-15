#!/usr/bin/env bash
# Dissect a live site into the reference library.
#   ./dissect-site.sh https://example.com example-com
# Writes references/dissections/<slug>.json (raw measurements) and prints the
# summary you write the prose dissection from. Never guess a number that this
# script can measure.
set -euo pipefail
URL="${1:?usage: dissect-site.sh <url> <slug>}"
SLUG="${2:?usage: dissect-site.sh <url> <slug>}"
WIDTH="${3:-1440}"   # a phone-width read is a different reference, not the same one
HEIGHT="${4:-900}"
HERE="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
OUT="$HERE/../references/dissections"
mkdir -p "$OUT" ~/.dev-browser/tmp
printf '%s' "$URL" > ~/.dev-browser/tmp/dissect-target.txt
printf '%s' "$WIDTH" > ~/.dev-browser/tmp/dissect-width.txt
printf '%s' "$HEIGHT" > ~/.dev-browser/tmp/dissect-height.txt

dev-browser --headless --timeout 180 run "$HERE/dissect-site.js"
cp ~/.dev-browser/tmp/dissect-out.json "$OUT/$SLUG.json"

python3 -I - "$OUT/$SLUG.json" <<'PYEOF'
import json, sys
d = json.load(open(sys.argv[1]))
def head(k, n=900): print(k.upper(), ':', json.dumps(d.get(k))[:n], '\n')
for k in ('ground','h1','h1text','families','weights','colors','sizes'): head(k)
print('SECTION RHYTHM:', ' '.join(d.get('sections', [])), '\n')
print('LOOPING FOREVER:'); [print('  ', x) for x in d.get('looping', [])] or print('   none')
print('\nTRANSITIONS:'); [print('  ', f'{v:>4}x  {k}') for k, v in d.get('transitions', [])]
print('\nKEYFRAMES:'); [print('  ', k[:240]) for k in d.get('keyframes', [])]
print('\nSURFACES:'); [print('  ', json.dumps(s)) for s in d.get('surfaces', [])]
print(f"\nwill-change: {d.get('willChange')}   sticky: {d.get('sticky')}")
print(f"SCROLL REVEAL: {d.get('revealedCount')} of {d.get('probed')} below-fold elements changed")
[print('  ', json.dumps(r)) for r in d.get('revealed', [])]
PYEOF
echo
echo "Raw: $OUT/$SLUG.json"
echo "Now write $OUT/$SLUG.md — prose, every number cited from the JSON."
