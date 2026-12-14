import { CheckIcon } from "lucide-react";

import { siteConfig } from "@/config/site";

import checklist from "../../../../docs/launch/checklist.json";
import shared from "../compare.module.css";
import styles from "./what-you-get.module.css";

const included = [
  {
    title: "The website",
    body: "A homepage, use case pages, a blog, a contact form and legal pages.",
  },
  {
    title: "The know-how",
    body: "Built-in instructions teach Claude or Codex to design, write and build pages for your company.",
  },
  {
    title: "The launch plan",
    body: `A ${checklist.items.length}-point checklist covers search, links, forms and speed.`,
  },
] as const;

/**
 * The product in one picture: what you ask for, what gets built, what is
 * checked. The request is an example; the pages and checks are in the project.
 */
function BuildVisual() {
  const pages = ["Homepage", "Use cases", "Blog", "Contact"] as const;
  const checks = [
    ["Google can find your site", true],
    ["Old links go to the right page", true],
    ["Contact form sends messages", false],
  ] as const;

  return (
    <div aria-hidden="true" className={styles.build}>
      <div className={styles.ask}>
        <p>You ask Claude or Codex</p>
        <b>
          “Build our new website. Here is our current site and two designs we
          like.”
        </b>
      </div>
      <div className={styles.plate}>
        <p className={styles.plateHead}>It builds your pages</p>
        <ul className={styles.pages}>
          {pages.map((page) => (
            <li key={page}>
              <i />
              <b>{page}</b>
            </li>
          ))}
        </ul>
      </div>
      <div className={styles.plate}>
        <p className={styles.plateHead}>It checks them before launch</p>
        <ul className={styles.checks}>
          {checks.map(([name, done]) => (
            <li data-done={done} key={name}>
              <i>{done ? <CheckIcon /> : null}</i>
              <b>{name}</b>
              <span>{done ? "Ready" : "Fix this"}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

/**
 * TEMPLATE_PLACEHOLDER_COMPARISON: a client site describes its own product.
 *
 * Introduces the product. Used on the hub and on every comparison page.
 */
export function WhatYouGet() {
  return (
    <section
      id="what-you-get"
      className={`${shared.night} scroll-mt-16 py-20 text-paper sm:py-28`}
    >
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
        <p className="mb-5 text-xs font-bold tracking-[0.18em] text-mint uppercase">
          What you get
        </p>
        <h2 className="max-w-4xl text-balance font-display text-[clamp(2.2rem,4.2vw,3.7rem)] leading-[1.02] tracking-[-0.04em]">
          A complete website that Claude or Codex makes yours
        </h2>
        <div className={styles.intro}>
          <div>
            <p>
              {siteConfig.name} is a Next.js website you download and own. Tell
              your AI tool about your company, and it builds from working pages
              and clear instructions.
            </p>
            <ul>
              {included.map((item) => (
                <li key={item.title}>
                  <h3>{item.title}</h3>
                  <p>{item.body}</p>
                </li>
              ))}
            </ul>
          </div>
          <BuildVisual />
        </div>
      </div>
    </section>
  );
}
