#!/usr/bin/env bash
# Composition gate — runs BEFORE the founder sees a candidate.
#   ./check-composition.sh gates/composition.json
#
# Three questions, all answered with measurements:
#   1. Is this candidate one skeleton restyled?  (flat page)
#   2. Is it compositionally the thing it claims to be built from?  (master)
#   3. Could its crops be mistaken for a sibling's?  (mistakable)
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

MAX_DOM   = cfg.get("maxDominantShare", 0.5)
MIN_ALIGN = cfg.get("minAlignVariety", 2)
MIN_COLR  = cfg.get("minColumnRange", 1)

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
    }

fails, warns = [], []
print("\n== candidates ==")
print(f"{'name':<28} {'secs':>4} {'cols':>7} {'align':>7} {'dom':>5} {'skel':>5} {'measure':>9} {'disp':>5}")
P = {}
for n, d in cands.items():
    p = P[n] = profile(d)
    print(f"{n:<28} {p['sections']:>4} {str(p['colMin'])+'-'+str(p['colMax']):>7} "
          f"{''.join(sorted(p['aligns'])):>7} {p['dom']:>5.0%} {p['distinct']:>5} "
          f"{(str(p['measMin'])+'-'+str(p['measMax']) if p['measMin'] else '-'):>9} {p['display']:>5}")

# --- 1. one skeleton restyled -------------------------------------------
for n, p in P.items():
    if p["dom"] > MAX_DOM:
        fails.append(f"{n}: one section shape covers {p['dom']:.0%} of the page (limit {MAX_DOM:.0%}) — restyled, not composed")
    if p["alignVariety"] < MIN_ALIGN:
        fails.append(f"{n}: every section aligns '{''.join(p['aligns'])}' — no asymmetry anywhere; "
                     f"a page with one alignment is the default landing-page column")
    if p["colRange"] < MIN_COLR:
        fails.append(f"{n}: every section runs {p['colMin']} column(s) — the vocabulary never reached the layout")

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

# --- 3. mistakable siblings ---------------------------------------------
if len(P) > 1:
    print("\n== siblings ==")
    for a, b in itertools.combinations(P, 2):
        fa, fb = P[a]["fams"], P[b]["fams"]
        ov = len(fa & fb) / max(1, min(len(fa), len(fb)))
        verdict = "FAIL" if ov > cfg.get("maxSiblingOverlap", 0.5) else "ok"
        print(f"  {verdict:<4} {a}  vs  {b}   {ov:.0%} shared shapes   {sorted(fa & fb) or '—'}")
        if verdict == "FAIL":
            fails.append(f"{a} and {b} share {ov:.0%} of their section shapes {sorted(fa & fb)} — "
                         f"crops of the two are mistakable; they are one skeleton in two palettes")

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
