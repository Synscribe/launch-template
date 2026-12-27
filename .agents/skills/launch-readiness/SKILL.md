---
name: launch-readiness
description: Use when the operator says "continue the launch" to work through the launch runbook task by task, or says "run the readiness check", "launch check", "am I ready to launch" or "pre-launch check" to run a stage gate — Check A before deploy (predeploy), Check B at go-live (golive) or Check C after publishing (postpublish) — and write the dated launch scorecard with evidence for every item.
---

# Launch readiness

Drive a client launch from `docs/launch/runbook.md` and prove each stage with a scorecard the Gate 2 call can read. Automate what you can, write clear instructions for the rest, and ask the operator when something is unclear.

Requirements and statuses live only in `docs/launch/checklist.json`. Never create a second checklist. The runbook's boxes are progress; the checklist is what must be true.

## Rules for everything you write

- **Evidence rule:** every scorecard row carries a URL, `file:line`, output snippet, or screenshot path. A bare rating is a bug. If a check can't verify an item, say so and leave the item to the operator. Never invent evidence.
- **Plain language rule:** runbook tasks and scorecard rows are written for operators ("link preview when pasted into Slack", not "OG unfurl"); unavoidable technical terms get a few words of definition inline. Name a command only alongside what it checks.

## Entry point 1: "continue the launch"

1. Read `docs/launch/runbook.md` and find the first unchecked box.
2. If it sits after a gate line (Check A, B or C) and the latest scorecard for that gate in `docs/launch/readiness/` is missing, has a red row, or has an awaiting-input row on a P0 item (P0 = an item that blocks launch; ambers can pass), stop and run the readiness check for that gate first.
3. Act on the task by its tag:
   - `[agent]`: do it. The design tasks in block 2 go through the design harness: load the `product-mock` skill and follow its stages instead of building pages directly.
   - `[you]`, `[mole]`, `[dashboard]`: print the task's instructions and any prompt block as written. For dashboard steps, offer to drive the site with agent-browser while the operator watches and logs in.
4. When the task is finished, tick its box and append one line saying what was done, for example ` Done 2026-12-08: contact form routes to hello@client.com.`
5. Continue with the next box. Stop when a task needs operator input you don't have, or at a gate.

## Entry point 2: "run the readiness check"

### Pick the stage

Use the stage the operator names. Otherwise infer it from the runbook boxes:

- A box above the Check A gate is unchecked: **Check A** (stage `predeploy`).
- Everything above Check A is ticked, but a box in block 5 (publish) is unchecked: **Check B** (stage `golive`).
- Otherwise: **Check C** (stage `postpublish`).

Score every checklist item (`items` and `projectItems`) whose `stage` is this stage or unset, skipping `not_applicable`. At B and C, also carry forward any earlier-stage item that is not yet green.

### Run the work

1. **Automated checks.** Run `pnpm launch:verify` (the file checks wired to `auto` items). Read each `PASS`/`WARN`/`FAIL` line and score its item from that line. `WARN` is amber: never report it as green, and quote a `LEGAL RISK` warning in full to the operator. The exit code alone says nothing: a fresh template exits 1 by design until client assets replace its placeholders. For B and C, also run `pnpm launch:audit --url <live-url> --mode production` (a crawl of the live site). At A, run `pnpm launch:audit --url <preview-url> --mode template`, as the runbook does. If no preview URL exists yet, stop and have the operator finish the Vercel step in runbook block 1 first: the live-origin checks need a real address.
2. **Keyword map and arming.** LP-01, LP-02 and VIS-01 ship as `todo` with no `check` field, because the checklist rejects a check on a `todo` item. Arm them as follows:
   - If `docs/launch/keywords.json` is missing, draft it from the landing page files in `src/content/use-cases/` (route `/uses/<slug>`; `groups.json` is not a page) and the keyword list the operator pasted at setup. Format: `{ "keywords": [ { "keyword": "...", "route": "/uses/<slug>" } ] }`. Ask the operator to confirm it.
   - Until the operator confirms the map, score LP-01 and LP-02 as awaiting input. Never a silent pass, and never a red against the template itself.
   - Once confirmed, edit `docs/launch/checklist.json`: on LP-01 add `"check": "landing-page-count"`, on LP-02 add `"check": "slug-keyword-alignment"`, and set `"status": "auto"` on both in the same edit. Run `pnpm launch:checklist --write`, then `pnpm launch:verify` again.
   - Arm VIS-01 the same way (`"check": "unique-feature-visuals"`, `"status": "auto"`) once real client visuals replace the template placeholders: the runbook's micro UI task is ticked and the use-case files describe the client's features, not the template's examples. Until then, VIS-01 is awaiting input.
