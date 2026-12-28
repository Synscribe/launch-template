# owner.com — measured 2026-12-09

Headless 1440×900, computed styles. Raw: `owner-com.json`. Scanned as the
**industry credibility floor** for restaurant software (an earlier project build).

Restaurant marketing/ordering platform. The best-built page in the
restaurant-software scan and the one to clear.

| Thing | Measured |
|---|---|
| Ground | `rgb(255,255,255)` — flat white |
| Display | STKBureauSans **80px / w600 / −3.2px** = **−0.040em**, `rgb(44,44,44)` |
| Families | STKBureauSans **1583** text nodes; sans-serif 27; Helvetica 27 — **97% dominance** |
| Weights | 400 ×1373 · 600 ×224 · 500 ×39 · 700 ×1 — two weights carry everything |
| Sizes | 16px ×1179 · 14px ×218 · 32px ×95 · 20px ×60 · 80px ×12 |
| Ink | `rgb(44,44,44)` ×670 — never `#000`; white ×393; both at .85 alpha ×432 |
| Section rhythm | 80/0 · 80/80 · 64/164 · 128/164 ×4 · 128/246 · 80/24 — a 64px unit, mostly its double |
| Surfaces | r16 and r12, white fill, **two-layer shadow, zero spread**: `0 2px 8px` + `0 4px 16px` at .08/.06 |
| Motion | sticky 3 · will-change 45 · **scroll reveal 0 of 548 probed** |
| Loops | `grow-marquee 60s linear`, `translateX`/`translateXRev` **165.6s** linear |
| Transitions | 105× `background-color,color,opacity,border-color,transform,padding,flex,width 0.3s cubic-bezier(.38,.005,.215,1)`; 93× a 6-property hover at 0.35–0.45s on `cubic-bezier(.215,.61,.355,1)` |

**What it teaches.** The floor is: one face at 97%, two weights, a 16px body
with a 64px rhythm, ink off-black at `rgb(44,44,44)`, white ground, and **no
scroll choreography at all** — 548 below-fold elements and not one changed. The
craft is in hover states (198 transitions on two shared curves), not in reveals.
Shadows carry **no spread**, consistent with `library.md`'s "drop the spread on
white".
