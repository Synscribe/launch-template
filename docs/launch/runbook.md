# Launch runbook for a client site

This is the order of work for launching a client site from this template.
Requirements live in `docs/launch/checklist.json`. This page only says what to do next and who does it. To prove a step is done, use the checklist and the readiness check.

## How to use this page

The boxes below are per-client progress. The template ships them unchecked. When you clone the template for a client, tick each box in the clone as the work finishes. There is no other progress file.

Each task starts with a tag that says who does it:

- `[agent]`: the coding agent does it in this repo.
- `[you]`: the operator does it by hand or gives the agent something it needs.
- `[mole]`: you do it inside Mole, the SEO tool.
- `[dashboard]`: you do it in an outside website, such as Vercel, PostHog or Google Search Console (GSC, Google's tool for seeing how the site appears in search).

Times are rough, taken from past launches. Use them to spot where a launch is running slow.

To keep going, tell the agent "continue the launch". It finds the first unchecked box.

## 1. Foundations

- [ ] `[you]` Create the client repo from the template, then give the agent the company details. About 15 to 30 minutes for this whole block of setup, not counting waits on DNS.

  ```text
  created a new repo: https://github.com/Synscribe/<company>.git

  use this template
  https://github.com/Synscribe/launch-template.git

  im trying to create a new website for my company called <company>:
  the domain will be <domain>

  here are some context:
  product bible: [paste]
  organisation information: [paste]
  ```

- [ ] `[agent]` Write the client rules into the client's `AGENTS.md` before any page is built. Cover how the brand name is capitalized, the approved set of real figures, the list of claims the site must never make, and the call to action policy (which buttons and offers are allowed). Later work follows these rules, so they come first.
- [ ] `[agent]` Fill in the site identity (name, domain, contact details) in `src/config/site.ts` and the environment settings in `src/config/env.ts`. Leave a `TODO_CLIENT_*` marker for anything the client has not given us. Never invent a value.
- [ ] `[you]` Ask the agent to copy the contact form's email routing **code** from a working site — the adapter and the route, not a set of values.

  ```text
  look at this repo https://github.com/Synscribe/vehiloop.git
  help me set up the backend email routing for /contact form to be the same as this repo's
  ```

  The six mail values come from the **shared internal mail account**, set as
  local and deployment variables. That account is reused across the sites we
  build and operate; what it must never do is leave internal control — it is
  not committed, not written into `.env.example`, not pasted into a log or a
  transcript, and not handed to a client or a repository we do not control.
  `SEC-02` fails when a tracked file carries one of the values. Rotate the
  credential if any of that has already happened.

  Separately, the sender domain still has to be this client's: verify it in the
  shared account before launch, or the form's mail goes out authenticated as
  another brand and the SPF and DKIM records in the next task prove nothing.

  `MAIL_SENDER_NAME` is the one mail setting that is **not** copied from the
  shared account. Set it to this client's name, in `.env` and in the Vercel
  production variables. It names the sender and puts a `[Client]` tag at the
  start of the subject line. Leave it empty and every site we run sends from the
  same address with the same subject, so nobody reading the inbox can tell which
  website a lead came from.

- [ ] `[dashboard]` Add the sender-domain DNS records (SPF and DKIM, which prove the contact form emails really come from this domain) at the domain host. These are separate from the Google Search Console record you add in block 4.
- [ ] `[dashboard]` Create the Vercel project from the repo, add the production environment variables, and attach the domain. Do this now, not at the end. Open the live preview and check what only shows up on a real address: the site's own address in page metadata, the browser tab icon, the canonical link (the tag that tells search engines which address is the official one), and the preview card that appears when a page link is pasted into Slack.

## 2. Design and Mole setup

- [ ] `[agent]` Start the design harness (the `product-mock` skill, the staged process that takes the company details to a finished design). First turn on its design checks for this repo, so every later commit is checked against the design:

  ```bash
  .agents/skills/product-mock/scripts/init-client.sh . http://localhost:3000
  .agents/skills/product-mock/scripts/install-gate-hook.sh .
  ```

  The harness then reads the product bible and organisation information you pasted in block 1 and asks you only for what is missing.

- [ ] `[agent]` Research reference sites and build 3 to 5 finished hero designs of this client's own site, each with a different structure. Follow the harness; do not skip to the homepage.
- [ ] `[you]` Pick one design on the pick page the agent opens. If none is right, say so and the agent makes a new set. Send any reference sites you like, and make the images the agent asks for from the prompts it gives you.
- [ ] `[agent]` Write the design book from the pick: `brand/style-guide.md` (the colours, type, spacing and section gaps, each measured from the picked design) and `brand/visual-families.md` (the 4 to 6 kinds of micro UI this product gets).
- [ ] `[you]` Read the design book and approve it. Every page built after this must follow it.
- [ ] `[agent]` Make the logo, favicon (the small tab icon) and wordmark (the company name set as a logo) from the design book.
- [ ] `[agent]` Build the homepage and the landing page structure. For the navigation bar, run `.agents/skills/product-mock/scripts/pick-nav.sh .` once (it reads the design book and drops the pictures phone menu when the book bans photography; pass `--no-photos` to be certain). For the homepage sections, run `.agents/skills/product-mock/scripts/pick-sections.sh .` once with the facts from the product bible (`--hero`, `--logo`, `--figures`, `--steps`, `--step-art`, `--features`); it writes `brand/sections.md`, and any line it marks NOT DECIDED is settled by the rule printed on that line, not by preference. It picks one desktop navigation and one phone menu at random from the navigation bench (`artifacts/nav-library/index.html`) and writes the pick to `brand/nav.md`; build those two. The same `pick-sections.sh` run also picks a footer from the footer bench (`artifacts/footer-library/index.html`) into `brand/sections.md` — build that one; follow `docs/recipes/header.md` for the dropdown menus. Write the footer's company paragraph for this client: it sits on every page and search engines read it. `BRAND-05` stays failed until the template's menus are replaced. Build component-first: make reusable components, not one-off elements. About 30 to 45 minutes.
- [ ] `[agent]` Build one micro UI (a small illustrated product panel) for every feature id in the pasted feature list. Each one must look different from the others. Every one must work on a phone, including its animation. Spacing must be neither too wide nor squished.
- [ ] `[you]` Set `VISUAL_REVIEW_ENABLED="true"` in `.env` (copy it from `.env.example`) before starting the dev server, or the page stays closed. Then open the `/dev/visuals` page, and review every micro UI. Send back anything that looks alike or breaks on a phone.
- [ ] `[agent]` Run the design checks against the running site and fix what fails. They measure every page against the design book, including the gap between sections and the side margins at desktop and phone width. Fix the page, never the check.

  ```bash
  .agents/skills/product-mock/scripts/preflight-build.sh . http://localhost:3000
  ```

- [ ] `[agent]` Check that the link preview images (the image shown when a page is shared) are present and match the brand.
- [ ] `[agent]` Replace or remove the template's `/vs` pages. They sell Launch Template, not the client. Follow `docs/recipes/comparisons.md`; `BRAND-04` stays failed until this is done.
- [ ] `[mole]` Set up Mole: the call to action banner, featured images, the default refiners (Mole's built-in editing rules), and the landing page pillars (the main topics each landing page covers). Run the schema check on the pillars.
- [ ] `[dashboard]` Create the blog on wisp.blog (Wisp, the blog service). Open billing, put 10 people on the second-tier pricing plan, and enter the coupon `SYNSCRIBE100OFF`.
- [ ] `[agent]` Connect Wisp to the site. Confirm it works with this check, which should return the posts list.

  ```bash
  curl https://www.wisp.blog/api/v1/<blog-id>/posts
  ```

## 3. Generate and technical SEO

- [ ] `[agent]` Write one landing page data file (JSON) for each target keyword, using the copywriting skill. About 45 minutes to 1 hour.
- [ ] `[agent]` Draft blog ideas and write the first 3 blogs.
- [ ] `[agent]` Draft the press release (PR) pieces. Leave their links open. You finalize them at publish time in block 5. About 30 minutes to 1 hour.
- [ ] `[agent]` Do the technical SEO pass: a client-specific `llms.txt` (a short file that tells AI tools what the site is about), structured data (code that describes the company to search engines), a link preview image for every route, and Terms and Privacy pages matched to what this client's site and product really do.
- [ ] `[you]` Ask the client to have their own lawyer review the Terms and Privacy pages. The template wording is a starting point and is not legal advice. Record the approval under `LEGAL-01`.
- [ ] `[agent]` Check again that `robots.txt`, the sitemap and the feed list every new route.
- [ ] `[agent]` Run the site audit and fix what it finds. About 45 minutes.

  ```bash
  pnpm launch:audit --url <preview-url> --mode template
  ```

**Gate: Check A. Say "run the readiness check" and fix every red row before moving on.**

## 4. Cutover to live tracking

- [ ] `[dashboard]` Create the PostHog project yourself. PostHog is the product analytics tool. Copy its token and project id.
- [ ] `[you]` Give the token and project id to the agent. The agent adds them to the site and to the Vercel production variables. Redeploy the site so the new variables take effect, then the agent confirms events arrive in PostHog.
- [ ] `[dashboard]` Add the Google Search Console DNS record in Vercel: open the domain, then Settings, then DNS. Then verify the site in Google Search Console.
- [ ] `[agent]` Generate the IndexNow key and make the site serve it. IndexNow tells search engines the moment a page changes.

  ```bash
  pnpm indexnow:key
  ```

- [ ] `[dashboard]` In Bing Webmaster Tools, import the site from Google Search Console. Then open Settings and copy the API key.
- [ ] `[mole]` Paste the Bing API key into Mole.
- [ ] `[mole]` Set the domain settings in Mole for rank tracking, then add the prompts (the searches and questions) to track.

**Gate: Check B. Say "run the readiness check" and fix every red row before moving on.**

## 5. Publish on final URLs

Publish only now, with the real domain live. Links written earlier may point at the wrong address.

- [ ] `[agent]` Publish the landing pages and the 3 blogs. About 15 minutes for the blogs.
- [ ] `[agent]` Publish the internal launch post and mark it as featured.
- [ ] `[you]` Finalize the PR links with the live URLs, publish the PR pieces, and note each published URL in Notion.
- [ ] `[dashboard]` Submit the new pages for indexing in Google Search Console and Bing Webmaster Tools.

**Gate: Check C. Say "run the readiness check". The scorecard it writes is what the Gate 2 call reads. The Gate 2 call is the weekly team review where every launch's scorecard is read.**
