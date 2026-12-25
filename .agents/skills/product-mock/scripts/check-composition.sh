#!/usr/bin/env bash
# Composition gate — runs BEFORE the founder sees a candidate.
#   ./check-composition.sh gates/composition.json
#
# Three questions, all answered with measurements:
#   1. Is this candidate one skeleton restyled?  (flat page — a single page too
#      repetitive within itself)
#   2. Is it compositionally the thing it claims to be built from?  (master)
#   3. How do the candidates differ? — the homepage is a FIXED ~10-section
#      template built by plucking sections from the bench, so two directions
#      SHARING structure is expected, not a fault. This question no longer
#      fails on shared section shapes; it REPORTS the overlap and prints what
#      each direction leans on (carry-family) so you can confirm they differ by
#      LOOK and paint. What still fails here is shared PAINT — two directions on
#      the same ground colour or the same headline.
#
# Exits non-zero on FAIL. Measures each URL with dissect-composition.js, so
# there is exactly one copy of the measurement logic in the harness.
set -euo pipefail
CFG="${1:?usage: check-composition.sh <config.json>}"
HERE="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
CFGDIR="$(cd "$(dirname "$CFG")" && pwd)"
WORK="$(mktemp -d)"
trap 'rm -rf "$WORK"' EXIT
mkdir -p ~/.dev-browser/tmp

# Collect every URL the config names, candidates and masters alike.
# A while-read loop, not mapfile: macOS ships bash 3.2 and mapfile is bash 4+.
python3 -I - "$CFG" > "$WORK/targets.tsv" <<'PYEOF'
import json, sys
c = json.load(open(sys.argv[1]))
for cand in c["candidates"]:
    print(f"cand\t{cand['name']}\t{cand['url']}")
    for m in cand.get("masters", []):
        print(f"master\t{cand['name']}\t{m}")
PYEOF

i=0
while IFS="$(printf '\t')" read -r kind name url; do
  [ -n "${url:-}" ] || continue
  i=$((i+1))
  printf 'measuring  %-7s %-28s %s\n' "$kind" "$name" "$url" >&2
  printf '%s' "$url" > ~/.dev-browser/tmp/composition-target.txt
  if dev-browser --headless --timeout 180 run "$HERE/dissect-composition.js" > /dev/null 2>&1; then
    python3 -I -c "import json,sys;d=json.load(open(sys.argv[1]));d['_kind']=sys.argv[2];d['_name']=sys.argv[3];json.dump(d,open(sys.argv[4],'w'))" \
      ~/.dev-browser/tmp/composition-out.json "$kind" "$name" "$WORK/$i.json"
  else
    echo "  unreachable — skipped (a master that cannot be measured is not evidence)" >&2
  fi
done < "$WORK/targets.tsv"
rm -f "$WORK/targets.tsv"

python3 -I - "$CFG" "$WORK" <<'PYEOF'
import json, os, sys, itertools
cfg = json.load(open(sys.argv[1]))
work = sys.argv[2]

runs = [json.load(open(os.path.join(work, f))) for f in sorted(os.listdir(work))]
cands = {r["_name"]: r for r in runs if r["_kind"] == "cand"}
masters = {}
for r in runs:
    if r["_kind"] == "master":
        masters.setdefault(r["_name"], []).append(r)

