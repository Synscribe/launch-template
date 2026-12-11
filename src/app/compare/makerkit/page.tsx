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
import {
  AddressesVisual,
  LaunchCheckVisual,
} from "./_components/makerkit-visuals";

/*
 * TEMPLATE_PLACEHOLDER_COMPARISON: a client site replaces or removes this page.
 *
 * Launch Template as an alternative to MakerKit. MakerKit serves the website
 * and the app from one project, and its docs explain how to connect a separate
 * marketing website, so the page is about giving each its own address. Every
 * fact about MakerKit is in `sources`, checked on the date in `checkedOn`.
 * Recheck them before changing that date. See docs/recipes/comparisons.md.
 */

const competitor = "MakerKit";
const path = "/compare/makerkit";

const title = `${competitor} Alternatives | Compare ${competitor} to ${siteConfig.name}`;
const description =
  "MakerKit alternative that is free and needs no database. Get a complete Next.js website with SEO ready, and let MakerKit carry on running your app.";

export const metadata: Metadata = {
  ...createPageMetadata({ title, description, path }),
  // The title already ends with the brand, so skip the root layout's suffix.
  title: { absolute: title },
};

const repo = siteConfig.primaryAction.href;

const checkedOn = "11 December 2026";

const docs = "https://makerkit.dev/docs/next-supabase-turbo";
const sources = [
  { label: "Pricing", href: "https://makerkit.dev/pricing" },
  { label: "Docs", href: docs },
  { label: "Design", href: `${docs}/customization/theme` },
  { label: "Blog", href: `${docs}/content/keystatic` },
  { label: "SEO", href: `${docs}/development/seo` },
  { label: "Launch", href: `${docs}/going-to-production/checklist` },
] as const;

const rows: readonly ComparisonRow[] = [
  {
    name: "Made for",
    us: { text: "Your company website" },
    them: { text: "A B2B SaaS app", from: [1] },
  },
  {
    name: "Price",
    us: { text: "Free" },
    them: { text: "From $226.85 on sale, paid once", from: [1] },
  },
  {
    name: "Database",
    us: { text: "None needed" },
    them: { text: "Supabase, or bring your own", from: [1] },
  },
  {
    name: "Design",
    us: { text: "A brand guide made for you" },
    them: { text: "Ready-made design with a theme file", from: [3] },
  },
  {
    name: "Blog",
    us: { has: true, text: "Write in an online editor" },
    them: {
      has: true,
      text: "Write in files, or set up an online editor",
      from: [4],
    },
  },
  {
    name: "SEO basics",
    us: { has: true },
    them: { has: true, from: [5] },
  },
  {
    name: "AI coding tools",
    us: { has: true, text: "Step-by-step instructions included" },
    them: { has: true, text: "Rules, skills and an MCP server", from: [1] },
  },
  {
    name: "Website check before launch",
    us: { has: true, text: "Runs automatic checks" },
    them: { has: true, text: "A checklist for your app", from: [6] },
  },
  {
    name: "Use case pages",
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
    name: "Several languages",
    us: { has: false },
    them: { has: true, from: [1] },
  },
  {
    name: "Login, billing and teams",
    us: { text: "Link to your own app" },
    them: { has: true, from: [1] },
  },
];

const reasons: readonly Reason[] = [
  {
    title: "Get found on Google and in AI answers",
    body: "Every page has its search details set up. AI assistants such as ChatGPT and Claude can also ask for a clean text version, so they can read what you do.",
    link: {
      label: "See how AI assistants read your pages",
      href: `${repo}/blob/main/docs/recipes/markdown-negotiation.md`,
    },
    visual: <SearchVisual />,
  },
  {
    title: "Marketing can move without waiting for engineers",
    body: "A new headline should not need an engineer who knows your app. Anyone on your team can ask Claude in plain English, and write blog posts in an online editor.",
    link: {
      label: "See how the blog works",
      href: `${repo}/blob/main/docs/recipes/blog.md`,
    },
    visual: <EditVisual />,
  },
  {
    title: "Know your site is ready before it goes live",
    body: "One command visits your pages and shows what to fix: a missing title, a page hidden from Google, a missing contact form.",
    link: {
      label: "See the launch checklist",
      href: `${repo}/blob/main/docs/launch/checklist.md`,
    },
    visual: <LaunchCheckVisual />,
  },
  {
    title: "Your site looks like your company",
    body: "Show Claude a few websites you like. It turns their colors, fonts and spacing into a brand guide, so every page you add still looks like you.",
    link: {
      label: "See how the design process works",
      href: `${repo}/blob/main/.agents/skills/product-mock/SKILL.md`,
    },
    visual: <BrandGuideVisual />,
  },
];

const steps = [
  {
    title: "Give your MakerKit app its own address",
    body: "Login, billing and teams stay in MakerKit. Move it to an address such as app.yourstartup.com, then update its site address, sign-in and billing settings to match.",
  },
  {
    title: "List your public pages",
    body: "MakerKit comes with a homepage, pricing, FAQ, blog, changelog, contact and legal pages. Choose which ones to keep, move or remove.",
  },
  {
    title: "Build your new website",
    body: "Give Claude or Codex your current site and your brand. Approve the homepage first, then let it build the rest.",
  },
  {
    title: "Bring your blog posts",
    body: "If you use MakerKit’s standard setup, they are in apps/web/content/posts. Copy them into Wisp, the online editor behind your new blog.",
  },
  {
    title: "Go live, then connect the two",
    body: "Run the launch check and point your domain to the new site. Send old app links such as /home to the app’s new address, and its old public pages to your website.",
  },
] as const;

const questions = [
  {
    question: "Is Launch Template a free MakerKit alternative?",
    answer:
      "Yes, for your website. The code is free under the MIT license. You pay only for your domain, hosting and any paid tools you choose to add.",
  },
  {
    question: "Can I keep my MakerKit app?",
    answer:
      "Yes. MakerKit can run beside a separate marketing website. Put the website on your main domain, the app on a subdomain, and link your Log in button to it.",
  },
  {
    question: "Do I need Supabase or another database?",
    answer:
      "No. Your website runs without one. Blog posts are kept in Wisp, and contact form messages go to your email.",
  },
  {
    question: "Does it include login, billing or teams?",
    answer:
      "No. Launch Template covers your marketing website. Keep those parts in your app, built with any tools you like.",
  },
  {
    question: "Will switching hurt my Google rankings?",
    answer:
      "Rankings can move after any website change. To protect them, keep your best pages and send every old link to the right new page, including links to your app. Launch Template includes a step-by-step plan for this.",
  },
] as const;

const oldLinks = [
  ["/blog/first-post", "Keep", "/blog/first-post"],
  ["/privacy-policy", "Move", "/privacy"],
  ["/faq", "Merge", "/"],
  ["/home", "Move", "app.yourstartup.com"],
] as const;

export default function CompareMakerKitPage() {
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
        intro={`${siteConfig.name} is a free MakerKit alternative for your Next.js website. Claude or Codex adds your brand and your pages. SEO is ready from day one, and there is no database to set up.`}
      >
        <AddressesVisual />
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
