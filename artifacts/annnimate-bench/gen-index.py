import json, sys, html, os
OUT = sys.argv[1]
meta = json.load(open(os.path.join(OUT, "components.json")))
VC = json.load(open(os.path.join(OUT, "verification.json")))
VI = json.load(open(os.path.join(OUT, "components.manifest.json")))
VI = {c["name"]: (c["provoke"]["type"] + (" " + c["provoke"]["selector"] if c["provoke"].get("selector") else "")
                  if c["provoke"]["type"] != "scroll" else "scroll")
      for c in VI["components"]}

def chips(items, cls="chip"):
    return "".join(f'<span class="{cls}">{html.escape(str(i))}</span>' for i in items)

cards = []
for m in meta:
    d = m["durations"]
    # the pack states its own durations; the library's bands come from ten measured sites
    band = ""
    if d:
        lo, hi = min(d), max(d)
        if m["name"] == "multi-level-drawer-menu":
            band = f'<p class="verdict bad"><strong>{lo}–{hi}ms</strong> for a panel that moves only itself. The ten measured sites put panel-only navs at <strong>171–494ms</strong>; only navs that move the document ran this slow (552–758ms). This is page-moving time spent on a panel.</p>'
        elif hi > 800:
            band = f'<p class="verdict note">Up to <strong>{hi}ms</strong> — a staged sequence, not a single move. Judge each step, not the total.</p>'
    v = VC.get(m["name"], {})
    vcls = "ok" if v.get("ok") else "unver"
    how = f'{v.get("tweens", 0)} tweens, changed {v.get("region", "?")}'
    verified = (f'<p class="ver {vcls}"><strong>{html.escape(v.get("verdict","?"))}</strong> '
                f'&mdash; {html.escape(how)}</p>')
    hint = VI.get(m["name"])
    deps = m["plugins"] + (["three.js"] if m["three"] else [])
    eases = m["named"] + [f"CustomEase {c}" for c in m["custom"]]
    cards.append(f'''
<article class="card" id="{html.escape(m['name'])}">
  <header class="card__head">
    <h3>{html.escape(m['name'])}</h3>
    <div class="card__meta">
      {chips(deps) or '<span class="chip chip--none">gsap core only</span>'}
      {'<span class="chip chip--scroll">scroll inside &#8595;</span>' if m['scroll'] else ''}
      {'<span class="chip chip--act">' + html.escape(hint) + '</span>' if hint else ''}
    </div>
  </header>
  <p class="blurb">{html.escape(m['blurb'])}</p>
  <div class="numbers">
    <dl>
      <dt>declared durations</dt><dd>{", ".join(f"{v}ms" for v in d) if d else "&mdash; none in source"}</dd>
      <dt>eases</dt><dd>{", ".join(html.escape(e) for e in eases) if eases else "&mdash; gsap default (power1.out)"}</dd>
    </dl>
  </div>
  {band}
  {verified}
  <div class="stage">
    <iframe src="components/{html.escape(m['name'])}.html" title="{html.escape(m['name'])}" loading="lazy"></iframe>
  </div>
  <footer class="card__foot">
    <a href="components/{html.escape(m['name'])}.html" target="_blank">open alone</a>
    {'<a href="pack/' + html.escape(m['name']) + '/preview.mp4" target="_blank">pack preview</a>' if m['preview'] else ''}
    <a href="pack/{html.escape(m['name'])}/" target="_blank">source</a>
  </footer>
</article>''')

scroll_n = sum(1 for m in meta if m["scroll"])
all_eases = sorted({e for m in meta for e in m["named"]})
custom_n = len({c for m in meta for c in m["custom"]})

