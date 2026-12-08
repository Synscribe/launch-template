# Homepage: compose, prove, and launch

The homepage is an explicit App Router page, not a block registry. Its job is to tell the right visitor what the site offers, establish trust with real evidence, show a clear path to start, and make the primary action easy to reach.

Checklist priority and completion state live only in `docs/launch/checklist.json`. Review `HOME-01`, `HOME-02`, `HOME-03`, `SEO-02`, `FORM-01`, and `SOCIAL-01` while changing this page.

## Start with the customer, not the sections

Do not scaffold the homepage from the section list before the customer story is understood. Establish this brief with the owner:

1. **Customer and job:** who is trying to do what, and what triggered the search now?
2. **Desired result:** what should be faster, safer, cheaper, or easier after choosing the offer?
3. **Anxieties:** what is the customer afraid will go wrong?
4. **Alternatives:** what would they use instead, what does each option do well, and where does it leave work behind?
5. **Mechanism:** what specifically makes this offer solve the problem?
6. **Proof:** which names, results, demonstrations, and product facts are real, sourced, and approved?
7. **Decision:** what does the customer need to know about fit, limits, price, and the next action?

Interview the owner when these answers are missing. Ask a small group of concrete questions at a time, reflect the answers back in the customer's language, and separate verified facts from claims that still need proof. If the owner has already supplied a detailed brief, use it instead of asking the same questions again.

The homepage should then read like one answer to that brief. Do not expose internal section labels such as “problem,” “agitate,” or “solution” unless the words are genuinely useful to the visitor.

## Narrative order

Use this sequence unless the real product, audience, and proof justify a different one:

0. Shared header with the primary action.
1. Hero: what this is, who it helps, one primary action, and at most one secondary action.
2. Proof: a specific trust claim with approved logos, outcomes, or other evidence when the input is strong enough.
3. Problem: name the customer's job, anxieties, and the situation they recognise.
4. Alternatives and consequence: explain what the usual starting points do well, where they leave work behind, and the practical cost of that gap. Do not invent urgency, losses, or fear.
5. Solution: define the offer and show the mechanisms that answer those anxieties.
6. Workflow: show the shortest credible path from starting point to result.
7. Outcomes: translate capabilities into changes the customer can expect, with honest qualifications.
8. Differentiation and proof: compare the relevant alternatives, answer objections, and add approved customer evidence where it helps the decision.
9. Pricing and questions: show real price and terms, then answer fit, ownership, limits, hosting, and other decision questions.
10. Closing action: repeat the primary action.

This is a reasoning sequence, not a requirement to render one section for every line. Merge adjacent ideas when that makes the page clearer. Split them when the customer needs a comparison, demonstration, or qualification to believe the next claim.

The header, hero, and closing action must use the same label and destination. A long page may repeat that action once in the middle. Do not replace the real conversion route with a same-page anchor. Never add a pricing section until real prices, inclusions, and conditions are approved.

## Proof is optional until it is real

Never invent a customer, logo, number, quote, role, company, or approval to complete the layout. Omit a proof section when the project has no approved input. Do not publish sample logos as decoration.

The template product homepage uses only sites the owner has identified as Launch Template projects. A client site must replace or remove those names. Never style technology names as customer logos or carry template proof into a client project.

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
- Primary-action destination: the approved route or external destination in `src/config/site.ts`
- Canonical readiness checks: `docs/launch/checklist.json`

Keep new homepage sections route-local. Promote a component only after a second real use. Do not add proof flags or a serialized section schema.

## Verification

1. Read the page top to bottom and remove repeated claims.
2. Confirm the primary action has the same label and destination in the header, hero, pricing block when present, and close.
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
