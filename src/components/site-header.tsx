import { ArrowRightIcon, ChevronDownIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { buttonVariants } from "@/components/ui/button";
import { siteConfig, type NavigationItem } from "@/config/site";
import { defaultOrganizationLogoPath } from "@/lib/seo";

import { MobileNav } from "./mobile-nav";

const primaryAction = {
  href: "/contact",
  label: "Book a demo",
} as const;

function MegaNavigationItem({ item }: { item: NavigationItem }) {
  if (!item.sections) {
    return (
      <li className="flex h-full items-center">
        <Link
          className="rounded-full px-3 py-2 underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
          href={item.href}
        >
          {item.label}
        </Link>
      </li>
    );
  }

  return (
    <li className="group static flex h-full items-center">
      <Link
        aria-haspopup="true"
        className="inline-flex items-center gap-1.5 rounded-full px-3 py-2 underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
        href={item.href}
      >
        {item.label}
        <ChevronDownIcon
          aria-hidden="true"
          className="size-4 transition-transform group-hover:rotate-180 group-focus-within:rotate-180"
        />
      </Link>

      <div className="pointer-events-none invisible absolute top-full left-1/2 z-50 w-[min(72rem,calc(100vw-2rem))] -translate-x-1/2 translate-y-1 pt-3 opacity-0 transition-[opacity,transform,visibility] duration-200 group-hover:pointer-events-auto group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:pointer-events-auto group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100">
        <div className="grid max-h-[calc(100vh-5rem)] overflow-y-auto rounded-[2rem] border-2 border-ink bg-paper shadow-[var(--shadow-card)] md:grid-cols-[16rem_1fr] lg:grid-cols-[18rem_1fr]">
          <div className="border-b-2 border-ink bg-canvas p-7 md:border-r-2 md:border-b-0 lg:p-8">
            <p className="text-xs font-bold tracking-[0.16em] text-signal-strong uppercase">
              {item.label}
            </p>
            <p className="mt-4 font-display text-3xl leading-[1] tracking-[-0.03em]">
              Find the right path for your excavator
            </p>
            <p className="mt-5 text-sm leading-6 text-ink-muted">
              {item.description}
            </p>
            <Link
              className="mt-7 inline-flex items-center gap-2 font-bold text-signal-strong underline-offset-4 hover:underline"
              href={item.href}
            >
              {item.allLabel}
              <ArrowRightIcon aria-hidden="true" className="size-4" />
            </Link>
          </div>

          <div className="grid gap-8 p-7 sm:grid-cols-2 lg:p-8">
            {item.sections.map((section) => (
              <section aria-label={section.label} key={section.label}>
                <p className="text-xs font-bold tracking-[0.14em] text-ink-faint uppercase">
                  {section.label}
                </p>
                <ul className="mt-4 grid gap-2">
                  {section.links.map((link) => (
                    <li key={link.href}>
                      <Link
                        className="group/link block rounded-2xl p-3 transition-colors hover:bg-canvas focus-visible:bg-canvas focus-visible:outline-2 focus-visible:outline-ink"
                        href={link.href}
                        prefetch={false}
                      >
                        <span className="flex items-center justify-between gap-3 text-base leading-5 font-bold">
                          {link.label}
                          <ArrowRightIcon
                            aria-hidden="true"
                            className="size-4 shrink-0 text-signal-strong opacity-0 transition-[opacity,transform] group-hover/link:translate-x-0.5 group-hover/link:opacity-100 group-focus-visible/link:opacity-100"
                          />
                        </span>
                        <span className="mt-1.5 block text-sm leading-5 font-normal text-ink-muted">
                          {link.description}
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
        </div>
      </div>
    </li>
  );
}

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b-2 border-ink bg-canvas/90 backdrop-blur-xl">
      <div className="mx-auto grid h-16 w-full max-w-7xl grid-cols-[1fr_auto_1fr] items-center gap-5 px-5 sm:px-8">
        <Link
          href="/"
          className="group col-start-1 row-start-1 inline-flex items-center gap-2.5 justify-self-start font-semibold tracking-tight"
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

        <nav
          aria-label="Primary navigation"
          className="relative col-start-2 row-start-1 hidden h-full md:block"
        >
          <ul className="flex h-full items-center gap-1 text-sm font-semibold text-ink">
            {siteConfig.navigation.map((item) => (
              <MegaNavigationItem item={item} key={item.href} />
            ))}
          </ul>
        </nav>

        <div className="col-start-3 row-start-1 hidden justify-self-end md:block">
          <Link
            href={primaryAction.href}
            className={buttonVariants({
              size: "sm",
              className:
                "h-auto rounded-full bg-ink px-4 py-2 text-sm font-semibold text-canvas hover:-translate-y-0.5 hover:bg-ink/85",
            })}
          >
            {primaryAction.label}
            <ArrowRightIcon data-icon="inline-end" aria-hidden="true" />
          </Link>
        </div>

        <div className="col-start-3 row-start-1 justify-self-end md:hidden">
          <MobileNav
            navigation={siteConfig.navigation}
            primaryAction={primaryAction}
          />
        </div>
      </div>
    </header>
  );
}
