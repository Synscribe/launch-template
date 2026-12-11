import { ArrowDownIcon, CheckIcon } from "lucide-react";

import panel from "../../_components/what-you-get.module.css";
import styles from "../makerkit.module.css";

/*
 * Visuals for the MakerKit comparison only. They are server-rendered, so every
 * label is in the HTML. Addresses are examples; /auth and /home are MakerKit's
 * default paths, checked with the other sources on the page.
 */

/** Two addresses: the website people find, and the app they sign in to. */
export function AddressesVisual() {
  const website = [
    ["/", "Homepage"],
    ["/uses", "A page per customer need"],
    ["/blog", "Articles"],
    ["/contact", "Enquiries"],
  ] as const;
  const app = [
    ["/auth", "Sign in"],
    ["/home", "Dashboard, teams and billing"],
  ] as const;

  return (
    <div
      aria-label="Two addresses side by side. yourstartup.com is your website, built with Launch Template: homepage, use case pages, blog and contact. Its Log in button leads to app.yourstartup.com, which stays on MakerKit with sign in, dashboard, teams and billing."
      role="img"
    >
      <div aria-hidden="true" className={styles.addresses}>
        <div className={styles.site}>
          <p className={styles.address}>
            <span>yourstartup.com</span>
            <b>Launch Template</b>
          </p>
          <ul>
            {website.map(([path, note]) => (
              <li key={path}>
                <i>
                  <CheckIcon />
                </i>
                <code>{path}</code>
                <span>{note}</span>
              </li>
            ))}
          </ul>
        </div>

        <p className={styles.login}>
          <b>
            Log in
            <ArrowDownIcon />
          </b>
        </p>

        <div className={styles.app}>
          <p className={styles.address}>
            <span>app.yourstartup.com</span>
            <b>Your MakerKit app</b>
          </p>
          <ul>
            {app.map(([path, note]) => (
              <li key={path}>
                <code>{path}</code>
                <span>{note}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

/** The live launch audit. The command is real; the results are examples. */
export function LaunchCheckVisual() {
  const results = [
    ["Every page has a title", true],
    ["Google can read the site", true],
    ["Contact form is on the page", true],
    ["Two pages need a description", false],
  ] as const;

  return (
    <div aria-hidden="true" className={styles.audit}>
      <code>pnpm launch:audit</code>
      <div className={panel.plate}>
        <p className={panel.plateHead}>Launch check (example)</p>
        <ul className={panel.checks}>
          {results.map(([name, done]) => (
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
