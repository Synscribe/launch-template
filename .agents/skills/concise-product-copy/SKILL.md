---
name: concise-product-copy
description: Use when writing, editing or auditing product website copy, SEO landing pages, H1s, metadata, slugs, CTAs or interface messages for clear language, search intent, customer pain points and credible storytelling.
---

# Concise product copy

Help someone understand the offer and take the next step with little reading. Preserve the meaning before reducing the words.

For public website pages, audit clarity, SEO and persuasion together by default. Brevity must preserve the target keyword, searcher's expected answer and evidence needed to make a decision. Interface messages do not need page-level SEO checks.

## Establish the page brief

Identify the audience, page type, primary target keyword, related searches, search intent, offer and next action from the supplied brief or existing research. If the target is unknown, mark it unconfirmed; do not invent keyword demand or claim a complete SEO pass. Inspect current search results when researching intent, keeping observations separate from assumptions.

Read the root `AGENTS.md` Brand voice and On-page SEO rules. Use `docs/launch/checklist.json` as the sole launch requirements and status record, especially `SEO-02`, `HOME-01`, `HOME-02` and `HOME-03`; consult `docs/recipes/homepage.md` for homepage composition and its shared positioning/metadata requirement. For a blog index, also review `CONTENT-01` and `docs/recipes/blog.md`. Identify the outcome the audience is trying to achieve, use `<Topic> Blog` for the metadata title and `<Topic>` for the H1, and make the description explain why the publication is useful to someone pursuing that outcome. Treat a generic “Blog” title, an internal product category, or a description that merely announces articles as an issue. Do not create a parallel checklist. Keep character ranges as drafting aids, not search-engine cutoffs.

## Inspect SEO with the copy

Follow `SEO-02`’s field order: metadata title, meta description, actual H1, first 200 visible words and applicable real dates. Preserve the primary search phrase and its audience or intent when editing:

- **SEO title:** put the primary phrase at the beginning.
- **Meta description:** use the phrase near the beginning in a useful, natural sentence.
- **H1:** start with the phrase where it reads naturally; keep the topic explicit.
- **Opening paragraph:** use the phrase or a close variation early, without awkward repetition. Read the heading and paragraph together.
- **Supporting headings and body:** use related terms where they explain the feature or workflow.
- **URL:** keep the descriptive slug stable; shortening copy alone is not a reason to change it.

Inspect actual heading markup rather than judging type size. Keep one clear main H1 as a clarity convention, not an assertion that multiple H1s cause an automatic ranking penalty.

Also inspect the slug, section coverage and relevant internal links. New slugs should be descriptive, hyphenated and use the target topic; prefer stable wording over changeable years or list counts. For existing URLs, record a migration need in `docs/launch/url-map.csv` before proposing route changes.

Compare rendered text with the actual metadata and source generation. Pasted copy cannot verify HTML or metadata: mark inaccessible fields unverified. Flag canonical, noindex or crawl concerns against the existing launch items for technical follow-up. Do not claim that a copy audit proves indexing or ranking. Google may rewrite title links and snippets; do not add meta-keywords or force keyword repetition.

## Pain points and story

Ground the problem in customer interviews, feedback, sales notes or supplied research. Preserve their recognisable task and language; distinguish illustrative scenarios from customer evidence.

For an offer page, connect **problem → practical consequence → solution mechanism → proof → next action**. This is a reasoning sequence, not five mandatory sections. Problem–agitation–solution can help: agitation explains the specific cost or friction of leaving the problem unresolved. Do not invent losses, urgency or fear.

Show what changes in the customer's workflow and how the product enables it. Attach relevant screenshots, examples, attributed testimonials or verified results to the promise. Mark missing proof; never invent a customer story or metric. Resolve important objections such as fit, setup, price or limitations before asking for commitment.

Match the sequence to intent: someone comparing tools needs criteria and trade-offs; someone checking pricing needs the price and terms; someone learning a task needs the answer. Do not delay those answers with a dramatic introduction. Already motivated buyers may need the offer first.

## Write or edit

Use the available context to identify the reader, their task and the intended action. Check product facts before making claims. If a fact is missing, flag it rather than inventing a benefit, price, guarantee or capability.

- Give each block one job. Lead with the task or benefit that matters here.
- Make headings meaningful. Let the heading and introduction establish the offer together; the paragraph can explain the work without repeating a category already clear in the heading.
- Use everyday words, concrete nouns and active verbs. Address the reader when natural; do not add friendliness as filler.
- Let supporting text add a fact, example or condition. Remove it if it only repeats the heading.
- Name the next action or destination on buttons. Match the label to what actually happens.
- Remove inflated claims and empty modifiers. Prefer a specific capability over claims that work is effortless, seamless or revolutionary.
- Keep costs, limits, consequences and required steps near the choice they affect. Shortening must not change the promise.

Write connected body copy with a natural rhythm. Keep related ideas together and vary sentence length to suit the meaning. A brief heading can lead into a complete paragraph. Error messages need a recovery step; destructive actions need a clear consequence. Tutorials need enough instruction to complete the task.

Use images and nearby interface context when they are actually available. Do not delete an explanation because an imagined visual might carry it. Do not copy brand slogans or assume a well-known brand's shorthand will explain an unfamiliar product.

## Audit

Read the headings and buttons alone, then the supporting text. Check:

1. Can the reader tell what this is, why it helps and what to do next?
2. Does each block add useful information?
3. Is anything vague, repetitive, inflated or hard to decode?
4. Are important facts and conditions visible where needed?
5. Do the keyword, title, description, actual H1, opening and slug agree with the search intent? Report each as pass, issue, unverified or not applicable.
6. Does the page connect a recognisable problem to a supported solution, address the relevant objections and offer a fitting next action?

Return the highest-impact findings as **location | current text | problem | suggested text**. Quote actual copy. Separate verified problems from suggestions that depend on missing product facts. For a large page, lead with the few changes that most improve understanding; cover the full scope if requested.

For a public-page audit, include a compact SEO field check even when the wording reads well. Show proposed title, description, H1 and slug when a change is needed. Prioritise false promises, search-intent mismatches and missing target terms before cosmetic shortening. A failed SEO or evidence check cannot be offset by concise language.

For a rewrite request, return the finished copy with minimal commentary. For an audit request, report findings without changing source files unless asked.

## Example

Before: “Effortlessly streamline your content review workflow.”

After: “Review drafts in one place.”

The replacement names a task and removes an unsupported ease claim. Use it only if drafts can actually be reviewed together.

## Final check

Read the whole paragraph aloud, including its heading. Join sentences that belong together and remove repetition. Check that keywords, facts and useful detail remain. Keep labels consistent across the flow.

For the observed brand patterns and research behind the storytelling guidance, read [the research notes](references/research.md). These are editorial inputs, not additional launch requirements or evidence of conversion results.
