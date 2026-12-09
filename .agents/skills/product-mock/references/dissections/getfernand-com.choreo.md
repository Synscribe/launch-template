# getfernand.com — choreography

Measured 3 Dec 2026 with `scripts/choreograph-site.sh`, then falsified with a
settle-first walk and a reversibility test; numbers in
`getfernand-com.choreo.json`. Build in `getfernand-com.json`.

**15.0 screens (13483px scrollable, 14383px document) — the longest of the four.
220 layers tagged, 184 reported as moving; 11 of them are real.**

```
header.transit.transit--slow   sticky top:11.99px   pinned 12809px (14.2 screens)
```

One pin, and it is the nav. There are no held acts on this page.

## 184 movers, 11 real

Nearly every mover the instrument found starts at the same few sizes —
`600×52`, `600×78`, `252×88`, `181×52` — and ends at its real size. Those are
unloaded videos, unmounted carousel cards and un-wrapped headings, not motion.

Re-walked after a **10-second settle**, in 21 steps, tracking 300 layers:

```
GENUINE FADES (11)
  div.trusted__col                     opacity 0.02 → 1      (+ 5.9px upward nudge)
  div.feat3__visual                    opacity 0 → 1
  div.feat3__ripple--outer             opacity 0.2 → 1
  div.feat3__ripple--inner             opacity 0.2 → 1
  div.feat3__agent--main               opacity 0.2 → 1
  div.feat3__body                      opacity 0.5 → 1
  div#v-0-10.ai-setup__menu            opacity 0 → 1
  div.ai-setup__preview                opacity 0 → 1
  pre.ai-setup__preview-text           opacity 0 → 1
  footer                               opacity 0 → 1
  div.fernand__backdrop                opacity 0 → 1   (fixed layer, scale 0 → 1)
```

## The reveal is 4 pixels

The entry state, read off the transform ladder:

```
from   transform: matrix(0.98, 0, 0, 0.98, 0, -4)   →   none
       i.e. scale(0.98) translateY(-4px) opacity 0  →  scale(1) translateY(0) opacity 1

easing   all | 0.75s | cubic-bezier(0.19, 1, 0.22, 1)    ×87
         all | 1.5s  | cubic-bezier(0.19, 1, 0.22, 1)    ×75
```

Four pixels of travel and two percent of scale, over three quarters of a second on
an expo-out — and a `--slow` variant at a full 1.5s. For comparison, cal.com uses
24px over 0.6s. This is the quietest reveal of the four sites: at 0.75s the thing
has effectively arrived before you notice it leaving.

Two oddities worth naming. The travel is **−4px** — elements start *above* their
resting place and settle **downward**, where almost everything else on the web
rises. And the transition property is the blunt `all`, which is why 162 elements
share two rules.

**Not reversible.** Scrolled 3,500px past a revealed block and back: opacity stayed
1, transform stayed `none`. One-shot, and the `feat3--ready` gate class is already
on the grid at page load.

## The one real mechanism: scatter-to-assemble, then breathe

`feat3__agent--main` passes through **14 distinct transforms** during a walk. It is
the only composite on the page that is built rather than faded, and the keyframes
give the whole geometry:

```
centre       feat3PopIn      translate(-50%,-50%) scale(0.82) opacity 0
                           → translate(-50%,-50%) scale(1)    opacity 1

satellites   feat3AgentTL    translate( 30px,  31px) scale(0.6) opacity 0 → translate(0) scale(1) opacity 1
             feat3AgentTR    translate(-17px,  43px) scale(0.6) opacity 0 → translate(0) scale(1) opacity 1
             feat3AgentBL    translate( 45px, -12px) scale(0.6) opacity 0 → translate(0) scale(1) opacity 1

then, forever
             feat3RipplePulse        translate(-50%,-50%) scale(1) ↔ scale(1.10)
             feat3RipplePulseOuter   opacity 0.5 scale(1) ↔ opacity 0.2 scale(1.16)
```

Three satellites fly **inward** from three different offsets at 60% scale while the
hub pops from 82%, and then two concentric rings keep pulsing at 1→1.10 and
1→1.16. The assemble is a one-shot; the breathing is the resting state. Watched at
25%, the result is the Fernand mark at the centre of a soft ring with a Linear
glyph, a terminal glyph and a card orbiting it.

## Crisp photographs under crisp cards

The question was whether the photographs are sharp. They are — measured, not judged:

```
img.feat3__bg    417×417 @75,-13       object-fit: cover   filter: none   opacity 1
img.feat3__bg    417×417 @512,-13      object-fit: cover   filter: none   opacity 1
img.feat3__bg    417×417 @948,-13      object-fit: cover   filter: none   opacity 1

sources   /images/flowers/fernand_flowers_1.png · _2.png · _3.png
gutters   512 − (75+417) = 20px        948 − (512+417) = 19px
radius    0px on the image; the card above it does the rounding
```

Three equal 417px squares, `filter: none`, full opacity. Sky and cloud, a mountain
range, and pink cosmos — shot at full contrast, not washed out and not blurred.
The white UI card floats on top at full crispness, and the caption ("Track bug
reports and feature requests" / "Invite all of your team at no extra cost" /
"Assign work to AI agents" + one line of body + "Learn more →") sits **below the
photo, outside it**, on white.

The site runs both grades deliberately. Sharp: these three cards, and the reply
composer at 50% sitting on a sharp cosmos field. Soft-focus: the hero's photo
corners, and the support-widget stage at 75% where a cherry-blossom branch is
thrown well out of focus so the crisp widget card can sit dead centre of it. The
rule seems to be that the photo goes soft only when the UI is centred on it and
has to win.

