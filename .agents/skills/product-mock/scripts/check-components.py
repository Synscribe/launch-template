"""Verdict for check-components.sh: did each component actually move?

A tween count alone is not proof -- a tween can run on an element nobody sees.
The pixel diff is the evidence; the tween count only explains it.
"""
import json, os, sys
from PIL import Image, ImageChops

TMP = os.path.expanduser("~/.dev-browser/tmp")
rs = json.load(open(os.path.join(TMP, "components-out.json")))

def _bbox(a, b):
    if not (os.path.exists(a) and os.path.exists(b)):
        return None
    return ImageChops.difference(Image.open(a).convert("RGB"), Image.open(b).convert("RGB")).getbbox()

def moved(name):
    """Returns (bbox, when). A component that springs back to rest -- a magnetic
    tag, a hover state -- is identical before and after, so the frame taken DURING
    the motion is the only evidence it ever moved."""
    before = os.path.join(TMP, f"cc-{name}-before.png")
    during = _bbox(before, os.path.join(TMP, f"cc-{name}-during.png"))
    after = _bbox(before, os.path.join(TMP, f"cc-{name}-after.png"))
    if after:
        return after, "settled"
    if during:
        return during, "mid-flight, returns to rest"
    return None, None

verdicts = {}
fail = 0
print(f"{'component':<26}{'gsap':<9}{'tweens':>7}  {'changed region':<26}verdict")
print("-" * 96)
for r in rs:
    n = r["name"]
    if r.get("fatal"):
        print(f"{n:<26}{'-':<9}{'-':>7}  {'-':<26}FATAL {r['fatal'][:40]}"); fail += 1; continue
    box, when = moved(n)
    region = f"{box[0]},{box[1]}-{box[2]},{box[3]}" if box else "none"
    if r.get("skip"):
        verdict = f"SKIPPED ({r.get('why','')})"
    elif not r.get("target"):
        verdict = "NO TRIGGER -- selector did not match"; fail += 1
    elif box and r["peakTweens"] > 0:
        verdict = "PASS" + (f" ({when})" if when != "settled" else "")
    elif box:
        verdict = "moved, but no tween seen (css transition?)"
    else:
        verdict = "DEAD -- nothing moved"; fail += 1
    verdicts[n] = {"verdict": verdict, "region": region, "tweens": r["peakTweens"],
                   "gsap": r.get("gsap"), "when": when, "ok": verdict.startswith("PASS")}
    print(f"{n:<26}{str(r.get('gsap')):<9}{r['peakTweens']:>7}  {region:<26}{verdict}")

# console errors are reported apart from the motion verdict: a 404 font breaks
# the type, not the animation, and conflating them hides both
noisy = [(r["name"], r["errs"]) for r in rs if r.get("errs")]
if noisy:
    print(f"\nconsole errors on {len(noisy)} of {len(rs)} pages (not animation failures):")
    seen = {}
    for n, es in noisy:
        for e in es:
            seen.setdefault(e, []).append(n)
    for e, names in sorted(seen.items(), key=lambda kv: -len(kv[1])):
        print(f"  {len(names):>2}x  {e[:88]}")

# machine-readable, so a bench or a build can cite the check instead of a hand-note
out = os.path.join(TMP, "components-verdict.json")
json.dump(verdicts, open(out, "w"), indent=1)
print(f"\nverdicts written to {out}")
print(f"{len(rs) - fail} of {len(rs)} moved under their own trigger")
sys.exit(1 if fail else 0)
