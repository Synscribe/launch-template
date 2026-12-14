# elevenlabs.io/creative — choreography

Measured 3 Dec 2026 at 1440×900 with `scripts/choreograph-site.sh` plus a
hand-driven headless pass; numbers in `elevenlabs-creative.choreo.json`.
No build dissection exists for this page yet.

**11.1 screens (9960px), window scroller. 419 layers tagged, 2 move.
Zero pinned sections. Zero scroll-driven animations.**

## The headline finding: scroll does nothing here

This is the honest answer to "what does the scroll do for the feature visuals?"
— **nothing**. Not "it fades in". Nothing.

```
pinned sections                    0
elements using animation-timeline  0
movers found by the 40-step walk   2  (of 419 tagged)
   div.tw-fixed.tw-top-0    1440×64    moveY 64px   the promo bar retracting
   img …tw-blur-[120px]     526×526    rotate 77°   NOT scroll-linked (below)
```

The filed JSON reports that rotation as `77°`; an earlier run of the same script
reported `91°` for the same element. Two runs disagreeing by 14° on a single
"scroll-linked" value is itself the tell.

I confirmed it a second way, by hand: a scan of every element ≥40×40px for a
non-identity transform found **exactly one** rotated layer on the whole page, and
no element anywhere with `scale ≠ 1`. Every feature visual on this page is a flat
`<img>` from `eleven-public-cdn.elevenlabs.io`, sitting at `opacity: 1`,
untransformed, at every scroll position.

The motion budget went somewhere else — see "Where the motion actually is".

## The rotating 526px image is a 48-second spin, not a scrubbed ring

The instrument tagged `img.tw-size-full.tw-object-contain` (526×526) as
`rotate 77°, scroll-linked (scrubs both ways)`. That is a **false positive**, and
it is worth recording because it is a trap any walk-the-page probe can fall into.

```
class   tw-size-full tw-object-contain tw-blur-[120px]
        tw-animate-[spin_48s_linear_infinite] motion-reduce:tw-animate-none
anim    48s linear infinite  (tw-spin)   = 7.5°/s
filter  blur(120px)
src     /assets/images/banner/promo-glow.webp
docY    -240   (inside the "$1 first month" promo bar, above the nav)
```

Held dead still at `scrollY: 0`, sampled every 500ms, it rotates anyway:
`41.1° → 43.1 → 82.2 → 93.8 → 101 → 110.3 → 115.3 → 121.7 → 126.2 → 131.1`.
It kept turning while scroll never changed. A 40-step down-then-up walk takes
roughly the same wall time at each stop, so the angles *happened* to match on the
way back and the linked-score came out at 1.00.

**It is not the process ring.** It is a 526px photographic blob under
`blur(120px)` — a soft glow behind the promo banner. The earlier static
observation of "a large white RING over a warm peach photographic ground with
'Ads Platform' / 'Review' / 'Localization' labelled on the ring, and a stack of
squares inside it" **does not exist on this page.** Neither does the "three
localized ad creatives overlapping on a diagonal with a faint grid behind".
I walked the whole 9960px and read screenshots at 13 depths: there is no ring,
no diagonal cascade, no labelled orbit. If those exist they are on another
ElevenLabs page or an earlier version of this one. No ring radius, no label
placement, no per-item cascade offset is reported here because none was found.

## Where the motion actually is: timed tab sets, not scroll

Three feature sections hold a stack of pre-rendered panels and swap which one is
visible. The swap is driven by a **timer** (and by clicking a pill), never by
scroll position.

### The Flows set auto-advances every 5s, linear

"Turn creative pipelines into scalable systems" (docY 4892) carries three tabs —
*Generate product imagery · Personalize onboarding videos · Create storyboards* —
each with a progress underline. Sampled every 500ms with the page held still:

