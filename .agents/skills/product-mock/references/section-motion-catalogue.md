# Section motion catalogue — studied, not guessed

Studied section references — **features/solution**, **social-proof**, and **CTA** —
each studied for its **actual animation** (watch-skill for feel + `mechanism.json`/source
for exact easing), not just its layout. Build a section by picking from the matching
table below, then match the listed motion exactly (see `[[section-build]]` → "Study the
animation"). Grouped by section type: features first, then social-proof, then CTA.

Legend — **scroll kind:** `none` · `entry-reveal` (one-shot on enter, allowed) ·
`scroll-linked` (state tracks scroll, native, allowed) · `scroll-jack` (pinned +
scrubbed — allowed only when built well, rule 11 update).

| Reference | Section | Scroll kind | The motion, exactly | Use when |
|---|---|---|---|---|
| **Polar** (polar.sh) | 3 diagram cards | entry-reveal | Section fades in **once** on entry: IntersectionObserver, −12% root margin, opacity 0→1 over **1000ms cubic-bezier(0,0,.2,1)**, observer disconnects after first hit. Diagrams **static**. Stagger children. | Quiet, editorial, concept-first. Fine-line diagrams. |
| **Gumloop** (gumloop.com) | sticky rail + product panels | scroll-linked | Rail selects the panel whose center is nearest **40% vh** (discrete snap, rAF-coalesced). Active item: description grid 0fr→1fr + opacity **250ms cubic-bezier(.25,.46,.45,.94)**; background + active-mockup shadow **200ms ease-out**; label color 200ms. Click → suspend scroll-select 700ms, smooth-scroll to panel top−160px, press scales to 0.96. | Product-UI-led, proof-first. Shows the real app. |
| **Interfere** (interfere.com) | logo marquee (under-fold) | none (loop) | Two duplicated tracks translate 0→−50%, **30s linear infinite**, hover does NOT pause, mask-faded edges. Entrance: translateY(20%)+blur(10px)+opacity0 → settle, **800ms cubic-bezier(.25,.1,.25,1) after 1s delay**. | Quiet trusted-by / integrations strip. |
| **Ponder** (ponder.ai) | step-list + per-step scene | scroll-jack | Lenis + pinned ScrollTrigger sticky sequence; scenes staged over 1.5–2vh each, q=min(1,progress/.62). Click path exists (0.8s power2.out). | Only if you WANT a built-well scroll-jack; else take the structure, drive by entry-reveal/click. |

| **Calendly** (calendly.com) | sticky illustration + feature rows | scroll-linked | Heading + 580px illustration panel **sticky**; 6 rows scroll past. Active row = min abs(row.top − (heading.bottom+20px)); active opacity **1**, inactive **0.2**, transition **150ms**. Rive illustration crossfade **300ms** (default ease), plays only while selected AND ≥0.8 visible. Click scrolls row into place (smooth). Mobile: nearest 40% vh; reduced-motion = still images. | Premium product-UI-led, one animated illustration per feature. |
| **ToDesktop** (todesktop.com) | 4-card grid, self-playing | none (autonomous, visibility-gated) | Each card runs its OWN loop, gated by IntersectionObserver — CSS timeline **removed** off-screen, never scrubbed. Build cycle: panel **.9s cubic-bezier(.6,.6,0,1)**, progress **3s linear after .6s**, reset 1.5s. Magnifier: two synced **10s infinite**. Smoke-test rings **2s ease-in-out after .3s**, next +500ms. Update badge **600ms in / 300ms wobble / 400ms out**, spring dock bounce. Nav pill after 400px: spring damping20/stiffness190 from y−84, scale.9, opacity0, blur4. | Playful, demo-heavy; each card a live mockup (hand the card to `micro-ui`). |
| **Clarasight** (clarasight.com) | bento grid, staggered reveal | entry-reveal | Fixed glass nav over scroll (no jack). Each element on enter: opacity0 / translateY **18px** / scale **.985** / blur **8px** → target, **860ms cubic-bezier(.16,1,.3,1)**, **55ms stagger** (adaptive), IO threshold .01; above-fold items settle instantly. Hover chevron: opacity0/width0 → opacity1/width **22px**, **.2s cubic-bezier(.4,0,.2,1)**. Mockups static WebP. | The "refined Polar" — blur-fade reveal, bento layout, quiet editorial. |

| **Butter** (butter.video) | feature-card grid (split heading + 2-col cards) | entry-reveal (Lenis page) | Each card: translateY **30px→0** (transform **0.8s** custom "outFast" ease) + opacity 0→1 (**0.528s** linear, 0.66× transform); per-card stagger **0 / 0.1s**. Heading GSAP SplitText: lines from yPercent 60/opacity0, **0.6s** line, **0.1s** stagger. Card media = looping muted videos (lazy, rootMargin 200px, pause off-screen). Lenis lerp 0.1. | Reveal a feature-card grid on load — gentle rise-fade, tiny 2-state stagger. |
| **Extraordinary** (extraordinary.com) | feature grid (2 cards + wide card) | none | Grid has **no** scroll motion — 1:1 native scroll, no pin/parallax/scrub. Only motion: a testimonial chip mounts inside the panel, y **8→0** + opacity 0→1, **240ms cubic-bezier(.16,1,.3,1)**. (Header earlier: scrollY 48–152 → spring stiffness150/damping28.) | Calm premium static grid; motion only on one mounting chip. |
| **Forge Automotive** (forgeautomotive.co.uk) | 3 process cards over a parallax photo | scroll-linked **scrub** (Lenis+ScrollTrigger, NO pin) | Differential parallax, `ease:none, scrub:true`: card01 in flow, **card02 yPercent 50→−50**, **card03 100→−100** across card01's pass (staircase levels at 50% then inverts). Bg photo (140% tall) translates −50%→50%, linear. Lenis lerp 0.09. Progress bar scaleX = page progress. ⚠️ it's a scrub — allowed only built-well (rule 11 update). | Staggered cards converge then separate past a parallax photo. |
| **Nova** (trynova.io) | 3 security cards (one "live") | entry-reveal + self-loop | Middle card prepends an audit row every **1800ms** in view: new row from translateY(−4u), rows drop age×34u, age-3 → opacity0; all **240ms cubic-bezier(.23,1,.32,1)**; blue highlight fades **1.6s**. Compliance dots pulse opacity 1↔.35, **2.4s/leg** infinite **cubic-bezier(.45,0,.55,1)**. IO-gated + reduced-motion (interval clears off-screen). `--u=100cqw/400`. | A product card that feels "live" — looping feed + breathing status dot. |

| **Architect** (tryarchitect.com) | 3-step how-it-works row | entry-reveal | Framer appear-once (IO). Title opacity0→1 + translateY **24px→0** spring stiffness150/damping40 (thr .5); subtitle same from 18px, +0.1s; card row translateY **16px→0**, **0.6s tween ease [.22,1,.36,1]** (thr .2). Fires once. | A steps/feature row that fades-and-lifts in once, no scrub. |
| **Resurf** (resurf.so) | 12-card feature grid | entry-reveal | `useInView` once, rootMargin −80px. Each el **600ms ease-out**: opacity0→1, blur **10px→0**, translateY **10px→0**. Heading +50ms, sub +100ms; card delay = 100ms + **50ms×col + 80ms×row** (diagonal). | A big card grid that blooms in once on a diagonal blur-rise. |
| **Aside** (aside.com) | tilted icon plane + Rive cards | entry-reveal + self-loop | Icons (rotateX 48deg, 1200px persp): at 35% visible rows opacity0→1, y **72→0**, scale .88→1, **.52s ease [.22,1,.36,1]**, row delay .06+.06×row. Rive demo cards one-shot at 35% (100f@60fps=1.67s), pause offscreen. Hover: artwork y−40, scale1.1, .2s. | Feature icons rise onto a tilted plane; demo cards self-play in view. |
| **Extrafazant** (extrafazant.nl) | sticky media + scroll-selected copy | scroll-linked | Native `sticky` media (no pin/scrub); rAF handler picks text anchor nearest viewport-center → before/active/after. Media + text (active 1 / inactive .25) crossfade **0.5s ease-in-out**. Masked copy reveal crossing 85vh: SplitText yPercent **135→0, 1s expo.out**, 0.07s line / 0.0175s char stagger. Lenis lerp .165. | Scrolling copy swaps sticky media panels with soft crossfades. |
| **Gumloop (alt)** (gumloop.com) | 3 cards: globe, Skills hover, feed | none (self-loop) | All autonomous, IO-gated. Globe auto-yaw 4.5°/s, spring stiffness180/damping26. Skills hover state machine 420/100/180ms → open 550ms, card grows on spring stiffness220/damping30. Feed advances every **2600ms**, −64px, 0.6s spring zero-bounce. | A feature trio of always-alive autonomous demos (orbit, hover-reveal, ticker). |
| **Onlook** (onlook.cam) | dark mockup demos block | none (self-loop) | Autonomous, IO-gated. Mockup cycle (clip→single, 6000ms pause). Activity auto-scrub: cursor glide **1.0s cubic-bezier(.25,.46,.45,.94)**, scrub 2000→8000ms (sine ±20px), 4000ms loop. Privacy pulse/ring **2.5s infinite**, dot ripple 1.5s by distance. Title glyph translateY(.35em)→0, **700ms cubic-bezier(.22,.61,.36,1)**. | A product-mockup section that auto-plays scripted video + cursor-scrub demo loops. |
| **Ruul** (ruul.io) | serif headline over bento grid | scroll-linked **scrub** (no pin) | Only the headline is scroll-tied: GSAP+SplitText, **scrub 0.8**, chars scrub a gray→ink color fill, start top 92% / end 40%, 0.25-char stagger, ease none. Cards static. Wallet marquee translateX 0→−50%, **30s linear**. Reduced-motion = headline immediate. | Only the headline scrubs a color-fill over a static bento grid. |
| **Prägen Hätlen** (pragenhatlen.com) | pinned watch reveal (spine) | scroll-jack | Lenis+ScrollTrigger pins **8vh** desktop; three thirds, each panel clip-inset 100%→0 power2.inOut over 2vh, paired outgoing bottom-inset 0→100%. Dial = **86-frame prerendered canvas** (ease:none). Handoff wrapper −50vh→0, scale .5→1 power1.out over 2 units. ⚠️ heavy scroll-jack. | A hero product that holds center and transforms as the spine of the page. |
| **Trustly** (trustly.com) | static photo card grid | entry-reveal | Cards static (no scroll motion). Only the heading: SplitType per-char, chars rise yPercent **120→0**, each **1s power4.out**, start times over 0.4s (~1.4s total). Trigger heading top crosses 80%, resets below. | Static card grid + a one-time clipped character slide-up on the headline. |
| **Walton Family Foundation** (waltonfamilyfoundation.org) | pinned portrait wipe + charts | scroll-jack | Lenis+GSAP, 400svh / 100svh sticky pinned ~3vh. Portrait clip scale .5→1 scrub .5s. Photo wipe over 0.5H–2H (clip-inset), parallax drift ±10–30%Y. Captions swap at 1.5H. DotLottie donuts seek frame = progress×totalFrames. ⚠️ full scrollytelling. | A centered portrait that pins, wipes between images, and drives scrubbed data charts. |

## What the pool teaches — four motion families

1. **Entry-reveal** (Polar, Clarasight, Butter, Architect, Resurf, Aside, Trustly) — the
   dominant, always-safe pattern: fade + rise (**+ often blur**), **~600–1000ms**,
   an ease-out-expo curve (`cubic-bezier(.16,1,.3,1)` / `[.22,1,.36,1]` / power4.out),
   **staggered** (reading order, or diagonal col×row). Pick the exact curve/stagger from
   whichever reference matches the register; this is the default for a restrained page.
2. **Self-running loops** (ToDesktop, Nova, Gumloop, Onlook) — each product card plays its
   OWN IntersectionObserver-gated loop (ticker, cursor-scrub, pulse). Highest energy,
   "live" proof. This is **`micro-ui` territory** — real product UI, one loop per card,
   clears off-screen + reduced-motion.
3. **Scroll-linked selection** (Gumloop-571876, Calendly, Extrafazant) — sticky media/rail +
   nearest-to-center (or 40% vh) selection, native scroll, **soft 0.15–0.5s crossfades**.
   Product-UI-led without a scrub.
4. **Scrub / scroll-jack** (Ruul headline, Forge; heavier: Ponder, Prägen, Walton) — pinned
   and/or scrubbed to scroll. Allowed only **built well** (rule 11 update); the heavy ones
   are full scrollytelling — a big commitment, not a default.

**For a restrained technical product (Solder-like):** reach for family 1 (Clarasight/Resurf
blur-rise) or family 3 (Calendly/Extrafazant sticky-select); spend family 2 on ONE proof
card (Nova's live feed) if the product UI earns it; avoid the heavy family-4 scrollytelling
unless the founder asks and it's built well.

## Social-proof sections

| Reference | Section | Scroll kind | The motion, exactly | Use when |
|---|---|---|---|---|
| **Duna** (duna.com) | testimonial / logo-tabs + quote | entry-reveal + self-loop | Heading fade-up opacity0→1, translateY **20px→0**, spring bounce .3 / **0.8s**. Logo tap or **4000ms auto-advance** switches: active logo opacity 1 vs .3, quote card crossfade opacity .001→1, x/y −2…−6px→0, shared spring {bounce:0, 0.8s}. Quote text word-by-word: blur 2px→0, opacity .001→1, y 4→0, **.02s/word**, spring bounce0/0.3s. | A logo wall that doubles as a tabbed single-quote carousel, no loud slider. |
| **Voiceflow** (voiceflow.com) | stats / KPI trio | entry-reveal (count-up) | Counters 0→target at ≥50% intersection, value = round(target×(1−(1−p)³)) — **cubic ease-out, 2000ms**, once. Ambient: emblem rotates 20s linear; logo morphs 0.75s spline .504 0 .085 1; testimonial row loops −100%/3→−200%/3, **155.2s linear** (81.6s tablet), pause on hover. | A quiet stat row that visibly ticks up as it enters view. |
| **Aside** (aside.com) | stats / benchmark bars + tabs | entry-reveal + toggle | At 35% intersection, once: rows opacity0→1 + translateY **8px→0 (340ms)**, bars grow width 0→norm **(460ms)**, both **cubic-bezier(.22,1,.36,1)**, stagger **40 + 70×row ms** (last ~780ms). Tab click replays the entrance for the new chart; selection pill springs to active tab, **stiffness520/damping40/mass.8**. | Ranking proof that animates bars in on entry + swaps datasets in place. |

## CTA bands

| Reference | Section | Scroll kind | The motion, exactly | Use when |
|---|---|---|---|---|
| **Effortel** (effortel.com) | pre-footer "Book a Meeting" card | none (hover) | Hover-only (≥800px). Hover slides button row translateX **6.25em** (arrow swap −120%→0); heading nudges translateX .25em + letter-spacing .05em — all **0.7s cubic-bezier(.602,−.005,0,.995)**. Card outline 1px→10px, offset .25em→.5em, **0.6s cubic-bezier(.363,.018,.023,1.006)**. Cursor follower scrambles text (damping 14, 2ms/char). | A quiet CTA with one tactile hover payoff, no ambient motion. |
| **AutoRouter** (autorouter.com) | closing CTA over animated ground | none (self-loop) + entry-reveal | Ambient WebGL, time-driven (not scroll/pointer): 64 strands pinch→spread, spin .035 + sway .09; 44 spark tracks L→R .16–.30/s; pulse bands 10s loop. Halo rest opacity .05+.12·swell → hover .16+.30·swell scale2.2. Content entry via IO: opacity 600ms + blur 700ms **cubic-bezier(.165,.84,.44,1)**; button active scale .98 150ms. Reduced-motion freezes t=4s. | A restrained CTA with a living technical backdrop that never touches scroll. |
| **Polar** (polar.sh) | final CTA + radial lettering | entry-reveal (self-loop canvas) | Section fades in once on IO (−12%): opacity0→1 **1000ms cubic-bezier(0,0,.2,1)**. Canvas self-loops (not scroll-bound): 14 rings, even/odd rotate ±.06 rad/s, arcs open 60°→150° over ~15.7s cubic ease-in-out. Plain scroll under sticky nav. Reduced-motion = instant. | A CTA that arrives on a soft fade carrying a calm turning monogram. |

## Built from this catalogue — the section bench

`artifacts/section-library/` (port 3064) is split by part of the page since 23 Dec 2026:
`hero.html` (entrances 01-04, layouts 30-33, leaving the hero 16 18 19 20 27), `seams.html`
(05 06 26), `stats.html` (07 17 29), `how.html` (08 09 10 22-25), `features.html` (11-15 28).
`index.html` is the hub. All five share `bench.css` and `bench.js`. Numbers did not change.
Twenty-four more were added the same day from nine sites Jaz sent (34 to 57), and a sixth page,
`surfaces.html`, for grounds that move and answer the pointer. Each site has its own note in
`dissections/` (`savvia-studio`, `ethiack-com`, `microsoft-ai`, `hazel-ai`, `orchid-video`,
`duna-com`, `a1mobile-com`, `soma-health-co`, `resurf-so`).

| # | Specimen | Page | Source |
|---|---|---|---|
| 34 | Wave edge | seams | savvia.studio |
| 35 | A sentence that lights up as it is read | hero, entrances | savvia.studio |
| 36 | A checklist that ticks itself | features | savvia.studio |
| 37 | A product screen that assembles in depth | features | soma-health.co |
| 38 | A desktop screen that becomes a phone | how | soma-health.co |
| 39 | The film grows to the full width | hero, leaving | soma-health.co |
| 40 | A still picture kept alive | hero, layouts | a1mobile.com |
| 41 | A phone demo with tabs on one clock | features | a1mobile.com |
| 42 | One headline line that changes | hero, entrances | resurf.so |
| 43 | Soft-focus light field with passing highlights | surfaces | Orchid film (stills only) |
| 44 | Dappled light with a pointer trail | surfaces | microsoft.ai |
| 45 | Mosaic screen with a pointer spot | surfaces | ethiack.com |
| 46 | Liquid colour ground with a bloom reveal | surfaces | hazel.ai |
| 47 | A pointer spotlight on the big name | surfaces | hazel.ai |
| 48 | Cards fly in around a heading | features | microsoft.ai |
| 49 | A list that steps by itself, with a bar and a changing picture | features | hazel.ai, duna.com |
| 50 | A testimonial that arrives word by word | features | duna.com |
| 51 | A stat bento: a ball, a drum and a ticking count | stats | ethiack.com, hazel.ai |
| 52 | Pinned statements that scramble into each other | how | ethiack.com |
| 53 | Tiles gather and flip into one mark | how | microsoft.ai |
| 54 | A heading lit from the middle out | hero, entrances | hazel.ai |
| 55 | Stacking quote cards | features | microsoft.ai |
| 56 | The hero pulls in to a card | hero, leaving | microsoft.ai |
| 57 | A heading ringed by placed pills on a painted band | features | duna.com |

Three cautions that hold for this batch:
- The default headless browser (`dev-browser --headless`) has no WebGL, so a shader read from
  code alone gets built wrong: 44 was first built with patches 6.5× too small because one
  constant was misread. **Look at every shader running before building it.** Start a second
  headless Chrome with graphics on and connect to it:
  `"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless=new --remote-debugging-port=9333 --user-data-dir=<scratch dir> --use-angle=metal --enable-gpu --ignore-gpu-blocklist`
  then `dev-browser --connect http://localhost:9333 run script.js`. 44 and 45 were corrected
  this way on 23 Dec; 46 was compared and kept (its colours are ours). They are still 2D-canvas
  rebuilds, softer than the source shaders.
- Several sites looked more animated than they are. Hazel's card icons, Duna's lists and
  paintings, a1mobile's hero and Resurf's device group are still pictures; the life is in
  entrances, an auto-stepper, or small overlays. The notes say which.
- 34 to 57 are not in `pick-sections.sh` yet. Until they are, they are picked by hand.

Together they turn these measurements into
working specimens on our usual page (Features, Use cases, Blog, one button, product UI):

| Specimen | Timing from |
|---|---|
| Entrance 01 blur-rise | Clarasight |
| Entrance 02 line-rise, then the product lifts | Butter |
| Entrance 03 letter slide-up, the rest still | Trustly |
| Entrance 04 the product grows as you scroll | Walton (shortened from ~3 screens to 1.2) |
| Transition 05 column wipe · 06 pixel | none; both are our builds and unmeasured |
| Stat band 07 | Voiceflow's count, Aside's column entrance |
| How it works 08 stacked step panels | Daylight (godaylight.com), read through Details |
| How it works 09 step panels with a running label | Decimals (decimals.co), read through Details; loops where the source plays once |
| How it works 10 pinned sideways steps | **House build.** Folkfold (folkfold.com), ported from its repo: pin 340vh, track moves with the scroll, a step plays within 10% of its centre |
| Feature cards 11 three steps, one alive | Bond (bondapp.io), read through Details: a ten-state, 6.27s graph loop |
| Feature cards 12 step carousel | Adapt (adapt.com), read through Details; slide time is an estimate |
| Feature cards 13 cards that play on arrival | Aside (aside.com), read through Details: 1.67s demos; looped here |
| Feature cards 14 picture cards that open in turn | Biograph (biograph.com), read through Details: hover reveal, 1s spring; turn-taking is ours |
| Feature cards 15 ruled grid of small diagrams | Roboto Studio (robotostudio.com), read through Details: static layout; the loops are ours |
| Transition 16 rising arc under a photo hero | Corridor (corridoradvisors.com), measured live: `dissections/corridor-sphere.sections.md` |
| Stat 17 rolling figures with a stem chart | Sphere (getsphere.com/about-us), measured live: same file |
| Hero handover 18 panel grows to take over | Neutomni (neutomni.com), measured live: same file |
| Hero handover 19 mark floods the screen | Saapro (saapro.ae), measured live: same file |
| Hero handover 20 hero melts into the next colour | Delta Cafes (deltacafes.com), measured live: same file |
| Close: hanging arc into an illustrated close | Moved to the footer bench as its specimen 09 (`references/footer-library.md`). Corridor's footer (corridoradvisors.com), measured live: same file |
| How it works 22 pinned list with a changing picture | Ponder (ponder.ai), measured live: same file |
| How it works 23 phone with stacking cards | Numa by Uprock (numa.uprock.pro), read through Details; section length is ours |
| How it works 24 steps along a line | Trionn (trionn.com/services), read through Details; the animation under each step is the founder's change |
| How it works 25 numbered rows that light up | Ruul (ruul.io), read through Details; no pinning, the option for pages other than the homepage |
| Seam 26 glowing horizon seam | Bond (bondapp.io), measured live: `dissections/seven-sites.sections.md`. Still gradients, no motion |
| Hero handover 27 words lift away, the phone climbs | Plasma (plasma.org), measured live: same file. Nothing pinned |
| Feature cards 28 conversation over a painted picture | Corridor (corridoradvisors.com), measured live: same file. A 9.7s loop in CSS alone |
| Stat 29 pinned portrait with a drawn figure | Walton Family Foundation (opportunity.waltonfamilyfoundation.org), measured live: same file. The ring is rebuilt from stills |
| Hero layout 30 product sinking into a photo | Bond (bondapp.io), measured live: same file |
| Hero layout 31 words only | Sphere (getsphere.com), measured live: same file |
| Hero layout 32 words left, the explanation right | Sphere (getsphere.com/products/input-tax), measured live: same file; for feature and use-case pages |
| Hero layout 33 phone across the seam | Plasma (plasma.org/personal), measured live: same file |

The entrances are shown on a hero but are not hero-only: 01 and 02 were measured on a bento
grid and a feature-card grid. A page uses one entrance throughout, on load for the hero and
once on scroll-in for every other section, quieter below the hero.

**Card visuals loop by themselves (founder's rule, 22 Dec 2026).** A product visual in a card
runs while it is on screen and never waits for a hover; hover and small interactions are
extra. Where a source plays once (Decimals, Aside), the bench loops it and says so.

The code is written for this template; nothing was measured again. The unmeasured values say so on the bench: the line-rise curve, the length of the
entrance 04 hold, and both transitions. Each specimen shows its finished state with JavaScript off.

