import type { ChecklistItem } from "../launch-checklist";

export type AutomatedCheckFinding = {
  subject: string;
  message: string;
  /** A warning is always reported but never fails the check. */
  severity?: "warning";
};

export type AutomatedCheckResult = {
  id: string;
  check: string;
  passed: boolean;
  findings: AutomatedCheckFinding[];
};

export type AutomatedCheck = (
  item: ChecklistItem,
  cwd: string,
) => Promise<AutomatedCheckFinding[]>;
