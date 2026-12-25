# Seven sites, sections and hero layouts (measured 23 Dec 2026)

Live pages at 1440 x 900, headless, wheel-scrolled. Built as specimens 26 to 33 on the section
bench (`artifacts/section-library/index.html`). Corridor's hero arc and footer, and Sphere's
rolling figures, are in `corridor-sphere.sections.md`.

## Bond (https://www.bondapp.io/) — Tailwind, no scroll motion at all

Hero (specimen 30):
- Page `rgb(40,30,21)`. Photo layer 1068px tall, `background-size: max(100%, 1500px)`,
  `background-position: 50% 158.4px`.
- Veil over it: `linear-gradient(rgb(40,30,21) 0, same 158.4px, .45 at 318.4px, 0 at 42%,
  0 at 64%, .55 at 84%, solid 100%)` plus a wash `rgba(150,75,35,.12)` to 80%.
- Two pills 12/16px at y 116, fill `rgb(48,38,29)`. H1 76/76px, -2.432px, weight 400, serif
  ("season"), `rgb(236,236,226)`, 860px wide at y 162. Paragraph Inter 20/31px, 640px wide at
  y 330, 75%. Button 211 x 48, white pill, 15px weight 500, y 420. Small line 13px at 50%, y 480.
- `#hero-screen`: live DOM, 940 x 560 at x 250, y 548. `border-radius: 18px 18px 0 0`, border
  1px black 10%, fill `#fbf9f6`, shadow `0 30px 80px -30px rgba(0,0,0,.6)`,
  `mask-image: linear-gradient(#000 52%, transparent 84%)`,
  `filter: brightness(.93) saturate(.94) sepia(.06)`.
- Tracked every 250px of scroll: the screen only scrolls with the page. No entrance animation
  either (running animations on load: a 60s logo marquee and a few 300ms fades inside the screen).

Glow seam (specimen 26), the light "How it works" section:
- Section 701px, padding 165px, fill `rgb(244,240,234)`. One absolutely placed layer with eight
  backgrounds, `no-repeat`: four sized `100% 360px` at the top, four sized `100% 340px` at the foot.
- Top strip, front to back: `radial-gradient(190% 130% at 50% 112%, cream 0, cream 56%,
  cream .9 at 60%, rgba(236,216,198,.62) 64.5%, rgba(220,168,128,.34) 69%, rgba(170,102,62,.12) 74%,
  rgba(40,30,21,0) 80%)`; two side glows `radial-gradient(38% 75% at 0% 82%` and `at 100% 82%`,
  `rgba(214,128,78,.6)`, `rgba(190,108,62,.25) 45%`, clear at 75%; base
  `linear-gradient(rgb(40,30,21), rgb(45,33,24) 50%, rgb(51,36,26))`.
- Foot strip: the same, mirrored (`at 50% -12%`, side glows at 18%, strength .5 and .2).
- The second light section (1070px) uses the identical layer.

## Plasma (https://www.plasma.org/)

Hero and the section after it (specimen 27). Nothing is pinned.
- Hero 900px: a looping video (`hero-loop.mp4`), a veil at 32% of near-black, and
  `linear-gradient(near-black 10% at 0, clear at 62%, rgb(5,6,6) at 100%)`.
- H1 80/80px, -3.2px, weight 300, serif ("arizona"), second line italic, y 292. Line 18/26px,
  604px wide, 80%, y 478. Buttons 194 x 56, 12px apart, y 552. Logo row at y 734.
- Scroll 0 / 100 / 200 / 300 / 400 / 500 / 600px:
  headline block `translateY` 0 / -14 / -28 / -42 / -56 / -70 / -80 (then holds), opacity
  1 / .97 / .75 / .43 / .14 / 0 / 0; logo row y 0 / -10 / -20 / -30 / -40 / -50 / -56, opacity
  1 / .99 / .86 / .62 / .34 / .11 / 0.
- Next section (`#card`, 900px, `rgb(5,6,6)`): H2 48/52px, -1.44px, 472px wide at x 120. Its
  opacity 0 / .13 / .60 / .98 / 1 and y 24 / 21 / 9.5 / 0.5 / 0 over the same first 400px.
- Phone: screen 402 x 874, radius 60px, at x 683; frame image 450 x 920. It runs ahead of the
  page by 0 / 0 / 0 / 11 / 29 / 45 / 48 / 48px at 0 ... 700px. A second phone showing the card
  stands behind it at x 961.
- Further down, not built: a full-bleed photo per section; the metal card shown alone on a
  plinth under "Platinum" (a rendered image or film, no mechanism to copy).

