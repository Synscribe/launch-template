#!/usr/bin/env bash
# Does the page break anything the project has already decided never ships?
#
# WHY THIS EXISTS
# Every client's style guide ends with a "Forbids" section, and it is prose, so
# nothing reads it. On an earlier project the founder said the full-width hairline made
# the brand look cheap; the build removed one instance and not the class, and
# the founder had to report the same thing three times. The same week a
# prototype introduced a fourth visual device family that the guide's own
# surface-family law forbids, and that was caught by eye too.
#
# A forbid is cheap to write once and free to check forever. The founder's
# corrections stop evaporating into a chat log the moment they become entries.
#
# WHAT IS GENERIC AND WHAT IS NOT
# This gate ships three KINDS of check. It never ships a rule. It does not know
# what a hairline, a card, a halo or a camera frame is — the project says what
# it has banned, in its own selectors and its own numbers, and this runs them.
#
#   absent     nothing on the page matches a selector
#   geometry   nothing matches a measured SHAPE (a width fraction and a height
#              range), either as an element's own box or as a border on one
#   declared   everything matching a selector carries an attribute whose value
#              is in an allowed set
#
# A guide's "no full-width hairline between sections" becomes a geometry entry
# of minWidthFraction 0.8 and maxHeightPx 2. A guide's "only these three device
# families" becomes a declared entry. Another client writes entirely different
# entries with the same three kinds.
#
#   ./check-forbids.sh <config.json | '{"url":...,"forbids":[...]}'>
#
# Entry fields:
#   name                 what it is called in the report
#   reason               the project's OWN words — printed on a hit, so the
#                        report reads back the decision rather than a code
#   kind                 absent | geometry | declared
#   selector             absent, declared
#   visibleOnly          absent: by default a match counts whether it paints or
#                        not — a retired class left in the markup is the rule
#                        waiting to come back the next time someone styles it,
#                        which is how the earlier project hairline returned twice.
#                        Set true when the selector is genuinely about paint.
#   attribute, allowed   declared
#   requireAny           declared: false allows the selector to match nothing
#   minWidthFraction     geometry: of the page width          [0]
#   maxWidthFraction     geometry                             [∞]
#   minHeightPx          geometry                             [0]
#   maxHeightPx          geometry                             [∞]
#   detect               geometry: "box" (default) or "border"
#   within               geometry: limit the sweep to a scope
#   ignoreSelector       geometry: elements exempt from this entry
#
# What fails: any hit; an entry whose kind or fields are wrong (a malformed
# entry is NOT skipped quietly — a rule nobody ran is a rule nobody has);
# a `declared` entry whose selector matched nothing; an empty list; and a page
# with almost no elements on it.
#
# Exits non-zero on any finding — gate on the exit code, not on reading the
# printout.
set -euo pipefail
CONFIG="${1:?usage: check-forbids.sh <config.json | json-string>}"
HERE="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
mkdir -p ~/.dev-browser/tmp
if [ -f "$CONFIG" ]; then cp "$CONFIG" ~/.dev-browser/tmp/forbids-config.json
else printf '%s' "$CONFIG" > ~/.dev-browser/tmp/forbids-config.json; fi

out="$(mktemp)"; trap 'rm -f "$out"' EXIT
dev-browser --headless --timeout 240 run "$HERE/check-forbids.js" | tee "$out"
# the exit code IS the gate: non-zero unless the run ended in PASS
grep -q '^VERDICT: PASS' "$out"
