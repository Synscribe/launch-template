# Build sources — reach for these instead of hand-rolling

Companion to `library.md`. That file records what measured sites **do**; this one records
what you can **pull off the shelf** to do it. Keep them separate: a library existing is not
evidence anyone good uses it.

**Status flags carry the same meaning as in `library.md`.** **Verified** = checked this
session, link resolves, licence read. **Lead** = named in a source but not confirmed; treat
as something to check, never as a citation. A lead never justifies a dependency.

---

## Read this before you install anything

Three of the measured laws decide most of what below is usable. Check the need against
the law before the shelf.

| Law (`library.md`) | What it rules out |
|---|---|
| **Reading content is never hidden before it arrives.** 7 of 13 measured sites run zero scroll-reveals. | Most of the scroll-animation shelf. Decorative and canvas layers may animate in; a paragraph may not. |
| **One face dominates, one weight carries the page.** Top weight ≥60% of text nodes on 11 of 13. | Font-pairing galleries used as a shopping trip. Pick one face, then leave. |
| **A high `will-change` count is a smell, not a technique.** The calmest sites sit at 0. | Any library whose demo is its own selling point. grail-app ships 166 `will-change` on a backdrop that never animates. |

And one from the harness spec: checks gate on **evidence a choice was made**, never on
matching a menu. A library is a way to execute a decision you already made. If you are
browsing one to find out what to decide, stop and do the intake.

---

## The graph — need → source

### Scroll motion

| Need | Reach for | Status | Notes |
|---|---|---|---|
| Smooth / inertial scroll | **lenis** — `darkroom.engineering/lenis`, MIT | **Verified** — repo live, v1.3.x, 39 branches | It overrides native scroll. That breaks `scroll-behavior`, find-in-page position, and some assistive tech. Ship it only when the page is a sequence; never on a docs or pricing page. |
| Scroll-linked animation, timeline control | **GSAP** + ScrollTrigger | **Verified** — free since 30 Apr 2025 | See the licence note below. |
| Reveal-on-enter | **`IntersectionObserver`**, or Framer Motion `whileInView` | n/a | No dependency needed, and the laws say reveal *decoration*, not copy. The harness already owns this as DESIGN-07. |
| Native scroll-driven animation | CSS `animation-timeline` | **Verified** — baseline in Chromium/Safari, not Firefox stable | Zero JS. Needs a fallback branch. |
| Scroll-driven page *templates* | **Scrolltide** | **Lead** — no first-party site found; only an aggregator listing describing it as prompts + templates for Claude/Cursor/v0 | Prompt packs, not a library. Verify before paying. |
| 3D / scroll galleries | **GetLayers**, **MotionSites** | **Lead** — neither name resolved | Use Awwwards collections until these are confirmed. |

### Backgrounds and atmosphere

| Need | Reach for | Status | Notes |
|---|---|---|---|
| Animated WebGL background | **Vanta.js** — `tengbao/vanta` | **Verified** — repo live | Wraps three.js. That is the whole cost: three.js is ~150 kB gzipped for a background. Worth it for a hero that *is* the product; never for decoration. |
| A ground with texture | A **real photograph + a shader over it** | **Verified in-house** | kuote's settled method. CSS-generated landscapes were rejected outright ("so unprofessional"). See `[[kuote-launch-site]]`. |
| Grain / print unity | One fixed `<canvas>`, `pointer-events: none`, above every section | **Measured** — itsasidejob.com | Already in `library.md` → Mechanisms worth stealing. One node. |
| Stock gradients / 4K backgrounds | **backgrounds.supply** (incl. its Gradient Lab shader studio) | **Verified — and it is paid**, ~₹4,299 lifetime | The reel's on-screen "200+ Free Aesthetic Backgrounds" is wrong. Free alternates: gradients.fm, Unsplash gradient collections. |

### Components and sections

