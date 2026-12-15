import type { ChecklistItem, LaunchChecklist } from "../launch-checklist";

import { checkLandingPageCount } from "./landing-page-count";
import { checkInternalMailCredential } from "./internal-mail-credential";
import { checkLegalTemplateUnchanged } from "./legal-template-unchanged";
import { checkLlmsTxtReady } from "./llms-txt-ready";
import { checkNoTemplatePlaceholders } from "./no-template-placeholders";
import { checkOrganizationLogoReady } from "./organization-logo-ready";
import { checkSlugKeywordAlignment } from "./slug-keyword-alignment";
import { checkUniqueFeatureVisuals } from "./unique-feature-visuals";
import type { AutomatedCheck, AutomatedCheckResult } from "./types";
import { checkUseCaseSections } from "./use-case-sections";

export type { AutomatedCheckFinding, AutomatedCheckResult } from "./types";

export const AUTOMATED_CHECKS = {
  "internal-mail-credential": checkInternalMailCredential,
  "landing-page-count": checkLandingPageCount,
  "legal-template-unchanged": checkLegalTemplateUnchanged,
  "llms-txt-ready": checkLlmsTxtReady,
  "no-template-placeholders": checkNoTemplatePlaceholders,
  "organization-logo-ready": checkOrganizationLogoReady,
  "slug-keyword-alignment": checkSlugKeywordAlignment,
  "unique-feature-visuals": checkUniqueFeatureVisuals,
  "use-case-sections": checkUseCaseSections,
} satisfies Record<string, AutomatedCheck>;

export function isAutomatedCheckName(
  value: string,
): value is keyof typeof AUTOMATED_CHECKS {
  return value in AUTOMATED_CHECKS;
}

export async function runAutomatedCheck(
  item: ChecklistItem,
  cwd = process.cwd(),
): Promise<AutomatedCheckResult> {
  if (!item.check || !isAutomatedCheckName(item.check)) {
    throw new Error(
      `${item.id} references unknown automated check: ${item.check ?? "none"}`,
    );
  }

  const findings = await AUTOMATED_CHECKS[item.check](item, cwd);
  return {
    id: item.id,
    check: item.check,
    passed: findings.every((finding) => finding.severity === "warning"),
    findings,
  };
}

export async function runAutomatedChecks(
  checklist: LaunchChecklist,
  cwd = process.cwd(),
): Promise<AutomatedCheckResult[]> {
  const automatedItems = [...checklist.items, ...checklist.projectItems].filter(
    (item) => item.status === "auto",
  );
  return Promise.all(
    automatedItems.map((item) => runAutomatedCheck(item, cwd)),
  );
}

export function validateAutomatedChecks(checklist: LaunchChecklist): void {
  for (const item of [...checklist.items, ...checklist.projectItems]) {
    if (item.check && !isAutomatedCheckName(item.check)) {
      throw new Error(
        `${item.id} references unknown automated check: ${item.check}`,
      );
    }
  }
}
