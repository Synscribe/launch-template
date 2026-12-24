# duna.com: painted scenes, feature rows and motion

Measured 23 Dec 2026 at 1440 × 900, headless. Framer site, no canvas, no video. Numbers are from
a per-frame recorder (transform, opacity, filter, box) at twelve stops, a fresh-load recording,
and computed styles.

**Headline finding: the paintings are still.** Hero, mid-page band and footer are single images
(1440 × 947, 1440 × 753 and 1440 × 879, `object-fit: cover`). No parallax, no birds or clouds
moving, no pointer reaction. The motion on this page is small and clockwork: a logo ticker, a
testimonial that changes every 4 s, and feature lists that step every 4 s.

## 1. Hero and footer scenes

- Hero image 1440 × 804 behind the nav, fading to white at its foot; the heading (centred, about
  60px) starts at y 528, so the words sit on the white under the painting.
- Load: the painting fades 0 → 1 over about 1.6 s. Heading block, sub line and button each go
  `translateY(16px) → 0` with opacity 0 → 1 in about **0.85 to 0.95 s**, ease-out; heading
  starts at about .26 s, sub line and button at about .5 s. Cookie note: 10px, .58 s.
- Footer: teal ground `#4a8591`-ish with link columns, over a painting 1440 × 680 at the bottom.
- Below the hero there are **no scroll entrances** at all: sections are simply there.

## 2. The band with floating pills

- Full-bleed painting, 1440 × 740. Centred: a frosted label (167 × 36, white at 10%,
  `backdrop-filter: blur(10px)`, 16px white text), the heading, two lines of text, a white pill
  button (154 × 44).
- **Eight white pills** (white at 90%, radius 999, 30px tall, padding 6/12/6/10, 13px text in
  `rgb(27, 6, 36)`, a small dot before the text), four each side, mirrored:
  left at (144,130) (264,196) (96,540) (240,610); right at (1131,130) (1030,196) (1238,540)
  (1044,610), measured from the band's top-left.
- They **do not move** and do not react to the pointer. Their effect is placement only.

## 3. Feature rows (three of them, alternating sides)

- Header: small pill label, heading 44/48, grey line 20/28, and an "Explore" pill button
  (108 × 42) at the far right.
- Body 1120 × 496: a **picture box 496 × 496, r8** on one side and a **list 496 wide** on the
  other, 128px apart.
- List rows: closed 60px, open 116px, 4px apart, padding 16; icon 28px, title 20/28 in
  `rgb(26, 24, 22)`, body 16/24 in `rgb(41, 36, 33)` shown only when open. The open row has a
  ground `rgb(237, 236, 231)`, r8.
- **Autoplay: a new row opens every 4.0 s** (switches logged at 1.00, 5.14, 9.16 and 13.00 s).
  The change takes about **0.4 s**: the row's height, the ground's opacity and the body text's
  opacity all move together, ease-out. In 15 s it cycled three rows (3 → 1 → 2 → 3 → 1); the
  fourth was not seen to open by itself.
- The picture box holds one still PNG per row, stacked; the incoming one cross-fades in about
  **0.28 s**. **The "wheel of rows" inside the picture is a still image**: the blur and fade of
  the far rows are painted in, nothing scrolls.

## 4. Testimonial with a logo row

- Card 1120 × 460: quote side 640 wide on `rgb(247, 247, 245)`, portrait 480 × 460 on
  `rgb(223, 220, 213)`. Quote 32/38.4, name and role small below.
- Six logos above it; the current one is at opacity 1 and the rest at **.3**.
- **Every 4.0 s** the card changes. The old one is cut, not faded. The new quote comes in
  **word by word: opacity 0 → 1, blur 2px → 0, translateY 4px → 0**, each word about .5 s,
  about **20 ms apart**; the portrait fades in over about .6 s, starting about .3 s later.
  Logos cross-fade between .3 and 1 over about .7 s.

## 5. Other parts

- Logo ticker under the hero: one row, moving left at about **21px per second**, endless.
- Stat figures ("10.6x", "4.8x", "37%"): **still**, no count.
- Customer story cards: three across, 360 wide; picture 360 × 277, r8 (a flat colour gradient
  with the customer's logo in white), then a title 22/26.4 and a small grey line. No hover
  change was recorded.
- Buttons: the white pill goes to 80% white on hover in about .14 s. "Explore" widens by 4px and
  goes to opacity .8 in about .34 s.
- Nav: the button darkens from 81% to solid as the page leaves the hero.

## Not measured

Easing curves (Framer springs; durations are from frame logs), whether the fourth list row ever
opens by itself, the ticker's exact loop, phone width, and reduced-motion behaviour.
