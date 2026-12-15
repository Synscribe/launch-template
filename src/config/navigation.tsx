import {
  ArrowRightLeftIcon,
  BotIcon,
  ClipboardCheckIcon,
  LayoutDashboardIcon,
  PaletteIcon,
  RocketIcon,
  SearchCheckIcon,
  SearchIcon,
} from "lucide-react";
import type { ReactNode } from "react";

import { getGroupedUseCases } from "@/lib/use-cases";

import { siteConfig } from "./site";

export type MenuLink = {
  href: string;
  label: string;
  /** A few words on what the reader finds there. */
  description: string;
  /** Icon or thumbnail. Shown only when every link in the menu has one. */
  media?: ReactNode;
};

export type NavigationMenu = {
  /** One sentence that helps a first-time visitor choose. */
  introduction: string;
  overview: { href: string; label: string };
  groups: readonly { label?: string; links: readonly MenuLink[] }[];
};

export type HeaderItem = {
  href: string;
  label: string;
  /** Leave out for a plain link. */
  menu?: NavigationMenu;
};

/** Group labels help people scan a long list and repeat the links in a short one. */
const groupLabelsFrom = 7;

/** Optional, keyed by use-case slug. */
const useCaseMedia: Record<string, ReactNode> = {
  "website-migrations": <ArrowRightLeftIcon />,
  "saas-website-rebuilds": <LayoutDashboardIcon />,
  "startup-launches": <RocketIcon />,
  "seo-landing-pages": <SearchIcon />,
};

const featureMedia: Record<string, ReactNode> = {
  "/#easy-updates": <BotIcon />,
  "/#search-ready": <SearchCheckIcon />,
  "/#your-brand": <PaletteIcon />,
  "/#launch-checklist": <ClipboardCheckIcon />,
};

async function getUseCaseGroups(): Promise<NavigationMenu["groups"]> {
  const groups = (await getGroupedUseCases()).map((group) => ({
    label: group.name,
    links: group.useCases.map(({ metadata }) => ({
      href: `/uses/${metadata.slug}`,
      label: metadata.anchor,
      description: metadata.menuDescription,
      media: useCaseMedia[metadata.slug],
    })),
  }));
  const links = groups.flatMap((group) => group.links);

  return links.length < groupLabelsFrom ? [{ links }] : groups;
}

/**
 * TEMPLATE_PLACEHOLDER_NAVIGATION: a client site writes its own menus here.
 *
 * The header's links, in order. Use cases come from `src/content/use-cases`, so
 * a new page appears here without another edit. Comparison pages stay in the footer.
 */
export async function getHeaderNavigation(): Promise<HeaderItem[]> {
  return [
    {
      label: "Use Cases",
      href: "/uses",
      menu: {
        introduction:
          "Pick the project closest to yours and see what to get ready before launch.",
        overview: { label: "See all use cases", href: "/uses" },
        groups: await getUseCaseGroups(),
      },
    },
    {
      label: "Features",
      href: "/#solution",
      menu: {
        introduction:
          "Everything Claude or Codex needs to build your website and keep it up to date.",
        overview: { label: "See how it works", href: "/#how-it-works" },
        groups: [
          {
            links: siteConfig.features.map((feature) => ({
              ...feature,
              media: featureMedia[feature.href],
            })),
          },
        ],
      },
    },
    { label: "Blog", href: "/blog" },
    { label: "Contact", href: "/contact" },
  ];
}
