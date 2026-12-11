import { CheckIcon } from "lucide-react";

import shared from "../../_components/comparison.module.css";
import panel from "../../_components/what-you-get.module.css";
import styles from "../shipfast.module.css";

/*
 * Visuals for the ShipFast comparison only. They are server-rendered and use
 * CSS animation, so every label is in the HTML and the finished state shows
 * without JavaScript or when reduced motion is requested. Every path, command
 * and file name is real; URLs and domains are examples.
 */

const website = [
  { name: "Homepage, pages and blog", note: "Ready to edit" },
  { name: "Old links", note: "Sent to the right new page" },
  { name: "Google and AI search", note: "The basics are set up" },
  { name: "Launch check", note: "Shows what to fix first" },
] as const;

const FIRST_STOP_ROW = 3;
const LOGIN_ROW = FIRST_STOP_ROW + website.length;

/**
 * The login line. The website a visitor sees before signing in sits above the
 * Log in button, and it is the part Launch Template finishes. The app sits
 * below, quiet, because it is the reader's own and is not part of the product.
 */
export function LoginLine() {
  return (
    <div
      aria-label="A website card split by its Log in button. Launch Template covers the website: pages and blog, old links, Google and AI search basics, and a launch check. Below the button is your app, which can stay on ShipFast or use any other tools."
      role="img"
    >
      <div aria-hidden="true" className={styles.line}>
        <p className={styles.chrome}>
          <i />
          <i />
          <i />
          <span>yourstartup.com</span>
          <b>Live</b>
        </p>

        <p className={styles.lineHead}>
          <span>Your website</span>
          <b>Launch Template</b>
        </p>

        <span
          className={styles.rail}
          style={{ gridRow: `${FIRST_STOP_ROW} / ${LOGIN_ROW + 1}` }}
        />

        {website.map((stop, index) => (
          <div
            className={styles.stop}
            key={stop.name}
            style={{ gridRow: FIRST_STOP_ROW + index }}
          >
            <span className={styles.tick}>
              <CheckIcon />
            </span>
            <p>
              <b>{stop.name}</b>
              <span>{stop.note}</span>
            </p>
          </div>
        ))}

        <span
          className={styles.appGround}
          style={{ gridRow: `${LOGIN_ROW} / ${LOGIN_ROW + 2}` }}
        />

        <p className={styles.login} style={{ gridRow: LOGIN_ROW }}>
          <b>Log in</b>
        </p>

        <div className={styles.app} style={{ gridRow: LOGIN_ROW + 1 }}>
          <span className={styles.appDot} />
          <p>
            <span>Your app</span>
            <b>Keep your ShipFast app</b>
            <span>Or build with any tools you like.</span>
          </p>
        </div>
      </div>
    </div>
  );
}

/** Routes that ship in src/app, with what each is for. */
export function SitePagesVisual() {
  const pages = [
    ["/", "Explain what you do"],
    ["/uses", "A page for each customer need"],
    ["/blog", "Answer what people search for"],
    ["/compare", "Help buyers choose you"],
    ["/contact", "Turn visitors into leads"],
  ] as const;

  return (
    <div aria-hidden="true" className={panel.plate}>
      <p className={panel.plateHead}>yourstartup.com</p>
      <ul className={shared.fileList}>
        {pages.map(([path, note]) => (
          <li key={path}>
            <code>{path}</code>
            <span>{note}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