The caption position is not universal either: the 417px photo cards caption
**below**, while the Rules / Smart-snippets pair captions **above** (eyebrow + h2 +
subtext in a 201+53px block over the stage).

## The WHEN/THEN rules builder, and its dotted ground

```
stage          div.automate__right    588×500 @75,127
               bg #fff + inline SVG pattern
               border 1px solid rgb(241, 243, 246)
               radius 14px

dotted ground  data:image/svg+xml
               <pattern id="a" width="10" height="10" patternUnits="userSpaceOnUse">
                 <path fill="#c8cad4" d="M5.5 5.5h1v1h-1z"/>
               </pattern>
               background-repeat: repeat   background-size: auto
```

The grid is a **1×1px square dot on a 10px lattice in #c8cad4**, drawn as an SVG
`<pattern>` data URI rather than the usual stack of CSS radial-gradients. One dot,
one tile, infinitely repeating, and it costs nothing.

The rows on it:

```
drag handles   32×32 @93,{185, 234, 375, 424, 473}   bg #fff  radius 4px
dropdowns     200×35 @280,{185, 375, 424, 473}       radius 4px
chevron        inline SVG, background-size 19.5px, stroke #969ead, stroke-width 1.5

row pitch      49px within a group        (185→234, 375→424→473)
group gap     109px between WHEN and THEN (266 → 375)
```

Watched: the WHEN group reads "A conversation is / Created / Message is about…",
the THEN group reads "Assign to → Engineering team / Create a → Linear issue /
Send a → Webhook", closed by a ghost row "+ Add an action". The 49px pitch inside a
group against the 109px gap between groups is the entire information design — you
can see the two halves of the rule without a label telling you which is which.

Paired stage, to its right:

```
left   div.automate__right   588×500 @75,127    dotted SVG ground
right  div.automate__right   589×500 @776,127   fernand_flowers_1.png as background-image
gutter 113px
```

The same 500-tall stage takes a synthetic ground on one side and a photograph on
the other. That is the site's whole surface vocabulary in one row.

## The bare API list — no card at all

Confirmed, and it is the most disciplined thing on the page:

```
holder        314×379 @659,399     background none · border none · shadow none
POST chip      40×18  @679,419     color rgb(0,160,255)   bg rgb(228,245,255)
rule                               hairline under the endpoint

live row      274×35 @679,468      bg rgb(255,255,255)    opacity 1
  "200"        44×12 @689,479      color rgb(22,163,74)
  email       202×17 @741,477      color rgb(61,66,89)

dim rows      274×35 @679,572      bg transparent         opacity 0.4
              274×35 @679,607      bg transparent         opacity 0.4

row pitch     35px (468 · 503 · 538 · 572 · 607)
```

No panel, no plate, no border — the list sits straight on the page ground. The
focused row is marked **only by a white chip under it**; every other row is a flat
`opacity: 0.4` with no background. Note that it is a flat 0.4, not a graded ladder
— from a screenshot the rows look like they fade progressively, but the
measurement says two identical steps. The ladder is an illusion produced by 0.4
compounding over three different text colours.

The green `200`s stay at full opacity inside a 0.4 parent, so the status codes
still read down the column while the addresses go soft. And the list hands off:
whichever row is live, a `custom data` card on the right shows that person
(`Erlich Bachman / erlich@bachmanity.com`, then `Richard Hendricks` with
`Algorithm: Middle-Out v4.2`, `Compression ratio: 12.4:1`). Two surfaces, one
fact — the API row and the card always name the same user.

## Frost

```
blur(10px) | bg rgba(255,255,255,.72) | border 1px rgba(255,255,255,.60) | radius 20px | no shadow
blur(8px)  | bg rgba(255,255,255,.34) | border 0px                       | radius 8px
           | shadow rgba(18,55,105,.02) 0 1px 1px, rgba(18,55,105,.06) 0 0 0 1px
```

## Not choreography, but on the page

The channels strip (`div.channels__card`, a `snap-x snap-mandatory overflow-x-auto`
track 2050px wide in a 1200px window with a next-arrow) and the integrations
marquee (`translate(0 → -665px)`, logos floating on `lev-a/b/c` at
`translateY(0 → −14/−20/−10px)`) are both input- or timer-driven. The command
palette at 88% dims its own tail — "Assign to" full, then "Assign to me", "Snooze",
"Close this conversation" each lighter, cut off by the card bottom.

## Worth stealing

- **A 4px, 2% reveal at 0.75s expo-out**, entering *downward*. It registers as the
  page settling rather than as an animation.
- **Scatter-to-assemble, then breathe.** Satellites in from (30,31) / (−17,43) /
  (45,−12) at scale 0.6, hub popping from 0.82, and two rings left pulsing at
  1→1.10 and 1→1.16 as the resting state.
- **The dot grid as one SVG `<pattern>` tile** — 1px square, 10px lattice, #c8cad4.
- **49px within a group, 109px between groups.** Pitch does the labelling.
- **A list with no card.** Mark the live row with a white chip, put every other row
  at a flat 0.4, and let the status codes stay full-opacity inside it.
- **Two photo grades on purpose** — sharp when the card sits beside the photo, soft
  when the card sits on top of it.
- And: a 15-screen page can contain almost no scroll motion. Length here buys
  room, not choreography.
