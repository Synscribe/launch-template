# What each section's pictures show

Problem, features, use cases and trust are the same type of section: a heading
and a set of blocks, each with a small visual. They pick their layout from one
pool (`artifacts/section-library/features.html`) and the layouts may look alike.
**What tells them apart is the micro UI and the images inside the blocks**
(founder, 24 Dec 2026). This file says what those must show.

| Section | Draw this | Made from | Motion | Colour |
|---|---|---|---|---|
| Problem | The tool they use today, failing: a sheet with `#REF!`, one detail typed into three forms, two totals that disagree | Generic tools (spreadsheet, inbox, form). Never the product's UI | One small failure per picture, then a pause | Greys; one muted warning colour only on what is wrong |
| Features | The product doing one job from start to finish | The client's real UI parts, cut to the 3 to 5 that matter | The liveliest on the page; each card loops by itself | Brand colours; the accent on the result |
| Use cases | The same product with one audience's data and words on it | The feature UI parts, re-filled per audience | Calmer; the change between audiences is the movement | Brand colours; a role label or photo slot tells them apart |
| Trust | Evidence: the approval step, an audit log line, the source beside a value, the mark of a standard held | Real controls and records, or real standards | An arrival, then still | The quietest on the page |

## Rules

- **Problem pictures are recognisable.** A specific mess (`plan_v7_FINAL (1).xlsx`,
  "1,277 more rows unmapped") beats an icon. Measured on folkfold.com.
- **Feature pictures change inside the frame.** Empty then filled, unsorted then
  sorted. If nothing changes in the loop it is a screenshot.
- **Use-case pictures change the content, not the layout.** If two use cases could
  swap pictures unnoticed, they are not specific enough. Measured on trykuote.com.
- **Trust pictures show the limit, not a lock.** A disabled Submit button waiting
  for a person says more than a shield. Marks only for standards the client holds.
- **One drawing style on the page.** Same line weight, radius and type in all four.
  Subject and colour make the difference.
- **Nothing invented.** No fake logos, numbers, badges or stock photos. A missing
  item is a labelled slot.

## Layout

The four may share a layout type. Two limits: the problem never uses the same
specimen as the features, so the pain does not look like the product; trust
draws only from the quiet specimens tagged "also: trust". `pick-sections.sh`
applies both.
