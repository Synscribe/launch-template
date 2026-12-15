# Feature Visual Kit — handover

Turning the 23 measured grammars in
`.agents/skills/product-mock/references/feature-visual-language.md` into reusable
parts. A grammar is only done when it has **three** things:

1. measured parameters in the CSS (not adjectives)
2. the content as an argument (any n, any payload)
3. a check that proves it paints **and** moves

## Done — rendered and checked

- **cast-ring** (`parts/cast-ring.css` + `.js`) — verified at n = 4, 7, 14 with
  plain images. Gaps 90.00 / 51.43 / 25.71 deg, radius spread <= 0.1px, every tile
  travelling 45-99px in 3s, matching the chord each spin predicts.
- **ring** (`parts/ring.css`, `ring()` in `parts/kit.js`) — the generalised
  primitive. Payload, centre, dashed guide and `+N` overflow token are all
  parameters, because skydive reuses one ring three times (hero portraits /
  integrations tools / team mixed with `+300`). Verified: 9 slots at exactly
  40.00 deg, radius spread **0**, the `+300` token present on the ring as a member,
  guide hidden in the hero config and visible in the other two, all 9 moving.
  **Radius is the measured RATIO, not a px value** — skydive's 260px in a 1054px
  box is 0.247 of the width, so the part uses `24.7cqw` and holds 0.2470 at both
  367px and 227px container widths. A fixed px default clipped tiles at any other
  size, which is how the bug was found.
- **held-frame** (`parts/held-frame.css`, `heldFrame()`) — one frame, payload
  cycles, chips name the cycle. Verified: 3 payloads, 3 chips, crossfade observed.
- **accretion** (`parts/accretion.css`, `accretion()`) — base surface gains
  satellites from named corners, earlier layers recede. Verified: 4 layers, 3
  changing per step.

All four render with **no console errors**. Demo: `index.html` on :3067.

### Two traps this build hit, both worth remembering
1. **Geometry probes do not prove a thing renders.** The first cast-ring build
   measured flawless geometry on completely *invisible* tiles — a double-encoded
   SVG gradient reference (`%23g` became `%2523g`). Always assert paint as well
   as position.
2. **The dev server caches the parts.** A CSS fix appeared to do nothing and then
   appeared to make things worse; `--r` was still reporting the old `260px` and
   `container-type: normal` because the stale stylesheet was being served. The
   part URLs in `index.html` now carry `?v=<timestamp>`; re-stamp them after
   editing a part, or you will measure the previous version.

## Scroll grammars — rendered and checked (`scroll.html`)

Four more, all scroll-driven, all verified against the site they came from.

- **pull-back** (`parts/pull-back.css`, `pullBack()`) — savvia's backwards dolly.
  You begin inside the screen and scroll pulls the camera out to a pane on a
  desk. **`glassRatio` is the only scale input**; the start scale is derived
  from it, because on savvia the two were locked at every sample
  (`1 / 0.2043 = 4.8954`). Verified: scale **4.8948 -> 1.0008**, and at p=0 the
  glass measures **1132px on a 1132px stage** — you really do start inside it —
  landing at 231px (`1132 x 0.2043 = 231.3`). The payload handover works.
- **word-corridor** (`parts/word-corridor.css`, `wordCorridor()`) — vestris'
  pinned paragraph, any text, any length. Verified: lit front **exactly 3 words**,
  steps of **0.26**, floor **0.22**, scrubbing both ways.
- **reading-spotlight** (`parts/reading-spotlight.css`, `readingSpotlight()`) —
  joinvoy's bell. Verified: floor **0.700 exactly**, peak 1.000, index numerals
  all at full opacity. Screenshot confirms the gradient reads.
- **depth-ladder** (`parts/depth-ladder.css`, `depthLadder()`) — grida's
  parallax from one base. Verified: **875 / 318.182 / 155.556 / 93.3333 / 70s**,
  exactly grida's measured values, computed from `base x 100 / depth`.

### Four traps this round, all now fixed in the parts
1. **A bell wider than its own list never reaches its floor.** `--falloff: 420px`
   on a 400px list measured a floor of 0.933 instead of 0.700 — the mechanism
   was invisible because nothing was ever far enough from the peak. Falloff
   should be about two row pitches.
