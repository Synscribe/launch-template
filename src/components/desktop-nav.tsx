"use client";

import { ChevronDownIcon } from "lucide-react";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState, type ReactNode } from "react";

import { cn } from "@/lib/utils";

import { NavLink } from "./nav-link";

export type NavEntry = {
  href: string;
  label: string;
  /** Server-rendered menu contents. Leave out for a plain link. */
  panel?: ReactNode;
};

/** Long enough that crossing the header does not flash a menu open. */
const openDelay = 150;
const closeDelay = 180;

const triggerClass =
  "inline-flex h-10 items-center gap-1 rounded-full px-3 whitespace-nowrap transition-colors hover:text-ink";

/**
 * Desktop links and menus. A menu opens on hover, click, or Enter, and closes on
 * Escape, an outside click, or when focus leaves. Its links are always in the HTML,
 * and CSS alone opens it when JavaScript is off.
 */
export function DesktopNav({ items }: { items: readonly NavEntry[] }) {
  const [openHref, setOpenHref] = useState<string | null>(null);
  const navRef = useRef<HTMLElement>(null);
  const timer = useRef<number | undefined>(undefined);
  /** A clicked menu stays open when the pointer leaves it. */
  const pinned = useRef(false);
  const pathname = usePathname();
  const menuId = useId();

  function show(href: string | null, pin = false) {
    window.clearTimeout(timer.current);
    pinned.current = pin;
    setOpenHref(href);
  }

  function showLater(href: string | null, delay: number) {
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => show(href), delay);
  }

  useEffect(() => () => window.clearTimeout(timer.current), []);

  useEffect(() => {
    if (!openHref) return;

    function onPointerDown(event: PointerEvent) {
      if (!navRef.current?.contains(event.target as Node)) show(null);
    }
    function onKeyDown(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      // Send focus back only when it would otherwise vanish with the panel.
      const panel = document.activeElement?.closest("[data-nav-panel]");
      panel?.parentElement?.querySelector("button")?.focus();
      show(null);
    }

    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [openHref]);

  return (
    <nav
      aria-label="Primary navigation"
      className="hidden h-full lg:block"
      ref={navRef}
    >
      <ul className="flex h-full items-center text-sm text-ink-muted xl:gap-2">
        {items.map((item, index) => {
          const current =
            pathname === item.href || pathname.startsWith(`${item.href}/`);

          if (!item.panel) {
            return (
              <li key={item.href}>
                <NavLink
                  className={cn(
                    triggerClass,
                    current && "font-medium text-ink",
                  )}
                  href={item.href}
                >
                  {item.label}
                </NavLink>
              </li>
            );
          }

          const open = openHref === item.href;
          const panelId = `${menuId}-${index}`;

          return (
            <li
              className="group/item flex h-full items-center"
              key={item.href}
              onBlur={(event) => {
                const next = event.relatedTarget;
                if (open && next && !event.currentTarget.contains(next)) {
                  show(null);
                }
              }}
              onPointerEnter={(event) => {
                if (event.pointerType !== "mouse") return;
                if (open) window.clearTimeout(timer.current);
                else showLater(item.href, openDelay);
              }}
              onPointerLeave={(event) => {
                if (event.pointerType !== "mouse") return;
                if (pinned.current) window.clearTimeout(timer.current);
                else showLater(null, closeDelay);
              }}
            >
              <button
                aria-controls={panelId}
                aria-expanded={open}
                className={cn(
                  triggerClass,
                  "cursor-pointer",
                  open && "text-ink",
                  current && "font-medium text-ink",
                )}
                onClick={() =>
                  // Hover may have just opened it, so a first click keeps it open.
                  open && pinned.current ? show(null) : show(item.href, true)
                }
                type="button"
              >
                {item.label}
                <ChevronDownIcon
                  aria-hidden="true"
                  className={cn(
                    "size-4 transition-transform duration-200",
                    open && "rotate-180",
                  )}
                />
              </button>

              <div
                className={cn(
                  // The card takes the pointer. The space beside it belongs to the page.
                  "pointer-events-none absolute inset-x-8 top-full",
                  "noscript:group-focus-within/item:visible noscript:group-focus-within/item:opacity-100 noscript:group-hover/item:visible noscript:group-hover/item:opacity-100",
                  open
                    ? "visible translate-y-0 opacity-100 transition-[opacity,translate] duration-200 ease-out"
                    : "invisible -translate-y-1 opacity-0",
                )}
                data-nav-panel=""
                id={panelId}
                onClick={(event) => {
                  if ((event.target as Element).closest("a")) show(null);
                }}
              >
                <div
                  className={cn(
                    "mx-auto max-w-5xl pt-2 noscript:pointer-events-auto has-[[data-wide]]:max-w-none",
                    open && "pointer-events-auto",
                  )}
                >
                  <div className="max-h-[calc(100dvh-6rem)] overflow-y-auto overscroll-contain rounded-2xl border border-ink/10 bg-paper shadow-[0_24px_60px_rgba(23,32,31,0.16)]">
                    {item.panel}
                  </div>
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
