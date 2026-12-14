# Comparison pages

A comparison page is for people looking for an alternative to another product. It shows we know what bothers them, and that we are strong in exactly those places. Never insult the competitor or send readers to it.

**The swap test:** put another competitor's name on the page. If it still makes sense, the page is too thin. Go back to the research.

This template ships three examples: `/vs/shipfast`, `/vs/makerkit` and `/vs/supastarter`. Copy their structure, never their claims. A client site must replace or remove all of them, which `BRAND-04` in the launch checklist checks.

## Anatomy

| Section          | The reader asks              | What goes in it                                                                                                                            |
| ---------------- | ---------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------ |
| Search result    | Is this what I searched for? | Title, description and address.                                                                                                            |
| Hero             | Is this a real alternative?  | What we do in two or three short sentences, one main button, and a picture of how we fit beside this competitor.                           |
| What you get     | What is the big win?         | Introduce the product to someone who has never heard of us. This section is shared by every page.                                          |
| Us vs them       | What makes you different?    | The comparison table, with no introduction.                                                                                                |
| Why teams choose | Why do others pick you?      | Three or four jobs the reader needs done, most important first. Answer a real complaint about the competitor without naming it.            |
| How to switch    | Is it hard to move?          | Often optional, see below. Four or five steps that only make sense for this competitor: what stays, what moves, and where their files are. |
| Proof            | Who has done this?           | Case studies of teams who switched. Until we have them, customer logos.                                                                    |
| Questions        | What is the catch?           | Five short answers, including what we do not do. Sources sit at the bottom left.                                                           |
| Final button     | What do I do next?           | One label, one heading and the same button as the hero. Nothing else.                                                                      |

## Keyword format

| Place                      | Format                                                         | Example                                                      |
| -------------------------- | -------------------------------------------------------------- | ------------------------------------------------------------ |
| Title                      | `<Competitor> Alternatives \| Compare <Competitor> to <Brand>` | ShipFast Alternatives \| Compare ShipFast to Launch Template |
| Description                | `<Competitor> alternative that <our win>.`                     | MakerKit alternative that is free and needs no database.     |
| Address                    | `/vs/<competitor>`                                             | `/vs/shipfast`                                               |
| H1                         | `<Brand> as an alternative to <Competitor>`                    | Launch Template as an alternative to ShipFast                |
| One H2, hub link           | `<Brand> vs <Competitor>`                                      | Launch Template vs ShipFast                                  |
| Footer and `llms.txt` link | `<Competitor> Alternative`                                     | ShipFast Alternative                                         |
| First FAQ question         | `Is <Brand> a free <Competitor> alternative?`                  | Is Launch Template a free ShipFast alternative?              |

- The address uses `/vs` so the page can also rank for "<brand> vs <competitor>". People search with "vs" more often than "compare".
- Aim for about 60 characters in the title and 140 to 160 in the description.
- Set the title as `{ absolute: title }` so the site name is not added twice.
- Name our category, such as "Next.js", in the hero.
- Swap "free" in the question for another true word that people search with.

## Writing rules

**Say the win, not who it is for.** Avoid "built for founders". Other good customers will read it and leave.

**Turn complaints into strengths.** Keep the complaints we truly answer, write our strength, and leave the complaint out.

| Buyers complain about     | Do not write                     | Write                                           |
| ------------------------- | -------------------------------- | ----------------------------------------------- |
| Every site looks the same | "ShipFast sites all look alike." | "Your site looks like your company."            |
| A large, complex codebase | "supastarter is hard to learn."  | "Change your website without opening your app." |

**Write about the job, then the feature.** Ask "why would I need that?" of every reason. "Every page has a Markdown version" is our view. "Get found on Google and in AI answers" is the reader's job. For a marketing website, the jobs are: get found, look like our brand, cover every page we need, go live safely, and change it without engineers.

**Make the table fair.**

- Use 10 to 13 rows that matter to the reader. Include the big ones where the competitor wins and the ones where we fall short.
- Use a check mark, a few plain words, or a dash. A dash means their public docs do not mention it, so search all of them first.
- If a price is on sale, say so.
- Number every fact about the competitor and link it to a source.
- Under the table write only "Checked on <date>. See sources".

**Include "How to switch" only when there is something to move.** Many readers are still choosing and have not bought either product, so a switching section means nothing to them.

