"use client";

import { usePathname } from "next/navigation";

import { synscribeAttributionUrl } from "@/lib/synscribe-attribution";

type PoweredBySynscribeProps = {
  siteUrl: string;
  className?: string;
};

export function PoweredBySynscribe({
  siteUrl,
  className,
}: PoweredBySynscribeProps) {
  const pathname = usePathname();

  // `noreferrer` is left out on purpose so Synscribe also sees the referrer.
  return (
    <a
      className={className}
      href={synscribeAttributionUrl(siteUrl, pathname)}
      rel="noopener"
      target="_blank"
    >
      AI Visibility Powered by Synscribe
    </a>
  );
}
