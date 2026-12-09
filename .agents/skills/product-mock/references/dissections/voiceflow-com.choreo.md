# voiceflow.com — choreography

Measured 3 Dec 2026 with `scripts/choreograph-site.sh` plus a hold-still control
test and a targeted mask probe; numbers in `voiceflow-com.choreo.json`. Build in
`voiceflow-com.json`.

**5.9 screens (5268px scrollable, 6168px document). 169 layers tagged, 20 reported
as moving — and on the control test, essentially none of them move because of the
scroll.**

## The honest headline: the scroll does nothing here

The instrument reported 20 movers, 11 of them "scroll-linked (scrubs both ways)"
at a confidence of 1.00. That reading is wrong, and the control test says so.

Parked at **y=3266 with the scroll frozen**, sampled 16 times over 8 seconds:

```
41 of 420 layers changed WITHOUT the scroll moving

div.v13-feature            top moves 1342px · layout w 0→736
div.v13-feature-copy       top moves 1342px · layout w 0→736
div.pp.has-ground          top moves 1250px · layout w 0→736
div.pp-doc.is-numbered     top moves 1202px · layout w 0→512
span.pp-doc-head           top moves 1182px · layout w 0→464
div.pp-doc-step            top moves 1150px · layout w 0→464   (x2)
i.astro-kbqgnbug  (x9)     opacity 0.30→1.00 · top moves 99–218px · 16 transforms
```

Every element the walk called "scroll-linked" is in that list. The `0×0 → 736×572`
"resize" the instrument reported is a **payload swapping on a timer** — the panel
is `display:none` until its turn — and the walk happened to sample it in the same
state on the way down and on the way up. The nine `<i>` glow layers are a
continuous loop.

So: one pinned header, and a page of product visuals that run on their own clock
inside frames the scroll never touches.

```
header.site-nav   sticky top:0   pinned 5005px (5.6 screens)
```

That sticky header is the only element on the page whose state is a function of
scroll position.

## The fade at the top of the grey panel — it is a mask, on the child

This was the open question: a product UI fragment sits in a soft grey panel and
fades out at the top edge, and a static read returned `mask: 0`. The static read
was looking at the panel. **The mask is on the fragment inside it.**

```
panel     div (parent)            594×448 @120   bg color(srgb 0.9641 0.9647 0.9655) ≈ #F6F6F6
                                                 radius 16px   overflow hidden
fragment  div.v13-tile-art        594×333 @120   overflow hidden

mask-image: linear-gradient(
  rgba(0,0,0,0)     0px,
  rgba(0,0,0,0.04)  9.6px,
  rgba(0,0,0,0.2)   19.2px,
  rgba(0,0,0,0.5)   28.8px,
  rgba(0,0,0,0.82)  38.4px,
  rgb(0,0,0)        48px,
  rgb(0,0,0)        calc(100% - 32px),
  rgba(0,0,0,0.5)   calc(100% - 16px),
  rgba(0,0,0,0)     100%
);
mask-size: auto   mask-repeat: repeat
```

No overlay div, no gradient background, no `::before`. The whole effect is nine
colour stops on one `mask-image`.

Two things in those numbers are worth copying. First, the top ramp is **48px in
five equal 9.6px steps** — `0.6rem` increments — with alphas **0 / .04 / .2 / .5 /
.82 / 1**. That is a hand-drawn ease-in: the first 9.6px barely lifts off zero,
the middle two steps carry most of the change. A two-stop `transparent → black`
over the same 48px reads as a grey wash with a visible diagonal; this reads as the
content dissolving into the panel. Second, the ramps are **asymmetric** — 48px and
six stops at the top, 32px and three stops at the bottom. The top edge is where
the eye enters the panel, so it gets the expensive curve; the bottom edge gets the
cheap one.

### The same primitive, four ways

