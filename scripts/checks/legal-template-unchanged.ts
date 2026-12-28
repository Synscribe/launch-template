import { readFile } from "node:fs/promises";
import path from "node:path";

import type { ChecklistItem } from "../launch-checklist";
import type { AutomatedCheckFinding } from "./types";

/**
 * Distinctive passages from the legal pages this template ships. Update them
 * when the default wording changes. They let the check spot template wording
 * even after a client edits, reformats or moves parts of a page.
 */
export const LEGAL_TEMPLATE_PASSAGES: Readonly<
  Record<string, readonly string[]>
> = {
  "src/app/privacy/page.tsx": [
    "When you use our contact form, we collect your name, email address and message, plus your company and website if you add them.",
    "This is saved in your browser and sent to us only if you submit our contact form.",
    "We use cookies and similar browser storage to run our website, remember useful information, keep our services secure and understand how people use them.",
    "we need the information to perform a contract with you, you have given consent, we have a legitimate interest that your rights do not override, or we must comply with the law.",
    "With service providers that help us run our business, such as hosting, email, analytics, payment, customer support and security providers.",
    "We keep personal information for as long as we need it for the purposes in this policy, including to provide our services, resolve disputes, keep business records and meet legal obligations.",
    "No website or storage system is completely secure, so we cannot guarantee that information will never be accessed, lost or changed without permission.",
    "We may need to confirm your identity before we act on it. We will not treat you unfairly for using your rights.",
  ],
  "src/app/terms/page.tsx": [
    "If you use our services for an organization, you confirm that you have authority to accept these terms for it",
    "You are responsible for activity under your account, unless it results from our failure to take reasonable care.",
    "You give us permission to host, copy, process and display it only as needed to provide, secure and support the services, and to comply with the law.",
    "Subscriptions are billed in advance and renew for the same length of time until you cancel.",
    "Payments are non-refundable unless the law requires a refund or we have agreed otherwise.",
    "our total liability for all claims relating to our website or services is limited to the amount you paid us for them in the 12 months before the event that led to the claim.",
    "you agree to cover the losses and reasonable legal costs we face when a third party makes a claim against us",
    "These terms are governed by the laws of the place where our business is legally established",
  ],
};

/** Ignore case, punctuation, markup and line wrapping when comparing. */
function words(value: string): string {
  return value
    .replace(/<[^<>]*>/g, " ")
    .replace(/&(?:apos|rsquo|#39);|['’]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

export async function checkLegalTemplateUnchanged(
  _item: ChecklistItem,
  cwd: string,
): Promise<AutomatedCheckFinding[]> {
  const findings: AutomatedCheckFinding[] = [];

  for (const [file, passages] of Object.entries(LEGAL_TEMPLATE_PASSAGES)) {
    let content: string;
    try {
      content = words(await readFile(path.resolve(cwd, file), "utf8"));
    } catch (error) {
      // A removed page cannot still hold the template wording.
      if ((error as NodeJS.ErrnoException).code === "ENOENT") continue;
      throw error;
    }

    const matched = passages.filter((passage) =>
      content.includes(words(passage)),
    ).length;
    if (matched === 0) continue;

    findings.push({
      subject: file,
      severity: "warning",
      message: `LEGAL RISK: this page still uses the template's generic wording (${matched} of ${passages.length} sample passages match). It is not legal advice, no lawyer has reviewed it for this company, and it may make promises the company does not keep. Have the company's own lawyer review it before launch. The company publishes it at its own risk.`,
    });
  }

  return findings;
}
