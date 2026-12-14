import { mkdir, mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";

import { afterEach, describe, expect, it } from "vitest";

import { runAutomatedCheck } from "../../checks";
import {
  LEGAL_TEMPLATE_PASSAGES,
  checkLegalTemplateUnchanged,
} from "../../checks/legal-template-unchanged";
import type { ChecklistItem } from "../../launch-checklist";

const temporaryDirectories: string[] = [];
const PRIVACY = "src/app/privacy/page.tsx";
const TERMS = "src/app/terms/page.tsx";

async function project(files: Record<string, string>): Promise<string> {
  const cwd = await mkdtemp(path.join(tmpdir(), "legal-check-"));
  temporaryDirectories.push(cwd);
  for (const [file, content] of Object.entries(files)) {
    await mkdir(path.join(cwd, path.dirname(file)), { recursive: true });
    await writeFile(path.join(cwd, file), content);
  }
  return cwd;
}

const item: ChecklistItem = {
  id: "LEGAL-02",
  title: "legal pages no longer use the template wording",
  priority: "P0",
  group: "every site",
  status: "auto",
  files: [PRIVACY, TERMS],
  check: "legal-template-unchanged",
  details: [],
};

const { name: packageName } = JSON.parse(
  await readFile("package.json", "utf8"),
) as { name: string };

describe("legal template wording check", () => {
  afterEach(async () => {
    await Promise.all(
      temporaryDirectories
        .splice(0)
        .map((directory) => rm(directory, { recursive: true, force: true })),
    );
  });

  // Client projects rewrite these pages, so this only guards the template.
  it.runIf(packageName === "next-launch-template")(
    "recognizes every sample passage in the shipped pages",
    async () => {
      const findings = await checkLegalTemplateUnchanged(item, process.cwd());

      expect(findings.map((finding) => finding.subject)).toEqual([
        PRIVACY,
        TERMS,
      ]);
      for (const finding of findings) {
        const total = LEGAL_TEMPLATE_PASSAGES[finding.subject].length;
        expect(finding.message).toContain(`${total} of ${total}`);
      }
    },
  );

  it("warns without failing when one reformatted passage remains", async () => {
    const cwd = await project({
      [PRIVACY]: "<p>Reviewed client policy.</p>",
      [TERMS]: `<p>
        Payments are <strong>non-refundable</strong> unless the law
        requires a refund or we have agreed otherwise.
      </p>`,
    });

    const result = await runAutomatedCheck(item, cwd);

    expect(result.passed).toBe(true);
    expect(result.findings).toHaveLength(1);
    expect(result.findings[0]).toMatchObject({
      subject: TERMS,
      severity: "warning",
    });
    expect(result.findings[0].message).toMatch(/LEGAL RISK.*1 of 8/);
  });

  it("stays quiet for rewritten or removed pages", async () => {
    const cwd = await project({ [PRIVACY]: "<p>Reviewed client policy.</p>" });

    await expect(checkLegalTemplateUnchanged(item, cwd)).resolves.toEqual([]);
  });
});
