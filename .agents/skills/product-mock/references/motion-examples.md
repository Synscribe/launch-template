# Motion examples: what is there and what we may use

Source: [motion.dev/examples](https://motion.dev/examples), the example library of Motion
(the animation library this template already ships as `framer-motion`). Read on 23 Dec 2026.

**What was and was not checked.** The index and 60 example pages were opened; titles,
descriptions and the free / paid mark were read. **No demo was played or timed and no source
was read.** Before one is used, open its demo, measure it on the page
(`micro-ui/references/motion-contract.md`), and write the numbers here.

## Size and licence

- 559 entries, about 300 distinct examples (most exist for React, JavaScript and Vue).
- Categories with counts: Basics 112, Text 55, Carousel 30, Radix 30, Gallery 28, Cursor 26,
  Loading 26, Page transitions 26, 3D 22, Interactions 21, Buttons 19, FX 19, Ticker 18,
  Scroll 16, Navigation 15, Base UI 13, Experimental 13, Layout animations 12, Dialog 11,
  Lists 11, View 11, Forms 9, Overlays 5, Clerk 4, Game UI 2, Heros 2, Lenis 2.
- **Most are Motion+ (paid, one payment).** Of the 60 opened, 46 were Motion+. Their demos run
  for anyone; their source is locked. Several whole components exist only in Motion+:
  `Ticker`, `Carousel`, `Cursor`, `AnimateNumber`, `ScrambleText`, `Typewriter`, `splitText`,
  the `Curtains` page transitions and `FX`.
- The Motion library itself is MIT and already in the template. A paid example is a recipe,
  not a dependency.

**Rule, the same as for Annnimate:** a paid example is not cloned from its source. Watch the
demo, measure it like any live site, and build it ourselves on a bench with the free Motion
API, or buy Motion+ first. The founder decides on buying.

## The ones that matter on a launch page

"Have" means a bench or catalogue already covers the same mechanism; use that one.

| Place on the page | Example | Free? | Have |
|---|---|---|---|
| Hero headline | Split text, Split text mask reveal | paid | Spell `slide-up-text`, `blur-reveal`; hero bench 02, 03 |
| Hero headline, changing word | Typewriter (natural typing is free), Scramble text | mostly paid | hero bench 42; Annnimate `rotating-words`, `dual-scramble` |
| Hero | OSS Hero (staggered spring entrance), Scroll Zoom Hero | paid | hero bench 01 to 04 |
| Leaving the hero | Scroll Image Reveal (tilted window opens to full frame) | paid | hero bench 18, 39 are close; **the tilt is new** |
| A paragraph that opens a section | **Scroll word reveal** (words sharpen out of a blur across a scroll range) | **free** | hero bench 35 |
| A list of big words | Scroll highlight (the middle line lights, the rest blur back) | paid | how bench 25 is close; **new as a statement block** |
| Editorial band | Scroll Text Lines (lines slide sideways at different speeds) | paid | **new** |
| How it works | **Scroll Horizontal Gallery** (sticky, sideways on scroll) | **free** | how bench 10 |
| Stats | Number counter, Number trend, Unit switcher (`AnimateNumber`) | paid | stats bench 07, 17, 51 |
| Logos, social proof | Ticker, Ticker: Scroll, Ticker: Text hover effect | paid | Spell `marquee` (not assessed) |
| Feature cards | Tilt card, Physical stagger (delay by distance), Bobble hover, Line graph | paid | features bench 13, 15; **physical stagger is new** |
| Testimonials, galleries | Carousel set (16), Card stack | paid | features bench 12, 55 |
| Pricing | Smooth Tabs (demo free, source paid), Accordion (free) | mixed | Annnimate accordion, pricing toggle |
| Header | **Hide header on scroll down** (free), Mega Menu (paid) | mixed | nav bench |
| Between sections or pages | Curtains: wipe, stagger wipe, pixels, iris, shutter, doors (13) | paid | seams bench 05, 06 |
| Footer | Footer reveal (sticky under-page footer, wordmark rises) | paid | footer bench 03, 05 |
| Buttons | **Rolling text button** (free), staggered version (paid), Copy button (paid) | mixed | footer bench arrow roll; **the label roll is new** |
| Pointer | Cursor set (26), Magnetic filings, **Conic gradient pointer** (free) | mostly paid | surfaces bench 47 |
| Drawn line or mark | **Path drawing** (free), Infinitely looping path | mixed | stats bench 29 |
| Smooth scroll | **Lenis smooth scroll** driven by Motion's frame loop (free) | free | none; note the contract before adding Lenis |

Not for a launch page: Radix / Base UI / Clerk wrappers, Game UI, the 3D and vgpu sets, most
of Basics (API lessons), drag and pinch gestures, iOS imitations.

## How one gets onto a page

Same four fixes as `text-animations.md`: import from `framer-motion`, respect reduced motion,
stay visible without JavaScript, take colour and timing from the client's design book. One
moving text effect per screen.

## Next

The five marked **new** are the candidates for bench specimens. None is built.
