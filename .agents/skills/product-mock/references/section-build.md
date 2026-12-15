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

## Section → where to source it

Some section types already have a **pre-built library** in the harness — use it
first; only fall through to a fresh Details pull when nothing fits.

| Section | Source (library first, then Details) |
|---|---|
| **Nav** | the **nav library** — `scripts/dissect-nav.sh` + `check-nav-states.js` + `dissections/nav-patterns.nav.md` + `artifacts/nav-library` (ten measured navs). More via vault `navigation`. |
| **Footer** | **`footer-library.md`** + `scripts/dissect-footer.sh`. |
| **Features / how-it-works / solution** | the pre-studied **`[[section-motion-catalogue]]`** (21 sections, motion attached) — pick here first; else Details `steps` / `services`. |
| **Under-fold logos** | **Interfere** (logo marquee) is studied in `[[section-motion-catalogue]]`, with a full worked example (→ Solder strip) below; more via Details `logo` / spell.sh. |
| **Social proof** | Details `testimonial`, `stats`. |
| **CTA band** | Details `cta`. |
| **Pricing / FAQ / other** | no library yet → Details `section` + the owning category, **studied just-in-time** per "Study the animation" below. |
| **Cross-cutting motion** | Details `scroll-animations` / `page-transition` / `section-transition` — subject to the motion contract (two kinds of scroll, below). |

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
   phone widths; fix misses; log the pick + verdict in the ledger, **and add the
   section's row to `brand/section-manifest.md`** (slot · source id · scroll-kind ·
   motion-matched · contrast). This is a hard gate: `check-section-manifest.sh`
   runs in the pre-commit hook and **fails the commit on any blank cell** — so a
   section cannot ship without recording the measured source it came from and
   confirming its motion was matched (not approximated). It's the deterministic
   backstop that makes every agent walk this loop, not just read it.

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

## Study the animation, not just the layout (founder, Dec 2026)

The failure mode: rebuild the reference's *layout*, read the motion *description*,
and **approximate** the animation. The founder's catch — "you need to study the
animation properly, not just layout." A section that matches the layout but
approximates the motion feels subtly wrong, and that wrongness is the AI tell.

For **every** section with motion, before building:
1. **Watch the real motion.** The Details bundle carries a video (`videoUrl`) and
   ordered frames — study them with the watch-skill for the *feel* (snappy vs calm,
   discrete snap vs continuous morph, what actually moves). Scroll-capture clips
   confirm feel but not exact easing.
2. **Take the exact numbers from `mechanism.json` + the cited source**, which is
   where the precise easing/duration/stagger live — that is the ground truth. Copy
   them; don't invent your own timings.
3. **Match every motion detail, not just the big one.** The small ones are what
   make it real. Misses from the Solder build, caught on review:
   - a selected item's background **snapped** instead of easing in (200ms ease-out);
   - the active product mockup should **gain a shadow** on selection — omitted;
   - an entrance used a 0.2s delay where the reference used **1s**.
   None of these show in a layout screenshot; all of them change the feel.
4. **Verify the motion live** (the state mid-transition, not just the end state) —
   see `[[verify-the-closed-state]]` / `check-components`. A build screenshot is not
   motion fidelity.

The founder's curated features/solution pool is **already studied** in
`[[section-motion-catalogue]]` — 21 reference sections with their exact easing/duration/stagger
and a four-family synthesis. Pick a section from there and the motion comes attached;
only study a NEW reference from scratch.

## Motion: two kinds of scroll (founder update, Dec 2026)

A "scroll transition" is not one thing. Separate them before you build:

- **Scroll-LINKED one-shot entry reveal (the safe default):** the section
  fades/rises **once** as it enters the viewport, then settles; the page scrolls
  normally, content stays still. Polar's pattern — IntersectionObserver, ~−12%
  root margin, one ~900–1000ms transition, observer disconnects after the first
  hit, reduced-motion shows it immediately. Stagger the children. Low-risk, always
  on-register. Reach for this first.
- **Scroll-JACKING (allowed when it's built well — NOT the default):** the section
  pins and a timeline scrubs to scroll position (Lenis + pinned/scrubbed
  ScrollTrigger). **This updates rule 11's blanket "no scroll-jacking."** The
  founder's call: it's fine *if executed well* — smooth, never janky or trapping,
  reduced-motion-safe, working on trackpad, keyboard and mobile, and the page
  never feels stuck. It's still the loud, high-risk move, so it must EARN its
  place and clear that execution bar. The bar is the gate, not a ban.

**Who may reach for the scroll-jack:** a designer in the loop (or the founder
asking for it) — because "built well" is a judgment only an eye can make. A
non-designer-driven agent that cannot verify the execution defaults to the
one-shot reveal; it does not guess a scrubbed timeline and hope. When you do build
one, verify it live (trackpad feel, keyboard scroll, mobile, reduced-motion) and
say what you checked — an unchecked scroll-jack is the banned kind by another name.

So when a reference's mechanism is a scroll-jack you don't intend to keep, take
the structure and change the driver to a one-shot entry reveal or click. Changing
the driver — or keeping it and building it well — are both valid; shipping a
half-built scrubber is not.

## Worked example 2 — Solder's features / how-it-works

Two references, and the choice between them IS the motion lesson:

- First pass searched `steps` → **Ponder** (ponder.ai): left step-list + per-step
  product scene. Great structure, but its driver was a **Lenis + pinned
  ScrollTrigger scroll-jack**. Rebuilt it click-driven — fine, but a click stepper
  isn't a "scroll feel."
- The founder asked for a scroll transition, pointing at **Polar** (polar.sh). Its
  how-it-works is NOT a scroll-jack: three outlined cards with fine-line SVG
  diagrams that **fade/rise once on scroll entry** (IntersectionObserver, −12%
  margin, 1s, diagrams stay still). That's the allowed kind.
- Final build took **Polar's pattern** in Solder tokens: a two-line heading + three
  4:5 outlined cards, each a fine-line diagram in Solder's own node/edge language
  (lineage fork · freshness tracks with a copper break · blast-radius with a copper
  return-arrow fix), revealed on entry with a per-card stagger; reduced-motion
  shows them immediately. File: `shire/brand/solder/section-features.html`. Polar's
  fine-line diagrams happened to BE Solder's schematic language — a sign the
  register was right.

## Honest limit

A good reference gives structure, never soul. The page's coherence — one token
set, character spent once, quiet motion — is the harness's job on rebuild, not
the reference's. A section that arrives louder than the page's register is a
rejection, not a tweak: re-pick, don't patch.
