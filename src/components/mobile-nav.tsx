"use client";

import { ArrowRightIcon, ChevronDownIcon, MenuIcon, XIcon } from "lucide-react";
import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";

import type { NavigationItem } from "@/config/site";

type MobileNavProps = {
  navigation: readonly NavigationItem[];
  primaryAction: {
    href: string;
    label: string;
  };
};

export function MobileNav({ navigation, primaryAction }: MobileNavProps) {
  const [open, setOpen] = useState(false);
  const menuId = useId();
  const panelRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    panelRef.current?.querySelector<HTMLElement>("summary, a[href]")?.focus();
  }, [open]);

  return (
    <div
      className="relative md:hidden"
      onKeyDown={(event) => {
        if (!open) return;

        if (event.key === "Escape") {
          event.preventDefault();
          setOpen(false);
          triggerRef.current?.focus();
          return;
        }

        if (event.key !== "Tab") return;

        const panelControls = panelRef.current?.querySelectorAll<HTMLElement>(
          'summary, a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
        );
        const focusable = [
          triggerRef.current,
          ...(panelControls ? Array.from(panelControls) : []),
        ].filter((element): element is HTMLElement => Boolean(element));
        const first = focusable[0];
        const last = focusable.at(-1);

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last?.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first?.focus();
        }
      }}
    >
      <button
        aria-controls={menuId}
        aria-expanded={open}
        aria-label={open ? "Close navigation" : "Open navigation"}
        className="relative z-[60] grid size-10 place-items-center rounded-full border border-ink/10 bg-paper text-ink"
        onClick={() => setOpen((current) => !current)}
        ref={triggerRef}
        type="button"
      >
        {open ? (
          <XIcon className="size-5" aria-hidden="true" />
        ) : (
          <MenuIcon className="size-5" aria-hidden="true" />
        )}
      </button>

      {open ? (
        <button
          aria-hidden="true"
          className="fixed inset-0 z-40 cursor-default bg-ink/5"
          onClick={() => {
            setOpen(false);
            triggerRef.current?.focus();
          }}
          tabIndex={-1}
          type="button"
        />
      ) : null}

      <div
        aria-hidden={!open}
        aria-label="Site navigation"
        aria-modal={open ? true : undefined}
        className={`absolute top-12 right-0 z-50 max-h-[calc(100vh-5rem)] w-[min(22rem,calc(100vw-2.5rem))] origin-top-right overflow-y-auto rounded-2xl border border-ink/10 bg-paper p-3 shadow-[var(--shadow-card)] transition-[opacity,transform,visibility] duration-200 ${open ? "visible scale-100 opacity-100" : "pointer-events-none invisible scale-95 opacity-0"}`}
        id={menuId}
        ref={panelRef}
        role="dialog"
      >
        <nav aria-label="Mobile navigation">
          <ul className="space-y-1">
            {navigation.map((item) =>
              item.sections ? (
                <li key={item.href}>
                  <details className="group rounded-xl open:bg-canvas/55">
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-sm font-bold text-ink marker:content-none focus-visible:outline-2 focus-visible:outline-ink">
                      {item.label}
                      <ChevronDownIcon
                        aria-hidden="true"
                        className="size-4 transition-transform group-open:rotate-180"
                      />
                    </summary>
                    <div className="px-3 pb-3">
                      <Link
                        className="inline-flex items-center gap-2 py-2 text-sm font-bold text-signal-strong underline underline-offset-4"
                        href={item.href}
                        onClick={() => setOpen(false)}
                      >
                        {item.allLabel}
                        <ArrowRightIcon
                          aria-hidden="true"
                          className="size-3.5"
                        />
                      </Link>
                      {item.sections.map((section) => (
                        <section
                          aria-label={section.label}
                          className="mt-3"
                          key={section.label}
                        >
                          <p className="text-[0.68rem] font-bold tracking-[0.12em] text-ink-faint uppercase">
                            {section.label}
                          </p>
                          <ul className="mt-1.5 grid gap-0.5">
                            {section.links.map((link) => (
                              <li key={link.href}>
                                <Link
                                  className="block rounded-lg py-2 text-sm font-medium text-ink-muted hover:text-ink focus-visible:outline-2 focus-visible:outline-ink"
                                  href={link.href}
                                  onClick={() => setOpen(false)}
                                  prefetch={false}
                                >
                                  {link.label}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </section>
                      ))}
                    </div>
                  </details>
                </li>
              ) : (
                <li key={item.href}>
                  <Link
                    className="block rounded-xl px-3 py-2.5 text-sm font-medium text-ink-muted hover:bg-canvas hover:text-ink"
                    href={item.href}
                    onClick={() => setOpen(false)}
                  >
                    {item.label}
                  </Link>
                </li>
              ),
            )}
          </ul>
        </nav>
        <Link
          className="mt-3 flex items-center justify-between rounded-xl bg-signal px-3 py-2.5 text-sm font-semibold text-white"
          href={primaryAction.href}
          onClick={() => setOpen(false)}
        >
          {primaryAction.label}
          <ArrowRightIcon className="size-4" aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}
