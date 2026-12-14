#!/usr/bin/env bash
# Check a page YOU built against the measured laws in references/library.md.
#
#   ./verify-build.sh http://127.0.0.1:3061/your-page.html
#   ./verify-build.sh http://localhost:3000 '{"unit":80}'
#
# dissect-site.sh measures someone else's site so you can learn from it.
# This one measures yours, so you can tell whether you applied what you learned.
# Run it before showing the page to anyone. A law nobody checks is a preference.
#
# Optional second argument is JSON overriding any of:
#   unit             px — the vertical unit to enforce (default: infer the GCD)
#   sectionSelector  which elements count as sections
#   heights          [740,900,1000] — viewport heights to test for clipping
#   desktop/mobile   {width,height}
#   settle           ms to wait after load (raise it for heavy shaders)
set -euo pipefail
URL="${1:?usage: verify-build.sh <url> [json-opts]}"
OPTS="${2:-}"
HERE="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
mkdir -p ~/.dev-browser/tmp
printf '%s' "$URL" > ~/.dev-browser/tmp/verify-target.txt
if [ -n "$OPTS" ]; then printf '%s' "$OPTS" > ~/.dev-browser/tmp/verify-opts.json
else rm -f ~/.dev-browser/tmp/verify-opts.json; fi

dev-browser --headless --timeout 180 run "$HERE/verify-build.js"
