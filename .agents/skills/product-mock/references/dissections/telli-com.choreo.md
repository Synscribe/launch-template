# telli.com — choreography

Measured 3 Dec 2026 with `scripts/choreograph-site.sh`, then falsified with a
settle-first walk and an animation-census-by-depth pass; numbers in
`telli-com.choreo.json`. Build in `telli-com.json`.

**6.8 screens (6121px scrollable, 7021px document). 302 layers tagged, 179 reported
as moving. No pinned sections at all. Cookie banner must be dismissed first
(`button:has-text("Accept")`) or it covers the lower third of every capture.**

## The 179 movers are not real

The instrument reported two heavy divs resizing from ~371×79 and ~371×101 up to
1440×1047 as scroll-linked scrubs — which would mean a chip-sized seed growing to
fill the frame. It is not that. The page hydrates late and the walk's two-frame
skip was not enough.

Re-measured with a **10-second settle before the first sample**, then walked in 15
steps from y=0 to y=6121:

```
y=    0  →  y=6121     section#usecases                1440x1047   at every step
                       div.h-full.overflow-hidden       1198x611    at every step
                       article (panel A)                 600x438    at every step
                       article (panel B)                 600x431    at every step
                       article (panel C)                 600x434    at every step
                       article (panel D)                 600x453    at every step
                       article (4-up row)               1199x178 / 1199x159
```

Nothing grows. Not one of those boxes changes by a pixel across the whole page.

## The one thing the scroll actually does: mount the act, once

Census of every running CSS animation, by scroll depth:

```
animation                y0   y1600   y3200   y4400   y5400   y6121
hero-blur-in              4       4       4       4       4       4
chat-bubble-in           12      12      12      12      12      12
work-tab-progress         2       2       2       2       2       2
charlie-blink             2       2       2       2       2       2
knob-drift                3       3       3       3       3       3
wv-grow                   0     117     117     117     117     117
wv-pop                    0      41      41      41      41      41
wv-draw                   0      13      13      13      13      13
wv-type                   0       8       8       8       8       8
wv-eq                     0       5       5       5       5       5
wv-float                  0       3       3       3       3       3
wv-marquee                0       3       3       3       3       3
```

The whole `wv-*` family — **190 animations** across 7 keyframe sets — appears
between y=0 and y=1600 and then never changes again. Cross-checked against the
settle-first walk, the lazily-mounted rows show up at **y≈1312**. That is the
entire scroll contribution: the "How telli works" act is mounted when it enters
view, plays its entry, and from then on runs on its own clock. Scroll past it,
scroll back, nothing replays.

`integrations-tile-in` (`opacity 0 · blur(6px) · translateY(18px) scale(0.72)` →
`none`) is in the stylesheet but is **never applied at 1440px wide**. It is dead
on desktop.

## One stage, eight payloads, a timer for a scrollbar

The act is a four-tab carousel that advances itself. The hand-off that skydive
does with scroll, telli does with `stroke-dashoffset`:

```
tab strip    y=2138   Build @565 (71×40) · Run @639 (62×40) · Improve @705 (92×40) · Scale @802 (74×40)
driver       work-tab-progress 9s linear x1   and   15s linear x1   (stroke-dashoffset 1px → 0)
stage        div.h-full.overflow-hidden    1198×611 @121,173
panels       two article elements          600×453 each, side by side, 1px hairline between
```

Every tab holds the same stage and swaps **both** panels, including the panel
ground. Measured per act:

```
act       left panel ground                      right panel ground
Build     blue gradient                          warm grey oklch(0.952 0.008 91.5)
Run       warm grey oklch(0.952 0.008 91.5)      green gradient
Improve   peach / orange gradient                warm grey
Scale     warm grey                              lilac gradient
```

The colour is the act marker. Nothing else about the frame changes — same box,
same caption slot at the bottom-left of the panel, same 4-up feature row below.

All eight payloads sit in the DOM at once: the probe found **26 clipping holders,
70 pills and 7 wire groups, identical on every tab**. Only `display` changes.

## The wire primitive — exact control points

Build / "Multi-lingual Agents". Five cubic Béziers out of one hub:

```
svg viewBox="0 0 440 240"   rendered 440×240   inside div.relative.h-[240px].w-[440px]
hub ("Alex") sits at 220,120 — the exact centre of the box

M220 120 C 200  70, 160  62, 141  38     → Italiano    (up-left)
M220 120 C 270  92, 320  84, 351  62     → English     (up-right)
M220 120 C 180 116, 130 110,  92 107     → Deutsch     (left, almost flat)
M220 120 C 180 150, 130 168, 102 188     → Nederlands  (down-left)
M220 120 C 264 144, 312 158, 344 176     → Français    (down-right)

stroke rgba(37, 37, 37, 0.533)   stroke-width 1.2px   stroke-dasharray 1px
drawn by wv-draw { 0% stroke-dashoffset: 1px → 100% 0 }
```

