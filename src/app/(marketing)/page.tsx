import {
  ArrowRightIcon,
  CheckIcon,
  ExternalLinkIcon,
  MinusIcon,
  PlusIcon,
} from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { siteConfig } from "@/config/site";
import { buildFaqJsonLd, createPageMetadata, serializeJsonLd } from "@/lib/seo";

import styles from "./home.module.css";

const metadataDescription =
  "AI website template for founders using Claude or Codex. Own the Next.js code, migrate existing pages, and launch with built-in SEO and agent checks.";

export const metadata: Metadata = createPageMetadata({
  title: "AI Website Template for Next.js",
  description: metadataDescription,
  path: "/",
});

const launchedSites = [
  {
    name: "RemoteOperative",
    logoPath: "/media/customers/remote-operative-logo.svg",
    href: "https://www.remoteoperative.com/",
  },
  {
    name: "AI Hardware Engineer",
    logoPath: "/media/customers/ai-hardware-engineer-logo.svg",
    href: "https://www.aihardwareengineer.com/",
  },
] as const;

const fears = [
  {
    number: "01",
    title: "Will the agent understand it next month?",
    body: "A quick AI build can become hard to change when routes, components, content, and decisions have no clear home.",
  },
  {
    number: "02",
    title: "Will search engines and AI systems read it?",
    body: "A polished page can still hide its meaning behind generic metadata, client-only rendering, or missing structured content.",
  },
  {
    number: "03",
    title: "Will a rebuild lose what already works?",
    body: "Existing URLs, content, search traffic, analytics, forms, and design details are easy to miss when migration starts with code.",
  },
  {
    number: "04",
    title: "Will it look like every other AI website?",
    body: "Generic prompts produce generic sections. The brand still needs a deliberate visual system and page-by-page composition.",
  },
] as const;

const commonStartingPoints = [
  {
    label: "Blank AI prompt",
    strength: "Fast first draft",
    gap: "You still need to define the architecture, migration method, SEO rules, and launch checks.",
  },
  {
    label: "WordPress or a site builder",
    strength: "Mature editing tools",
    gap: "Changes stay tied to platform controls, plugins, hosting rules, and specialist knowledge.",
  },
  {
    label: "Agency rebuild",
    strength: "Experienced delivery",
    gap: "Future updates can still depend on the agency's process, availability, and handoff quality.",
  },
  {
    label: "Generic Next.js theme",
    strength: "Reusable UI",
    gap: "A theme rarely includes the migration inventory, agent instructions, and production audit.",
  },
] as const;

const solutionParts = [
  {
    number: "01",
    title: "A codebase your agent can navigate",
    body: "Explicit App Router pages keep route copy, metadata, links, and composition together. Project instructions tell the agent how the site is meant to change.",
    detail: "Next.js, TypeScript, server-rendered content",
  },
  {
    number: "02",
    title: "A migration method that protects context",
    body: "Inventory the current site, map every URL, migrate owned assets, compare the homepage visually, and approve it before expanding to later routes.",
    detail: "URL map, clone journal, visual comparison",
  },
  {
    number: "03",
    title: "A launch system that stays in the repo",
    body: "Each requirement points to the files and evidence needed to verify it. The live audit catches unresolved identity, routes, indexing, metadata, forms, and launch risks.",
    detail: "Checklist, automated checks, live audit",
  },
] as const;

const workflow = [
  {
    number: "01",
    title: "Choose your starting point",
    body: "Clone the repository, then tell the agent whether you are launching from scratch, referencing another design, or migrating an existing website.",
  },
  {
    number: "02",
    title: "Finish the homepage first",
    body: "Agree on the audience, problem, offer, proof, copy, and visual direction before the agent builds the rest of the site.",
  },
  {
    number: "03",
    title: "Add or migrate the remaining pages",
    body: "Build use cases, features, comparisons, and blog content with the same route, metadata, content, and design rules.",
  },
  {
    number: "04",
    title: "Run the launch audit",
    body: "Resolve the remaining production checks, test the real conversion path, confirm redirects, and deploy with a rollback plan.",
  },
] as const;