2. **A part must own its spacing.** The builder replaces the host's children
   with one wrapper, so a `gap` set on the host applies to that wrapper alone
   and never reaches the rows. Six rows came out 225px tall and the floor never
   engaged. `--row-gap` now lives in the part.
3. **Viewport units do not track a scaled container.** A scene transform does
   not change what `1vw` means, so `vw`-sized type stayed at its start size
   while the glass shrank around it and clipped mid-word. The glass is now a
   `container-type: inline-size` and payload type uses `cqw`.
4. **Derive, do not author.** Both `4.8954` and grida's five durations are
   consequences of one number. Authoring them by hand is how a field drifts out
   of true the moment you add a sixth layer.

## Catalogue grammars — rendered and checked (`catalogue.html`)

The remaining fifteen. All verified in one pass, no console errors.

| grammar | source | verified against the measurement |
|---|---|---|
| wired hub | telli | hub at exact centre, `pathLength="1"`, stroke `rgba(37,37,37,.533)`, first handle **21.2px of 169** (12.5%) so the wire leaves straight and bends late |
| arc points | biograph | 24 tiles, gaps **all exactly 15.00deg**, diameter cycle 26-32-35-36-34-30 repeating on a 6-period, **14 of 24 visible** through the crop |
| sequence connector | cal.com | **1 x 20px at rgb(222,225,230)** — no arrow, no SVG |
| graded row | grida | scale field **0.6557 / 0.4175 / 0.2982 / 0.2092 / 0.1945**, exactly one label |
| scattered deck | grail | rake passes through **exactly zero** when centred: `[34,17,0,-17,-34]` -> `[0,0,0,0,0]` -> `[-34,-17,0,17,34]` |
| faded crop | voiceflow | mask on the **child** (`onChild: true`, `panelHasMask: false`), 7 stops, asymmetric |
| tone-on-tone | mymind | cards mix **into the ground's hue** (`#ff5924` -> `srgb 1 .64 .53` -> `srgb 1 .47 .30`), **zero blur** |
| cascade, medium tiles, device+chips+skeleton, cluster, stat, photo row, atmosphere, bleed circles | various | all present and painting |

### Three more traps, all fixed in the parts
5. **One value, two defaults — the JS one wins silently.** `arcPoints` carried
   `centreY = '-32%'` in its signature while the CSS said `6%`. Editing the
   stylesheet did nothing and the ring stayed off the top of the box. Builders
   now set only what the caller actually passed, so the CSS is the single home.
6. **Versioning the stylesheets is useless if the HTML is cached.** After the
   fix above, the page still served the old `catalogue.html`, which named the
   old CSS URL. Bust the page as well as its parts (`?t=Date.now()` on the
   goto), or you will measure the previous build and chase a ghost.
7. **A crop needs its centre just inside the window.** At `-32%` of a 479px box
   the ring's lowest point landed at y=4 and a sliver rendered. Put centre plus
   radius about two thirds down.

## Next, in order

1. Add `ring`, `held-frame` and `accretion` to `index.html` with arbitrary
   content and run the checker. **Do not trust them until then** — the first
   cast-ring build measured perfect geometry on *invisible* tiles (a
   double-encoded SVG gradient), so a geometry probe alone proves nothing.
2. Use `.agents/skills/product-mock/scripts/check-components.sh`, which provokes
   each component and pixel-diffs before/after plus a mid-flight frame.
3. Then the remaining grammars, most useful first: crop-and-fade (voiceflow),
   wired-hub (telli — half-built already in `artifacts/ams-connectors-rebuild`),
   orbit-satellites (telli), cascade-variants (elevenlabs), margin-evidence
   (pageloop), tone-on-tone (mymind), stat-hero (littlebird),
   lockscreen-delivery + frameless-chrome (skydive).

## Still prose only
19 of the 23 grammars. `feature-visual-language.md` names the site and the move
for each; none of them has numbers yet except entry 21.

## Where the measurements are
- builds: `references/dissections/<slug>.json` (17 sites)
- motion: `references/dissections/<slug>.choreo.{json,md}` — skydive, titan,
  guise, littlebird, plus whatever the four background agents finished
- skydive watched end to end: the addendum at the bottom of
  `skydive-com.choreo.md` (one primitive three payloads, the ring opening a
  reading corridor, held-frame payload swap, panel accretion with cross-panel
  consistency, cross-dissolve, vertical hand-off, `+N` as a ring member)
