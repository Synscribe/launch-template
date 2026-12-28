#!/usr/bin/env python3
"""Assemble every cloned footer into one page driven by ONE control panel.

  build-footer-library.py <clones-dir> <out.html>

Type a company name, pick six colours and two faces, and every footer on the
page rewears them at once. What you compare is then the MECHANISM — how many
columns, what sizes them, where the wordmark sits, what moves on hover —
instead of twenty other companies' palettes.

Each clone is a full document in its own iframe. An earlier version inlined them
as snippets and scoped every selector, which cost three CSS bugs (:root became
unreachable, `:is(a, b)` was split on its comma, ancestor rules never matched)
and bought nothing an iframe does not give for free. The iframes are same-origin,
so the panel reaches into each one and calls its applyBrand().
"""
import re
import sys
from pathlib import Path

TOKENS = [
    ("--ground", "#f2f1e9", "the footer's own surface"),
    ("--ground-2", "#faf9f2", "a secondary surface inside it"),
    ("--ink", "#2c2623", "primary text"),
    ("--ink-2", "#6e675c", "secondary text, dimmed links"),
    ("--line", "#dbd9c9", "borders and rules"),
    ("--accent", "#8d4a22", "the one colour it may shout with"),
]
FACES = [
    ("--sans", "'Switzer', system-ui, sans-serif", "the working face"),
    ("--display", "'Newsreader', Georgia, serif", "the display face"),
]

PAGE = """<!doctype html>
<html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Footer Library</title>
<style>
  :root {{ --page:#fff; --pink:#15161a; --pdim:#6b7280; --pline:#e5e7eb; }}
  @media (prefers-color-scheme: dark) {{ :root:not([data-theme="light"]) {{
    --page:#0e0f12; --pink:#e8e8ea; --pdim:#9aa0a8; --pline:#24262c; }} }}
  :root[data-theme="dark"] {{ --page:#0e0f12; --pink:#e8e8ea; --pdim:#9aa0a8; --pline:#24262c; }}
  * {{ box-sizing:border-box }}
  body {{ margin:0; background:var(--page); color:var(--pink);
          font:15px/1.55 ui-sans-serif,system-ui,sans-serif }}
  header {{ padding:36px 28px 18px }}
  h1 {{ margin:0 0 8px; font-size:25px; font-weight:600; letter-spacing:-.01em }}
  .lede {{ color:var(--pdim); max-width:68ch; margin:0 }}
  .panel {{ position:sticky; top:0; z-index:40; background:var(--page);
            border-top:1px solid var(--pline); border-bottom:1px solid var(--pline);
            padding:16px 28px; display:flex; flex-wrap:wrap; gap:12px 18px; align-items:center }}
  .tok {{ display:flex; align-items:center; gap:7px; font:12px ui-monospace,monospace }}
  .tok label {{ color:var(--pdim) }}
  .tok input[type=color] {{ width:28px; height:26px; padding:0; border:1px solid var(--pline);
                            border-radius:5px; background:none; cursor:pointer }}
  .tok input[type=text] {{ font:12px ui-monospace,monospace; padding:5px 8px;
                           border:1px solid var(--pline); border-radius:5px;
                           background:var(--page); color:var(--pink); width:118px }}
  .tok input.wide {{ width:200px }}
  .tok input.xwide {{ width:265px }}
  .item {{ border-bottom:1px solid var(--pline) }}
  .meta {{ display:flex; gap:12px; align-items:baseline; flex-wrap:wrap;
           padding:16px 28px 10px; font-size:13px }}
  .meta .n {{ font-family:ui-monospace,monospace; color:var(--pdim) }}
  .meta .name {{ font-weight:600; font-size:15px }}
  .meta a {{ color:var(--pdim) }}
  .meta .box {{ font-family:ui-monospace,monospace; color:var(--pdim) }}
  iframe {{ display:block; width:100%; border:0; background:transparent }}
</style></head><body>
<header>
  <h1>Footer Library</h1>
  <p class="lede">{n} footers cloned from live sites &mdash; their real markup, CSS, hover
  states and keyframes. The name, the colours and the faces below are the only things
  on these footers that are not theirs. Change them and every footer follows.</p>
</header>
<div class="panel" id="panel">
  <span class="tok"><label for="company">company</label>
    <input type="text" id="company" class="wide" value="an earlier project"></span>
  <span class="tok"><label for="tagline">tagline</label>
    <input type="text" id="tagline" class="xwide" value="Every shift covered, before you ask."></span>
{panel}
</div>
{items}
<script>
  const TOKENS = {tokenNames};
  const frames = [...document.querySelectorAll("iframe")];

  // Load each clone at a fresh address. The filename never changes, so a
  // browser keeps serving the copy it cached the first time — which is why a
  // rebuilt clone looked identical for a whole session while every check,
  // which added its own ?v=, read the new file. The page must bust its own
  // cache or the person is looking at history.
  const stamp = Date.now();
  frames.forEach((f) => {{
    const src = f.getAttribute("data-src");
    if (src) f.setAttribute("src", src + "?v=" + stamp);
  }});

  const readTokens = () => {{
    const t = {{}};
    TOKENS.forEach((name) => {{
      const el = document.querySelector('[data-token="' + name + '"][type="text"]')
              || document.querySelector('[data-token="' + name + '"]');
      if (el) t[name] = el.value;
    }});
    return t;
  }};

  const brand = () => {{
    const company = document.getElementById("company").value || "Company";
    // The domain follows the name. A footer still showing someone else's
    // address would be the loudest leak on the page.
    const domain = company.toLowerCase().replace(/[^a-z0-9]+/g, "-")
                          .replace(/^-|-$/g, "") + ".com";
    return {{ company: company, domain: domain,
             tagline: document.getElementById("tagline").value || "",
             tokens: readTokens() }};
  }};

  const apply = (frame) => {{
    try {{
      const w = frame.contentWindow;
      if (w && typeof w.applyBrand === "function") w.applyBrand(brand());
    }} catch (e) {{ /* still loading; its own load handler will brand it */ }}
  }};

  const fit = (frame) => {{
    try {{
      const d = frame.contentDocument;
      if (!d || !d.body) return;
      // Measure the document rather than bake a height in: a footer's height
      // moves with the name length and the viewport, and a stale number clips it.
      const h = Math.max(d.body.scrollHeight, d.documentElement.scrollHeight);
      if (h > 40) frame.style.height = h + "px";
    }} catch (e) {{ /* same-origin here, so this should not happen */ }}
  }};

  const refresh = () => frames.forEach((f) => {{ apply(f); setTimeout(() => fit(f), 60); }});

  frames.forEach((f) => {{
    f.addEventListener("load", () => {{ apply(f); fit(f); setTimeout(() => fit(f), 400); }});
    try {{
      if (f.contentDocument && f.contentDocument.readyState === "complete") {{ apply(f); fit(f); }}
    }} catch (e) {{ /* not ready yet */ }}
  }});

  document.getElementById("panel").addEventListener("input", (e) => {{
    const el = e.target;
    const name = el.dataset ? el.dataset.token : null;
    if (name) {{
      // Keep the swatch and the hex field in step, whichever one was touched.
      document.querySelectorAll('[data-token="' + name + '"]').forEach((twin) => {{
        if (twin !== el && twin.value !== el.value) twin.value = el.value;
      }});
    }}
    refresh();
  }});
  window.addEventListener("resize", () => frames.forEach(fit));
  refresh();
</script>
</body></html>
"""

