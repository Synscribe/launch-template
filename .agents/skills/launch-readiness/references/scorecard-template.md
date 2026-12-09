# Scorecard template

Save each run at `docs/launch/readiness/<YYYY-MM-DD>-<stage>.md`, where stage is `predeploy` (Check A), `golive` (Check B) or `postpublish` (Check C). Commit it. The latest run is what the Gate 2 call reads; it can be pasted into Notion.

## Ratings

- 🟢 Proven done, with evidence.
- 🟠 Works, with a problem worth fixing that does not block the gate, or one end of a two-ended check is proven and the other is not.
- 🔴 Fails and blocks the gate. Always add one line saying what to do next.
- ⚪ Awaiting input: needs an answer, a screenshot or a confirmation from the operator before it can be scored. ⚪ on a P0 item blocks the gate like a red.

## Owners

`agent`, `operator`, `mole` (checked inside Mole) or `judgment` (a person decides by eye). Use the item's `owner` field from the checklist when it has one.

## Template

```markdown
# Launch readiness: Check <A|B|C> (<stage>)

- Site: <live or preview URL>
- Date: <YYYY-MM-DD>
- Result: <X> green · <Y> amber · <Z> red · <N> awaiting input

## Rows

| Status | Item                        | Evidence                               | Owner | What to do next           |
| ------ | --------------------------- | -------------------------------------- | ----- | ------------------------- |
| 🟢     | <ID> <plain-language title> | <URL, file:line, output or screenshot> | agent |                           |
| 🔴     | <ID> <plain-language title> | <URL, file:line, output or screenshot> | mole  | <one line, for reds only> |

## Questions for the operator

1. <batched question, with the item ID it unblocks>

## Flagged for review

<language pass and design flags, each with file or URL and the quoted line or screenshot>
```
