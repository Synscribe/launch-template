"use client";

import { ArrowRightIcon, ChevronDownIcon, MenuIcon, XIcon } from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";

import type { NavEntry } from "./desktop-nav";
import { NavLink } from "./nav-link";

type MobileNavProps = {
  items: readonly NavEntry[];
  primaryAction: {
    href: string;
    label: string;
  };
};

const rowClass =
  "flex min-h-12 items-center justify-between rounded-xl px-3 text-base font-medium text-ink hover:bg-canvas aria-[current=page]:bg-canvas";

export function MobileNav({ items, primaryAction }: MobileNavProps) {
  const [open, setOpen] = useState(false);
  const menuId = useId();
  const panelRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    panelRef.current?.querySelector<HTMLElement>("summary, a[href]")?.focus();

    const { overflow } = document.documentElement.style;
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.documentElement.style.overflow = overflow;
    };
  }, [open]);

  useEffect(() => {
    // The menu is hidden above this width, so do not leave the page locked behind it.
    const desktop = window.matchMedia("(min-width: 64rem)");
    const close = () => setOpen(false);
    desktop.addEventListener("change", close);
    return () => desktop.removeEventListener("change", close);
  }, []);

  function close() {
    setOpen(false);
    triggerRef.current?.focus();
  }

  return (
    <div
      aria-label={open ? "Site navigation" : undefined}
      aria-modal={open || undefined}
      className="lg:hidden"
      role={open ? "dialog" : undefined}
      onKeyDown={(event) => {
        if (!open) return;

        if (event.key === "Escape") {
          event.preventDefault();
          close();
          return;
        }

        if (event.key !== "Tab") return;

        const panelControls =
          panelRef.current?.querySelectorAll<HTMLElement>("summary, a[href]");
        const focusable = [
          triggerRef.current,
          // Links inside a closed section cannot take focus.
          ...Array.from(panelControls ?? []).filter((element) =>
            element.checkVisibility(),
          ),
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
        className="relative z-[60] grid size-11 place-items-center rounded-full border border-ink/10 bg-paper text-ink"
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
        <>
          <button
            aria-hidden="true"
            className="fixed inset-0 z-40 h-dvh cursor-default bg-ink/40"
            onClick={close}
            tabIndex={-1}
            type="button"
          />
          <div
            className="absolute inset-x-3 top-full sm:left-auto sm:w-96 z-50 mt-2 flex max-h-[calc(100dvh-5.25rem)] flex-col overflow-hidden rounded-2xl border border-ink/10 bg-paper shadow-[var(--shadow-card)]"
            id={menuId}
            onClick={(event) => {
              if ((event.target as Element).closest("a")) setOpen(false);
            }}
            ref={panelRef}
          >
            <nav
              aria-label="Mobile navigation"
              className="overflow-y-auto overscroll-contain p-2"
            >
              <ul className="space-y-1">
                {items.map((item) => (
                  <li key={item.href}>
                    {item.panel ? (
                      // The shared name keeps one section open at a time.
                      <details
                        className="group/section"
                        name="mobile-navigation"
                      >
                        <summary
                          className={`${rowClass} cursor-pointer list-none group-open/section:bg-canvas [&::-webkit-details-marker]:hidden`}
                        >
                          {item.label}
                          <ChevronDownIcon
                            aria-hidden="true"
                            className="size-5 text-ink-muted transition-transform group-open/section:rotate-180"
                          />
                        </summary>
                        <div className="my-1 ml-3 border-l border-ink/15 pl-1.5">
                          {item.panel}
                        </div>
                      </details>
                    ) : (
                      <NavLink className={rowClass} href={item.href}>
                        {item.label}
                      </NavLink>
                    )}
                  </li>
                ))}
              </ul>
            </nav>
            <div className="border-t border-ink/10 p-3">
              <NavLink
                className="flex min-h-12 items-center justify-between rounded-xl bg-signal px-4 text-base font-semibold text-white"
                href={primaryAction.href}
              >
                {primaryAction.label}
                <ArrowRightIcon className="size-4" aria-hidden="true" />
              </NavLink>
            </div>
          </div>
        </>
      ) : null}
    </div>
  );
}
