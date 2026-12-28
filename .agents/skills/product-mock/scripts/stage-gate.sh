#!/usr/bin/env bash
# Which stage is this client actually at, and is the next one allowed to start?
#
# WHY THIS EXISTS
# The seven stages have been ordered since the skill was written — "no page
# before the guide, no guide before a measured direction" — and the ordering
# lived entirely in prose. So it got skipped. An earlier project shipped routes before
# a page plan existed at all; Altair showed four rounds of candidates before
# any of them had composition masters, and the founder's verdict was "basic and
# amateur" each time. Both were the same move: starting a stage whose input had
# never been produced.
#
# Prose cannot refuse. This can.
#
#   ./stage-gate.sh <client-dir> [stage]
#
# With no stage it reports where the tree stands and names the next allowed
# step. With a stage number it refuses — non-zero — if that stage's inputs are
# not on disk, so it can sit in front of the work.
#
# WHAT IT CHECKS, AND WHAT IT CANNOT
# It checks that each stage's OUTPUT EXISTS and is not still the template:
# intake with its Gaps closed, a direction with a recorded pick, a style guide
# with its sources filled, a page plan with rows, gates/ present. It cannot
# check that any of them is GOOD — a reviewer does that, and the judge of done
# is never the writer. An existence check is a floor, not a verdict, and this
# script says so rather than implying the work is approved.
set -uo pipefail
DEST="${1:?usage: stage-gate.sh <client-dir> [stage]}"
WANT="${2:-}"
B="$DEST/brand"

TPL="$(cd "$(dirname "${BASH_SOURCE[0]}")/../templates" && pwd)"

have() { [ -s "$1" ]; }
# Is this file WRITTEN, or is it still the template?
#
# The first version of this grepped for markers — "PICKED", the Gaps heading,
# a placeholder token — and reported stages 0, 2 and 3 DONE on a tree holding
# nothing but the untouched templates, because the templates carry those
# markers as their own examples. Its own first run produced a false pass, which
# is the exact bug this harness keeps catching everywhere else.
#
# A marker cannot tell a filled file from the form it was printed on. A
# comparison with the form can. So: written() means the file exists AND differs
# from the template it came from. No guessing, nothing to get subtly wrong.
written() {
  have "$1" || return 1
  local base; base="$(basename "$1")"
  [ -f "$TPL/$base" ] || return 0            # no template to compare: trust it
  ! cmp -s "$1" "$TPL/$base"
}
filled() { written "$1" && ! grep -qE '<(url or path|file|founder)' "$1"; }

declare -a S_NAME=( "0 intake" "1 research" "2 direction" "3 brand guide" \
                    "4 design system" "5 build" "6 verify & bank" )
declare -a S_OK S_WHY

# 0 — the dump derived, the Gaps closed. An open Gap is how a template default
#     ships: the question was never asked, so the answer came from nowhere.
if written "$B/intake.md"; then
  gaps="$(sed -n '/^## Gaps/,$p' "$B/intake.md" | grep -vE '^\s*(#|<!--|-->|$)' | grep -vE '^\s*-\s*$' | head -1)"
  if [ -n "$gaps" ]; then S_OK[0]=yes; S_WHY[0]="intake.md, Gaps answered"
  else S_OK[0]=no; S_WHY[0]="intake.md has no answered Gaps — say 'none' if the dump covered everything, but say it"; fi
else S_OK[0]=no; S_WHY[0]="brand/intake.md is missing or still the untouched template"; fi

# 1 — the three scans RECORDED for this client. Counting any reachable
#     dissection passed off the bundled library on day one; research.md is this
#     client's own work. check-research.sh is the completeness verdict.
if written "$B/research.md"; then
  S_OK[1]=yes; S_WHY[1]="research.md present (run check-research.sh for the three measured scans — it, not this, is the verdict)"
else
  S_OK[1]=no; S_WHY[1]="brand/research.md missing or still the template — record the three measured scans (floor/competitor/out-of-category) before picking directions"
fi

# 2 — LINEAR: the design decisions come before the paint. decision-path (the
#     reader's side) → vocab-map (image/non-image + the named vocabulary) →
#     directions built from it → the founder's pick. Report the FIRST unmet step,
#     so an agent that jumps straight to directions is sent back to the decision
#     it skipped — which is how four palette/font reskins got built as "directions".
n_dir="$(ls "$B/directions"/*.html 2>/dev/null | wc -l | tr -d ' ')"
if ! written "$B/decision-path.md"; then
  S_OK[2]=no; S_WHY[2]="step a — brand/decision-path.md still the template: the reader's side (who decides, the device lines) comes BEFORE any vocabulary"
elif ! written "$B/vocab-map.md" || grep -q '<IMAGE | NON-IMAGE>' "$B/vocab-map.md" 2>/dev/null; then
  S_OK[2]=no; S_WHY[2]="step b — brand/vocab-map.md not filled: decide image/non-image + name the vocabulary (from style-vocabulary.md) BEFORE building directions, or you get reskins"
