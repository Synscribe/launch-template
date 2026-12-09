# mymind.com — choreography

Measured 3 Dec 2026 with `scripts/choreograph-site.sh`; numbers in
`mymind-com.choreo.json`. Build in `mymind-com.md` / `mymind-com.json`. Then
walked end to end in headless Chrome at 1440×900 — twelve screenshots and four
probes, including a deliberate attempt to catch the one thing the instrument
claimed to see.

**20.1 screens (18090px). 420 layers tagged, 7 move. Window-scrolled.**

```
PINNED ACTS: none
sticky: 0   will-change: 0   backdrop-filter: 0   CSS blur() anywhere: 0
```

**This is the longest page in the choreography set and the least choreographed
one.** Twenty screens, no pin, no scrub, no transform that changes with scroll.
It is the control case: a page that is entirely composition.

## The seven "movers" are six, and I could not reproduce any of them

The instrument reported:

```
img.is-content    630×288   moveY 100px   scroll-linked
img.is-content    630×281   moveY  85px   scroll-linked
img.is-content    742×294   moveY  68px   scroll-linked
img.is-content    630×261   moveY  42px   scroll-linked
img.is-content    630×233   moveY  40px   scroll-linked
div.is-content.has-lg  853×840  moveY 40px
span.font_6h01e62mq    474×82   resize 415×82 → 474×82
```

Walked again at every depth with settles of 180ms, 900ms and 1650ms, those exact
elements read:

```
IMG.is-content 630×233   transform matrix(1, 0, 0, 1, 0, 0)        opacity 1   transition-duration 0s
IMG.is-content 630×281   transform matrix(1, 0, 0, 1, 0, 0)        opacity 1   transition-duration 0s
IMG.is-content 630×288   transform matrix(1, 0, 0, 1, 0, 0)        opacity 1   transition-duration 0s
IMG.is-content 630×261   transform matrix(1, 0, 0, 1, 0, 0)        opacity 1   transition-duration 0s
IMG.is-content 742×294   transform matrix(1, 0, 0, 1, 0, 0)        opacity 1   transition-duration 0s
DIV.is-content.has-lg    transform matrix(1, 0, 0, 1, 0, -19.9998) opacity 1   transition-duration 0s
```

Identity, at every offset, and each element's viewport `top` tracks scroll
**1:1** — −400px of `top` per 400px scrolled, no lag and no lead. The one non-zero
value, `translateY(-20px)` on the 853×840 container, is static.

**I could not confirm the 40–100px of travel.** The elements carry a transform
slot, so something owns them, but its value never left identity in any of my
passes. Report the instrument's figure as unreproduced rather than as parallax.

Under that reading, **the only measured scroll behaviour on 20 screens is a
474×82 heading widening from 415px** — a text reflow, not choreography.

## So what does the scroll do for the feature visuals? It hands them over.

Nothing assembles, nothing scatters, nothing is held. Each feature visual is a
finished still, and scroll's whole job is to deliver the next one. The work that
would be motion on the other three sites is done *inside the stills* instead, and
that is where the reusable mechanisms are.

## Illegibility is painted, not computed

The "Declutter with Serendipity" and "Top of Mind" cards show a board of saved
items where everything except the subject is softened — exactly the deliberate-
illegibility pattern. But:

```
elements on the page with filter: blur(...)   →   0
```

Zero. The blur is **baked into the image asset**. mymind does not spend a
composited layer on it, which is also why the page has `will-change: 0` and still
scrolls twenty screens cleanly. If the softening never has to animate, it does
not need to be CSS.

The composition inside those stills: one card sharp in the middle, the surround
blurred past reading, and a two-button overlay (`Forget` / `Keep`) with a drawn
cursor on `Keep`. Only three things read — the subject, the two verbs, and the
card's own title underneath.

## Unfocused results are drawn in the ground's own colour

The search-result strip on the brand-orange section is the cleanest version of
this in the library:

```
section ground   rgb(255, 89, 36)     (#ff5924 — the accent from the build file)
other grounds    rgb(249, 250, 252) · rgb(246, 244, 242)
```

Five quote cards in a row. Two are **solid white with black text** — fully
readable. The other three are a **pale tint of the same orange**, with their text
in a low-contrast warm grey that is present but not inviting. No blur, no opacity
trick, no grey: the de-emphasised cards are literally made of the background.

That is the move — **de-emphasise by tinting toward the ground, not by fading
toward transparent.** A faded card reads as broken; a card in the ground's own hue
reads as further away.

## The search field has no surface at all

```
no fill · no border box · no radius · no shadow
one hairline rule, white, ~755px wide, under the query
query set in white italic serif, typed character by character (caught mid-type: "lam|")
a thin magnifier glyph at the right end of the rule
all of it directly on #ff5924
```

A search input drawn as a **single underline on a saturated ground**. It is the
opposite of the usual rounded-white-pill-on-colour, and it works because the
ground is strong enough to be the field's own container. The result pills
(`Quotes`, `George Lois`) sit above it as small white capsules — the only white in
the composition until the result cards arrive.

The query types itself. Sampled 1.3s apart it went from `lam` to a completed
query with results on screen, so there is a scripted demo here; **I did not
isolate whether it is triggered by scroll or runs on a timer** (a dwell test at a
fixed offset did not finish).

## Section hand-off: colour block, then a panel inset over it

```
y 6720   white → full-bleed #ff5924 begins
y 7600   the orange holds the whole frame; search field centred on it
y 8400   the orange still fills the frame, and the NEXT section arrives as a
         white panel with a large corner radius, inset from the left and right
         edges (~36px, read off the capture), riding up over the orange
```

Sections do not cut and do not cross-fade. The incoming section is a **rounded
white card laid on top of the outgoing colour field**, so for one screen you see
both and the orange reads as the margin.

## Chrome

A fixed nav capsule, present from the hero to the footer, with no
`backdrop-filter` anywhere on the page — it is a translucent white fill, so over
the orange it reads as a wash of the orange rather than as frost. Items `What /
Why / How` each carry a small coloured dot (orange, yellow, pink).

## Micro layer (from the build dissection)

```
all | 0.2s | linear                              ×67
all | 0.7s | cubic-bezier(0.19, 1, 0.22, 1)      ×41
all | 0.4s | ease                                ×18
looping animations                                 0
```

Every keyframe in the sheet is a **state change**, not an entrance:
`turn-on-visibility`, `pop` / `pop-out`, lightbox zoom. Nothing is `infinite`.

## Worth stealing

- **A twenty-screen page needs no pin and no scrub.** mymind is the proof. If the
  stills are composed, the scroll can just be a page turn.
- **Bake deliberate blur into the asset.** Zero CSS blur on a page this long is
  not an oversight; it is why it stays smooth with `will-change: 0`.
- **De-emphasise by tinting to the ground, one step lighter — not by fading.**
  Reserve white for the one or two things that should be read.
- **A field can be a hairline on a strong ground.** No fill, no box; the ground is
  the container.
- **Hand off sections by laying a rounded panel over the outgoing colour field**,
  so the old ground becomes the new one's margin.
- When an instrument reports travel you cannot reproduce at three different
  settles, record the discrepancy; do not promote it to a finding.
