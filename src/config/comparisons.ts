/*
 * TEMPLATE_PLACEHOLDER_COMPARISON: a client site lists its own competitors.
 *
 * Competitor comparison pages that exist under /compare. This one list feeds
 * the hub, the switcher on each comparison page, the footer and the sitemap,
 * so add an entry only after its page exists. Page copy stays in the
 * route; see docs/recipes/comparisons.md.
 */

export type Comparison = {
  /** Competitor product name, spelled as the vendor spells it. */
  name: string;
  /** The explicit route: /compare/<competitor>. */
  href: `/compare/${string}`;
  /** One or two lines for the hub: the angle of the page. Never a referral. */
  summary: string;
};

export const compareHubPath = "/compare";

export const comparisons = [
  {
    name: "ShipFast",
    href: "/compare/shipfast",
    summary:
      "Get a free website with pages, a blog and SEO ready, plus a check before launch.",
  },
  {
    name: "MakerKit",
    href: "/compare/makerkit",
    summary:
      "Get a free website that needs no database, and let marketing change it without an engineer.",
  },
  {
    name: "supastarter",
    href: "/compare/supastarter",
    summary:
      "Get a free website your whole team can work on, and replace only one folder of your project.",
  },
] as const satisfies readonly Comparison[];
