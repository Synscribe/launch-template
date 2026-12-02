import {
  ArrowDownIcon,
  ArrowRightIcon,
  CheckIcon,
  PlusIcon,
} from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import styles from "@/components/rig/illustration.module.css";
import { LinkedRig } from "@/components/rig/rig-loops.client";
import { StationFront, WearableUnit } from "@/components/rig/rig-parts";
import {
  buildBreadcrumbJsonLd,
  buildFaqJsonLd,
  createPageMetadata,
  serializeJsonLd,
} from "@/lib/seo";
import { getAllUseCases, getUseCaseBySlug } from "@/lib/use-cases";
import { cn } from "@/lib/utils";

import { UseCaseVisual } from "./_components/use-case-visual";

type UseCasePageProps = {
  params: Promise<{ slug: string }>;
};

export const dynamicParams = false;

export async function generateStaticParams() {
  const useCases = await getAllUseCases();
  return useCases.map((useCase) => ({ slug: useCase.slug }));
}

export async function generateMetadata({
  params,
}: UseCasePageProps): Promise<Metadata> {
  const { slug } = await params;
  const useCase = await getUseCaseBySlug(slug);
  if (!useCase) notFound();

  return createPageMetadata({
    title: useCase.metaTitle,
    description: useCase.metaDescription,
    path: `/uses/${useCase.slug}`,
  });
}

/** The operator station is the same on every page, so it is fixed here rather than in content. */
const operatorOptions = [
  {
    title: "Laptop and joysticks",
    text: "Set up on any desk, in a site trailer or an office.",
    label:
      "A laptop showing the view from the cab camera, with a joystick on each side.",
    viewBox: "0 0 520 320",
    Drawing: StationFront,
  },
  {
    title: "Wearable control unit",
    text: "Strap it on and operate standing up, within sight of the machine.",
    label:
      "A person in a hard hat wearing a control unit at the waist, with a hand on each of its two joysticks.",
    viewBox: "0 0 520 420",
    Drawing: WearableUnit,
  },
];

const heading =
  "font-display text-4xl leading-[1] tracking-[-0.03em] text-balance sm:text-5xl lg:text-6xl";
const eyebrow = "text-xs font-bold tracking-[0.18em] uppercase";
const shell = "mx-auto w-full max-w-7xl px-5 sm:px-8";

function CtaButton({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <Link
      className={cn(
        "inline-flex items-center gap-2 rounded-full bg-signal px-7 py-4 text-base font-bold text-white transition-transform hover:-translate-y-0.5 hover:bg-signal-strong",
        className,
      )}
      href="/contact"
    >
      {children}
      <ArrowRightIcon aria-hidden="true" className="size-4" />
    </Link>
  );
}

