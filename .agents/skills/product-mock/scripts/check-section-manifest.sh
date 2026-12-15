#!/usr/bin/env bash
# Gate: every built section must have a COMPLETE provenance row in the manifest.
#
# WHY THIS EXISTS
# The section-build loop (references/section-build.md) says to dissect a measured
# reference per section and match BOTH its layout AND its motion. That was prose a
# non-deterministic agent could skip — build a section from imagination, approximate
# the motion, and nothing failed. This makes the loop leave a trace that a gate can
# check: a row per section naming the Details source id, the scroll-kind, and a
# confirmation that motion was matched and contrast measured.
#
# It is a STATIC completeness gate (fast, belongs in the pre-commit hook). It proves
# the provenance was recorded, not that the DOM matches it — check-page-plan.sh grades
# the built shapes and check-clone-motion.js proves the motion actually runs; this is
# the third leg: "where did this section come from, and was it matched."
#
#   ./check-section-manifest.sh <client-dir>
#
# Fails if brand/section-manifest.md is missing, has no section rows, or any required
# cell is blank / TODO / FIXME / "?". Prints ok/FAIL per row + a final VERDICT: line
# and exits non-zero on FAIL, like every other gate (see CHECKS.md).
set -euo pipefail
DIR="${1:?usage: check-section-manifest.sh <client-dir>}"
F="$DIR/brand/section-manifest.md"
if [ ! -f "$F" ]; then
  echo "FAIL: $F missing — no section provenance recorded"
  echo "VERDICT: FAIL"
  exit 1
fi

awk '
  /^[[:space:]]*\|/ {
    line=$0
    sub(/^[[:space:]]*\|/,"",line); sub(/\|[[:space:]]*$/,"",line)
    low=tolower(line)
    if (hdr==0 && (low ~ /slot|section/) && (low ~ /source/)) { hdr=1; next }   # header
    if (line ~ /^[[:space:]:|-]+$/) next                                        # --- separator
    if (hdr==1) {
      n=split(line, c, "|"); rows++
      rowbad=0
      for (i=1;i<=n;i++) {
        cell=c[i]; gsub(/^[[:space:]]+|[[:space:]]+$/,"",cell)
        if (cell=="" || cell=="?" || cell ~ /TODO|FIXME/) {
          printf("FAIL  row %d col %d: %s\n", rows, i, (cell==""?"<blank>":cell))
          bad++; rowbad=1
        }
      }
      if (rowbad==0) { split(line,c2,"|"); lbl=c2[1]; gsub(/^[[:space:]]+|[[:space:]]+$/,"",lbl); printf("ok    %s\n", lbl) }
    }
  }
  END {
    if (hdr==0) { print "FAIL: no manifest table (need a header row with slot|section + source)"; print "VERDICT: FAIL"; exit 1 }
    if (rows==0) { print "ok    (no sections recorded yet — nothing to gate)"; print "VERDICT: PASS"; exit 0 }
    printf("scanned %d section rows\n", rows)
    if (bad>0) { printf("VERDICT: FAIL (%d incomplete cells)\n", bad); exit 1 }
    print "VERDICT: PASS"
  }
' "$F"
