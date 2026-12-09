#!/usr/bin/env bash
# Dissect a live site's navigation choreography into the reference library.
#   ./dissect-nav.sh https://example.com example-com ['<trigger>'] [width] [height] [hover]
# A trigger prefixed with js: is evaluated as an expression returning the element.
# Clicks the menu, records every frame of the open, and reports what moved,
# how far, for how long, and on what curve. Writes <slug>.nav.json.
set -euo pipefail
URL="${1:?usage: dissect-nav.sh <url> <slug> [trigger-selector]}"
SLUG="${2:?usage: dissect-nav.sh <url> <slug> [trigger-selector]}"
TRIGGER="${3:-}"
HERE="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
OUT="$HERE/../references/dissections"
mkdir -p "$OUT" ~/.dev-browser/tmp
python3 -I -c "
import json,sys
json.dump({'url':sys.argv[1],'slug':sys.argv[2],'trigger':(sys.argv[3] or None),
           'width':int(sys.argv[4]),'height':int(sys.argv[5]),'hover':sys.argv[6]=='hover'},
          open('$HOME/.dev-browser/tmp/nav-target.json','w'))
" "$URL" "$SLUG" "$TRIGGER" "${4:-1440}" "${5:-900}" "${6:-click}"

dev-browser --headless --timeout 300 run "$HERE/dissect-nav.js"
cp ~/.dev-browser/tmp/nav-out.json "$OUT/$SLUG.nav.json"
python3 -I "$HERE/analyse-nav.py" "$OUT/$SLUG.nav.json"
echo
echo "Raw: $OUT/$SLUG.nav.json"
echo "Now write $OUT/$SLUG.nav.md — prose, every number cited from the JSON."
