# Leakage patterns for blog bodies (BLOG-02)

AI-written posts sometimes keep text meant for the writer: prompt instructions, notes to self, or comments about the writing. Readers see it and trust drops.

Scan the visible text of each post body fetched from Wisp, not its HTML tags. Matching is case-insensitive. A match is a candidate, not a verdict: quote the line and its post URL as evidence, then decide whether it is a leak or real content (an article about prompts may say "prompt" legitimately).

The lists below are kept one pattern per line so a future check script can lift them as they are.

## Instructions to the writer

- don't do this
- do not do this
- in the article body
- in the body of the article
- in this section, write
- write a section
- write an introduction
- make sure to
- be sure to mention
- remember to
- the reader should
- as instructed
- per the instructions
- as requested

## Prompt and refiner vocabulary

- prompt
- system prompt
- refiner
- refine this
- rewrite this
- the following text
- word count
- target keyword
- primary keyword
- secondary keyword
- meta description
- call to action goes here
- as an AI
- as a language model
- I cannot

## Editor notes and placeholders

Regular expressions, one per line:

- `\[(note|todo|tbd|editor|ed|insert|add|placeholder|citation needed|link|source)[^\]]*\]`
- `\{\{[^}]+\}\}`
- `<[A-Z]+_[A-Z_]+>`
- `TODO|TBD|FIXME|XXX`
- `TODO_CLIENT_\w+`
- `lorem ipsum`

## Comments about the writing

- this article will
- this post will
- in this article, we will
- here is the article
- here's the rewritten
- here is a revised
- I have rewritten
- note:
- (note
