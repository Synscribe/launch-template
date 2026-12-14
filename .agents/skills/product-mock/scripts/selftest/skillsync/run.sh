#!/usr/bin/env bash
# Proves check-skill-sync.sh reports what it claims — above all that it tells a
# formatting difference from a content one. Both directions matter equally:
# a check that called formatting "content" would be ignored within a week, and
# a check that called content "formatting" would hide the divergence it exists
# to catch.
set -uo pipefail
cd "$(dirname "$0")"
CHECK="../../check-skill-sync.sh"
WORK="$(mktemp -d)"
trap 'rm -rf "$WORK"' EXIT

pass=0; fail=0

# Builds a repo holding one skill, from a named fixture body.
build() {
  local repo="$WORK/$1" body="$2"
  mkdir -p "$repo/.agents/skills/demo/references"
  cp "fixtures/$body/SKILL.md" "$repo/.agents/skills/demo/SKILL.md"
  cp "fixtures/$body/kit.tsx" "$repo/.agents/skills/demo/references/kit.tsx"
}

expect() {
  local want="$1" label="$2"; shift 2
  local got
  if "$@" >/dev/null 2>&1; then got=PASS; else got=FAIL; fi
  if [ "$got" = "$want" ]; then
    echo "  ok    $label — $got"
    pass=$((pass + 1))
  else
    echo "  BROKEN $label — wanted $want, got $got"
    fail=$((fail + 1))
  fi
}

rm -rf "$WORK"/*; build a plain; build b plain
expect PASS "identical copies agree" \
  bash "$CHECK" demo "$WORK/a" "$WORK/b"

# The one that matters: same content, formatted differently — padded markdown
# tables, `_x_` against `*x*`, quote style, semicolons, indentation, a wrapped
# signature. The sed-based version of this script failed here, because
# re-wrapping also adds trailing commas and semicolons that no whitespace rule
# can explain away.
rm -rf "$WORK"/*; build a plain; build b reformatted
expect PASS "formatting-only difference is not a difference" \
  bash "$CHECK" demo "$WORK/a" "$WORK/b"

# A KNOWN LIMIT, pinned rather than hidden. Prettier deliberately keeps an
# object literal expanded when it was already written that way, and the option
# to collapse it (`objectWrap`) arrived in prettier 3.5 while this repo is on
# 3.4.2. So two code files that differ only in object expansion are reported as
# differing. That is the safe direction — it asks someone to look, and looking
# is cheap, where a false "identical" would hide the divergence this exists to
# catch. The rules themselves live in markdown, which IS fully canonicalised.
rm -rf "$WORK"/*; build a plain; build b expanded
expect FAIL "an expanded object literal is reported (prettier 3.4 cannot collapse it)" \
  bash "$CHECK" demo "$WORK/a" "$WORK/b"

rm -rf "$WORK"/*; build a plain; build b edited
expect FAIL "a changed sentence is caught" \
  bash "$CHECK" demo "$WORK/a" "$WORK/b"

rm -rf "$WORK"/*; build a plain; build b plain
rm "$WORK/b/.agents/skills/demo/references/kit.tsx"
expect FAIL "a file missing from one copy is caught" \
  bash "$CHECK" demo "$WORK/a" "$WORK/b"

rm -rf "$WORK"/*; build a plain; build b plain
echo "export const extra = 1;" > "$WORK/b/.agents/skills/demo/references/extra.ts"
expect FAIL "a file only one copy has is caught" \
  bash "$CHECK" demo "$WORK/a" "$WORK/b"

# Zero input. Comparing nothing is not agreement, and a skill nobody carries
# must not report as synchronised.
rm -rf "$WORK"/*; build a plain; mkdir -p "$WORK/b"
expect FAIL "a skill absent from every other repo cannot pass" \
  bash "$CHECK" demo "$WORK/a" "$WORK/b"

rm -rf "$WORK"/*; build a plain
expect FAIL "no repo to compare against cannot pass" \
  bash "$CHECK" demo "$WORK/a"

rm -rf "$WORK"/*; mkdir -p "$WORK/a"
expect FAIL "a missing canonical copy cannot pass" \
  bash "$CHECK" demo "$WORK/a" "$WORK/a"

echo
echo "  $pass proven · $fail broken"
echo "VERDICT: $([ "$fail" -eq 0 ] && echo PASS || echo FAIL)"
[ "$fail" -eq 0 ]
