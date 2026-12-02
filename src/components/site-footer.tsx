import Image from "next/image";
import Link from "next/link";

import { siteConfig } from "@/config/site";
import { defaultOrganizationLogoPath } from "@/lib/seo";

const footerColumns = [
  {
    id: "use-cases",
    label: "Use Cases",
    href: "/uses",
    links: [
      {
        label: "Excavator teleoperation system",
        href: "/uses/excavator-teleoperation-system",
      },
      {
        label: "Heavy equipment remote control",
        href: "/uses/heavy-equipment-remote-control-system",
      },
      {
        label: "Teleoperation with haptic feedback",
        href: "/uses/excavator-teleoperation-haptic-feedback",
      },
      {
        label: "Unmanned excavator system",
        href: "/uses/unmanned-excavator-system",
      },
    ],
  },
  {
    id: "features",
    label: "Features",
    href: "/feature",
    links: [
      {
        label: "Mechanical actuation",
        href: "/feature/mechanical-actuation",
      },
      {
        label: "Machine-agnostic fitment",
        href: "/feature/machine-agnostic-fitment",
      },
      { label: "Two-hour install", href: "/feature/two-hour-install" },
      {
        label: "Force feedback and hydraulic feel",
        href: "/feature/force-feedback-hydraulic-feel",
      },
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
] as const;

export function SiteFooter() {
  return (
    <footer className="border-t-2 border-ink bg-paper">
      <div className="mx-auto grid w-full max-w-7xl gap-12 px-5 py-14 sm:px-8 sm:py-16 lg:grid-cols-[1.05fr_1.95fr] lg:gap-16 lg:py-20">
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
            A retrofit kit and software for running a hydraulic excavator
            remotely. It fits any make, model or year and installs in about two
            hours.
          </p>
        </div>

        <nav
          aria-label="Footer navigation"
          className="grid grid-cols-2 gap-8 sm:grid-cols-3 sm:gap-6 lg:gap-10"
        >
          {footerColumns.map((column) => (
            <section
              aria-labelledby={`footer-${column.id}`}
              className="last:col-span-2 sm:last:col-span-1"
              key={column.id}
            >
              {"href" in column ? (
                <Link
                  className="inline-flex min-h-11 items-center py-2 text-base font-bold hover:text-signal-strong"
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
                      className="inline-flex min-h-11 items-center py-2 hover:text-ink"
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

        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-t border-ink/10 pt-5 text-xs text-ink-faint lg:col-span-2">
          <p>
            © {new Date().getFullYear()} {siteConfig.name}.
          </p>
          <nav aria-label="Legal">
            <ul className="flex items-center gap-5">
              <li>
                <Link
                  className="inline-flex min-h-11 items-center py-2 hover:text-ink"
                  href="/terms"
                >
                  Terms
                </Link>
              </li>
              <li>
                <Link
                  className="inline-flex min-h-11 items-center py-2 hover:text-ink"
                  href="/privacy"
                >
                  Privacy
                </Link>
              </li>
            </ul>
          </nav>
        </div>
      </div>
    </footer>
  );
}
