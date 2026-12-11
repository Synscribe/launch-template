import { CheckIcon, MinusIcon } from "lucide-react";

import { siteConfig } from "@/config/site";

import styles from "./comparison.module.css";
import { Eyebrow, sectionTitle } from "./section";

type Cell = {
  /** true shows a check mark, false a dash; text alone shows neither. */
  has?: boolean;
  text?: string;
  /** Numbers of the entries in the page's `sources` that back this cell. */
  from?: readonly number[];
};

export type ComparisonRow = { name: string; us: Cell; them: Cell };

function TableCell({ cell, missing }: { cell: Cell; missing: string }) {
  return (
    <div className={styles.cell} data-text={Boolean(cell.text)}>
      {cell.has === true ? (
        <i data-has="true">
          <CheckIcon aria-hidden="true" />
          <span className="sr-only">{cell.text ? "Yes: " : "Yes"}</span>
        </i>
      ) : null}
      {cell.has === false ? (
        <i data-has="false">
          <MinusIcon aria-hidden="true" />
          <span className="sr-only">{missing}</span>
        </i>
      ) : null}
      <span>
        {cell.text}
        {cell.from?.map((number) => (
          <sup key={number}>
            <a aria-label={`Source ${number}`} href={`#source-${number}`}>
              {number}
            </a>
          </sup>
        ))}
      </span>
    </div>
  );
}

/** Us vs them. Every fact about the competitor points to a numbered source. */
export function ComparisonTable({
  competitor,
  rows,
  checkedOn,
}: {
  competitor: string;
  rows: readonly ComparisonRow[];
  checkedOn: string;
}) {
  return (
    <section id="differences" className="scroll-mt-20 py-20 sm:py-28">
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
        <Eyebrow>What makes us different</Eyebrow>
        <h2 className={`${sectionTitle} max-w-4xl`}>
          {siteConfig.name} vs {competitor}
        </h2>
        <table className={styles.table}>
          <caption className="sr-only">
            {siteConfig.name} and {competitor} compared
          </caption>
          <thead>
            <tr>
              <td />
              <th scope="col">{siteConfig.name}</th>
              <th scope="col">{competitor}</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.name}>
                <th scope="row">{row.name}</th>
                <td>
                  <TableCell cell={row.us} missing="Not included" />
                </td>
                <td>
                  <TableCell cell={row.them} missing="Not listed" />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className={styles.tableNote}>
          Checked on {checkedOn}. <a href="#sources">See sources</a>
        </p>
      </div>
    </section>
  );
}
