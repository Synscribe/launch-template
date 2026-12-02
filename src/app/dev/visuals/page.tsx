import { ArrowLeftIcon } from "lucide-react";
import Link from "next/link";

import {
  ProjectVisual,
  VISUAL_ENTRIES,
} from "@/components/visuals/project-visual";
import type { VisualId } from "@/lib/visuals";

type VisualPlacement = {
  href: string;
  label: string;
};

export default function VisualInventoryPage() {
  // Placements are rebuilt from the new use-case content with the /uses pages.
  const placements = new Map<VisualId, VisualPlacement[]>();

  return (
    <main className="bg-canvas px-5 py-14 sm:px-8 lg:py-20" id="main-content">
      <div className="mx-auto max-w-7xl">
        <Link
          className="inline-flex items-center gap-2 text-sm font-semibold text-ink-muted hover:text-ink"
          href="/dev"
        >
          <ArrowLeftIcon className="size-4" />
          Visual workshop
        </Link>

        <header className="mt-10 max-w-4xl border-b border-ink/10 pb-10">
          <p className="text-xs font-bold tracking-[0.18em] text-signal-strong uppercase">
            {VISUAL_ENTRIES.length} registered visuals
          </p>
          <h1 className="mt-5 font-display text-5xl leading-[0.96] tracking-[-0.045em] sm:text-6xl">
            Feature and illustration inventory
          </h1>
          <p className="mt-6 max-w-3xl text-lg leading-8 text-ink-muted">
            One visual per feature ID in the use-case pages. The same visual
            appears wherever a page selects that feature. Check the loop in the
            browser, then check it again with reduced motion turned on.
          </p>
        </header>

        <div className="mt-10 grid gap-x-7 gap-y-12 lg:grid-cols-2">
          {VISUAL_ENTRIES.map((entry, index) => {
            const visualPlacements = placements.get(entry.id) ?? [];
            return (
              <article
                className="min-w-0"
                id={`visual-${entry.id}`}
                key={entry.id}
              >
                <div className="mb-5 flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <p className="text-[11px] font-bold tracking-[0.14em] text-ink-faint uppercase">
                      Visual {String(index + 1).padStart(2, "0")}
                    </p>
                    <h2 className="mt-2 text-2xl font-semibold tracking-tight">
                      {entry.label}
                    </h2>
                  </div>
                  <div className="flex flex-wrap justify-end gap-2">
                    <span className="rounded-full border border-ink/10 bg-paper px-3 py-1.5 text-[10px] font-bold tracking-[0.1em] text-ink-muted uppercase">
                      {entry.kind}
                    </span>
                  </div>
                </div>

                <div className="rounded-[2rem] border border-ink/10 bg-paper/70 p-5 sm:p-7">
                  <ProjectVisual
                    id={entry.id}
                    sizes="(min-width: 1024px) 44vw, 100vw"
                  />
                </div>

                <div className="mt-4 rounded-2xl border border-ink/10 bg-paper px-4 py-4 text-sm">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <code className="text-xs text-ink-muted">{entry.id}</code>
                    <span className="text-xs text-ink-faint">
                      {entry.motionPattern ?? "Static"}
                    </span>
                  </div>
                  <div className="mt-3 flex flex-wrap gap-2 border-t border-ink/10 pt-3">
                    {visualPlacements.length > 0 ? (
                      visualPlacements.map((placement) => (
                        <Link
                          className="rounded-full bg-canvas px-3 py-1.5 text-xs font-medium text-ink-muted hover:text-ink"
                          href={placement.href}
                          key={`${placement.href}-${placement.label}`}
                        >
                          {placement.label}
                        </Link>
                      ))
                    ) : (
                      <span className="text-xs text-ink-faint">
                        No content placement
                      </span>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </main>
  );
}