```
track         336px wide, three of them at left 164 / 552 / 940
              -> 388px pitch, 52px gap
fill          a 336px black bar translating across its own track
rate          67.5 / 67.6 / 67.7 px/s measured on tabs 1, 2, 3
dwell         336 / 67.6 = 4.97s per tab   -> ~15s for the full 3-tab loop
easing        linear (constant px/s across the whole 4s sample)
handoff       the fill reaches flush, then the next track's fill starts from
              -336 instantly. No cross-fade of the bars.
```

The three 864×471 panels all sit at `left: 288`, `opacity: 1`, identical
geometry, with the swap handled above them. Their shared wrapper is
`tw-absolute tw-inset-0 tw-pt-6 md:tw-pt-10 tw-pl-4 tw-pr-0` — **zero right
padding**, so the panel is deliberately cropped off the right edge of the card.

### The Create / Edit / Localize set is a true opacity crossfade

"Create, edit, and localize with ElevenCreative" (docY 1339), pill-driven:

```
active    div.tw-absolute.tw-inset-0                              opacity 1
hidden    div.tw-pointer-events-none.tw-absolute.tw-inset-0
          .tw-opacity-0                                           opacity 0
window    div.tw-relative.tw-aspect-[3/2] md:tw-aspect-[15/7]
          .tw-overflow-hidden.md:tw-rounded-t-2xl
image     824×385
```

The crop is the point: a 15:7 window with **only the top corners rounded**, so the
product screenshot bleeds off the bottom of the card rather than ending.

### The voice carousel

"Find the right voice for your brand" (docY 4172), 7 round tiles measured:

```
tile       140×140, aspect-square, rounded-full, overflow-hidden
centres    x = 214, 505, 796, 1087, 1378, 1669, 1960
pitch      291px   (151px gap)
```

The last two centres are past the 1440 viewport — the track runs off-screen with
a chevron, i.e. a horizontal carousel, not a grid.

## Deliberately illegible

The seven voice tiles are **grainy radial-gradient orbs with a play glyph** —
orange/red, blue/red, teal/navy, violet/orange. They carry no information at all.
Everything readable is below them: *Characters · Entertainment · Advertisement ·
Narration* plus one line of copy. The visual is pure colour; the label is the
whole payload. That is the cleanest "visual that refuses to say anything" on the
page, and it works because a voice has nothing to show.

The workspace bento ("Everything in one creative workspace", docY 3027) does the
other kind: each card holds a UI pane **wider than the card**, cropped at the card
edge, so a model picker and a Studio timeline are both recognisable as UI and both
unreadable past the fold line.

## Frost

Exactly one backdrop-filter on the page — the floating "Voice chat" pill:

```
blur(12px) | bg rgb(255,255,255) (opaque) | border 0px rgb(229,229,229)
           | radius 9999px
           | shadow 0 0 0 0.5px rgba(0,0,0,.125) + …
```

An opaque white pill with a half-pixel ring. The blur does nothing visible; it is
vestigial.

## Worth stealing

- **The 5s linear progress underline.** A 336px bar wiping its own 336px track at
  a constant 67.6px/s is a legible promise: the reader can see exactly how long
  until the panel changes, and clicking cancels it. No spinner, no dots.
- **Zero right padding as a crop.** `pl-4 pr-0` on the panel wrapper is a
  one-token way to say "this interface continues past the frame".
- **Top-only corner radius on the visual window**, so the screenshot runs out of
  the bottom of the card instead of terminating in a rounded rectangle.
- **A content-free visual for a content-free feature.** Seven gradient orbs beat
  seven stock portraits for "we have 10,000 voices".

## Worth avoiding

- A 48s infinite spin under `blur(120px)` on a 526px image, parked above the
  fold, costs a continuously compositing layer for an effect no reader can name.
- An 11-screen page with no scroll mechanism reads as a stack of slides. Every
  section here is heading → paragraph → one flat image, eleven times.

## Measurement note

Anything timed will masquerade as scroll-linked in a down-then-up walk, because
the two passes spend similar time at each stop. Before trusting a `scroll-linked`
verdict, hold the page still and sample the property over time — if it moves with
`scrollY` frozen, scroll is not driving it.
