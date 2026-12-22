# Corridor rising arc and Sphere rolling figures

Measured 22 Dec 2026 on the live pages at 1440 x 900, from two recordings the founder sent.
Both are built on the section bench (`artifacts/section-library`, specimens 16 and 17).

## Corridor: rising arc under a photo hero

Source: https://corridoradvisors.com/ (Framer). Details reference `corridoradvisors-08771e`.

- The hero section is 1100px tall on a 900px screen. Its last 900px hold a wrapper with
  `perspective: 1400px; perspective-origin: 50% 100%`.
- Inside it, a 480px box sits on the hero's bottom edge with `transform-origin: 50% 100%`.
  Scroll drives `rotateX` from 72deg to 0deg and `scaleY` from 1 to 1.15, both linear over
  the first 700px of scroll (read every 50px). A spring smooths it; it settles about 1s
  after a jump. The spring constants were not read.
- The box holds three half-ellipses (`border-radius: 50% 50% 0 0 / 100% 100% 0 0`), centred:

| Layer | Width | Height | Colour | Opacity | Blur |
| --- | --- | --- | --- | --- | --- |
| Outer glow | max(164%, 1200px) | 100% | rgb(91,167,86) | 0.9 | 70px |
| Inner glow | max(152%, 1100px) | 90% | rgb(167,145,86) | 0.6 | 55px |
| Dome | max(140%, 1000px) | 80% + 80px, bottom -80px | rgb(235,234,229), the next section | 1 | 28px |

- The dome is clipped 80px above its own foot, which is the hero's bottom edge, so its
  blur never shows below the seam.
- The same device is used again near the foot of the page with blue glows.

## Sphere: rolling figures with a stem chart

Source: https://www.getsphere.com/about-us. Details reference `getsphere-3d8f4c`.

- Each digit is a one-digit-high slot with `overflow-y: clip` and a strip of four digits;
  the last is the real one. Strips alternate: one enters from above (-100% to 300%), the
  next from below (100% to -300%).
- Each strip: 1000ms, the next digit 100ms later, a sampled `linear()` ease-in-out curve
  (cubic-bezier(.65,0,.35,1) is a close match, not the source's own).
- The unit after the digits ("M", "+") scales 0 to 1 in about 400ms.
- Chart: 15 stems, 2px wide, heights 10,10,25,66,66,66,105,66,135,135,133,176,176,222,338px,
  each with an 8 x 22px cap, spread across 614px. Each rises from below (translateY 100% to 0)
  in about 300ms, about 60ms apart. Grey rgb(65,68,65).
- Light: a green overlay (rgb(153,255,75)) on each stem fades in and out, 500ms ease-in-out,
  delay 450ms + 60ms per stem. It stays on the last stem.
- Type: 92px main figure, 68px side figures, weight 300, serif (Cambon). Labels 16px.
- Layout: 1094px container; main panel up to 710px, 24px gap, side column with two figures.
  Panels are marked by 24 x 2px ticks at their corners, not by boxes.

## Three more hero handovers (measured 22 Dec 2026, live pages, 1440 x 900)

Bench specimens 18, 19 and 20. Chosen by the founder from a Details search.

### Neutomni: panel grows to take over (https://neutomni.com/, Webflow + GSAP ScrollTrigger + Lenis)

- `.video_wrap` box: 576 x 360 at (432, 670) at scroll 0; 941 x 588 at 199px; 1323 x 827 at
  399px; 1440 x 900 at (0, 0) by 600px. Two readings put the end of the growth near 470px.
- Hero is fixed until about 1400px of scroll, then the panel scrolls away with the page.
- Wordmark: 1400 x 230 at 0, 650 x 107 at 199px, 140 x 23 at 399px (becomes the nav logo).
- The sentence (`h1`, 457px wide at x 720, y 400) does not move; the panel covers it.

### Saapro: mark floods the screen (https://www.saapro.ae/, Webflow + GSAP ScrollTrigger)

- `.green-circles`: four 81px dots in a 161px square at the centre of the hero. Unchanged to
  180px of scroll, then 337 / 534 / 749 / 976 / 1211 / 1450 / 1687 / 1918 / 2138px wide at
  240 ... 720px, scaled about its centre.
- `.dark-green-overlay-top`: opacity 0 to 540px, 0.26 at 600, 0.63 at 660, 1 at 720.
- Hero pinned for 720px. The next section's text then fills in word by word (not built).

### Delta Cafes: hero melts into the next colour (https://deltacafes.com/en/sustainability, Lenis)

- `.transition-fade` (solid, full screen): opacity 0 / 0.07 / 0.55 / 0.95 / 1 at
  0 / 200 / 400 / 600 / 800px of scroll.
- `.transition-grad` (bottom band): 106 / 161 / 542 / 864 / 900px tall at the same points;
  opacity 0, 0.78, then 1.
- `.bg-container` (the picture): 1656px wide at 0, 1626 at 400, 1554 at 600, 1476 at 800,
  1440 by 1200 (scale 1.15 to 1).
- `.header-title` stays at y 180 and is hidden at 800px; the hero is pinned to about 900px.

## Corridor footer: the arc flipped (measured 22 Dec 2026)

- Same component as the hero arc inside a wrapper with `transform: scaleY(-1)`. Box 800px tall
  (hero: 480px) in a 1300px region that starts 500px above the closing section (1350px tall).
- `rotateX` 65.5 / 55.3 / 43.3 / 31.2 / 19.4 / 7.2 / 0.2deg at 8600 ... 9500px of page scroll,
  every 150px; `scaleY` 1.014 to 1.15 over the same span. About 990px in all.
- Glows rgb(26,205,221) and rgb(127,216,224); dome rgb(235,234,229).
- The lower 820px of the section is an 8s looping video (clouds, birds), masked
  `linear-gradient(transparent 10%, black 25%)`. Headline 480px into the section.
- Footer card: 1280 x 171 at x 80, 24px above the page bottom, radius 12px,
  `box-shadow: 0 4px 4px rgba(0,0,0,.15)`, ground rgb(235,234,229).

## Ponder: pinned list with a changing picture (https://ponder.ai/, measured 22 Dec 2026)

- "How Ponder works" section 6750px. Left: `.sticky_left` 558 x 839 at x 100, `position: sticky; top: 61px`.
- Right: `.right_visuals` 682px wide. Four `.visual_step`, each sticky and 900px tall, in
  parents of 1350 / 1800 / 2250 / 1350px. So each picture is pinned for 450 / 900 / 1350 / 450px.
- List rows: titles 17.28px, descriptions 12.96px at 70% white. Active row 86px tall with its
  description shown; others 45px at opacity 0.6. The active row changes when its block reaches the top.
- Step indicators: four numbered rings 131px apart, 769px below the top of the sticky column.
- Not read: the list's transition time, and how the rings fill.
