#!/usr/bin/env python3
"""
Judge a candidate ground image BEFORE you put text on it.

A generated image that looks beautiful on its own is often unusable as a ground:
too much contrast, a bright subject where the headline goes, or high-frequency
detail that shreds small type. This measures the three things that decide it and
tells you the scrim you would need.

    python3 check-ground.py <image> --ink "<text colour>" --paper "<scrim colour>"
                            [--zone top|centre|lower|full]

Both colours are REQUIRED and come from this client's style guide. They used to
default to one client's values, which meant running this bare on a second client
measured the first client's legibility and printed a pass.

Run it on every image that comes back from a generator. Keep the ones that pass
with the lightest scrim — a ground you have to bury under 60% paper was the
wrong image, not a scrim problem.
"""

import argparse
import sys

try:
    from PIL import Image, ImageFilter
except ImportError:
    sys.exit("needs pillow:  pip install pillow")


def srgb_to_lin(c):
    c = c / 255.0
    return c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4


def relative_luminance(rgb):
    r, g, b = (srgb_to_lin(v) for v in rgb)
    return 0.2126 * r + 0.7152 * g + 0.0722 * b


def contrast(l1, l2):
    hi, lo = max(l1, l2), min(l1, l2)
    return (hi + 0.05) / (lo + 0.05)


def hex_to_rgb(h):
    h = h.lstrip("#")
    return tuple(int(h[i : i + 2], 16) for i in (0, 2, 4))


ZONES = {  # fraction of height the text band occupies
    "top": (0.00, 0.40),
    "centre": (0.30, 0.70),
    "lower": (0.60, 1.00),
    "full": (0.00, 1.00),
}


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("image")
    ap.add_argument("--zone", default="centre", choices=list(ZONES))
    ap.add_argument("--ink", required=True, help="the text colour that will sit on it, from THIS client's style guide")
    ap.add_argument("--paper", required=True, help="the scrim colour, from THIS client's style guide")
    args = ap.parse_args()

    im = Image.open(args.image).convert("RGB")
    w, h = im.size
    y0, y1 = (int(h * f) for f in ZONES[args.zone])
    band = im.crop((0, y0, w, max(y1, y0 + 1)))

    px = list(band.getdata())
    lums = [relative_luminance(p) for p in px]
    lums.sort()
    n = len(lums)
    p05, p50, p95 = lums[int(n * 0.05)], lums[n // 2], lums[int(n * 0.95)]

    # high-frequency detail: how much the image changes under a small blur.
    # Fine detail is what makes 10px type illegible even at good contrast.
    small = band.resize((min(400, w), max(1, int(band.size[1] * 400 / max(w, 1)))))
    busy = sum(
        abs(a - b)
        for a, b in zip(
            small.convert("L").getdata(),
            small.convert("L").filter(ImageFilter.GaussianBlur(2)).getdata(),
        )
    ) / max(1, small.size[0] * small.size[1])

    ink_l = relative_luminance(hex_to_rgb(args.ink))
    paper = hex_to_rgb(args.paper)
    paper_l = relative_luminance(paper)

    # the scrim composites paper over the photo; find the lightest alpha that
    # carries the WORST pixel in the band to AA (4.5:1)
    need = None
    for a in range(0, 101):
        alpha = a / 100
        # worst case is the darkest region for dark ink -> use p05..p95 both ways
        worst = min(
            contrast(ink_l, srgb_mix(l, paper_l, alpha)) for l in (p05, p50, p95)
        )
        if worst >= 4.5:
            need = alpha
            break

    print(f"image        {args.image}")
    print(f"size         {w}x{h}   zone: {args.zone} (rows {y0}-{y1})")
    print(f"luminance    p05 {p05:.3f}   median {p50:.3f}   p95 {p95:.3f}")
    print(f"range        {p95 - p05:.3f}   (over ~0.55 needs a gradient scrim)")
    print(f"detail       {busy:.1f}       (over ~12 will shred 10px type)")
    print()

    bare = min(contrast(ink_l, l) for l in (p05, p50, p95))
    print(f"ink {args.ink} on the bare photo: {bare:.2f}:1")
    if need is None:
        print("VERDICT  UNUSABLE — no scrim reaches AA. Pick another image.")
        return

    print(f"scrim needed: {args.paper} at {need * 100:.0f}% to reach 4.5:1")

    # The scrim is the operative number — it decides how much photograph survives.
    # Range and detail are separate warnings, not gates: a landscape with sky and
    # dark foreground legitimately spans a wide range and still takes text well.
    if need <= 0.35:
        verdict = "GOOD — takes text with a light scrim, the photograph stays visible."
    elif need <= 0.55:
        verdict = "WORKABLE — the scrim starts to flatten it; check it still reads as a place."
    else:
        verdict = "POOR — you would bury it. That is the wrong image, not a scrim problem."
    print("VERDICT  " + verdict)

    notes = []
    if busy >= 12:
        notes.append(f"detail {busy:.1f} is high — small type will shred; blur it or move the text")
    if (p95 - p05) >= 0.55:
        notes.append(
            f"range {p95 - p05:.2f} is wide — one scrim will not serve the whole frame; "
            "use a gradient scrim or crop to a calmer band"
        )
    for note in notes:
        print("  warning: " + note)


def srgb_mix(photo_l, paper_l, alpha):
    """Linear-light composite of paper over photo at alpha."""
    return photo_l * (1 - alpha) + paper_l * alpha


if __name__ == "__main__":
    main()