Two details make these read as wiring rather than as arcs. The **first control
point is only 20–50px from the hub** (`220,120 → 200,70` is 51px; `→ 180,116` is
40px), so each wire leaves the centre almost straight and does its bending in the
outer two-thirds. And `stroke-dasharray: 1px` against a `pathLength`-normalised
path means one dash spans the whole curve — the draw-on is a single
`stroke-dashoffset: 1 → 0`, independent of the path's real length, so every wire
in the set finishes together regardless of how long it is.

The wires **do not touch the pills**. Each terminates at a small hollow joint dot
~8px short of the pill's edge.

Inverted in the Improve act: one "Call completed" node at the top fans **down** to
three field pills (`appointment_booked` / `rejection_reason` / `customer_sentiment`).
Same stroke, same dots, 1→3 instead of 5→1.

Run / "Actions" uses the same primitive as a single meandering route with pills as
stations on it:

```
svg viewBox="0 0 441 325"   rendered 353×260   inside div.relative.h-[288px].w-[358px]
M7.03 0 C 7.03 42.14, 0.76 88.26, 0.51 133
         C 0.22 184.35, 7.87 233.88, 42.03 273.5
         C 92.03 331.5, 195.03 324, 234.03 255.5
         C 273.03 187, 241.19 102.27, 287.53 47
         C 342.03 -18, 452.44 12, 439.03 109  …
stations  Conversation started · Warm Transfer · Data Collection ·
          Appointment Booking · Customer ended the call
```

Note the path starts at `y=0` and its control points reach `-18` and `331.5` in a
325-tall viewBox: the route is **authored to leave the frame** at both ends.

## What the `overflow: hidden` crops

12 of 14 visual holders clip, and the measured crops say the artefact is always
bigger than its window:

```
div.font-inter.relative.flex.h-56.w-full   599×288 holder
    content overflows   863–897px to the LEFT   and   987–1026px to the RIGHT
    ≈ 2,450px of pills shown through a 599px window — about 4.1× the frame
```

Watched, that is the Scale / "Global Agents" payload: three rows of flag-and-voice
pills (`Calm Italian Female`, `Smart British Female`, `Young Danish Male`, `German
Berlin Female`, `Excited Swedish Female`, `Friendly French…`, `American Male`,
`Calm Italian Male`, `Confident Dutch Male`) where the first and last pill of every
row is **cut mid-word** by the panel edge. The crop is the message: there are more
than fit.

The same crop does different work in each act:

- **Build** — the builder card runs off the *top* of the blue panel and the flag
  pills run off the top of the grey one; you are looking through a window at a
  workspace, not at a centred screenshot.
- **Run** — the Actions route exits top and bottom; the Workflows curve exits the
  panel's right edge entirely.
- **Scale** — the Parallel Calls curve leaves the top-right corner **as a dashed
  continuation**, so the crop reads as "and it keeps going".

## Deliberate illegibility

Two instances, and both follow the same rule — **the labels read, the body does not**.

- **The builder card.** The agent prompt is rendered as grey skeleton bars. The
  only legible text is `Good day,` `{} personaName` `from telli here.` …
  `am I speaking with` `{} lastName` `?` — the template variables and the words
  immediately around them. You read "this is a prompt with variables in it"
  without being asked to read a prompt.
- **The Analytics chart.** Seven bars in white at low alpha over the peach wash,
  no axis, no gridlines, no tick labels, with a trend line laid over them. The
  only number on the whole visual is the pill: `● Conversion rate · 38%  +23%`.

## Pills around the card edge

Four chips framing the 328-wide builder card, two of them deliberately straddling
its border:

```
top       "Call me later"    phone-outgoing icon, white, pill radius, soft shadow
left      "Warm transfer"    overlaps the card's LEFT edge
right     "✦ Charlie"        blue, overlaps the card's RIGHT edge
bottom    "Calendar"         calendar icon, white
```

The overlap is what sells it: a chip that sits *outside* the card is a caption, a
chip that straddles the border is part of the product.

## Worth stealing

- **One stage, eight payloads, the panel ground as the act marker.** Two 600×453
  panels in a 1198×611 frame; only the gradient and the contents change.
- **`stroke-dasharray: 1px` on a `pathLength`-normalised path** so a whole set of
  wires of different lengths draws in unison.
- **Keep the first Bézier handle short** (20–50px off the hub) — the wire leaves
  the node straight and bends later, which is what makes it read as a cable.
- **Stop the wire short of the pill** and land it on a hollow joint dot.
- **Crop the artefact, not the frame.** 2,450px of content through a 599px window,
  cut mid-pill at both ends.
- **Let one pill carry the only number** and let the chart underneath be unreadable.
- Straddle the card border with one chip, keep the others outside it.
- And: settle for ten seconds before measuring a late-hydrating page, or it will
  hand you 179 movers that are all layout.