page = f'''<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Annnimate Bench</title>
<style>
  *, *::before, *::after {{ box-sizing: border-box; }}
  :root {{
    --ink: #17171a; --ink-2: #5d5d66; --ink-3: #8a8a93; --rule: rgba(0,0,0,.10);
    --card: #fff; --ground: #f6f6f4; --warn: #9a3412; --warn-bg: #fff7ed;
    --frame-scale: 0.46875; /* 600px column / 1280px authored page */
  }}
  body {{
    margin: 0; background: var(--ground); color: var(--ink);
    font: 400 14px/1.55 Inter, ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif;
    -webkit-font-smoothing: antialiased;
  }}
  .wrap {{ max-width: 1266px; margin: 0 auto; padding: 56px 24px 120px; }}
  h1 {{ font-size: 28px; line-height: 1.2; letter-spacing: -.5px; font-weight: 500; margin: 0 0 8px; }}
  .lede {{ color: var(--ink-2); max-width: 70ch; margin: 0 0 28px; }}
  .lede code {{ font-size: 12.5px; background: rgba(0,0,0,.05); padding: 1px 5px; border-radius: 4px; }}
  .panel {{
    background: var(--card); border-radius: 14px; padding: 20px 22px; margin: 0 0 18px;
    box-shadow: 0 0 0 1px var(--rule), 0 1px 2px rgba(0,0,0,.03);
  }}
  .panel h2 {{ font-size: 13px; font-weight: 500; text-transform: uppercase; letter-spacing: .08em; color: var(--ink-3); margin: 0 0 12px; }}
  .panel--warn {{ background: var(--warn-bg); box-shadow: 0 0 0 1px rgba(154,52,18,.18); }}
  .panel--warn h2 {{ color: var(--warn); }}
  .panel--warn p {{ margin: 0 0 8px; color: #7c2d12; }}
  .panel--warn p:last-child {{ margin-bottom: 0; }}
  table {{ border-collapse: collapse; width: 100%; font-size: 13px; }}
  th, td {{ text-align: left; padding: 7px 14px 7px 0; border-bottom: 1px solid var(--rule); vertical-align: top; }}
  th {{ font-weight: 500; color: var(--ink-3); }}
  tr:last-child td {{ border-bottom: 0; }}
  /* Fixed 600px columns, not fluid ones. The frame has to be scaled by a bare
     number -- scale(calc(100cqw / 1280)) computes to `none`, because a length over
     a number is a length and scale() will not take one. A fixed column makes the
     ratio a constant that actually applies: --frame-scale = 600/1280. */
  .grid {{
    display: grid; grid-template-columns: repeat(auto-fill, 600px);
    justify-content: center; gap: 18px; margin-top: 22px;
  }}
  .card {{
    background: var(--card); border-radius: 14px; overflow: hidden; display: flex; flex-direction: column;
    box-shadow: 0 0 0 1px var(--rule), 0 1px 2px rgba(0,0,0,.03);
  }}
  .card__head {{ padding: 16px 18px 0; }}
  .card__head h3 {{ font-size: 15px; font-weight: 500; margin: 0 0 8px; letter-spacing: -.1px; }}
  .card__meta {{ display: flex; flex-wrap: wrap; gap: 5px; }}
  .chip {{
    font-size: 10.5px; line-height: 1.6; padding: 1px 7px; border-radius: 20px;
    background: rgba(0,0,0,.05); color: var(--ink-2); white-space: nowrap;
  }}
  .chip--none {{ background: transparent; color: var(--ink-3); padding-left: 0; }}
  .chip--scroll {{ background: #eef2ff; color: #3730a3; }}
  .blurb {{ margin: 12px 18px 0; color: var(--ink-2); font-size: 13px; }}
  .numbers {{ margin: 12px 18px 0; }}
  .numbers dl {{ margin: 0; display: grid; grid-template-columns: max-content 1fr; gap: 2px 12px; font-size: 12px; }}
  .numbers dt {{ color: var(--ink-3); }}
  .numbers dd {{ margin: 0; font-variant-numeric: tabular-nums; }}
  .verdict {{ margin: 12px 18px 0; font-size: 12.5px; padding: 9px 11px; border-radius: 8px; }}
  .ver {{ margin: 10px 18px 0; font-size: 11.5px; color: var(--ink-3); }}
  .ver strong {{ font-weight: 500; }}
  .ver.ok strong {{ color: #15803d; }}
  .ver.unver strong {{ color: var(--warn); }}
  .chip--act {{ background: #ecfdf5; color: #065f46; }}
  .verdict.bad {{ background: var(--warn-bg); color: #7c2d12; }}
  .verdict.note {{ background: rgba(0,0,0,.04); color: var(--ink-2); }}
  /* Each component is authored for a ~1280px page. Shown at card width it clips
     (curtain-slider's headline cut to "The col"). So the frame renders at its real
     1280 and is scaled down by the card's own width -- same container-unit trick the
     nav library uses -- which keeps every proportion the author intended. */
  .stage {{
    margin: 14px 0 0; background: #fff;
    border-top: 1px solid var(--rule); border-bottom: 1px solid var(--rule);
    height: calc(720px * var(--frame-scale)); overflow: hidden; position: relative;
  }}
  .stage iframe {{
    position: absolute; top: 0; left: 0; width: 1280px; height: 720px; border: 0; display: block;
    transform: scale(var(--frame-scale)); transform-origin: 0 0;
  }}
  .card__foot {{ padding: 11px 18px; display: flex; gap: 14px; }}
  .card__foot a {{ font-size: 12px; color: var(--ink-3); text-decoration: none; }}
  .card__foot a:hover {{ color: var(--ink); text-decoration: underline; }}
</style>
</head>
<body>
<div class="wrap">
  <h1>Annnimate Bench</h1>
  <p class="lede">
    All <strong>21 components</strong> of the Annnimate starter pack, each running in its own frame.
    Every number below is <strong>the pack's own</strong>, read out of its source &mdash; none of it is
    measured off a live site, so it carries none of the authority of the dissections in
    <code>product-mock/references/</code>. Generated from <code>pack/</code>; rebuild with
    <code>gen-bench.py</code>.
  </p>

  <section class="panel panel--warn">
    <h2>Read this before you ship any of it</h2>
    <p>
      The pack uses <strong>one motion signature across all 21 components</strong>: {custom_n} house CustomEases plus
      {", ".join("<code>" + html.escape(e) + "</code>" for e in all_eases) if all_eases else "the gsap default"}.
      The ten navigations measured for the nav library used <strong>eight distinct curves between them</strong> &mdash; and none of them
      was <code>expo.out</code>. A single ease everywhere is the tell of a kit, and it is the first thing to
      re-time per project.
    </p>
    <p>
      The <strong>multi-level-drawer-menu</strong> is the clearest case: it moves a panel and nothing else, yet
      runs 400&ndash;600ms. Measured panel-only navs run <strong>171&ndash;494ms</strong>; only navs that move the whole
      document earned 552&ndash;758ms. Take the mechanism, not the clock.
    </p>
  </section>

  <section class="panel">
    <h2>Provenance</h2>
    <table>
      <tr><th>Source</th><td>annnimate-starter-pack.zip, vendored whole to <code>pack/</code> (13&nbsp;MB, 169 files)</td></tr>
      <tr><th>Licence</th><td>The pack's README states it is free to use in any project, no attribution, no expiry. Verify before commercial use.</td></tr>
      <tr><th>Runtime</th><td>GSAP 3.13.0 from cdnjs, plugins loaded per component. Every once-premium plugin (SplitText, ScrambleText, DrawSVG, MotionPath, Inertia) is free at this version.</td></tr>
      <tr><th>Why iframes</th><td>{scroll_n} of 21 drive ScrollTrigger. One page with {scroll_n} scroll contexts competing for the document would tell you nothing about any of them.</td></tr>
      <tr><th>Reduced motion</th><td>Every component bails out under <code>prefers-reduced-motion: reduce</code> &mdash; this bench looks inert in a reduced-motion browser, and that is the pack behaving correctly.</td></tr>
      <tr><th class="flag">Missing fonts</th><td><strong>20 of 21 stylesheets declare two fonts the pack never ships</strong> &mdash; <code>/fonts/Switzer-Variable.woff2</code> and <code>/fonts/geist-serif/GeistSerif-Regular.woff2</code>, at absolute paths. Neither is fetchable from Fontshare or npm. Every component silently falls back unless you source them and serve them at exactly those paths. This bench renders in the fallback stack.</td></tr>
      <tr><th>Verified</th><td><strong>Every verdict on this page is produced by <code>check-components.sh</code></strong>, not written by hand. It provokes each component the way a person would &mdash; scroll, a real click, a hover, a pointer drag &mdash; samples the tween count in flight, and pixel-diffs the frames. 20 of 21 PASS; <code>ascii-overlay</code> needs WebGL and is skipped headless. Re-run it with <code>components.manifest.json</code>; verdicts land in <code>verification.json</code>.</td></tr>
      <tr><th>Also ships</th><td>React (<code>.jsx</code>) and Vue (<code>.vue</code>) ports per component, in <code>pack/&lt;name&gt;/</code> &mdash; those are what a site build would actually import.</td></tr>
    </table>
  </section>

  <div class="grid">
{"".join(cards)}
  </div>
</div>
</body>
</html>
'''
open(os.path.join(OUT, "index.html"), "w", encoding="utf-8").write(page)
print(f"index.html written, {len(meta)} cards")
