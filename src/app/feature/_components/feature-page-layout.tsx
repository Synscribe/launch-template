import {
  ArrowRightIcon,
  CheckIcon,
  ChevronDownIcon,
  HelpCircleIcon,
} from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";

export const featureShellClass = "mx-auto w-full max-w-7xl px-5 sm:px-8";

export const featureSectionHeadingClass =
  "font-display text-4xl leading-[1] tracking-[-0.03em] text-balance sm:text-5xl lg:text-6xl";

type FeatureHeroProps = {
  eyebrow?: string;
  title: string;
  description: string;
  points: readonly string[];
  ctaLabel: string;
  ctaHref?: string;
  visual: ReactNode;
  visualCaption: string;
};

export function FeatureHero({
  eyebrow = "Excavator teleoperation",
  title,
  description,
  points,
  ctaLabel,
  ctaHref = "/contact",
  visual,
  visualCaption,
}: FeatureHeroProps) {
  return (
    <section
      aria-labelledby="feature-hero-title"
      className="border-b-2 border-ink py-10 sm:py-12 lg:py-16"
    >
      <div
        className={`${featureShellClass} grid gap-10 lg:grid-cols-[1fr_1.05fr] lg:items-center lg:gap-14`}
      >
        <div>
          <p className="text-xs font-bold tracking-[0.18em] text-signal-strong uppercase">
            {eyebrow}
          </p>
          <h1
            className="mt-5 font-display text-[clamp(2.4rem,4.2vw,3.9rem)] leading-[0.96] tracking-[-0.04em] text-balance"
            id="feature-hero-title"
          >
            {title}
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-8 font-medium">
            {description}
          </p>
          <ul className="mt-6 grid gap-3 text-sm font-semibold sm:grid-cols-2">
            {points.map((point) => (
              <li className="flex items-start gap-2.5" key={point}>
                <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-ink text-canvas">
                  <CheckIcon
                    aria-hidden="true"
                    className="size-3"
                    strokeWidth={3}
                  />
                </span>
                {point}
              </li>
            ))}
          </ul>
          <div className="mt-8">
            <Link
              className="inline-flex items-center gap-2 rounded-full bg-signal px-7 py-4 text-base font-bold text-white transition-transform hover:-translate-y-0.5 hover:bg-signal-strong"
              href={ctaHref}
            >
              {ctaLabel}
              <ArrowRightIcon aria-hidden="true" className="size-4" />
            </Link>
          </div>
        </div>

        <div className="rounded-[2rem] border-2 border-ink bg-paper/70 p-4 sm:p-6">
          {visual}
          <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-ink-muted">
            {visualCaption}
          </p>
        </div>
      </div>
    </section>
  );
}

type FeatureSectionIntroProps = {
  eyebrow: string;
  title: string;
  description: string;
  titleId: string;
  align?: "left" | "center";
  tone?: "light" | "dark";
  maxWidth?: "three" | "four";
};

export function FeatureSectionIntro({
  eyebrow,
  title,
  description,
  titleId,
  align = "left",
  tone = "light",
  maxWidth = "three",
}: FeatureSectionIntroProps) {
  const centered = align === "center";
  const dark = tone === "dark";

  return (
    <div
      className={`${maxWidth === "four" ? "max-w-4xl" : "max-w-3xl"} ${centered ? "mx-auto text-center" : ""}`}
    >
      <p
        className={`text-xs font-bold tracking-[0.18em] uppercase ${dark ? "text-canvas" : "text-signal-strong"}`}
      >
        {eyebrow}
      </p>
      <h2
        className={`${featureSectionHeadingClass} mt-4 ${dark ? "text-canvas" : ""}`}
        id={titleId}
      >
        {title}
      </h2>
      <p
        className={`mt-6 text-lg leading-8 ${dark ? "text-paper/80" : "text-ink-muted"}`}
      >
        {description}
      </p>
    </div>
  );
}

type FeaturePremiseProps = {
  title: string;
  description: string;
  details: readonly string[];
};

export function FeaturePremise({
  title,
  description,
  details,
}: FeaturePremiseProps) {
  return (
    <>
      <section
        aria-labelledby="premise-title"
        className="bg-night py-20 text-paper lg:py-24"
      >
        <div
          className={`${featureShellClass} grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-start lg:gap-16`}
        >
          <h2
            className={`${featureSectionHeadingClass} text-canvas`}
            id="premise-title"
          >
            {title}
          </h2>
          <div className="space-y-5 text-lg leading-8 text-paper/80">
            <p className="text-xl leading-8 font-semibold text-canvas">
              {description}
            </p>
            {details.map((detail) => (
              <p key={detail}>{detail}</p>
            ))}
          </div>
        </div>
      </section>
      <div aria-hidden="true" className="hazard-stripe" />
    </>
  );
}

