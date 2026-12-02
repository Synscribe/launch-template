import { ArrowDownIcon, ArrowRightIcon, PlusIcon } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";

import styles from "@/components/rig/illustration.module.css";
import { ActuatorLoop, LinkedRig } from "@/components/rig/rig-loops.client";
import { StationFront, WearableUnit } from "@/components/rig/rig-parts";
import { siteConfig } from "@/config/site";
import { buildFaqJsonLd, createPageMetadata, serializeJsonLd } from "@/lib/seo";
import { cn } from "@/lib/utils";

export const metadata: Metadata = createPageMetadata({
  title: "Remote Operated Excavator Retrofit Kit",
  description: siteConfig.description,
  path: "/",
});

const problems = [
  "A job you turned down because you couldn't staff it.",
  "A senior operator who can run a machine but can't climb into one.",
  "An excavator that has sat idle for months.",
];

const steps = [
  {
    title: "Your cab stays stock",
    text: "The joysticks, pedals and hydraulics stay as the manufacturer built them. Nothing is cut, spliced or reprogrammed.",
  },
  {
    title: "The kit goes on in about two hours",
    text: "Actuators clamp over the joysticks and pedals. Cameras mount on the machine. The kit comes off again the same way.",
  },
  {
    title: "Your operator's hand moves the real joystick",
    text: "Each movement at the operator station travels to the cab, where the actuator moves the machine's own joystick. The load on the machine travels back, so the operator feels it.",
  },
  {
    title: "Climb in and run it by hand any time",
    text: "The kit never locks the controls. Anyone can get in the seat and operate the machine the usual way.",
  },
];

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

const fitPoints = [
  {
    title: "Mixed fleets",
    text: "Run machines from different manufacturers from the same operator station.",
  },
  {
    title: "Older machines",
    text: "A machine with no electronic controls works the same as a new one.",
  },
  {
    title: "Nothing permanent",
    text: "Take the kit off and the machine is back to stock.",
  },
];

const uses = [
  {
    title: "Fill a seat without hiring",
    text: "An operator you already have runs a second machine from somewhere else.",
  },
  {
    title: "Run a second shift",
    text: "Add hours on the machine without sending a second crew to site.",
  },
  {
    title: "Keep experienced operators working",
    text: "An operator who can no longer climb into a cab can still run the machine.",
  },
  {
    title: "Work where a person can't go",
    text: "Demolition, unstable ground and contaminated soil, with nobody in the cab.",
  },
];

// "Person and object detection" joins this list once TODO_CLIENT_SAFETY_LAYER
// is confirmed. See docs/home-page-plan.md, section 7.
const safetyPoints = [
  {
    title: "Supervisor take-over",
    text: "A supervisor can take control of a machine at any time.",
  },
  {
    title: "Remote start and stop",
    text: "Turn a machine on or off from the operator station.",
  },
  {
    title: "Several machines, one station",
    text: "Switch between excavators and sites without driving between jobs, and see how each operator is performing.",
  },
];

const startSteps = [
  {
    title: "Book a demo",
    text: "We show you the kit and the operator station, and ask about your fleet.",
  },
  {
    title: "We look at your machine",
    text: "We confirm fit and check the connection on your site.",
  },
  {
    title: "Install in an afternoon",
    text: "About two hours per machine.",
  },
  {
    title: "Operate remotely",
    text: "Your operator runs the machine. Add more machines when you are ready.",
  },
];

// Only questions with a confirmed answer are published. Range, connection
// loss, warranty and pricing wait on the client (docs/home-page-plan.md).
const questions = [
  {
    question: "Can excavators be remote controlled?",
    answer:
      "Yes. Some manufacturers sell remote control for their own newer machines. RemoteOperative is a retrofit kit that adds remote operation to a hydraulic excavator of any make, model or year.",
  },
  {
    question: "Will it work on my make and model?",
    answer:
      "The kit moves the joysticks and pedals directly, so it does not depend on the brand or the machine's electronics. Send us the make, model and year and we will confirm.",
  },
  {
    question: "How long does installation take?",
    answer:
      "About two hours per machine. The kit is removable and leaves the machine as it was.",
  },
  {
    question: "Can the machine still be operated by hand?",
    answer:
      "Yes. The kit never blocks the controls. An operator can climb in and run the machine normally at any time.",
  },
  {
    question: "Does the operator feel the machine?",
    answer:
      "Yes. Force feedback returns the machine's resistance to the operator's joysticks, and engine sound is streamed to the operator station.",
  },
  {
    question: "What does the operator need?",
    answer:
      "Either a laptop and a pair of joysticks on a desk, or the wearable control unit for operating within sight of the machine.",
  },
];

