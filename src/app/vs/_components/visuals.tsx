import { CheckIcon } from "lucide-react";

import styles from "./comparison.module.css";
import panel from "./what-you-get.module.css";

/*
 * Visuals used by more than one comparison page. They are server-rendered, so
 * every label is in the HTML. Addresses, values and copy in them are examples.
 * A visual that only makes sense for one competitor stays in that route.
 */

type OldLink = readonly [
  from: string,
  choice: "Keep" | "Move" | "Merge" | "Remove",
  to: string,
];

/** The choices in the link list that a move starts from. Paths are examples. */
export function OldLinksVisual({ rows }: { rows: readonly OldLink[] }) {
  return (
    <div aria-hidden="true" className={panel.plate}>
      <p className={panel.plateHead}>Your old links</p>
      <ul className={styles.urlMap}>
        {rows.map(([from, choice, to]) => (
          <li key={from}>
            <code>{from}</code>
            <span data-choice={choice}>{choice}</span>
            <code>{to}</code>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** A brand guide from the product-mock skill. The values are examples. */
export function BrandGuideVisual() {
  const colors = ["#17344f", "#3f7cac", "#f2b84b", "#f7f3ea"] as const;
  const rules = [
    ["Headings", "Serif, 56px", "From site 1"],
    ["Body text", "Sans, 18px", "From site 1"],
    ["Section spacing", "112px", "From site 2"],
    ["Corners", "14px", "From site 2"],
  ] as const;

  return (
    <div aria-hidden="true" className={panel.plate}>
      <p className={panel.plateHead}>Your brand guide (example)</p>
      <div className={styles.swatches}>
        {colors.map((color) => (
          <span key={color} style={{ background: color }} />
        ))}
      </div>
      <ul className={styles.fileList}>
        {rules.map(([name, value, source]) => (
          <li key={name}>
            <b>{name}</b>
            <em>{value}</em>
            <span>{source}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/**
 * One page, two readers: a search result and the Markdown version that the
 * template serves at the same address with .md added. The page is an example.
 */
export function SearchVisual() {
  return (
    <div aria-hidden="true" className={styles.readers}>
      <div className={panel.plate}>
        <p className={panel.plateHead}>What people see on Google</p>
        <p className={styles.resultUrl}>yourstartup.com › uses › invoicing</p>
        <p className={styles.resultTitle}>
          Invoicing Software for Small Teams | Your Startup
        </p>
        <p className={styles.resultText}>
          Send an invoice in two minutes and see who has paid.
        </p>
      </div>
      <div className={styles.agent}>
        <p>What AI assistants read</p>
        <code>yourstartup.com/uses/invoicing.md</code>
        <pre>{`# Invoicing software for small teams

Send an invoice in two minutes
and see who has paid.`}</pre>
      </div>
    </div>
  );
}

/** A copy change from request to ready. The company and copy are examples. */
export function EditVisual() {
  return (
    <div aria-hidden="true" className={panel.build}>
      <div className={panel.ask}>
        <p>Your marketing team asks Claude</p>
        <b>“Make the homepage headline about saving time.”</b>
      </div>
      <div className={panel.plate}>
        <p className={panel.plateHead}>Homepage headline</p>
        <p className={styles.before}>Invoicing software for small teams</p>
        <p className={styles.after}>Get your Fridays back from invoicing</p>
        <ul className={panel.checks}>
          <li data-done="true">
            <i>
              <CheckIcon />
            </i>
            <b>Website</b>
            <span>Ready to review</span>
          </li>
          <li data-done="true">
            <i>
              <CheckIcon />
            </i>
            <b>Your app</b>
            <span>Not touched</span>
          </li>
        </ul>
      </div>
    </div>
  );
}
