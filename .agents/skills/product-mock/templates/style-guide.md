<!-- Stage 3 output. Copy to the client repo as brand/style-guide.md and fill.
     Its rendered, agent-facing twin is templates/brand-book.html ->
     <client>/system/guide.html — fill both; the book renders tokens live.
     BINDING on every page: a value is wrong here first, then on the page.
     Every row carries a Source; a row with no source is a value somebody
     made up, and the founder is entitled to ask why. Sources are measured
     sites (cite the dissection), the sampled ground image (cite where in
     it), or a recorded founder decision (cite the decision and its date,
     not a pasted chat line). -->

# <company> — style guide

Direction: <structural> × <atmospheric> (brand/direction.md) · Ground: <image file>

## Ground & palette — sampled from the ground image, not chosen

| Token | Value | Source |
|---|---|---|
| `--paper` (page ground) | | sampled <image> at <region> |
| `--leaf` (raised surface) | | |
| `--ink` / `--ink-2` / `--ink-3` | | |
| `--rule` (hairlines) | | |
| `--<accent>` (the brand's primary; emphasis is COLOUR, not weight) | | |
| `--<flag>` (the one warning tone) | | |

Contrast floor: body ink on paper <ratio>; smallest label on its surface
<ratio> — both AA, measured composited (`verify-build.sh` re-checks).

## Type

Face(s): <face> — loaded weights <400, 500> only. Source: <dissection / decision>.
Variable range requested as `wght@<lo>..<hi>` (the browser silently clamps
outside it).

| Role | Size | Weight | Tracking | Leading | Source |
|---|---|---|---|---|---|
| Display (h1) | | | | | |
| Head (h2) | | | | | |
| Sub (h3) | | | | | |
| Body | | | | | |
| Label / eyebrow | | | | | |

<!-- Tracking is set PER ROLE and measured per face — never computed from
     size, and never carried from another client. -->

Heading emphasis: `<b>` inherits weight, takes `--<accent>` (fake bold from
an unloaded 700 is the smeared-heading bug).

## Spacing

| Step | px |
|---|---|
| ladder | <s50…s1000> |

Section pulse: <N>px desktop / <N>px mobile. Gutter: <N>px mobile.
Source: <measured seams / founder's spacing pass>.

## Radius

One number per peer set — the sameness is the craft:
| Surface set | Radius | Source |
|---|---|---|
| Cards | | |
| Stage / windows | | |
| Pills / chips | | |

Nesting laws (checked rendered): inset child = max(0, outer − inset);
zoomed stage × zoom < card radius.

## Shadows

Two layers on tinted floats; geometry derived from blur; alpha follows the
ground (lighter than instinct on white). This client's cast:
`--cast: <values>` · `--cast-lift: <values>` — source: <dissection>.

## Motion direction

- What is immediate, what unfolds on scroll, and where the ONE signature
  animation lives: <decision>
- Curves: `<name>: cubic-bezier(…)` — source <site, fit-ease.py>
- Mobile: the act goes static; captions lead their objects; pulse drops to
  <N>px.

## Claims & constraints

Facts only. **Tone, register and wording belong to `concise-product-copy`
(launch-template `.agents/skills/concise-product-copy/SKILL.md`, with the
Brand voice rules in that repo's root `AGENTS.md`) — do not restate them
here**, or the two sources will conflict on the same sentence. That skill
also owns SEO: title, meta description, H1, slug and the opening paragraph.
This section is the factual boundary it writes inside of.

- Positioning line: <from intake — what the product IS, one sentence; an
  input the copy skill uses, not a style rule>
- Never claim: <banned words/claims from intake — feeds check-conformance's
  bannedCopy regexes, so write each one the way it would be matched>
- Figures: ONLY the intake figure set, exact wording. Nothing rounded,
  nothing restated, nothing added.
- Naming & casing: <exact capitalisation of product/company names; the legal
  line and where it may appear>

## Sources

<!-- Anything cited above that needs more than a cell: dissection links,
     the ground-sampling notes, founder decisions with dates. -->
