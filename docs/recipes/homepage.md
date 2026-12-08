# Homepage: compose, prove, and launch

The homepage is an explicit App Router page, not a block registry. Its job is to tell the right visitor what the site offers, establish trust with real evidence, show a clear path to start, and make the primary action easy to reach.

Checklist priority and completion state live only in `docs/launch/checklist.json`. Review `HOME-01`, `HOME-02`, `HOME-03`, `SEO-02`, `FORM-01`, and `SOCIAL-01` while changing this page.

## Default order

Use this sequence unless the real product, audience, and proof justify a different one:

0. Shared header with the primary action.
1. Hero: what this is, who it helps, one primary action, and at most one secondary action.
2. Proof: a specific trust claim with approved logos, outcomes, or other evidence when the input is strong enough.
3. Problem: the situation the intended customer already recognises.
4. Consequence: the concrete cost or risk of leaving that problem unresolved. Do not invent urgency, losses, or fear.
5. Solution: one self-contained positioning summary that defines the offer, audience, and core mechanism.
6. Product: show how the solution works with a real interface, workflow, artifact, or example.
7. Benefits: translate four to six capabilities into outcomes the visitor can achieve.
8. Trust and objections: address fit, ownership, limits, security, integrations, and other real buying questions. Add approved quotes or case studies here when they are stronger with product context.
9. Pricing or getting started: show real pricing when it is approved and useful. Otherwise explain the shortest honest path to start without inventing a package or price.
10. Closing action: repeat the primary action.

The problem and consequence blocks must add different information. The solution defines the offer, the product block makes its mechanism tangible, and the benefits explain what changes for the customer. Merge adjacent blocks when the distinction would only create repetition, but preserve this question order.

The header, hero, and closing action must use the same label and destination. A long page may repeat that action once in the middle. Do not replace the real conversion route with a same-page anchor. Never add a pricing section until real prices, inclusions, and conditions are approved.

## Proof is optional until it is real

Never invent a customer, logo, number, quote, role, company, or approval to complete the layout. Omit a proof section when the project has no approved input. Do not publish sample logos as decoration.

The template uses a text-only bar naming its real stack as a baseline trust signal. That is product evidence, not customer proof. Replace or remove it when the client stack changes, and never style technology names as if they were customer logos.

The default proof position is directly after the hero. Use a claim plus logos rather than unexplained logos alone. Move the entire proof block after the positioning or capabilities only when the product must be understood first or the available names are not recognisable without context. Keep logos, outcome numbers, and quotes together instead of scattering weak proof across the page. Record the placement decision in the homepage source.

A useful number must describe either:

- system scale with a written definition and source; or
- a customer outcome tied to a named customer and measurement window.

Counts of pages, checklist levels, modules, or internal files are not customer outcomes. A quote needs approval plus the person's name, role, and company. Prefer two specific quotes over a wall of anonymous praise.

## Positioning summary

Write a connected introduction that explains what the product helps the visitor do. The heading and paragraph establish the category and audience together, so the paragraph can begin with the work rather than repeating the heading.

Use a shorter description for metadata and WebSite JSON-LD. Keep the brand, audience, capabilities and limits consistent across these surfaces. The visible introduction can use different wording and sentence lengths to read naturally; it does not need to repeat the metadata verbatim. Retain the primary keyword in the title and H1 and use it naturally in the opening context.

## Writing and length

Use natural sentence lengths and keep related ideas together. Lead with what the visitor can do, explain unfamiliar terms where they first appear, and cut repetition that adds no information.

Aim for eight to ten short sections when real proof exists. Keep each section below roughly one and a half screens. When the page becomes longer:

1. merge sections making the same argument;
2. split genuinely different audiences;
3. summarise a subject and link to `/uses` or `/blog`;
4. keep the primary action available in the sticky header.

Critical copy and links stay in server-rendered HTML. Animation may enhance a section but must preserve visible content without JavaScript and respect reduced motion.

## Implementation map

- Homepage composition and the proof-placement decision: `src/app/(marketing)/page.tsx`
- Route-local styling: `src/app/(marketing)/home.module.css`
- Canonical positioning sentence and public configuration: `src/config/site.ts`
- Shared primary action: `src/components/site-header.tsx`
- Metadata and FAQ/WebSite structured data: `src/lib/seo.ts`
- Conversion destination: `src/app/contact`
- Canonical readiness checks: `docs/launch/checklist.json`

Keep new homepage sections route-local. Promote a component only after a second real use. Do not add proof flags or a serialized section schema.

## Verification

1. Read the page top to bottom and remove repeated claims.
2. Confirm the primary action has the same label and `/contact` destination in the header, hero, and close.
3. Check that the visible introduction, meta description and WebSite JSON-LD describe the same offer accurately.
4. Confirm every rendered logo, number, and quote has a source and approval. If not, remove its section.
5. Check phone, tablet, and desktop widths. Confirm the closing action is reachable and the page does not end on a feature graphic.
6. Disable JavaScript and confirm the core copy, questions, and links remain present.
7. Run:

```bash
pnpm check
pnpm build
pnpm launch:audit --url http://localhost:3000 --mode template
```

Before production, repeat the audit against the deployed URL and record the relevant decisions in `docs/launch/checklist.json`.

## Removing optional sections

- Trust: remove its markup and any logo assets.
- Outcome numbers: remove the section and its page-local data; do not leave zero or placeholder values.
- Quotes: remove the section and its page-local data; do not retain unapproved quotes in source.
- FAQ: remove the visible section, `buildFaqJsonLd` call, and JSON-LD script together. Remove the helper only when no other route uses it.

The research behind the order and proof rules is recorded in `docs/homepage-ia.md`. It is background, not a second checklist.
