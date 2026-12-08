import type { AutomatedCheckFinding } from "./types";
import { KEYWORDS_JSON_PATH } from "../launch-keywords";

export const USE_CASES_DIRECTORY = "src/content/use-cases";
const ROUTE_PREFIX = "/uses/";

// One rule for turning a keyword route into a page slug, so every check agrees.
export function slugFromRoute(route: string): string | null {
  const trimmed = route.replace(/\/+$/, "");
  if (!trimmed.startsWith(ROUTE_PREFIX)) return null;
  const slug = trimmed.slice(ROUTE_PREFIX.length);
  return slug && !slug.includes("/") && slug !== "groups" ? slug : null;
}

export function missingKeywordMapFinding(): AutomatedCheckFinding {
  return {
    subject: KEYWORDS_JSON_PATH,
    message:
      "The keyword-to-page map is missing. The launch skill drafts it for you to confirm.",
  };
}

export function missingPageFinding(entry: {
  keyword: string;
  route: string;
}): AutomatedCheckFinding {
  return {
    subject: entry.route,
    message: `The keyword "${entry.keyword}" points at a page that does not exist. Create the page or fix the route.`,
  };
}
