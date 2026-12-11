import type { Metadata } from "next";

import { siteConfig } from "@/config/site";
import { createPageMetadata } from "@/lib/seo";

import { CompareBar } from "../_components/compare-bar";
import {
  ComparisonHero,
  ComparisonJsonLd,
  GetStarted,
  HowToSwitch,
  Proof,
  Questions,
  type Reason,
  WhyTeamsChoose,
} from "../_components/comparison-sections";
import {
  type ComparisonRow,
  ComparisonTable,
} from "../_components/comparison-table";
import {
  BrandGuideVisual,
  EditVisual,
  OldLinksVisual,
  SearchVisual,
} from "../_components/visuals";
import { WhatYouGet } from "../_components/what-you-get";
import { FoldersVisual, TeamVisual } from "./_components/supastarter-visuals";

/*
 * TEMPLATE_PLACEHOLDER_COMPARISON: a client site replaces or removes this page.
 *
 * Launch Template as an alternative to supastarter. supastarter already keeps
 * its public site in apps/marketing, apart from the product in apps/saas, so
 * the page is about swapping that one folder. Every fact about supastarter is
 * in `sources`, checked on the date in `checkedOn`. Recheck them before
 * changing that date. See docs/recipes/comparisons.md.
 */

const competitor = "supastarter";
const path = "/compare/supastarter";

const title = `${competitor} Alternatives | Compare ${competitor} to ${siteConfig.name}`;
const description =
  "supastarter alternative that is free, with no limit on seats. Get a complete Next.js website with SEO ready, and keep your supastarter app where it is.";

export const metadata: Metadata = {
  ...createPageMetadata({ title, description, path }),
  // The title already ends with the brand, so skip the root layout's suffix.
  title: { absolute: title },
};

const repo = siteConfig.primaryAction.href;

const checkedOn = "11 December 2026";

const sources = [
  { label: "Home", href: "https://supastarter.dev/" },
  { label: "Pricing", href: "https://supastarter.dev/pricing" },
  { label: "Docs", href: "https://supastarter.dev/docs/nextjs" },
  {
    label: "Design",
    href: "https://supastarter.dev/docs/nextjs/customization/styling",
  },
  { label: "Blog", href: "https://supastarter.dev/docs/nextjs/blog" },
  { label: "Launch", href: "https://supastarter.dev/docs/nextjs/launch" },
] as const;

const rows: readonly ComparisonRow[] = [
  {
    name: "Made for",
    us: { text: "Your company website" },
    them: { text: "A SaaS app", from: [1] },
  },
  {
    name: "Price",
    us: { text: "Free" },
    them: { text: "From $249 on sale, paid once", from: [2] },
  },
  {
    name: "People who can use the code",
    us: { text: "No limit" },
    them: { text: "1, 5 or 10, depending on the plan", from: [2] },
  },
  {
    name: "Design",
    us: { text: "A brand guide made for you" },
    them: { text: "Ready-made design with a theme file", from: [4] },
  },
  {
    name: "Blog",
    us: { has: true, text: "Write in an online editor" },
    them: {
      has: true,
      text: "Write in code files, or connect your own editor",
      from: [5],
    },
  },
  {
    name: "SEO basics",
    us: { has: true },
    them: { has: true, from: [1] },
  },
  {
    name: "AI coding tools",
    us: { has: true, text: "Step-by-step instructions included" },
    them: { has: true, text: "Agent Skills included", from: [1] },
  },
  {
    name: "Website check before launch",
    us: { has: true, text: "Runs automatic checks" },
    them: { has: true, text: "A checklist to follow", from: [6] },
  },
  {
    name: "Use case pages",
    us: { has: true },
    them: { has: false, from: [3] },
  },
  {
    name: "Plan for moving an old site",
    us: { has: true },
    them: { has: false, from: [3] },
  },
  {
    name: "Text version of pages for AI",
    us: { has: true },
    them: { has: false, from: [3] },
  },
  {
    name: "Several languages",
    us: { has: false },
    them: { has: true, from: [1] },
  },
  {
    name: "Login, payments and database",
    us: { text: "Link to your own app" },
    them: { has: true, from: [1] },
  },
];

