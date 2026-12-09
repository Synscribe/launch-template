import {
  ArrowRightIcon,
  CheckIcon,
  ExternalLinkIcon,
  MinusIcon,
  PlusIcon,
  XIcon,
} from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import { buttonVariants } from "@/components/ui/button";
import { siteConfig } from "@/config/site";
import { buildFaqJsonLd, createPageMetadata, serializeJsonLd } from "@/lib/seo";

import {
  ChecklistVisual,
  CloneVisual,
  HeroDemo,
  ReadableVisual,
  RepoVisual,
  Terminal,
  type TerminalLine,
} from "./_components/home-visuals";
import styles from "./home.module.css";

const metadataDescription =
  "AI website template for founders who want Claude or Codex to build their site. Free Next.js code you own, ready to clone your current site and launch.";

export const metadata: Metadata = createPageMetadata({
  title: "AI Website Template for Next.js",
  description: metadataDescription,
  path: "/",
});

// Owner-supplied Launch Template sites in a fixed shuffled order. `showName`
// pairs a symbol-only logo with the company name, as each site does itself.
const launchedSites = [
  {
    name: "VehiLoop",
    logo: "/media/customers/vehiloop.png",
    href: "https://www.vehiloop.com/",
    width: 640,
    height: 134,
    showName: false,
  },
  {
    name: "RemoteOperative",
    logo: "/media/customers/remote-operative-logo.svg",
    href: "https://www.remoteoperative.com/",
    width: 32,
    height: 32,
    showName: true,
  },
  {
    name: "Cyber Sierra",
    logo: "/media/customers/cyber-sierra.svg",
    href: "https://cybersierra.co/",
    width: 188,
    height: 30,
    showName: false,
  },
  {
    name: "AI Pentest Agent",
    logo: "/media/customers/ai-pentest-agent.svg",
    href: "https://aipentestagent.com/",
    width: 32,
    height: 32,
    showName: true,
  },
  {
    name: "Kuote",
    logo: "/media/customers/kuote.svg",
    href: "https://trykuote.com/",
    width: 2004,
    height: 540,
    showName: false,
  },
  {
    name: "Seavoice",
    logo: "/media/customers/seavoice.png",
    href: "https://seavoice.ai/",
    width: 190,
    height: 160,
    showName: true,
  },
  {
    name: "Ailytics",
    logo: "/media/customers/ailytics.png",
    href: "https://www.ailytics.ai/",
    width: 531,
    height: 160,
    showName: false,
  },
  {
    name: "AI Hardware Engineer",
    logo: "/media/customers/ai-hardware-engineer-logo.svg",
    href: "https://www.aihardwareengineer.com/",
    width: 32,
    height: 32,
    showName: true,
  },
] as const;

const fears = [
  "What if I pick the wrong template again?",
  "What if the AI-coded site is a mess to maintain?",
  "What if Google and AI can’t find it?",
  "What if it looks like every other AI website?",
  "What if the clone of my current site is off?",
] as const;

const usualOptions = [
  {
    name: "WordPress or a site builder",
    cost: "You pay for hosting and plugins, and often a specialist to change things.",
  },
  {
    name: "An agency or a website hire",
    cost: "You pay and wait for every update.",
  },
  {
    name: "Vibe coding from a blank prompt",
    cost: "No SEO starting point. Ask AI what to fix and you get an endless list.",
  },
] as const;

const answers = [
  {
    title: "Claude knows where everything goes",
    body: "Built-in instructions keep the site easy to change later.",
    visual: <RepoVisual />,
  },
  {
    title: "Google and AI can read every page",
    body: "SEO and AI search basics come set up.",
    visual: <ReadableVisual />,
  },
  {
    title: "It looks like your brand",
    body: "Clone your current site, or point Claude at a design you like.",
    visual: <CloneVisual />,
  },
  {
    title: "One launch checklist, built in",
    body: "You fix only what matters before going live.",
    visual: <ChecklistVisual />,
  },
] as const;