export type FeatureStep = {
  title: string;
  description: string;
};

type FeatureStepsProps = {
  eyebrow: string;
  title: string;
  description: string;
  steps: readonly FeatureStep[];
};

export function FeatureSteps({
  eyebrow,
  title,
  description,
  steps,
}: FeatureStepsProps) {
  return (
    <section aria-labelledby="steps-title" className="py-20 lg:py-28">
      <div
        className={`${featureShellClass} grid gap-12 lg:grid-cols-[0.78fr_1.22fr] lg:gap-16`}
      >
        <FeatureSectionIntro
          description={description}
          eyebrow={eyebrow}
          title={title}
          titleId="steps-title"
        />
        <ol className="border-t-2 border-ink">
          {steps.map((step, index) => (
            <li
              className="grid gap-4 border-b-2 border-ink py-7 sm:grid-cols-[4.5rem_1fr] sm:gap-6 sm:py-8"
              key={step.title}
            >
              <span className="font-display text-4xl leading-none text-signal-strong">
                {String(index + 1).padStart(2, "0")}
              </span>
              <div>
                <h3 className="text-2xl leading-7 font-bold tracking-tight">
                  {step.title}
                </h3>
                <p className="mt-3 text-base leading-7 text-ink-muted">
                  {step.description}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export type FeatureOutcome = {
  title: string;
  description: string;
};

type FeatureOutcomesProps = {
  title: string;
  description: string;
  outcomes: readonly FeatureOutcome[];
};

export function FeatureOutcomes({
  title,
  description,
  outcomes,
}: FeatureOutcomesProps) {
  return (
    <section
      aria-labelledby="outcomes-title"
      className="border-y-2 border-ink bg-canvas py-20 lg:py-28"
    >
      <div className={featureShellClass}>
        <FeatureSectionIntro
          align="center"
          description={description}
          eyebrow="What it means on site"
          title={title}
          titleId="outcomes-title"
        />
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {outcomes.map((outcome) => (
            <article
              className="rounded-[1.75rem] border-2 border-ink bg-paper p-7 sm:p-8"
              key={outcome.title}
            >
              <span className="grid size-10 place-items-center rounded-full bg-signal text-white">
                <CheckIcon
                  aria-hidden="true"
                  className="size-5"
                  strokeWidth={3}
                />
              </span>
              <h3 className="mt-7 text-2xl leading-7 font-bold tracking-tight">
                {outcome.title}
              </h3>
              <p className="mt-4 leading-7 text-ink-muted">
                {outcome.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

type FeatureBoundaryProps = {
  title: string;
  description: string;
  confirmed: readonly string[];
  confirmFirst: readonly string[];
};

export function FeatureBoundary({
  title,
  description,
  confirmed,
  confirmFirst,
}: FeatureBoundaryProps) {
  return (
    <section aria-labelledby="boundary-title" className="py-20 lg:py-28">
      <div className={featureShellClass}>
        <FeatureSectionIntro
          align="center"
          description={description}
          eyebrow="Operating boundary"
          title={title}
          titleId="boundary-title"
        />
        <div className="mt-12 grid overflow-hidden rounded-[2rem] border-2 border-ink bg-paper lg:grid-cols-2">
          <section className="p-7 sm:p-10 lg:border-r-2 lg:border-ink">
            <p className="text-xs font-bold tracking-[0.18em] text-signal-strong uppercase">
              Confirmed capability
            </p>
            <ul className="mt-7 grid gap-4">
              {confirmed.map((item) => (
                <li className="flex items-start gap-3" key={item}>
                  <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-signal text-white">
                    <CheckIcon
                      aria-hidden="true"
                      className="size-3.5"
                      strokeWidth={3}
                    />
                  </span>
                  <span className="leading-7">{item}</span>
                </li>
              ))}
            </ul>
          </section>
          <section className="border-t-2 border-ink bg-canvas p-7 sm:p-10 lg:border-t-0">
            <p className="text-xs font-bold tracking-[0.18em] text-ink-faint uppercase">
              Confirm before deployment
            </p>
            <ul className="mt-7 grid gap-4">
              {confirmFirst.map((item) => (
                <li className="flex items-start gap-3" key={item}>
                  <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full border-2 border-ink">
                    <HelpCircleIcon
                      aria-hidden="true"
                      className="size-3.5"
                      strokeWidth={2.5}
                    />
                  </span>
                  <span className="leading-7">{item}</span>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    </section>
  );
}

export type FeatureQuestion = {
  question: string;
  answer: string;
};

type FeatureFaqProps = {
  featureName: string;
  intro: string;
  questions: readonly FeatureQuestion[];
};

export function FeatureFaq({ featureName, intro, questions }: FeatureFaqProps) {
  return (
    <section
      aria-labelledby="questions-title"
      className="border-t-2 border-ink bg-paper py-20 lg:py-28"
      id="questions"
    >
      <div
        className={`${featureShellClass} grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16`}
      >
        <div>
          <p className="text-xs font-bold tracking-[0.18em] text-signal-strong uppercase">
            {featureName} FAQ
          </p>
          <h2
            className={`${featureSectionHeadingClass} mt-4`}
            id="questions-title"
          >
            Questions contractors ask
          </h2>
          <p className="mt-6 max-w-xl text-lg leading-8 text-ink-muted">
            {intro}
          </p>
        </div>
        <div className="border-t-2 border-ink">
          {questions.map((item) => (
            <details
              className="group border-b-2 border-ink"
              key={item.question}
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-5 py-6 text-xl leading-7 font-bold tracking-tight marker:content-none">
                {item.question}
                <ChevronDownIcon
                  aria-hidden="true"
                  className="size-5 shrink-0 transition-transform group-open:rotate-180"
                />
              </summary>
              <p className="max-w-3xl pb-7 text-base leading-7 text-ink-muted">
                {item.answer}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

export type RelatedFeature = {
  title: string;
  description: string;
  href: string;
};

type FeatureRelatedLinksProps = {
  features: readonly RelatedFeature[];
};

export function FeatureRelatedLinks({ features }: FeatureRelatedLinksProps) {
  return (
    <section
      aria-labelledby="related-title"
      className="bg-night py-20 text-paper lg:py-24"
    >
      <div className={featureShellClass}>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="text-xs font-bold tracking-[0.18em] text-canvas uppercase">
              Keep exploring
            </p>
            <h2
              className="mt-4 font-display text-4xl leading-none tracking-[-0.03em] text-canvas sm:text-5xl"
              id="related-title"
            >
              Related excavator features
            </h2>
          </div>
          <Link
            className="font-bold text-canvas underline underline-offset-4"
            href="/feature"
          >
            View every feature
          </Link>
        </div>
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {features.map((feature) => (
            <Link
              className="group rounded-[1.5rem] border-2 border-paper/35 bg-paper/5 p-6 transition-colors hover:border-canvas hover:bg-paper/10"
              href={feature.href}
              key={feature.href}
            >
              <h3 className="flex items-center justify-between gap-4 text-xl leading-6 font-bold text-canvas">
                {feature.title}
                <ArrowRightIcon
                  aria-hidden="true"
                  className="size-5 shrink-0 transition-transform group-hover:translate-x-1"
                />
              </h3>
              <p className="mt-3 leading-7 text-paper/70">
                {feature.description}
              </p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

type FeatureCtaProps = {
  eyebrow: string;
  title: string;
  description: string;
  label?: string;
};

export function FeatureCta({
  eyebrow,
  title,
  description,
  label = "Book a demo",
}: FeatureCtaProps) {
  return (
    <section className="bg-signal py-16 text-white lg:py-20">
      <div
        className={`${featureShellClass} flex flex-wrap items-center gap-x-10 gap-y-7`}
      >
        <div className="min-w-0 flex-1 basis-[34rem]">
          <p className="text-xs font-bold tracking-[0.18em] text-white/70 uppercase">
            {eyebrow}
          </p>
          <h2 className="mt-4 font-display text-4xl leading-[0.98] tracking-[-0.035em] text-balance sm:text-5xl">
            {title}
          </h2>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-white/85">
            {description}
          </p>
        </div>
        <Link
          className="inline-flex items-center gap-2 rounded-full bg-white px-7 py-4 text-base font-bold text-signal transition-transform hover:-translate-y-0.5 hover:bg-paper"
          href="/contact"
        >
          {label}
          <ArrowRightIcon aria-hidden="true" className="size-4" />
        </Link>
      </div>
    </section>
  );
}