# Measured off EXTERNAL exemplars, deliberately not off anything this harness
# built. An earlier version of this file calibrated to four sites the team had
# shipped, which is circular: a gate tuned to our own output certifies "looks
# like what we already make" and locks in the level the founder is rejecting,
# rather than measuring a way out of it. Never calibrate a gate on this
# pipeline's own work.
#
# stripe.com 9 sections / 8 distinct shapes / dominant 22% / columns 1-3;
# linear.app 10 / 8 / 30% / 1-5; supabase.com 11 / 9 / 18% / 1-4 (10 Dec 2026).
# posthog.com was measured and DISCARDED: 2 sections at 1000px tall means it
# did not render, and an unrendered master proves nothing.
#
# The honest finding is that these barely differ from the numbers our own
# sites produce. So structure was never what made the rejected candidates
# look generated — those ran 4-8 sections, 1-2 columns, one shape at 25-50%,
# which fails here, but a page can clear every line below and still be a
# costume. This gate proves a page is not flat. It cannot prove it is good.
#
# 0.35, not 0.30: linear.app sits exactly at 30%, and a gate that fails an
# exemplar is a wrong gate.
MAX_DOM   = cfg.get("maxDominantShare", 0.35)
MIN_ALIGN = cfg.get("minAlignVariety", 2)
MIN_COLR  = cfg.get("minColumnRange", 2)
MIN_SECS  = cfg.get("minSections", 8)
MIN_SKEL  = cfg.get("minDistinctSkeletons", 6)

def profile(d):
    s = d["sections"]
    cols = [x["colsMedian"] for x in s] or [1]
    al = {x["align"] for x in s}
    meas = [x["measure"] for x in s if x["measure"]]
    # The family signature drops the repeat COUNT and keeps the shape, so
    # "six rows" and "four rows" read as one grammar — which is how an eye
    # sees them, and how two candidates end up mistakable.
    fams = {f"c{x['colsMedian']}{x['align']}{x['repAxis'] if x['rep']>=3 else '-'}" for x in s}
    return {
        "sections": len(s), "colMin": min(cols), "colMax": max(cols),
        "colRange": max(cols) - min(cols), "aligns": al, "alignVariety": len(al),
        "dom": d["dominantShare"], "distinct": d["distinctSkeletons"],
        "measMin": min(meas) if meas else None, "measMax": max(meas) if meas else None,
        "fams": fams, "display": max((x["display"] for x in s), default=0),
        "carry": (d.get("look") or {}).get("carryGuess", "?"),
    }

fails, warns = [], []
print("\n== candidates ==")
print(f"{'name':<28} {'secs':>4} {'cols':>7} {'align':>7} {'dom':>5} {'skel':>5} {'measure':>9} {'disp':>5} {'carry':>11}")
P = {}
for n, d in cands.items():
    p = P[n] = profile(d)
    print(f"{n:<28} {p['sections']:>4} {str(p['colMin'])+'-'+str(p['colMax']):>7} "
          f"{''.join(sorted(p['aligns'])):>7} {p['dom']:>5.0%} {p['distinct']:>5} "
          f"{(str(p['measMin'])+'-'+str(p['measMax']) if p['measMin'] else '-'):>9} {p['display']:>5} {p['carry']:>11}")

# --- 1. one skeleton restyled -------------------------------------------
for n, p in P.items():
    if p["dom"] > MAX_DOM:
        fails.append(f"{n}: one section shape covers {p['dom']:.0%} of the page (limit {MAX_DOM:.0%}) — restyled, not composed")
    if p["alignVariety"] < MIN_ALIGN:
        fails.append(f"{n}: every section aligns '{''.join(p['aligns'])}' — no asymmetry anywhere; "
                     f"a page with one alignment is the default landing-page column")
    if p["colRange"] < MIN_COLR:
        fails.append(f"{n}: columns only run {p['colMin']}-{p['colMax']} (stripe/linear/supabase swing 1-5) — "
                     f"the vocabulary never reached the layout")
    if p["sections"] < MIN_SECS:
        fails.append(f"{n}: {p['sections']} sections (stripe/linear/supabase run 9-11) — a SaaS product "
                     f"page is a long page of varied sections, not a short one")
    if p["distinct"] < MIN_SKEL:
        fails.append(f"{n}: only {p['distinct']} distinct section shapes (stripe/linear/supabase run 8-9) — "
                     f"the page repeats itself")

# --- 2. is it its master? ------------------------------------------------
if masters:
    print("\n== candidate vs its masters ==")
