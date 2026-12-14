# The shared design system — rules for every client site

Doctrine, founder-instituted 4 Dec 2026. The style guide holds the client's
VALUES; the design system holds the COMPONENTS that consume them. A harness
site that reaches its second surface without this discipline grows the same
rot every time — the evidence below is all from the kuote repo, audited the
day these rules were written.

**The standing rule, before the mechanics:** any UI request on a
harness-built site starts by checking the design guide and the existing
shared components. Compose from what exists. Extend a shared component when a
recurring need warrants it. Update the guide page in the same change. Never
start a new surface by writing fresh CSS for an object that already has a
canonical component.

---

## 1 · One token sheet, one home

Every brand token — colour, type roles, the spacing ladder, the radius
ladder, shadows, motion curves — lives in the one stylesheet every route
loads (the project's existing theme mechanism; in a Next app, `globals.css`
or its `@theme`). Semantic names. Document in the guide where to change a
site-wide decision (the token) and where to change a single component (its
own sheet).

What happens otherwise, measured on kuote: the ladder (`--s50…--s1000`,
`--cast`, the ink steps) lived in `kuote-page.css` under a page-scoped
`@layer base :root` — so `product-directory.module.css` hardcoded the same
hexes with the comment "values mirror the kuote page tokens", and
`cta-banner.css` carried `var(--s500, 40px)` fallbacks against the sheet
being absent. Three spellings of one truth; the mirror had already drifted
(hub hover shadow ≠ `--cast-lift`). A mirrored hex is a token that stopped
being one.

Corollary gate (intake §1.2): every `var(--…)` reference must resolve
against the token sheet. The inverse check is as cheap: a raw hex in a
component/module sheet that equals a token's value is a mirror — point it at
the token.

## 2 · Canonical parents with slots

The CTA banner and each recurring card grammar get ONE parent component. The
parent owns the surface, spacing and responsive behaviour; the page supplies
content through slots/props (heading, supporting copy, actions, optional
media) and composes parents into layouts. A reusable component owns its own
stylesheet (intake §2.1 — the banner button that rendered as bare text on
pages that didn't import the homepage sheet).

- **Same component when only the copy, image, action or placement changes.**
  Kuote's homepage feature card and hub card are one grammar that drifted
  apart in the dark: radius 16 vs 20, padding 24 vs 18, two hover recipes.
- **A variant only for a recurring semantic, interaction or layout need** —
  named, documented, rendered in the guide. Kuote's genuine variant: media
  on top (hubs — the micro-UI is the argument) vs media below the words
  (homepage). A genuinely different grammar stays its own component with the
  reason written down: the blog's cover-led card (the image IS the card) is
  not a feature-card variant.
- **Extract a child when it has a real second consumer, and show the reuse
  in the guide.** Kuote's forest pill existed three times (banner, hub hero,
  page sheet) — that is a child component, not a style to re-type. A surface
  that is itself a link renders the pill as a `span` wearing the class;
  never a link inside a link.
- Constraints the parent must encode, not each call site: on kuote, every
  CTA books a demo at `/contact` — the canonical banner hard-codes that so a
  page cannot drift it.

## 3 · Layout and radius law

Document per site: alignment, container paddings, inter-element spacing,
grid behaviour, responsive stacking, and how nested surfaces use the radius
ladder. Two nesting laws, both checked on the RENDERED result (borders and
uneven insets bend the arithmetic):

- **Evenly inset child intended concentric:** inner = max(0, outer − inset),
  measured from the edge that defines the outer curve.
- **Zoomed stage inside a card well:** stageRadius × zoom < cardRadius.
  Kuote evidence: the founder caught 20-outer vs ~17-inner as *right* and
  16-outer vs ~16.4-inner as *wrong* by eye ("you should know better for
  design rules right?") — and the homepage shipped the inverted pair for
  weeks after the hub was fixed, because the fix lived in a copy.

Keep one nested-surface example rendered in the guide page so a regression
is visible, not theoretical.

Composition overrides live with the page, values live with the component —
and an override on a shared base must not depend on bundle order: qualify
the selector (`ul.grid` over the shared `.fc-grid` base) rather than betting
on import sequence.

## 4 · The guide is a page that imports the real components

A `/dev` design-guide route that renders the actual tokens (swatches built
from the live `var()`s, never re-typed values) and the same component
modules the pages import. A guide that restates values by hand is one more
mirror. It shows, per component: the default; the supported variants; a
long heading; missing optional content (an optional slot reserves its box —
intake §2.7); narrow and wide containers; keyboard focus on the interactive
pieces. Plus a short "where to change what" map.

Visual direction section: a small set of annotated, project-approved assets
(for kuote: the five baked grounds, with the ICM treatment and what each
carries — image treatment, surface styling, the type's negative tracking).
No approved references yet → label the direction **provisional** and derive
it from the strongest existing pages.

## 4b · When the founder asks for a change: parent, child, or ask?

Who gets the change is a rule, not a judgment call per request:

- **A design correction → the parent.** "The padding is too thick", "the
  shadow is heavy", "the corner looks wrong" — if it is wrong here it is
  wrong everywhere; fixing one copy is how drift starts. Change the shared
  component, then state the blast radius: every surface it appears on, with
  shots.
- **A content change → the page.** Copy, image, which action, placement:
  slot material the page owns. The parent is untouched.
- **A token value → site-wide, said out loud.** Name the effect while doing
  it ("that recolors every forest surface"); a site-wide change must never
  arrive as a surprise.
- **The ONE case to ask:** the request would make this instance look
  different from its siblings ("make the cards on /uses bigger"). That forks
  into parent-change vs new variant, and only the founder can resolve it —
  one question: "everywhere, or just here?" A "just here" that recurs for
  the same reason is a variant: name it, document the need, render it in
  the guide.

Default is parent-first. The founder's corrections are design corrections
("all the cards in the hubs both hubs"); asking is reserved for the
genuinely forked case, not every tweak.

## 5 · Migrate and verify, then delete

Replacing a duplicate with the shared component is not done until:

- the dead styles are deleted — after grepping for remaining consumers
  (the guarded-append trap's cousin: a selector can serve a second purpose
  you didn't write);
- the project's own checks pass (`verify-build`, conformance, the family
  audit if the surface carries visuals);
- representative pages are inspected at narrow and wide widths — copy and
  actions still work, long content fits, nested corners read concentric;
- content, links, behaviour and accessibility survived the consolidation
  (the stretched-link card keeps its `h3 > a` semantics; focus-visible
  stays).

Finish a migration by listing: pages migrated, variants retained and why,
anything not verified.

## 6 · Status per client

**kuote (audited 4 Dec 2026, migration NOT yet executed — founder has not
asked for the site change):** canonical `CtaBanner` exists and is the model;
duplicates found and waiting: token sheet split across `globals.css` +
`kuote-page.css :root` with mirrored hexes in
`product-directory.module.css`; three pill-button copies; homepage
`.kuote-feature` vs hub `.card` drift (16/24 vs 20/18, homepage radius
nesting inverted); no design-guide route. The blog `PostCard` is a retained
grammar, not drift. When the founder says go: tokens → `globals.css`,
`PillLink` + `FeatureCard (media top|bottom)` under `src/components/ui/`,
guide at `/dev/kuote/design`, then the §5 protocol.
