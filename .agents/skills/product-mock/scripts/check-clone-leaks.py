#!/usr/bin/env python3
"""Prove a cloned footer carries nothing of the reference but its mechanism.

  check-clone-leaks.py <clones-dir> [brands.tsv]

A clone is meant to bring the layout, the type scale, the hover states and the
keyframes, and nothing else. Four things leak in practice, and every one of
them shipped silently at some point in this pipeline's life:

  1. A LIVE URL to the reference's server. pengon.dev's footer hotlinked nine
     of its own files — a ridge, a peak, a sun, a forest, a bird, a star, a
     moon and two skies — because they sat in `mask` and the `background`
     shorthand rather than `background-image`. The clone rendered beautifully
     and was serving someone else's pictures off someone else's box.
  2. The reference's NAME. Usually caught, except when it is painted rather
     than written: getmitra.com's wordmark is a box masked to letterforms, so
     the word appears nowhere in the markup and every text search passed.
  3. The LEGAL ENTITY in the copyright line, which is rarely the brand name
     the matcher was given — "DeusMachina, Inc." for a site called Mitra.
  4. A LITERAL COLOUR, which is the reference's palette travelling.

This gate exists because none of those were caught by a check. They were
caught by a person looking at a picture and saying nothing had changed. A
counter that reports PASS about something it never measured is this house's
oldest bug, so each subject below prints what it FOUND, never a bare "clean".
"""
import re
import sys
from pathlib import Path

# The clone's own furniture, which is not the reference's anything.
OWN_HOSTS = re.compile(r"^(?:https?:)?//(?:www\.)?(?:w3\.org|example\.com)", re.I)
URL = re.compile(r"""url\(\s*['"]?((?:https?:)?//[^)'"]+)""", re.I)
HREF = re.compile(r"""(?:href|src|srcset)\s*=\s*['"]((?:https?:)?//[^'"]+)""", re.I)
COLOUR = re.compile(r"#[0-9a-fA-F]{3,8}\b|rgba?\([^)]*\)", re.I)
COPYRIGHT = re.compile(r"(?:©|&copy;|\(c\))[^<]{0,70}", re.I)


def body_of(text):
    """Everything but the header comment, the :root defaults and the brand script.

    Those three carry hexes and placeholder names by design; counting them made
    all 13 clones report as leaking on an earlier run, which is a false alarm
    that trains a person to ignore the gate.
    """
    cut = text.find("window.applyBrand")
    if cut > 0:
        text = text[:cut]
    text = re.sub(r"<!--.*?-->", "", text, flags=re.S)
    first_style = text.find("</style>")
    if first_style > 0:
        text = text[first_style:]
    return text


def check(path, brand):
    text = path.read_text()
    body = body_of(text)
    found = {}

    hosts = {u for u in URL.findall(body) + HREF.findall(body) if not OWN_HOSTS.match(u)}
    if hosts:
        found["live links to the reference's server"] = sorted(hosts)[:6]

    if brand:
        # Word-boundary, case-insensitive, over the RENDERED text only. A CSS
        # class called .cooldock-site is the mechanism, not the identity: it
        # never reaches a reader, and counting it reported six leaks on a clone
        # whose visible text was clean. Markup and stylesheets both go first.
        visible = re.sub(r"<style[^>]*>.*?</style>", " ", body, flags=re.S | re.I)
        visible = re.sub(r"<[^>]+>", " ", visible)
        hits = re.findall(rf"\b{re.escape(brand)}\b", visible, re.I)
        if hits:
            found["the reference's name"] = [f"{len(hits)}x {brand}"]

    cr = COPYRIGHT.search(re.sub(r"<[^>]+>", " ", body))
    if cr and "{{COMPANY}}" not in cr.group(0):
        rest = re.sub(r"(?:©|&copy;|\(c\))|\d{4}|all rights reserved|[.,|-]", "",
                      cr.group(0), flags=re.I).strip()
        if len(rest) > 2:
            found["a company name in the copyright"] = [cr.group(0).strip()[:50]]

    # Letterforms, not my slot frame: the frame is one <rect>, artwork has paths.
    art = [u for u in re.findall(r"data:image/svg\+xml[^)'\"]*", body) if "<path" in u]
    if art:
        found["the reference's vector artwork"] = [f"{len(art)} embedded path set(s)"]

    # Tailwind writes arbitrary values into the class NAME —
    # `[border-top:0.5px_solid_rgba(0,0,0,0.2)]` — so a class attribute is full
    # of colours that are selectors, not declarations. 39-bc.com failed on one.
    declarations = re.sub(r'class\s*=\s*"[^"]*"', "", body)
    cols = {c for c in COLOUR.findall(declarations)
            if c.lower() not in ("#fff", "#000", "#ffffff", "#000000") and "var(" not in c}
    if cols:
        found["literal colours"] = sorted(cols)[:6]

    return found


def main():
    if len(sys.argv) < 2:
        print(__doc__)
        return 1
    clones = Path(sys.argv[1])
    brands = {}
    if len(sys.argv) > 2 and Path(sys.argv[2]).exists():
        for line in Path(sys.argv[2]).read_text().splitlines():
            parts = line.replace("|", "\t").split("\t")
            if len(parts) >= 3:
                brands[parts[1].strip()] = parts[2].strip()

    files = sorted(clones.glob("*.html"))
    if not files:
        print(f"  FAIL  no clones in {clones}")
        print("\nVERDICT: FAIL — nothing to check is not a pass")
        return 1

    bad = 0
    for f in files:
        brand = brands.get(f.stem, "")
        found = check(f, brand)
        note = "" if brand else "  (no brand given, name check skipped)"
        if not found:
            print(f"  ok    {f.stem:<18} no live links, no name, no literal colours{note}")
            continue
        bad += 1
        print(f"  FAIL  {f.stem:<18} carries {len(found)} kind(s) of the reference{note}")
        for kind, items in found.items():
            print(f"          {kind}: {', '.join(str(i) for i in items)}")

    print()
    if bad:
        print(f"VERDICT: FAIL — {bad} of {len(files)} clone(s) carry something of the reference")
        return 1
    print(f"VERDICT: PASS — {len(files)} clone(s) carry the mechanism and nothing else")
    return 0


if __name__ == "__main__":
    sys.exit(main())
