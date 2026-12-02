import { ArrowRightIcon } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";

import { getVisualSource } from "@/components/visuals/project-visual";
import { createPageMetadata } from "@/lib/seo";
import { getAllUseCases } from "@/lib/use-cases";
import { cn } from "@/lib/utils";

export const metadata: Metadata = createPageMetadata({
  title: "Remote Operated Excavator Uses and Systems",
  description:
    "Remote operated excavator uses for contractors: teleoperation systems, force feedback, unmanned work and retrofit kits for the excavators you already own.",
  path: "/uses",
});

const shell = "mx-auto w-full max-w-7xl px-5 sm:px-8";

export default async function UsesPage() {
  const useCases = await getAllUseCases();

  return (
    <main id="main-content">
      <section aria-labelledby="uses-title" className="py-8 sm:py-10 lg:py-12">
        <div
          className={`${shell} grid gap-5 lg:grid-cols-[1.15fr_0.85fr] lg:items-end lg:gap-10`}
        >
          <div>
            <p className="text-xs font-bold tracking-[0.18em] text-signal-strong uppercase">
              Uses
            </p>
            <h1
              className="mt-4 max-w-4xl font-display text-[clamp(2.2rem,4vw,3.75rem)] leading-[0.95] tracking-[-0.04em] text-balance"
              id="uses-title"
            >
              Remote operated excavator uses for contractors
            </h1>
          </div>
          <p className="max-w-2xl text-base leading-7 font-medium sm:text-lg sm:leading-8">
            Each page covers one way contractors put a remote operated excavator
            to work, from teleoperation systems to unmanned digging. The same
            kit fits any make, model or year.
          </p>
        </div>
      </section>

      <section
        aria-label="All uses"
        className="border-t-2 border-ink bg-paper py-16 lg:py-24"
      >
        <ul className={cn(shell, "grid gap-5 md:grid-cols-2 lg:grid-cols-3")}>
          {useCases.map((useCase) => {
            const lead = useCase.features.items[0];
            return (
              <li key={useCase.slug}>
                <Link
                  className="group flex h-full flex-col rounded-[1.5rem] border-2 border-ink bg-canvas p-7 transition-transform hover:-translate-y-1"
                  href={`/uses/${useCase.slug}`}
                >
                  <p className="text-xs font-bold tracking-[0.14em] text-signal-strong uppercase">
                    {getVisualSource(lead.id).label}
                  </p>
                  <h2 className="mt-4 font-display text-2xl leading-[1.05] tracking-[-0.02em] text-balance">
                    {useCase.anchor}
                  </h2>
                  <p className="mt-4 flex-1 text-base leading-7 text-ink-muted">
                    {useCase.hero.description}
                  </p>
                  <span className="mt-6 inline-flex items-center gap-2 text-base font-bold">
                    Read more
                    <ArrowRightIcon
                      aria-hidden="true"
                      className="size-4 transition-transform group-hover:translate-x-1"
                    />
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </section>
    </main>
  );
}