Personal page (https://www.plasma.org/personal) (specimen 33). No scroll motion.
- Hero 900px, `linear-gradient(rgb(16,23,19) 25%, white 9% at 100%)`. H1 64/64px, -2.048px,
  weight 300, y 200. Line 18/26px, 530px wide, 60%, y 352. Buttons 56px tall (149 and 218 wide),
  y 444.
- Phone: screen 320 x 696, radius 60px, at x 560, y 580; frame image 358 x 732 at 541,562. The
  next section (`rgb(242,242,242)`) starts at 900px, so 320px of the screen is in the hero and
  376px hangs below. That section's H2 is at y 1323.

## Corridor (https://corridoradvisors.com/), the feature rows (specimen 28)

- Row 1296 x 660 at x 72. Text column 510px: H3 PT Serif 42/44px, -0.84px; list 20/30px with a
  36px indent, rows 38px, 16px apart; quote 18/28px `rgb(82,80,67)`, 420px wide; name Roboto
  17/22px weight 500, role 15/20px `rgb(158,157,144)`.
- Card 746 x 660, radius 24px, one painted illustration (a JPG). Rows alternate sides.
- Bubbles: fill `rgb(252,250,242)`, radius 36px, `box-shadow: 0 8px 30px rgba(0,0,0,.12)`,
  padding 16 18 16 16. Question 400 x 150 at 239,138 in the card. Typing 125 x 66 at 108,327.
  Answer 440 x 220 at 107,304. Avatar 40px. Name Roboto 15/18px weight 500 (`rgb(217,112,64)`
  customer, `rgb(116,167,86)` company). Text PT Serif 16/22px. File pill 157 x 40, border
  `rgb(230,228,216)`. Steps box 354 x 110, radius 17px, padding 14 16; rows 20px tall, 30px apart;
  labels Roboto 14/18px; day labels 12/14px weight 500.
- Timing, sampled every 100ms and three loops timed: loop 9.7s. Question 0s; typing +1.0s; answer
  +2.1s; typing gone +2.25s; ticks +2.7 / +3.2 / +3.8s; all out +8.85s; 0.85s empty.
  Pop: scale .9 to about 1.005 to 1 with opacity 0 to 1, about 300ms. Tick: 0 to 1.25 to 1. Label
  opacity .35 to 1. Day label 0 to 1 about 200ms after its tick.

## Walton Family Foundation (https://opportunity.waltonfamilyfoundation.org/) — Lenis

Page 39,289px. Two pinned sections: 6300px from 7771 and 3600px from 14379.

The portrait section, 14379 to 17979 (specimen 29). Pinned 2700px.
- Frame 449 x 679 at 496,110 (centred). It arrives 11% larger and settles as it pins.
- Photo inside: `matrix(1.2,0,0,1.2,0,67.9)` until about 450px, then a straight line to
  `matrix(1.3,0,0,1.3,0,-203.8)` at 2700px.
- Second photo: a window translated `y 679.4` holding the photo translated `-679.4`. Both go to 0
  in a straight line between 900 and 1800px (75.5px per 100px). The second photo carries the
  same drift, offset by 135.9px.
- Captions: left at x 101 (310 wide), right at x 1039, both at y 386. Figure Mona Sans 47px with
  one italic word in the serif; lines Serrif 21.9/35px. The first is visible from the first
  100px; they swap between 1300 and 1400px; the second leaves at 2700px. Words reveal one by one
  (not timed).
- Chart: a canvas 401 x 631 inside the frame, so no values can be read. From stills: a thin white
  ring about 336px across, centred on the frame; an arc with a white dot at each end opens to the
  figure's share; a yellow pill `rgb(231,231,43)` holds the figure at the centre.

The first pinned section, 7771 to 14071, not built: a framed photo grows to the full screen, a
figure and a ring chart are drawn on it, the next full-screen photo wipes up from the bottom with
its own chart (three chapters), and it closes with a paper-coloured window opening in the middle.
It is specimen 29 at full bleed.

## Sphere (https://www.getsphere.com/)

Home hero (specimen 31): white, section 961px. H1 72/72px, -1.296px, weight 300, serif
("cambon"), two centred lines from y 119. Paragraph 20/26px ("cofoGothic"), 480px wide at y 287.
Button label 16px at y 385 (black pill; box not read). Eight logos 32px tall at y 863.

Input-tax hero (specimen 32): label 14px `rgb(86,86,86)` at 100,151. H1 60/64.8px, -1.08px,
weight 300, 716px wide at 60,198. Paragraph 20/26px, 335px wide at 923,224, 60%; it ends level
with the H1 at y 328. Button labels 16px at y 374 (x 80 and x 239). A panel with 60px margins
starts about 486px down (from stills).

Not measured: the white and black bento sections. Their tiles are films that did not load in the
headless browser, so only empty boxes could be seen. Headings there are 60/64.8px and 40px; tile
titles 24px. Look again in a browser that plays the films before building them.
