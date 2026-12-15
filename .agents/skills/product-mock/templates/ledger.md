# <Client> — stage ledger

The cursor. Which stage is open, what each closed stage produced, and every
comment the founder has made with the stage that owns it.

**This file records status. It does not define what a stage owes** — that list
is baked into `scripts/check-ledger.sh` so it cannot be quietly shortened to
make a stage closeable. Run the check before every commit:

```bash
scripts/check-ledger.sh .            # from the client repo root
```

Open stage: 0

---

## Stage 0 · Intake — open

Files this stage produced (every path is verified to exist):

- brand/intake.md

## Stage 1 · Research — not started

## Stage 2 · Direction — not started

## Stage 3 · Brand guide — not started

## Stage 4 · Design system — not started

## Stage 5 · Build — not started

## Stage 6 · Verify & bank — not started

---

## Comments

Every founder comment lands here before it is acted on, with its kind. **The
agent does not classify a rejection on its own** — if a comment reads as one,
it stops and asks.

| # | date | what they said | kind | owning stage | where it landed |
|---|---|---|---|---|---|
| 1 | | | | | |

**tweak** — one right answer, nothing to choose between. Apply it, write it
into the owning stage's artifact first and the page after, carry on without
interrupting them. ("Make the header smaller.")

**rejection** — the current direction is wrong. This reopens the owning stage
and runs that stage's ritual in full; for stage 2 that means candidates on the
pick page and the founder clicking one. The agent never resolves a rejection by
building the options and merging them itself. ("Too text-based, give me 3
variants" — a stage 2 rejection, and the pick belongs to the founder.)

A row with an empty **where it landed** is outstanding and fails the check. To
park one deliberately, write `deferred: <stage>` there and it is reported
instead of failing — three rounds of "I still don't understand the gap" is what
an unlogged comment looks like from the other side.

---

## Reopened stages

| stage | reopened by comment # | why | closed again |
|---|---|---|---|

A reopened stage is **open** above until its ritual finishes. Work on a later
stage does not continue meanwhile — that is the whole point of a cursor.
