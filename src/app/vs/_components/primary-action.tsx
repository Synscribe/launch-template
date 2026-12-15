import { ExternalLinkIcon } from "lucide-react";
import Link from "next/link";

import { buttonVariants } from "@/components/ui/button";
import { siteConfig } from "@/config/site";

const primaryButton =
  "h-auto rounded-full bg-signal px-6 py-3.5 text-sm font-semibold text-white shadow-[0_10px_30px_rgba(224,78,34,0.25)] hover:-translate-y-0.5 hover:bg-signal-strong";

/** The site's one primary action, styled as it is on the homepage. */
export function PrimaryAction({ className = "" }: { className?: string }) {
  return (
    <Link
      href={siteConfig.primaryAction.href}
      target="_blank"
      rel="noreferrer"
      className={buttonVariants({
        size: "lg",
        className: `${primaryButton} ${className}`,
      })}
    >
      {siteConfig.primaryAction.label}
      <ExternalLinkIcon data-icon="inline-end" aria-hidden="true" />
    </Link>
  );
}
