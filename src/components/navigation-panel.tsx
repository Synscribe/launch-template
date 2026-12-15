import { ArrowRightIcon } from "lucide-react";
import Link from "next/link";

import type { NavigationMenu } from "@/config/navigation";
import { cn } from "@/lib/utils";

import { NavLink } from "./nav-link";

/** Columns grow with the number of links, so short and long menus both look full. */
const thirdColumnFrom = 11;

function MenuLinks({
  links,
  showMedia,
  className,
  label,
}: {
  links: NavigationMenu["groups"][number]["links"];
  showMedia: boolean;
  className?: string;
  label?: string;
}) {
  return (
    <ul aria-label={label} className={className}>
      {links.map((link) => (
        <li className="break-inside-avoid" key={link.href}>
          <NavLink
            className="group/link flex min-h-11 items-center gap-3 rounded-xl px-2.5 py-1.5 transition-colors hover:bg-canvas focus-visible:bg-canvas aria-[current=page]:bg-canvas lg:items-start lg:gap-3.5 lg:p-3"
            href={link.href}
            prefetch={false}
          >
            {showMedia ? (
              <span
                aria-hidden="true"
                className="grid size-8 shrink-0 lg:size-10 place-items-center overflow-hidden rounded-lg border border-ink/10 bg-canvas text-signal-strong transition-colors group-hover/link:bg-paper [&_img]:size-full [&_img]:object-cover [&_svg]:size-[1.15rem]"
              >
                {link.media}
              </span>
            ) : null}
            <span className="min-w-0">
              <span className="block text-[0.9375rem] leading-5 font-semibold text-ink">
                {link.label}
              </span>
              <span className="mt-1 hidden text-sm leading-5 text-pretty text-ink-muted lg:block">
                {link.description}
              </span>
            </span>
          </NavLink>
        </li>
      ))}
    </ul>
  );
}

function OverviewLink({
  overview,
  className,
}: {
  overview: NavigationMenu["overview"];
  className?: string;
}) {
  return (
    <Link
      className={cn(
        "group/all inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-signal-strong underline-offset-4 hover:underline",
        className,
      )}
      href={overview.href}
    >
      {overview.label}
      <ArrowRightIcon
        aria-hidden="true"
        className="size-4 transition-transform group-hover/all:translate-x-0.5"
      />
    </Link>
  );
}

/** The contents of one header menu, shared by the desktop card and the phone list. */
export function NavigationPanel({ menu }: { menu: NavigationMenu }) {
  const links = menu.groups.flatMap((group) => group.links);
  const showMedia = links.every((link) => link.media);
  const wide = links.length >= thirdColumnFrom;
  const [onlyGroup] = menu.groups;

  return (
    <div
      className={cn(
        "lg:grid lg:grid-cols-[14rem_1fr]",
        !wide && "lg:grid-cols-[17rem_1fr]",
      )}
      data-wide={wide || undefined}
    >
      <div className="hidden border-r border-ink/10 bg-canvas p-7 lg:block">
        <p className="text-base leading-6 text-ink">{menu.introduction}</p>
        <OverviewLink className="mt-4" overview={menu.overview} />
      </div>

      {menu.groups.length === 1 ? (
        <MenuLinks
          className={cn(
            "grid content-start gap-1 lg:grid-cols-2 lg:p-4",
            wide && "lg:grid-cols-3",
          )}
          label={onlyGroup.label}
          links={onlyGroup.links}
          showMedia={showMedia}
        />
      ) : (
        <div
          className={cn("gap-4 lg:columns-2 lg:p-4", wide && "lg:columns-3")}
        >
          {menu.groups.map((group, index) => (
            <div className="pt-2 pb-3" key={group.label ?? index}>
              <p className="break-after-avoid px-2.5 pb-1 text-xs font-semibold text-ink-muted lg:px-3">
                {group.label}
              </p>
              <MenuLinks
                label={group.label}
                links={group.links}
                showMedia={showMedia}
              />
            </div>
          ))}
        </div>
      )}

      {/* Phones list the pages first, then the link to all of them. */}
      <OverviewLink className="px-2.5 lg:hidden" overview={menu.overview} />
    </div>
  );
}
