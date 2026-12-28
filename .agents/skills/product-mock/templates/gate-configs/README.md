# Gate configs — wire these on day one, not at the end

Sixteen of the site-level instruments in `scripts/` take a JSON config. Copy
**Don't copy this folder by hand — `scripts/init-client.sh <client-dir>
<base-url>` does it**, and does the one thing a manual copy gets wrong: it
empties every client-specific list on the way in (forbid entries, the page
plan, token sheets, banned copy, candidates), so the arriving configs fail
until they are filled instead of silently passing on another client's values.
Then `scripts/preflight-build.sh <client-dir> <url>` runs them all. The rest of
this file explains what each config holds and the order to fill them in.

Copy
this whole folder into the client's artifact tree as `gates/`, fill the
values from the client's own style guide, and run them from there.

**Why this folder exists.** `scripts/CHECKS.md` documented the config SHAPE
in prose and nothing else, so each run had to derive JSON from a paragraph.
The Altair dry run never ran a single config-taking gate as a result — the
only checks it ever saw were `verify-build.sh` and the impeccable detector,
both of which take a bare URL. The kuote configs that proved these gates
work survived only in that project's `.recovery/tools/` scratch folder,
outside the skill. **An instrument whose config is friction is an
instrument that does not run.**

## Fill order

-1. `page-plan.json` and `forbids.json` — **stage 5, before a single route is
   built.** These two are the only configs that are written BEFORE the thing
   they check exists, and that is the point of them. `page-plan` states what
   each section's items are to each other so a shape can be judged against the
   content rather than against taste; start it from `templates/page-plan.md`
   and run `check-page-plan.sh` with no `plan` to scaffold it off a page that
   already exists. `forbids` is the client's own Forbids section turned from
   prose into entries, and it grows every time the founder rejects something —
   one line added the day they say it, checked on every build after. Neither
   file contains a shape or a rule from this skill: the five relation words and
   the three check kinds are the only things that transfer.
0. `composition.json` — **stage 2, before the founder sees a candidate.** The
   only gate that reads skeletons instead of paint, and the only one that can
   tell a vocabulary from a palette. Each candidate names the masters it
   claims to be built from; the gate measures all of them and fails when a
   candidate is one section shape restyled, is flatter than its own master,
   or shares its section shapes with a sibling. Three an earlier project candidates
   passed every other gate while shipping one skeleton in three palettes.
   A master that measures as a single trivial shape did not render — the gate
   says so and compares nothing, rather than excusing the candidate.
1. `tokens.json` and `scoped-styles.json` — static, runnable before any page
   renders. Do these as soon as `system/tokens.css` exists.
2. `conformance.json` — needs routes. Fill `tokens` from the style guide's
   palette table, `maxWeight` from the weights the font actually loads,
   `bannedCopy` from intake's never-claim list (this is the slot that
   catches template residue and un-permissioned third-party names).
   `section-spacing.json` needs the same routes and nothing else: its pulse
   and gutter are read from `brand/style-guide.md`, so there is no number in
   the config to tune.
3. `duplicate-links.json`, `og-renders.json`, `cover-ratio.json` — once the
   chrome and share cards exist.
4. `visual-family.json`, `floating-text.json`, `stage-floor.json`,
   `lead-visuals.json`, `single-ground.json` — only if the client ships a
   visual family. Skip with a recorded reason if it doesn't.
5. `loop-frames.json` and `blind-read.json` — the moment a visual LOOPS or a
   set reaches more than a handful of scenes. These two exist because a founder
   spent a night doing their jobs by hand: six catches that were animation
   frames nobody sampled, and three rounds of "I don't understand what this is"
   on scenes the build had certified as instantly legible. `loop-frames` runs
   like any other gate. `blind-read` is two steps — shoot, then dispatch a
   fresh-context agent that gets the images and nothing else, and grade its
   answers — so budget a dispatch for it rather than expecting one command.

## Rules

- **Relative paths resolve against the CONFIG FILE's own directory, not the
  cwd.** A config living in `gates/` reaches the tree above it with `../`
  (`"sources": ["../directions"]`). This folder's own first run got this
  wrong and the gate printed `VERDICT: PASS` on zero scanned files —
  `check-tokens.py` now fails on empty input and says why, but the other
  config-taking gates have not been audited for the same hole. Check the
  scanned-file count in every gate's output before believing a PASS.
- **The values in each file are kuote's, as a worked example — never
  defaults.** Replace every one. A config carried between clients is the
  same leak as a hex carried between clients.
- Each `.sh` exits non-zero on FAIL. Gate on the exit code; a printed table
  nobody gates on is decoration (the audit's Finding 3).
- A gate that does not apply to this client gets a recorded reason in
  `brand/direction.md`, not a quiet skip.
- `bannedCopy` is matched case-insensitively; put words whose lowercase form
  is ordinary English (`Bound`, `Submitted`) in `bannedCopyCaseSensitive`.
