# The CTA banner

The page template asks for the primary action three times: in the hero, once mid-page after
the walkthrough, and as the last section (`homepage-spine.md`, the CTA law). The mid-page and
closing ones are a **banner**. This file is the banner's shape and the measured ways to make
it more than a box. Bench: `artifacts/section-library/cta.html` (port 3064), specimens 58–62.

## The house shape — do not change it

Measured on our own two live sites on 23 Dec 2026.

| | trykuote.com | folkfold.com |
|---|---|---|
| Banner | 1016 × 199, radius 26, padding 64 / 40 | 1238 × 300, radius 24 |
| Ground | a baked photo with a scrim | a rasterised picture in the brand colour |
| Left | headline (h3) and one line | two-line headline, second part italic, and one line |
| Right | one "Book a demo" button | one "Book a demo" button |
| Link | the whole banner, to `/contact` | the whole banner, to `/contact` |
| On the page | 3 times (mid, mid, close) | 2 times (mid, close) |
| Motion | none seen | the headline arrives word by word |

The rules that follow from it:

- A rounded banner **inside the page width**, never full-bleed.
- A headline, **one** line under it, **one** button. No second button, no form.
- The **whole banner is the link**. The button inside is a `span`, not a second link.
- The action is the page's primary action ("Book a demo", "Get started"). A banner whose
  action is "Contact us" is a studio pattern, not ours.
- The same banner serves both places. Mid-page it is shorter (about 200–360 tall); at the
  close it may be taller. Each bench specimen has both sizes.
- Each use carries its own headline, written for what the reader has just seen.

## What makes it interesting — the three on the bench

| # | Name | What happens | Use when | Source |
|---|---|---|---|---|
| 58 | The button is the bottom edge | The banner's bottom edge is a full-width dark bar. On hover it slides one square to the right and the arrow swaps ends | Any client. The plainest and the strongest ask | effortel.com, measured live |
| 59 | A wheel of tools steps round beside the copy | Tool logos step round the product's mark every 2.2s; a line under the button names the one just connected | The client has real integrations to show, four or more | antimetal.com, from a recording (section since removed) |
| 60 | Pieces of the product crowd in from both edges | A chain of pieces drifts in along an oval and turns slowly; **what rides it is a slot** — UI pieces, pages, logos or photos — filled with whatever the product really makes | The client has real pieces to show (UI, pages, logos or photos) | inkgames.com/inkpay, from a recording (page since removed) |

| 62 | The page lifts off the closing scene | The last section is a rounded card that rides up to uncover the ask, the footer links and a giant sideways line | Closing only. It is the footer as well, so skip the footer bench | a screen recording sent by Jaz (no source link) |

Picking: one specimen per page, used for the closing banner and, in its mid size, for the
mid-page one. If the client has no integrations and no UI pieces to show, take 58.

What each leaves unmeasured is in the specimen's warning and the bench's provenance table.

## Parts that fit inside the banner

- Button motion and animated borders: `magic-ui.md` (MIT).
- A pointer arrow, a proof line under the button, a "pick a time" animation:
  `framer-university.md` (watch the demo, build our own).
- A living ground behind the copy: surfaces bench, 43–47.

One moving thing per banner. A stepping wheel and a shimmering button together is two.

## References that were looked at and not taken

Details search, 23 Dec 2026. Fun, but studio contact blocks rather than SaaS asks: a single
giant 3D button (danielsun.space), a pile of stickers under the cursor (gethyped.nl), a giant
word with an email card over it (kometatype.com), echoing giant letters
(pensatori-irrazionali.com), a striped pill as the whole section (matvoyce.tv), a ticket
that skews (doubleplay.studio). Candidates not yet built: a ruled one-line row for mid-page
(polar.sh), a product screen rising from the bottom edge (shotbase.com), lines converging on
the product mark (autorouter.com).

## Not done

- `pick-sections.sh` does not pick a CTA yet.
- No gate checks that a built page used a bench CTA.
- The banners were checked headless at 1440 wide; the page does not overflow at 390, but the
  banners' own phone layouts are not designed.