| Need | Reach for | Status | Notes |
|---|---|---|---|
| Copy-paste React animation components | **react-bits** — `react-bits.dev` | **Verified** | Copy-paste, not a dependency. Read what you paste; several entries animate content in, against the law above. |
| Interaction/micro-interaction mechanics (press · drag · hover · select · type · slide) | **Bencho** — `bencho.dev/blocks` | **Live 14 Dec 2026, licence UNREAD** — full source + MCP are **Pro** (€99/yr or pay-once); free tier previews a subset only | 43 copy-paste React blocks tagged by gesture (Slide-to-confirm, Rolling counter, Toast stack, Liquid toggle, Image compare, Tilt card…). Two cautions. **(1) Rights unconfirmed:** `/licence` and `/terms` would not render their clauses over fetch — read them in a browser before any block reaches a client page, and note the source itself is paywalled. **(2) For `micro-ui`, these are not drop-ins.** They are *operable* interactions; micro-ui visuals are non-operable 7–9s loops (SKILL.md: "No hover states, no click targets. These are illustrations"). Take the **mechanic** — the slide gesture, the counter roll, the toast cascade — and rebuild it as a loop on `_kit`, dropping the interactivity. Resolves the old "Bencho — Lead" in Sound below. |
| shadcn-convention building blocks | **Origin UI** (`syntax-syndicate/origin-ui`) | **Verified** | The reel says "OriginKit"; no such thing resolved. Strongest on form controls. Our repo is already shadcn — these drop in. |
| Component gallery / search | **21st.dev** | **Verified** | A registry over many authors. Quality varies per author, so treat a component as a lead until read. |
| Tailwind-native component set | **Spell UI** — `spell.sh`, MIT, ~33 components | **Verified — registry wired 14 Dec 2026** | Marquee, tilt card, shimmer text. Shimmer text is a slop tell in 2026; take the mechanics, not the effect. **Its "MCP" is the shadcn registry mechanism, not a server:** `@spell` → `https://spell.sh/r/{name}.json` is added to the repo-root `components.json`, so `pnpm dlx shadcn@latest add @spell/<name>` (or the shadcn MCP) pulls a block in. Free, no auth. We are already shadcn, so these drop straight in. |
| Premium landing sections | **unsection**, **details.so**, **Supahero** | **details.so verified via MCP**; the other two unresolved | `details.so` is reachable as an MCP, not only a subscription site — `search_inspirations` free, `get_inspiration` 3 credits. **Search SaaS and the structural part, never the client's customer industry**: its tags name the business in the picture, so a hospitality client returns restaurants and hotels. SKILL.md 1b has the rule and the evidence. |

| Footers | **footer.design** | **Verified** — HTTP 200, 14 Dec 2026 | Named in SKILL.md since the start but absent from this table until today, which is how "use the footer library for reference" resolved to browsing and building from memory: `references/dissections/` holds 12 `*.nav.*` records and **zero** `*.footer.*`. A gallery with no dissections behind it is not a library. Measure before building from it. |
| Navigation | **nav.supply** | **Verified** — HTTP 200, 14 Dec 2026 | Same omission, but navs escaped it: `scripts/dissect-nav.sh` plus 12 measured records exist, so there is something to build FROM. That pairing — a source on the shelf AND measured records behind it — is what makes a part buildable. |

### Type

| Need | Reach for | Status | Notes |
|---|---|---|---|
| Free-for-commercial display faces | **Fontshare** | **Verified** | Caution: Fontshare is download-only, so using one means committing font binaries. The harness plan rejected Switzer for exactly this and substituted Google-hosted variable faces. |
| What a face looks like in the wild | **Fonts In Use** | **Verified** | Specimens in situ, which is the only useful way to judge a face. |
| Free font catalogue | **Fontesk** | **Verified** | Licence varies per face. Read it each time. |
| Measured tracking values | `library.md` → *Type, measured across sites that render Inter* | **Measured** | Wise / Linear / mymind / ElevenLabs at each size. Use this before any gallery. |

### Sound

| Need | Reach for | Status | Notes |
|---|---|---|---|
| Interface sound | **uisfx** — `romainsimon/uisfx` | **Verified** — MIT code, **CC0 audio**, 10.2 kB runtime, zero deps | 78 semantic cues; call by meaning (`success`), not filename. Best licence on this page. Not `uifx`, which is a different, older package that ships no sounds. |
| The other reel name | **Bencho** — `bencho.dev` | **Resolved 14 Dec 2026** (founder link) | Not a sound library — it is the React **block** catalog now in the Components table above. It does sell sounds, but they are Pro-gated; **uisfx above stays the pick** (CC0, free, better licence). |

