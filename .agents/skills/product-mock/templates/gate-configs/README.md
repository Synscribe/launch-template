# Gate configs — wire these on day one, not at the end

Eleven of the site-level instruments in `scripts/` take a JSON config. Copy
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

0. `composition.json` — **stage 2, before the founder sees a candidate.** The
   only gate that reads skeletons instead of paint, and the only one that can
   tell a vocabulary from a palette. Each candidate names the masters it
   claims to be built from; the gate measures all of them and fails when a
   candidate is one section shape restyled, is flatter than its own master,
   or shares its section shapes with a sibling. Three Peekshifts candidates
   passed every other gate while shipping one skeleton in three palettes.
   A master that measures as a single trivial shape did not render — the gate
   says so and compares nothing, rather than excusing the candidate.
1. `tokens.json` and `scoped-styles.json` — static, runnable before any page
   renders. Do these as soon as `system/tokens.css` exists.
2. `conformance.json` — needs routes. Fill `tokens` from the style guide's
   palette table, `maxWeight` from the weights the font actually loads,
   `bannedCopy` from intake's never-claim list (this is the slot that
   catches template residue and un-permissioned third-party names).
3. `duplicate-links.json`, `og-renders.json`, `cover-ratio.json` — once the
   chrome and share cards exist.
4. `visual-family.json`, `floating-text.json`, `stage-floor.json`,
   `lead-visuals.json`, `single-ground.json` — only if the client ships a
   visual family. Skip with a recorded reason if it doesn't.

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
