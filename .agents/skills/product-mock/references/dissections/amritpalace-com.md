# amritpalace.com — a restaurant's own site

Read 2026-12-10. The live site refuses a headless agent (the dissector got a
challenge page: `system-ui`, an `lds-ring` spinner, `h1` = "amritpalace.com"),
so the numbers below come from the **stylesheet** details.so captured on
2026-09-12 — 8 of 9 sheets, 2,115 rules — plus the mechanism map for the
about-page hero. Every value is declared CSS, not a computed cascade.

This is the first site in the library that is a **restaurant's own site**
rather than a restaurant-adjacent studio. It matters because the ICP's native
voice was previously measured only on fine-dining flagships (carbone, noma),
which turn out not to be representative of the category.

## The ground and the ink

| | Value | Count |
|---|---|---|
| Ground | `--biege: #d8cbb8` | background ×22 |
| Ink | `--dark: #2c2c2c` | text ×37, background ×23 |
| Accent | `--primary: #d49653` | text ×9, background ×15 |
| Also | `#999` ×21, `#fff` ×11 | |

A **mid-warm beige**, not a cream. carbone measured `rgb(255,249,240)` and noma
`rgb(249,249,243)`; this is `#d8cbb8` — far deeper, closer to card stock than to
paper. One amber accent carries every action, and the same ink that sets the
type also serves as a full inverted band (`#2c2c2c` as a background 23 times).

## Two faces, not one

- **TT Ramillas Variable** (high-contrast serif) in **29 rules** — `h1`, `h2`, `h3`
- **Satoshi** (grotesk) as the base — `body`, `.txt_lg`, `.nav_link`

Base text: `Satoshi, Arial, sans-serif; color:#2c2c2c; background:#d8cbb8;
font-size:1vw; line-height:1; letter-spacing:-.01em; font-weight:500`.

**This is the correction to the library's "ICP's native voice" row.** carbone
runs 83% serif with no grotesk at all; a working restaurant splits the job —
serif for display, grotesk for everything you actually read. Weight 500 is the
body default, not 400.

## The display is enormous and uppercase

`.h1_hero` 16em · `.h1_hero.like_home.dark` 14em · `.h2.specific` 14em ·
`.txt_lg` 13.8em. Uppercase is set in 14 rules. Dominant tracking −.03em ×10.
Most-used sizes are the ordinary ones: 3.6em ×32, .8em ×26, 1.35em ×23.

## The signature device: the flanked display

`.flex_heading.our_story` is a **`.75fr .42fr .75fr`** grid. The first line sits
alone and centred; the second line is the centre cell, with a small caption in
each side cell on the same baseline — SINCE 1996 · STORY · IN EVERY BITE. Two
sibling rules confirm it is a system, not a one-off: `.flex_heading`
`.75fr 1.1fr .75fr` and `.flex_heading.catering_heading` `.75fr 1.7fr .75fr`.
The centre column's width is tuned per page to the length of the centre word.

The mechanism map adds the rest of the hero: the display stack, then a **small**
centred photograph far below it with a short centred paragraph under that. The
photograph is scrubbed into a full-bleed background by a GSAP Flip as the page
scrolls (`data-flip-id`, `scrub: true`). So the photo starts precious and small,
and the page earns the full-bleed version.

## Actions live in the chrome

The header carries a left link set, a centred segmented control (Restaurant /
Shop), and at the right **two actions, each paired with an amber icon tile** —
Menu and Order Now. At ≤479px the hero becomes `100svh` and a **fixed bottom
Menu/Order bar** appears. A restaurant site never makes you hunt for the action.

## Everything else

Radius **3px ×47** dominant (then 4px ×16, 2px ×10) — present but almost
invisible. Durations .4s ×24, easing `cubic-bezier(.25,.46,.45,.94)`.
Breakpoints 479 / 767 / 991. Padding scale 16 ×276, 20 ×133, 12 ×105, 8 ×77.

## What transfers

The relationships, never the hexes: a deep warm ground rather than a cream; two
faces with the serif reserved for display; uppercase display at a size no
software page would dare; the flanked caption grid; a radius small enough to
read as paper stock; and both actions carried in the chrome at every width.