const outcomes = [
  {
    value: "1 day",
    title: "A focused first version",
    body: "A small site with approved copy and brand inputs can follow one prepared path instead of inventing the process while building.",
  },
  {
    value: "0",
    title: "Required CMS subscriptions",
    body: "Keep pages in the codebase and add a CMS only when the project actually needs one.",
  },
  {
    value: "1 repo",
    title: "For the site and its launch rules",
    body: "The code, agent instructions, migration files, SEO requirements, and verification steps travel together.",
  },
  {
    value: "1 audit",
    title: "For the final launch review",
    body: "Run one command to combine automated checks with a live crawl, then review the remaining manual decisions.",
  },
] as const;

const comparisonRows = [
  {
    label: "You own the source code",
    template: "Included",
    ai: "Usually",
    builder: "Platform-dependent",
    agency: "Depends on handoff",
  },
  {
    label: "Instructions for future AI agents",
    template: "Included",
    ai: "You create them",
    builder: "Limited",
    agency: "Rarely included",
  },
  {
    label: "Existing-site migration workflow",
    template: "URL map and visual review",
    ai: "You design it",
    builder: "Import-dependent",
    agency: "Depends on scope",
  },
  {
    label: "SEO and AI-readable output",
    template: "Built into routes and checks",
    ai: "You define it",
    builder: "Platform or plugin controls",
    agency: "Depends on scope",
  },
  {
    label: "Pre-launch verification",
    template: "Checklist and live audit",
    ai: "You assemble it",
    builder: "Platform checks",
    agency: "Depends on scope",
  },
  {
    label: "Routine changes after launch",
    template: "Agent-led in your codebase",
    ai: "Often the original builder",
    builder: "Use the platform editor",
    agency: "Often return to the agency",
  },
] as const;

const templateIncludes = [
  "Next.js source code under the MIT license",
  "New-site and migration workflows",
  "Homepage, use-case, blog, and contact patterns",
  "SEO, agent-readability, and launch requirements",
  "Automated checks and a live launch audit",
] as const;

const questions = [
  {
    question: "Is Launch Template really free?",
    answer:
      "Yes. The source code is available under the MIT license. Hosting, domains, paid services, and any optional course or professional support are separate.",
  },
  {
    question: "Can Claude or Codex maintain the website after launch?",
    answer:
      "The repository is structured for coding agents, with explicit routes, project instructions, feature recipes, migration files, and launch checks. You still review important copy, design, legal, and production decisions.",
  },
  {
    question: "Can I migrate a large WordPress website?",
    answer:
      "Yes. Start with the URL inventory and content model, then migrate page families in stages. A large site takes longer than a small launch because every important URL, asset, integration, and redirect still needs review.",
  },
  {
    question: "Does the template guarantee search rankings or AI citations?",
    answer:
      "No. It gives the site a strong technical and on-page foundation, including server-rendered content, metadata, structured data, Markdown responses, and launch checks. Rankings and citations also depend on useful content, authority, competition, and search-system decisions.",
  },
  {
    question: "Will my website look like the template?",
    answer:
      "It does not have to. Replace the design tokens, brand assets, copy, and route-level composition. For a migration, the clone workflow compares the implementation with the approved source before later routes are built.",
  },
  {
    question: "Do I have to host it on Vercel?",
    answer:
      "No. Deploy it to Vercel or another host that supports the Next.js features you use. The template is free, but hosting plans and commercial-use terms are set by the provider.",
  },
] as const;