for n, ms in masters.items():
    if n not in P: continue
    c = P[n]
    for m in ms:
        mp = profile(m)
        # A master that measures as one trivial shape did not render — a
        # consent screen, a JS shell, a blocked bot. Comparing against it
        # would EXCUSE a flat candidate, which is the zero-input false PASS
        # that check-tokens shipped with. Say so and compare nothing.
        if mp["sections"] < 3 or (mp["dom"] >= 0.99 and mp["distinct"] <= 1):
            warns.append(f"{n}: master {m['url']} measured {mp['sections']} section(s), "
                         f"{mp['distinct']} shape — it did not render, so it proves nothing. "
                         f"Measure it by hand or pick a reachable master; do NOT read this as a pass")
            continue
        print(f"\n  {n}")
        print(f"    {'':<10} {'cols':>7} {'align':>7} {'dom':>6} {'skel':>5} {'measure':>9} {'disp':>5}")
        print(f"    {'master':<10} {str(mp['colMin'])+'-'+str(mp['colMax']):>7} {''.join(sorted(mp['aligns'])):>7} "
              f"{mp['dom']:>6.0%} {mp['distinct']:>5} {(str(mp['measMin'])+'-'+str(mp['measMax']) if mp['measMin'] else '-'):>9} {mp['display']:>5}")
        print(f"    {'candidate':<10} {str(c['colMin'])+'-'+str(c['colMax']):>7} {''.join(sorted(c['aligns'])):>7} "
              f"{c['dom']:>6.0%} {c['distinct']:>5} {(str(c['measMin'])+'-'+str(c['measMax']) if c['measMin'] else '-'):>9} {c['display']:>5}")
        print(f"    master: {m['url']}")
        if c["colMax"] * 2 <= mp["colMax"]:
            fails.append(f"{n}: master reaches {mp['colMax']} columns, candidate never passes {c['colMax']} — "
                         f"took the master's paint, not its structure")
        if c["alignVariety"] < mp["alignVariety"]:
            fails.append(f"{n}: master uses {''.join(sorted(mp['aligns']))}, candidate only "
                         f"{''.join(sorted(c['aligns']))} — the master's asymmetry was dropped")
        if mp["measMax"] and c["measMax"] and c["measMax"] > mp["measMax"] * 1.8:
            warns.append(f"{n}: measure runs to {c['measMax']} chars against the master's {mp['measMax']} — "
                         f"a wider column is a different document")

# --- 2b. the generated tells, visible only across candidates -------------
# Each page passes every single-page gate while the SET screams generated:
# four directions on one cream, one headline reprinted four times. These are
# facts about the group, so only a gate holding the whole group can see them.
def rgb(s):
    try: return [int(x) for x in s[s.index("(")+1:s.index(")")].split(",")[:3]]
    except Exception: return None

