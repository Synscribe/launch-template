import { execFile } from "node:child_process";
import { readdir, readFile, stat } from "node:fs/promises";
import path from "node:path";
import { promisify } from "node:util";

import type { AutomatedCheckFinding, AutomatedCheck } from "./types";

const run = promisify(execFile);

// The mail account is a shared internal resource. Reusing it across sites we
// build and operate ourselves is allowed; it leaving internal control is not.
// The way it leaves is by being committed, so this check asks one question of
// the repository: could the credential travel with it?
const MAIL_KEYS = [
  "MAIL_USER",
  "MAIL_PASS",
  "MAIL_HOST",
  "MAIL_FROM",
  "CONTACT_TO_EMAIL",
] as const;

// Secrets, as opposed to routing values that are merely identifying.
const SECRET_KEYS = new Set(["MAIL_USER", "MAIL_PASS"]);

// Discovered under the whole tree, not just at the root: a repository often
// keeps the app in a subdirectory. Run against shire, whose site lives in
// site/, a root-only lookup found no values to hunt for and still reported
// clean — the strongest half of this check silently doing nothing.
// A plain .env counts too: it is where a launch keeps its values.
const LOCAL_ENV_FILE = /^\.env(?:(?:\.[a-z]+)?\.local)?$/;
const SKIP_DIRECTORIES = new Set([
  "node_modules",
  ".git",
  ".next",
  "dist",
  "build",
  "coverage",
]);

// The placeholders docs/recipes/contact.md documents. A tracked file may hold
// these and nothing else.
const PLACEHOLDER =
  /^(?:\.{3}|)$|example\.com|smtp\.example\.com|reviewed-recipient/i;

const SHAPES: { name: string; pattern: RegExp }[] = [
  { name: "AWS access key id", pattern: /\bAKIA[0-9A-Z]{16}\b/ },
  {
    name: "SES SMTP endpoint",
    pattern: /\bemail-smtp\.[a-z0-9-]+\.amazonaws\.com\b/,
  },
  // A mail password assigned a value that is not the documented placeholder.
  {
    name: "assigned MAIL_PASS",
    pattern: /MAIL_PASS\s*[:=]\s*["']?(?!\.{3}|["']|\s*$)[^\s"']{6,}/,
  },
];

// Text files only: a finding has to name a line a person can go and read.
const SCANNABLE =
  /(?:\.(?:ts|tsx|js|jsx|mjs|cjs|json|md|mdx|txt|css|scss|svg|ya?ml|toml|sh|env|example)|^\.env[^/]*|Dockerfile|Procfile)$/i;

function mask(value: string): string {
  if (value.length <= 4) return "****";
  return `${value.slice(0, 4)}${"*".repeat(Math.min(value.length - 4, 8))}`;
}

