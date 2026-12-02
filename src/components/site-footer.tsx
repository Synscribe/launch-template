import Link from "next/link";

import { usesDefaultSiteUrl } from "@/config/env";
import { siteConfig } from "@/config/site";

export function SiteFooter() {
  return (
    <footer className="border-t-2 border-ink bg-paper">
      <div className="mx-auto grid w-full max-w-7xl gap-10 px-5 py-12 sm:px-8 md:grid-cols-[1fr_auto] md:items-end">
        <div>
          <Link href="/" className="font-semibold tracking-tight">
            {siteConfig.name}
          </Link>
          <p className="mt-3 max-w-xl text-sm leading-6 text-ink-muted">
            A retrofit kit and software for running a hydraulic excavator
            remotely. It fits any make, model or year and installs in about two
            hours.
          </p>
        </div>

        <nav aria-label="Footer navigation">
          <ul className="flex flex-wrap gap-x-6 gap-y-3 text-sm text-ink-muted md:justify-end">
            <li>
              <Link className="hover:text-ink" href="/contact">
                Contact
              </Link>
            </li>
            <li>
              <Link className="hover:text-ink" href="/privacy">
                Privacy
              </Link>
            </li>
            <li>
              <Link className="hover:text-ink" href="/terms">
                Terms
              </Link>
            </li>
          </ul>
        </nav>

        <p className="text-xs text-ink-faint md:col-span-2">
          © {new Date().getFullYear()} {siteConfig.name}.
          {usesDefaultSiteUrl
            ? " Replace this identity before production."
            : ""}
        </p>
      </div>
    </footer>
  );
}
