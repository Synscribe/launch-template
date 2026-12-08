# Launch readiness skill — design

Repo: `Synscribe/launch-template`. Date: 2026-12-08. Owner: Jaz (qualitative), Ryan (Mole-side quantitative, later).

## Intent

Operators launching a startup site from this template currently get audited by hand at the
weekly Gate 2 call: 15 minutes per site, inconsistent criteria, ratings with no reasons.
This project adds a **launch readiness skill** that runs at three points in Phase 2 and
produces a **scorecard with evidence per item**, so the Gate 2 call reads reports instead
of live-auditing sites. Decided at the 2026-12-08 Software Factory meeting.

Reference visual (agreed with Jaz): the Launch Check Map artifact — three checks:

- **Check A — before deploy** (repo is still files): template leftovers, slug↔title↔meta↔keyword
  alignment, landing page must-have sections, CTA rules, content counts, orphans/sitemap/robots,
  blog leakage, language pass.
- **Check B — at go-live** (live site + Mole): contact form delivers, PostHog receiving,
  GSC/IndexNow set up, live URLs match what will be submitted, prompts/keywords tracked,
  Mole site audit on samples.
- **Check C — post-publish scorecard** (feeds CP2 and the Gate 2 call): PRs live with ≤4
  working links, internal launch post exists and is featured, PR URL noted somewhere findable,
  indexing submitted (green if queued), human visual/language read.

## Goals

