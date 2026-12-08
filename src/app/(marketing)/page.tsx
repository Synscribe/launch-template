import { PlusIcon } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";

import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { siteConfig } from "@/config/site";
import { buildFaqJsonLd, createPageMetadata, serializeJsonLd } from "@/lib/seo";

import styles from "./home.module.css";

export const metadata: Metadata = createPageMetadata({
  title: "Agentic Website Template for Next.js",
  description: siteConfig.description,
  path: "/",
});

const reviewSignals = [
  ["Identity", "Brand and production details"],
  ["Routes", "Every old and new URL"],
  ["Search", "Metadata and crawl access"],
  ["Forms", "Delivery and spam protection"],
  ["Launch", "Ownership and rollback"],
];

const trustStack = ["Next.js", "TypeScript", "shadcn/ui", "PostHog"];

const launchGaps = [
  {
    number: "01",
    title: "Important URLs lose their destination",
    body: "A rebuild can look complete while old landing pages, campaign links, and bookmarked routes lead to errors.",
  },
  {
    number: "02",
    title: "Search context becomes generic",
    body: "Vague metadata and opening copy make it harder for people and crawlers to understand why each page exists.",
  },
  {
    number: "03",
    title: "Conversion paths stop quietly",
    body: "A form can render correctly while delivery, attribution, analytics, or spam protection remains disconnected.",
  },
];

const consequences = [
  {
    label: "Traffic",
    title: "Existing traffic reaches missing pages.",
    body: "Unmapped URLs and incomplete redirects discard traffic the old website already earned.",
  },
  {
    label: "Trust",
    title: "Visitors see unfinished production details.",
    body: "Leftover template identity, placeholder assets, and exposed previews make a finished design feel unreliable.",
  },
  {
    label: "Leads",
    title: "Teams discover gaps after launch.",
    body: "Broken delivery and missing measurement are often invisible until a real visitor tries to convert.",
  },
];

const productMap = [
  {
    label: "Requirement",
    body: "A plain-language definition of what ready means.",
  },
  {
    label: "Files",
    body: "The exact routes, components, or configuration to review.",
  },
  {
    label: "Evidence",
    body: "The command, crawl, or manual check that verifies the work.",
  },
];

const benefits = [
  {
    number: "01",
    title: "Change the right page quickly",
    body: "Each route keeps its copy, metadata, links, and composition together, so the next edit has an obvious home.",
  },
  {
    number: "02",
    title: "Protect the traffic you already have",
    body: "Migration work begins with the URL inventory and redirect map before routes or navigation change.",
  },
  {
    number: "03",
    title: "Keep launch decisions visible",
    body: "The checklist records what matters, where to fix it, how to verify it, and what can safely wait.",
  },
  {
    number: "04",
    title: "Remove what the project does not need",
    body: "Blog, use cases, analytics, and contact features are ordinary code with documented deletion paths.",
  },
];

const trustPoints = [
  {
    title: "Explicit pages",
    body: "Public routes are normal App Router pages, not records hidden inside a catch-all renderer.",
  },
  {
    title: "Visible unknowns",
    body: "Missing client values stay marked for review instead of being replaced with believable fictional details.",
  },
  {
    title: "Deletable features",
    body: "Optional features leave the project by removing their code, links, dependencies, and checks.",
  },
];

const workflow = [
  {
    number: "01",
    title: "Map what exists",
    body: "List the current URLs, content, forms, analytics, integrations, and design patterns before changing routes.",
  },
  {
    number: "02",
    title: "Build one route",
    body: "Finish its message, layout, metadata, links, visual assets, and responsive behavior together.",
  },
  {
    number: "03",
    title: "Audit the preview",
    body: "Crawl the site, test the conversion path, compare the URL map, and resolve launch blockers.",
  },
  {
    number: "04",
    title: "Launch with a fallback",
    body: "Ship with redirects, ownership, rollback steps, and post-launch monitoring already assigned.",
  },
];

