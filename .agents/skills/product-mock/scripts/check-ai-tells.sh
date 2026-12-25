#!/usr/bin/env bash
# The "does it look AI-made?" eval (layer 2) — a scored tell-list, run on a
# built page or a candidate direction, anchored to MEASURED examples, not taste.
#
#   ./check-ai-tells.sh http://127.0.0.1:3061/page.html   # or any URL
#
# WHY: "looks AI" was scattered prose. This turns the generated tells into
# numbers scored against two measured piles — the sites on page-shapes.md's
# "Reads as AI-built" shelf (aipentestagent / aihardwareengineer: near-black,
# type-only, one accent, almost no imagery, few flat sections) versus the good
# sites the composition gate is calibrated on (stripe/linear/supabase: 9-11
# sections, 8-9 distinct shapes, columns swinging 1-5, 18-30% dominant). The
# difference between those piles, in numbers, IS the definition of AI-looking.
#
# WHAT IT IS AND IS NOT
# It scores the MEASURABLE tells (layer 1) off one dissection. It does NOT judge
# beauty or distinctiveness — a page can clear every line here and still be a
# costume (the composition gate says the same). So a FLAG is a lead to falsify,
# not a verdict: confirm each against the page before acting, and pair this with
# verify-build (contrast/faux-bold) and the blind read (does a reader get it).
# Reuses dissect-composition.js — one measurement engine in the harness.
set -uo pipefail
URL="${1:?usage: check-ai-tells.sh <url>}"
HERE="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
mkdir -p ~/.dev-browser/tmp
printf '%s' "$URL" > ~/.dev-browser/tmp/composition-target.txt
if ! dev-browser --headless --timeout 180 run "$HERE/dissect-composition.js" > /dev/null 2>&1; then
  echo "FAIL  could not measure $URL (unreachable / did not render)"; echo "VERDICT: FAIL"; exit 1
fi

python3 -I - ~/.dev-browser/tmp/composition-out.json "$URL" <<'PYEOF'
import json, re, sys
d = json.load(open(sys.argv[1])); url = sys.argv[2]
secs = d.get("sections", [])
L = d.get("look", {})
cols = [s["colsMedian"] for s in secs] or [1]
nsec = len(secs)
distinct = d.get("distinctSkeletons", 0)
dom = d.get("dominantShare", 0)
colrange = max(cols) - min(cols)
ground = d.get("ground", "") or ""
carry = L.get("carryGuess", "?")
mshare = L.get("mediaShare", 0)

def rgb(s):
    m = re.findall(r"[\d.]+", s)
    return [float(x) for x in m[:3]] if len(m) >= 3 else None
g = rgb(ground)

hard, soft = [], []
# --- HARD tells: measured, and the avoid-shelf has them / good sites don't ---
if nsec < 8:
    hard.append(f"only {nsec} sections — good product sites run 9-11 (stripe/linear/supabase); the avoid shelf is short and flat")
if distinct < 6:
    hard.append(f"only {distinct} distinct section shapes — good sites run 8-9; the page repeats itself")
if dom > 0.35:
    hard.append(f"one section shape covers {dom:.0%} of the page (>35%) — restyled, not composed")
if colrange < 2:
    hard.append(f"columns never swing (range {min(cols)}-{max(cols)}) — good sites swing 1-5; the vocabulary never reached the layout")
# the signature avoid-shelf look: dark + type-only + no imagery
if g and max(g) < 32 and carry == "type" and mshare <= 0.10:
    hard.append(f"dark + type-only + almost no imagery (ground {ground}, carry {carry}, media {mshare:.0%}) — "
                f"the exact 'Dark, type-only AI-SaaS' signature on the avoid shelf (aipentestagent / aihardwareengineer)")

# Zebra page: the section colour flips A, B, A, B. Measured 24 Dec 2026 on eight
# good sites (stripe, supabase, cal.com, 1password, kuote, folkfold, littlebird,
# linear): none has four sections in a row that alternate. They keep ONE paper and
# spend a second colour where the subject changes (stripe AAAAABACC, littlebird
# ABAAAACDAEF, kuote and folkfold one colour throughout). A build that alternated
# two papers on every section was called "not cohesive" by its founder.
def chan(c):
    m = re.findall(r"[\d.]+", c or "")
    return [float(x) for x in m[:3]] if c and c.startswith("rgb") and len(m) >= 3 else None
def same(a, b):
    ca, cb = chan(a), chan(b)
    if ca and cb: return max(abs(x - y) for x, y in zip(ca, cb)) <= 8
    return a == b