- One skill invocation per stage. The agent **automates everything it can**; for what it
  can't, it generates a checklist of what's left with concrete instructions; when it needs
  input or clarification, it asks the operator (Jaz's words).
- **Evidence rule (Raymond's):** every red/green carries why — a URL, a `file:line`, a
  command output snippet, or a screenshot path. A bare rating is a bug.
- Scorecard is a dated markdown file the team can read or paste into Notion for Gate 2.
- Extend the template's existing checklist system. `AGENTS.md` forbids a second checklist,
  and the existing one is good.

## Non-goals

- Automating the Mole-side checks (keyword/prompt tracking, Mole site audit, indexing
  submission). Those stay as manual rows with evidence prompts, tagged `owner: mole`.
  Ryan picks up their automation separately.
- Keyword selection quality — that's Wen Cheng's skill, checked at CP1.
- Replacing human judgment on visuals and language. The skill flags candidates (with the
  flagged excerpt as evidence); the operator judges only the flagged items.

## Anti-goals

- A skill that rates everything red. Reds must be actionable; the normal curve of a
  decent launch sits at green with a few ambers.
- Auto-marking an item done without proof, or inventing evidence. If a check can't verify,
  it says so and leaves the item to the operator.
- Schema sprawl: no second checklist file, no new reporting framework.

## What exists (build on, don't duplicate)

- `docs/launch/checklist.json` — source of truth. Reusable `items` with stable IDs
  (BRAND, HOME, ROUTE, SEO, PERF, SEC, LEGAL, OPS, QA, MIG, FORM, SOCIAL, A11Y, ANALYTICS,
  MON, LLM, INDEX, CONTENT), priorities P0/P1/P2, statuses `todo|done|not_applicable|auto`,
  plus per-client `projectItems`. CLI: `pnpm launch:checklist --set/--add-project/--write`.
  Note: `--set` refuses manual statuses on items that have an automated check; `CONTENT-01`
  is already taken ("richer publishing tools", P2).
- `scripts/launch-verify.ts` + `scripts/checks/` — file-level automated checks
  (`no-template-placeholders`, `organization-logo-ready`, `llms-txt-ready`), wired to
  checklist items via `status: auto` + check name.
- `scripts/launch-audit.ts` — live crawler audit, `--mode template|preview|production`,
  PASS/FAIL/WARN/INFO results per subject.
- `.agents/skills/concise-product-copy` — the copy voice skill; its rules are the basis for
  the language pass.
- Skill layout convention: skill lives in `.agents/skills/<name>/`, `.claude/skills/<name>`
  is a symlink to it (same as the little-bird repo).

## The build

### 1. Stage mapping on checklist items

Add an optional `stage` field (`"predeploy" | "golive" | "postpublish"`) to items in
`checklist.json` (bump `schemaVersion`). Existing items get the stage they're provable at
(most SEO/BRAND/ROUTE items: predeploy; FORM-01, ANALYTICS-01: golive; MON-01: postpublish).
Items with no stage are shown at every stage. The generated `checklist.md` groups by stage.

### 2. New reusable items (from the Gate 2 meeting checklist)

Added via the existing `items` array, each with files/why/check like current items:

| ID      | Stage                   | What                                                                                                                                                                                                                       |
| ------- | ----------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| LP-01   | predeploy               | 10–15 landing pages exist; nav/footer lists all of them; count matches keyword list                                                                                                                                        |
| LP-02   | predeploy               | per landing page: slug ↔ title ↔ meta ↔ target keyword aligned (the camera-sensor-stack case)                                                                                                                              |
| LP-03   | predeploy               | landing page has the must-have sections, layout flexible: hero, pain agitation, feature blocks + micro UI, CTA banner(s), FAQ                                                                                              |
| BLOG-01 | predeploy*              | 3–8 blogs exist in Wisp                                                                                                                                                                                                    |
| BLOG-02 | predeploy*              | no internal/prompt/meta language leaked into blog bodies                                                                                                                                                                   |
| BLOG-03 | predeploy*              | blog summary intact; last bullet is a CTA with link; closing has CTA + recommendation                                                                                                                                      |
| CTA-01  | predeploy               | CTAs link to homepage + contact; blog summary's last bullet is a CTA with link — checked on Mole content (owner: mole; the default refiners enforce it)                                                                    |
| VIS-01  | predeploy               | 1 feature id → 1 unique micro UI: every feature block has its own visualId, none reused across features; each looks different (same brand, not same layout); reviewed in the /dev/visuals gallery, opened for the operator |
| VIS-02  | predeploy               | micro UIs, animations and effects work at phone width; spacing neither too big nor squished; everything aligned to the brand brief and consistent across pages — judgment, gallery + live pages                            |
| LANG-01 | predeploy + postpublish | language pass: AI-sounding copy, double-takes, repetition — skill flags excerpts, human judges flagged items only                                                                                                          |
| PR-01   | postpublish             | internal launch post exists and is featured                                                                                                                                                                                |
| PR-02   | postpublish             | ABnewswire announcement + listicle live; ≤4 links; all links resolve to the live site (any internal page — linking to the launch post is NOT required)                                                                     |
| PR-03   | postpublish             | PR URLs noted somewhere the team can find (Notion is fine) — manual row                                                                                                                                                    |
| MOLE-01 | golive                  | keywords tracked in Mole — manual, owner: mole, evidence: screenshot                                                                                                                                                       |
| MOLE-02 | golive                  | 3–5 prompts tracked in Mole — manual, owner: mole, evidence: screenshot                                                                                                                                                    |
| MOLE-03 | golive                  | live URLs match what will be submitted for indexing (the /users vs /solutions case) — on Mole                                                                                                                              |
| MOLE-04 | postpublish             | indexing submitted; green if queued (what you control is the setup, not Google)                                                                                                                                            |
| MOLE-05 | golive                  | Mole site audit run on home + 1–2 landing pages + 1–2 blogs                                                                                                                                                                |

\* **Blog checks are agent-run, not `scripts/checks/` scripts.** Blog content lives in
Wisp (fetched over the network via `src/lib/blog.ts`), not in repo files, so it can't be a
deterministic `launch:verify` check. The skill fetches posts through the Wisp API at
Check A when drafts exist, otherwise at Check B, and re-checks anything published later.
`launch:verify` stays file-only.

Existing items cover the rest (robots/sitemap = SEO-04/05, orphans = SEO-06/ROUTE-01,
contact form = FORM-01, PostHog = ANALYTICS-01, GSC/IndexNow = INDEX-01 + MON-01, template
leftovers = BRAND-01/02/03, metadata = SEO-02/03). Where a meeting item maps to an existing
ID, extend that item's check text instead of adding a twin. Hubs are NOT required: pages
reachable from homepage nav or footer is a pass (Jaz's call, folded into SEO-06 wording).

### 3. New automated checks (`scripts/checks/`)

Cheap, deterministic, wired as `status: auto`:

- `landing-page-count` — counts use-case/landing routes, compares to keyword list and nav links (LP-01).
- `slug-keyword-alignment` — per landing page, tokenizes slug, H1, `<title>`, meta description against the page's declared keyword; flags mismatches (LP-02).
- `section-presence` — landing pages contain the must-have sections, order-agnostic (LP-03).
- `unique-feature-visuals` — every feature item has a `visualId`, registered, and no two
  features share one (the deterministic half of VIS-01; distinctness of look stays judgment).

Blog leakage/summary/CTA patterns (BLOG-02/03) run inside the skill against Wisp-fetched
content, using the same pattern list, which lives in the skill's references so both can share it later.

Builder decides implementation details; follows the existing `scripts/checks/types.ts`
contract and gets unit tests like the current checks.

**Keyword declaration:** checks need to know each page's target keyword, and the repo has
no per-page keyword source today (confirmed: use-case JSON has no keyword field). The
template gets `docs/launch/keywords.json` (keyword → route). On first run the skill
**drafts it** from the route slugs plus the keyword list the operator pasted in at setup,
and asks the operator to confirm — missing or unconfirmed mappings make the dependent
checks "awaiting input", never a silent pass and never a red for the template itself.
Wiring a landing-page generator to write this file is out of scope (that pipeline lives
outside this repo).

### 4. The runbook: `docs/launch/runbook.md`

The skill is not only a checker — it carries the SOP (Jaz, 2026-12-08). The template ships
a master runbook: the revised Phase 2 sequence as an ordered checkbox list, each task
carrying **who does it** (agent / operator / Mole / external dashboard) and the working
instructions or prompt the SOP already uses (the vehiloop contact-form prompt, the Wisp
billing steps, the PostHog token handoff, etc.). The three checks sit inline at their
gates. Sequence (agreed in the Launch Check Map artifact):

1. **Foundations** — repo from template + bible/org paste; **client AGENTS.md constraints
   first** (brand casing, figure set, never-claim list, CTA policy — the kuote lesson);
   identity config (site.ts/env.ts); contact backend + sender-domain DNS (SPF/DKIM,
   separate from the GSC TXT); **Vercel project + prod env vars + domain early, preview
   live** — real-origin-only bugs (metadataBase, favicon, canonical, share cards) surface
   here, not after content exists.
2. **Design & Mole setup** — brand guidelines → logo/favicon/wordmark → homepage +
   landing structure → micro UIs; Mole (CTA banner, featured images, refiners, pillars
   with schema check); Wisp create/connect. Design rules (Jaz, 2026-12-08): nav bar and
   footer start from the shared reference links, not from scratch; build component-first
   ("agentic" — reusable components, not separate one-off elements); one unique micro UI
   per feature id from the pasted feature list, each visually different; everything
   mobile-responsive including animations; OG images present and brand-aligned; after
   building micro UIs, open the /dev/visuals gallery for the operator to review.
3. **Generate & technical SEO** — landing JSONs → copywriting skill, blog ideas + first 3
   blogs, PR drafts (links finalized at publish); tech SEO wave: llms.txt client-specific,
   structured data/Organization graph, per-route share cards, robots/sitemap/feed
   re-verified after new routes, legal pages rewritten → **Check A** (template gates
   `launch:checklist`/`verify`/`audit` + design checks + mobile pass + unfurl checks +
   the content checks in §2)
4. **Cutover** — GSC DNS, IndexNow key served by the site + Bing import + key in Mole,
   PostHog prod verified, rank tracking + prompts → **Check B**
5. **Publish on final URLs only** — landing pages + 3 blogs, internal launch post
   (featured), PR links finalized + published + URLs noted in Notion, submit for
   indexing → **Check C → CP2**; post-launch signals (MON-01: GSC coverage, PostHog
   events, unfurls) re-read at CP3.

Because the template is cloned per client, progress state is just the checkboxes in the
cloned repo's `runbook.md` — no separate state file.

**Plain language rule:** runbook tasks and scorecard rows are written for operators, not
engineers — say "link preview when pasted into Slack", not "OG unfurl"; name a command
only alongside what it checks. Any unavoidable technical term gets a few words of
definition inline. The skill keeps rough per-step time
estimates from the current SOP so the team can keep seeing where time goes.

### 5. The skill: `.agents/skills/launch-readiness/`

`SKILL.md` + `.claude/skills/launch-readiness` symlink. Two entry points:

- **"continue the launch"** — reads `runbook.md`, finds the first unchecked task, does it
  if agent-doable, otherwise prints the instructions (and offers to drive agent-browser
  for dashboard steps where possible), checks it off with a one-line note, and keeps
  going until it hits a task needing operator input or a check gate.
- **"run the readiness check"** — runs the gate for the current stage (optionally given;
  otherwise inferred from runbook state: Check A gate unreached → A; deployed but PRs
  unchecked → B; else C).

Per readiness-check run, the agent:

1. Runs `pnpm launch:verify` and the automated checks; for B/C also
   `pnpm launch:audit --url <live> --mode production`.
2. For automatable manual items, does the work: e.g. submits a test contact form via
   agent-browser and asks the operator to confirm receipt; curls PR links; checks live
   sitemap vs routes. Connector checks verify **both ends**: repo-side setup in the
   terminal (PostHog token/env and snippet, IndexNow key generated and served by the
   site, GSC verification in place) and the receiving side (events arriving in PostHog,
   key registered in Mole).
3. Language pass: reads homepage/landing/blog copy against `concise-product-copy` rules +
   the AI-slop tells from the meeting (double-take phrasing, template echoes, repetition);
   outputs flagged excerpts only, each with file/URL + the quoted line.
4. For anything needing operator input (Mole screenshots, judgment calls), asks —
   batched, not one at a time.
5. Writes the scorecard. Checklist statuses move conservatively: a **manual** item goes
   `todo → done` only on green with evidence; ambers and reds stay `todo`; items with an
   automated check are never set by hand (`--set` refuses it anyway — `launch:verify`
   owns them). Amber lives only in the scorecard, so `checklist.md` never shows an
   unresolved item as done.

### 6. The scorecard

`docs/launch/readiness/<YYYY-MM-DD>-<stage>.md` (committed). Per item:
status (🟢/🟠/🔴), evidence (link, `file:line`, output snippet, screenshot path), owner
(operator / mole / judgment), and — for reds — what to do next, in one line. Header:
site URL, stage, date, run counts (X green / Y amber / Z red / N awaiting input).
Latest run is what the Gate 2 call reads; paste into Notion as needed.

## Decided by Jaz (don't relitigate)

- Three checks at the mapped points; structure flexible with must-have sections; hubs
  optional when homepage links everything; ABnewswire→launch-post link dropped as a
  criterion; admin press-release tab dropped (Notion note is fine); live-URL match is a
  Mole check; no post-publish re-run item.
- Skill behavior: automate what it can, generate instructions for the rest, ask when unclear.
- The skill also carries the SOP: ordered tasks + sequence, not just checks. PR drafting
  moves after deploy.
- CTA rules are a Mole-side check (refiners enforce them); PostHog/IndexNow/GSC are
  checked at both ends — repo setup in the terminal, receipt in Mole/dashboards.
- Design requirements (2026-12-08): 1 feature id = 1 unique micro UI, gallery review,
  each one different; micro UIs/animations mobile-responsive; OG images brand-aligned;
  spacing neither too big nor squished; nav/footer from the shared references;
  component-first build; brand brief alignment and consistency throughout.

## Claude's calls (flag if wrong)

- Scorecard as dated repo markdown under `docs/launch/readiness/`.
- `stage` as a field on existing checklist items rather than a separate mapping file.
- Stage inference from repo/deploy state when not specified.
- New landing-page items numbered LP-01..03 (CONTENT-01 was already taken).
- Blog checks agent-run via the Wisp API instead of `launch:verify` scripts.
- Status mapping: green → done (manual items only); amber/red stay todo, recorded in the scorecard.
- `keywords.json` drafted by the skill, confirmed by the operator; missing mapping = awaiting input, not a pass.

## Left to the builder

- Check implementations, leakage patterns, section-detection heuristics.
- Whether keywords already have a canonical in-repo home (see DECIDE above).
- Scorecard exact format within the constraints above.
