"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ComponentProps } from "react";

/** A link that tells screen readers, and `aria-[current=page]:` styles, it is the current page. */
export function NavLink({
  href,
  ...props
}: ComponentProps<typeof Link> & { href: string }) {
  const current = usePathname() === href;
  return (
    <Link aria-current={current ? "page" : undefined} href={href} {...props} />
  );
}