elif [ "${n_dir:-0}" -lt 3 ]; then
  S_OK[2]=no; S_WHY[2]="step c — only ${n_dir:-0} brand/directions/*.html: build 3-5, one GRAMMAR each from vocab-map (not one skeleton recoloured)"
elif ! { written "$B/direction.md" && grep -q 'PICKED' "$B/direction.md" 2>/dev/null && ! grep -q "founder's words" "$B/direction.md"; }; then
  S_OK[2]=no; S_WHY[2]="step d — no PICKED row in direction.md: the founder picks from the live prototypes"
else
  S_OK[2]=yes; S_WHY[2]="decision-path → vocab-map → directions → pick, all present"
fi

# 3 — the guide, with its Source column actually filled.
if filled "$B/style-guide.md"; then S_OK[3]=yes; S_WHY[3]="style-guide.md written"
else S_OK[3]=no; S_WHY[3]="style-guide.md missing or still the template — values bake here, before any page"; fi

# 4 — the token home AND the component-system doc. Existence only: whether the
#     system is actually BUILT (every component on /dev, boxes checked) is
#     check-design-system.sh's verdict, not this one's.
tok=no
if [ -s "$DEST/system/tokens.css" ] || ls "$DEST"/**/tokens.css >/dev/null 2>&1; then tok=yes; fi
if [ "$tok" = yes ] && written "$B/design-system.md"; then
  S_OK[4]=yes; S_WHY[4]="tokens.css + design-system.md present (run check-design-system.sh for completeness — it, not this, is the verdict)"
elif [ "$tok" != yes ]; then
  S_OK[4]=no; S_WHY[4]="no tokens.css — a page-scoped :root breeds mirrored hexes"
else
  S_OK[4]=no; S_WHY[4]="brand/design-system.md missing or still the template — the component inventory + states are agreed here, before any page"
fi

# 5 — the page plan BEFORE the routes, and gates/ to check them with.
pp_rows=0
[ -s "$DEST/gates/page-plan.json" ] && pp_rows="$(python3 -I -c 'import json,sys
try: print(len(json.load(open(sys.argv[1])).get("plan") or []))
except Exception: print(0)' "$DEST/gates/page-plan.json")"
if [ "$pp_rows" -gt 0 ] && [ -d "$DEST/gates" ]; then
  S_OK[5]=yes; S_WHY[5]="page plan has $pp_rows row(s), gates/ present"
elif [ ! -d "$DEST/gates" ]; then
  S_OK[5]=no; S_WHY[5]="no gates/ — run scripts/init-client.sh; this folder's absence is why two builds ran zero gates"
else
  S_OK[5]=no; S_WHY[5]="page plan has no rows — scaffold it: scripts/check-page-plan.sh $DEST/gates/page-plan.json"
fi

# 6 — preflight is its own gate; this only says whether it is runnable.
if [ -d "$DEST/gates" ]; then S_OK[6]=yes; S_WHY[6]="preflight-build.sh can run — it, not this, is the verdict"
else S_OK[6]=no; S_WHY[6]="nothing to run"; fi

echo
echo "stage-gate — $DEST"
echo
AT=-1
for i in 0 1 2 3 4 5 6; do
  if [ "${S_OK[$i]}" = yes ]; then printf '  done  %-18s %s\n' "${S_NAME[$i]}" "${S_WHY[$i]}"
  else printf '  OPEN  %-18s %s\n' "${S_NAME[$i]}" "${S_WHY[$i]}"
       [ "$AT" -lt 0 ] && AT=$i; fi
done
echo
[ "$AT" -lt 0 ] && AT=6

echo "  Existence only. That every stage is present does not mean any of it is"
echo "  good — the judge of done is never the writer."
echo

if [ -z "$WANT" ]; then
  echo "  Next allowed step: stage ${S_NAME[$AT]}"
  echo
  echo "VERDICT: PASS — reported where the tree stands"
  exit 0
fi

# Refusing a stage: every stage before it has to be done, AND that stage's own
# ENTRY artifacts have to exist.
#
# Most rows above check a stage's OUTPUT. Two check its ENTRY: the page plan
# and gates/ are written at the START of stage 5, before a single route, and
# preflight needs gates/ to run at all. Checking only 0..N-1 let a tree with an
# empty page plan answer "yes, stage 5 may start" — which is the exact thing
# the plan exists to prevent, since the plan IS how stage 5 starts.
declare -a S_ENTRY=( no no no no no yes yes )
BLOCK=""
for i in $(seq 0 $((WANT - 1))); do
  [ "${S_OK[$i]:-no}" = yes ] || BLOCK="$BLOCK
  FAIL  stage $WANT needs stage ${S_NAME[$i]} first — ${S_WHY[$i]}"
done
if [ "${S_ENTRY[$WANT]:-no}" = yes ] && [ "${S_OK[$WANT]:-no}" != yes ]; then
  BLOCK="$BLOCK
  FAIL  stage $WANT cannot start — ${S_WHY[$WANT]}"
fi
if [ -n "$BLOCK" ]; then
  printf '%s\n' "$BLOCK"
  echo
  echo "VERDICT: FAIL — stage $WANT started before its input existed"
  exit 1
fi
echo "VERDICT: PASS — stage $WANT may start"
