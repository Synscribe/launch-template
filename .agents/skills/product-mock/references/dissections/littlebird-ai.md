# littlebird.ai — dissection

Measured 1 Dec 2026, headless Chromium at 1440×900, computed styles only.
Nothing here is an impression; every number came off the live page. The
capture script is `../../scripts/dissect-site.js` — re-run it to refresh.

Why this site: a warm-ground, illustrated-landscape, product-window hero in a
category next to ours, and the founder flagged that part of it "is just
animated at all times". It is, and the reason is worth copying.

---

## 1. The inventory

| | |
|---|---|
| Ground | `#fffdf5` — warm bone, not white |
| Display | **Meraki** (serif), 72px / 79.2px (lh 1.10) / w400 / `-2.88px` = **-0.040em** |
| Text | **Söhne** (grotesk), 290 elements at **17px**, then 16 / 15 / 14 |
| Weights | **400 ×947**, 500 ×54, 600 ×16 — effectively one weight |
| Ink | `#202020`, `#1b1c15`, `#646464` |
| `will-change` | **0** |
| `position: sticky` | **0** |

One serif for display, one grotesk for everything else, and the grotesk is
400 in 93% of its uses. The hierarchy is carried by **size and colour**, not
by weight — the same conclusion Titan reached by a different route.

**Body text is 17px.** Not 16. On a warm ground at this measure it reads
noticeably calmer, and it is the single most-used value on the page.

## 2. Section rhythm — the unit is 136

Measured `padding-top/bottom` down the page:

```
150/136   152/120   150/168   236/0   270/136
188/188   136/136   136/136   136/270   128/128
```

**136 and 270** dominate, and 270 ≈ 2 × 136. The unit-and-its-double rule
again, with 188 as the one-off for the two feature bands. Nothing is
arbitrary and nothing is on an 8px grid — the section scale is its own scale.

## 3. The shadow formula — tint each surface toward its own content

This is the find. Every floating pane carries a **two-layer shadow whose hue
is its own**, not a neutral grey:

| Pane | Shadow |
|---|---|
| Outer frame | `0 50px 100px -60px rgba(60,70,30,.45)` — olive |
| Notes pane | `0 48px 80px -44px rgba(20,52,18,.55)` + `0 16px 30px -22px rgba(20,52,18,.35)` — green |
| Routing pane | `0 60px 90px -50px rgba(84,24,62,.50)` + `0 18px 34px -24px rgba(84,24,62,.30)` — plum |
| Follow-up pane | `0 64px 100px -56px rgba(8,44,90,.50)` + `0 20px 40px -26px rgba(8,44,90,.30)` — navy |

The ratios are consistent enough to use as a formula:

```
long layer:     y ≈ 0.55 × blur      spread ≈ -0.58 × blur      alpha .45–.55
contact layer:  y ≈ 0.50 × blur      spread ≈ -0.65 × blur      alpha .30–.35
```

A grey shadow on a warm ground reads as dirt. A shadow tinted toward what the
card contains reads as light. That costs one variable per pane.

## 4. Surfaces

```
radius      24–26px on panes, 16px on nav and content cards
pane bg     rgba(244,237,217,.60)   translucent bone over the landscape
frame bg    rgba(255,252,240,.60) + backdrop-filter: blur(4px)
border      1px solid rgba(27,28,21,.12)
```

**The frost is 4px, not 18.** Barely a blur — just enough to separate the
panel from the illustration without turning it to soup. Our kuote frosted
card is at 18px and is heavier than anything measured here.

## 5. Motion

One shared easing curve across the whole page:

```css
cubic-bezier(0.16, 1, 0.3, 1)   /* expo-out */
```

Durations, by job:

| Job | Duration |
|---|---|
| Hover (opacity, filter) | 0.18s |
| Hover (transform, shadow) | 0.18s expo-out |
| Colour / background | 0.14–0.20s ease |
| Layout (gap, background-size, transform) | 0.35s expo-out |
| Disclosure (max-width) | 0.45s expo-out |

### The keyframes, and what each is for

```css
lbfp-wave     { 0%,100% { height: 4px }  50% { height: 15px } }   /* live audio */
lbfp-a2-wave  { 0% { scaleY(.28) } 100% { scaleY(var(--a2-wh,.5)) } }
lbfp-dots     { 0% { width: 0 }    100% { width: 1.1em } }        /* typing … */
lbfp-shimmer  { 0% { background-position: 100% 0 } 100% { -150% 0 } }
lbfp-a2-sweep { 0% { background-position: 200% 0 } 100% { -200% 0 } }
lbfp-a2-open  { 0% { opacity:0; translateY(-6px) } 100% { none } }
lbfp-a2-src-in{ 0% { opacity:0; translateY(4px) }  100% { none } }
hw-blink      { 0%,100% { opacity:.9 } 50% { opacity:.12 } }      /* caret */
hw-rise       { 0% { opacity:0; translateY(12px) } }
```

Three things to steal:

**a. The always-on thing is a live-state indicator, and only that.**
`lbfp-wave` runs `infinite` on **five** bars — but with durations of
**1.1s / 1.35s / 0.95s / 1.25s / 1.05s**. Deliberately coprime-ish, so the
bars never resynchronise and the loop never becomes visible. It is attached
to a "Live transcript" row: the motion is *claiming the product is recording
right now*. It is not decoration, and nothing else on the page loops.

**b. Everything decorative plays a fixed number of times.**
`lbfp-a2-wave` is set to `ease-in-out 3` — three iterations, then it stops.
The page comes to rest.

**c. The typing indicator animates `width`, not `opacity`.**
`lbfp-dots` grows from `0` to `1.1em`. The dots are *revealed by a box
getting wider*, which reads like typing; fading three dots in and out reads
like a loading spinner.

### Scroll behaviour — the biggest surprise

I probed 148 elements below the fold, scrolled to the bottom, and compared
computed styles.

**2 of 148 changed.** Both went from `opacity: 0.65` → `1`.

No translate. No scale. No stagger. littlebird has essentially **no
scroll-reveal animation**, and the two elements that do respond are
*dimmed-to-full*, never hidden — the content is legible at 0.65 before the
observer ever fires.

This is the opposite of what a "beautifully animated" site is assumed to do,
and it is why the page feels calm instead of busy. The motion budget is spent
on **one live indicator and on hover feedback**, not on making paragraphs
arrive.

---

## What to apply

1. One easing curve for the whole site: `cubic-bezier(.16,1,.3,1)`.
2. 0.18s for hover, 0.35s for layout, 0.45s for disclosure.
3. Loop exactly one thing, and only if it asserts a live state. Stagger its
   parts with non-matching durations so the cycle never shows.
4. Everything else gets a finite iteration count.
5. Tint each floating surface's shadow toward its own content hue.
6. Frost at ~4px, not 18.
7. Don't animate content in on scroll. If something must respond, take it
   from 0.65 to 1 so it was always readable.
8. Body copy at 17px on a warm ground.
