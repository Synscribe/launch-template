# Section build — dissect a reference per section, rebuild in the bible

Stage 5 doesn't build each section from imagination. **Every band of the page is
built from a measured reference** — the same dissect-then-rebuild discipline the
hero uses at Stage 2, now applied section by section. Details MCP (and the
details.so vault, which exposes real build code) is the per-section source.

**The load-bearing rule: structure from the reference, soul from the bible.** You
pull a section's *mechanism and layout* from the reference, then rebuild it in the
project's OWN tokens, type and restraint. Never bake the reference's colours or
type. If you paste N strangers' sections unchanged you get an effects zoo — which
breaks the project's own rules (character spent ONCE, motion stays quiet). The
page must still read as one system.

## Who picks (default: agent picks, you veto)

The founder set this: **the agent searches the category, picks the best-fit
reference itself, rebuilds it, and the founder rejects in the ledger if it's
wrong.** State the pick + 1–2 veto alternates (as Details links) so a veto is
one word. Don't gate every section — that was the slower path the founder
declined. (A build may override to "founder picks the loud sections" per project.)

## Section → reference source

| Section | Details category / vault |
|---|---|
| Nav | vault `navigation` |
| Under-fold logos | `logo`; spell.sh carousel/marquee |
| Features / how-it-works | `steps`, `services` |
| Social proof | `testimonial`, `stats` |
| CTA band | `cta` |
| Generic section shells | vault `section` |
| Cross-cutting motion | `scroll-animations`, `page-transition`, `section-transition` — **bound to the motion contract (jaz rule 11): no scroll-jacking, one-shot reveals + hover micro-transitions only** |

**Code sources:** the details.so **vault** (free + paid) and spell.sh docs carry
real, copyable build code. Details MCP delivers a reference's verified mechanism +
cited source through `get_inspiration` → `read_inspiration_source`/`bundle`.

## The per-section loop

1. **Inventory** the page's sections from `homepage-spine.md`.
2. **Search** — `search_inspirations` for the category with a one-line
   `projectContext` + `projectBrief` (industry, this section's job, related
   industries). Searching + refining is **0 credits**; pass `excludeSourceDomains`
   so no one site dominates the page.
3. **Pick** — agent chooses best-fit (register + mechanism, not the reference's
   colour); names the pick + veto alternates in the ledger.
4. **Pull** — `get_inspiration` (1 credit) → read the **mechanism map** and the
   **cited source** (`read_inspiration_source` on `instructions.md`,
   `mechanism.json`, the source files). Read the code, not just the summary.
5. **Rebuild in the bible** — reconstruct the mechanism/layout using the project's
   tokens (`bible.css`), type scale and the project's own content. Own content
   only — real logos/photos come from the client; labelled placeholders until
   then (never fake a real brand's SVG).
6. **Measure + log** — contrast AA on every text slot, motion laws, desktop +
   phone widths; fix misses; log the pick + verdict in the ledger.

## Worked example — Solder's under-fold logo strip

- Searched `logo` with Solder's context → 10 options, 0 credits.
- Agent-picked **Interfere** (interfere.com) — a restrained SaaS logo *marquee*;
  closest register, even though its ground is black.
- `get_inspiration` → mechanism: two duplicated logo tracks translate left through
  a mask-faded viewport, **30s linear infinite**, stationary label, one-shot
  fade/blur entrance, **reduced-motion disables the drift**.
- Rebuilt in Solder's tokens: off-white paper (not black), `--ink`/`--mono`,
  hairline divider, integration wordmarks as placeholders, `-50%` duplicated-track
  loop, mask-faded edges. File: `shire/brand/solder/section-logos.html`.
- **Measure caught one miss**: the label was `--ink-3` (11px) — Solder's bible
  restricts ink-3 to ≥18px. Bumped to `--ink-2` (AA). That's step 6 earning its
  place.

The reference gave the *marquee mechanism*; the bible gave the *look*. Nobody
could tell it came from a black SaaS site — which is the whole point.

## Motion: take the structure, drop the scroll driver

A reference's **scroll driver is rarely the mechanism you want.** Many strong
section references (steps, features, galleries) are built on Lenis smooth-scroll +
pinned/scrubbed ScrollTrigger — exactly what jaz rule 11 forbids. The *structure*
(the layout, the state-per-step, the indicators) is what transfers; the
scroll-jack is not. Re-drive the same structure with **click + quiet auto-advance,
one-shot reveals, hover** — look for a click path the reference already has (most
step-walkers do) and keep that, cut the rest. Dropping the driver is a rebuild
decision, not a rejection.

## Worked example 2 — Solder's features / how-it-works

- Searched `steps`/`services` → agent-picked **Ponder** (ponder.ai): a 45/55 split,
  left numbered step-list that expands, right product scene that changes per step,
  ring indicators. Strongest structural fit (product-UI-led, mono, technical).
- `get_inspiration` → mechanism was a **Lenis + pinned ScrollTrigger sticky
  sequence** (scroll-jack). Its `active-step-navigation` already supported **click**.
- Rebuilt in Solder tokens: same structure, **driven by click + auto-advance with
  a filling ring** instead of scroll; three scenes (detect → trace blast radius →
  fix) crossfade in the product card, reduced-motion shows them static. File:
  `shire/brand/solder/section-features.html`. The scroll-jack was cut, not kept —
  that's the motion rule doing its job.

## Honest limit

A good reference gives structure, never soul. The page's coherence — one token
set, character spent once, quiet motion — is the harness's job on rebuild, not
the reference's. A section that arrives louder than the page's register is a
rejection, not a tweak: re-pick, don't patch.
