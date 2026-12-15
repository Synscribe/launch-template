"""Generate the Annnimate bench: one standalone page per component, plus an index.

Each component ships a fragment (.html), namespaced CSS, and a self-initialising
.js that expects GSAP on the page already. 11 of the 21 drive ScrollTrigger, so
each gets its OWN IFRAME -- one page with 21 scroll contexts fighting over the
document would tell you nothing about any of them.
"""
import json, os, re, sys, html

PACK = sys.argv[1]
OUT = sys.argv[2]

GSAP = "https://cdnjs.cloudflare.com/ajax/libs/gsap/3.13.0"
PLUGIN_FILE = {
    "ScrollTrigger": "ScrollTrigger.min.js", "SplitText": "SplitText.min.js",
    "ScrambleTextPlugin": "ScrambleTextPlugin.min.js", "CustomEase": "CustomEase.min.js",
    "MotionPathPlugin": "MotionPathPlugin.min.js", "DrawSVGPlugin": "DrawSVGPlugin.min.js",
    "Draggable": "Draggable.min.js", "InertiaPlugin": "InertiaPlugin.min.js",
}
THREE = "https://cdnjs.cloudflare.com/ajax/libs/three.js/0.160.0/three.min.js"

# one-line description per component, lifted from the pack's own README
def readme_blurbs(path):
    txt = open(path, encoding="utf-8").read()
    out = {}
    for m in re.finditer(r"^- \*\*([a-z0-9-]+)\*\*: (.+?)$", txt, re.M):
        out[m.group(1)] = m.group(2).strip()
    return out

def deps_for(js):
    """Which libraries this component actually references."""
    found = [p for p in PLUGIN_FILE if re.search(r"\b" + p + r"\b", js)]
    return found, bool(re.search(r"\bTHREE\b", js))

def durations(js):
    vals = sorted({round(float(v) * 1000) for v in re.findall(r"duration:\s*([0-9.]+)", js)})
    return vals

def eases(js):
    named = set(re.findall(r"ease:\s*['\"]([^'\"]+)['\"]", js))
    custom = set(re.findall(r"CustomEase\.create\(\s*['\"][^'\"]+['\"]\s*,\s*['\"]([^'\"]+)['\"]", js))
    return sorted(named), sorted(custom)

PAGE = """<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{name}</title>
<style>
  /* bench chrome only -- nothing here overrides the component's own CSS */
  *, *::before, *::after {{ box-sizing: border-box; }}
  html {{ scrollbar-width: thin; }}
  body {{
    margin: 0; background: #fff; color: #17171a;
    font-family: Inter, ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif;
    {body_extra}
  }}
  .anm-room {{ {room} }}
</style>
<style>
{css}
</style>
</head>
<body>
<div class="anm-room">
{frag}
</div>
{scripts}
<script>
{js}
</script>
</body>
</html>
"""

def main():
    comps = sorted(d for d in os.listdir(PACK) if os.path.isdir(os.path.join(PACK, d)))
    blurbs = readme_blurbs(os.path.join(PACK, "README.md"))
    os.makedirs(os.path.join(OUT, "components"), exist_ok=True)
    meta = []
    for n in comps:
        d = os.path.join(PACK, n)
        frag = open(os.path.join(d, f"{n}.html"), encoding="utf-8").read()
        css = open(os.path.join(d, f"{n}.css"), encoding="utf-8").read()
        js = open(os.path.join(d, f"{n}.js"), encoding="utf-8").read()
        plugins, needs_three = deps_for(js)
        scroll = "ScrollTrigger" in plugins
        scripts = [f'<script src="{GSAP}/gsap.min.js"></script>']
        if needs_three:
            scripts.insert(0, f'<script src="{THREE}"></script>')
        for p in plugins:
            scripts.append(f'<script src="{GSAP}/{PLUGIN_FILE[p]}"></script>')
        page = PAGE.format(
            name=html.escape(n), css=css, frag=frag, js=js,
            scripts="\n".join(scripts),
            # a scroll-driven component needs somewhere to scroll
            body_extra="min-height: 100%;" if not scroll else "",
            room="min-height: 100vh; display: flex; flex-direction: column; justify-content: center;" if not scroll else "min-height: 100vh; padding-bottom: 110vh;",
        )
        open(os.path.join(OUT, "components", f"{n}.html"), "w", encoding="utf-8").write(page)
        named, custom = eases(js)
        meta.append({
            "name": n, "blurb": blurbs.get(n, ""), "plugins": plugins, "three": needs_three,
            "scroll": scroll, "durations": durations(js), "named": named, "custom": custom,
            "preview": os.path.exists(os.path.join(d, "preview.mp4")),
        })
    json.dump(meta, open(os.path.join(OUT, "components.json"), "w"), indent=1)
    print(f"wrote {len(meta)} component pages")
    for m in meta:
        print(f"  {m['name']:<26} scroll={str(m['scroll']):<5} plugins={','.join(m['plugins']) or '-'}"
              + (" +three" if m["three"] else ""))

main()
