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
    "Launch Template is a free Next.js website template that helps founders use AI agents to build, migrate, optimize, and maintain a production website.",
  url: env.siteUrl,
  locale: "en-SG",
  primaryAction: {
    label: "Use the free template",
    href: "https://github.com/Synscribe/launch-template",
  },
  navigation: [
    { label: "How it works", href: "/#how-it-works" },
    { label: "Compare", href: "/#compare" },
    { label: "Pricing", href: "/#pricing" },
    { label: "Blog", href: "/blog" },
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
        { label: "Agent-ready structure", href: "/#solution" },
        { label: "Migration workflow", href: "/#how-it-works" },
        { label: "Launch outcomes", href: "/#outcomes" },
        { label: "Compare approaches", href: "/#compare" },
      ],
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
