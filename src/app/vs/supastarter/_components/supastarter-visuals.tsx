import { CheckIcon, CornerDownRightIcon } from "lucide-react";

import panel from "../../_components/what-you-get.module.css";
import styles from "../supastarter.module.css";

/*
 * Visuals for the supastarter comparison only. They are server-rendered, so
 * every label is in the HTML. The folder names are the ones in supastarter's
 * docs, checked with the other sources on the page.
 */

/**
 * One folder changes, the rest stay. supastarter keeps the public website in
 * its own folder, which is the only part Launch Template takes over.
 */
export function FoldersVisual() {
  const gains = [
    "Your brand on every page",
    "A blog your team can edit",
    "Ready for Google and AI search",
  ] as const;
  const kept = [
    ["apps/saas", "Login, billing and teams"],
    ["apps/docs", "Help pages"],
    ["packages", "Database, emails and payments"],
  ] as const;

  return (
    <div
      aria-label="A supastarter project shown as folders. The website folder, apps/marketing, is replaced by Launch Template, with your brand, a blog and search set up. The folders for your app, your help pages and your database stay the same."
      role="img"
    >
      <div aria-hidden="true" className={styles.project}>
        <p className={styles.head}>Your supastarter project</p>

        <div className={styles.swap}>
          <p className={styles.old}>
            <code>apps/marketing</code>
            <span>Your old website</span>
          </p>
          <div className={styles.fresh}>
            <p>
              <CornerDownRightIcon />
              <b>Launch Template</b>
              <span>Your new website</span>
            </p>
            <ul>
              {gains.map((gain) => (
                <li key={gain}>
                  <i>
                    <CheckIcon />
                  </i>
                  {gain}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <ul className={styles.kept}>
          {kept.map(([folder, note]) => (
            <li key={folder}>
              <code>{folder}</code>
              <span>{note}</span>
              <b>Stays</b>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

/** Who can work on the website, and what each person does there. */
export function TeamVisual() {
  const people = [
    ["Marketing", "Writes blog posts"],
    ["Design", "Updates the brand guide"],
    ["Your agency", "Adds new pages"],
    ["Engineering", "Stays on your product"],
  ] as const;

  return (
    <div aria-hidden="true" className={panel.plate}>
      <p className={panel.plateHead}>Your website team (example)</p>
      <ul className={styles.people}>
        {people.map(([name, job]) => (
          <li key={name}>
            <i>{name.replace("Your ", "").charAt(0).toUpperCase()}</i>
            <b>{name}</b>
            <span>{job}</span>
          </li>
        ))}
      </ul>
      <p className={styles.total}>
        <span>Cost per person</span>
        <b>$0</b>
      </p>
    </div>
  );
}