const questions = [
  {
    question: "Is this only for brand-new websites?",
    answer:
      "No. Use it for a new launch, a rebuild, or a migration. Migration projects start with the existing URL inventory and redirect map before routes change.",
  },
  {
    question: "Do I need to keep every included feature?",
    answer:
      "No. Blog, use cases, PostHog, and the contact flow are ordinary code. Delete what the project does not need.",
  },
  {
    question: "Can I bring my own design system?",
    answer:
      "Yes. Replace the semantic tokens first, then change the shared shell and route-level composition. The routing and launch checks can stay underneath.",
  },
  {
    question: "What does the launch review check?",
    answer:
      "It checks identity, routes, indexing, metadata, the sitemap, redirects, forms, analytics, and the launch risks recorded in the checklist.",
  },
];

export default function HomePage() {
  const faqJsonLd = buildFaqJsonLd(questions);

  return (
    <main id="main-content">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(faqJsonLd) }}
      />

      <section className={`${styles.hero} border-b border-ink/10`}>
        <div className="mx-auto grid w-full max-w-7xl items-start gap-12 px-5 py-14 sm:px-8 sm:py-16 lg:min-h-[calc(88svh-4rem)] lg:grid-cols-[1.08fr_0.92fr] lg:items-center lg:gap-16 lg:py-20">
          <div>
            <p
              className={`${styles.kicker} flex items-center gap-3 text-xs font-bold tracking-[0.2em] text-ink-muted uppercase`}
            >
              Next.js foundation for AI-built websites
            </p>
            <h1
              className={`${styles.displayTitle} mt-7 max-w-4xl font-display text-[clamp(3.5rem,7.2vw,6.8rem)] leading-[0.9] tracking-[-0.06em]`}
            >
              Launch an agentic website that is ready for production.
            </h1>
            <p className="mt-8 max-w-2xl text-lg leading-8 text-ink-muted sm:text-xl sm:leading-9">
              Launch Template gives developers and business owners a Next.js
              foundation for websites built with Claude Code, Codex, or another
              AI coding agent. Routes, metadata, redirects, analytics, forms,
              and launch checks stay visible in the code.
            </p>
            <div className="mt-10 flex flex-wrap gap-3">
              <Link
                href="/contact"
                className={buttonVariants({
                  size: "lg",
                  className:
                    "h-auto rounded-full bg-ink px-6 py-3.5 text-sm font-semibold text-paper hover:-translate-y-0.5 hover:bg-ink/85",
                })}
              >
                Start your launch
              </Link>
              <Link
                href="/uses"
                className={buttonVariants({
                  variant: "outline",
                  size: "lg",
                  className:
                    "h-auto rounded-full border-ink/15 bg-paper/70 px-6 py-3.5 text-sm font-semibold hover:border-ink/30 hover:bg-paper",
                })}
              >
                See use cases
              </Link>
            </div>
          </div>

          <div className={`${styles.signalBoard} rounded-[2rem] p-5 sm:p-7`}>
            <div className="flex items-center justify-between border-b border-white/10 pb-5 text-paper">
              <div>
                <p className="text-xs font-bold tracking-[0.18em] text-mint uppercase">
                  Production checklist
                </p>
                <p className="mt-1 text-lg font-semibold">Launch review</p>
              </div>
              <Badge className="h-auto gap-2 border-0 bg-white/8 px-3 py-1.5 text-xs font-medium text-mint hover:bg-white/8">
                <span className={styles.pulse} /> Review scope
              </Badge>
            </div>

            <div className="mt-4">
              {reviewSignals.map(([label, value], index) => (
                <div
                  className={`${styles.checkRow} flex items-center gap-4 border-b border-white/8 py-4 last:border-0`}
                  key={label}
                >
                  <span className="grid size-8 shrink-0 place-items-center rounded-full border border-mint/25 bg-mint/10 text-xs font-bold text-mint">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-xs tracking-[0.12em] text-white/45 uppercase">
                      {label}
                    </p>
                    <p className="mt-0.5 text-sm font-medium text-paper">
                      {value}
                    </p>
                  </div>
                  <Badge className="h-auto border-0 bg-mint/10 px-2.5 py-1 text-[10px] font-bold tracking-[0.12em] text-mint uppercase hover:bg-mint/10">
                    Required
                  </Badge>
                </div>
              ))}
            </div>

            <div className="mt-5 rounded-2xl bg-white/6 p-4">
              <p className="text-xs font-bold tracking-[0.14em] text-mint uppercase">
                One source of truth
              </p>
              <p className="mt-2 max-w-sm text-sm leading-6 text-white/55">
                Each requirement points to the files, evidence, and current
                status needed for launch.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section
        aria-label="Technology trust bar"
        className="border-b border-ink/10 bg-paper"
      >
        <div className="mx-auto flex w-full max-w-7xl flex-col gap-5 px-5 py-7 sm:px-8 lg:flex-row lg:items-center lg:justify-between">
          <p className="text-sm font-semibold text-ink-muted">
            Built with production tools your team can inspect and own.
          </p>
          <ul className="flex flex-wrap gap-x-7 gap-y-3">
            {trustStack.map((item) => (
              <li
                className="font-display text-lg tracking-[-0.02em] text-ink"
                key={item}
              >
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Approved customer logos, outcomes, and quotes belong here when the project has real proof. */}

      <section id="priorities" className="scroll-mt-24 bg-paper py-20 sm:py-28">
        <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
          <div className="grid gap-7 lg:grid-cols-[0.82fr_1.18fr] lg:items-end lg:gap-20">
            <div>
              <p className="text-xs font-bold tracking-[0.2em] text-signal uppercase">
                The problem
              </p>
              <h2 className="mt-5 max-w-2xl font-display text-5xl leading-[0.98] tracking-[-0.045em] sm:text-6xl">
                AI can generate pages before the launch work is understood.
              </h2>
            </div>
            <p className="max-w-2xl text-lg leading-8 text-ink-muted">
              A website can look ready while its old URLs, metadata, forms,
              analytics, preview access, and launch ownership are still
              unresolved. The missing work is usually spread across code,
              documents, and memory.
            </p>
          </div>

          <div className="mt-14 grid gap-4 md:grid-cols-3">
            {launchGaps.map((gap) => (
              <article
                className={`${styles.problemCard} rounded-[1.5rem] border border-ink/10 p-7`}
                key={gap.number}
              >
                <p className="font-display text-3xl text-signal">
                  {gap.number}
                </p>
                <h3 className="mt-12 text-xl font-semibold tracking-tight">
                  {gap.title}
                </h3>
                <p className="mt-3 text-sm leading-6 text-ink-muted">
                  {gap.body}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className={`${styles.impactSection} py-20 text-paper sm:py-24`}>
        <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
          <div className="max-w-4xl">
            <p className="text-xs font-bold tracking-[0.2em] text-white/65 uppercase">
              Why it matters
            </p>
            <h2 className="mt-5 text-balance font-display text-5xl leading-[0.98] tracking-[-0.045em] sm:text-6xl">
              Small launch gaps become public problems.
            </h2>
          </div>

          <div className="mt-12 grid gap-px overflow-hidden rounded-[1.5rem] border border-white/15 bg-white/15 md:grid-cols-3">
            {consequences.map((item) => (
              <article
                className="bg-signal-strong/95 p-7 sm:p-8"
                key={item.label}
              >
                <p className="text-xs font-bold tracking-[0.18em] text-white/55 uppercase">
                  {item.label}
                </p>
                <h3 className="mt-7 text-2xl font-semibold tracking-tight">
                  {item.title}
                </h3>
                <p className="mt-4 text-sm leading-6 text-white/70">
                  {item.body}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 sm:py-28">
        <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
          <div
            className={`${styles.positioningPanel} grid gap-10 rounded-[2rem] border border-ink/10 p-8 sm:p-12 lg:grid-cols-[0.72fr_1.28fr] lg:items-start lg:gap-20`}
          >
            <div>
              <p className="text-xs font-bold tracking-[0.2em] text-signal uppercase">
                The solution
              </p>
              <h2 className="mt-5 font-display text-4xl leading-[1] tracking-[-0.04em] sm:text-5xl">
                A production foundation you can still make your own.
              </h2>
            </div>
            <div>
              <p className="text-balance font-display text-3xl leading-[1.12] tracking-[-0.03em] sm:text-4xl">
                {siteConfig.description}
              </p>
              <p className="mt-7 max-w-2xl text-base leading-7 text-ink-muted">
                Routes, metadata, redirects, analytics, forms, and launch checks
                live in one codebase. Replace the brand and design, keep the
                parts the project needs, and remove the rest.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section
        id="checklist"
        className="scroll-mt-24 border-y border-ink/10 bg-paper py-20 sm:py-28"
      >
        <div className="mx-auto grid w-full max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-[0.86fr_1.14fr] lg:gap-20">
          <div>
            <p className="text-xs font-bold tracking-[0.2em] text-signal uppercase">
              Show me the product
            </p>
            <h2 className="mt-5 max-w-xl font-display text-5xl leading-[0.98] tracking-[-0.045em] sm:text-6xl">
              Every requirement points to the work.
            </h2>
            <p className="mt-6 max-w-xl text-lg leading-8 text-ink-muted">
              The launch checklist connects a requirement to the files that
              implement it and the evidence that proves it works. Teams can fix
              the highest-risk gaps without hunting through a second system.
            </p>

            <dl className="mt-10 grid gap-5 sm:grid-cols-3 lg:grid-cols-1">
              {productMap.map((item) => (
                <div
                  className="border-l-2 border-signal/35 pl-4"
                  key={item.label}
                >
                  <dt className="text-sm font-semibold">{item.label}</dt>
                  <dd className="mt-1 text-sm leading-6 text-ink-muted">
                    {item.body}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div className={`${styles.codeWindow} rounded-[1.75rem] p-6 text-sm`}>
            <div className="flex items-center gap-2 border-b border-white/10 pb-4 text-white/40">
              <span className="size-2.5 rounded-full bg-signal" />
              <span className="size-2.5 rounded-full bg-[#e4b85b]" />
              <span className="size-2.5 rounded-full bg-mint-strong" />
              <span className="ml-2 font-mono text-xs">
                launch/checklist.md
              </span>
            </div>
            <div className="space-y-5 py-7 font-mono leading-6">
              <p>
                <span className="text-signal">SEO-02</span>
                <span className="text-white/35"> → </span>
                <span className="text-paper">page meaning is clear</span>
              </p>
              <p className="pl-6 text-white/55">1. metadata title</p>
              <p className="pl-6 text-white/55">2. meta description</p>
              <p className="pl-6 text-white/55">3. visible H1</p>
              <p className="pl-6 text-white/55">4. first 200 words</p>
              <div className="border-t border-white/10 pt-5 text-white/55">
                files: src/app/**/page.tsx
                <br />
                evidence: preview crawl + content review
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="principles" className="scroll-mt-24 bg-paper py-20 sm:py-28">
        <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
          <div className="grid gap-7 lg:grid-cols-[0.78fr_1.22fr] lg:items-end lg:gap-20">
            <div>
              <p className="text-xs font-bold tracking-[0.2em] text-signal uppercase">
                What you can achieve
              </p>
              <h2 className="mt-5 max-w-2xl font-display text-5xl leading-[0.98] tracking-[-0.045em] sm:text-6xl">
                Move faster without turning launch into a guessing game.
              </h2>
            </div>
            <p className="max-w-2xl text-lg leading-8 text-ink-muted">
              The foundation keeps routine launch work visible while leaving
              room for a client-specific message, visual system, content model,
              and conversion path.
            </p>
          </div>

          <div className="mt-14 grid gap-4 md:grid-cols-2">
            {benefits.map((benefit) => (
              <article key={benefit.number}>
                <Card
                  className={`${styles.featureCard} h-full gap-0 rounded-[1.5rem] border border-ink/10 p-7 py-7 ring-0 sm:p-8 sm:py-8`}
                >
                  <CardContent className="grid gap-8 px-0 sm:grid-cols-[4rem_1fr] sm:gap-5">
                    <p className="font-display text-3xl text-signal">
                      {benefit.number}
                    </p>
                    <div>
                      <h3 className="text-xl font-semibold tracking-tight">
                        {benefit.title}
                      </h3>
                      <p className="mt-3 max-w-lg text-sm leading-6 text-ink-muted">
                        {benefit.body}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-ink/10 py-20 sm:py-28">
        <div className="mx-auto grid w-full max-w-7xl gap-14 px-5 sm:px-8 lg:grid-cols-[0.78fr_1.22fr] lg:gap-24">
          <div>
            <p className="text-xs font-bold tracking-[0.2em] text-signal uppercase">
              Trust and fit
            </p>
            <h2 className="mt-5 max-w-xl font-display text-5xl leading-[0.98] tracking-[-0.045em] sm:text-6xl">
              Know what you are taking over.
            </h2>
            <p className="mt-6 max-w-xl text-base leading-7 text-ink-muted">
              The template keeps the important decisions visible. Missing
              production inputs remain marked for review, and optional features
              have documented deletion paths.
            </p>

            <div className="mt-10 space-y-6">
              {trustPoints.map((point) => (
                <div className="border-l border-ink/20 pl-5" key={point.title}>
                  <h3 className="font-semibold">{point.title}</h3>
                  <p className="mt-2 max-w-lg text-sm leading-6 text-ink-muted">
                    {point.body}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <p className="text-xs font-bold tracking-[0.2em] text-ink-faint uppercase">
              Common questions
            </p>
            <div className="mt-5 border-t border-ink/15">
              {questions.map((item) => (
                <details className={styles.faqItem} key={item.question}>
                  <summary className="grid cursor-pointer grid-cols-[1fr_1.5rem] gap-4 py-6">
                    <span className="text-lg leading-7 font-semibold">
                      {item.question}
                    </span>
                    <PlusIcon
                      className={`${styles.faqMarker} mt-1 size-5 text-ink-faint`}
                      aria-hidden="true"
                    />
                  </summary>
                  <p className="max-w-2xl pr-8 pb-7 text-base leading-8 text-ink-muted">
                    {item.answer}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section
        id="workflow"
        className="scroll-mt-24 bg-night py-20 text-paper sm:py-28"
      >
        <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
          <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
            <div>
              <p className="text-xs font-bold tracking-[0.2em] text-mint uppercase">
                Getting started
              </p>
              <h2 className="mt-5 font-display text-5xl leading-[0.98] tracking-[-0.045em] sm:text-6xl">
                Start with the website and risks you already have.
              </h2>
              <p className="mt-6 max-w-xl text-base leading-7 text-white/60">
                Use the same path for a new site, a rebuild, or a migration.
                Finish one route at a time and leave a record of what was
                checked.
              </p>
            </div>

            <div className="border-t border-white/15">
              {workflow.map((step) => (
                <article
                  className="grid grid-cols-[5rem_1fr] gap-4 border-b border-white/15 py-7 sm:grid-cols-[7rem_0.55fr_1fr] sm:items-start"
                  key={step.number}
                >
                  <p className={`${styles.stepNumber} text-5xl leading-none`}>
                    {step.number}
                  </p>
                  <h3 className="pt-1 text-lg font-semibold">{step.title}</h3>
                  <p className="col-start-2 text-sm leading-6 text-white/55 sm:col-start-auto">
                    {step.body}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-ink/10 py-20 sm:py-24">
        <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
          <Card
            className={`${styles.closingCard} gap-0 rounded-[2rem] border-0 p-8 py-8 text-paper ring-0 sm:p-12 sm:py-12`}
          >
            <CardContent className="grid gap-10 px-0 lg:grid-cols-[1fr_auto] lg:items-end">
              <div>
                <p className="text-xs font-bold tracking-[0.2em] text-mint uppercase">
                  Ready to start
                </p>
                <h2 className="mt-5 max-w-4xl text-balance font-display text-4xl leading-[1] tracking-[-0.04em] sm:text-6xl">
                  Start with the website you have. Build the next version with a
                  clear launch plan.
                </h2>
                <p className="mt-6 max-w-2xl text-base leading-7 text-white/70">
                  Share what you are launching and the current site, if one
                  exists. Start with the routes, risks, and next page that need
                  attention.
                </p>
              </div>
              <Link
                href="/contact"
                className={buttonVariants({
                  size: "lg",
                  className:
                    "h-auto shrink-0 rounded-full bg-white px-6 py-3.5 text-sm font-semibold text-signal-strong hover:-translate-y-0.5 hover:bg-white/90",
                })}
              >
                Start your launch
              </Link>
            </CardContent>
          </Card>
        </div>
      </section>
    </main>
  );
}
