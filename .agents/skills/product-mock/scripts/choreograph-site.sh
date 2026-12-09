#!/usr/bin/env bash
# Measure a live site's CHOREOGRAPHY into the reference library.
#   ./choreograph-site.sh https://example.com example-com
#
# Companion to dissect-site.sh. That one measures the BUILD (type, surface,
# shadow, the CSS transition vocabulary). This one measures what MOVES: it
# walks the page in 40 steps and samples every layer at every step, then walks
# back up to tell scroll-linked motion from a one-shot reveal.
#
# Writes references/dissections/<slug>.choreo.json and prints the summary you
# write the prose from. Never guess a timing this script can measure.
#
# ITS OUTPUT IS CANDIDATES, NOT FINDINGS. A 40-step walk cannot tell "changed
# because I scrolled" from "changed because time passed". Six documented classes
# of false reading, with the test that catches each, are in
# references/choreography-false-readings.md — read it before quoting a number.
set -euo pipefail
URL="${1:?usage: choreograph-site.sh <url> <slug>}"
SLUG="${2:?usage: choreograph-site.sh <url> <slug>}"
HERE="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
OUT="$HERE/../references/dissections"
mkdir -p "$OUT" ~/.dev-browser/tmp

# Per-run filenames. These used to be the fixed names choreo-target.txt and
# choreo-out.json in a directory shared by every session, so two concurrent runs
# silently swapped targets: on 3 Dec a parallel fan-out wrote telli's measurements
# into griflan-com.choreo.json, unitedcarriers' into telli-com.choreo.json and
# joinvoy's into elevenlabs-creative.choreo.json. The .js reads its input by a
# literal filename, so the names are substituted into a private copy of it.
RUN="choreo-$$-${RANDOM}"
TMP="$HOME/.dev-browser/tmp"
printf '%s' "$URL" > "$TMP/$RUN-target.txt"
sed -e "s/choreo-target\.txt/$RUN-target.txt/" \
    -e "s/choreo-out\.json/$RUN-out.json/" \
    "$HERE/choreograph-site.js" > "$TMP/$RUN.js"
trap 'rm -f "$TMP/$RUN-target.txt" "$TMP/$RUN.js" "$TMP/$RUN-out.json"' EXIT

# CONCURRENCY GUARD. On 3 Dec 2026 four agents ran this script at once while the
# coordinator ran its own browser sessions; five headless Chromium instances on
# pages up to 30 screens tall (unitedcarriers is 27329px, and savvia carries 40
# videos plus a live canvas) exhausted RAM and froze the machine. One run at a
# time. If you want parallelism, parallelise the WRITING, never the browsers.
LOCK="$TMP/choreo.lock"
mkdir -p "$TMP"
exec 9>"$LOCK"
if ! flock -w 900 9 2>/dev/null; then
  # flock is missing on stock macOS; fall back to an atomic mkdir spin-lock.
  LOCKDIR="$TMP/choreo.lockdir"
  waited=0
  until mkdir "$LOCKDIR" 2>/dev/null; do
    if [ "$waited" -ge 900 ]; then
      echo "REFUSED: another choreograph run has held the lock for 15 minutes." >&2
      echo "  If nothing is running, remove $LOCKDIR and retry." >&2
      exit 1
    fi
    sleep 5; waited=$((waited + 5))
  done
  # Must repeat the tempfile cleanup: a second trap REPLACES the one set above,
  # it does not stack, so naming only the lockdir here would leak the run files.
  trap 'rmdir "$LOCKDIR" 2>/dev/null; rm -f "$TMP/$RUN-target.txt" "$TMP/$RUN.js" "$TMP/$RUN-out.json"' EXIT INT TERM
fi

dev-browser --headless --timeout 300 run "$TMP/$RUN.js"

# Refuse to file a measurement of the wrong site, whatever caused it.
python3 -I - "$TMP/$RUN-out.json" "$URL" <<'GUARD'
import json, sys, re
got = json.load(open(sys.argv[1])).get("url", "")
host = lambda u: re.sub(r"^https?://(www\.)?", "", u).rstrip("/").split("/")[0]
if host(got) != host(sys.argv[2]):
    sys.exit("REFUSED: asked for %s but the run measured %s — not filing it."
             % (host(sys.argv[2]), host(got)))
GUARD

cp "$TMP/$RUN-out.json" "$OUT/$SLUG.choreo.json"

python3 -I - "$OUT/$SLUG.choreo.json" <<'PYEOF'
import json, sys
d = json.load(open(sys.argv[1]))
print("URL:", d["url"])
print("scroll height: %spx (%.1f screens) | %s layers tagged | %s move"
      % (d["maxScroll"], d["maxScroll"] / 900, d["tagged"], d["moverCount"]))

print("\nPINNED SECTIONS (how long each scrubbed act runs):")
for p in d["pins"] or []:
    print("   %-44s %5spx  %.1f screens  top:%s" % (p["el"], p["runsPx"], p["screens"], p["top"]))
if not d["pins"]: print("   none")

print("\nWHAT MOVES, heaviest first:")
for m in d["movers"]:
    print("   %-46s %-10s %s" % (m["el"], m["size"], m["kind"]))
    print("       %s" % "  ·  ".join(m["tags"]))

print("\nFROSTED GLASS (backdrop-filter recipes in use):")
for k, n in d["frost"] or []:
    print("   %3dx  %s" % (n, k))
if not d["frost"]: print("   none")
PYEOF

echo
echo "Raw: $OUT/$SLUG.choreo.json"
