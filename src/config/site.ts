import { compareHubPath, comparisons } from "./comparisons";
import { env } from "./env";

export type NavigationItem = {
  label: string;
  href: string;
};

export type FooterNavigationGroup = {
  id: string;
  label: string;
  href?: string;
  links: readonly NavigationItem[];
};

const siteName = "Launch Template";

/**
 * TEMPLATE_PLACEHOLDER_NAVIGATION: a client site lists its own features here and
 * its own footer links below.
 *
 * Listed in the header menu and the footer. Point each one at its own page once
 * the site has feature pages.
 */
const features = [
  {
    label: "Easy for AI to update",
    description: "Claude and Codex know their way around",
    href: "/#easy-updates",
  },
  {
    label: "Google and AI search",
    description: "Every page is ready to be found and read",
    href: "/#search-ready",
  },
  {
    label: "Your own brand",
    description: "Clone your site or pick a design you like",
    href: "/#your-brand",
  },
  {
    label: "Launch checklist",
    description: "See what to fix before you go live",
    href: "/#launch-checklist",
  },
] as const;

export const siteConfig = Object.freeze({
  name: siteName,
  description:
    "Launch Template is a free AI website template for founders who want Claude or Codex to build, clone, and launch their Next.js website.",
  url: env.siteUrl,
  locale: "en-SG",
  primaryAction: {
    label: "Use the free template",
    href: "https://github.com/Synscribe/launch-template",
  },
  features,
  footerNavigation: [
    {
      id: "use-cases",
      label: "Use Cases",
      href: "/uses",
      links: [
        { label: "Website migrations", href: "/uses/website-migrations" },
        {
          label: "SaaS website rebuilds",
          href: "/uses/saas-website-rebuilds",
        },
        { label: "Startup launches", href: "/uses/startup-launches" },
        { label: "SEO landing pages", href: "/uses/seo-landing-pages" },
      ],
    },
    {
      id: "features",
      label: "Features",
      links: features,
    },
    {
      id: "compare",
      label: "Compare",
      href: compareHubPath,
      links: comparisons.map((comparison) => ({
        label: `${comparison.name} Alternative`,
        href: comparison.href,
      })),
    },
    {
      id: "company",
      label: "Company",
      links: [
        { label: "Pricing", href: "/#pricing" },
        { label: "Blog", href: "/blog" },
        { label: "Contact", href: "/contact" },
      ],
    },
  ] satisfies readonly FooterNavigationGroup[],
});

export type SiteConfig = typeof siteConfig;
