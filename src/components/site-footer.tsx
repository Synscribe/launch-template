import Image from "next/image";
import Link from "next/link";

import { PoweredBySynscribe } from "@/components/powered-by-synscribe";
import { siteConfig } from "@/config/site";
import { defaultOrganizationLogoPath } from "@/lib/seo";

export function SiteFooter() {
  return (
    <footer className="border-t border-ink/10 bg-paper">
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
        <div className="grid gap-12 py-14 sm:py-16 lg:grid-cols-[1.05fr_1.95fr] lg:gap-16 lg:py-20">
          <div>
            <Link
              href="/"
              className="inline-flex min-h-11 items-center gap-3 py-2 text-xl font-semibold tracking-tight"
              aria-label={`${siteConfig.name} home`}
            >
              <Image
                alt=""
                className="size-9"
                height={36}
                src={defaultOrganizationLogoPath}
                width={36}
              />
              <span>{siteConfig.name}</span>
            </Link>
            <p className="mt-5 max-w-md text-base leading-7 text-ink-muted">
              {siteConfig.description}
            </p>
          </div>

          <nav
            aria-label="Footer navigation"
            className="grid grid-cols-2 gap-8 sm:grid-cols-4 sm:gap-6 lg:gap-8"
          >
            {siteConfig.footerNavigation.map((column) => (
              <section aria-labelledby={`footer-${column.id}`} key={column.id}>
                {column.href ? (
                  <Link
                    className="inline-flex min-h-11 items-center py-2 text-base font-bold transition-colors hover:text-signal-strong"
                    href={column.href}
                    id={`footer-${column.id}`}
                  >
                    {column.label}
                  </Link>
                ) : (
                  <p
                    className="flex min-h-11 items-center py-2 text-base font-bold"
                    id={`footer-${column.id}`}
                  >
                    {column.label}
                  </p>
                )}
                <ul className="mt-1 text-sm text-ink-muted">
                  {column.links.map((item) => (
                    <li key={item.href}>
                      <Link
                        className="inline-flex min-h-11 items-center py-2 transition-colors hover:text-ink"
                        href={item.href}
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </nav>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-t border-ink/10 py-3 text-xs text-ink-faint">
          <p>
            © {new Date().getFullYear()} {siteConfig.name}.
          </p>
          <nav aria-label="Legal">
            <ul className="flex items-center gap-5">
              <li>
                <Link
                  className="inline-flex min-h-11 items-center py-2 transition-colors hover:text-ink"
                  href="/terms"
                >
                  Terms
                </Link>
              </li>
              <li>
                <Link
                  className="inline-flex min-h-11 items-center py-2 transition-colors hover:text-ink"
                  href="/privacy"
                >
                  Privacy
                </Link>
              </li>
            </ul>
          </nav>
        </div>
      </div>
      <div className="border-t border-ink/10 px-5 text-center text-xs text-ink-faint">
        <PoweredBySynscribe
          className="inline-flex min-h-11 items-center py-2 transition-colors hover:text-ink"
          siteUrl={siteConfig.url}
        />
      </div>
    </footer>
  );
}
