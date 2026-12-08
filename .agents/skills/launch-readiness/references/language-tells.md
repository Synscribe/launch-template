# Language tells (LANG-01)

The language pass reads homepage, landing page and blog copy against the `concise-product-copy` skill's rules and the tells below.

**Rule:** flag excerpts only. Each flag carries the file path or URL and the quoted line. The operator judges only the flagged items. Don't rewrite unflagged copy, and don't score LANG-01 green until the operator has decided on every flag.

## Tells

- **Double-take phrasing.** A line the reader must read twice to understand: stacked abstractions, a sentence whose subject arrives late, a clever twist that hides the claim.
- **Template echoes.** Status text or scaffolding left on a public page, such as "review in progress", "coming soon", "example", "placeholder", "your company", or the template's own product names.
- **Repeated hero formulas.** The same headline shape on several pages, such as every landing page opening with "The X for Y" or "Stop X. Start Y."
- **"Not X, but Y" constructions.** Negative parallelism, including "not just X", "it's not X, it's Y" and "more than X". Also defining the product by what it is not.
- **Repetition.** The same claim, phrase or benefit said again in nearby sections, or the same sentence across pages.
- **Filler and inflation.** "Seamless", "unlock", "elevate", "supercharge", "game-changing", "in today's fast-paced world", "whether you're X or Y".
- **Self-conscious copy.** Copy that explains how the page is written instead of making the claim.

## Flag format

```text
- <file:line or URL> — "<quoted line>" — <tell>
```