```
vertical, asymmetric   div.v13-tile-art        594×333   0 → 48px ramp, 32px tail
vertical, symmetric    div.pp-findings         498×333   0 / 32% / 68% / 100%
horizontal             div.v13-int-rows        709×156   0 / 12% / 88% / 100%
horizontal             div.pp-call-glow        384×530   0 / 15% / 85% / 100%
horizontal             div.v13-voice-glow      312×192   0 / 14% / 86% / 100%
radial                 canvas.v13-globe        640×640   closest-side, black 55% → transparent
```

One `mask-image` vocabulary covers the panel fade, the marquee edges and the
globe vignette. Nothing is cropped by a hard `overflow` edge where a mask would do.

## Deliberate illegibility: `has-ghosts`

`div.pp-findings.has-ghosts` (498×333) is the Autopilot/Triage visual: a stack of
insight cards where **only the middle one reads**. The symmetric mask —
`transparent 0 / black 32% / black 68% / transparent 100%` — puts a **107px ramp**
at each end of a 333px box, so the card above and the card below sit at a
fraction of their opacity.

The effect, watched: the focused card shows "Frustration · 4.7× this week /
Frustration rising in returns / 42 conversations this week, up from 9" with live
**Dismiss** and **Approve** buttons. The ghost above reads "96 handoffs · no
after-hours pain to a person" with greyed-out buttons; the ghost below reads
"Language · −12% resolution / Spanish resolves below English" and is partly
double-exposed because its own crossfade is mid-flight. The class name says the
quiet part: these rows exist to be ghosts.

Same idea in the hero, and it is the nicest small detail on the page: the greeting
animates in as **"Oh, good ~~timing~~"** with the last word still carrying
`pp-word-in`'s `filter: blur(4px)`. You read the sentence before the sentence has
finished arriving.

## The motion vocabulary (all of it time-driven)

```
transitions   opacity                      0.15s  cubic-bezier(0, 0, 0.2, 1)   ×36
              opacity, filter, translate   0.48s  cubic-bezier(0, 0, 0.2, 1)   ×14

entry         v13-rise        0.32s ease-out x1    from translate 0 var(--v3-enter-rise) + blur(4px)
              pp-word-in                           from opacity 0 + blur(4px)
              hero-pop                             translateY(10px) scale(0.985) → none

loops         v13-int-drift   60s linear infinite  translate(0) → translate(-50%)
              pp-nub          1.2s ease-in-out infinite   ×27
              pp-dot          1.2s ease-in-out infinite   ×24
              pp-speak / v13-speaking-pulse  2.5s ease-in-out infinite

marquee       div.v13-int-row     2888×64   moveX 278px   }  two rows, counter-directional,
              div.v13-int-row.is-reverse 2584×64 moveX 249px }  in a 709px masked window
```

Entry travel is never more than ~10px and the blur is always 4px. Nothing scales
except the hero pop at 0.985.

## Frost

```
blur(12px) | bg rgba(0,0,0,.32)      | no border | radius 9999px | no shadow   ×2
blur(24px) | bg rgba(26,30,35,.60)   | no border | radius 12px   | no shadow   ×2
blur(12px) | bg rgba(253,253,253,.90)| no border | radius 0px    | no shadow   ×1
```

## Worth stealing

- **Fade the fragment, not the frame.** Put `mask-image` on the UI screenshot
  inside the panel; the panel keeps its own clean 16px radius and flat #F6F6F6.
- **Six stops, 0.6rem apart, with a non-linear alpha ladder** (0/.04/.2/.5/.82/1).
  A two-stop mask over the same distance reads as a grey veil.
- **Asymmetric ramps.** Spend stops on the edge the eye enters; 32px and three
  stops is enough everywhere else.
- **`has-ghosts`** as a named state: one symmetric mask turns a card stack into
  "one card in focus" without touching any child's opacity.
- A page can read as alive with **zero** scroll choreography, provided each visual
  owns a loop and the frames hold still.
- And: always run a hold-still control before calling anything scroll-linked. On
  this page a down-and-up walk produced eleven false positives at confidence 1.00.
