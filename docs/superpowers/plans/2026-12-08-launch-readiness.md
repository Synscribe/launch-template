# Launch Readiness Skill Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add the Phase 2 runbook, the new checklist items with stage mapping, three automated checks, and the launch-readiness skill to the launch template, so an operator can run "continue the launch" / "run the readiness check" and get a scorecard with evidence.

**Architecture:** Extend the existing `docs/launch/checklist.json` system (never a second checklist): optional `stage`/`owner` fields on items, new items for the Gate 2 criteria, new `scripts/checks/` entries wired through `launch:verify`, a master `docs/launch/runbook.md`, and a `.agents/skills/launch-readiness/` skill that orchestrates everything and writes scorecards to `docs/launch/readiness/`.

**Tech Stack:** TypeScript + tsx scripts, vitest (`pnpm test`), prettier 3, existing `AutomatedCheck` contract in `scripts/checks/types.ts`.

**Spec:** `docs/superpowers/specs/2026-12-08-launch-readiness-design.md`

## Global Constraints

- Never create a second checklist or SEO guide (template `AGENTS.md`); `docs/launch/checklist.md` is generated — edit JSON, then `pnpm launch:checklist --write`.
- Plain language rule: runbook tasks and scorecard rows are written for operators ("link preview when pasted into Slack", not "OG unfurl"); unavoidable technical terms get a few words of definition inline.
- Evidence rule: every scorecard row carries a URL, `file:line`, output snippet, or screenshot path.
- A fresh template clone must stay green: `pnpm check` passes after every task (it runs format:check, `launch:checklist --check`, lint, typecheck, vitest).
- Keep `schemaVersion: 1` and make `stage`/`owner` optional fields (deviation from the spec's "bump schemaVersion": the parser is the only reader, optional fields are backward-compatible; noted here as the planner's call).
- Item IDs must match `/^[A-Z][A-Z0-9]+-\d{2}$/`; CONTENT-01 is taken — new items use LP/BLOG/CTA/LANG/PR/MOLE prefixes exactly as the spec lists them.
- Skill lives in `.agents/skills/<name>/`; `.claude/skills/<name>` is only a relative symlink to it.
- Conventional Commits; commit per task on `feat/launch-readiness`; no push/PR until Jaz asks.

## Review Focus

- Malformed `docs/launch/keywords.json` (bad JSON, missing fields) → loader reports the parse problem by name, checks surface it as a finding, nothing crashes. (Test added in Task 3.)
- `keywords.json` route pointing at a use-case file that doesn't exist → LP-02 finding names the route. (Test in Task 5.)
- Keyword/slug normalization: "AI-powered video editor" must match slug `ai-video-editor-for-creators` — lowercase, strip punctuation, drop stopwords before comparing. (Test in Task 5.)
- `groups.json` must never count as a landing page. (Test in Task 4.)
- Fresh clone: LP-01/LP-02 ship `status: "todo"` (flip to `auto` only after the operator confirms keywords.json), LP-03 ships `auto` and passes on the template's example use-cases — so the template's own CI never reds on its own placeholders. (Verified in Tasks 2 and 6.)

---

### Task 1: `stage` and `owner` fields on checklist items

**Files:**

- Modify: `scripts/launch-checklist.ts` (type at :23-33, `parseChecklist`, the markdown generator)
- Test: `scripts/tests/launch-checklist.test.ts` (existing file, add cases)

**Interfaces:**

- Produces: `ChecklistItem` gains `stage?: ChecklistStage` and `owner?: ChecklistOwner`; exports `CHECKLIST_STAGES = ["predeploy", "golive", "postpublish"] as const` and `CHECKLIST_OWNERS = ["agent", "operator", "mole", "judgment"] as const` (types `ChecklistStage`, `ChecklistOwner`). Later tasks and the skill rely on these exact strings.

- [ ] **Step 1: Write failing tests** in `scripts/tests/launch-checklist.test.ts`:

```ts
it("accepts stage and owner on an item", ...)   // parseChecklist keeps stage: "predeploy", owner: "mole"
it("rejects an unknown stage", ...)             // stage: "later" → error listing CHECKLIST_STAGES
it("rejects an unknown owner", ...)             // owner: "ryan" → error listing CHECKLIST_OWNERS
it("renders stage and owner lines in markdown", ...) // generated item section contains "Stage: before publish" and "Owner: Mole"
```

