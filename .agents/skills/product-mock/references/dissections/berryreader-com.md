# berryreader.com — Berry e-reader (siteinspire pick, 2026-12-08)

Measured 2026-12-08, `dissect-site.sh`. Raw: `berryreader-com.json`.
Found via siteinspire front page (founder-sent source). A product marketing
site that is editorial-calm instead of SaaS-shaped — the closest measured
model for "clean but not AI-template".

## The one big idea: a tinted single ground

Body ground is **`rgb(211,216,209)`** — a sage-grey, not white, and the WHOLE
page sits on it. No alternating section blocks anywhere; the colour-world is
established by tinting the one continuous ground. (This is the measured answer
to "I want a colour world but not alternate coloured blocks.")

## Type

- H1 **Literata 300 at 72px / 74.88 line / −2.52px (−0.035em)**, ink
  `rgb(47,50,47)` — a *light-weight serif display* over a **system sans body**
  (-apple-system ×150 nodes vs Literata ×20). The serif appears only at
  display sizes; reading text is the platform face at 17px (×83).
- Weights: 400 ×149, 300 ×11, 600 ×11 — the 300 is reserved for display.
- Note: a 300-weight *serif* display at 72px reads fine — the harness house
  rule bans light **sans** display, and Berry is the measured example of why
  the rule says sans.

## Colour

- Ink `rgb(47,50,47)` ×104 (green-black, tinted toward the ground), secondary
  `rgb(110,114,109)` ×54. Five text colours total, all in the ground's family.

## Rhythm

- **160px/160px on seven consecutive sections** (one 140, one 40/60 near the
  top). The cleanest quantised rhythm measured since titan's 168.

## Surfaces

- Phone device: bg `rgb(29,31,29)` (near-black tinted to the ground, not pure
  black), **`inset 0 0 0 1px rgba(255,255,255,.06)`** rim + two-layer drop
  `rgba(30,34,30,.45) 0 40px 80px -30px` + `rgba(30,34,30,.35) 0 18px 30px
  -18px` — textbook library shadow construction (y≈.5×blur, negative spread,
  tinted not grey, dark surface takes the white inset rim).
- Peer phones share radii exactly (59.36 at 336w, 49.44 at 271w — radius
  scales with the device, siblings identical).

## Motion

- ONE loop: `drift 90s ease-in-out` translating −60px/30px — weather-speed,
  the grida exception class. Zero scroll reveals (0 of 64), zero will-change,
  one 1.6s opacity transition. The page is almost entirely still.

## Read for Altair

Transfers: tinted-single-ground as the colour mechanism; light serif display
over system/sans body; 160-unit rhythm; near-black-tinted pane with inset rim.
Does not transfer: Berry's hexes, Literata itself, the phone chassis.