- If most readers already use the competitor, keep it. Call it "How to switch", or "How to migrate" when they have data, content or settings to bring over.
- If most readers have not bought yet, leave it out. You can answer "Can I switch later?" in the questions.
- If it is a mix, keep it short.

To leave it out, remove `HowToSwitch` from the page. The other sections still work without it.

**Use the best real proof you have.** Customers who switched from this competitor, then from something similar, then other case studies, then logos under a general heading. Never invent a customer or suggest that one switched when they did not. With no proof, leave the section out.

**Be honest about limits.** Say what we do not do in the questions, then what to do about it. Never suggest the competitor as the answer.

**Keep sources quiet.** One very small line with one-word labels. This is the only place that links to the competitor. The shared section adds `nofollow` and hides the referrer.

**Cut words that add no value.** Remove anything that repeats the heading, explains the obvious, or defends a claim nobody questioned. Aim for 600 to 900 words, in everyday language: "old links", not "URL map".

## Research first

1. **Check that people search for it** in a keyword tool: "<competitor> alternative" and "<brand> vs <competitor>".
2. **Look at what ranks.** Names can mean several things: "ShipFast alternatives" also brings up shipping software.
3. **Find the complaints.** Read Reddit, Hacker News, Product Hunt and review sites. Trust buyers over affiliates and rivals. If we cannot answer any complaint with something real, do not build the page.
4. **Check the facts** on the competitor's homepage, pricing and docs. Look for the detail that makes the page theirs: where their files are, how they split the website from the app.

Research notes are working notes. Do not commit them. Every fact that reaches the page is already in its `sources`, with the date in `checkedOn`.

## Add a page

1. Copy the closest example folder in `src/app/vs/` to `src/app/vs/<competitor>/`, and rename its visuals and CSS files.
2. Replace the copy, rows, sources and questions in `page.tsx`. Draw a new hero picture that only fits this competitor.
3. Add the page to `src/config/comparisons.ts`. This updates the hub, its title, the page switcher, the footer and the sitemap.
4. Add one line to `public/llms.txt`, with `<Competitor> Alternative` as the link text.
5. Run `pnpm check`, `pnpm build` and the live launch audit.

The shared sections are in `src/app/vs/_components`. They hold the layout and fixed headings and never name a competitor. Keep a picture in the page's own folder until a second page needs it.

## The hub

`/vs` has the same "What you get" section, then one row for each comparison. The hero links straight to every comparison, because that is what people come for.

**Title:** `<Category> Alternatives | Compare <Competitor>, <Competitor>, <Competitor>`, for example "Next.js Boilerplate Alternatives | Compare ShipFast, MakerKit, supastarter".

- The names come from `src/config/comparisons.ts`. Put the one people search for most first, because Google may cut the title after about 60 characters.
- With more than three comparisons, name only the top three.
- Start the description and H1 with the category.

## Check before publishing

- Read only the headings. Do they tell the story?
- Does it pass the swap test, and is every claim about us true today?
- Was every fact about the competitor checked this month?
- Is it clear what we do not do?
- Is the page linked from the hub, footer, sitemap and `llms.txt`?
- Does it work on a phone and without JavaScript?

Then review `SEO-02`, `SEO-03`, `SEO-05`, `SEO-08`, `HOME-02`, `LANG-01`, `A11Y-01` and `VIS-02` in `docs/launch/checklist.json`.

## Replace it for a client

1. Decide with the client whether they want comparison pages. If not, remove everything, as below.
2. Rewrite the shared "What you get" section and the hub for the client's product.
3. Replace each example with one of the client's own competitors.
4. Replace the logos in `src/config/launched-sites.ts`, which the homepage also uses.
5. Delete each `TEMPLATE_PLACEHOLDER_` marker once its file holds the client's content. `pnpm launch:verify` fails `BRAND-04` until they are gone.

## Remove it

**One page:** delete its folder, its entry in `src/config/comparisons.ts` and its line in `public/llms.txt`. If it was live, redirect it to `/vs` in `src/config/redirects.ts` and record that in `docs/launch/url-map.csv`.

**Everything:** delete `src/app/vs` and both `src/config/comparisons` files. Remove Compare from `src/config/site.ts`, `src/app/sitemap.ts` and `public/llms.txt`, and set the footer grid in `src/components/site-footer.tsx` back to three columns. Delete this recipe and its mentions in the README, `docs/features.md` and `docs/recipes/README.md`.
