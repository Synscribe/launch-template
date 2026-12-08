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

export const siteConfig = Object.freeze({
  name: "Launch Template",
  description:
    "Launch Template is a Next.js website foundation for developers and business owners building with Claude Code, Codex, or another AI coding tool.",
  url: env.siteUrl,
  locale: "en-SG",
  navigation: [
    { label: "Use Cases", href: "/uses" },
    { label: "Blog", href: "/blog" },
    { label: "Contact", href: "/contact" },
  ] satisfies NavigationItem[],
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
      links: [
        { label: "Route-based pages", href: "/#principles" },
        { label: "Launch priorities", href: "/#priorities" },
        { label: "Launch checklist", href: "/#checklist" },
        { label: "Project workflow", href: "/#workflow" },
      ],
    },
    {
      id: "company",
      label: "Company",
      links: [
        { label: "Blog", href: "/blog" },
        { label: "Contact", href: "/contact" },
      ],
    },
  ] satisfies readonly FooterNavigationGroup[],
});

export type SiteConfig = typeof siteConfig;
