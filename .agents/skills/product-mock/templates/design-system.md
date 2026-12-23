<!-- Stage 4 output. Copy to the client repo as brand/design-system.md and fill.
     It is the COMPONENT SYSTEM: the inventory, states, patterns, token
     taxonomy wiring and accessibility floor every harness-built site needs.
     It does NOT restate the brand guide's token VALUES — those live in
     brand/style-guide.md (bound) and system/tokens.css (the one token home).
     This file says WHICH components exist, WHAT states each must define, and
     WHAT must be built before Stage 5 may start. The field scaffolding below
     (the inventory, the state set, the a11y rows, the WCAG SC numbers) is from
     best practice and is fixed; the <...> cells are the per-client fills.
     Rule, same as every file in this harness: a component with no /dev
     specimen is not in the system, it is a promise. The gate checks the
     specimen exists; the reviewer checks it is good. -->

# <company> — design system

Tokens bound in `brand/style-guide.md`; one token home at `system/tokens.css`;
live specimens at the `/dev` guide route (`system/guide.html` + the real
component modules). This file is binding on every page.

## Build order (why this is a gate, not a checklist)

**Stage 5 build may not start until every component in the inventory below has a
`/dev` specimen and `tokens.css` carries every foundation category.** A build
that invents components route-by-route is how two sites through this harness end
up with four buttons and three card grammars. Agree the system here; compose
from it there. `stage-gate.sh` refuses Stage 5 until this file's completeness
block (bottom) is satisfied.

---

## 1 · Token taxonomy — three tiers, aliased one direction

Values live in `style-guide.md`; this is how they are STRUCTURED so the brand
can be re-themed in one place.

| Tier | What it is | References |
|---|---|---|
| **Primitive** | raw value, no intent (`--blue-500`, `--gray-100`) — what the value *is*, not what it is *for* | nothing — holds the literal value |
| **Semantic** | the role / decision (`--color-text-primary`, `--color-action-bg`) — how consumers interact with tokens | aliases a primitive (or another semantic) |
| **Component** | a decision scoped to one component (`--button-bg-hover`) | aliases a **semantic** token |

**The rule: components reference SEMANTIC tokens, never primitives.** Reaching
past the semantic layer to a raw value hardcodes it and breaks theming. Casing:
`kebab-case` for CSS custom properties. Name pattern:
`category-concept-property-[variant]-[state]-[mode]`
(e.g. `color-action-background-secondary-hover-on-dark`).

### Foundation token categories — `tokens.css` must carry each (check: present?)

- [ ] **Colour** — primitive ramps per family (brand, neutral, accents, `50…900`) → semantic roles (`text-{primary|secondary|muted|inverse}`, `bg-{default|subtle|elevated|inverse}`, `border-{default|subtle|strong}`, `action-bg-{primary|secondary}`, `link-{default|hover}`, `focus-ring`) → state colours (`feedback-{success|warning|error|info}-{bg|text|border}`). Marketing extras: `gradient-{from|to}`, `overlay-scrim`.
- [ ] **Typography** — families (`sans|serif|mono|display`) + scale per step (`size`, `line-height`, `weight`, `letter-spacing`) → composite roles (`text-{display|h1|h2|body|caption|eyebrow}`). Values bound in style-guide.
- [ ] **Spacing** — one 4/8-based scale (`space-{0,1,2,3,4,6,8,12,16,24…}`) → semantic (`space-section-y`, `container-padding-{sm|md|lg}`, `gap-*`).
- [ ] **Radius** — `radius-{none|sm|md|lg|full}` → `radius-{button|card|pill}` (one number per peer set — the sameness is the craft).
- [ ] **Shadow / elevation** — `shadow-{xs|sm|md|lg}` → `elevation-{card|dropdown|modal|popover}`.
- [ ] **Border / line** — `border-width-{sm|md|lg}`; colour reuses `color-border-*`.
- [ ] **Breakpoints** — `breakpoint-{sm|md|lg|xl|2xl}` with px.
- [ ] **Z-index** — semantic only: `z-{base|dropdown|sticky-nav|overlay|modal|popover|toast}`.
- [ ] **Container / grid** — `container-max-{sm…2xl}`, `container-gutter`, `grid-columns`, `grid-gap`.
- [ ] **Motion** — `duration-{fast|normal|slow}` + `easing-{standard|accelerate|decelerate|emphasized}` (curves bound in style-guide, cited to a measured site via `fit-ease.py`).
- [ ] **Iconography** — `icon-size-{sm|md|lg}`, `icon-stroke-width`.
- [ ] **Opacity / blur** (if used) — `opacity-{disabled|muted|overlay}`, `blur-{backdrop|glass}`.