const steps: readonly {
  title: string;
  body: string;
  terminal: string;
  lines: readonly TerminalLine[];
}[] = [
  {
    title: "Get the template and open Claude",
    body: "Free on GitHub. Codex works too.",
    terminal: "Terminal",
    lines: [
      {
        kind: "command",
        text: "git clone |https://github.com/|Synscribe/launch-template my-site",
      },
      { kind: "command", text: "cd my-site && pnpm install && claude" },
    ],
  },
  {
    title: "Say what to build, homepage first",
    body: "Approve it, then Claude moves your other pages and maps every old URL.",
    terminal: "Claude Code",
    lines: [
      {
        kind: "prompt",
        text: "Clone https://yourstartup.com into this template.",
      },
      { kind: "or" },
      {
        kind: "prompt",
        text: "Build my homepage. Use this site as the design reference.",
      },
      { kind: "note", text: "docs/launch/url-map.csv updated" },
    ],
  },
  {
    title: "Run the launch audit, then go live",
    body: "One command lists what is left to fix.",
    terminal: "Terminal",
    lines: [
      {
        kind: "command",
        text: "pnpm launch:audit |--url https://yourstartup.com |--mode production",
      },
      {
        kind: "pass",
        id: "SEO-01",
        text: "/robots.txt Production crawl is allowed",
      },
      {
        kind: "fail",
        id: "QA-01",
        text: "checklist 1 P0 item(s) still todo: OPS-01",
      },
    ],
  },
];

const outcomes = [
  {
    value: "1 day",
    title: "To launch a small site",
    body: "When your copy and brand are ready.",
  },
  {
    value: "1:1",
    title: "Your current site, rebuilt",
    body: "Compared page by page with the original, aiming for pixel-perfect.",
  },
  {
    value: "0",
    title: "Agencies, hires or new platforms",
    body: "Ask Claude for a change, then approve it.",
  },
] as const;

const comparison = [
  {
    need: "Full control of the code",
    prompt: true,
    builder: "Tied to the platform",
  },
  {
    need: "SEO and AI search basics set up",
    prompt: "You work it out",
    builder: "Settings to learn",
  },
  {
    need: "A process for moving your old site",
    prompt: "You plan it",
    builder: "Depends on its import tools",
  },
  {
    need: "A launch checklist and audit",
    prompt: "You write it",
    builder: "Varies by platform",
  },
] as const;

const templateIncludes = [
  "All the Next.js code, yours to keep",
  "Homepage, blog, use case and contact pages",
  "Workflow to clone your current site",
  "Launch checklist and audit",
] as const;

const questions = [
  {
    question: "Is Launch Template really free?",
    answer:
      "Yes. The code is MIT licensed. Your domain, hosting and any paid services are separate.",
  },
  {
    question: "Can Claude keep updating the site after launch?",
    answer:
      "Yes. The code includes instructions that tell a coding agent where pages, copy and SEO settings live. You still approve copy, design and legal decisions.",
  },
  {
    question: "Can I move a large WordPress website?",
    answer:
      "Yes. Claude lists every URL first, then moves the site one page type at a time. A large site takes longer than a day because every important page and redirect needs a check.",
  },
  {
    question: "Will it rank on Google or get cited by AI?",
    answer:
      "No template can promise that. This one makes every page readable to search engines and AI agents. Rankings also depend on your content, your competition and the search engines.",
  },
  {
    question: "Will my website look like this one?",
    answer:
      "Only if you want it to. Replace the colors, fonts, logo and copy, or clone your current site and let Claude compare the result with the original.",
  },
  {
    question: "Do I have to host it on Vercel?",
    answer:
      "No. It runs on any host that supports Next.js. Vercel has a free tier, and Vercel sets the terms for commercial use.",
  },
] as const;

const primaryButton =
  "h-auto rounded-full bg-signal px-6 py-3.5 text-sm font-semibold text-white shadow-[0_10px_30px_rgba(224,78,34,0.25)] hover:-translate-y-0.5 hover:bg-signal-strong";

const courseHref = "https://www.agentmole.io/seo-geo-course";

const sectionTitle =
  "text-balance font-display text-[clamp(2.3rem,4.6vw,4.1rem)] leading-[1.02] tracking-[-0.04em]";

function PrimaryAction({ className = "" }: { className?: string }) {
  return (
    <Link
      href={siteConfig.primaryAction.href}
      target="_blank"
      rel="noreferrer"
      className={buttonVariants({
        size: "lg",
        className: `${primaryButton} ${className}`,
      })}
    >
      {siteConfig.primaryAction.label}
      <ExternalLinkIcon data-icon="inline-end" aria-hidden="true" />
    </Link>
  );
}

function Eyebrow({
  children,
  dark = false,
}: {
  children: string;
  dark?: boolean;
}) {
  return (
    <p
      className={`mb-5 text-xs font-bold tracking-[0.18em] uppercase ${dark ? "text-mint" : "text-signal-strong"}`}
    >
      {children}
    </p>
  );
}