if len(cands) > 1:
    print("\n== the set ==")
    grounds = {n: rgb(d.get("ground") or "") for n, d in cands.items()}
    named = {n: g for n, g in grounds.items() if g}
    for n, d in cands.items():
        print(f"  {n:<42} ground {d.get('ground') or '?':<22} face {d.get('face') or '?'}")
    if len(named) > 1:
        dist = lambda a, b: sum((x-y)**2 for x, y in zip(a, b)) ** 0.5
        pairs = [(a, b, dist(named[a], named[b])) for a, b in itertools.combinations(named, 2)]
        spread = max(p[2] for p in pairs)
        closest = min(pairs, key=lambda p: p[2])
        print(f"  widest ground difference  {spread:.0f} (needs {cfg.get('minGroundSpread', 90)})")
        print(f"  closest pair              {closest[2]:.0f} between {closest[0]} and {closest[1]} "
              f"(needs {cfg.get('minGroundGap', 14)})")
        # The WIDEST pair alone is the wrong question: one dark outlier lets
        # three identical creams through. Measured on the earlier project run, two
        # candidates sat one value apart in one channel and the spread check
        # still passed. Both ends get asked.
        if closest[2] < cfg.get("minGroundGap", 14):
            fails.append(f"{closest[0]} and {closest[1]} stand on the same ground "
                         f"({closest[2]:.0f} apart) — two directions cannot share a ground; "
                         f"the ground is the first decision a direction makes")
        # HOUSE RULE, not a measurement. Unlike the thresholds above, which
        # come off the four shipped sites, nothing in the sample says how far
        # apart a SET of candidate grounds should sit. 45 passes a grey
        # against a cream (measured 55 between B2 and C) and fails four
        # creams. Move it with a reason, and say which kind of number it is.
        if spread < cfg.get("minGroundSpread", 45):
            fails.append(f"every candidate stands on one ground family (widest difference "
                         f"{spread:.0f}) — warm cream under every direction is the house style "
                         f"of generated sites, not a set of directions")
    h1s = {}
    for n, d in cands.items():
        if d.get("h1"): h1s.setdefault(d["h1"].lower(), []).append(n)
    for text, who in h1s.items():
        if len(who) > 1:
            fails.append(f"{len(who)} candidates open with the identical headline "
                         f"\"{text[:60]}…\" — the pick page reads as one page recoloured. "
                         f"A different document says it differently")
    # The directions must DIFFER by material, not just mood (vocab-map §2b). With
    # 3+ candidates, isolated builders that each reach for the same default face
    # produce one page three times — so distinct faces is a FAIL, not a warn.
    named_faces = [d.get("face") for d in cands.values() if d.get("face")]
    if len(cands) >= 3 and len(set(named_faces)) < len(named_faces):
        from collections import Counter
        dupe = [f for f, n in Counter(named_faces).items() if n > 1]
        fails.append(f"directions share a typeface ({', '.join(dupe)}) — the three must "
                     f"differ by face (vocab-map §2b); same face is one direction twice")
    # All-flat grounds: no direction carries a built ground (no-null rule). The
    # look rollup says whether each has an image ground; canvas/shader shows as a
    # media kind. Flat = no image ground AND almost no media.
    def is_flat(d):
        L = d.get("look") or {}
        kinds = L.get("mediaKinds") or {}
        return L.get("imageGroundSections", 0) == 0 and not kinds.get("canvas") and (L.get("mediaShare", 0) < 0.08)
    if len(cands) >= 3 and all(is_flat(d) for d in cands.values()):
        fails.append("every direction stands on a flat ground — none carries a built ground "
                     "(illustration / treated-photo / shader). No-null rule: the ground is always built, "
                     "and the three must differ by ground medium (vocab-map §2b)")

# --- 3. how the candidates differ (report, do not fail on shared shapes) --
# The homepage is a FIXED ~10-section template, built by plucking sections from
# the bench, so two directions sharing section shapes is the INTENDED build, not
# "one skeleton in two palettes". This block used to FAIL on that overlap; it no
# longer does (founder, 23 Dec: shared layout in different paint is fine). It
# now reports the overlap and, more usefully, prints what each direction LEANS
# ON — the axis that actually separates directions under a shared spine. Shared
# PAINT (ground colour, headline) is still failed, above, in "the set".
if len(P) > 1:
    print("\n== how the candidates differ (shared structure is expected) ==")
    for a, b in itertools.combinations(P, 2):
        fa, fb = P[a]["fams"], P[b]["fams"]
        ov = len(fa & fb) / max(1, min(len(fa), len(fb)))
        ca, cb = P[a]["carry"], P[b]["carry"]
        look = f"carry {ca} vs {cb}" + ("  — same, so check they differ by paint" if ca == cb and ca != "?" else "")
        print(f"  {a}  vs  {b}   {ov:.0%} shared shapes (fine)   {look}")

print()
for w in warns: print(f"warn  {w}")
for f in fails: print(f"FAIL  {f}")
if not cands:
    print("FAIL  measured no candidates — check the config's urls")
    print("VERDICT: FAIL"); sys.exit(1)
print(f"\nmeasured {len(cands)} candidates, {sum(len(v) for v in masters.values())} masters, "
      f"{len(fails)} failures, {len(warns)} warnings")
print("VERDICT: " + ("PASS" if not fails else "FAIL"))
sys.exit(0 if not fails else 1)
PYEOF
