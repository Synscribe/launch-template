# cal.com — choreography

Measured 3 Dec 2026 with `scripts/choreograph-site.sh`, then a recipe probe, a
connector measurement and a reversibility test; numbers in `cal-com.choreo.json`.
Build in `cal-com.json`.

**19.3 screens (17345px scrollable, 18245px document) — the longest of the four.
420 layers tagged, 33 move. Of the four sites this is the only one whose feature
visuals genuinely answer to the scroll.**

```
nav.sticky.top-2      1320×64    pinned 16478px (18.3 screens)
div.sticky.top-28       556px    0.6 screens   top:112px
```

One nav pin for the whole page and one short 0.6-screen pin. No long held acts —
cal.com spends its 19 screens on **reveals**, not on scrubbing.

## Everything is one-shot. Nothing scrubs.

The instrument reported several movers as "scroll-linked (scrubs both ways)" at
0.87–0.90. They are not. Six revealed blocks were parked in view, read, scrolled
**3,000px past**, and read again:

```
rev0  y=1464   in-view op=1 tf=none   |   3000px past   op=1 tf=none
rev1  y=2935   in-view op=1 tf=none   |   3000px past   op=1 tf=none
rev2  y=3174   in-view op=1 tf=none   |   3000px past   op=1 tf=none
rev3  y=4338   in-view op=1 tf=none   |   3000px past   op=1 tf=none
rev4  y=4338   in-view op=1 tf=none   |   3000px past   op=1 tf=none
rev5  y=4722   in-view op=1 tf=none   |   3000px past   op=1 tf=none
```

The `data-in` attribute is set once and never removed. The high "scroll-linked"
confidence is the down-and-up walk landing on already-revealed values both times.

## The reveal recipe, read straight off the class list

The load-bearing one, on 22 elements:

```
resting    opacity-0  translate-y-6
target     data-in:opacity-100  data-in:translate-y-0
           group-data-in/section:opacity-100  group-data-in/section:translate-y-0
transition transition-[opacity,transform]  duration-600  ease-hp
stagger    [transition-delay:calc(var(--i,0)*60ms)]
a11y       motion-reduce:opacity-100  motion-reduce:translate-y-0  motion-reduce:transition-none

resolved   opacity, transform | 0.6s | cubic-bezier(0.19, 1, 0.22, 1)      ×22
travel     translate-y-6 = 1.5rem = 24px
```

`ease-hp` resolves to **cubic-bezier(0.19, 1, 0.22, 1)** — expo-out, the same curve
getfernand uses, at 0.6s instead of 0.75s and over 24px instead of 4px.

The stagger is the interesting part. `--i` is an index multiplied by **60ms**, and
the delays actually present in the DOM are:

```
0s     ×112
0.06s  ×11
0.12s  ×12
0.18s  ×8
0.24s  ×5
0.30s  ×3
```

So the cascade never runs past **index 5 (300ms)** — at most six items in a run,
and the counts taper (11 → 12 → 8 → 5 → 3) because later indices only exist in the
longer groups. The trigger is `group-data-in/**section**`: **one observer flips a
whole section, and its children cascade off a CSS variable.** Not an observer per
element.

A second, separate trigger drives the hub visuals:

```
group/hub, 22 paths   transition-[opacity,stroke]     duration-700  ease-out
                      resolved: opacity, stroke | 0.7s | cubic-bezier(0, 0, 0.2, 1)   ×22
group/hub, 22 nodes   transition-[opacity,translate]  duration-500  ease-out  translate-y-2 (8px)
                      resolved: opacity, translate | 0.5s | cubic-bezier(0, 0, 0.2, 1)  ×22
group/hub,  2 marks   transition-[opacity,scale]      duration-500  ease-out
```

**The wires come in slower than the nodes they connect** — 700ms against 500ms —
and they transition `stroke` as well as `opacity`, so the line darkens into place
rather than only appearing. The nodes travel 8px, a third of the section reveal's
24px. Smaller parts move less.

Also present: an 8-element row-slide (`-translate-y-(--row)`, `duration-[450ms]
ease-hp`) for the notification stack, and a family of micro-reveals that enter
through a blur:

```
blur-[2px]  duration-200  ease-out  transition-[opacity,filter]            ×10
blur-[2px]  duration-200  ease-in   transition-[opacity,filter,scale,visibility]  ×6
blur-[4px]  duration-150  ease-in   transition-[opacity,filter]            ×2
```

2px of blur at 200ms for chips and callouts, 4px at 150ms for the fastest ones.

## The plain vertical connector — 1px by 20px

Found and measured, in the Workflows plate:

```
span.relative.mx-auto.block.h-5.w-px.bg-hp-line-2

box        1×20 @938,735
colour     rgb(222, 225, 230)
width      w-px   = 1px
height     h-5    = 1.25rem = 20px
centring   mx-auto — horizontally centred in its parent
radius     0
```

Card 1 (`24 hours before event` / `Active on Intro call`) ends at y=735. Card 2
(`Send SMS to attendee` / `✓ Sent` / `Reminder: Intro call with Lena Brandt is
tomorrow at 10:00am.`) begins at y=755. The gap is **20px and the line fills it
exactly**. The cards span x 779→1098, centre 938.5 — the connector is on the card
centre, not in a gutter.

That is the whole thing. No arrow, no chevron, no SVG, no dot, no dashes, no
gradient. A `<span>` with four utility classes. It is the cheapest sequence
notation on any of the four sites and it reads immediately as "then".

