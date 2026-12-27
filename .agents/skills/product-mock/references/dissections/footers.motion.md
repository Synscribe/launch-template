# Footer motion: what the eight reference footers do

Measured 23 Dec 2026 at 1440 × 900, headless, with a real wheel and a real pointer. Method: stop
just above the footer, record transform, opacity, clip, filter and position of every footer
element on every frame while wheeling down 40px at a time, then list running animations, then
hover sample links and compare computed styles before and after.

**Five of the eight have no entrance motion.** Baseten, Mitra, 39BC, Baba and Otter are still;
only their links answer the pointer. Do not add an entrance to those types and call it measured.

| Footer | On the way in | Under the pointer |
|---|---|---|
| baseten.co | none | link opacity 1 → .6, 0.2s |
| getmitra.com | none | link colour to 50%, 0.4s cubic-bezier(0.44, 0, 0.56, 1) |
| good-fella.com | see below | link text cleared and retyped, about 115ms a letter, repeats after about 0.5s |
| getnudge.info | see below | link colour rgb(111,108,91) → rgb(38,37,30), 0.15s cubic-bezier(0.4, 0, 0.2, 1) |
| joinarlo.com | see below | link colour → rgb(0,182,132), instant; arrow roll 0.3s cubic-bezier(0.215, 0.61, 0.355, 1); social marks scale 1.05 |
| 39-bc.com | none | link opacity 1 → .6, 0.3s cubic-bezier(0.4, 0, 0.2, 1) |
| baba.com | none | link colour to 70% white, social ground 12% → 20% white, logo to 80%, 0.15s cubic-bezier(0.4, 0, 0.2, 1) |
| withotter.com | none | button ground → rgb(251,211,182), text → rgb(0,55,62), 0.3s cubic-bezier(0.165, 0.84, 0.44, 1) |

## Good Fella: out from under the page

- The footer is one screen tall (900px). Over the 900px of scroll in which it enters, it moves
  from translateY(−180px) to 0 and its top row goes from opacity 0 to 1. Both are linear in
  scroll: −167.9 / .07 at 60px, −95.9 / .47 at 420px, −11.9 / .93 at 840px.
- The name is an SVG of nine letter groups in a clipped box, at opacity .1. Each letter runs
  `translateY(110%) → 0`, 1.4s cubic-bezier(0.16, 1, 0.3, 1), delays 0 to 0.4s in steps of 0.05s.
  It fires once, when the footer's top edge first shows, so a slow reader never sees it.
- Two 8px status squares pulse: opacity 1 → .4 → 1, 2s ease-in-out, endless.
- Seen, not measured: the sign-off lines rise out of a mask; the subscribe arrow box widens from
  40 to 76px on hover.

## Nudge: a foot with depth

- The logo and the legal row each go translateY(20px) → 0 with opacity 0 → 1 as they come into
  view. About 0.5s, read from the frame log; the easing is not measured.
- The trees are one 900 × 379 picture used four times, at x −300 / 300 / 1000 / 1140 and tops
  120 / 100 / 80 / 100. Over the last 410px of scroll: the second goes −110 → −29.9px
  (0.195 per px), the third −100 → +37.9px (0.336 per px), the first and fourth 0 → +21.9px
  (0.078 per px) starting about 130px later.

## Arlo: the curtain

- The footer's wrapper is `position: sticky; bottom: 0; z-index: 0`, and the page's `main` above
  it has `z-index: 1`. The footer's top stays at 167px on screen while the page's bottom edge
  travels up over it. Nothing inside the footer moves.
- Link arrow: an 8px clipped box with two arrows. The old one goes 0 → −10px and fades out, the
  new one comes from +10px and fades in.
