import { ArrowRightIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { buttonVariants } from "@/components/ui/button";
import { getHeaderNavigation } from "@/config/navigation";
import { siteConfig } from "@/config/site";
import { defaultOrganizationLogoPath } from "@/lib/seo";

import { DesktopNav } from "./desktop-nav";
import { MobileNav } from "./mobile-nav";
import { NavigationPanel } from "./navigation-panel";

const primaryAction = {
  href: "/contact",
  label: "Launch Website",
} as const;

export async function SiteHeader() {
  const items = (await getHeaderNavigation()).map(({ href, label, menu }) => ({
    href,
    label,
    panel: menu ? <NavigationPanel menu={menu} /> : undefined,
  }));

  return (
    <header className="sticky top-0 z-50 border-b border-ink/10">
      {/* The blur sits on its own layer so the phone menu backdrop can cover the page. */}
      <div className="absolute inset-0 -z-10 bg-canvas/85 backdrop-blur-xl" />
      <div className="relative mx-auto flex h-16 w-full max-w-7xl items-center justify-between gap-6 px-5 sm:px-8">
        <Link
          href="/"
          className="group inline-flex items-center gap-2.5 font-semibold whitespace-nowrap tracking-tight"
          aria-label={`${siteConfig.name} home`}
        >
          <Image
            alt=""
            className="size-7 transition-transform group-hover:-rotate-6"
            height={28}
            priority
            src={defaultOrganizationLogoPath}
            width={28}
          />
          <span>{siteConfig.name}</span>
        </Link>

        <DesktopNav items={items} />

        <div className="hidden lg:block">
          <Link
            href={primaryAction.href}
            className={buttonVariants({
              size: "sm",
              className:
                "h-auto rounded-full bg-signal px-4 py-2 text-sm font-semibold text-white shadow-[0_8px_28px_rgba(224,78,34,0.22)] hover:-translate-y-0.5 hover:bg-signal-strong",
            })}
          >
            {primaryAction.label}
            <ArrowRightIcon data-icon="inline-end" aria-hidden="true" />
          </Link>
        </div>

        <MobileNav items={items} primaryAction={primaryAction} />
      </div>
    </header>
  );
}