## Grey plates with cropped white fragments

The feature grid, measured in place:

```
div.relative.grid.place-items-center.overflow-hidden.rounded-[18px].bg-hp-plate

row 1    840×248 @82,246       404×248 @954,246
row 2    404×248 @82,630       840×248 @518,630
row 3    840×248 @82,1014      404×248 @954,1014

bg       rgb(243, 244, 246)
radius   18px
row pitch 384px (246 → 630 → 1014)
width     840 + 404 + 48 gutter = 1292 (container)
```

The wide and narrow sides **alternate row to row** — wide-left, wide-right,
wide-left. That zig-zag is the only rhythm in a 19-screen page of grey rectangles,
and it is a measurable 384px pitch.

`place-items-center` plus `overflow-hidden` is the crop mechanism: the UI fragment
is centred and anything past 840×248 or 404×248 is cut. In the Routing plate the
top of the form card is visibly sliced ("…work at your company?" with the first
line gone). Caption sits **below** the plate, outside it, on white
(`rgb(255,255,255)` page ground).

Related surfaces from the build pass:

```
relative.isolate.flex        1292 wide  radius 16px  bg rgb(243,244,246)  shadow: inset 0 0 0 1px rgba(15,35,75,.05)
grid.h-[620px]               1292 wide  radius 28px  bg rgb(243,244,246)  same inset hairline
group/hub.@container         1292 wide  radius 28px  bg oklab(0.265 -0.010 -0.078 / 0.045)
```

The whole page separates by a **1px inset hairline at 5% alpha** — no cast shadows
anywhere on the plates.

## Deliberate illegibility

Three kinds, all measured:

- **The grey placeholder slot.** Inside the Routing card, "Routes on the answer" is
  a flat grey block with muted centred text where a UI would be. It is not a
  low-fidelity screenshot; it is an admitted stand-in.
- **Skeleton bars.** The embed plate's `yourapp.com/book` preview is three grey
  rounded bars, and the stylesheet carries `skeleton { 100% background-position:
  -200% 0 }` and `tw-shimmer`/`hp-shimmer { 0% 100% 0 → 100% 0 0 }` to sweep them.
  The booking page is never shown, only implied.
- **The hero's inline product chips.** Not illegible, but the same instinct
  inverted: a photo tile sits *between* the words "Where" and "people", a clock
  face reading `SIN` sits inside "find … the time", and a `Intro call 30m / ✓
  Booked` card floats at the end of line one. The headline is the layout grid for
  the product artefacts, so the artefacts need no frame at all.

## The timer-driven layer

Separate from the scroll, and large. These run on their own clocks:

```
notif-cycle       0/28% op1 z3 translateY(0) scale(1) · 33/61% op.75 z2 −14px scale(.95)
                                                      · 66/94% op.45 z1 −28px
dl-pointer-mac / -windows / -linux   a scripted cursor: rest → arrow → press (scale .86)
                                     → popover → window → app move → progress bar
dl-progress       0/42% scaleX(0) → 74/100% scaleX(1)
flow-type         100% clip-path: inset(0)        a typing reveal by clip, not by width
flow-draw         stroke-dashoffset 1px → 0
companion-route   stroke-dashoffset 1px → 0
hp-ring           stroke-dashoffset 1px → 0   at 6.84s / 6.1s / 18s, cubic-bezier(0.37,0,0.63,1)
teams-face-in     opacity 0 scale(0.85) → 1 scale(1)
```

Note three different `hp-ring` durations on one page (6.84s, 6.1s, 18s) — the
rings are deliberately out of phase with each other.

## Frost

```
blur(30px) saturate(1.8) | bg oklab(≈white / 0.52) | radius 0px  | no shadow                       ×2
blur(40px) saturate(1.8) | bg oklab(0.967 … / 0.74) | radius 17px
                         | shadow 0 0 0 0.5px rgba(0,0,0,.16), 0 1px 2px rgba(0,0,0,.06)           ×1
blur(12px)               | bg rgba(244,244,244,.72) | radius 18px | no shadow                      ×1
blur(8px)                | bg oklab(0 0 0 / 0.35)   | pill        | no shadow                      ×2
```

## Worth stealing

- **One observer per section, cascade by CSS variable.** `group-data-in/section`
  flips the parent; `[transition-delay:calc(var(--i)*60ms)]` staggers the children.
  Cap the run at six (0 → 300ms).
- **Bring wires in slower than nodes.** 700ms for 22 paths against 500ms for 22
  nodes, and transition `stroke` alongside `opacity` so the line darkens in.
- **Scale travel to part size.** 24px for a section block, 8px for a node, 2px of
  blur for a chip.
- **A 1×20px `mx-auto` span as the sequence connector.** `w-px h-5 bg-hp-line-2`,
  sitting in a 20px gap it fills exactly, on the card centre.
- **Alternate the wide side row to row** on a fixed 384px pitch; 840/404 in a 1292
  container with a 48px gutter.
- **Separate by a 1px inset hairline at 5% alpha**, never by a cast shadow.
- **Put the product chips inside the headline** and let the type do the layout.
- Admit the placeholder: a grey slot labelled "Routes on the answer" is more honest
  and more legible than a fake screenshot.
- And: one-shot reveals over 19 screens can carry a page on their own. None of
  this scrubs.
