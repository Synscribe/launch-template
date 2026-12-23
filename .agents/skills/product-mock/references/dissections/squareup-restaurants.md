# squareup.com/us/en/restaurants — measured 2026-12-09

Headless 1440×900, computed styles. Raw: `squareup-restaurants.json`. Scanned as
the **category default / anti-reference** for the earlier project build (Toast returns
403 to a headless agent; Square is the other incumbent the bible names).

Use this row to know what to avoid, not what to copy.

| Thing | Measured |
|---|---|
| Ground | `rgb(255,255,255)` |
| Display | Square Sans Display VF 64px / w400 / **−0.5px** = **−0.0078em** — almost untracked |
| Families | Square Sans Text VF **1259** · **Cash Sans 695** · Times 76 · Exact Block 6 · Square Sans Display VF 4 — **64% dominance, the weakest in the scan** |
| Weights | 400 ×1862 · 500 ×170 · 700 ×8 — effectively one weight |
| Sizes | 16px ×1103 · **15px ×576** · 14px ×161 · 10px ×88 · 28px ×63 · 72px ×5 |
| Ink | `rgb(0,0,0)` ×1759; greys `rgb(112,112,112)` ×98 and `rgb(136,136,136)` ×35; accent `rgb(0,106,255)` ×11 |
| Section rhythm | 40/80 · 100/160 · 0/80 · 120/120 — a 40px unit, loosely held |
| Surfaces | r16 ×2 and r12 ×1, white, **single-layer** shadows (`0 4px 32px` at .16; `0 2px 10px -3px` opaque grey) |
| Motion | sticky 2 · will-change 8 · **scroll reveal 0 of 78** · **zero loops** |

**What it teaches (as the thing to differ from).** Two display faces at 64/36%,
one weight, two body sizes a pixel apart (16 and 15), a single-layer shadow and
no motion of any kind. It reads as a utility catalogue — which is Square's
choice at their scale, and exactly the "every POS site looks alike" default the
An earlier project direction has to leave. **A near-zero tracking display at 64px is the
category's tell.**