ITEM = """<section class="item" id="{slug}">
  <div class="meta"><span class="n">{i:02d}</span><span class="name">{slug}</span>
    <a href="{src}" target="_blank" rel="noopener">live site &rarr;</a>
    <span class="box">{box}</span></div>
  <iframe data-src="clones/{slug}.html" title="{slug} footer" scrolling="no"
          style="height:{h}px"></iframe>
</section>"""


def main():
    if len(sys.argv) < 3:
        print(__doc__)
        return 1
    clones, out = Path(sys.argv[1]), Path(sys.argv[2])
    files = sorted(clones.glob("*.html"))
    if not files:
        print(f"  FAIL  no clones in {clones} — nothing to assemble")
        print("\nVERDICT: FAIL — a library of nothing is not a library")
        return 1

    panel, names = [], []
    for name, default, note in TOKENS:
        names.append(name)
        panel.append(f'  <span class="tok"><label>{name}</label>'
                     f'<input type="color" data-token="{name}" value="{default}" title="{note}">'
                     f'<input type="text" data-token="{name}" value="{default}"></span>')
    for name, default, note in FACES:
        names.append(name)
        panel.append(f'  <span class="tok"><label>{name}</label>'
                     f'<input type="text" class="wide" data-token="{name}" '
                     f'value="{default}" title="{note}"></span>')

    items, leaks = [], []
    for i, f in enumerate(files, 1):
        body = f.read_text()
        src = re.search(r"cloned from (\S+)", body)
        box = re.search(r"· (\d+x\d+)", body)
        h = int(box.group(1).split("x")[1]) if box else 600
        # A literal colour left in a clone is the reference's brand travelling.
        # The trailing brand script is skipped: its own code is not a leak.
        strip = re.sub(r"<!--.*?-->", "", body, flags=re.S)
        strip = re.sub(r'class="[^"]*"', "", strip)
        # Skip the clone's own :root block. Those six hexes are the DEFAULT
        # palette every clone ships so it renders when opened alone — they are
        # overwritten by applyBrand and are not the reference's brand. Counting
        # them made all 13 clones report as leaking.
        first_style_end = strip.find("</style>")
        if first_style_end > 0:
            strip = strip[first_style_end:]
        cut = strip.find("window.applyBrand")
        if cut > 0:
            strip = strip[:cut]
        hexes = set(re.findall(r"#[0-9a-fA-F]{3,8}\b", strip)) | set(re.findall(r"rgba?\([^)]*\)", strip))
        # A fully transparent colour carries no brand — getmitra.com's video
        # declares background-color: rgba(0, 0, 0, 0), which paints nothing.
        hexes = {x for x in hexes if x not in ("#", "#fff", "#000") and "var(" not in x
                 and not re.fullmatch(r"rgba\(\s*[\d.]+\s*,\s*[\d.]+\s*,\s*[\d.]+\s*,\s*0?\.?0+\s*\)", x)}
        if hexes:
            leaks.append((f.stem, len(hexes)))
        items.append(ITEM.format(i=i, slug=f.stem, h=h,
                                 src=src.group(1) if src else "#",
                                 box=box.group(1) if box else ""))

    out.parent.mkdir(parents=True, exist_ok=True)
    out.write_text(PAGE.format(n=len(files), panel="\n".join(panel),
                               items="\n".join(items),
                               tokenNames=str(names).replace("'", '"')))
    print(f"written  {out}  ({len(files)} footers)")
    if leaks:
        print("\n  clones still carrying literal colours (the reference's brand would travel):")
        for slug, n in sorted(leaks, key=lambda x: -x[1]):
            print(f"      {slug:<20} {n}")
        print(f"\nVERDICT: FAIL — {len(leaks)} of {len(files)} clones are not fully tokenised")
        return 1
    print(f"\nVERDICT: PASS — {len(files)} footers, every colour a variable")
    return 0


if __name__ == "__main__":
    sys.exit(main())
