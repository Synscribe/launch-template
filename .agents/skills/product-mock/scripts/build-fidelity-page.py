#!/usr/bin/env python3
"""Build the page that shows live / clone / difference, side by side.

  build-fidelity-page.py <stats.json> <out.html>

The point: a person should be able to decide for themselves whether a clone is
right, instead of being handed a percentage and asked to trust it. Every real
bug in this pipeline was found by looking at an image — the percentage was
either PASS or a number with no cause attached.

Each row shows the live footer, the clone, and a diff where red marks every
pixel that differs and the rest is a washed-out ghost of the live capture, so
the red can be located on the actual design.
"""
import json
import sys
from pathlib import Path

PAGE = """<!doctype html>
<html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Clone Fidelity</title>
<style>
  :root {{ --bg:#fff; --ink:#15161a; --dim:#6b7280; --line:#e5e7eb;
           --good:#15803d; --warn:#b45309; --bad:#b91c1c; }}
  @media (prefers-color-scheme: dark) {{ :root:not([data-theme="light"]) {{
    --bg:#0e0f12; --ink:#e8e8ea; --dim:#9aa0a8; --line:#24262c; }} }}
  :root[data-theme="dark"] {{ --bg:#0e0f12; --ink:#e8e8ea; --dim:#9aa0a8; --line:#24262c; }}
  * {{ box-sizing:border-box }}
  body {{ margin:0; background:var(--bg); color:var(--ink);
          font:15px/1.55 ui-sans-serif,system-ui,sans-serif }}
  header {{ padding:36px 28px 20px; border-bottom:1px solid var(--line) }}
  h1 {{ margin:0 0 8px; font-size:25px; font-weight:600; letter-spacing:-.01em }}
  .lede {{ color:var(--dim); max-width:66ch; margin:0 }}
  .key {{ display:flex; gap:22px; flex-wrap:wrap; padding:16px 28px;
          border-bottom:1px solid var(--line); font-size:13px; color:var(--dim) }}
  .sw {{ display:inline-block; width:11px; height:11px; border-radius:2px;
         margin-right:6px; vertical-align:-1px }}
  .tabs {{ display:flex; gap:8px; padding:14px 28px; border-bottom:1px solid var(--line);
           position:sticky; top:0; background:var(--bg); z-index:9 }}
  .tabs button {{ font:13px ui-monospace,monospace; padding:6px 12px; border-radius:6px;
                  border:1px solid var(--line); background:none; color:var(--ink); cursor:pointer }}
  .tabs button[aria-pressed="true"] {{ background:var(--ink); color:var(--bg) }}
  .row {{ padding:26px 28px; border-bottom:1px solid var(--line) }}
  .head {{ display:flex; gap:14px; align-items:baseline; flex-wrap:wrap; margin-bottom:14px }}
  .name {{ font-weight:600 }}
  .pct {{ font-family:ui-monospace,monospace; font-weight:600 }}
  .pct.good {{ color:var(--good) }} .pct.warn {{ color:var(--warn) }} .pct.bad {{ color:var(--bad) }}
  .verdict {{ font-size:13px; color:var(--dim) }}
  .cols {{ display:grid; grid-template-columns:repeat(3,1fr); gap:14px }}
  @media (max-width:860px) {{ .cols {{ grid-template-columns:1fr }} }}
  figure {{ margin:0 }}
  figcaption {{ font:12px ui-monospace,monospace; color:var(--dim); margin-bottom:6px }}
  .shot {{ border:1px solid var(--line); border-radius:7px; overflow:hidden; background:#f6f6f6 }}
  .shot img {{ display:block; width:100%; height:auto }}
  .note {{ margin-top:12px; font-size:13px; color:var(--dim) }}
  .hidden {{ display:none }}
</style></head><body>
<header>
  <h1>Clone Fidelity</h1>
  <p class="lede">Each cloned footer photographed beside the live site, and the
  difference between them. <strong>Red marks every pixel that differs</strong>; the
  pale ghost behind it is the live footer, so you can see where the red lands. Judge
  the clone from the pictures &mdash; the percentage only says how much, never what.</p>
</header>
<div class="key">
  <span><span class="sw" style="background:#b91c1c"></span>pixels that differ</span>
  <span><span class="sw" style="background:#15803d"></span>under 5% &mdash; a match</span>
  <span><span class="sw" style="background:#b45309"></span>5&ndash;15%</span>
  <span><span class="sw" style="background:#b91c1c"></span>over 15% &mdash; something is wrong, or unclonable</span>
</div>
<div class="tabs">
  <button data-w="1440" aria-pressed="true">1440px</button>
  <button data-w="768" aria-pressed="false">768px</button>
</div>
{rows}
<script>
  const btns = document.querySelectorAll(".tabs button");
  const show = (w) => {{
    btns.forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.w === w)));
    document.querySelectorAll(".row").forEach((r) => {{
      r.classList.toggle("hidden", r.dataset.w !== w);
    }});
  }};
  btns.forEach((b) => b.addEventListener("click", () => show(b.dataset.w)));
  show("1440");
</script>
</body></html>
"""

ROW = """<section class="row" data-w="{w}">
  <div class="head">
    <span class="name">{slug}</span>
    <span class="pct {cls}">{pct:.2f}% differ</span>
    <span class="verdict">{verdict}</span>
  </div>
  <div class="cols">
    <figure><figcaption>live site</figcaption>
      <div class="shot"><img loading="lazy" src="shots/fid-{slug}-{w}-live.png" alt="live {slug}"></div></figure>
    <figure><figcaption>the clone</figcaption>
      <div class="shot"><img loading="lazy" src="shots/fid-{slug}-{w}-clone.png" alt="clone {slug}"></div></figure>
    <figure><figcaption>difference &mdash; red is what differs</figcaption>
      <div class="shot"><img loading="lazy" src="shots/fid-{slug}-{w}-diff.png" alt="diff {slug}"></div></figure>
  </div>
  <p class="note">{note}</p>
</section>"""


def verdict_for(pct):
    if pct < 5:
        return "good", "a match"
    if pct < 15:
        return "warn", "close, with a visible difference"
    return "bad", "substantially different"


def main():
    if len(sys.argv) < 3:
        print(__doc__)
        return 1
    stats = json.loads(Path(sys.argv[1]).read_text())
    out = Path(sys.argv[2])
    stats = [s for s in stats if not s.get("err")]
    if not stats:
        print("  FAIL  no usable stats — nothing to show")
        print("\nVERDICT: FAIL — a report with no rows is not a report")
        return 1

    rows = []
    for s in sorted(stats, key=lambda x: (x["pct"], x["slug"])):
        cls, verdict = verdict_for(s["pct"])
        band, share = s.get("worstBand"), s.get("worstShare") or 0
        note = (f"Most of the difference &mdash; {share:.0f}% of it &mdash; is in the band "
                f"{band}&ndash;{band + 100}px from the top of the footer."
                if band is not None and share > 20 else
                "The difference is spread across the footer rather than concentrated anywhere.")
        rows.append(ROW.format(w=s["width"], slug=s["slug"], pct=s["pct"],
                               cls=cls, verdict=verdict, note=note))

    out.write_text(PAGE.format(rows="\n".join(rows)))
    good = sum(1 for s in stats if s["pct"] < 5)
    print(f"written  {out}  ({len(stats)} comparisons, {good} under 5%)")
    print(f"\nVERDICT: PASS — {len(stats)} comparison(s) on the page")
    return 0


if __name__ == "__main__":
    sys.exit(main())