---

## 2 · Component inventory — build every row before Stage 5

Only what a marketing/launch site ships; no data-grid/app-shell machinery. Fill
`/dev specimen` with the path once built; `✓`/blank in `done`.

### Actions
| Component | Variants | Sizes | States needed | /dev specimen | done |
|---|---|---|---|---|---|
| Button | primary · secondary · tertiary/ghost · destructive · icon-only | sm · md · lg | default · hover · active · focus-visible · disabled · loading | | |
| Link | inline · standalone · nav | — | default · hover · focus-visible · visited | | |

### Forms (short marketing forms: waitlist / contact / newsletter)
| Component | Variants | Sizes | States needed | /dev specimen | done |
|---|---|---|---|---|---|
| Text input | with-label · with-helper · with-error | sm · md · lg | default · hover · focus-visible · disabled · error · (success) | | |
| Textarea | — | — | same as input | | |
| Select | native · custom · multi | sm · md · lg | same as input | | |
| Checkbox / radio | single · group | — | default · hover · focus-visible · checked · disabled · error | | |
| Toggle / switch | — | sm · md | off · on · focus-visible · disabled | | |

### Containers
| Component | Variants | Sizes | States / notes | /dev specimen | done |
|---|---|---|---|---|---|
| Card | default · feature · pricing · testimonial · media | — | hover (if interactive); one radius per set | | |
| CTA banner | full-bleed · contained · split | — | owns its own surface + spacing | | |
| Section wrapper | default · alt-bg · full-bleed | — | owns vertical rhythm + max-width | | |

### Navigation
| Component | Variants | Sizes | States / notes | /dev specimen | done |
|---|---|---|---|---|---|
| Header / nav | transparent-over-hero · solid · sticky-condensed | — | + mobile menu (hamburger → drawer, focus-trapped) | | |
| Footer | multi-column · minimal | — | legal row · wordmark · labelled social | | |
| Tabs | default · pill | — | default · hover · focus-visible · selected | | |
| Breadcrumb (blog/docs) | — | — | current-page not a link | | |

### Feedback
| Component | Variants | Sizes | States / notes | /dev specimen | done |
|---|---|---|---|---|---|
| Alert / inline banner | info · success · warning · error | — | colour + icon (never colour alone) | | |
| Toast | info · success · warning · error | — | auto-dismiss + manual; polite live region | | |
| Tooltip | — | — | keyboard-reachable; not the only home of info | | |
| Modal / dialog | default · confirmation | — | focus trap · Esc closes · returns focus | | |

### Content
| Component | Variants | Sizes | States / notes | /dev specimen | done |
|---|---|---|---|---|---|
| Badge / chip | status · category · "new" · removable | — | removable = focusable control | | |
| Avatar | image · initials · placeholder | sm · md · lg | group/stack | | |
| Wordmark / logo | primary · monochrome · on-dark | — | a defined slot, never an ad-hoc image | | |
| Media slot | image · video · illustration | — | aspect-locked frame; fills a `--ground` token, not a baked file | | |
| Pricing table | 2–4 tiers | — | highlighted tier · per-tier CTA · monthly/annual toggle | | |
| Accordion / FAQ | single-open · multi-open | — | real `<button>` trigger (`aria-expanded`) · expanded/collapsed | | |
| Stat / metric block (optional) | — | — | figures from the intake set only | | |

---

## 3 · The state set (every interactive component)

`default · hover · active/pressed · focus-visible · disabled · loading ·
error/success (inputs) · selected (tabs/toggle/checkbox/radio) · read-only (inputs)`

- **Mandatory for all interactives:** default, focus-visible, disabled.
- **Mandatory for pointer-actionable:** hover, active.
- **Mandatory where validation exists:** error (red border **+** message linked by `aria-describedby`).
- **Required for any async action:** loading (form submit, async CTA).
- **Cross-cutting law:** no state relies on colour alone — pair colour with border, underline, icon or weight.

Worked matrix (copy the shape for each component entry):

| | default | hover | active | focus-visible | disabled | loading | error | success | selected |
|---|---|---|---|---|---|---|---|---|---|
| **Button** | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ (async) | — | — | — (toggle-btn only) |
| **Text input** | ✓ | subtle | — | ✓ | ✓ | optional | ✓ | optional | — |

---

## 4 · What each component entry documents

