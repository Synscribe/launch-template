import { execFile } from "node:child_process";
import { mkdir, mkdtemp, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { promisify } from "node:util";

import { afterEach, describe, expect, it } from "vitest";

import { checkInternalMailCredential } from "../../checks/internal-mail-credential";
import type { ChecklistItem } from "../../launch-checklist";

const run = promisify(execFile);
const temporaryDirectories: string[] = [];

// A credential-shaped string that is not a real key. The real format is AKIA
// plus exactly 16 characters, and the check matches that exactly — a fixture
// one character long failed here, which is the pattern being strict, not wrong.
// Each shape is built from parts, because the check also scans this file and
// would otherwise report its own fixtures on every site.
const ACCESS_KEY = ["AKIA", "FIXTUREKEY123456"].join("");
const PASSWORD = "fixture-mail-password-value";
const PASS_KEY = ["MAIL", "PASS"].join("_");
const SES_HOST = ["email-smtp", "ap-southeast-1", "amazonaws", "com"].join(".");

async function repository(): Promise<string> {
  const directory = await mkdtemp(path.join(tmpdir(), "launch-mail-"));
  temporaryDirectories.push(directory);
  await run("git", ["init", "-q"], { cwd: directory });
  await writeFile(path.join(directory, ".gitignore"), ".env*.local\n");
  await run("git", ["add", "-A"], { cwd: directory });
  return directory;
}

async function track(cwd: string, file: string, body: string): Promise<void> {
  await writeFile(path.join(cwd, file), body);
  await run("git", ["add", "--", file], { cwd });
}

const item: ChecklistItem = {
  id: "SEC-02",
  title: "the shared mail credential stays internal",
  priority: "P0",
  group: "every site",
  status: "auto",
  files: [".env.example"],
  check: "internal-mail-credential",
  details: [],
};

describe("internal mail credential check", () => {
  afterEach(async () => {
    await Promise.all(
      temporaryDirectories
        .splice(0)
        .map((directory) => rm(directory, { recursive: true, force: true })),
    );
  });

  it("passes when the credential is only in an ignored local env file", async () => {
    const cwd = await repository();
    await writeFile(
      path.join(cwd, ".env.local"),
      `MAIL_HOST="${SES_HOST}"\nMAIL_USER="${ACCESS_KEY}"\n${PASS_KEY}="${PASSWORD}"\n`,
    );
    await track(
      cwd,
      ".env.example",
      'MAIL_HOST="smtp.example.com"\nMAIL_USER="..."\nMAIL_PASS="..."\nCONTACT_TO_EMAIL="reviewed-recipient@example.com"\n',
    );
    await track(
      cwd,
      "src.ts",
      "export const delivery = process.env.MAIL_USER;\n",
    );

    expect(await checkInternalMailCredential(item, cwd)).toEqual([]);
  });

  it("finds the live credential committed to a tracked file", async () => {
    const cwd = await repository();
    await writeFile(
      path.join(cwd, ".env.local"),
      `${PASS_KEY}="${PASSWORD}"\n`,
    );
    await track(cwd, "deploy.md", `Set MAIL_PASS to ${PASSWORD} in Vercel.\n`);

    const findings = await checkInternalMailCredential(item, cwd);
    expect(findings).toHaveLength(1);
    expect(findings[0].subject).toBe("deploy.md");
    expect(findings[0].message).toContain("live MAIL_PASS value");
    expect(findings[0].message).toContain("outside internal control");
    // The report must not repeat the leak it is reporting.
    expect(findings[0].message).not.toContain(PASSWORD);
  });

  it("reads the live value from a plain .env file", async () => {
    const cwd = await repository();
    await writeFile(path.join(cwd, ".gitignore"), ".env\n");
    await writeFile(path.join(cwd, ".env"), `${PASS_KEY}="${PASSWORD}"\n`);
    await track(cwd, "deploy.md", `The password is ${PASSWORD}.\n`);

    const findings = await checkInternalMailCredential(item, cwd);
    expect(findings.map((finding) => finding.subject)).toEqual(["deploy.md"]);
  });

  it("does not report its own fixtures", async () => {
    const findings = await checkInternalMailCredential(item, process.cwd());
    expect(
      findings.filter((finding) => finding.subject.startsWith("scripts/")),
    ).toEqual([]);
  });

  it("finds a credential shape even with no live value to compare against", async () => {
    const cwd = await repository();
    await track(cwd, "notes.md", `MAIL_USER=${ACCESS_KEY}\n`);

    const findings = await checkInternalMailCredential(item, cwd);
    const messages = findings.map((finding) => finding.message).join(" ");
    expect(messages).toContain("AWS access key id");
    expect(messages).not.toContain(ACCESS_KEY);
  });

  it("fails when a local env file holding the credential is not ignored", async () => {
    const cwd = await mkdtemp(path.join(tmpdir(), "launch-mail-"));
    temporaryDirectories.push(cwd);
    await run("git", ["init", "-q"], { cwd });
    await track(cwd, "readme.md", "# site\n");
    await writeFile(
      path.join(cwd, ".env.local"),
      `${PASS_KEY}="${PASSWORD}"\n`,
    );

    const findings = await checkInternalMailCredential(item, cwd);
    expect(findings.some((f) => f.subject === ".env.local")).toBe(true);
    expect(findings.some((f) => f.message.includes("not git-ignored"))).toBe(
      true,
    );
  });

  it("rejects a real-looking value in the tracked .env.example", async () => {
    const cwd = await repository();
    await track(
      cwd,
      ".env.example",
      'CONTACT_TO_EMAIL="raymond@realcompany.com"\nMAIL_USER="..."\n',
    );

    const findings = await checkInternalMailCredential(item, cwd);
    expect(findings.some((f) => f.subject === ".env.example")).toBe(true);
    expect(
      findings.some((f) => f.message.includes("documents shape only")),
    ).toBe(true);
  });

  it("finds the credential when the app lives in a subdirectory", async () => {
    const cwd = await repository();
    await mkdir(path.join(cwd, "site"), { recursive: true });
    await writeFile(
      path.join(cwd, "site", ".env.local"),
      `${PASS_KEY}="${PASSWORD}"\n`,
    );
    await track(cwd, "site/deploy.md", `MAIL_PASS is ${PASSWORD}\n`);

    // Run against shire, whose site is in site/, a root-only lookup for the
    // env file found no values and reported clean.
    const findings = await checkInternalMailCredential(item, cwd);
    expect(findings.some((f) => f.subject === "site/deploy.md")).toBe(true);
  });

  it("reports when delivery code exists but no values are visible", async () => {
    const cwd = await repository();
    await mkdir(path.join(cwd, "src", "lib"), { recursive: true });
    await track(cwd, "src/lib/contact-delivery.ts", "export const send = 1;\n");

    const findings = await checkInternalMailCredential(item, cwd);
    expect(findings).toHaveLength(1);
    expect(findings[0].message).toContain("did not run");
  });

  it("reports rather than passes when it examined nothing", async () => {
    const cwd = await mkdtemp(path.join(tmpdir(), "launch-mail-"));
    temporaryDirectories.push(cwd);
    await run("git", ["init", "-q"], { cwd });

    const findings = await checkInternalMailCredential(item, cwd);
    expect(findings).toHaveLength(1);
    expect(findings[0].message).toContain("Examined 0 of 0 tracked files");
  });

  it("reports rather than passes outside a git repository", async () => {
    const cwd = await mkdtemp(path.join(tmpdir(), "launch-mail-"));
    temporaryDirectories.push(cwd);

    const findings = await checkInternalMailCredential(item, cwd);
    expect(findings).toHaveLength(1);
    expect(findings[0].message).toContain("Not a git repository");
  });
});
