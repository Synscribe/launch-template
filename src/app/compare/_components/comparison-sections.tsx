import {
  ArrowDownIcon,
  ExternalLinkIcon,
  MinusIcon,
  PlusIcon,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

import { buttonVariants } from "@/components/ui/button";
import { compareHubPath } from "@/config/comparisons";
import { launchedSites } from "@/config/launched-sites";
import { siteConfig } from "@/config/site";
import {
  buildBreadcrumbJsonLd,
  buildFaqJsonLd,
  serializeJsonLd,
} from "@/lib/seo";

import shared from "../compare.module.css";
import styles from "./comparison.module.css";
import { PrimaryAction } from "./primary-action";
import { Eyebrow, sectionTitle } from "./section";

/*
 * The sections every /compare/<competitor> page is built from, in page order.
 * They hold the layout and the fixed headings. Each route passes its own copy,
 * facts and pictures, so nothing here may mention a competitor by name.
 */

type Question = { question: string; answer: string };

/** The breadcrumb and FAQ data that search engines read. */
export function ComparisonJsonLd({
  competitor,
  path,
  questions,
}: {
  competitor: string;
  path: string;
  questions: readonly Question[];
}) {
  const data = [
    buildBreadcrumbJsonLd([
      { name: "Home", path: "/" },
      { name: "Compare", path: compareHubPath },
      { name: competitor, path },
    ]),
    buildFaqJsonLd(questions),
  ];

  return data.map((jsonLd, index) => (
    <script
      dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }}
      key={index}
      type="application/ld+json"
    />
  ));
}

export function ComparisonHero({
  competitor,
  intro,
  children,
}: {
  competitor: string;
  intro: string;
  /** One picture of our product beside this competitor. */
  children: ReactNode;
}) {
  return (
    <section className={shared.hero}>
      <div className="mx-auto grid w-full max-w-7xl items-center gap-12 px-5 pt-12 pb-16 sm:px-8 sm:pt-16 lg:grid-cols-[1.02fr_0.98fr] lg:gap-16 lg:pt-20 lg:pb-24">
        <div>
          <Eyebrow>{`${competitor} alternative`}</Eyebrow>
          <h1 className="text-balance font-display text-[clamp(2.6rem,4.5vw,4.2rem)] leading-[1] tracking-[-0.045em]">
            {siteConfig.name} as an <em>alternative to {competitor}</em>
          </h1>
          <p className="mt-7 max-w-lg text-lg leading-8 text-ink-muted sm:text-xl sm:leading-9">
            {intro}
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-3">
            <PrimaryAction />
            <Link
              href="#what-you-get"
              className={buttonVariants({
                variant: "outline",
                size: "lg",
                className:
                  "h-auto rounded-full border-ink/15 bg-paper/70 px-6 py-3.5 text-sm font-semibold hover:border-ink/30 hover:bg-paper",
              })}
            >
              See what you get
              <ArrowDownIcon data-icon="inline-end" aria-hidden="true" />
            </Link>
          </div>
        </div>

        {children}
      </div>
    </section>
  );
}

export type Reason = {
  title: string;
  body: string;
  link: { label: string; href: string };
  visual: ReactNode;
};

export function WhyTeamsChoose({ reasons }: { reasons: readonly Reason[] }) {
  return (
    <section
      id="why"
      className="scroll-mt-20 border-t border-ink/10 bg-paper py-20 sm:py-28"
    >
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
        <Eyebrow>Why switch</Eyebrow>
        <h2 className={`${sectionTitle} max-w-4xl`}>
          Why teams choose {siteConfig.name}
        </h2>
        <ul className={styles.rows}>
          {reasons.map((reason) => (
            <li key={reason.title}>
              <div>
                <h3>{reason.title}</h3>
                <p>{reason.body}</p>
                <Link
                  className={styles.docLink}
                  href={reason.link.href}
                  rel="noreferrer"
                  target="_blank"
                >
                  {reason.link.label}
                  <ExternalLinkIcon aria-hidden="true" />
                </Link>
              </div>
              {reason.visual}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function HowToSwitch({
  competitor,
  steps,
  children,
}: {
  competitor: string;
  steps: readonly { title: string; body: string }[];
  children: ReactNode;
}) {
  return (
    <section
      id="switch"
      className="scroll-mt-20 border-t border-ink/10 py-20 sm:py-28"
    >
      <div className="mx-auto grid w-full max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        <div>
          <Eyebrow>Make the move</Eyebrow>
          <h2 className={sectionTitle}>How to switch from {competitor}</h2>
          <PrimaryAction className="mt-8 mb-10" />
          {children}
        </div>
        <ol className={styles.steps}>
          {steps.map((step) => (
            <li key={step.title}>
              <h3>{step.title}</h3>
              <p>{step.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/**
 * Proof sits here, once the reader knows what the product does. Replace the
 * logos with case studies of teams who switched when we have them.
 */
export function Proof() {
  return (
    <section
      id="proof"
      className="scroll-mt-20 border-t border-ink/10 bg-paper py-20 sm:py-28"
    >
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
        <Eyebrow>Our customers</Eyebrow>
        <h2 className={`${sectionTitle} max-w-4xl`}>
          Live websites built with {siteConfig.name}
        </h2>
        <ul className={styles.logos}>
          {launchedSites.map((site) => (
            <li key={site.name}>
              <Image
                alt={site.showName ? "" : site.name}
                height={site.height}
                src={site.logo}
                unoptimized
                width={site.width}
              />
              {site.showName ? <span>{site.name}</span> : null}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function Questions({
  questions,
  sources,
}: {
  questions: readonly Question[];
  /** One-word labels: the list sits on one quiet line under the heading. */
  sources: readonly { label: string; href: string }[];
}) {
  return (
    <section className="border-t border-ink/10 py-20 sm:py-28">
      <div className="mx-auto grid w-full max-w-7xl gap-10 px-5 sm:px-8 lg:grid-cols-[0.72fr_1.28fr] lg:gap-20">
        <div>
          <Eyebrow>FAQ</Eyebrow>
          <h2 className={sectionTitle}>Common questions</h2>
        </div>

        <div className="border-t border-ink/10 lg:row-span-2">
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
        <div className={styles.sources} id="sources">
          <p>Sources</p>
          <ol>
            {sources.map((source, index) => (
              <li id={`source-${index + 1}`} key={source.href}>
                <a
                  href={source.href}
                  referrerPolicy="no-referrer"
                  rel="nofollow noopener noreferrer"
                  target="_blank"
                >
                  {source.label}
                </a>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

/** The last button on the hub and on every comparison page. */
export function GetStarted() {
  return (
    <section
      className={`${shared.closing} py-24 text-center text-paper sm:py-32`}
    >
      <div className="mx-auto w-full max-w-4xl px-5 sm:px-8">
        <Eyebrow dark>Get started</Eyebrow>
        <h2 className="text-balance font-display text-[clamp(2.6rem,5.8vw,5rem)] leading-[0.98] tracking-[-0.045em]">
          Get your website live
        </h2>
        <PrimaryAction className="mt-9" />
      </div>
    </section>
  );
}
