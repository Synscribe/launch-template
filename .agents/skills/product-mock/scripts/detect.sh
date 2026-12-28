#!/usr/bin/env bash
# Run the slop detector and WRITE DOWN what it said.
#
# WHY THIS EXISTS
# Every impeccable call on the earlier project build looked like this:
#
#   impeccable detect home-v1.html --no-advisory 2>&1 | grep -E "^\s+\[" | grep -v crea…
#
# The last filter removes `cream` — the finding the founder had rejected four
# separate times. The command meant to catch it was deleting it. A rule saying
# "don't pipe the detector through grep" would be unenforceable, so this takes
# the benefit away instead: the findings are written to a record on disk, and
# `check-falsifications.sh` grades the RECORD. Trimming the terminal changes
# nothing that counts.
#
# The filter was not malice. Someone added it once to make a noisy run
# readable, the reason expired, and nobody re-read the command.
#
#   ./detect.sh <client-dir> <file-or-url> [more...]
#
# Writes <client-dir>/brand/.detect-record.txt and prints every finding.
# Exits non-zero if any target could not be read — impeccable prints only
# "Warning: cannot access" and exits 1 in that case, which looks exactly like
# a clean page to anything grepping for finding lines.
set -uo pipefail
CLIENT="${1:?usage: detect.sh <client-dir> <file-or-url> [more...]}"; shift
[ "$#" -gt 0 ] || { echo "usage: detect.sh <client-dir> <file-or-url> [more...]" >&2; exit 2; }
IMP="${IMPECCABLE:-$HOME/.claude/skills/impeccable/scripts/impeccable}"
[ -x "$IMP" ] || { echo "impeccable not found at $IMP — set IMPECCABLE" >&2; exit 2; }
mkdir -p "$CLIENT/brand"
REC="$CLIENT/brand/.detect-record.txt"

{ echo "# detect record — $(date -u +%Y-%m-%dT%H:%M:%SZ)"
  echo "# every finding below must be fixed, or falsified with evidence in brand/falsifications.md"
} > "$REC"

unreadable=0; total=0
for t in "$@"; do
  out="$("$IMP" detect "$t" 2>&1)"; rc=$?
  if [ "$rc" -eq 1 ]; then
    echo "  !! could not read $t" | tee -a "$REC"
    unreadable=$((unreadable+1)); continue
  fi
  printf 'target: %s\n' "$t" >> "$REC"
  printf '\ntarget: %s\n' "$t"
  n=0
  # Finding lines are the indented "  [rule-id] …" ones. The explanation lines
  # that follow are kept on screen but not in the record — the rule id and the
  # target are what a falsification has to name.
  while IFS= read -r line; do
    case "$line" in
      *\[*\]*) printf '  %s\n' "${line#"${line%%[![:space:]]*}"}" >> "$REC"; n=$((n+1)) ;;
    esac
  done <<EOF
$(printf '%s\n' "$out" | grep -E '^[[:space:]]+\[[a-z-]+\]')
EOF
  printf '%s\n' "$out"
  printf 'count: %s\n' "$n" >> "$REC"
  total=$((total+n))
done

echo
echo "record: $REC  ($total finding(s) across $# target(s))"
if [ "$unreadable" -gt 0 ]; then
  echo "  FAIL  $unreadable target(s) could not be read — a silent detector is not a clean page"
  echo "VERDICT: FAIL"
  exit 1
fi
# No "VERDICT: PASS" here, deliberately. This script records; it does not
# judge, and an earlier draft printed PASS while holding two open findings —
# which is the same shape as every failure this harness has had: a line that
# reads green next to a problem nobody dealt with.
if [ "$total" -gt 0 ]; then
  echo "  $total finding(s) open. Fix them, or falsify each with evidence, then:"
  echo "    check-falsifications.sh $CLIENT"
  exit 0
fi
echo "  no findings recorded."
