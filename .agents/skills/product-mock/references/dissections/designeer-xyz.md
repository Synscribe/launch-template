# designeer.xyz — dissection

Measured 2 Dec 2026, headless Chromium at 1440×900. Re-run with
`scripts/dissect-site.sh https://designeer.xyz/ designeer-xyz`.

The first **catalogue** in the library — a directory of interface craft, component
libraries, AI tools and portfolios, curated by hand. Every other site measured
here is a marketing page selling one thing; this one is a dense index of many,
and it is built on the opposite typographic bet.

## Inventory

| | |
|---|---|
| Ground | white `rgb(255,255,255)` |
| Families | **effectively one** — Funnel Sans ×728, against Geist Pixel ×6, PP Neue York ×1, Funnel Display ×1 |
| Body | **13px ×617** — then 12px ×68, 8px ×24, 14px ×14 |
| h1 | Funnel Display **20px / w500 / -0.4px = -0.02em** |
| h2 | Funnel Sans 12px / w500, `rgb(107,107,115)` |
| Weights | **two only** — 400 ×624, 500 ×112 |
| Ink | `rgb(24,24,27)` ×605, `rgb(93,93,102)` ×46, `rgb(107,107,115)` ×14 |
| `will-change` | 1 |
| `sticky` | 3 |
| Scroll reveal | **0 of 0** — nothing animates in on scroll |
| Doc height | 3242px on a 900px viewport — 3.6 screens |

## The bet: 13px everywhere, and a 20px h1

617 of roughly 740 measured text nodes are **13px**. The largest type on the page
is the h1 at **20px** — smaller than the *body* copy of every marketing site in
this library (grida runs a 113.76px display over 16px body). The headline is
1.54× the body, where a marketing page runs 7× or more.

That is the catalogue's whole argument: the page is a surface for other people's
work, so the chrome gets out of the way. Two weights and three greys do all the
hierarchy. There is no display face doing any lifting — Funnel Display appears
exactly **once**, on the h1, and Geist Pixel six times.

## Layout: a two-column CSS grid inside an inset frame

- `.frame` is `max-w-[100rem]` (1600px) and `min-h-dvh`, sitting **1300px wide at
  x=70** in a 1440 window — a 70px gutter each side, so the page never touches
  the window edge.
- Inside it, one grid: **`grid-template-columns: 208px 1092px`**. A fixed
  208px rail and a fluid main.
- The rail is `sticky top-0`, `h-dvh`, with a **1px right border at
  `rgba(0,0,0,0.16)`** — the one piece of visible structure on the page.
- The card grid is 3 columns of **347px** at x 294 / 651 / 1008 — a 357px pitch,
  so a **10px gutter**. Cards carry a **20px radius**.
- The one floating surface is the cookie sheet, pinned
  `bottom-[calc(0.75rem+env(safe-area-inset-bottom,0px))]`, 10px radius, white,
  with a three-part shadow: `0 0 0 1px inset rgba(0,0,0,.08)`,
  `0 4px 8px -4px rgba(0,0,0,.08)`, `0 12px 28px -10px rgba(0,0,0,.16)`.

## Motion: one curve, and it never fires on scroll

Every transition on the page runs **`cubic-bezier(0.23, 1, 0.32, 1)`** —
easeOutQuint — at **0.15s, 0.2s or 0.22s**. Properties are `scale`,
`transform/translate/scale/rotate`, `translate+rotate`, and
`background-color/color/scale`.

This is the same one-signature approach as the Annnimate pack, but at a third of
the duration, and it is correct here: 150–220ms is affordance speed, for
something that answers a pointer rather than moves a panel. Compare the nav
measurements — panel-only navs run 171–494ms, and anything moving the document
552–758ms. A catalogue's hover states belong below all of it.

**Scroll reveal is 0 of 0.** On a 3.6-screen page, nothing fades or rises in.
Entries are just there. For an index whose job is scanning, that is the right
call and it matches littlebird-ai's finding from the choreography set.

## The keyframes worth stealing

The page ships a large shadcn/Tailwind/sonner/vaul keyframe surface (`enter`,
`exit`, the eight `slideFrom*`/`slideTo*`, the four `swipe-out-*`, `sonner-*`),
all library boilerplate. Five are the house's own:

