import { ArrowRightIcon } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";

import { compareHubPath, comparisons } from "@/config/comparisons";
import { siteConfig } from "@/config/site";
import {
  buildBreadcrumbJsonLd,
  createPageMetadata,
  serializeJsonLd,
} from "@/lib/seo";

import { GetStarted } from "./_components/comparison-sections";
import { PrimaryAction } from "./_components/primary-action";
import { Eyebrow, sectionTitle } from "./_components/section";
import { WhatYouGet } from "./_components/what-you-get";
import styles from "./compare.module.css";

/*
 * TEMPLATE_PLACEHOLDER_COMPARISON: a client site replaces or removes this page.
 *
 * The /compare hub. It targets the category search, and the hero links straight
 * to every comparison because that is what people come here for. It never links
 * to a competitor. See docs/recipes/comparisons.md.
 */

/** Two searches, one page: the category first, then the first three products. */
const category = "Next.js Boilerplate";
const names = comparisons.slice(0, 3).map((comparison) => comparison.name);

const title = `${category} Alternatives | Compare ${names.join(", ")}`;
const description = `Next.js boilerplate alternatives: compare ${new Intl.ListFormat("en-GB").format(names)} with ${siteConfig.name} on price, pages and SEO, and see how to switch.`;

export const metadata: Metadata = {
  ...createPageMetadata({ title, description, path: compareHubPath }),
  // The product names take the space of the root layout's brand suffix.
  title: { absolute: title },
};

export default function CompareHubPage() {
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Compare", path: compareHubPath },
  ]);

  return (
    <main id="main-content">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(breadcrumbJsonLd) }}
      />

      <section className={styles.hero}>
        <div className="mx-auto grid w-full max-w-7xl items-center gap-12 px-5 pt-12 pb-16 sm:px-8 sm:pt-16 lg:grid-cols-[1.15fr_0.85fr] lg:gap-20 lg:pt-20 lg:pb-24">
          <div>
            <h1 className="text-balance font-display text-[clamp(2.6rem,4.8vw,4.5rem)] leading-[1] tracking-[-0.045em]">
              <em>Next.js boilerplate alternatives</em>, compared with{" "}
              {siteConfig.name}
            </h1>
            <p className="mt-7 max-w-lg text-lg leading-8 text-ink-muted sm:text-xl sm:leading-9">
              {siteConfig.name} is a free alternative to Next.js boilerplates
              and SaaS starters. You get a complete website with your brand, a
              blog and SEO ready.
            </p>
            <PrimaryAction className="mt-9" />
          </div>

          <nav aria-labelledby="pick" className={styles.picker}>
            <p id="pick">Compare {siteConfig.name} with</p>
            <ul>
              {comparisons.map((comparison) => (
                <li key={comparison.href}>
                  <Link href={comparison.href}>
                    {comparison.name}
                    <ArrowRightIcon aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </section>

      <WhatYouGet />

      <section className="border-t border-ink/10 bg-paper py-20 sm:py-28">
        <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
          <Eyebrow>Comparisons</Eyebrow>
          <h2 className={`${sectionTitle} mb-12 max-w-4xl`}>
            See how {siteConfig.name} compares
          </h2>
          <ul className={styles.versus}>
            {comparisons.map((comparison) => (
              <li key={comparison.href}>
                <Link href={comparison.href}>
                  <h3>
                    {siteConfig.name} <i>vs</i> {comparison.name}
                  </h3>
                  <p>{comparison.summary}</p>
                  <span className={styles.versusMore}>
                    Read the comparison
                    <ArrowRightIcon aria-hidden="true" />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <GetStarted />
    </main>
  );
}
