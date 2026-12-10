#!/usr/bin/env bash
# Prove the gates work, by handing them pages that are definitely broken.
#
# WHY THIS EXISTS
# Every failure in the 10 Dec 2026 review had one shape: a check said "fine"
# without looking. The preflight reported ok over 19 anti-patterns because a
# shell fallback appended a second value and the integer test errored. The
# token check passed on zero input. The composition gate would have excused a
# flat candidate against a master that never rendered. Each was found by
# pointing a gate at something already known to be dirty — by luck, once, and
# never again afterwards.
#
# A gate nobody has tested is a gate nobody should trust. This runs every
# gate against fixtures whose verdict is known in advance, checks the REASON
# and not only the exit code (failing for the wrong reason is a coincidence,
# not a working gate), and lists gates with no fixture as UNPROVEN rather
# than silently counting them as fine.
set -uo pipefail
cd "$(dirname "$0")"
HERE="$PWD"; FIX="$HERE/selftest/fixtures"; EXPECT="$HERE/selftest/expect.tsv"
IMP="${IMPECCABLE:-$HOME/.claude/skills/impeccable/scripts/impeccable}"
PORT="${SELFTEST_PORT:-3099}"; PASS=0; FAILED=0; SKIP=0

( cd "$FIX" && exec python3 -m http.server "$PORT" ) >/dev/null 2>&1 &
SRV=$!; trap 'kill $SRV 2>/dev/null' EXIT
for _ in $(seq 1 40); do curl -sf "http://127.0.0.1:$PORT/empty.html" >/dev/null 2>&1 && break; done

# Run one gate against one fixture; print its output. Each arm maps the gate's
# own reporting style onto a single convention: any line matching VERDICT_RE
# means the gate rejected the page.
run_gate() {  # $1 gate  $2 fixture
  local url="http://127.0.0.1:$PORT/$2.html"
  case "$1" in
    composition)
      local cfg; cfg="$(mktemp -t comp).json"
      printf '{"candidates":[{"name":"%s","url":"%s","masters":[]}],"minGroundSpread":0,"minGroundGap":0}\n' "$2" "$url" > "$cfg"
      ./check-composition.sh "$cfg" 2>&1; rm -f "$cfg" ;;
    # Two gates read one run. `measurable` must pass before `quantised` means
    # anything — that is the whole lesson of the empty-gap-list bug, so the
    # test asks them separately rather than trusting one line.
    rhythm)      ./verify-build.sh "$url" 2>&1 | grep "Section rhythm quantised" ;;
    measurable)  ./verify-build.sh "$url" 2>&1 | grep "Section rhythm measurable" ;;
    impeccable)
      [ -x "$IMP" ] || { echo "__GATE_ABSENT__"; return; }
      "$IMP" detect "$FIX/$2.html" 2>&1 ;;
    *) echo "__NO_RUNNER__" ;;
  esac
}
# A gate rejected the page if it said so in any of its dialects.
VERDICT_RE='VERDICT: FAIL|^FAIL|^  FAIL|anti-pattern|✗'

printf '\n  %-9s %-12s %-6s %s\n' fixture gate expect result
printf '  %s\n' "------------------------------------------------------------"
while IFS=$'\t' read -r fixture gate expect reason; do
  case "$fixture" in ''|'#'*) continue ;; esac
  out="$(run_gate "$gate" "$fixture")"
  case "$out" in
    *__GATE_ABSENT__*) printf '  %-9s %-12s %-6s SKIP  (not installed)\n' "$fixture" "$gate" "$expect"; SKIP=$((SKIP+1)); continue ;;
    *__NO_RUNNER__*)   printf '  %-9s %-12s %-6s SKIP  (no runner)\n'     "$fixture" "$gate" "$expect"; SKIP=$((SKIP+1)); continue ;;
  esac
  rejected=no; printf '%s\n' "$out" | grep -qE "$VERDICT_RE" && rejected=yes
  verdict=ok; detail=""
  if [ "$expect" = fail ]; then
    if [ "$rejected" = no ]; then
      verdict=BROKEN; detail="gate ACCEPTED a page known to be bad"
    elif [ -n "$reason" ] && ! printf '%s\n' "$out" | grep -qiF -- "$reason"; then
      verdict=BROKEN; detail="rejected, but never said '$reason' — wrong reason is not a working gate"
    fi
  else
    [ "$rejected" = yes ] && { verdict=BROKEN; detail="gate REJECTED a page known to be good"; }
  fi
  if [ "$verdict" = ok ]; then
    printf '  %-9s %-12s %-6s ok\n' "$fixture" "$gate" "$expect"; PASS=$((PASS+1))
  else
    printf '  %-9s %-12s %-6s BROKEN  %s\n' "$fixture" "$gate" "$expect" "$detail"; FAILED=$((FAILED+1))
  fi
done < "$EXPECT"

# An untested gate is reported, not assumed fine.
echo; echo "  gates with no fixture (UNPROVEN — nothing here says they work):"
tested="$(awk -F'\t' '!/^#/ && NF>1 {print $2}' "$EXPECT" | sort -u)"
for g in check-*.sh verify-build.sh stage-floor.sh audit-visual-family.sh; do
  [ -e "$g" ] || continue
  n="${g%.sh}"; n="${n#check-}"
  printf '%s\n' "$tested" | grep -qx "$n" && continue
  case "$n" in composition|verify-build) continue ;; esac
  printf '    %s\n' "$g"
done

echo
echo "  $PASS proven · $FAILED broken · $SKIP skipped"
[ "$FAILED" -eq 0 ] || { echo "  SELFTEST FAILED — a gate does not do what it claims"; exit 1; }