3. **Agent-doable manual items.** Do the work rather than asking. For each manual item, its own "Check:" list in `docs/launch/checklist.md` is the procedure: verify what you can from the repo or the live site and rate it with evidence. Mark awaiting input only for what needs the operator (screenshots, judgment, external dashboards), never every manual item.
   - Migration items (MIG-*, "migration or rebuild only"): ask the operator once whether this launch is a migration. If not, set them `not_applicable` with `pnpm launch:checklist --set <ID> not_applicable` (allowed even on checked items) so they stop showing as P0 awaiting rows at every gate.
   - Contact form (FORM-01): submit a test message on the live site with agent-browser, then ask the operator to confirm it arrived.
   - Connector checks verify **both ends**. Repo side, in the terminal: PostHog token and env settings plus the tracking snippet; the IndexNow key generated (`pnpm indexnow:key`) and served by the site at its root; the Google Search Console verification in place. Receiving side: events arriving in PostHog, the key registered in Mole. One end alone is amber, not green.
   - Live sitemap against the site's routes; PR links (PR-02): open each, count the links (4 or fewer), and confirm each one resolves to a page on the live site.
   - Design book (VIS-03): with the site running, run `.agents/skills/product-mock/scripts/preflight-build.sh . <site URL>` and quote its `VERDICT:` line as the evidence. Any `FAIL` is red. With no `gates/` folder it is red on a client site and awaiting input on the unbranded template; a 1:1 clone built with `site-clone` sets it `not_applicable`.
   - Visuals: with `VISUAL_REVIEW_ENABLED="true"` and the dev server running, open `/dev/visuals` for the operator. Apply `references/design-tells.md` there and on live pages at phone width (VIS-02).
4. **Blog checks (BLOG-01..03).** Blog posts live in Wisp, not in repo files. Fetch them over the network with the blog id in `WISP_BLOG_ID`; `src/lib/blog.ts` shows the integration. Run them at Check A when drafts exist, otherwise at Check B, and re-check anything published later. If drafts are not reachable through the API, ask the operator for them. Check the post count (3 to 8), scan bodies against `references/leakage-patterns.md`, and check that the summary is intact, its last bullet is a call to action with a link, and the closing has a call to action and a recommendation.
5. **Language pass (LANG-01).** At A and again at C for newly published content, read homepage, landing page and blog copy against the `concise-product-copy` skill's rules and `references/language-tells.md`. Output flagged excerpts only, each with file or URL and the quoted line. The operator judges only the flagged items.
6. **Ask once.** Collect everything that needs the operator (Mole screenshots for MOLE-01..05, receipt confirmations, keyword map confirmation, judgment calls on flagged excerpts and visuals) into one batched list of questions. Don't ask one at a time.
7. **Write the scorecard** at `docs/launch/readiness/<YYYY-MM-DD>-<stage>.md` using `references/scorecard-template.md`. Reds must be actionable; a decent launch sits mostly green with a few ambers.

### Move checklist statuses

Checklist statuses move conservatively: a **manual** item goes `todo → done` only on green with evidence, with `pnpm launch:checklist --set <ID> done`. Ambers and reds stay `todo`; amber lives only in the scorecard, so `checklist.md` never shows an unresolved item as done. Never `--set` an item that has a `check`; `launch:verify` owns it, and the CLI refuses anyway.