function SiteLogos({ duplicate = false }: { duplicate?: boolean }) {
  return (
    <ul
      aria-hidden={duplicate || undefined}
      className={duplicate ? styles.logosDuplicate : undefined}
    >
      {launchedSites.map((site) => (
        <li key={site.href}>
          <Link
            href={site.href}
            rel="noreferrer"
            tabIndex={duplicate ? -1 : undefined}
            target="_blank"
          >
            <Image
              alt={site.showName ? "" : site.name}
              height={site.height}
              loading="eager"
              src={site.logo}
              unoptimized
              width={site.width}
            />
            {site.showName ? <span>{site.name}</span> : null}
          </Link>
        </li>
      ))}
    </ul>
  );
}

export default function HomePage() {
  const faqJsonLd = buildFaqJsonLd(questions);

  return (
    <main id="main-content">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(faqJsonLd) }}
      />

      <section className={styles.hero}>
        <div className="mx-auto grid w-full max-w-7xl items-center gap-14 px-5 pt-14 pb-16 sm:px-8 sm:pt-20 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14 lg:pt-20 lg:pb-20">
          <div>
            <Eyebrow>Free and open source</Eyebrow>
            <h1 className="text-balance font-display text-[clamp(2.75rem,4.7vw,4.4rem)] leading-[1] tracking-[-0.045em]">
              AI website template for founders who just want{" "}
              <em className="text-signal">Claude to build it.</em>
            </h1>
            <p className="mt-7 max-w-xl text-lg leading-8 text-ink-muted sm:text-xl sm:leading-9">
              A free Next.js website template for Claude Code and Codex. Start
              fresh or clone the site you have, own the code, and launch a
              website Google and AI can read.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-3">
              <PrimaryAction />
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
          </div>

          <HeroDemo />
        </div>
      </section>

      {/* Proof placement: its own band directly after the hero promise. Only
          owner-approved Launch Template sites appear here. */}
      <section aria-labelledby="websites-launched" className={styles.trust}>
        <h2
          className="text-center text-xs font-bold tracking-[0.18em] text-ink-muted uppercase"
          id="websites-launched"
        >
          Websites Launched
        </h2>
        <div className={styles.logos}>
          <SiteLogos />
          <SiteLogos duplicate />
        </div>
      </section>

      <section id="problem" className="scroll-mt-20 py-20 sm:py-28">
        <div className="mx-auto grid w-full max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <Eyebrow>The problem</Eyebrow>
            <h2 className={sectionTitle}>
              Afraid of starting your website the wrong way?
            </h2>
            <p className="mt-6 max-w-md text-lg leading-8 text-ink-muted">
              You want it live fast, without learning another platform, hiring
              someone or paying an agency.
            </p>
          </div>
          <ol className={styles.fears}>
            {fears.map((fear) => (
              <li key={fear}>{fear}</li>
            ))}
          </ol>
        </div>
      </section>

      <section
        id="cost"
        className="scroll-mt-20 border-t border-ink/10 bg-paper py-20 sm:py-28"
      >
        <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
          <Eyebrow>Why it matters</Eyebrow>
          <h2 className={`${sectionTitle} max-w-4xl`}>
            The usual options cost you time, money or both.
          </h2>
          <ul className={styles.options}>
            {usualOptions.map((option) => (
              <li key={option.name}>
                <h3>{option.name}</h3>
                <p>
                  <XIcon aria-hidden="true" />
                  {option.cost}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section
        id="solution"
        className={`${styles.solution} scroll-mt-20 py-20 sm:py-28`}
      >
        <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
          <Eyebrow>The solution</Eyebrow>
          <h2 className={`${sectionTitle} max-w-4xl`}>
            A free template Claude already knows how to launch.
          </h2>
          <ul className={styles.bento}>
            {answers.map((answer) => (
              <li key={answer.title}>
                {answer.visual}
                <div>
                  <h3>{answer.title}</h3>
                  <p>{answer.body}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section
        id="how-it-works"
        className={`${styles.night} scroll-mt-16 py-20 text-paper sm:py-28`}
      >
        <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
          <Eyebrow dark>How it works</Eyebrow>
          <h2 className={`${sectionTitle} max-w-4xl`}>
            Tell Claude what you want. The template tells it how.
          </h2>
          <ol className={styles.steps}>
            {steps.map((step, index) => (
              <li key={step.title}>
                <div>
                  <span className={styles.stepNumber}>{index + 1}</span>
                  <h3>{step.title}</h3>
                  <p>{step.body}</p>
                </div>
                <Terminal lines={step.lines} title={step.terminal} />
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="outcomes" className="scroll-mt-20 bg-paper py-20 sm:py-28">
        <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
          <Eyebrow>What you get</Eyebrow>
          <h2 className={`${sectionTitle} max-w-3xl`}>
            Launch in a day, without an agency.
          </h2>
          <dl className={styles.outcomes}>
            {outcomes.map((outcome) => (
              <div key={outcome.title}>
                <dt>
                  <span>{outcome.value}</span>
                  {outcome.title}
                </dt>
                <dd>{outcome.body}</dd>
              </div>
            ))}
          </dl>
          {/* Add attributed customer results here only after the metric, source, window, and permission are approved. */}
        </div>
      </section>

      <section
        id="compare"
        className="scroll-mt-20 border-t border-ink/10 py-20 sm:py-28"
      >
        <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
          <Eyebrow>Why Launch Template</Eyebrow>
          <h2 className={`${sectionTitle} max-w-4xl`}>
            Own the code. Skip the SEO homework.
          </h2>
          <table className={styles.compare}>
            <thead>
              <tr>
                <th scope="col">
                  <span className="sr-only">What you need</span>
                </th>
                <th scope="col">{siteConfig.name}</th>
                <th scope="col">Blank AI prompt</th>
                <th scope="col">Site builder</th>
              </tr>
            </thead>
            <tbody>
              {comparison.map((row) => (
                <tr key={row.need}>
                  <th scope="row">{row.need}</th>
                  <td>
                    <CheckIcon aria-hidden="true" />
                    <span className="sr-only">Included</span>
                  </td>
                  <td>
                    {row.prompt === true ? (
                      <>
                        <CheckIcon aria-hidden="true" />
                        <span className="sr-only">Yes</span>
                      </>
                    ) : (
                      row.prompt
                    )}
                  </td>
                  <td>{row.builder}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section
        id="pricing"
        className="scroll-mt-20 border-t border-ink/10 py-20 sm:py-28"
      >
        <div className="mx-auto grid w-full max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[1fr_1fr] lg:items-center lg:gap-20">
          <div>
            <Eyebrow>Pricing</Eyebrow>
            <h2 className={sectionTitle}>
              The template is free. The code is yours.
            </h2>
            <p className="mt-6 max-w-lg text-lg leading-8 text-ink-muted">
              Host it on Vercel or any Next.js host. Vercel has a free tier and
              sets its own terms for commercial use.
            </p>
            <p className="mt-8 border-t border-ink/10 pt-6 text-ink-muted">
              Want to learn SEO and AI search too?{" "}
              <Link
                className="inline-flex items-center gap-1.5 font-semibold text-ink underline decoration-signal underline-offset-4 hover:text-signal-strong"
                href={courseHref}
                rel="noreferrer"
                target="_blank"
              >
                See the paid SEO &amp; GEO course
                <ExternalLinkIcon className="size-3.5" aria-hidden="true" />
              </Link>
            </p>
          </div>

          <div className={styles.priceCard}>
            <p className={styles.price}>
              $0
              <span>MIT licensed</span>
            </p>
            <ul>
              {templateIncludes.map((item) => (
                <li key={item}>
                  <CheckIcon aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
            <PrimaryAction className="w-full" />
          </div>
        </div>
      </section>

      <section className="border-t border-ink/10 bg-paper py-20 sm:py-28">
        <div className="mx-auto grid w-full max-w-7xl gap-10 px-5 sm:px-8 lg:grid-cols-[0.72fr_1.28fr] lg:gap-20">
          <div>
            <Eyebrow>FAQ</Eyebrow>
            <h2 className={sectionTitle}>Questions before you start</h2>
          </div>

          <div className="border-t border-ink/10">
            {questions.map((item) => (
              <details
                className="group border-b border-ink/10"
                key={item.question}
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-lg font-semibold marker:hidden">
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
                <p className="max-w-2xl pr-8 pb-6 text-base leading-7 text-ink-muted">
                  {item.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section
        className={`${styles.night} ${styles.closing} py-24 text-center text-paper sm:py-32`}
      >
        <div className="mx-auto w-full max-w-4xl px-5 sm:px-8">
          <Eyebrow dark>Get started</Eyebrow>
          <h2 className="text-balance font-display text-[clamp(2.75rem,6.4vw,5.6rem)] leading-[0.98] tracking-[-0.045em]">
            Let Claude launch your website.
          </h2>
          <p className="mt-6 text-lg leading-8 text-white/65">
            A free AI website template. You own the code.
          </p>
          <PrimaryAction className="mt-9" />
        </div>
      </section>
    </main>
  );
}
