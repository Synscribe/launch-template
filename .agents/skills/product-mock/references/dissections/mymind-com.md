# mymind.com — dissection

Measured 1 Dec 2026, headless Chromium at 1440×900, computed styles only.
Re-run with `scripts/dissect-site.sh https://mymind.com mymind-com`.

Run second, as a control on littlebird. It agrees on every structural
question, which is what turns those answers from observations into rules.

## Inventory

| | |
|---|---|
| Display | Avenir LT Book, **140px / 119px line-height (0.85) / w400 / -8.4px = -0.060em** |
| Body | **18px**, 587 elements |
| Weights | **400 ×1178**, 500 ×2, 600 ×2 |
| Ink | `#000` ×893, then `#4a5465`, `#748297` |
| Accent | `#ff5924` |
| `will-change` | **0** |
| `sticky` | **0** |
| Scroll reveal | **0 of 383** below-fold elements changed |

**Line-height 0.85 at 140px.** Lines overlap in their own leading. That is
the whole effect of the hero, and it only works because the weight is 400 and
the tracking is already -0.06em — a heavier weight at that leading would
collide.

Two faces are doing real work (Avenir for display, Open Sans for UI) and the
weight axis is unused: **1178 of 1182 text elements are weight 400.** Same
conclusion as littlebird and Titan, reached a third time.

## Shadow — tinted, and lit from below

```css
/* the main product surface */
box-shadow:
  rgba(255,167,129,.44)  0  57px 60px -54px,   /* warm, below */
  rgba(255,128,36,.27)   0 -27px 50px -40px;   /* warm, ABOVE */
```

The second layer has a **negative y-offset**: a glow rising off the top edge.
littlebird's two layers both fall downward; mymind's second one lifts. Both
tint toward the page's own accent (`#ff5924`) rather than to grey.

So the rule is "tint the shadow", and the construction is a choice:
- **littlebird** — long fall + short contact, both downward. Reads *placed*.
- **mymind** — long fall + upward glow. Reads *lit*.

## Motion

Dominant curve `cubic-bezier(0.19, 1, 0.22, 1)` — expo-out again, at **0.7s**
(41 uses), with `all 0.2s linear` for cheap hovers (67 uses).

Every keyframe in the sheet is a **state change**, not an entrance:
`turn-on-visibility`, `turn-off-visibility`, `pop` / `pop-out`,
`play-pop` / `play-pop-out`, lightbox zoom in/out, spinners.

`pop` is worth stealing — it overshoots and settles short of the peak:

```css
@keyframes pop     { 0% { scale: 1 }    60% { scale: 1.2  } 100% { scale: 1.15 } }
@keyframes pop-out { 0% { scale: 1.15 } 60% { scale: 0.95 } 100% { scale: 1    } }
```

The press has its own inverse, and neither lands where it started mid-curve.

Nothing loops. Nothing is `infinite`.