`name · purpose · anatomy · variants · sizes · states (all applicable, shown) ·
tokens used (semantic only, no raw hex) · behaviour/responsive (works to ~320px)
· do · don't · a11y (semantic element, keyboard model, ARIA, focus flow,
contrast) · content/i18n (strings prop-driven, sentence case, verb-first labels)
· live specimen (a default AND an interactive one on /dev) · status`

The do/don't pairs are THIS project's own rejected moves (from `direction.md` /
forbids), never generic.

---

## 5 · Patterns — components composed into page sections

Each maps to a `homepage-spine.md` slot. The shapes come from THIS client's
measured references (`page-plan.md` names the source per section) — this table
only says which components a section is built from.

| Pattern | Composes |
|---|---|
| Nav + menu | logo link · nav landmark · dropdown/mega · primary CTA · mobile drawer · skip-to-content |
| Hero | h1 · subhead · primary CTA (+ optional secondary / inline email form) · media slot |
| Social-proof strip | logo row (alt text) · caption · (marquee → reduced-motion/pause) |
| Feature grid | feature card = icon + h3 + body; 2–4 cols or alternating image/text |
| How-it-works | ordered steps = number badge + heading + copy + optional illustration |
| Pricing | 2–4 plan cards · one recommended · monthly/annual toggle · comparison rows |
| Testimonial | quote + attribution (name/role/company/avatar); card/grid/carousel |
| FAQ | accordion = `<button>` trigger (`aria-expanded`) + collapsible panel |
| CTA section | heading + line + primary button (and/or inline form) |
| Footer | footer landmark · grouped link columns · wordmark · legal · labelled social · optional newsletter form |
| Form layout | label + input + helper + inline error (`aria-describedby`) + required cue (non-colour) + submit; RHF + Zod; handle success/error/loading |

---

## 6 · Accessibility floor — checkable, with the WCAG criterion

| Field | Check | WCAG SC |
|---|---|---|
| Visible focus (all interactive) | every control has a visible focus indicator, keyboard + programmatic | 2.4.7; appearance 2.4.11 (2.2) |
| Focus-indicator contrast | ≥ 3:1 vs adjacent | 1.4.11 |
| Text contrast | normal ≥ 4.5:1; large (≥24px / 18.66px bold) ≥ 3:1 | 1.4.3 (`verify-build.sh` re-checks composited) |
| Non-text contrast | icons, borders, focus rings, state borders ≥ 3:1 | 1.4.11 |
| Target size + spacing | pointer targets ≥ 24×24 px (AA; 44×44 enhanced) | 2.5.8 |
| Real labels | persistent visible label; placeholder never the label; hidden label on icon/search inputs | 3.3.2 (name 1.3.1 / 4.1.2) |
| Colour not the only signal | status/selection/error/links carry a non-colour cue | 1.4.1 |
| Reduced motion | honour `prefers-reduced-motion`; pause/stop for auto-moving content | 2.3.3 / 2.2.2 |
| Landmarks + headings | one h1, no skipped levels, mapped to visual hierarchy; regions as landmarks | 1.3.1 / 2.4.6 |
| Alt text | meaningful images get alternatives; decorative marked empty; no info only-in-image | 1.1.1 |
| Keyboard + focus order | all functionality by keyboard; no trap (except open modal); order matches visual, across breakpoints | 2.1.1 / 2.1.2 / 2.4.3 |
| Reflow / zoom | usable at ~400% with no horizontal scroll | 1.4.10 / 1.4.4 |

(Numbers anchored to WCAG 2.2 Quick Reference, w3.org/WAI/WCAG22/quickref.)

---

## 7 · Governance

- **One token home** (`tokens.css`); a page-scoped `:root` breeds mirrored hexes.
- **The `/dev` guide imports the real component modules** — default + playground per component, never a hand-restated page.
- **Change = parent / child / ask** (`design-system.md` doctrine §4b): same component when only content/placement changes; a named guide-rendered variant for a recurring semantic need; a new child only when it has a real second consumer.
- **Migration ends with deletion** — dead styles removed after a consumer grep, checks re-run, narrow+wide inspected, a written list of what migrated / was retained / is unverified.
- **Forbids are cumulative** — every founder rejection becomes an entry in `gates/forbids.json` the day it is said.

---

## Completeness (the gate reads this)

Stage 5 may start only when ALL are true:

- [ ] `system/tokens.css` exists and carries every §1 foundation category.
- [ ] Every component in §2 has a `/dev specimen` path filled and `done`.
- [ ] Each built component defines its mandatory states (§3).
- [ ] The `/dev` guide route renders from the real modules (not a restated page).
- [ ] The §6 accessibility floor is stated and `verify-build.sh` passes AA + reduced-motion.
