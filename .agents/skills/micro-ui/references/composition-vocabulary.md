# Composition vocabulary — measured

What the product visuals on eleven dissected sites are actually built from, with
the numbers. Every value here was read off a live page by
`product-mock/scripts/dissect-site.sh` or `choreograph-site.sh` and sits in
`product-mock/references/dissections/`. Nothing here is recalled or inferred.

## How to use this file

1. **Read it before you build, not after.** The problem this file exists to fix
   is that eleven sites were measured and the measurements went unread, so each
   new visual got rebuilt by eye and rediscovered geometry already written down.
2. **Cite what you used.** When you ship a visual, name the entries you leaned
   on in the "where these numbers came from" table the `product-mock` method
   asks for. An uncited number is a number you made up.
3. **Re-measure per client. Never copy a number forward.** The *construction*
   transfers — two layers of shadow, a hue tinted to the content, a ring instead
   of a border on a dark surface, travel capped at 15px. The *values* do not. A
   radius or a hex that travels between clients is the leak that makes two
   companies look like siblings (`product-mock/SKILL.md`, "Brand values are
   never in this skill").
4. **Pair with the two mode files.** `visual-modes.md` picks the job,
   `illustration-modes.md` picks the technique, this file supplies the geometry
   for the container that technique lands in.

### What the probe could and could not see

- The surface probe records **at most 8 surfaces per site, widest first**. So
  big frames, panes and windows are well covered and small chips, badges and
  stat tiles are under-sampled. There is **no measured metric-tile or KPI-box
  entry below** for exactly that reason — do not read its absence as a verdict
  on the pattern.
- `griflan-com`, `guise-apara-design`, `itsasidejob-com` and `titan-com` report
  **zero** qualifying surfaces. Titan and guise appear below on choreography
  numbers only.
- Type sizes in this file are **page-wide frequency counts**, not per-component
  measurements. "littlebird runs 17px ×290" means that is the dominant body size
  on the page, including inside the panes; it does not prove a given pane's
  label is 17px.

---

## 1. Hold a whole product — the outer frame, and the pane nested in it

**What it is.** One large floating rectangle that reads as "the app", with a
second, slightly inset rectangle inside it carrying the content. Two surfaces,
not one; the inner one is what stops the frame reading as a screenshot.

**Measured on** littlebird.ai, mymind.com, savvia.studio.

```
littlebird  a2-frame       1040w  r26  bg rgba(255,252,240,.6)  backdrop blur(4px)
                                 border 1px rgba(27,28,21,.14)
                                 shadow 0 50px 100px -60px rgba(60,70,30,.45)
            a2-pane         887w  r24   (0.853 × frame width)
            a2-pane         749w  r24   (0.720 × frame width)

mymind      container      1368w  r12  bg #fff
                                 shadow 0 57px 60px -54px rgba(255,167,129,.44)
                                      , 0 -27px 50px -40px rgba(255,128,36,.27)
            content-wrapper 1308w  r16  bg rgb(252,252,254)
                                 border 1px rgba(228,232,236,.5)
                                 shadow 0 4px 7px -4px rgba(140,142,151,.32)

savvia      app            1360w  r12  bg rgb(248,247,236)
                                 shadow 0 0 0 1px oklab(.303 -.0114 -.0296/.1)
                                      , 0 40px 80px -44px rgba(36,28,25,.4)
            neety           575w  r14  ring .1 + 0 24px 50px -36px rgba(36,28,25,.45)
            esps            504w  r10  ring .1 only, no drop
```

Three things worth taking: mymind's inner pane is **30px narrower per side** and
its radius goes **up** (12 → 16) going inward, not down. Savvia's frame and
every pane inside it carry a `0 0 0 1px` ring at **10% alpha** and the drop
shadow weakens with each nesting level (`-44px` → `-36px` → none). littlebird's
panes sit at **0.85 and 0.72** of the frame width.

**Use it when** the feature is the whole surface — a workspace, an inbox, a
dashboard the reader is meant to imagine living in.

**Don't use it when** the feature is one action. A full frame around a single
button makes the reader hunt for what changed. `illustration-modes.md` already
caps Mini Product UI at one per set of five; the frame is the same tax.

Source: `dissections/littlebird-ai.json`, `mymind-com.json`,
`savvia-studio.json`, `littlebird-ai.md` §4.

---

## 2. Show several capabilities at once — the window row

**What it is.** Four to seven small windows of **identical radius and identical
shadow**, different only in content and width, scattered across a band. The
sameness is the point: it says "all of these are the same kind of thing".

**Measured on** grida.co.

```
window × 6      348w   r16   shadow 0 12px 50px 0 rgba(0,0,0,.047)
window.database 440w   r16   same shadow
window.terminal 348w   r16   same shadow, bg rgb(34,34,34)
```

One shadow layer at **4.7% alpha**, 50px blur, **zero spread**, on white. The
terminal variant swaps only the fill; radius and shadow are untouched.

**Use it when** the claim is breadth — "it works with all of these", "it covers
every one of these surfaces".

**Don't use it when** one of the windows matters more than the others. Identical
shadows deliberately flatten hierarchy; if there is a hero among them, this
pattern fights you.

Source: `dissections/grida-co.json`, `grida-co.md` §Shadows.

---

## 3. Mark one surface as the output — the dark node

**What it is.** Exactly one dark surface in an otherwise light composition, used
for the thing the system *produced*. grida has precisely one on the whole page.

**Measured on** grida.co.

```
node.output   548w   r13   bg rgb(27,29,31)
              shadow 0 14px 38px 0 rgba(0,0,0,.267)
                   , 0 0 0 1px rgba(255,255,255,.04)
```

A dark surface **swaps its contact shadow for a 1px white rim at 4%**. That rim
is the dark-ground equivalent of a hairline border; without it the surface has
no edge against the drop shadow. Compare the light windows on the same page:
`.047` alpha, one layer. The dark node runs `.267` — 5.7× heavier.

**Use it when** the visual has to distinguish input from output, source from
result, draft from published.

**Don't use it when** there are two of them. A second dark surface and neither
one is the answer any more.

Source: `dissections/grida-co.json`, `grida-co.md`, `library.md` §Shadow weight
follows the ground.

---

## 4. Separate concerns by topic — the tinted pane stack

**What it is.** Several panes of identical construction whose **shadow hue
differs per pane**, tinted toward what each one contains. The hue is the only
variable; fill, border and radius are shared.

**Measured on** littlebird.ai (four panes), mymind.com (one surface).

```
littlebird, all panes:  r24  bg rgba(244,237,217,.6)  border 1px rgba(27,28,21,.12)
  outer frame   0 50px 100px -60px rgba(60,70,30,.45)                    olive
  notes  749w   0 48px  80px -44px rgba(20,52,18,.55)
              + 0 16px  30px -22px rgba(20,52,18,.35)                    green
  routing 887w  0 60px  90px -50px rgba(84,24,62,.50)
              + 0 18px  34px -24px rgba(84,24,62,.30)                    plum
  follow 749w   0 64px 100px -56px rgba(8,44,90,.50)
              + 0 20px  40px -26px rgba(8,44,90,.30)                     navy
  composer 709w r18  bg rgb(251,251,248)  border 1px rgb(234,230,215)
                0 40px 70px -46px rgba(84,24,62,.45)
              + 0 12px 26px -18px rgba(84,24,62,.28)                     plum, nested
```

The formula those four agree on:

```
long layer:     y ≈ 0.55 × blur    spread ≈ -0.58 × blur    alpha .45–.55
contact layer:  y ≈ 0.50 × blur    spread ≈ -0.65 × blur    alpha .30–.35
hue:            the surface's own content, never grey
```

mymind runs the same idea with the second layer **negative** —
`0 -27px 50px -40px rgba(255,128,36,.27)` — a glow rising off the top edge,
tinted to the site accent `#ff5924`. littlebird's two layers both fall. Both
read as light; littlebird reads *placed*, mymind reads *lit*. Pick one per
project, not both.

**Use it when** a set of panes represents genuinely different subjects and you
want them distinguishable without a label or a coloured header bar.

**Don't use it when** the panes are the same subject at different times. Then
the hue change is decoration pretending to be meaning, which
`product-mock/SKILL.md` rule 5 calls worse than no decoration.

Source: `dissections/littlebird-ai.json`, `littlebird-ai.md` §3,
`mymind-com.json`, `mymind-com.md`, `library.md` §The shadow formula.

---

## 5. Point at one thing — the floating callout

**What it is.** A small card lifted off the main surface, holding one fact: a
status, a citation, a notification. Shadow does all the work; the card is
otherwise plain.

**Measured on** skydive.com (four identical), pageloop.ai, littlebird.ai.

```
skydive    z-float × 4   320w  r12  bg #fff  border 1px rgb(228,228,231)
                               shadow 0 20px 44px -18px rgba(24,24,27,.2)
skydive    main card     520w  r18  border 1px rgb(228,228,231)
                               shadow 0 24px 60px -24px rgba(24,24,27,.14)
                                    , 0  2px  8px   0   rgba(24,24,27,.04)
pageloop   dropdown      228w  r10  border 1px rgb(234,234,234)
                               shadow 0 14px 24px -10px rgba(10,13,20,.12)
littlebird nt-v.nt-tx    666w  r14  border 1px rgb(239,236,225)
                               shadow 0 1px 2px 0 rgba(27,27,27,.03)
```

Two distinct jobs with two shadow weights. **Floating** (320px, `-18px` spread,
20% alpha) and **inline** (666px, `0 1px 2px` at **3%**). littlebird's inline
card is effectively flat — on a warm ground the border does the separating. Note
all four skydive floats are **pixel-identical**: a set of callouts should be one
component, not four hand-tuned ones.

**Use it when** one value in the scene needs to be legible at thumbnail size —
`library.md`'s "trust is a component": the callout is where a claim's qualifier
goes, next to the claim.

**Don't use it when** there are more than about four. Past that the lifted cards
are the composition and the thing they point at is gone.

Source: `dissections/skydive-com.json`, `pageloop-ai.json`,
`littlebird-ai.json`, `library.md` §Findings.

---

## 6. Put the product in a hand — the device frame

**What it is.** A phone or laptop screen as the container, so the scene inherits
a shape the reader already trusts.

**Measured on** skydive.com; construction notes from the Product Mock Bench
(`library.md`).

```
skydive  screen surface  344w / 332w  r15  bg rgb(251,250,249)
                         border 1px rgb(228,228,231)
                         shadow 0 25px 55px -23px rgba(24,24,27,.2)
         stacked content layers  362×612, three of them, each fade 0→1
         the zoom          scale 0.62 → 1.00   transform-origin: 50% 12%
                           moveY 270px, offsetWidth 1440×4320 at every position
Bench    phone crop A      723 × 1204  with a bottom mask — a feed cut off by the frame
Bench    phone crop B      320 ×  660  night variant, 2.6u bezel, 3.8u light rim
```

The origin is the finding: **`50% 12%`, not `50% 50%`**. Pulling toward a point
12% down from the top keeps the *screen content* in place while the chassis
grows away out of frame. A centred origin pushes the content you want read
upward and off. And the zoom is a pure transform — `offsetWidth` never changes
over 4.8 screens of scroll, which is why it stays smooth.

**Use it when** the feature is mobile, or when the product's own chrome would
otherwise need inventing.

**Don't use it when** the content inside is dense. The bezel costs you 10–15%
of the frame before any content lands, and a table inside a phone is unreadable
at the size a feature visual gets.

Source: `dissections/skydive-com.json`, `skydive-com.choreo.md`,
`skydive-com.choreo.json`, `library.md` §The patterns, built.

---

## 7. Move a product through a scene — the travelling stage

**What it is.** The product held at near-constant size while the background
blooms enormously around it. The inversion of a demo reel.

**Measured on** guise.apara.design.

```
MacbookJourney__stage   985×719   scale 0.95 → 1.05  (1.1×)
                        moveY 2086px   moveX 405px   scroll-linked both ways
bloomWave × 3           1786×1224  scale 0.08 → 2.50  (31×)
                        opacity ceilings 1 / 0.72 / 0.58 — one asset, three depths
bloomField              2506×1494  scale 0.10 → 1.00  (10×)
pinned acts             2520px (2.8 screens) and 3420px (3.8 screens)
```

**Scale the ground 31×, the product 1.1×.** The eye keeps a fixed reference and
all the drama happens behind it. One asset at three opacity ceilings buys volume
without three assets.

**Use it when** the story is "this travels through / arrives at", and the visual
owns a pinned act of 2–4 screens.

**Don't use it when** the visual has to loop in a 400px box independent of
scroll — that is this skill's default output and this pattern is not one. It
belongs to `product-mock` + GSAP ScrollTrigger.

Source: `dissections/guise-apara-design.choreo.json`,
`guise-apara-design.choreo.md`, `library.md` §Scale the ground.

---

## 8. Show a conversation

**What it is.** Message bubbles, asymmetric radius, staged arrival, a typing
indicator between turns.

**Measured on** savvia.studio, littlebird.ai, skydive.com.

```
savvia      burbuja.ellos   493w  radius 18px 18px 18px 4px
                                  bg oklab(1 0 0/.58)
                                  shadow 0 0 0 1px oklab(.303 -.0114 -.0296/.15) inset
littlebird  ms-bub.ms-sent  290×58     fade 0→1
            ms-bub.ms-recv  290×58 and 290×80
skydive     bubble-1  0–55% hidden → 60% settled
            bubble-2  0–65% hidden → 70% settled   (both translateY(6px))
            typing    35–52% visible, hidden by 55%
            dots      1.1s ease-in-out infinite, staggered ~180ms
                      marketing: 0,100% {opacity .35, y 0} 50% {opacity 1, y -3px}
                      imessage:  0,80%,100% {flat} 40% {opacity 1, y -3px}
savvia      punto     1.1s: 0,60%,100% {opacity .4} 30% {opacity 1, y -4px}
littlebird  lbfp-dots width 0 → 1.1em
```

The asymmetric corner (`18 18 18 4`) is the whole tell that a rectangle is a
bubble. Bubbles arrive **staged in one timeline** (55%/65% of a single loop),
not on independent delays. Two dot constructions are measured: a symmetric wave,
and an iMessage variant that **rests flat from 80–100%** so the cycle visibly
pauses each time round. littlebird instead reveals its dots by growing a box
from `width: 0` to `1.1em` — that reads as typing where three dots fading reads
as a spinner. `library.md` records that an earlier note wrongly attributed the
width-reveal to skydive; it is littlebird's.

**Use it when** the product's value shows up in language — support, handoff,
an agent answering.

**Don't use it when** you need more than about three turns. A long transcript in
a feature visual is a wall of text wearing rounded corners.

Source: `dissections/savvia-studio.json`, `littlebird-ai.json`,
`littlebird-ai.choreo.json`, `skydive-com.json`, `library.md` §Typing indicator.

---

## 9. Show input being composed — the composer

**What it is.** A rounded input surface, heavier than anything around it,
usually with a caret. It is how a visual says "you type here and the thing
happens".

**Measured on** savvia.studio, littlebird.ai, pageloop.ai.

```
savvia      composer     500w  r22  bg #fff
                         shadow 0  0  0  1px   rgba(31,30,29,.10)
                              , 0  4px 20px -6px rgba(31,30,29,.12)
                              , 0 30px 60px -36px rgba(36,28,25,.40)
savvia      aviso-desliza 467w r99  bg oklab(.971 .0008 -.0025/.58)
                         shadow 0 0 0 1px (same hue)/.16 inset
                              , 0 1.89px 5.68px -1.89px rgba(0,0,0,.4)
littlebird  a2-comp      709w  r18  bg rgb(251,251,248), tinted plum (entry 4)
pageloop    pill × 4     219–242w, h 35px, radius 9999
                         border 1px oklab(.1448 … /.06)
                         shadow 0 9px 5px rgba(0,0,0,.01)
                              , 0 4px 4px rgba(0,0,0,.02)   (+ more micro layers)
carets      savvia cursor      50% {opacity 0}
            littlebird hw-blink 0,100% {.9} 50% {.12}
            skydive terminal   0–55% on, 56–100% off
```

The composer is the **one surface allowed three shadow layers** — a 1px ring, a
4–20px near layer, and a 30–60px far layer. Everything else on savvia's page
runs one or two. A caret is 2 keyframes and never fades smoothly: both savvia
and skydive hard-switch, and littlebird's floor is **0.12, not 0**.

**Use it when** the reader's next action is to type.

**Don't use it when** nothing in the visual responds to it. An input with no
visible consequence is the same dead end as a connector line ending in empty
space.

Source: `dissections/savvia-studio.json`, `littlebird-ai.json`,
`pageloop-ai.json`.

---

## 10. Show a list filling up — the panel that unfolds in place

**What it is.** Rows and panels that grow **from zero height at constant width**
rather than sliding in from somewhere. The layout never moves; the content
inside it grows.

**Measured on** littlebird.ai; confirmed in a different construction on
guise.apara.design and skydive.com.

```
littlebird  fd-open       0×0    → 388×226
            fd-draft      0×0    → 388×83
            fd-msg        0×0    → 388×69
            fd-card.fd-hr 440×50 → 440×276   fade 0→1
            everything else: pure opacity, travel capped at 12 / 14 / 15px
guise       questionButton 670×71  → 670×821   one-shot
            plan           370×59  → 430×654   fade 0→1, moveY 14–26px
skydive     anyone-todo-row-in   grid-template-rows 0fr → 1fr, with opacity
```

**Width is constant in every case.** 388, 440, 670 — the growth is height only.
That is what reads as a card opening instead of a card arriving. Travel on
everything else on littlebird's 17.9-screen page never exceeds **15px**.

**Use it when** the feature *accumulates* — a queue filling, a draft being
written, results landing.

**Don't use it when** the rows arrive all at once in the real product. Growth
is a claim about time passing.

Source: `dissections/littlebird-ai.choreo.json`, `littlebird-ai.choreo.md`,
`guise-apara-design.choreo.json`, `skydive-com.json`.

---

## 11. Show a relationship — the node and connector map

**What it is.** Discrete nodes joined in one direction, converging as they
arrive.

**Measured on** grida.co.

```
node.reference   start matrix(1,0,0,1, 0,24)   → 24px below rest
node.process     start matrix(1,0,0,1, 0,42)   → 42px below rest
node.output      start matrix(1,0,0,1, 0,60)   → 60px below rest
opacity on all three content nodes: 1 at every point
only decorative layers use opacity: grid .5, worldShade 0
typeSpecimen     matrix(.9962,-.0872,…) = rotate(-5deg)
designToolbar    87px to the left
layout moves     0.42s and 0.28s on cubic-bezier(.2,.7,.2,1)
```

The stagger is expressed as **distance, not delay** — 24 / 42 / 60px below rest
— so the nodes converge as the reader scrolls and the content is readable the
whole time. This is why grida gets away with scroll animation: `opacity: 1` on
every content element.

**Use it when** the claim is a pipeline, a handoff, a route.

**Don't use it when** the connector cannot terminate on the thing it relates to.
A line ending in empty space, or crossing the value it points at, reads as
nonsense (`product-mock/SKILL.md` rule 5).

Source: `dissections/grida-co.md` §The scroll reveals, `grida-co.json`.

---

## 12. Show breadth — the orbit / badge field

**What it is.** Small circular tokens arranged around a centre, each lifted the
same amount.

**Measured on** design.joinvoy.com, grail-app.com, unitedcarriers.com.

```
joinvoy  orbit-visual × 5   95px   radius 50%   bg transparent
                            border 1px rgba(255,255,255,.094)
                            shadow 0 8px 25px 0 rgba(0,0,0,.133)
grail    mic                28px   radius 50%   bg rgb(58,58,58)
                            shadow 0 0 0 4px rgba(255,255,255,.06)   ring, no drop
united   globe             837px   radius 50%, built entirely from inset shadows:
                            0 59.2px 60px -20px rgb(1,47,255) inset
                          + 0 156.7px 118.3px -34.2px rgb(2,23,119) inset
                          + a 0.675px/5.39px warm pair on the lit copy
```

Three sizes, three jobs. **95px** tokens in a field carry a logo or an icon;
**28px** marks one live control and uses a **4px ring at 6%** instead of a drop;
a sphere at **837px** is lit with insets, not with a fill. joinvoy's tokens are
all identical and all transparent-backed — the shadow sits on the artwork.

**Use it when** the claim is coverage and no single member needs to win.

**Don't use it when** the tokens are brands you cannot name honestly, or when
the orbit would carry more than about six. `illustration-modes.md` treats this
as the Icon Grid / Integration Hub mode; the field version only beats the grid
when the centre is a real thing.

Source: `dissections/design-joinvoy-com.json`, `grail-app-com.json`,
`unitedcarriers-com.json`.

---

## 13. Show evidence — the card row, staggered by starting opacity

**What it is.** A row of three or four equal cards carrying proof: a shot, a
quote, a result. They arrive together but not simultaneously.

**Measured on** titan.com, design.joinvoy.com.

```
titan    li.flex.min-w-0 × 4   298×249
         fade 0.33→1  ·  0.68→1  ·  0.84→1  ·  0.90→1   first one also moveY 16px
titan    rounded-2xl image cards  290×180 / 290×237 / 290×327 / 290×384
joinvoy  portrait-card × 3   497 / 467 / 438w   r24   bg transparent
                             shadow 0 18px 40px 0 rgba(0,0,0,.133)
```

Titan staggers by **starting opacity** (0.33, 0.68, 0.84, 0.90), not by delay —
every card is legible before the sequence starts, and the later ones are barely
dimmed at all. That is the same law as littlebird's `0.65 → 1`: reading never
waits on an observer. joinvoy keeps radius identical across three widths and
lets the **width** vary; titan keeps width identical (290) and lets the
**height** vary.

**Use it when** the section's job is proof and the cards are peers.

**Don't use it when** any card starts at `opacity: 0`. `library.md`'s one
surviving universal law: reading content is never hidden before it arrives.

Source: `dissections/titan-com.choreo.json`, `design-joinvoy-com.json`,
`library.md` §Measured laws.

---

## 14. Assert it is live — the one looping indicator

**What it is.** A waveform, a pulse or a shimmer that claims the product is
doing something right now. Exactly one per visual.

**Measured on** littlebird.ai, savvia.studio, skydive.com.

```
littlebird  lbfp-wave     0,100% {height 4px} 50% {height 15px}
                          five bars at 1.1s / 1.35s / 0.95s / 1.25s / 1.05s
            lbfp-a2-wave  scaleY .28 → var(--a2-wh,.5), ease-in-out ×3 then stops
            lbfp-shimmer  background-position 100% → -150%
            lbfp-a2-sweep background-position 200% → -200%
savvia      m-onda        scaleY .35 → 1, 1.15s ease-in-out infinite
skydive     status-tick-wave  scaleY 1 → var(--status-tick-amp,.62)
            office-chat-shim  background-position 100% → -150%
```

The bar durations are **deliberately coprime-ish** so five bars never
resynchronise and the loop never becomes visible. Everything decorative gets a
**finite iteration count** instead (`×3`, then the page comes to rest). The
shimmer sweep runs `100% → -150%` on two independent sites, which is a wider
travel than the band itself — that overshoot is what stops the band popping at
the edges.

**Use it when** the loop is a claim about live state.

**Don't use it when** it is decoration. The one measured exception is
atmosphere slow enough that nobody can see the cycle close: grida pans five
background layers at **875s / 318s / 156s / 93s / 70s**, linear, infinite. The
test is whether a viewer could ever watch it repeat.

Source: `dissections/littlebird-ai.json`, `littlebird-ai.md` §5,
`savvia-studio.json`, `skydive-com.json`, `grida-co.md`, `library.md` §When
atmosphere may loop.

---

## 15. Float over texture — the frosted pane

**What it is.** A translucent, blurred surface over something worth seeing
through.

**Measured on** littlebird.ai, skydive.com, savvia.studio, titan.com.

```
littlebird  blur(4px)   bg rgba(255,252,240,.6)   border 1px rgba(27,28,21,.14)  r26
                        shadow 0 50px 100px -60px rgba(60,70,30,.45)
skydive     blur(12px)  bg rgba(255,255,255,.45)  border 1px rgba(255,255,255,.65)  r22
                        no shadow at all — separates by edge and blur only
savvia      ficha  blur(16px) saturate(1.2)  bg oklab(.303 … /.58)  r16  inset ring .16
            panel  blur(22px) saturate(1.5)  bg oklab(.303 … /.86)  r12
                   + 0 16px 40px -16px rgba(0,0,0,.5)
titan       blur(4px) / blur(12px) / blur(16px) / blur(128px), all with no border
                      and no shadow
```

skydive's hairline is **brighter than its fill** (.65 over .45) — on white, a
light rim reads as a lifted edge where a dark border reads as a box.
`library.md` records the controlled finding: `blur(4px)` and `blur(18px)` are
**indistinguishable over a smooth gradient**, because a gradient blurs to
itself. The difference only exists over high-frequency ground, and then 4px
separates the panel while 18px erases what is behind it.

**Use it when** there is a photograph, an illustration or a dense UI behind the
pane.

**Don't use it when** the ground is a flat fill or a gradient. Then it is just
grey, and the blur is costing compositing for nothing.

Source: `dissections/littlebird-ai.json`, `littlebird-ai.choreo.json`,
`skydive-com.json`, `skydive-com.choreo.json`, `savvia-studio.json`,
`titan-com.choreo.json`, `library.md` §Frost needs texture.

---

## Where the dissections disagree

Stated, not averaged. When you hit one of these, decide per project and write
down which side you took.

**Frost depth: 4px vs 22px vs 128px.** littlebird, mymind and grida measure at
**4px**; skydive at **12px**; savvia at **16px and 22px**; titan has a `128px`
layer. `product-mock/SKILL.md`'s own frosted-glass recipe says **18px**, which
is heavier than all but one measured site. There is no consensus value — there
is only the texture test: if the ground is smooth, the number does not matter;
if it is textured, 4px separates and 18px erases.

**Window radius: 12 vs 13–16 vs 26.** savvia's app frame and mymind's container
run **r12**; grida's windows **r16** and its dark node **r13**; littlebird's
frame **r26** with panes at **r24**. `product-mock/SKILL.md` states 13–16px as
the craft constant for window chrome, which excludes two of the four measured
frames. Treat 13–16 as the default and littlebird's 24–26 as what a warm,
illustrated ground allows.

**Nesting radius direction.** mymind's inner pane has a **larger** radius than
its outer frame (12 → 16). littlebird's is **smaller** (26 → 24 → 18). Both
sites were measured a day apart and both read as composed. There is no rule
here yet.

**Shadow alpha spans 5% to 55%.** grida on white: `.047`, one layer.
littlebird on warm bone: up to `.55`, two layers. joinvoy: `.133`.
skydive: `.14` + `.04`. `library.md` resolves this as "shadow weight follows the
ground" — on white, lighter than instinct says — but the spread between the
lightest and heaviest measured surface is **11×**, so there is no portable
alpha.

**Entrance duration spans 0.18s to 1.5s.** littlebird: hover 0.18s, layout
0.35s, disclosure 0.45s, all on `cubic-bezier(.16,1,.3,1)`. skydive: `opacity
0.18s linear` ×158, arrivals at `opacity .4s / scale .5s`. grida: entrances
`0.65s cubic-bezier(.22,1,.36,1)`. pageloop: `opacity .9s / transform 1.1s`
×130. joinvoy: `transform, opacity, filter 1.4s` ×20. savvia: `opacity, filter,
translate 1.2s / 1.3s / 1.5s` ×47. The calm sites in the set are the fast ones;
the two slowest (pageloop, joinvoy) are also the two that spread weight widest.
Do not average these.

**Marquee speed spans 8s to 63s.** unitedcarriers 8s, joinvoy 23.04s, skydive
48s, pageloop 63s — all linear, all infinite, all on the same construction
(`translateX(-50%)`). Nothing in the sample explains the 8× spread.

**Arrival overshoot vs no overshoot.** skydive runs scale on
`cubic-bezier(.3,1.4,.5,1)` ×16 — the `1.4` overshoots, and `library.md` calls
it the most transferable value in the file. littlebird's entire page uses
`cubic-bezier(.16,1,.3,1)`, which does not overshoot at all, and reads as the
calmest site measured. One of these is "lands", the other is "settles"; the
sample does not pick a winner.
