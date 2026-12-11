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
import { LoginLine, SitePagesVisual } from "./_components/shipfast-visuals";

/*
 * TEMPLATE_PLACEHOLDER_COMPARISON: a client site replaces or removes this page.
 *
 * Launch Template as an alternative to ShipFast. "Why teams choose" covers
 * the jobs people need a marketing website to do, led by what ShipFast buyers
 * miss. Every fact about ShipFast here is in `sources`, checked on the date
 * in `checkedOn`. Recheck them before changing that date. See
 * docs/recipes/comparisons.md.
 */

const competitor = "ShipFast";
const path = "/compare/shipfast";

const title = `${competitor} Alternatives | Compare ${competitor} to ${siteConfig.name}`;
const description =
  "ShipFast alternative that is free and built with Next.js. Get a complete website with SEO ready, pages AI assistants can read, and your app left as it is.";

export const metadata: Metadata = {
  ...createPageMetadata({ title, description, path }),
  // The title already ends with the brand, so skip the root layout's suffix.
  title: { absolute: title },
};

const repo = siteConfig.primaryAction.href;

const checkedOn = "11 December 2026";

const sources = [
  { label: "Pricing", href: "https://shipfa.st/" },
  { label: "Docs", href: "https://shipfa.st/docs" },
  { label: "Components", href: "https://shipfa.st/docs/components" },
  { label: "Blog", href: "https://shipfa.st/docs/components/blog" },
  { label: "SEO", href: "https://shipfa.st/docs/features/seo" },
] as const;

const rows: readonly ComparisonRow[] = [
  {
    name: "Made for",
    us: { text: "Your company website" },
    them: { text: "A SaaS, AI tool or web app", from: [1] },
  },
  {
    name: "Price",
    us: { text: "Free" },
    them: { text: "$199 or $249, paid once", from: [1] },
  },
  {
    name: "See the code",
    us: { text: "Any time, on GitHub" },
    them: { text: "After you buy", from: [1] },
  },
  {
    name: "Design",
    us: { text: "A brand guide made for you" },
    them: { text: "Ready-made sections and themes", from: [3] },
  },
  {
    name: "Blog",
    us: { has: true, text: "Write in an online editor" },
    them: { has: true, text: "Write in a code file", from: [4] },
  },
  {
    name: "SEO basics",
    us: { has: true },
    them: { has: true, from: [5] },
  },
  {
    name: "AI coding tools",
    us: { has: true, text: "Step-by-step instructions included" },
    them: { has: true, text: "Works with Cursor and Copilot", from: [1] },
  },
  {
    name: "Use case pages",
    us: { has: true },
    them: { has: false, from: [2] },
  },
  {
    name: "Contact form",
    us: { has: true },
    them: { has: false, from: [2] },
  },
  {
    name: "Plan for moving an old site",
    us: { has: true },
    them: { has: false, from: [2] },
  },
  {
    name: "Text version of pages for AI",
    us: { has: true },
    them: { has: false, from: [2] },
  },
  {
    name: "Website check before launch",
    us: { has: true },
    them: { has: false, from: [2] },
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
    body: "SEO is set up from day one. Every page also has a clean text version that AI assistants such as ChatGPT and Claude can read.",
    link: {
      label: "See how AI assistants read your pages",
      href: `${repo}/blob/main/docs/recipes/markdown-negotiation.md`,
    },
    visual: <SearchVisual />,
  },
  {
    title: "Your site looks like your company",
    body: "Show Claude a few websites you like. It measures their colors, fonts and spacing, then writes a brand guide that every page follows.",
    link: {
      label: "See how the design process works",
      href: `${repo}/blob/main/.agents/skills/product-mock/SKILL.md`,
    },
    visual: <BrandGuideVisual />,
  },
  {
    title: "You get a whole website",
    body: "Add a page for each way customers use your product, publish articles and take enquiries.",
    link: {
      label: "See everything included",
      href: `${repo}/blob/main/docs/features.md`,
    },
    visual: <SitePagesVisual />,
  },
  {
    title: "Your engineers can stay on your product",
    body: "Anyone on your team can ask Claude for a new headline or page in plain English, and write blog posts in an online editor. Your app stays separate, so a marketing change never touches it.",
    link: {
      label: "See how the blog works",
      href: `${repo}/blob/main/docs/recipes/blog.md`,
    },
    visual: <EditVisual />,
  },
];

const steps = [
  {
    title: "Keep your ShipFast app",
    body: "Your login, payments and customer data can stay where they are. Move the app to an address such as app.yourstartup.com, then update its site address, Google sign-in and Stripe settings to match.",
  },
  {
    title: "List your public pages",
    body: "Choose which pages to keep, move or remove. Visitors who use an old link will land on the right new page.",
  },
  {
    title: "Build your new website",
    body: "Give Claude or Codex your current site and your brand. Approve the homepage first, then let it build the rest.",
  },
  {
    title: "Bring your blog posts",
    body: "ShipFast keeps posts in a file called content.js. Copy them into Wisp, the online editor behind your new blog.",
  },
  {
    title: "Check it and go live",
    body: "Run the launch check, fix what it finds, and point your domain to the new site.",
  },
] as const;

const questions = [
  {
    question: "Is Launch Template a free ShipFast alternative?",
    answer:
      "Yes, for your website. The code is free under the MIT license. You pay only for your domain, hosting and any paid tools you choose to add.",
  },
  {
    question: "Can I keep my ShipFast app?",
    answer:
      "Yes. Put your new website on your main domain and your app on a subdomain such as app.yourstartup.com. Then link your website’s Log in button to the app.",
  },
  {
    question: "Does it include login, payments or a database?",
    answer:
      "No. Launch Template covers your marketing website. Keep those parts in your app, built with any tools you like.",
  },
  {
    question: "Will switching hurt my Google rankings?",
    answer:
      "Rankings can move after any website change. To protect them, keep your best pages and send every old link to the right new page. Launch Template includes a step-by-step plan for this.",
  },
  {
    question: "Do I need to know how to code?",
    answer:
      "You can ask for most changes in plain English through Claude or Codex. You or your AI tool will still need to run a few commands and set up hosting.",
  },
] as const;

const oldLinks = [
  ["/services", "Keep", "/services"],
  ["/blog/2021/our-news", "Move", "/blog/our-news"],
  ["/old-pricing", "Merge", "/pricing"],
  ["/summer-sale", "Remove", "Gone"],
] as const;

export default function CompareShipFastPage() {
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
        intro={`${siteConfig.name} is a free ShipFast alternative that gives you a complete Next.js website. Claude or Codex adds your brand and your pages. SEO is ready from day one, and AI assistants can read every page.`}
      >
        <LoginLine />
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
