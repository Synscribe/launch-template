import { CheckIcon } from "lucide-react";

import styles from "../home.module.css";

/*
 * Homepage-only illustrations. They are server-rendered and animated with CSS,
 * so every label is in the HTML and the finished state shows without
 * JavaScript or when reduced motion is requested. The page copy beside each
 * visual carries the meaning; the visuals only demonstrate it.
 */

function Tick({ className = "" }: { className?: string }) {
  return (
    <span className={`${styles.tick} ${className}`}>
      <CheckIcon aria-hidden="true" />
    </span>
  );
}

/** A prompt to the agent turns into a finished website in a browser. */
export function HeroDemo() {
  return (
    <div
      className={styles.demo}
      role="img"
      aria-label="A founder asks Claude to clone their website into the template. The finished website appears in a browser, readable by Google and AI."
    >
      <div className={styles.browser}>
        <div className={styles.browserBar}>
          <span className={styles.dots}>
            <i />
            <i />
            <i />
          </span>
          <span className={styles.url}>yourstartup.com</span>
          <span className={styles.live}>Live</span>
        </div>
        <div className={styles.site}>
          <div className={`${styles.siteNav} ${styles.build1}`}>
            <span className={styles.siteLogo} />
            <span className={styles.siteName}>Your startup</span>
            <span className={styles.siteLinks}>
              <i />
              <i />
              <i />
            </span>
            <span className={styles.siteButton} />
          </div>
          <p className={`${styles.siteTitle} ${styles.build2}`}>
            Your brand. Your pages. Your code.
          </p>
          <div className={`${styles.siteLines} ${styles.build3}`}>
            <i />
            <i />
          </div>
          <div className={`${styles.siteCards} ${styles.build4}`}>
            <span />
            <span />
            <span />
          </div>
        </div>
      </div>

      <ul className={`${styles.readChips} ${styles.build5}`}>
        <li>
          <Tick /> Google can read it
        </li>
        <li>
          <Tick /> AI can read it
        </li>
        <li>
          <Tick /> Claude &amp; Codex can update it
        </li>
      </ul>

      <div className={styles.prompt}>
        <p className={styles.promptHead}>
          <span className={styles.promptDot} />
          Claude Code
        </p>
        <p className={styles.promptLine}>
          <span className={styles.caret}>&gt;</span>
          <span className={styles.typed}>
            Clone yourstartup.com into this template
          </span>
        </p>
        <ul className={styles.promptSteps}>
          <li className={styles.step1}>
            <Tick /> Pages and URLs mapped
          </li>
          <li className={styles.step2}>
            <Tick /> Homepage matches the original
          </li>
          <li className={styles.step3}>
            <Tick /> Launch audit passed
          </li>
        </ul>
      </div>
    </div>
  );
}

/** The files an agent reads to know where things go. All paths exist in the repo. */
export function RepoVisual() {
  const files = [
    ["AGENTS.md", "Claude reads this first"],
    ["src/app/(marketing)/page.tsx", ""],
    ["src/app/blog/", ""],
    ["docs/launch/checklist.json", ""],
  ] as const;

  return (
    <div className={styles.plate} aria-hidden="true">
      <p className={styles.plateHead}>my-site/</p>
      <ul className={styles.fileList}>
        {files.map(([path, note]) => (
          <li key={path}>
            <code>{path}</code>
            {note ? <span>{note}</span> : null}
          </li>
        ))}
      </ul>
    </div>
  );
}

/** What search engines and AI agents are served. */
export function ReadableVisual() {
  const outputs = [
    "/sitemap.xml",
    "/robots.txt",
    "/llms.txt",
    "/pricing.md",
    "JSON-LD",
  ] as const;

  return (
    <div className={styles.plate} aria-hidden="true">
      <p className={styles.plateHead}>yourstartup.com</p>
      <ul className={styles.chipCloud}>
        {outputs.map((output) => (
          <li key={output}>
            <Tick />
            <code>{output}</code>
          </li>
        ))}
      </ul>
    </div>
  );
}

function MiniSite({ label }: { label: string }) {
  return (
    <div className={styles.miniSite}>
      <p>{label}</p>
      <div>
        <i className={styles.miniNav} />
        <i className={styles.miniTitle} />
        <i className={styles.miniLine} />
        <span className={styles.miniCards}>
          <i />
          <i />
          <i />
        </span>
      </div>
    </div>
  );
}

/** The current site and the rebuilt site, compared side by side. */
export function CloneVisual() {
  return (
    <div className={`${styles.plate} ${styles.clonePlate}`} aria-hidden="true">
      <MiniSite label="Current site" />
      <span className={styles.cloneMatch}>
        <Tick />
      </span>
      <MiniSite label="New site" />
    </div>
  );
}

/** Real checklist items from docs/launch/checklist.json. */
export function ChecklistVisual() {
  const checks = [
    ["SEO-01", "Production can be crawled and indexed", true],
    ["ROUTE-01", "Every internal destination works", true],
    ["OPS-01", "The launch has a rollback path", false],
  ] as const;

  return (
    <div className={styles.plate} aria-hidden="true">
      <p className={styles.plateHead}>docs/launch/checklist.json</p>
      <ul className={styles.checkList}>
        {checks.map(([id, title, done]) => (
          <li key={id} data-done={done}>
            {done ? <Tick /> : <span className={styles.todo} />}
            <code>{id}</code>
            <span>{title}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

type TerminalLine =
  /** A "|" in a command marks a preferred line-break point on narrow screens. */
  | { kind: "command"; text: string }
  | { kind: "prompt"; text: string }
  | { kind: "or" }
  | { kind: "pass" | "fail"; id: string; text: string }
  | { kind: "note"; text: string };

/** A terminal showing the real commands and prompts for one workflow step. */
export function Terminal({
  title,
  lines,
}: {
  title: string;
  lines: readonly TerminalLine[];
}) {
  return (
    <div className={styles.terminal}>
      <p className={styles.terminalHead}>
        <span className={styles.dots}>
          <i />
          <i />
          <i />
        </span>
        {title}
      </p>
      <div className={styles.terminalBody}>
        {lines.map((line, index) => {
          switch (line.kind) {
            case "command":
              return (
                <p className={styles.command} key={index}>
                  <span>$</span>
                  <code>
                    {line.text.split("|").map((part, partIndex) => (
                      <span key={partIndex}>
                        {partIndex > 0 ? <wbr /> : null}
                        {part}
                      </span>
                    ))}
                  </code>
                </p>
              );
            case "prompt":
              return (
                <p className={styles.say} key={index}>
                  <span>&gt;</span>
                  {line.text}
                </p>
              );
            case "or":
              return (
                <p className={styles.or} key={index}>
                  or
                </p>
              );
            case "note":
              return (
                <p className={styles.note} key={index}>
                  {line.text}
                </p>
              );
            default:
              return (
                <p className={styles.result} data-level={line.kind} key={index}>
                  <b>{line.kind === "pass" ? "PASS" : "FAIL"}</b>
                  <span>{line.id}</span>
                  <span>{line.text}</span>
                </p>
              );
          }
        })}
      </div>
    </div>
  );
}

export type { TerminalLine };
