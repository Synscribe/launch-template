# Dissections

One file per site the founder has pointed at, measured rather than admired.

Two instruments, and a site usually wants both:

| | Measures | Writes |
|---|---|---|
| `scripts/dissect-site.sh` | the **build** — type, colour, surface, shadow, the CSS transition and keyframe vocabulary | `<slug>.json` + `<slug>.md` |
| `scripts/choreograph-site.sh` | the **choreography** — what moves on scroll, by how much, over what scroll distance, scroll-linked or one-shot | `<slug>.choreo.json` + `<slug>.choreo.md` |
| `scripts/dissect-nav.sh` | the **navigation** — what the menu button does to the page, frame by frame: travel, scale, duration, stagger, easing, scroll lock | `<slug>.nav.json` |

```bash
scripts/dissect-site.sh     https://example.com example-com
scripts/choreograph-site.sh https://example.com example-com
scripts/dissect-nav.sh      https://example.com example-com 'button.menu' [w] [h] [hover]
```

Then write the `.md` from the printed summary. Never add a site here from memory
or from a screenshot — if it is not measured, it is not a dissection.

**The build probe cannot see scroll motion.** It reads an element, jumps to the
bottom, returns to the top and reads again, so anything scroll-linked has
reverted and anything pinned was never seen mid-scrub. It reported all four of
the motion references below as having essentially no scroll motion. If the
question is about transitions, section storytelling or a product demo that plays
as you scroll, you need the choreography file, not the build file.

| Site | Why it is here |
|---|---|
| [littlebird-ai](littlebird-ai.md) | Warm ground, illustrated landscape, product window; the always-on waveform |
| [mymind-com](mymind-com.md) | 140px display at 0.85 leading; control on littlebird's motion findings |
| [grida-co](grida-co.md) | The counter-example: scroll animation done right, zoom-through transition, 875s parallax |
| [altair-health-com](altair-health-com.md) | **Altair client site** — navy ink #141c34, warm paper cards on near-black frames, JetBrains Mono figures; 51 infinite loops (the deviation to fix) |
| [taigabilling-com](taigabilling-com.md) | **Altair anti-reference** — the dark AI-SaaS default: pure black, 12px grey body ×801, sheen/halo/marquee loops |
| [simplepractice-com](simplepractice-com.md) | The practice-owner credibility floor: ONE face (Uncut Sans ×772, 100%), w400 display at 72px, teal ink `rgb(18,51,51)` on white, zero loops |
| [mercury-com](mercury-com.md) | Finance-grade calm, measured (arcadia confirmed): variable weights 360/420/480, normal tracking at 49px display, violet-black `rgb(39,39,53)`, 4-layer whisper shadow, grain-jitter |
| [berryreader-com](berryreader-com.md) | **Tinted single ground** `rgb(211,216,209)` as the whole colour-world; Literata 300 serif display over system-sans body; 160/160 rhythm ×7; dark pane with 1px white inset rim |
| [charles-fr](charles-fr.md) | The maison treatment: EB Garamond ×198, **one weight total (400 ×204)**, warm paper, five colours, hierarchy from space; scaleX link underlines |
| [normcph-com](normcph-com.md) | Japandi canon: **11px ×724** whisper type on parchment `rgb(245,241,229)`, 30px Caslon titles only, full-bleed photo bands as sections, vertical marginalia, `A \| B \| 2026` meta lines |
| [teklafabrics-com](teklafabrics-com.md) | Quiet-luxury commerce: ONE family w300, **14px ×252 of 281** — no display type at all; diptych hero, flush hairline grid (no cards), captions outside the image, crops through objects |
| [wff-opportunity](wff-opportunity.md) | The report document-type: **212px compressed serif** statements at lh 0.90 over 16px body, folio chrome (`01/08`), `[03]` chapter indices, photos as left-anchored plates with a paper strip, one acid-yellow highlighter ×25 |
| [casamomo-at](casamomo-at.md) | The fact-sheet document-type: **one weight ×2,282**, wordmark split across viewport corners over the hero, key-value spec table with hairlines, staggered numbered cards, old-web link blue ×186 as a device |

## Choreography

| Site | What it teaches |
|---|---|
| [titan-com](titan-com.choreo.md) | Two-layer logo crossfade, 2.59x **layout** growth, 2.2x parallax ratio |
| [guise-apara-design](guise-apara-design.choreo.md) | Scale the ground 31x, the product 1.1x; linked diagram vs one-shot prose |
| [skydive-com](skydive-com.choreo.md) | `transform-origin: 50% 12%`, a 7.4-screen held frame, scrolls an inner div |
| [littlebird-ai](littlebird-ai.choreo.md) | **No pins at all** on 17.9 screens; growth in place, travel capped at 15px |
| [savvia-studio](savvia-studio.choreo.md) | The dolly runs **backwards** — opens inside the monitor, pulls out to the room. Zoom factor 4.8954 = viewport ÷ glass; the screen layer tracks it at a constant 0.2043. Payload swaps type→video as the glass shrinks |
| [design-joinvoy-com](design-joinvoy-com.choreo.md) | Word-by-word reveal where "not yet" = `op 0 / blur 4px / +20px` on one 1.4s expo-out; a principles **reading spotlight** with a 0.70 floor; hero cleared by a linear fade over exactly 600px |
| [mymind-com](mymind-com.choreo.md) | **The control: 20.1 screens, zero pins, zero CSS blur, nothing scroll-linked.** De-emphasis by tinting to the ground; a search field that is one hairline on #ff5924 |
| [grida-co](grida-co.choreo.md) | Three pins of 1.9 / 1.8 / 2.4 screens; **selection chrome as the device frame**; the parallax ladder 8/22/45/75/100 % on one 70s base; a scale field labelled only at the focus |

## Navigation

| Sites | What it teaches |
|---|---|
| [nav-patterns](nav-patterns.nav.md) | **Ten navigations measured in one pass** — primeasialeather · sunday.ai · jobyaviation · inversa · brunellocucinelli · exoape · fourmula · realevate · cominvi (flowty would not open). Six of ten move the page itself; the distance moved predicts the duration far better than the style does. Rebuilt as a live bench at `artifacts/nav-library/index.html` |

## Catalogue

| Site | What it teaches |
|---|---|
| [designeer-xyz](designeer-xyz.md) | **The type bet inverted** — 13px body ×617, a 20px h1, one family, two weights, three greys. An inset 1300px frame on a `208px 1092px` grid, 3 cards of 347px at a 10px gutter. One curve (`cubic-bezier(.23,1,.32,1)`) at 150–220ms and **0 of 0** scroll reveal. Ships `list-cover` — `opacity .5 / blur 2px / scale .975` — the covered-panel state the nav set never measured |

Cross-site laws: [`../library.md`](../library.md), section
**Measured laws — choreography**.

`check-components.sh` is the fifth instrument: given a manifest of components and how
to provoke each one, it proves every one **moved** &mdash; by pixel diff, not by whether its
script loaded. It exists because a tween count is not proof: the Annnimate bench reported
"verified, 7 tweens" for four components that never moved a pixel, three of them because
the check scrolled at something that only answers a hover or a drag. It captures a frame
mid-flight as well as after, because a component that springs back to rest (a magnetic tag,
a hover state) is identical before and after and only the mid-flight frame proves it ran.

```bash
scripts/check-components.sh <manifest.json> [baseUrl]
```

`check-nav-states.sh` is the fourth instrument: it clicks each `[data-nav]` specimen in
a build and diffs the closed stage against the same stage with the panel removed. It
exists because the nav library shipped with three menus visible while closed and two
that could not be opened, and nothing else in this skill could see either fault.