Stage display names in markdown: `predeploy` → "before publish", `golive` → "at cutover", `postpublish` → "after publish".

- [ ] **Step 2: Run to verify fail** — `pnpm vitest run scripts/tests/launch-checklist.test.ts` → the 4 new tests FAIL.
- [ ] **Step 3: Implement** — extend the type, validate the two optional fields in `parseChecklist` (same error style as priority/status), render the two lines in the generated markdown right under the status line, and add a generated "By stage" summary table (item id + title per stage) under "How to use this document".
- [ ] **Step 4: Run to verify pass** — `pnpm vitest run scripts/tests/launch-checklist.test.ts` → PASS; `pnpm typecheck` → clean.
- [ ] **Step 5: Commit** — `feat: add stage and owner fields to launch checklist`

### Task 2: New checklist items + stages on existing items

**Files:**

- Modify: `docs/launch/checklist.json`, regenerate `docs/launch/checklist.md`

**Interfaces:**

- Consumes: Task 1 field names/values.
- Produces: items `LP-01..03, BLOG-01..03, CTA-01, LANG-01, PR-01..03, MOLE-01..05, VIS-01..02` exactly as the spec's table defines them (titles, stages, owners, P-levels: LP/BLOG P0, CTA-01 P0, LANG-01 P1, PR-01/02 P0, PR-03 P1, MOLE-* P0 except MOLE-05 P1, VIS-01/02 P0). Checks referenced by name: LP-01 `landing-page-count`, LP-02 `slug-keyword-alignment`, LP-03 `use-case-sections`, VIS-01 `unique-feature-visuals` — all four items ship `status: "todo"` for now (checks land in Tasks 4–6b; LP-03 and VIS-01 flip to `auto` when their check verifies against the template). VIS-02 is a judgment item (`owner: "judgment"`, no check): micro UIs/animations responsive at phone width, spacing neither too big nor squished, brand-aligned and consistent.

- [ ] **Step 1: Add the new items** to `items` in `docs/launch/checklist.json`, each with `details` written in plain language from the spec table, `why` context from the meeting (the camera-sensor-stack case for LP-02, the /users-vs-/solutions case for MOLE-03), and `owner`/`stage`.
- [ ] **Step 2: Add `stage` to existing items** — predeploy: BRAND-_, HOME-_, ROUTE-_, SEO-01..08, PERF-_, SEC-01, LEGAL-01, LLM-_, SOCIAL-01, A11Y-01, IMAGE-01, FORM-02..04; golive: FORM-01, ANALYTICS-01, INDEX-01, OPS-01, QA-01; postpublish: MON-01. MIG-_ and CONTENT-01 get no stage (shown at every stage).
- [ ] **Step 3: Fold the Jaz rulings into existing items** — SEO-06 wording: hubs optional, pages reachable from homepage nav or footer is a pass. Do not add an ABnewswire→launch-post criterion anywhere.
- [ ] **Step 4: Regenerate and verify** — `pnpm launch:checklist --write` then `pnpm launch:checklist --check` → clean; `git diff docs/launch/checklist.md` shows the new items grouped with stage lines.
- [ ] **Step 5: Commit** — `feat: add launch-readiness checklist items and stage mapping`

### Task 3: Keyword map loader

**Files:**

- Create: `scripts/launch-keywords.ts`
- Test: `scripts/tests/launch-keywords.test.ts`

**Interfaces:**

- Produces: `KEYWORDS_JSON_PATH = "docs/launch/keywords.json"`; `type KeywordEntry = { keyword: string; route: string }`; `loadKeywords(cwd: string): Promise<KeywordEntry[] | null>` — `null` when the file is absent; throws `Error` whose message names the field/problem when the file exists but is malformed. File format: `{ "keywords": [ { "keyword": "...", "route": "/uses/<slug>" } ] }`.

- [ ] **Step 1: Write failing tests** — absent file → `null`; valid file → parsed entries; invalid JSON → throws mentioning "keywords.json"; entry missing `route` → throws naming the index and field. Use a temp dir fixture per test (`fs.mkdtemp`).
- [ ] **Step 2: Run to verify fail** — `pnpm vitest run scripts/tests/launch-keywords.test.ts` → FAIL (module not found).
- [ ] **Step 3: Implement the loader.**
- [ ] **Step 4: Run to verify pass.**
- [ ] **Step 5: Commit** — `feat: add launch keyword map loader`