export default async function UseCasePage({ params }: UseCasePageProps) {
  const { slug } = await params;
  const useCase = await getUseCaseBySlug(slug);
  if (!useCase) notFound();

  const path = `/uses/${useCase.slug}`;
  const jsonLd = [
    buildBreadcrumbJsonLd([
      { name: "Home", path: "/" },
      { name: "Uses", path: "/uses" },
      { name: useCase.anchor, path },
    ]),
    buildFaqJsonLd(useCase.faq),
  ];

  return (
    <main id="main-content">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }}
      />

      {/* Hero */}
      <section aria-labelledby="hero-title" className="pt-8 sm:pt-12 lg:pt-14">
        <div
          className={cn(
            shell,
            "grid gap-10 lg:grid-cols-[1fr_1.05fr] lg:items-center lg:gap-14",
          )}
        >
          <div>
            <nav aria-label="Breadcrumb">
              <ol className="flex flex-wrap items-center gap-2 text-sm font-semibold text-ink-muted">
                <li>
                  <Link className="hover:text-ink" href="/uses">
                    Uses
                  </Link>
                </li>
                <li aria-hidden="true">/</li>
                <li aria-current="page" className="text-signal-strong">
                  {useCase.anchor}
                </li>
              </ol>
            </nav>
            <h1
              className="mt-5 font-display text-[clamp(2.4rem,4.2vw,3.9rem)] leading-[0.96] tracking-[-0.04em] text-balance"
              id="hero-title"
            >
              {useCase.hero.title}
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-8 font-medium">
              {useCase.hero.description}
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
              <CtaButton>{useCase.cta.buttonText}</CtaButton>
              <a
                className="inline-flex items-center gap-2 text-base font-bold underline decoration-2 underline-offset-4"
                href="#features"
              >
                See the features
                <ArrowDownIcon aria-hidden="true" className="size-4" />
              </a>
            </div>
          </div>
          <div
            className={cn(
              styles.stage,
              styles.stageNight,
              styles.grid,
              "p-3 sm:p-5",
            )}
          >
            <LinkedRig layout="stacked" />
          </div>
        </div>
        <div aria-hidden="true" className="mt-12 hazard-stripe lg:mt-16" />
      </section>

      {/* Problems */}
      <section
        aria-labelledby="problems-title"
        className="bg-night py-20 text-paper lg:py-28"
      >
        <div className={shell}>
          <div className="grid gap-8 lg:grid-cols-[1.2fr_1fr] lg:items-end lg:gap-14">
            <h2 className={cn(heading, "text-canvas")} id="problems-title">
              {useCase.problems.title}
            </h2>
            <p className="text-lg leading-8 text-paper/85">
              {useCase.problems.description}
            </p>
          </div>
          <ol className="mt-12 grid gap-4 md:grid-cols-3">
            {useCase.problems.items.map((problem, index) => (
              <li
                className="flex flex-col rounded-[1.5rem] border-2 border-paper/35 p-7"
                key={problem.title}
              >
                <span
                  aria-hidden="true"
                  className="font-display text-4xl leading-none text-signal"
                >
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-5 text-xl leading-7 font-bold text-canvas">
                  {problem.title}
                </h3>
                <p className="mt-3 text-base leading-7 text-paper/80">
                  {problem.description}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <div aria-hidden="true" className="hazard-stripe" />

      {/* Solution and the operator station */}
      <section
        aria-labelledby="solution-title"
        className="border-b-2 border-ink bg-paper py-20 lg:py-28"
      >
        <div className={shell}>
          <div className="grid gap-8 lg:grid-cols-[1.2fr_1fr] lg:items-end lg:gap-14">
            <h2 className={heading} id="solution-title">
              {useCase.solution.title}
            </h2>
            <p className="text-lg leading-8 text-ink-muted">
              {useCase.solution.description}
            </p>
          </div>
          <h3 className="mt-16 font-display text-3xl tracking-[-0.03em]">
            Two ways to operate
          </h3>
          <ul className="mt-8 grid gap-6 md:grid-cols-2">
            {operatorOptions.map(({ title, text, label, viewBox, Drawing }) => (
              <li className="flex min-w-0 flex-col" key={title}>
                <div
                  className={cn(
                    styles.stage,
                    styles.grid,
                    "flex flex-1 items-center border-2 border-ink p-4 sm:p-6",
                  )}
                >
                  <svg
                    aria-label={label}
                    className={styles.svg}
                    role="img"
                    viewBox={viewBox}
                  >
                    <Drawing />
                  </svg>
                </div>
                <p className="mt-4 text-xl font-bold tracking-tight">{title}</p>
                <p className="mt-1 text-base leading-7 text-ink-muted">
                  {text}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Features */}
      <section
        aria-labelledby="features-title"
        className="scroll-mt-16 py-20 lg:py-28"
        id="features"
      >
        <div className={shell}>
          <div className="max-w-3xl">
            <h2 className={heading} id="features-title">
              {useCase.features.title}
            </h2>
            <p className="mt-6 text-lg leading-8 text-ink-muted">
              {useCase.features.description}
            </p>
          </div>

          <ol className="mt-14 grid gap-6 lg:gap-8">
            {useCase.features.items.map((feature, index) => (
              <li
                className="grid overflow-hidden rounded-[2rem] border-2 border-ink bg-paper lg:grid-cols-2"
                key={feature.id}
              >
                <div
                  className={cn(
                    "flex flex-col justify-center p-7 sm:p-10 lg:p-12",
                    index % 2 === 1 && "lg:order-2",
                  )}
                >
                  <p className={cn(eyebrow, "flex items-center gap-3")}>
                    <span className="font-display text-2xl tracking-normal text-signal">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="text-signal-strong">
                      {feature.eyebrow}
                    </span>
                  </p>
                  <h3 className="mt-4 font-display text-3xl leading-[1.02] tracking-[-0.03em] text-balance sm:text-4xl">
                    {feature.title}
                  </h3>
                  <p className="mt-5 max-w-lg text-base leading-7 text-ink-muted">
                    {feature.description}
                  </p>
                  <ul className="mt-7 grid gap-3">
                    {feature.highlights.map((highlight) => (
                      <li
                        className="flex items-center gap-3 text-base font-semibold"
                        key={highlight}
                      >
                        <span className="grid size-6 shrink-0 place-items-center rounded-full bg-ink text-canvas">
                          <CheckIcon aria-hidden="true" className="size-3.5" />
                        </span>
                        {highlight}
                      </li>
                    ))}
                  </ul>
                </div>
                <div
                  className={cn(
                    "flex items-center justify-center border-t-2 border-ink bg-canvas p-6 sm:p-10 lg:border-t-0",
                    index % 2 === 1 ? "lg:border-r-2" : "lg:border-l-2",
                  )}
                >
                  <div className="w-full max-w-[420px]">
                    <UseCaseVisual id={feature.id} />
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Questions */}
      <section
        aria-labelledby="questions-title"
        className="border-t-2 border-ink bg-paper py-20 lg:py-28"
      >
        <div className={cn(shell, "grid gap-10 lg:grid-cols-[1fr_1.4fr]")}>
          <h2 className={heading} id="questions-title">
            Questions contractors ask
          </h2>
          <div className="border-t-2 border-ink">
            {useCase.faq.map((item) => (
              <details
                className="group border-b-2 border-ink"
                key={item.question}
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 text-xl font-bold tracking-tight [&::-webkit-details-marker]:hidden">
                  <h3>{item.question}</h3>
                  <PlusIcon
                    aria-hidden="true"
                    className="size-6 shrink-0 transition-transform group-open:rotate-45"
                  />
                </summary>
                <p className="max-w-2xl pb-7 text-base leading-7 text-ink-muted">
                  {item.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Closing action */}
      <div aria-hidden="true" className="hazard-stripe" />
      <section
        aria-labelledby="closing-title"
        className="bg-night py-20 text-paper lg:py-28"
      >
        <div className={cn(shell, "text-center")}>
          <h2
            className="mx-auto max-w-4xl font-display text-5xl leading-[0.96] tracking-[-0.04em] text-balance text-canvas sm:text-6xl lg:text-7xl"
            id="closing-title"
          >
            {useCase.cta.title}
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-paper/85">
            {useCase.cta.description}
          </p>
          <CtaButton className="mt-9">{useCase.cta.buttonText}</CtaButton>
        </div>
      </section>
    </main>
  );
}
