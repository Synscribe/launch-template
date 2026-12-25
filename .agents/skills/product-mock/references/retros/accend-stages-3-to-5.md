# Accend, stages 3 to 5 — what the build after the pick showed (24 Dec 2026)

Companion to `accend-dry-run.md` (stages 0 to 2). Same client, same session,
continued at the founder's request. The founder's question that names the class:
**"how are you going to know which to pick from the bench?"**

## What went wrong, each one a class

1. **The section picker ran before the pick, on a fact the pick later changed.**
   `pick-sections.sh` was run at stage 2 with `--hero product`. The founder then
   picked a painting-led direction. Nothing re-ran the picker, so the page was
   built with a text-only footer and no hero handover, and every artwork specimen
   was ruled out silently.
   **Fixed:** the picker refuses without a PICKED row and without `--hero`.
   **Owed:** read the hero kind from the pick itself, not from a flag an agent types.
2. **Sections were built from the bench's notes, not from the specimen.** The
   footer and both CTA banners were written from the specimen's facts list. Put
   beside the specimen they did not resemble it. The manifest said "source:
   footer-library" and the gate passed, because the gate checks a cell is filled.
   **Fixed:** the manifest has a `compared` column for a side-by-side screenshot.
   **Owed:** a gate that opens that file and diffs it (`check-clone-fidelity.sh`
   does this for footers only).
3. **"No pinned scroll" was read as a law, and it is not true of the exemplars.**
   Taste rule 11 says none of them pin. trykuote.com and folkfold.com both hold
   one scene through how-it-works. Following the rule stripped the page of the
   one thing that makes those sites cohere.
   **Fixed:** rule 11 carries a dated correction: one held scene per homepage, plus at most one hero handover.
4. **The ground stopped at the hero.** The brand guide said a painting is the
   ground. The build then put every product card below the hero on a flat panel
   and made both CTA banners a flat colour. `references/cta.md` already says the
   house banner stands on the brand's picture.
   **Owed:** a stage-5 rule and a check: on a direction whose ground is a picture,
   a product card or a CTA banner stands on that picture. The composition
   dissector already reports "UI over media" per section.
5. **Alternating section colours.** The build flipped between two papers on every
   other section. `library.md` already has the finding (littlebird spends colour
   fields twice in fifteen sections, where the subject changes). Nothing checks it.
   **Owed:** count ground changes between adjacent sections; fail a strict alternation.
6. **The bench has no specimen for four homepage slots:** the problem section,
   trust, audiences, and getting started. Six of thirteen sections were built by
   hand for that reason.
   **Owed:** measure and bank one each.
7. **A specimen says what it needs only in prose.** Whether it needs the client's
   artwork, real product cards, logos or figures is in its warning paragraph. The
   picker encodes some of this in shell `case` arms.
   **Owed:** a `data-needs` tag per specimen (art · product-ui · logos · figures ·
   none) and a `data-carry` tag (which direction families it suits), read by the
   picker. This is the real answer to the founder's question.
8. **The primary button fell to ink.** `palette-derivation.md` said the primary
   action is ink. The agent had not read that file, landed on ink anyway, and told
   the founder nothing in the harness decided it. That line has since been
   rewritten by another session.
   **Owed:** a button row in vocab-map §2b, so the choice is written at stage 2.
9. **A scroll rise made the rhythm check unmeasurable.** A 14px transform on
   arrival shifted every un-scrolled block, so `verify-build` read gaps of 178
   where the layout is 192.
   **Owed:** `verify-build` scrolls the page once before measuring rhythm, as
   `dissect-composition.js` already does.
10. **Text over a CSS background image is never measured.** `verify-build`
    reports "no readable ground, check by hand" as a PASS. Three paintings carry
    text on this page.
    **Owed:** read the image through a same-origin canvas, or fail closed.
11. **A concurrent cleanup removed this client's three scan records** from
    `references/dissections/` while the build was citing them. `check-research`
    and `check-page-plan` then failed for a reason unrelated to the page.
    **Owed:** a client's own scans go to the client tree
    (`<client>/references/dissections`, which `check-research` already reads),
    not into the shared library, until the build is banked.
12. **Two sections said the same thing, and the template asked for both.** The
    homepage spine lists "solution" (05) and "how it works" (06) as separate
    slots. The build filled both. The solution section's claim (read by AI,
    checked by a person, linked to its source) was step 2 of how it works. It
    was rebuilt three times (two tables, traced steps, an annotated row) before
    the founder asked "what's the difference between the 2 sections". There was
    none. An earlier answer in the same session had even told the founder the
    two sections were different.
    **Fixed:** the page plan has an `adds` field per section (the one thing it
    tells the reader that no earlier section did). `check-page-plan.sh` fails a
    row without it and two rows with the same one; two self-test fixtures prove
    it. The spine has a 05 + 06 merge rule and "a slot is a job, not a section".
    **Owed:** the gate compares wording only. Two rows worded differently can
    still make one point. The real judge is a fresh reader: add one question to
    the stage-6 blind read ("name any two sections that tell you the same
    thing") and fail on any pair named. Older clients' `page-plan.json` files
    have no `adds` and will fail until it is filled in.
    **Decided after looking at eight live sites and the source playbook
    (founder, 24 Dec 2026): "solution is just a header and how it works shows
    the product."** Seven of eight sites run one section; the playbook's own
    Solution example (Supabase) is a headline and a sentence. The spine table,
    the 05 + 06 rule and `pick-sections.sh` now say so, and name the bench's two
    words-only reveals (hero 54, hero 35) for it.
