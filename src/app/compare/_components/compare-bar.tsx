import {
  ArrowRightIcon,
  CheckIcon,
  ChevronDownIcon,
  ExternalLinkIcon,
} from "lucide-react";
import Link from "next/link";

import { compareHubPath, comparisons } from "@/config/comparisons";
import { siteConfig } from "@/config/site";

import styles from "../compare.module.css";

/*
 * The strip under the site header on every /compare/<competitor> page: a breadcrumb whose
 * last item switches between comparisons, and the primary action. The switcher
 * is a native <details>, so it works without JavaScript and every destination
 * is a server-rendered link.
 */
export function CompareBar({ current }: { current: string }) {
  return (
    <div className={styles.bar}>
      <div className="mx-auto flex h-12 w-full max-w-7xl items-center justify-between gap-4 px-5 sm:px-8">
        <nav aria-label="Breadcrumb" className={styles.crumbs}>
          <Link href={compareHubPath}>Compare</Link>
          <span aria-hidden="true">/</span>
          <details className={styles.switcher}>
            <summary aria-label={`${current}. Switch comparison`}>
              {current}
              <ChevronDownIcon aria-hidden="true" />
            </summary>
            <ul>
              {comparisons.map((comparison) => {
                const isCurrent = comparison.name === current;
                return (
                  <li key={comparison.href}>
                    <Link
                      aria-current={isCurrent ? "page" : undefined}
                      href={comparison.href}
                    >
                      {siteConfig.name} vs {comparison.name}
                      {isCurrent ? <CheckIcon aria-hidden="true" /> : null}
                    </Link>
                  </li>
                );
              })}
              <li>
                <Link href={compareHubPath}>
                  All comparisons
                  <ArrowRightIcon aria-hidden="true" />
                </Link>
              </li>
            </ul>
          </details>
        </nav>

        <Link
          className={styles.barAction}
          href={siteConfig.primaryAction.href}
          rel="noreferrer"
          target="_blank"
        >
          {siteConfig.primaryAction.label}
          <ExternalLinkIcon aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}
