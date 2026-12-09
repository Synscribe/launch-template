# Ten navigations, measured

Source: the ten picks in [details.so/picks/nav](https://www.details.so/picks/nav), which
is a list of ten live sites, not a technique. Each site below was opened headless at
1440×900 (two exceptions noted), its menu button clicked, and every frame of the open
recorded — `scripts/dissect-nav.sh`, raw numbers in `<slug>.nav.json`.

This is one file for ten sites rather than the usual one-per-site, because the ten were
pointed at as a set and the value is in comparing them. Per-site raw JSON is still
per-site, so a site stays findable by slug.

**How to read the curve.** Every row quotes the measured progress at each tenth of the
run: `[0.24, 0.48, 0.74, …]` means a quarter of the distance was covered in the first
tenth of the time. Past `1.0` is overshoot. A symmetric curve — ~0.5 at the halfway mark
— is an ease-in-out; a front-loaded one is an ease-out. **The declared CSS and the
measured curve disagree on four of the ten sites**, because the motion is driven from
JavaScript and the stylesheet's `transition` is for something else entirely. Where they
disagree, the measurement wins; it is what the eye actually receives.

---

## 1. Morphing navigation — primeasialeather.com

Trigger `button.app-burgerBtn`, 50×50 at (1365, 25). Measured on `/leathers`; the root
URL redirects to `/404`, which carries the same header.

- Scrim `.bg` `rgba(113,111,106,0.75)`, opacity 0 → 1 over **494ms** from +241ms.
  Curve `[0.1, 0.25, 0.43, 0.62, 0.76, 0.81, 0.87, 0.93, 0.96]` — ease-out.
- Close button grows from nothing in place of the burger: scale 0 → 1, box 0 → 50px,
  position (1390, 50) → (1365, 25) over **262ms**, `border-radius: 50%`.
- **The content is a second wave.** `.ui-card` articles rise `translateY 48px → 0` with
  opacity 0 → 1 over **428ms**, starting at **+840ms** — a 599ms hold after the panel.
  That gap is the whole character of this one: the frame arrives, you wait, the images
  then land.
- Declared: `opacity, transform 0.75s cubic-bezier(0.4, 0.15, 0, 1)` ×36 ·
  `opacity, transform, clip-path 0.3s/0s/0s cubic-bezier(0.215, 0.61, 0.355, 1)` with a
  **0.4s delay** ×17 · `all 0.75s cubic-bezier(0.17, 1.38, 0.35, 0.96)` ×8 — that fourth
  control point above 1 is a deliberate overshoot curve, the only one declared anywhere
  in the set.
- `html { overflow: hidden }` while open. `.tt-modal` goes `visibility: hidden → visible`.

## 2. Top morphing navigation — sunday.ai

Trigger `button[aria-label="Open menu"]`, 60×60 at (824, 25).

- One pill morphs: **330 → 720px wide** over 286ms, **60 → 352px tall** over 317ms,
  `left` 555 → 360. The header around it grows 108 → 400px.
- **It overshoots and settles**: width 1.026, height **1.051**. Curve
  `[0.24, 0.48, 0.74, 0.84, 0.93, 0.99, 1.01, 1.03, 1.03]` — past the target at 70% and
  easing back. Nothing in the stylesheet declares this; it is animated from JS.
- Scrim fades 0 → 1 over **205ms**, starting **+70ms** — after the pill has begun. The
  panel leads, the dimming follows.
- Burger → X: two bars rotate 0 → ±45° over **262ms**, bar height 2 → 16px over 280ms,
  width 20 → 16px over 129ms starting +140ms.
- `html { overflow: hidden }`. Nothing is added to the DOM — `overflow: hidden` on the
  pill plus a size change is the entire trick.

## 3. Layered drawer — jobyaviation.com

Trigger `button[aria-label="Toggle menu"]`, 33×33 at (40, 30).

- **Five surfaces, one distance, five different durations.** Each panel travels
  `translateY -721.67px → 0` — the same 722px — but starts at **139 / 144 / 161 / 175 /
  189ms** and runs **478 / 631 / 684 / 714 / 904ms**. The cascade is built from
  *duration*, not from delay: they leave together and arrive apart, which is why the
  colours fan out instead of marching.
- Scrim opacity 0 → **0.6** over 493ms.
- Curves are symmetric — `[0.06, 0.1, 0.16, 0.29, 0.47, 0.69, 0.8, 0.88, 0.94]`, ~0.5 at
  the midpoint — so **ease-in-out**, matching its declared
  `transform 0.7s cubic-bezier(0.65, 0, 0.35, 1)`. The other 39 declared transitions are
  `opacity 0.4s cubic-bezier(0.33, 1, 0.68, 1)` and are not what moves the panels.
- Burger label slides out (`translateX 0 → 20px`, opacity 1 → 0, 286ms) while the close
  button slides in from `-20px` at **+288ms** over 256ms. They do not cross-fade in place.
- `html { overflow: clip }`, `body { position: relative }`.

## 4. Right side drawer — inversa.com

Trigger `button.menu-button` ("Menu"), 59×18 at (1367, 14).

- `main` translates `0 → -720px` — **exactly half the 1440 viewport** — over **552ms**,
  starting +237ms. All 25 of its descendants ride along; the drawer's `ul.nav` crosses
  `left` 1355 → 635, the same 720px.
- Curve `[0.05, 0.09, 0.2, 0.31, 0.51, 0.68, 0.83, 0.9, 0.95]` — symmetric, ease-in-out.
- **The hardest scroll lock in the set**: `html` and `body` both `overflow: hidden` *and*
  `body { position: fixed }`.
- Declared motion is only `clip-path 0.25s ease-out` ×5 and `opacity 0.2s linear`; the
  push itself is JS. The clip-path is for the links, not the page.
- The 237ms before anything moves is measured, not inferred, and is the longest dead
  interval of the ten.

## 5. Bottom morphing navigation — flowty.co — NOT MEASURED

The bar is real and sits at `bottom: 50px`, but it did not open under automation: a
click on the hamburger collapsed the bar to a 44px circle, a hover produced only
sub-pixel wobble, and a coordinate click moved nothing. Two fades were recorded — a
`fixed inset-0 z-[20]` scrim over 519ms and a 498px panel over 108ms — but neither could
be confirmed as the menu, so **no number from this site is in the library.** The bench
specimen for this pattern is built as the mirror of the two measured top morphs and is
labelled as such on the page.

## 6. Serif side drawer — brunellocucinelli.com

`shop.brunellocucinelli.com/en-gb/ai`, the pick's actual URL, returns **Access Denied** to
automation. Measured `www.brunellocucinelli.com/en-gb/` instead, which is the same design
system but **not the same menu** — www's is full-bleed, the pick's is a narrow drawer.

- Trigger `button.js-menu-btn` ("MENU"), 43×26 at (26, 34).
- `.cc-menu` and all 27 descendants: `left -1440 → 0` over **171ms** from +35ms — a
  full-viewport-width panel crossing the whole screen in under a fifth of a second, with
  **no scrim at all**. The fastest open measured, by 90ms.
- `body { overflow: hidden }` only; `html` untouched.
- Treat the 171ms as the one number worth carrying; the serif drawer geometry of the
  original pick is unmeasured.

## 7. Diagonal full screen — exoape.com

Measured at **420×880**: at 1440 the nav is inline links and `button.menu-button` only
scrolls to contact. At phone width the same selector is a burger, 101×87 at (319, 0).

- `div.page` does three things at once over **650ms** from +105ms:
  `translateY 0 → 440px` (half the 880 viewport), `rotate 0 → 7°`, `scale 1 → 1.3`.
- **The page scales up, not down.** Every other page-moving nav in this set shrinks the
  page; this one enlarges it 1.3× as it slides away, which is why it reads as the page
  falling *past* the viewer rather than retreating behind the menu.
- Curve `[0.06, 0.21, 0.48, 0.67, 0.76, 0.84, 0.9, 0.94, 0.96]` — ease-out with a long
  tail.
- The menu icon itself grows 96 → 140px over 886ms, outlasting the page move by 236ms.
- `html { overflow: hidden }`. Declared: `color 0.5s ease` ×3, `opacity 0.5s ease` ×2 —
  none of it the page transform.

## 8. Minimal top morph — fourmula.ai

Trigger `.header__menu`.

- The pill is `.menu__wrap`: **200×36 → 240×519** over **319ms** (click 717, first
  movement 738, settled 1057), `top` 27 → 10 and `left` 620 → 600. It grows 40px wider
  about its own centre (620+100 and 600+120 are both 720) and rises 17px. Its clipping
  parent `section.menu` runs **46 → 529** — the same gesture plus 10px of padding.
- **The 36px closed height is the mechanism.** It clears the first label and nothing
  else, so no link can be seen while the pill is shut.
- Content is pushed down rather than faded in: the first label sits flush with the top
  of the closed pill and 83px inside the open one. The menu holds **four labelled
  groups** — 4 links, then 3, then a row of 3, then sign-in — which is what fills 519px.
- Curve, from the height channel: `[0.41, 0.63, 0.72, 0.80, 0.86, 0.90, 0.96, 0.98, 1.00]`
  → fitted **`cubic-bezier(.1, .27, 0, .88)`**, rms 0.0116. Ease-out, **no overshoot**:
  sunday's gesture without the spring.
- **Corrected 2026-12-02.** This section first read 147 → 529 over 245ms with a 208px
  pill, numbers taken off the wrong node. Rebuilding from them put three links inside
  the closed pill, which is how the error surfaced — the recording had `menu__wrap`
  right there all along. Re-derive from the JSON, not from a previous reading of it.
- Burger: lines are **flat at rest** and rotate **0 → ±45°** over 116ms; the bounding box
  goes 22×1 → 16×16, which is a 22px line turned 45°, not a thickening. An earlier
  reading of this said "±14.33°, already tilted at rest" — that came from a matrix
  decomposition, and a 22×1 box cannot be tilted. Trust the box over the `rot` channel.
- Colours, read off the stills: page **#fff**, control pill **rgb(2,1,8)**, menu sheet
  **rgb(217,217,217)**. The closed control is a dark pill in the header and the sheet
  starts at exactly its size and position, hidden *behind* it rather than clipped.
- Curve `[0.26, 0.4, 0.54, 0.64, 0.75, 0.82, 0.88, 0.93, 0.95]` — ease-out, **no
  overshoot**. This is sunday's gesture without the spring, and 72ms shorter.
- **No scroll lock of any kind** — the only one of the ten that leaves the page scrollable
  with its menu open.

## 9. Page drop navigation — realevate.agency

This site has **two** navigations and the pick is the second one.

**`button.menu-btn`** opens a conventional panel: `.nav-menu__panel` wipes open with
`clip-path: inset(272.589px 0 0 255.678px) → inset(0)` — a corner wipe, not a slide — with
the overlay fading 0 → 1 over 557ms. Panel fill `rgb(31, 43, 94)`.

**`a.our-selection-btn`** is the page drop, and it is the most extreme geometry measured:

- `main.page-stage` goes **1440×900 → 641×401** and `top` 0 → **711px**, over **656ms**.
  The live page becomes a card a little over a third of its size, parked near the bottom.
- The property cards rise to meet it: `translateY 675px → 0` over **564ms**, starting in
  the same frame (+17ms). Page down 711, cards up 675 — they pass each other.
- Curve `[0.07, 0.14, 0.23, 0.35, 0.59, 0.81, 0.91, 0.95, 0.96]`: only **35% covered at
  the halfway mark**, then a hard late acceleration. Declared as
  `transform, filter 0.8s cubic-bezier(0.18, 0.13, 0, 0.99)` ×4 — and `filter` rides with
  `transform`, so the page blurs as it goes.
- Chrome travels with the page: the logo's `top` 64 → 739, the menu button's `left`
  1327 → 990.
- `html` and `body` both `overflow: hidden`.

## 10. Push-down drawer — cominvi.com.mx

Trigger `button.is-menu`, 101×48 at (1307, 24).

- `.page-wrap.lenis` scales **1 → 0.9556** with `transform-origin: 720px 0px` (50% 0) over
  **758ms** from +163ms, and takes a **16px border-radius** it does not have when closed.
- In the open state the wrapper's box is `x 32, y 470, w 1376, h 860` — so the page is
  **pushed down 470px** as well as shrunk, and inset 32px on each side. The dark
  `rgb(21, 21, 21)` behind it is `body`'s own background, revealed rather than painted.
- Curve `[0.08, 0.18, 0.41, 0.66, 0.78, 0.86, 0.91, 0.94, 0.97]`, against a declared
  `transform 0.8s cubic-bezier(0.5, 0, 0, 1)` ×20 — these agree.
- **No scroll lock** (`html: visible`, `body: auto`), like fourmula and unlike the rest.
- The only nav here that rounds the page's corners on the way out. Shrinking a page
  without rounding it reads as a bug; the 16px is what sells it as a card.

---

## What held across the ten

| Finding | Count | Detail |
|---|---|---|
| The page itself moves, not just a panel | **6 of 10** | inversa −720px · exoape +440px/7°/1.3× · realevate 1440×900→641×401 · cominvi ×0.9556 +470px · joby, brunello move panels only |
| Declared CSS ≠ measured motion | **4 of 10** | sunday, inversa, exoape, primeasia animate from JS; the stylesheet's transitions belong to other properties |
| Overshoot | **1 of 10** | only sunday (1.026 w / 1.051 h); fourmula runs the same gesture, 33ms longer, with none |
| Scrim | 6 of 10 | joby 0.6 · primeasia 0.75 fill · brunello, fourmula, cominvi ship none |
| Scroll lock | 8 of 10 | `html: hidden` is the common form; inversa adds `body: fixed`; fourmula and cominvi lock nothing |
| Open duration | — | **171ms to 904ms.** Median ~560ms. The two fastest (brunello 171, fourmula 319) move the least; the two slowest (cominvi 758, realevate 656 + joby's 904 tail) move the whole page |
| Reveal by clip-path | 2 of 10 | realevate's corner `inset()` wipe, inversa's links |

**The one that generalises:** the distance a nav moves predicts its duration far better
than its style does. Panel-only navs run 171–494ms; every nav that moves the document runs
552–758ms. A 200ms page-drop would read as a glitch and an 800ms panel slide as a stall.