function parseEnv(contents: string): Map<string, string> {
  const values = new Map<string, string>();
  for (const line of contents.split("\n")) {
    const match = /^\s*(?:export\s+)?([A-Z0-9_]+)\s*=\s*(.*)$/.exec(line);
    if (!match) continue;
    const [, key, raw] = match;
    const value = raw
      .trim()
      .replace(/\s+#.*$/, "")
      .replace(/^["']|["']$/g, "");
    if (value) values.set(key, value);
  }
  return values;
}

async function exists(target: string): Promise<boolean> {
  try {
    await stat(target);
    return true;
  } catch {
    return false;
  }
}

async function trackedFiles(cwd: string): Promise<string[] | null> {
  try {
    const { stdout } = await run("git", ["ls-files", "-z"], {
      cwd,
      maxBuffer: 32 * 1024 * 1024,
    });
    return stdout.split("\0").filter(Boolean);
  } catch {
    return null;
  }
}

async function localEnvFiles(cwd: string, depth = 4): Promise<string[]> {
  const found: string[] = [];

  async function walk(relative: string, remaining: number): Promise<void> {
    let entries;
    try {
      entries = await readdir(path.join(cwd, relative), {
        withFileTypes: true,
      });
    } catch {
      return;
    }
    for (const entry of entries) {
      const next = relative ? path.join(relative, entry.name) : entry.name;
      if (entry.isDirectory()) {
        if (remaining > 0 && !SKIP_DIRECTORIES.has(entry.name)) {
          await walk(next, remaining - 1);
        }
      } else if (LOCAL_ENV_FILE.test(entry.name)) {
        found.push(next);
      }
    }
  }

  await walk("", depth);
  return found;
}

async function isIgnored(cwd: string, target: string): Promise<boolean> {
  try {
    await run("git", ["check-ignore", "-q", "--", target], { cwd });
    return true;
  } catch {
    return false;
  }
}

export const checkInternalMailCredential: AutomatedCheck = async (
  _item,
  cwd,
): Promise<AutomatedCheckFinding[]> => {
  const findings: AutomatedCheckFinding[] = [];

  const tracked = await trackedFiles(cwd);
  if (tracked === null) {
    findings.push({
      subject: cwd,
      message:
        "Not a git repository, so the credential cannot be proven uncommitted. " +
        "This check reports on tracked files and has examined none.",
    });
    return findings;
  }

  // Values to hunt for, taken from the live environment and from the local env
  // files that hold them. Reading them here is what makes the scan a real
  // search for this key rather than a guess at what a key looks like.
  const live = new Map<string, string>();
  for (const key of MAIL_KEYS) {
    const fromProcess = process.env[key];
    if (fromProcess) live.set(key, fromProcess);
  }
  for (const file of await localEnvFiles(cwd)) {
    const absolute = path.join(cwd, file);
    const values = parseEnv(await readFile(absolute, "utf8"));
    const holdsMail = [...values.keys()].some((key) =>
      (MAIL_KEYS as readonly string[]).includes(key),
    );
    // A local env file holding the credential must be ignored, or the next
    // `git add -A` commits it.
    if (holdsMail && !(await isIgnored(cwd, file))) {
      findings.push({
        subject: file,
        message:
          `${file} is not git-ignored. It holds mail credentials, so the next ` +
          "commit that stages everything would publish them.",
      });
    }
    for (const [key, value] of values) {
      if ((MAIL_KEYS as readonly string[]).includes(key)) live.set(key, value);
    }
  }

  const hunted = [...live.entries()].filter(
    ([, value]) => value.length >= 8 && !PLACEHOLDER.test(value),
  );

  // A project with mail delivery wired up has a credential somewhere. If none
  // of it is visible here, the search for the live value in tracked files did
  // not happen, and only the shape patterns ran — say so rather than returning
  // a clean result built on half a check.
  if (
    hunted.length === 0 &&
    tracked.some((file) =>
      /(?:^|\/)(?:contact-delivery\.ts|api\/contact\/route\.ts)$/.test(file),
    )
  ) {
    findings.push({
      subject: "mail configuration",
      message:
        "This project has contact delivery code but no mail values in the " +
        "environment or in any .env or .env*.local under the tree, so the scan for the " +
        "live credential in tracked files did not run. Only credential shapes " +
        "were checked.",
    });
  }

  const scannable = tracked.filter((file) => SCANNABLE.test(file));
  let scanned = 0;

  for (const file of scannable) {
    let contents: string;
    try {
      contents = await readFile(path.join(cwd, file), "utf8");
    } catch {
      continue; // deleted from the working tree but still in the index
    }
    scanned += 1;

    for (const [key, value] of hunted) {
      if (!contents.includes(value)) continue;
      findings.push({
        subject: file,
        message:
          `Tracked file contains the live ${key} value (${mask(value)}). ` +
          (SECRET_KEYS.has(key)
            ? "Committing it takes the shared internal credential outside internal control."
            : "Move it to a local env file or deployment variable."),
      });
    }

    for (const shape of SHAPES) {
      const match = shape.pattern.exec(contents);
      if (!match) continue;
      findings.push({
        subject: file,
        message:
          `Tracked file contains what looks like a ${shape.name} ` +
          `(${mask(match[0])}). Credentials belong in a local env file or a ` +
          "deployment variable, never in the repository.",
      });
    }
  }

  // A scan of nothing is not a clean scan. Four gates in the sibling design
  // harness were reporting approval over zero input before this rule went in.
  if (scanned === 0) {
    findings.push({
      subject: cwd,
      message:
        `Examined 0 of ${tracked.length} tracked files, so nothing here says ` +
        "the credential is uncommitted.",
    });
  }

  const example = path.join(cwd, ".env.example");
  if (await exists(example)) {
    for (const [key, value] of parseEnv(await readFile(example, "utf8"))) {
      if (!(MAIL_KEYS as readonly string[]).includes(key)) continue;
      if (PLACEHOLDER.test(value)) continue;
      findings.push({
        subject: ".env.example",
        message:
          `${key} carries a real-looking value (${mask(value)}). ` +
          ".env.example is tracked and shipped; it documents shape only.",
      });
    }
  }

  return findings;
};