const heading =
  "font-display text-4xl leading-[1] tracking-[-0.03em] text-balance sm:text-5xl lg:text-6xl";
const eyebrow = "text-xs font-bold tracking-[0.18em] uppercase";
const shell = "mx-auto w-full max-w-7xl px-5 sm:px-8";

function DemoButton({ className }: { className?: string }) {
  return (
    <Link
      className={cn(
        "inline-flex items-center gap-2 rounded-full bg-signal px-7 py-4 text-base font-bold text-white transition-transform hover:-translate-y-0.5 hover:bg-signal-strong",
        className,
      )}
      href="/contact"
    >
      Book a demo
      <ArrowRightIcon aria-hidden="true" className="size-4" />
    </Link>
  );
}

function StepNumber({ value }: { value: number }) {
  return (
    <span
      aria-hidden="true"
      className="font-display text-5xl leading-none text-signal"
    >
      {String(value).padStart(2, "0")}
    </span>
  );
}

const fieldClass =
  "mt-2 w-full rounded-xl border-2 border-paper/25 bg-paper/10 px-4 py-3 text-base text-paper placeholder:text-paper/45 focus:border-canvas focus:outline-none";

export default function HomePage() {
  return (
    <main id="main-content">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd(buildFaqJsonLd(questions)),
        }}
      />

      {/* 1. Hero */}
      <section aria-labelledby="hero-title" className="pt-12 sm:pt-16 lg:pt-20">
        <div className={shell}>
          <p className={cn(eyebrow, "text-signal-strong")}>
            Retrofit kit for hydraulic excavators
          </p>
          <h1
            className="mt-5 max-w-6xl font-display text-[clamp(2.4rem,5.4vw,4.75rem)] leading-[0.96] tracking-[-0.04em] text-balance"
            id="hero-title"
          >
            Remote operated excavator retrofit for the machine you already own
          </h1>
          <div className="mt-8 grid gap-7 lg:grid-cols-[1.5fr_1fr] lg:items-end lg:gap-14">
            <p className="max-w-3xl text-lg leading-8 font-medium sm:text-xl sm:leading-9">
              RemoteOperative is a retrofit kit and software that lets your
              operator run a hydraulic excavator from a site trailer, an office,
              or another state. It fits any make, model or year, installs in
              about two hours, and the machine still works by hand.
            </p>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-4 lg:justify-end">
              <DemoButton />
              <a
                className="inline-flex items-center gap-2 text-base font-bold underline decoration-2 underline-offset-4"
                href="#how-it-works"
              >
                See how it works
                <ArrowDownIcon aria-hidden="true" className="size-4" />
              </a>
            </div>
          </div>
        </div>
        <div className={cn(shell, "mt-12 lg:mt-16")}>
          <div
            className={cn(
              styles.stage,
              styles.stageNight,
              styles.grid,
              "p-3 sm:p-6",
            )}
          >
            <div className="hidden md:block">
              <LinkedRig />
            </div>
            <div className="md:hidden">
              <LinkedRig layout="stacked" />
            </div>
          </div>
        </div>
        <div aria-hidden="true" className="mt-12 hazard-stripe lg:mt-16" />
      </section>

      {/* 2. Problem */}
      <section
        aria-labelledby="problem-title"
        className="bg-night py-20 text-paper lg:py-28"
      >
        <div className={shell}>
          <div className="grid gap-8 lg:grid-cols-[1.2fr_1fr] lg:items-end lg:gap-14">
            <h2 className={cn(heading, "text-canvas")} id="problem-title">
              You have the excavators. You can&apos;t fill the seats.
            </h2>
            <p className="text-lg leading-8 text-paper/85">
              Skilled operators are hard to find and harder to replace. A
              machine with nobody to run it earns nothing. RemoteOperative lets
              the operators you already have run more of your fleet, from
              wherever they are.
            </p>
          </div>
          <ul className="mt-12 grid gap-4 md:grid-cols-3">
            {problems.map((problem) => (
              <li
                className="rounded-[1.5rem] border-2 border-paper/35 p-7 text-xl leading-7 font-semibold"
                key={problem}
              >
                {problem}
              </li>
            ))}
          </ul>
        </div>
      </section>
      <div aria-hidden="true" className="hazard-stripe" />

      {/* 3. What RemoteOperative is */}
      <section aria-labelledby="what-title" className="py-20 lg:py-28">
        <div className={shell}>
          <h2 className={cn(eyebrow, "text-signal-strong")} id="what-title">
            What RemoteOperative is
          </h2>
          <p className="mt-6 max-w-6xl font-display text-3xl leading-[1.08] tracking-[-0.03em] sm:text-4xl lg:text-5xl">
            RemoteOperative is a remote operated excavator retrofit kit for
            contractors that fits any make, model or year and installs in about
            two hours. The kit moves the machine&apos;s own joysticks and
            pedals. Your operator works from a laptop and joysticks, feels the
            machine push back, and hears the engine.
          </p>
        </div>
      </section>

      {/* 4. How it works */}
      <section
        aria-labelledby="how-title"
        className="scroll-mt-16 border-y-2 border-ink bg-paper py-20 lg:py-28"
        id="how-it-works"
      >
        <div className={shell}>
          <div className="max-w-3xl">
            <h2 className={heading} id="how-title">
              How remote excavator operation works
            </h2>
            <p className="mt-6 text-lg leading-8 text-ink-muted">
              The kit works the controls the way a hand does. Here is what
              happens in the cab.
            </p>
          </div>

          <div className="mt-12 grid gap-10 lg:grid-cols-2 lg:gap-14">
            <div className="lg:sticky lg:top-24 lg:self-start">
              <div
                className={cn(
                  styles.stage,
                  styles.stageNight,
                  styles.grid,
                  "p-4 sm:p-6",
                )}
              >
                <ActuatorLoop />
              </div>
              <p className="mt-3 text-sm leading-6 text-ink-muted">
                The orange actuator is the kit. The grey joystick is the one
                your machine came with.
              </p>
            </div>
            <ol className="grid gap-4">
              {steps.map((step, index) => (
                <li
                  className="grid grid-cols-[auto_1fr] gap-x-6 rounded-[1.5rem] border-2 border-ink bg-canvas p-7"
                  key={step.title}
                >
                  <StepNumber value={index + 1} />
                  <div>
                    <h3 className="text-2xl leading-7 font-bold tracking-tight">
                      {step.title}
                    </h3>
                    <p className="mt-3 text-base leading-7">{step.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <div className="mt-20">
            <h3 className="font-display text-3xl leading-[1.05] tracking-[-0.03em] sm:text-4xl">
              Two ways to operate
            </h3>
            <ul className="mt-8 grid gap-6 md:grid-cols-2">
              {operatorOptions.map(
                ({ title, text, label, viewBox, Drawing }) => (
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
                    <p className="mt-4 text-xl font-bold tracking-tight">
                      {title}
                    </p>
                    <p className="mt-1 text-base leading-7 text-ink-muted">
                      {text}
                    </p>
                  </li>
                ),
              )}
            </ul>
            <div className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-5 rounded-[1.5rem] bg-night p-8 text-paper sm:p-10">
              <p className="flex-1 basis-72 font-display text-3xl leading-[1.05] tracking-[-0.03em] text-canvas">
                Now try it on your own excavator.
              </p>
              <DemoButton />
            </div>
          </div>
        </div>
      </section>

      {/* 5. Fit */}
      <section
        aria-labelledby="fit-title"
        className="scroll-mt-16 py-20 lg:py-28"
        id="fit"
      >
        <div className={cn(shell, "grid gap-12 lg:grid-cols-[1.1fr_1fr]")}>
          <div>
            <h2 className={heading} id="fit-title">
              Works on the excavator you already own
            </h2>
            <p className="mt-6 max-w-xl text-lg leading-8 font-medium">
              The kit moves the joysticks and pedals directly, so it does not
              depend on the machine&apos;s electronics. One kit fits a mixed
              fleet: any make, any model, any year.
            </p>
            <dl className="mt-10 grid gap-6 border-t-2 border-ink pt-8 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3">
              {fitPoints.map((point) => (
                <div key={point.title}>
                  <dt className="text-lg font-bold">{point.title}</dt>
                  <dd className="mt-2 text-base leading-7 text-ink-muted">
                    {point.text}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <form
            action="/contact"
            className="self-start rounded-[1.5rem] bg-night p-7 text-paper sm:p-10"
            method="get"
          >
            <h3 className="font-display text-3xl leading-[1.05] tracking-[-0.03em] text-canvas">
              Check your excavator
            </h3>
            <p className="mt-3 text-base leading-7 text-paper/80">
              We reply with what an install on your machine involves.
            </p>
            <div className="mt-7 grid gap-5 sm:grid-cols-[1fr_1fr_7rem]">
              <label className="text-sm font-semibold">
                Make
                <input
                  autoComplete="off"
                  className={fieldClass}
                  maxLength={60}
                  name="make"
                  required
                  type="text"
                />
              </label>
              <label className="text-sm font-semibold">
                Model
                <input
                  autoComplete="off"
                  className={fieldClass}
                  maxLength={60}
                  name="model"
                  required
                  type="text"
                />
              </label>
              <label className="text-sm font-semibold">
                Year
                <input
                  autoComplete="off"
                  className={fieldClass}
                  inputMode="numeric"
                  maxLength={4}
                  name="year"
                  pattern="[0-9]{4}"
                  title="A four-digit year"
                  type="text"
                />
              </label>
            </div>
            <button
              className="mt-7 inline-flex items-center gap-2 rounded-full bg-signal px-7 py-4 text-base font-bold text-white transition-transform hover:-translate-y-0.5 hover:bg-signal-strong"
              type="submit"
            >
              Check my excavator
              <ArrowRightIcon aria-hidden="true" className="size-4" />
            </button>
          </form>
        </div>
      </section>

      {/* 6. Uses */}
      <section
        aria-labelledby="uses-title"
        className="border-y-2 border-ink bg-paper py-20 lg:py-28"
      >
        <div className={shell}>
          <h2 className={cn(heading, "max-w-4xl")} id="uses-title">
            What contractors use remote operation for
          </h2>
          <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {uses.map((use) => (
              <li
                className="rounded-[1.5rem] border-2 border-ink bg-canvas p-7"
                key={use.title}
              >
                <h3 className="text-2xl leading-7 font-bold tracking-tight">
                  {use.title}
                </h3>
                <p className="mt-4 text-base leading-7">{use.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 7. Safety and control */}
      <div aria-hidden="true" className="hazard-stripe" />
      <section
        aria-labelledby="safety-title"
        className="bg-night py-20 text-paper lg:py-28"
      >
        <div className={shell}>
          <div className="grid gap-8 lg:grid-cols-[1.2fr_1fr] lg:items-end lg:gap-14">
            <h2 className={cn(heading, "text-canvas")} id="safety-title">
              Keep people out of the swing radius
            </h2>
            <p className="text-lg leading-8 text-paper/85">
              Remote operation takes the operator out of the cab and away from
              the machine. One station can also run more than one excavator, on
              one site or several.
            </p>
          </div>
          <dl className="mt-12 grid gap-4 md:grid-cols-3">
            {safetyPoints.map((point) => (
              <div
                className="rounded-[1.5rem] border-2 border-paper/35 p-7"
                key={point.title}
              >
                <dt className="text-xl font-bold text-canvas">{point.title}</dt>
                <dd className="mt-3 text-base leading-7 text-paper/85">
                  {point.text}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
      <div aria-hidden="true" className="hazard-stripe" />

      {/* 8. Start with one excavator */}
      <section aria-labelledby="start-title" className="py-20 lg:py-28">
        <div className={shell}>
          <h2 className={heading} id="start-title">
            Start with one excavator
          </h2>
          <ol className="mt-12 grid gap-x-8 gap-y-10 border-t-2 border-ink pt-10 sm:grid-cols-2 lg:grid-cols-4">
            {startSteps.map((step, index) => (
              <li key={step.title}>
                <StepNumber value={index + 1} />
                <h3 className="mt-4 text-xl font-bold tracking-tight">
                  {step.title}
                </h3>
                <p className="mt-2 text-base leading-7 text-ink-muted">
                  {step.text}
                </p>
              </li>
            ))}
          </ol>
          <div className="mt-14 flex flex-wrap items-center gap-x-10 gap-y-6 rounded-[1.5rem] border-2 border-ink bg-paper p-8 sm:p-10">
            <div className="flex-1 basis-80">
              <h3 className="text-2xl font-bold tracking-tight">
                What does it cost?
              </h3>
              <p className="mt-2 text-base leading-7 text-ink-muted">
                Pricing depends on how many machines you fit. Book a demo and we
                will quote for your fleet.
              </p>
            </div>
            <DemoButton />
          </div>
        </div>
      </section>

      {/* 9. Questions */}
      <section
        aria-labelledby="questions-title"
        className="scroll-mt-16 border-t-2 border-ink bg-paper py-20 lg:py-28"
        id="questions"
      >
        <div className={cn(shell, "grid gap-10 lg:grid-cols-[1fr_1.4fr]")}>
          <h2 className={heading} id="questions-title">
            Questions contractors ask
          </h2>
          <div className="border-t-2 border-ink">
            {questions.map((item) => (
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

      {/* 10. Closing action */}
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
            Try it on one excavator
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-paper/85">
            Book a demo and we will show you the kit, the operator station, and
            what an install on your machine involves.
          </p>
          <DemoButton className="mt-9" />
        </div>
      </section>
    </main>
  );
}