const reasons: readonly Reason[] = [
  {
    title: "Get found on Google and in AI answers",
    body: "Create a page for each problem your customers search for. Titles, descriptions and the sitemap are handled, and AI assistants get a clean text version of every page.",
    link: {
      label: "See how use case pages work",
      href: `${repo}/blob/main/docs/recipes/use-cases.md`,
    },
    visual: <SearchVisual />,
  },
  {
    title: "Everyone can work on the website",
    body: "There are no seats to count. Your marketer, your designer and your agency can all use the same project, at no extra cost.",
    link: {
      label: "Read the free license",
      href: `${repo}/blob/main/LICENSE`,
    },
    visual: <TeamVisual />,
  },
  {
    title: "Change your website without opening your app",
    body: "Your website is its own small project. Ask Claude for a new headline or page, look at it, and publish. Your login, billing and customer data are somewhere else.",
    link: {
      label: "See everything included",
      href: `${repo}/blob/main/docs/features.md`,
    },
    visual: <EditVisual />,
  },
  {
    title: "Your site looks like your company",
    body: "Start from websites you like instead of a theme. Claude measures their colors, fonts and spacing, then writes a brand guide for every page to follow.",
    link: {
      label: "See how the design process works",
      href: `${repo}/blob/main/.agents/skills/product-mock/SKILL.md`,
    },
    visual: <BrandGuideVisual />,
  },
];

const steps = [
  {
    title: "Leave your app where it is",
    body: "supastarter keeps your website in apps/marketing and your app in apps/saas. You are only replacing the first one. Login, payments and customer data stay as they are.",
  },
  {
    title: "List the pages in apps/marketing",
    body: "Include your blog, changelog and legal pages, in every language you publish. Choose which to keep, move or remove, so old links still work.",
  },
  {
    title: "Build your new website",
    body: "Give Claude or Codex your current site. Your colors are in supastarter’s theme.css file, so it can match them. Approve the homepage first.",
  },
  {
    title: "Bring your blog posts",
    body: "They are the .mdx files in apps/marketing/content/posts. Copy them into Wisp, the online editor behind your new blog.",
  },
  {
    title: "Connect the two and go live",
    body: "Point the Log in and Sign up buttons to your app. Run the launch check, fix what it finds, then point your domain to the new site.",
  },
] as const;

const questions = [
  {
    question: "Is Launch Template a free supastarter alternative?",
    answer:
      "Yes, for your website. The code is free under the MIT license, for any number of people. You pay only for your domain, hosting and any paid tools you choose to add.",
  },
  {
    question: "Can I keep my supastarter app?",
    answer:
      "Yes. Your app and your website are already separate in supastarter. Replace the website, keep the app running, and link your new Log in button to it.",
  },
  {
    question: "Does it include login, payments or teams?",
    answer:
      "No. Launch Template covers your marketing website. Keep those parts in your app, built with any tools you like.",
  },
  {
    question: "Can my website be in more than one language?",
    answer:
      "Not out of the box. Launch Template comes in one language. If you publish in several today, plan how to add them before you switch.",
  },
  {
    question: "Will switching hurt my Google rankings?",
    answer:
      "Rankings can move after any website change. To protect them, keep your best pages and send every old link, in every language, to the right new page. Launch Template includes a step-by-step plan for this.",
  },
] as const;

const oldLinks = [
  ["/blog/first-post", "Keep", "/blog/first-post"],
  ["/changelog", "Merge", "/blog"],
  ["/legal/privacy-policy", "Move", "/privacy"],
  ["/old-launch-offer", "Remove", "Gone"],
] as const;

export default function CompareSupastarterPage() {
  return (
    <main id="main-content">
      <ComparisonJsonLd
        competitor={competitor}
        path={path}
        questions={questions}
      />
      <CompareBar current={competitor} />
      <ComparisonHero
        competitor={competitor}
        intro={`${siteConfig.name} is a free supastarter alternative for your Next.js website. Claude or Codex adds your brand and your pages, and SEO is ready from day one. Your whole team can use it.`}
      >
        <FoldersVisual />
      </ComparisonHero>
      <WhatYouGet />
      <ComparisonTable
        checkedOn={checkedOn}
        competitor={competitor}
        rows={rows}
      />
      <WhyTeamsChoose reasons={reasons} />
      <HowToSwitch competitor={competitor} steps={steps}>
        <OldLinksVisual rows={oldLinks} />
      </HowToSwitch>
      <Proof />
      <Questions questions={questions} sources={sources} />
      <GetStarted />
    </main>
  );
}