| Keyframe | What it does | Why it is good |
|---|---|---|
| **`list-cover` / `list-uncover`** | `opacity: 0.5`, `filter: blur(2px)`, `scale: 0.975` | A panel **receding because another covered it** — the state a drawer's parent should take, which none of the ten measured navs did |
| `list-in-left/right/up`, `list-out-*` | `translate: ±100%` | Paired in/out per direction, so a drill-down can reverse |
| `list-row-in` | `opacity: 0`, `translate: 0 -10px` | A row arriving from **10px**, not 40 |
| `gather` | `translate(var(--dx), var(--dy))` → `0` → back, opacity `calc(var(--tone,1) * .25)` → `var(--tone)`, held 40–78% | Scatter-and-return driven entirely by per-element custom properties |
| `wave-letter` | colour `rgb(90,184,255)` → `rgb(47,128,255)` → `rgb(106,108,246)` → `rgb(167,139,250)` with blur `2px → 1px → 0.3px → 0` | A letter wave that moves through **hue and focus**, not position |

## The code you can actually take

The site's drawer is **tokenised**, so the timing is readable rather than inferred.
Resolved from `:root`:

| Token | Value | What it drives |
|---|---|---|
| `--list-in` | `.42s` | a panel arriving |
| `--list-out` | `.3s` | a panel leaving |
| `--list-lag` | `30ms` | the gap between the arriving panel and the one it covers |
| `--ease-drawer` | `cubic-bezier(.32, .72, 0, 1)` | every panel move |
| `--ease-surface` | `cubic-bezier(.215, .61, .355, 1)` | surfaces |
| `--ease-morph` | `cubic-bezier(.33, .55, .2, 1)` with `--dur-morph: .38s` | a shape changing size |
| `--ease-spring` | `cubic-bezier(.3, 1.12, .4, 1)` | the one curve that overshoots |
| `--ease-out` | `cubic-bezier(.23, 1, .32, 1)` | the 150-220ms hover affordances |

And the rules that use them, verbatim:

```css
.list-in-left  { animation: list-in-left  var(--list-in)  var(--ease-drawer) both; }
.list-in-right { animation: list-in-right var(--list-in)  var(--ease-drawer) var(--list-lag) both; }
.list-cover    { animation: list-cover    var(--list-in)  var(--ease-drawer) both; }
.list-uncover  { animation: list-uncover  var(--list-out) var(--ease-drawer) var(--list-lag) both; }
```

```css
@keyframes list-in-left  { 0%   { translate: -100%; } }
@keyframes list-in-right { 0%   { translate: 100%; } }
@keyframes list-in-up    { 0%   { translate: 0px 100%; } }
@keyframes list-out-down { 100% { translate: 0px 100%; } }
@keyframes list-cover    { 100% { opacity: .5; filter: blur(2px); scale: .975; } }
@keyframes list-uncover  { 0%   { opacity: .5; filter: blur(2px); scale: .975; } }
@keyframes list-row-in   { 0%   { opacity: 0; translate: 0px -10px; } }
```

Two other animations, measured rather than tokenised:

```css
.shimmer-text { animation: shimmer-sweep 1.8s linear infinite; }
.wave-letter  { animation: wave-letter 0.9s ease-out both; }
.gather-dot   { animation: gather 9s cubic-bezier(.77, 0, .175, 1) infinite; }
```

`wave-letter`'s final stop reads `filter: blur()` in the computed rule — the value did not
survive the read. Treat it as `blur(0)`, which is what the progression to `0.3px` implies.

**420ms in, 300ms out, 30ms apart.** That is the number that matters: the measured
panel-only band from the ten navigations is **171-494ms**, and this sits inside it. The
Annnimate pack's drawer does the same job in 400-600ms, which runs past the band's top.
Same mechanism, and here it is at a speed something real shipped.

`list-cover` is the real find. It is the missing half of a multi-level drawer:
the nav library measures what the incoming panel does and nothing measures what
the panel behind it should become. `opacity .5 / blur 2px / scale .975` is a
small, specific answer.

## What it teaches

1. **A catalogue inverts the type bet.** 13px body, a 20px h1, one family, two
   weights. The chrome recedes so the contents can be the only thing with
   contrast.
2. **An inset frame beats a full-bleed page** for an index: 70px of white around
   a 1300px frame, and one 1px rail border as the only structure.
3. **One curve is fine when the durations are honest.** 150–220ms easeOutQuint on
   hover affordances, and nothing at all on scroll.
4. **`list-cover` names a state the nav library is missing** — what the covered
   panel does.