### Inspiration (not sources — inputs to a dissection)

**Awwwards**, **curated.design**, **Pinterest**, **Coolors**, plus the unresolved
**Kawaii** / **Kinetics** / **Animation Dictionary** text-animation galleries.

These are not on the shelf. Per `[[dissect-sites-dont-admire]]`, a site from any of them
enters the library only through `scripts/dissect-site.sh <url> <slug>` and a written
dissection citing numbers. A screenshot is not an entry. A link is not a mood board.

---

## From the Stoffregen sheet (8 Dec 2026)

Source: "9 Claude skills for websites that don't look AI-made", Joanna
Stoffregen / Labsbit AI — PDF the founder dropped 2026-12-09. Everything
below is a **Lead** unless marked otherwise; her install lines were taken
from each repo's README on 8 Dec 2026 and not re-verified here.

**Idea sites beyond ours** (we had details.so, siteinspire, refero,
Pinterest): **Awwwards** (one awarded site/day, with the tools it used),
**recent.design** (motion and interaction studies), **Codrops** (tutorials
with free demo code for effects), **Hover States** (experimental sites).

**Reference sites she keeps returning to** — dissect on demand, never from
the screenshot: premotio.com (Awwwards SOTD, designs fly across the page),
emblematica.agency, agrumeafarm.it (floating jars on scroll), seasats.com
(ocean-drone, layered scroll), 100yearsmonet.com, landonorris.com.
**casamomo.at is on her list and already measured** (casamomo-at.md) — her
caption, "one bold font, colours taken from the place itself, nothing
generic", matches what we measured (one weight ×2,282).

**Her 9 skills vs this harness:** frontend-design (anthropic), taste
(Leonxlnx) and impeccable (pbakaus) are already installed in this repo.
ui-ux-pro-max is a menu of 80 styles/194 palettes — conflicts with the
measured-not-chosen doctrine; skip. ThreeUI / MengTo's Skills are
drop-in-a-finished-section libraries — the exact skin-over-skeleton move the
Altair dry run killed; skip for harness work. **Worth a look when stage 5
motion comes up:** greensock/gsap-skills (official; Claude writes stale GSAP
by default) and emilkowalski/skills (micro-interactions: enter/touch/when
NOT to animate). Neither installed — decide at need.

**Her three pre-share checks** (phone, reduce-motion, credit what you
borrow) are already gates here: verify-build's 390px and reduced-motion
rows, and the dissection-citation rule.

---

## Licence notes worth reading once

**GSAP is free, with one restriction that is not "no licence".** Webflow made all of GSAP
free on 30 April 2025, Club plugins included (SplitText, MorphSVG and the rest shipped into
the main repo and npm package at 3.13). The terms are the **Standard "No Charge" licence**,
which still bars using GSAP to build a *competing* product — a tool that lets *users* create
or edit animations through a visual builder. Shipping animated pages is fine. Shipping a
visual animation editor inside Synscribe would need written permission. Flagging it because
the reel says "every premium plugin, free + no license" and that last clause is false.

**Fontshare faces are downloads, not a CDN.** Picking one means font binaries in the repo.
The harness plan already took this decision once and chose Google-hosted variable faces
instead — don't relitigate it per project.

**backgrounds.supply is a paid lifetime licence**, despite the word "Free" on screen in the
source reel.

---

## Provenance

Reels sent by Jaz 2026-12-01, watched and transcribed the same session
(`@fifbuilds`, `@hugomxnning`). The 24 names in the second reel were read off frames and a
whisper transcript; roughly half did not resolve to a real product, which is why every row
above carries a status. Do not restore a name to **Verified** without opening it.

Bencho resolved 2026-12-14 from a founder link (`bencho.dev/blocks`) — a React block catalog,
not the sound tool the reel implied. It is **not** Verified: the link is live but the licence
pages would not render their terms over fetch and the source is Pro-gated, so the rights have
not been read. Open `/licence` in a browser to close that out.