### Task 4: Check `landing-page-count` (LP-01)

**Files:**

- Create: `scripts/checks/landing-page-count.ts`
- Modify: `scripts/checks/index.ts` (register `"landing-page-count"`)
- Test: `scripts/tests/checks/landing-page-count.test.ts`

**Interfaces:**

- Consumes: `loadKeywords` from Task 3; `AutomatedCheck` contract from `scripts/checks/types.ts`.
- Produces: `checkLandingPageCount: AutomatedCheck`. Landing pages = `src/content/use-cases/*.json` excluding `groups.json`.

Findings (each `subject` = the file or route, `message` = plain-language problem):

- keywords.json absent → one finding: subject `docs/launch/keywords.json`, message says the keyword→page map is missing and the skill drafts it for the operator to confirm.
- fewer than 10 or more than 15 landing pages → finding with the actual count.
- a keyword entry whose `route` has no matching use-case file, or a use-case file no keyword entry points at → one finding per mismatch.

- [ ] **Step 1: Write failing tests** — fixture dirs covering: happy path (0 findings), groups.json excluded from the count, absent keywords.json finding, count-out-of-range finding, unmatched route finding.
- [ ] **Step 2: Run to verify fail** — `pnpm vitest run scripts/tests/checks/landing-page-count.test.ts`.
- [ ] **Step 3: Implement + register in `AUTOMATED_CHECKS`.**
- [ ] **Step 4: Run to verify pass**; `pnpm test` → whole suite green (LP-01 stays `todo`, so `launch:verify` doesn't run it on the template).
- [ ] **Step 5: Commit** — `feat: add landing-page-count check`

### Task 5: Check `slug-keyword-alignment` (LP-02)

**Files:**

- Create: `scripts/checks/slug-keyword-alignment.ts`
- Modify: `scripts/checks/index.ts`
- Test: `scripts/tests/checks/slug-keyword-alignment.test.ts`

**Interfaces:**

- Consumes: `loadKeywords`; use-case JSON shape (`metadata.slug`, `metadata.title`, `metadata.description`, `hero.title`).
- Produces: `checkSlugKeywordAlignment: AutomatedCheck`; exports `normalizeTokens(text: string): string[]` (lowercase, strip punctuation, split on whitespace/hyphens, drop stopwords: a, an, the, for, of, to, and, in, on, with, your) so the skill's references can cite the same rule.

Pass rule per keyword entry: every normalized token of the keyword appears somewhere across the page's normalized slug + metadata.title + metadata.description + hero.title combined. Finding message quotes the keyword, lists the missing tokens, and names the file — that's the evidence.

- [ ] **Step 1: Write failing tests** — aligned page (0 findings); "AI-powered video editor" matches slug `ai-video-editor-for-creators` + title tokens (normalization case); keyword token absent everywhere → finding listing it; route with no use-case file → finding naming the route; keywords.json absent → same awaiting-input finding style as Task 4.
- [ ] **Step 2: Run to verify fail.**
- [ ] **Step 3: Implement + register.**
- [ ] **Step 4: Run to verify pass**; `pnpm test` green.
- [ ] **Step 5: Commit** — `feat: add slug-keyword-alignment check`

### Task 6: Check `use-case-sections` (LP-03)

**Files:**

- Create: `scripts/checks/use-case-sections.ts`
- Modify: `scripts/checks/index.ts`; `docs/launch/checklist.json` (LP-03 → `status: "auto"`, regenerate md)
- Test: `scripts/tests/checks/use-case-sections.test.ts`

**Interfaces:**

- Consumes: use-case JSON shape.
- Produces: `checkUseCaseSections: AutomatedCheck`. Must-have sections per use-case file (layout flexible — presence only, order never checked): `hero`, `problem`, `solution` with ≥1 item carrying a `visualId` (that's the micro UI), `faq` with ≥1 item, `cta`. One finding per missing section per file.

- [ ] **Step 1: Write failing tests** — template's real example files pass (run against repo `cwd`); fixture missing `faq` → finding; fixture whose solution items all lack `visualId` → finding.
- [ ] **Step 2: Run to verify fail.**
- [ ] **Step 3: Implement + register; set LP-03 to `auto`; `pnpm launch:checklist --write`.**
- [ ] **Step 4: Verify** — `pnpm vitest run scripts/tests/checks/use-case-sections.test.ts` PASS; `pnpm launch:verify` → LP-03 passes on the fresh template; `pnpm check` green.
- [ ] **Step 5: Commit** — `feat: add use-case-sections check`

### Task 6b: Check `unique-feature-visuals` (VIS-01)

**Files:**

- Create: `scripts/checks/unique-feature-visuals.ts`
- Modify: `scripts/checks/index.ts`; `docs/launch/checklist.json` (VIS-01 → `auto` only if the template's own files pass in Step 4)
- Test: `scripts/tests/checks/unique-feature-visuals.test.ts`

**Interfaces:**

- Consumes: use-case JSON shape (`solution.items[].visualId`); the valid visualId registry in `src/lib/visuals.ts`.
- Produces: `checkUniqueFeatureVisuals: AutomatedCheck`. Rule: every `solution.items[]` entry in every use-case file has a `visualId`; that id exists in the registry; and no `visualId` is used by two different feature titles (1 feature → 1 unique micro UI). Finding message names the file, the feature title, and the shared or missing id. Whether two micro UIs _look_ the same stays with VIS-02 (judgment).

- [ ] **Step 1: Write failing tests** — unique ids across fixtures (0 findings); two features sharing a `visualId` → finding naming both feature titles; item missing `visualId` → finding; `visualId` not in the registry → finding.
- [ ] **Step 2: Run to verify fail** — `pnpm vitest run scripts/tests/checks/unique-feature-visuals.test.ts`.
- [ ] **Step 3: Implement + register.**
- [ ] **Step 4: Verify against the template itself** — run the check on repo `cwd`: if it passes, set VIS-01 to `auto` + `pnpm launch:checklist --write`; if the example files fail it, leave VIS-01 `todo` and record the reason in the item's details. `pnpm check` green either way.
- [ ] **Step 5: Commit** — `feat: add unique-feature-visuals check`

### Task 7: The runbook

**Files:**

- Create: `docs/launch/runbook.md`
- Modify: `AGENTS.md` (add a "Launching a client site" pointer paragraph: runbook is the sequence, checklist.json stays the source of truth for requirements)

**Interfaces:**

- Produces: the master Phase 2 runbook later copied per client. Five blocks + three gates, exactly the approved sequence in the spec's "The runbook" section (§4): Foundations (client AGENTS.md constraints first; Vercel + domain + prod envs EARLY; sender-domain DNS) → Design & Mole setup → Generate & technical SEO → **Check A** → Cutover trackers → **Check B** → Publish on final URLs → **Check C**.

- [ ] **Step 1: Write the runbook.** Every task is a `- [ ]` checkbox with a who-tag (`[agent]` `[you]` `[mole]` `[dashboard]`), the working instruction or prompt the current SOP already uses verbatim where one exists (the vehiloop contact-form prompt, Wisp billing steps + SYNSCRIBE100OFF, PostHog token handoff, GSC DNS note, IndexNow GSC→Bing import), rough time estimates carried over from the SOP, and a one-line gate marker at each check pointing to the skill ("run the readiness check"). Plain language throughout. The Design block carries the spec §4 design rules verbatim: nav bar and footer start from the shared reference links; component-first build (reusable components, not one-off elements); one unique micro UI per feature id from the pasted feature list, each visually different, mobile-responsive including animations; OG images brand-aligned; after building micro UIs, open the `/dev/visuals` gallery for the operator to review.
- [ ] **Step 2: Verify** — `pnpm format:check` passes (prettier covers md); every command named in the runbook exists in `package.json` scripts; read it once as an operator who has never launched: no unexplained term.
- [ ] **Step 3: Commit** — `docs: add phase 2 launch runbook`

### Task 8: The launch-readiness skill

**Files:**

- Create: `.agents/skills/launch-readiness/SKILL.md`, `references/leakage-patterns.md`, `references/language-tells.md`, `references/design-tells.md`, `references/scorecard-template.md`
- Create: symlink `.claude/skills/launch-readiness` → `../../.agents/skills/launch-readiness`
- Create: `docs/launch/readiness/.gitkeep`

**Interfaces:**

- Consumes: runbook (Task 7), check names (Tasks 4–6), `pnpm launch:checklist --set <ID> <status>`, `pnpm launch:verify`, `pnpm launch:audit --url <live> --mode production`.
- Produces: scorecards at `docs/launch/readiness/<YYYY-MM-DD>-<stage>.md`.

- [ ] **Step 1: Write SKILL.md.** Frontmatter `name: launch-readiness`, `description` naming both triggers ("continue the launch", "run the readiness check / launch check / am I ready to launch / pre-launch check") in the style of `concise-product-copy`'s frontmatter. Body encodes, from the spec §5–6 and "Decided by Jaz" (copy rulings verbatim, don't paraphrase policy):
  - the two entry points and stage inference (Check A gate unreached → A; deployed but PRs unchecked → B; else C);
  - continue-the-launch loop: first unchecked runbook task → do it if agent-doable, else print the instructions (offer agent-browser for dashboard steps), tick with a one-line note, stop at operator-input tasks or gates;
  - readiness-check run: the 5 numbered behaviors from spec §5 including both-ends connector checks, keywords.json drafting + operator confirmation (missing = "awaiting input", never a silent pass, never a red for the template), batched questions;
  - blog checks (BLOG-01..03) fetched from the Wisp API (`src/lib/blog.ts` is the integration reference), run at Check A when drafts exist, else B;
  - status mapping: manual items `todo → done` only on green with evidence; amber/red stay `todo`; never `--set` an item that has a `check`;
  - evidence rule and plain-language rule, verbatim from Global Constraints.
- [ ] **Step 2: Write the references.** `leakage-patterns.md`: instruction-leak markers for blog bodies ("don't do this", "in the article body", refiner/prompt vocabulary, bracketed editor notes) — shared wording the future BLOG check script can lift. `language-tells.md`: the AI-slop tells from the meeting (double-take phrasing, template echoes like "review in progress", repeated hero formulas, "not X but Y") with the rule: flag excerpts with file/URL + quoted line; the operator judges only flagged items. `design-tells.md`: the VIS-02 judgment pass — micro UIs that all share one layout, spacing too big or squished, off-brand colors/type, inconsistent components across pages, animations that break at phone width; rule: check in the `/dev/visuals` gallery and on live pages at phone width, evidence is a screenshot + the page/visual id. `scorecard-template.md`: header (site URL, stage, date, counts green/amber/red/awaiting input) + per-row format: 🟢/🟠/🔴, item id + plain-language title, evidence, owner, one-line "what to do next" for reds.
- [ ] **Step 3: Create the symlink** (`ln -s ../../.agents/skills/launch-readiness .claude/skills/launch-readiness`) and `docs/launch/readiness/.gitkeep`.
- [ ] **Step 4: Verify** — `ls -l .claude/skills/` shows the relative symlink; `pnpm check` green; SKILL.md read-through: every command it names exists; no instruction contradicts the runbook or AGENTS.md.
- [ ] **Step 5: Commit** — `feat: add launch-readiness skill`

### Task 9: Wire-up review and fresh-clone verification

**Files:**

- Modify: `README.md` (one short section: the runbook + skill exist, where scorecards land)
- Modify (if needed from findings): any file from Tasks 1–8

- [ ] **Step 1: Fresh-clone simulation** — `git stash list` untouched; from a clean `git status`, run `pnpm install` (if not yet), `pnpm check`, `pnpm launch:verify`, `pnpm launch:checklist --check`. All green.
- [ ] **Step 2: Dry-run the skill by hand** — follow SKILL.md's readiness-check steps against this repo as if it were a client: confirm it produces a scorecard at `docs/launch/readiness/` with the awaiting-input rows for keywords.json and Mole items; delete the dry-run scorecard after reading it (scratch, not tree).
- [ ] **Step 3: README section + commit** — `docs: wire launch readiness into README`

---

## Self-review notes

- Spec coverage: §1 stage field → Task 1–2; §2 new items + rulings → Task 2; §3 checks + keywords.json → Tasks 3–6; §4 runbook → Task 7; §5 skill → Task 8; §6 scorecard → Task 8 (template) + Task 9 (dry run). Mole-side automation, keyword-generation integration: out of scope per spec.
- Deviation recorded: `schemaVersion` stays 1 (optional fields; parser is the only reader).
- LP-01/LP-02 ship `todo` so a fresh template is green; the skill flips them to `auto` after keywords.json is confirmed — this is the spec's "awaiting input, never a red for the template itself" made concrete.
