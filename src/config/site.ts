import { env } from "./env";

export type NavigationItem = {
  label: string;
  href: string;
};

export const siteConfig = Object.freeze({
  name: "RemoteOperative",
  description:
    "RemoteOperative is a remote operated excavator retrofit kit for contractors that fits any make, model or year and installs in about two hours.",
  url: env.siteUrl,
  locale: "en-SG",
  navigation: [
    { label: "How it works", href: "/#how-it-works" },
    { label: "Fit", href: "/#fit" },
    { label: "Questions", href: "/#questions" },
    { label: "Contact", href: "/contact" },
  ] satisfies NavigationItem[],
});

export type SiteConfig = typeof siteConfig;
