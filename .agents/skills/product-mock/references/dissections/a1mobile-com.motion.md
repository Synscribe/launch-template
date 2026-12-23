# a1mobile.com: motion and cards

Measured 23 Dec 2026 at 1440 × 900, headless. Method: frame recorder on load and on real wheel
scroll, `document.getAnimations()`, and the site's own CSS keyframes read from its stylesheets.
Everything here is CSS keyframes; there is no canvas, no video and no scroll-linked motion
except the nav.

## Hero: a still picture that is kept alive

- **No entrance.** Nothing on the hero animates in on load. The cookie card is the only thing
  that arrives (opacity 0 to 1 in about 0.15s).
- **Frame.** A 34px announcement strip, then the frame: 1384 × 810 at 28px from each side and
  28px under the strip, radius 48px, `overflow: hidden`, ground rgb(1,107,167).
- **The art is one picture**, 2592 × 810 (sky, cloud and tower painted together), pinned to the
  right edge so a narrower screen crops the left. It does not move on scroll or with the pointer.
  Sky, cloud and tower are **not** separate layers.
- **Grain.** A full-frame overlay of 0.5px grey dots (a repeating radial gradient).
- **Birds.** Ten small SVG birds, 19 to 44px wide, each made of three loops:
  - drift: `translate(0,0) scale(.95)` to `translate(1008..1267px, −378..−720px) scale(.68)`,
    linear, 16 to 29s, endless; opacity 0 → .9 at 8%, .9 until 88%, 0 at 100%. Each has a
    negative delay (−2 to −20s) so the sky is already populated on load.
  - bob: translateY −6..−10px ↔ +6..+10px, 2.8 to 5s, ease-in-out.
  - wings: each wing rotates 9° ↔ −24° (mirrored), 0.4 to 0.66s, ease-in-out.
- **Word wheel in the headline area.** A column of six 24px lines (the first repeated last) that
  steps up one line at a time: 13s loop, each line held 17% (2.2s) then moved in 3% (0.39s),
  cubic-bezier(0.4, 0, 0.2, 1).
- **Logo.** The wordmark breathes: scale 1 ↔ 1.06, 8s, ease-in-out.

## Nav

On the first 75px of scroll the strip leaves and the bar becomes a floating pill: nav width
1196 → 1040px, height 52 → 60px, top 80 → 10px. Timed, not scrubbed (done within about 0.25s
of passing 50px). Easing not measured.

## Pricing pair (the phone between two cards)

Static at this width. Light card 505 × 400 at x122, dark card 632 × 400 at x686, both radius
32px, padding 40px; the dark one has shadow 0 20px 40px rgba(16,24,40,.16). The phone
(344 × 585, screen radius about 36px) overlaps the dark card's left edge by 110px and rises
85px above it. Title 46/52px weight 600; price 112/112px; button 138 × 56 pill.
A scroll-driven "step back" (`scale .97`, `brightness(.94)`) exists in the CSS but only under
1280px wide; not seen at 1440. The torn-paper edge is part of the artwork (read from stills).

## Phone demo with tabs

One 21s loop, five tabs, 4.2s each. Paused until the block is on screen.
- Tab pill ground rgb(234,242,254) and chip rgb(44,104,208) are on for 0 to 18.6% of the
  tab's turn and fade out by 20% (0.3s).
- Inside each 4.2s turn the chat builds: question in at 0.2 to 0.6s, reply 0.9 to 1.3s,
  tick 1.5 to 1.8s, confirmation card 1.9 to 2.4s. Each rises 10px with opacity 0 to 1,
  ease-out. All leave together at 3.85 to 4.2s (back down 10px, to 0).
- The tab rail slides sideways on the same clock so the live tab stays centred.

## Business cards (carousel)

Seven cards 272 × 380, 24px apart, radius 22px, ground rgb(46,44,41), photo full-bleed, name
26/36px weight 600 white at 24px from the left and 24px from the bottom. Hover: photo
`filter` 0.3s ease-out and `scale` 0.5s cubic-bezier(0.22, 1, 0.36, 1); an arrow fades and
slides in 0.2s. **Hover target values not measured.** Arrows scroll the row; not timed.

## "Two ways" pair and the eSIM / Landline cards

Two cards 586 × 244, 24px apart, radius 32px, ground rgb(248,247,243), 1px inset hairline
rgb(224,223,217), padding 40px. Top row: number 15/20px at 56% black on the left, a white pill
tag 32px tall on the right. Title 38/44px weight 600 at y120, line 21/32px at 72% black.
Static: no loop, no entrance. The eSIM / Landline pair has the same build with a product photo
on the right; **sizes read from stills, not measured.**

## Footer

`.footer-reveal` is `position: sticky; bottom: 0; z-index: 0`, 905px tall, black. The page
above (`.site-content`, z-index 1, ground rgb(248,247,243)) has its **bottom corners rounded
121px**, so the page lifts off the footer like a card. The name is set very large and cut by
the bottom edge (stills).