export default function HomePage() {
  const faqJsonLd = buildFaqJsonLd(questions);

  return (
    <main id="main-content">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(faqJsonLd) }}
      />

      <section className={`${styles.hero} border-b border-ink/10`}>
        <div className="mx-auto grid w-full max-w-7xl items-center gap-12 px-5 py-16 sm:px-8 sm:py-20 lg:min-h-[calc(92svh-4rem)] lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 lg:py-24">
          <div>
            <p
              className={`${styles.kicker} text-xs font-bold tracking-[0.2em] text-signal uppercase`}
            >
              Free Next.js template for AI-built websites
            </p>
            <h1
              className={`${styles.displayTitle} mt-6 max-w-4xl font-display text-[clamp(3.5rem,6vw,6.1rem)] leading-[0.9] tracking-[-0.055em]`}
            >
              Launch a website your AI agent can keep improving.
            </h1>
            <p className="mt-8 max-w-2xl text-lg leading-8 text-ink-muted sm:text-xl sm:leading-9">
              Launch Template is a free Next.js starting point for founders
              using Claude Code, Codex, or another coding agent. Start from a
              proven structure, migrate an existing site, keep the code, and
              launch with SEO, AI-readable content, and production checks
              already built into the workflow.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-3">
              <Link
                href={siteConfig.primaryAction.href}
                target="_blank"
                rel="noreferrer"
                className={buttonVariants({
                  size: "lg",
                  className:
                    "h-auto rounded-full bg-ink px-6 py-3.5 text-sm font-semibold text-paper hover:-translate-y-0.5 hover:bg-ink/85",
                })}
              >
                {siteConfig.primaryAction.label}
                <ExternalLinkIcon data-icon="inline-end" aria-hidden="true" />
              </Link>
              <Link
                href="#how-it-works"
                className={buttonVariants({
                  variant: "outline",
                  size: "lg",
                  className:
                    "h-auto rounded-full border-ink/15 bg-paper/70 px-6 py-3.5 text-sm font-semibold hover:border-ink/30 hover:bg-paper",
                })}
              >
                See how it works
                <ArrowRightIcon data-icon="inline-end" aria-hidden="true" />
              </Link>
            </div>
            <div className="mt-7 flex flex-wrap gap-x-6 gap-y-2 text-sm text-ink-muted">
              <span className="inline-flex items-center gap-2">
                <CheckIcon className="size-4 text-signal" aria-hidden="true" />
                MIT licensed
              </span>
              <span className="inline-flex items-center gap-2">
                <CheckIcon className="size-4 text-signal" aria-hidden="true" />
                Own the code
              </span>
              <span className="inline-flex items-center gap-2">
                <CheckIcon className="size-4 text-signal" aria-hidden="true" />
                No required CMS
              </span>
            </div>
          </div>

          <div className={`${styles.agentBoard} rounded-[2rem] p-5 sm:p-7`}>
            <div className="flex items-center justify-between border-b border-white/10 pb-5 text-paper">
              <div>
                <p className="text-xs font-bold tracking-[0.18em] text-mint uppercase">
                  Agent launch brief
                </p>
                <p className="mt-1 text-lg font-semibold">Start with context</p>
              </div>
              <Badge className="h-auto border-0 bg-mint/10 px-3 py-1.5 text-xs font-medium text-mint hover:bg-mint/10">
                AGENTS.md
              </Badge>
            </div>

            <div className="mt-5 rounded-2xl border border-white/10 bg-black/15 p-5 font-mono text-sm leading-6 text-white/70">
              <p className="text-white/35">$ agent start</p>
              <p className="mt-3 text-paper">
                “Rebuild my website from the current URL. Keep the brand, useful
                content, important routes, and search history.”
              </p>
            </div>

            <div className="mt-4 grid gap-2">
              {[
                ["01", "Understand", "Audience, job, proof, action"],
                ["02", "Build", "Homepage first, then approval"],
                ["03", "Expand", "Routes, content, redirects"],
                ["04", "Audit", "Production checks and launch"],
              ].map(([number, label, detail]) => (
                <div
                  className="grid grid-cols-[2rem_5rem_1fr] items-center gap-3 rounded-xl bg-white/6 px-3 py-3 text-sm"
                  key={number}
                >
                  <span className="font-mono text-xs text-mint">{number}</span>
                  <span className="font-semibold text-paper">{label}</span>
                  <span className="text-white/45">{detail}</span>
                </div>
              ))}
            </div>

            <div className="mt-5 flex items-center justify-between rounded-xl bg-mint px-4 py-3 text-sm text-ink">
              <span className="font-semibold">You approve the decisions.</span>
              <span className="font-mono text-xs">You own the result.</span>
            </div>
          </div>
        </div>
      </section>

      <section
        aria-label="Websites using Launch Template"
        className="border-b border-ink/10 bg-paper"
      >
        <div className="mx-auto flex w-full max-w-7xl flex-col gap-6 px-5 py-8 sm:px-8 lg:flex-row lg:items-center lg:justify-between">
          <p className="text-sm font-semibold text-ink-muted">Used to launch</p>
          <ul className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-4">
            {launchedSites.map((site) => (
              <li key={site.href}>
                <Link
                  className={`${styles.siteWordmark} group flex min-h-12 items-center gap-3 rounded-full border border-ink/10 bg-canvas/60 px-4 py-2 transition-colors hover:border-ink/25 hover:bg-canvas`}
                  href={site.href}
                  target="_blank"
                  rel="noreferrer"
                >
                  <Image
                    alt=""
                    className="size-7 rounded-lg"
                    height={28}
                    src={site.logoPath}
                    width={28}
                  />
                  <span className="font-display text-lg tracking-[-0.02em]">
                    {site.name}
                  </span>
                  <ExternalLinkIcon
                    className="size-3.5 text-ink-faint transition-colors group-hover:text-ink"
                    aria-hidden="true"
                  />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="problem" className="scroll-mt-24 bg-paper py-20 sm:py-28">
        <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
          <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-end lg:gap-20">
            <div>
              <p className="text-xs font-bold tracking-[0.2em] text-signal uppercase">
                The real problem
              </p>
              <h2 className="mt-5 max-w-3xl font-display text-5xl leading-[0.98] tracking-[-0.045em] sm:text-6xl">
                Building the first page is easy. Trusting the whole site is not.
              </h2>
            </div>
            <p className="max-w-2xl text-lg leading-8 text-ink-muted">
              You want to launch quickly without testing another template,
              learning another platform, or hiring someone for every change. You
              also need confidence that an AI-built website will remain clear to
              search engines, AI systems, future agents, and the people who
              visit it.
            </p>
          </div>

          <div className="mt-14 grid gap-4 md:grid-cols-2">
            {fears.map((fear) => (
              <article
                className={`${styles.fearCard} rounded-[1.5rem] border border-ink/10 p-7 sm:p-8`}
                key={fear.number}
              >
                <div className="flex items-start justify-between gap-6">
                  <h3 className="max-w-md text-xl font-semibold tracking-tight sm:text-2xl">
                    {fear.title}
                  </h3>
                  <span className="font-display text-3xl text-signal">
                    {fear.number}
                  </span>
                </div>
                <p className="mt-8 max-w-lg text-base leading-7 text-ink-muted">
                  {fear.body}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section
        className={`${styles.alternativesSection} py-20 text-paper sm:py-28`}
      >
        <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
          <div className="max-w-4xl">
            <p className="text-xs font-bold tracking-[0.2em] text-mint uppercase">
              Why common starting points fall short
            </p>
            <h2 className="mt-5 text-balance font-display text-5xl leading-[0.98] tracking-[-0.045em] sm:text-6xl">
              The usual starting points leave the launch method for you to
              create.
            </h2>
          </div>

          <div className="mt-14 grid overflow-hidden rounded-[1.75rem] border border-white/12 md:grid-cols-2">
            {commonStartingPoints.map((item) => (
              <article
                className={`${styles.alternativeCard} border-white/12 p-7 sm:p-8`}
                key={item.label}
              >
                <p className="text-xs font-bold tracking-[0.16em] text-mint uppercase">
                  {item.strength}
                </p>
                <h3 className="mt-5 text-2xl font-semibold tracking-tight">
                  {item.label}
                </h3>
                <p className="mt-4 max-w-lg text-base leading-7 text-white/60">
                  {item.gap}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="solution" className="scroll-mt-24 py-20 sm:py-28">
        <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
          <div
            className={`${styles.positioningPanel} grid gap-10 rounded-[2rem] border border-ink/10 p-8 sm:p-12 lg:grid-cols-[0.72fr_1.28fr] lg:gap-20`}
          >
            <div>
              <p className="text-xs font-bold tracking-[0.2em] text-signal uppercase">
                The solution
              </p>
              <h2 className="mt-5 font-display text-4xl leading-[1] tracking-[-0.04em] sm:text-5xl">
                Give the agent a launch method it can follow.
              </h2>
            </div>
            <div>
              <p className="text-balance font-display text-3xl leading-[1.12] tracking-[-0.03em] sm:text-4xl">
                {siteConfig.description}
              </p>
              <p className="mt-7 max-w-2xl text-base leading-7 text-ink-muted">
                It is a starting point for new launches and existing-site
                migrations. Replace the brand and composition, keep the
                workflows you need, remove the ones you do not, and deploy to
                the Next.js host that fits your project.
              </p>
            </div>
          </div>

          <div className="mt-5 grid gap-5 lg:grid-cols-3">
            {solutionParts.map((part) => (
              <article
                className={`${styles.solutionCard} flex h-full flex-col rounded-[1.5rem] border border-ink/10 bg-paper p-7 sm:p-8`}
                key={part.number}
              >
                <p className="font-display text-3xl text-signal">
                  {part.number}
                </p>
                <h3 className="mt-10 text-2xl font-semibold tracking-tight">
                  {part.title}
                </h3>
                <p className="mt-4 text-base leading-7 text-ink-muted">
                  {part.body}
                </p>
                <p className="mt-auto border-t border-ink/10 pt-6 text-xs font-bold tracking-[0.12em] text-ink-faint uppercase">
                  {part.detail}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section
        id="how-it-works"
        className="scroll-mt-24 border-y border-ink/10 bg-paper py-20 sm:py-28"
      >
        <div className="mx-auto grid w-full max-w-7xl gap-14 px-5 sm:px-8 lg:grid-cols-[0.78fr_1.22fr] lg:gap-20">
          <div>
            <p className="text-xs font-bold tracking-[0.2em] text-signal uppercase">
              How it works
            </p>
            <h2 className="mt-5 font-display text-5xl leading-[0.98] tracking-[-0.045em] sm:text-6xl">
              From repository to launch in four steps.
            </h2>
            <p className="mt-6 max-w-xl text-lg leading-8 text-ink-muted">
              The agent starts with the customer and the source material, not a
              component list. Each later page inherits decisions already made on
              the homepage.
            </p>
            <div className="mt-8 rounded-2xl border border-signal/15 bg-signal/5 p-5 text-sm leading-6 text-ink-muted">
              <strong className="text-ink">A focused one-day path:</strong> a
              small site can move quickly when its brand, copy, proof, and
              conversion path are ready. Large migrations take longer because
              their URLs, content, assets, and integrations still need review.
            </div>
          </div>

          <ol className="border-t border-ink/10">
            {workflow.map((step) => (
              <li
                className="grid gap-4 border-b border-ink/10 py-7 sm:grid-cols-[4rem_12rem_1fr] sm:gap-6"
                key={step.number}
              >
                <p className="font-display text-4xl text-signal">
                  {step.number}
                </p>
                <h3 className="pt-1 text-lg font-semibold">{step.title}</h3>
                <p className="text-base leading-7 text-ink-muted">
                  {step.body}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="outcomes" className="scroll-mt-24 py-20 sm:py-28">
        <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
          <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-end lg:gap-20">
            <div>
              <p className="text-xs font-bold tracking-[0.2em] text-signal uppercase">
                What changes
              </p>
              <h2 className="mt-5 font-display text-5xl leading-[0.98] tracking-[-0.045em] sm:text-6xl">
                Launch faster with the process already mapped.
              </h2>
            </div>
            <p className="max-w-2xl text-lg leading-8 text-ink-muted">
              The template removes repeated setup work while keeping the choices
              that make a website specific: the audience, message, proof,
              design, content, and conversion path.
            </p>
          </div>

          <div className="mt-14 grid gap-px overflow-hidden rounded-[1.75rem] border border-ink/10 bg-ink/10 sm:grid-cols-2 lg:grid-cols-4">
            {outcomes.map((outcome) => (
              <article className="bg-paper p-7 sm:p-8" key={outcome.title}>
                <p className="font-display text-5xl tracking-[-0.04em] text-signal">
                  {outcome.value}
                </p>
                <h3 className="mt-8 text-lg font-semibold tracking-tight">
                  {outcome.title}
                </h3>
                <p className="mt-3 text-sm leading-6 text-ink-muted">
                  {outcome.body}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section
        id="compare"
        className="scroll-mt-24 border-y border-ink/10 bg-paper py-20 sm:py-28"
      >
        <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
          <div className="max-w-4xl">
            <p className="text-xs font-bold tracking-[0.2em] text-signal uppercase">
              Compare your starting points
            </p>
            <h2 className="mt-5 font-display text-5xl leading-[0.98] tracking-[-0.045em] sm:text-6xl">
              A better starting point for an AI-maintained website.
            </h2>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-ink-muted">
              Every approach can work. The difference is how much launch and
              maintenance context you have to create before the next agent can
              make a safe change.
            </p>
          </div>

          <div
            className={`${styles.comparisonWrap} mt-12 overflow-x-auto rounded-[1.5rem] border border-ink/10`}
            aria-label="Comparison of website starting points"
            role="region"
            tabIndex={0}
          >
            <table className="w-full min-w-[58rem] border-collapse text-left text-sm">
              <thead>
                <tr className="bg-canvas/70">
                  <th className="w-[22%] p-5 font-semibold">What you need</th>
                  <th className="w-[22%] border-l border-ink/10 bg-mint/35 p-5 font-semibold">
                    Launch Template
                  </th>
                  <th className="w-[18%] border-l border-ink/10 p-5 font-semibold">
                    Blank AI build
                  </th>
                  <th className="w-[19%] border-l border-ink/10 p-5 font-semibold">
                    Site builder or CMS
                  </th>
                  <th className="w-[19%] border-l border-ink/10 p-5 font-semibold">
                    Agency build
                  </th>
                </tr>
              </thead>
              <tbody>
                {comparisonRows.map((row) => (
                  <tr className="border-t border-ink/10" key={row.label}>
                    <th className="bg-canvas/35 p-5 font-medium">
                      {row.label}
                    </th>
                    <td className="border-l border-ink/10 bg-mint/20 p-5 font-semibold text-ink">
                      <span className="inline-flex items-start gap-2">
                        <CheckIcon
                          className="mt-0.5 size-4 shrink-0 text-signal"
                          aria-hidden="true"
                        />
                        {row.template}
                      </span>
                    </td>
                    <td className="border-l border-ink/10 p-5 text-ink-muted">
                      {row.ai}
                    </td>
                    <td className="border-l border-ink/10 p-5 text-ink-muted">
                      {row.builder}
                    </td>
                    <td className="border-l border-ink/10 p-5 text-ink-muted">
                      {row.agency}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Add attributed customer results here only after the metric, source, window, and permission are approved. */}
        </div>
      </section>

      <section id="pricing" className="scroll-mt-24 py-20 sm:py-28">
        <div className="mx-auto grid w-full max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-start lg:gap-20">
          <div>
            <p className="text-xs font-bold tracking-[0.2em] text-signal uppercase">
              Pricing
            </p>
            <h2 className="mt-5 font-display text-5xl leading-[0.98] tracking-[-0.045em] sm:text-6xl">
              The template is free. The code is yours.
            </h2>
            <p className="mt-6 max-w-xl text-lg leading-8 text-ink-muted">
              Deploy to Vercel or another compatible Next.js host. Domains,
              hosting, paid services, and commercial-use terms come from the
              providers you choose.
            </p>
            <div className="mt-8 rounded-2xl border border-ink/10 bg-paper p-5">
              <p className="text-sm font-semibold">Optional SEO course</p>
              <p className="mt-2 text-sm leading-6 text-ink-muted">
                A separate paid course will cover the search and launch workflow
                step by step. Enrollment details will be added when they are
                ready.
              </p>
              <Badge className="mt-4 h-auto border-0 bg-ink/7 px-3 py-1.5 text-xs font-semibold text-ink hover:bg-ink/7">
                Coming soon
              </Badge>
            </div>
          </div>

          <div
            className={`${styles.pricingCard} rounded-[2rem] border border-ink/10 bg-paper p-7 sm:p-10`}
          >
            <div className="flex flex-wrap items-start justify-between gap-6 border-b border-ink/10 pb-8">
              <div>
                <p className="text-sm font-semibold text-ink-muted">
                  Launch Template
                </p>
                <p className="mt-3 font-display text-6xl tracking-[-0.05em]">
                  $0
                </p>
              </div>
              <Badge className="h-auto border-0 bg-mint px-3 py-1.5 text-xs font-semibold text-ink hover:bg-mint">
                MIT licensed
              </Badge>
            </div>
            <ul className="mt-8 space-y-4">
              {templateIncludes.map((item) => (
                <li className="flex gap-3 text-sm leading-6" key={item}>
                  <CheckIcon
                    className="mt-1 size-4 shrink-0 text-signal"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <Link
              href={siteConfig.primaryAction.href}
              target="_blank"
              rel="noreferrer"
              className={buttonVariants({
                size: "lg",
                className:
                  "mt-9 h-auto w-full rounded-full bg-ink px-6 py-3.5 text-sm font-semibold text-paper hover:-translate-y-0.5 hover:bg-ink/85",
              })}
            >
              {siteConfig.primaryAction.label}
              <ExternalLinkIcon data-icon="inline-end" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <section className="border-y border-ink/10 bg-paper py-20 sm:py-28">
        <div className="mx-auto grid w-full max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[0.72fr_1.28fr] lg:gap-20">
          <div>
            <p className="text-xs font-bold tracking-[0.2em] text-signal uppercase">
              Questions before you start
            </p>
            <h2 className="mt-5 font-display text-5xl leading-[0.98] tracking-[-0.045em] sm:text-6xl">
              Know what the template does and what still needs your judgment.
            </h2>
          </div>

          <div className="border-t border-ink/10">
            {questions.map((item) => (
              <details
                className="group border-b border-ink/10"
                key={item.question}
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 text-lg font-semibold marker:hidden">
                  {item.question}
                  <span className="grid size-8 shrink-0 place-items-center rounded-full border border-ink/10">
                    <PlusIcon
                      className="size-4 group-open:hidden"
                      aria-hidden="true"
                    />
                    <MinusIcon
                      className="hidden size-4 group-open:block"
                      aria-hidden="true"
                    />
                  </span>
                </summary>
                <p className="max-w-2xl pr-8 pb-7 text-base leading-8 text-ink-muted">
                  {item.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className={`${styles.closingSection} py-20 text-paper sm:py-28`}>
        <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
          <div className="max-w-5xl">
            <p className="text-xs font-bold tracking-[0.2em] text-mint uppercase">
              Start with the method
            </p>
            <h2 className="mt-5 max-w-4xl text-balance font-display text-5xl leading-[0.96] tracking-[-0.045em] sm:text-7xl">
              Give your AI agent a website it can understand tomorrow.
            </h2>
            <p className="mt-7 max-w-2xl text-lg leading-8 text-white/65">
              Use the template for a new launch or an existing-site migration.
              Keep the code, approve the important decisions, and run the audit
              before the site goes live.
            </p>
            <Link
              href={siteConfig.primaryAction.href}
              target="_blank"
              rel="noreferrer"
              className={buttonVariants({
                size: "lg",
                className:
                  "mt-9 h-auto rounded-full bg-signal px-6 py-3.5 text-sm font-semibold text-white shadow-[0_8px_28px_rgba(224,78,34,0.22)] hover:-translate-y-0.5 hover:bg-signal-strong",
              })}
            >
              {siteConfig.primaryAction.label}
              <ExternalLinkIcon data-icon="inline-end" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
