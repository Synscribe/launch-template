#!/usr/bin/env bash
# Is a vendored skill actually the same in every repo that carries it?
#
# WHY THIS EXISTS
# micro-ui had split into four different skills with the same name — each repo
# holding rules the others lacked — and a founder question ("are we even using
# the correct skill?") could not be answered without reading all four. They were
# reconciled by hand on 10 Dec 2026 and had drifted again within hours.
#
# Most of that drift was a formatter, which is the real trap: a plain `diff`
# then reports differences on every copy, so it stops being read, and genuine
# divergence hides inside the noise.
#
# HOW IT COMPARES, AND WHY NOT BY HAND
# Both sides are run through prettier with one shared configuration, then
# diffed. An earlier version tried to normalise formatting with sed — strip
# trailing space, collapse runs, unify `*x*` and `_x_`, tokenise to ignore line
# wrapping. It kept reporting formatting as content, because re-wrapping is not
# only whitespace: prettier ADDS a trailing comma and semicolon when it expands
# an inline object, and wraps JSX in parentheses. No amount of normalising
# catches that. Canonicalising both sides through the formatter does, exactly.
#
# A difference this script reports is therefore a real difference.
#
#   ./check-skill-sync.sh <skill-name> <canonical-repo> <other-repo>...
#
# e.g. ./check-skill-sync.sh micro-ui ~/src/little-bird ~/src/kuote ~/src/shire
#
# Exits 1 on any content difference, any file present in one copy and not
# another, and — deliberately — when it compared nothing at all.
set -uo pipefail

SKILL="${1:?usage: check-skill-sync.sh <skill-name> <canonical-repo> <other-repo>...}"
shift
CANON="${1:?a canonical repo is required}"
shift
[ "$#" -ge 1 ] || { echo "FAIL  no other repo to compare against — nothing to check"; echo "VERDICT: FAIL"; exit 1; }

CANON_DIR="$CANON/.agents/skills/$SKILL"
[ -d "$CANON_DIR" ] || { echo "FAIL  no $SKILL in $CANON — the canonical copy must exist"; echo "VERDICT: FAIL"; exit 1; }

WORK="$(mktemp -d)"
trap 'rm -rf "$WORK"' EXIT

# One shared format for both sides. Each repo's own prettier config is bypassed
# on purpose (--no-config): the question is whether the CONTENT matches, and
# letting two repos' configs disagree is what produced the noise this replaces.
canonicalise() {
  local src="$1" dest="$2"
  mkdir -p "$dest"
  cp -R "$src/." "$dest/" 2>/dev/null || return 1
  # --ignore-unknown skips images and anything prettier has no parser for;
  # --ignore-path /dev/null stops a .prettierignore excluding these very files.
  npx --no-install prettier --write --no-config --ignore-unknown \
    --ignore-path /dev/null --log-level silent "$dest" >/dev/null 2>&1
  return 0
}

if ! canonicalise "$CANON_DIR" "$WORK/canon"; then
  echo "FAIL  could not read the canonical copy at $CANON_DIR"
  echo "VERDICT: FAIL"; exit 1
fi

# If prettier is absent, say so instead of quietly comparing raw text — a raw
# comparison is the noisy one this script exists to replace, and passing it off
# as the real check would be the same false reassurance in a new place.
FORMATTER=yes
if ! npx --no-install prettier --version >/dev/null 2>&1; then
  FORMATTER=no
  echo "  note  prettier is not available here, so formatting cannot be"
  echo "        canonicalised; differences below may be formatting only."
fi

fails=0
compared=0

for repo in "$@"; do
  dir="$repo/.agents/skills/$SKILL"
  name="$(basename "$repo")"
  if [ ! -d "$dir" ]; then
    echo "  skip  $name has no $SKILL"
    continue
  fi
  canonicalise "$dir" "$WORK/$name" || { echo "  FAIL  $name: unreadable"; fails=$((fails+1)); continue; }

  before=$fails

  # Union of both file lists, so a file in only one copy is a finding rather
  # than something neither side mentions.
  files="$( { (cd "$WORK/canon" && find . -type f ! -name '.DS_Store' | sed 's|^\./||')
              (cd "$WORK/$name" && find . -type f ! -name '.DS_Store' | sed 's|^\./||'); } | sort -u )"

  n=0
  while IFS= read -r f; do
    [ -n "$f" ] || continue
    a="$WORK/canon/$f"; b="$WORK/$name/$f"
    if [ ! -f "$a" ]; then
      echo "  FAIL  $name: $f exists here but not in the canonical copy"
      fails=$((fails + 1)); continue
    fi
    if [ ! -f "$b" ]; then
      echo "  FAIL  $name: $f missing (canonical has it)"
      fails=$((fails + 1)); continue
    fi
    n=$((n + 1)); compared=$((compared + 1))
    if ! cmp -s "$a" "$b"; then
      d="$(diff "$a" "$b" | grep -cE '^[<>]')"
      echo "  FAIL  $name: $f differs ($d lines of content)"
      echo "        diff \"$CANON_DIR/$f\" \"$dir/$f\""
      fails=$((fails + 1))
    fi
  done <<EOF
$files
EOF
  [ "$fails" -eq "$before" ] && echo "  ok    $name: $n file(s) match"
done

# Comparing nothing is not agreement. Every other gate in this directory that
# reported approval over zero input turned out to be hiding a real defect.
if [ "$compared" -eq 0 ]; then
  echo "FAIL  compared 0 files — no repo carried $SKILL, so nothing here says they agree"
  echo "VERDICT: FAIL"
  exit 1
fi

echo
echo "  compared $compared file(s) across $# repo(s); $fails difference(s); formatter: $FORMATTER"
echo "VERDICT: $([ "$fails" -eq 0 ] && echo PASS || echo FAIL)"
[ "$fails" -eq 0 ]