fills = [(s.get("look") or {}).get("fill") for s in secs]
if all(fills):
    for i in range(len(fills) - 3):
        w = fills[i:i + 4]
        if not same(w[0], w[1]) and same(w[0], w[2]) and same(w[1], w[3]):
            hard.append(f"section colour flips between two colours four sections running (sections {i}-{i+3}: {w[0]} / {w[1]}) — "
                        f"none of eight measured sites alternates; keep one paper and spend a second colour only where the subject changes")
            break

# --- SOFT tells: worth a look, not an automatic fail ---
if g and max(g) > 245 and min(g) > 245:
    soft.append(f"ground is pure/near white ({ground}) — a treated ground almost never is; check it's a decision")
if g and max(g) < 24:
    soft.append(f"ground is near-pure-black ({ground}) — the default dark AI reaches for; check it's a decision, not a reflex")
# Section heights up front — the metronomic test is needed twice: on its own as
# a soft note, and combined with type-only just below as a HARD flag.
hs = sorted(s.get("h", 0) for s in secs if s.get("h"))
med = hs[len(hs) // 2] if len(hs) >= 4 else 0
metronomic = bool(med) and max(hs) < med * 1.6
type_low = carry == "type" and mshare < 0.12
# The LIGHT all-type page, promoted to a HARD flag (dry-run hole D). Type-only
# and metronomic rhythm are each a soft note alone — a lean authority page can
# have either. TOGETHER, on a pale ground with almost no imagery and no section
# that towers, they ARE the generated SaaS look: an even stack of type-and-cards
# that never leads with an image or lets one section dominate. (The dark version
# is its own HARD tell above; this is the pale-ground one that was shipping.)
combo = type_low and metronomic and not (g and max(g) < 32)
if combo:
    hard.append(f"type carries the page (media {mshare:.0%}) AND the section rhythm is metronomic "
                f"(tallest is only {max(hs)/med:.1f}× the median — nothing dominates): an all-type page "
                f"with an even stack is the generated look; a designed page leads with imagery or lets one "
                f"section tower. Each half is a soft note alone — together they are the tell")
if type_low and not combo:
    soft.append(f"type carries the page with almost no imagery (media {mshare:.0%}) — legitimate for an authority play, but it is also the AI default; confirm it's intentional and the type is genuinely well set")
# The ground stopped at the hero: the product sits on a picture once, then every
# later product card is on a flat panel. Measured 24 Dec 2026 on the picture-led
# sites: kuote puts its product on the picture in 3 sections, folkfold in 3,
# littlebird in 4. None does it once. Not every card is on the picture on those
# sites either (kuote 3 of 5 product sections), so this is a look, not a fail,
# and the reading is a heuristic (a "card" is a shadowed, rounded box).
over = [i for i, s in enumerate(secs) if (s.get("look") or {}).get("uiOver")]
flat = [i for i, s in enumerate(secs) if (s.get("look") or {}).get("ui", 0) >= 3 and not (s.get("look") or {}).get("uiOver")]
if len(over) == 1 and len(flat) >= 2:
    soft.append(f"the product stands on a picture in one section only (section {over[0]}) and on a flat panel in {len(flat)} others "
                f"(sections {', '.join(map(str, flat))}) — the ground stopped there; kuote, folkfold and littlebird carry it into 3-4 sections")
# metronomic rhythm on its own — no section dominates. A real page has a
# towering hero or a full-bleed break; an even stack reads as generated. (When
# it also coincides with type-only it is promoted to the hard combo above, so
# don't double-report it here.)
if metronomic and not combo:
    soft.append(f"metronomic rhythm — tallest section is only {max(hs)/med:.1f}× the median; nothing dominates. A designed page has a towering hero or a full-bleed break, not an even stack")

print(f"\nAI-tell scan — {url}")
print(f"  measured: {nsec} sections, {distinct} distinct, dominant {dom:.0%}, columns {min(cols)}-{max(cols)}, "
      f"carry {carry}, media {mshare:.0%}, ground {ground}")
print()
if not hard and not soft:
    print("  no measured AI tells. (Still run verify-build for contrast/faux-bold and the blind read for comprehension — a clean scan here is not 'good'.)")
for f in hard:
    print(f"  FLAG  {f}")
for s in soft:
    print(f"  look  {s}")
print()
print("  Each FLAG is a lead to FALSIFY against the page, not a verdict. Beauty and")
print("  distinctiveness are not measured here — the blind read and the founder judge those.")
print(f"\nVERDICT: {'FAIL' if hard else 'PASS'} — {len(hard)} hard tell(s), {len(soft)} to look at")
sys.exit(1 if hard else 0)
PYEOF
