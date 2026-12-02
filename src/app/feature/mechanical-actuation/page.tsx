import { ArrowRightIcon, CheckIcon, ChevronDownIcon } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";

import { ProjectVisual } from "@/components/visuals/project-visual";
import { buildFaqJsonLd, createPageMetadata, serializeJsonLd } from "@/lib/seo";

import { ActuationOutcomeMap } from "./_components/actuation-outcome-map";
import {
  FeatureHero,
  FeatureRelatedLinks,
  FeatureSectionIntro,
  featureSectionHeadingClass,
} from "@/app/feature/_components/feature-page-layout";
import { HydraulicControlPath } from "./_components/hydraulic-control-path";

const pagePath = "/feature/mechanical-actuation";

export const metadata: Metadata = createPageMetadata({
  title: "Mechanical Actuation for Excavators",
  description:
    "Mechanical actuation moves an excavator's joysticks and pedals from a remote station without rewiring its hydraulic controls or using CAN-bus access.",
  path: pagePath,
  imagePath: `${pagePath}/opengraph-image`,
  imageAlt:
    "Mechanical actuation for excavator teleoperation, showing a remote joystick connected to a clamp-on actuator and the machine's own joystick.",
});

const unchangedParts = [
  "The machine's original joysticks and pedals",
  "The pilot and main hydraulic circuits",
  "Manual operation from the cab",
  "The excavator's existing control layout",
] as const;

const addedParts = [
  "Clamp-on actuators for the joysticks and pedals",
  "Cameras and sensors for the operator's view",
  "A link to the remote operator station",
  "Hardware that can be removed without converting the machine",
] as const;

const comparisonRows = [
  {
    label: "Where the command enters",
    mechanical: "At the machine's physical joystick or pedal",
    electronic: "Through the machine's electronic control signals",
    oem: "Through a manufacturer-designed control system",
  },
  {
    label: "Machine coverage",
    mechanical:
      "Designed for mixed makes, model years and older hydraulic excavators",
    electronic: "Depends on a supported electronic architecture",
    oem: "Limited to the manufacturer's supported models",
  },
  {
    label: "Installation path",
    mechanical: "Clamp-on retrofit installed on site in about two hours",
    electronic: "Requires machine-specific electronic integration",
    oem: "Uses the manufacturer's dealer or installation process",
  },
  {
    label: "Manual cab use",
    mechanical: "The original controls remain available",
    electronic: "Depends on the system design",
    oem: "Depends on the manufacturer's setup",
  },
] as const;

const installationSteps = [
  {
    title: "Confirm the machine",
    description:
      "Send the make, model and year. We check the cab layout and explain what the install requires.",
  },
  {
    title: "Fit the kit on site",
    description:
      "Your on-site crew clamps actuators over the joysticks and pedals, then mounts the cameras and sensors. Installation takes about two hours.",
  },
  {
    title: "Operate remotely or from the cab",
    description:
      "The remote operator uses the station. A local operator can still climb in and use the machine normally.",
  },
  {
    title: "Remove it when needed",
    description:
      "Unclamp the hardware and the excavator returns to stock condition. No control conversion has to be undone.",
  },
] as const;

const questions = [
  {
    question: "Does the retrofit change the hydraulics or need CAN-bus access?",
    answer:
      "No. The actuator moves the joysticks and pedals that already operate the machine. The pilot circuit, main hydraulic circuit and cylinders stay in place, and the retrofit does not need CAN-bus access.",
  },
  {
    question: "Can the excavator still be operated from the cab?",
    answer:
      "Yes. The original controls remain available while the kit is fitted. An operator can climb into the cab and run the excavator by hand.",
  },
  {
    question: "Will mechanical actuation work on an older excavator?",
    answer:
      "The design does not depend on recent electronic controls, which makes older hydraulic excavators addressable. Send the make, model and year so RemoteOperative can confirm the fit for a specific machine.",
  },
  {
    question: "How does mechanical actuation support force feedback?",
    answer:
      "The actuator is physically connected to the machine's control. That connection creates a path for resistance at the excavator to return toward the operator's joysticks over the remote link.",
  },
  {
    question: "Does the excavator operate by itself?",
    answer:
      "No. A human operator remains in control at all times. Mechanical actuation changes where the operator sits. It does not make the excavator autonomous.",
  },
] as const;

const shell = "mx-auto w-full max-w-7xl px-5 sm:px-8";

function DemoButton({ label = "Book a demo" }: { label?: string }) {
  return (
    <Link
      className="inline-flex items-center gap-2 rounded-full bg-signal px-7 py-4 text-base font-bold text-white transition-transform hover:-translate-y-0.5 hover:bg-signal-strong"
      href="/contact"
    >
      {label}
      <ArrowRightIcon aria-hidden="true" className="size-4" />
    </Link>
  );
}

export default function MechanicalActuationPage() {
  const faqJsonLd = buildFaqJsonLd(questions);

  return (
    <main id="main-content">
      <script
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(faqJsonLd) }}
        type="application/ld+json"
      />

      <FeatureHero
        ctaHref="/contact"
        ctaLabel="Check your excavator"
        description="RemoteOperative mounts actuators inside the cab. Each remote joystick movement becomes the same movement at the excavator's existing joystick or pedal. The hydraulic controls stay intact, with no cutting, splicing or reprogramming."
        eyebrow="Excavator teleoperation"
        points={["No CAN-bus access", "Manual cab use stays available"]}
        title="Mechanical actuation moves the machine's own controls"
        visual={<ProjectVisual id="mechanical-actuation" />}
        visualCaption="Orange marks the clamp-on actuator. Grey marks the excavator's original control."
      />

      <section
        aria-labelledby="hydraulic-title"
        className="bg-night py-20 text-paper lg:py-28"
      >
        <div className={shell}>
          <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-end lg:gap-16">
            <h2
              className={`${featureSectionHeadingClass} text-canvas`}
              id="hydraulic-title"
            >
              Why the joystick matters
            </h2>
            <div className="space-y-5 text-lg leading-8 text-paper/80">
              <p>
                On many excavators, the joystick operates a pilot hydraulic
                circuit. That circuit tells the main hydraulics how far and how
                fast to move the boom, arm, bucket and tracks.
              </p>
              <p>
                Many machines have no electronic control layer for a retrofit to
                access. The actuator starts where the operator&apos;s hand
                starts: at the joystick or pedal.
              </p>
            </div>
          </div>
        </div>
      </section>
      <div aria-hidden="true" className="hazard-stripe" />

      <section
        aria-labelledby="control-path-section-title"
        className="scroll-mt-20 py-20 lg:py-28"
        id="how-it-works"
      >
        <div className={shell}>
          <FeatureSectionIntro
            description="The remote command becomes physical movement inside the cab. The excavator then responds through its original hydraulic controls."
            eyebrow="How it works"
            title="From remote joystick to bucket movement"
            titleId="control-path-section-title"
          />
          <div className="mt-12">
            <HydraulicControlPath />
          </div>
        </div>
      </section>

      <section
        aria-labelledby="benefits-title"
        className="border-y-2 border-ink bg-paper py-20 lg:py-28"
      >
        <div className={shell}>
          <FeatureSectionIntro
            align="center"
            description="Moving the physical controls keeps the original machine available while adding a remote way to operate it."
            eyebrow="Why it matters"
            title="Keep more of the excavator you already own"
            titleId="benefits-title"
          />

          <div className="mt-10">
            <ActuationOutcomeMap />
          </div>
        </div>
      </section>

      <section aria-labelledby="boundary-title" className="py-20 lg:py-28">
        <div className={shell}>
          <FeatureSectionIntro
            align="center"
            description="The kit sits over the existing controls. The hydraulics, control layout and manual cab operation stay in place."
            eyebrow="Retrofit boundary"
            title="What changes inside the cab"
            titleId="boundary-title"
          />

          <div className="mt-12 grid overflow-hidden rounded-[2rem] border-2 border-ink bg-paper lg:grid-cols-2">
            <section className="p-7 sm:p-10 lg:border-r-2 lg:border-ink">
              <p className="text-xs font-bold tracking-[0.18em] text-ink-faint uppercase">
                Your excavator keeps
              </p>
              <h3 className="mt-3 text-3xl font-bold tracking-tight">
                The original machine
              </h3>
              <ul className="mt-7 grid gap-4">
                {unchangedParts.map((part) => (
                  <li className="flex items-start gap-3" key={part}>
                    <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full border-2 border-ink">
                      <CheckIcon
                        aria-hidden="true"
                        className="size-3.5"
                        strokeWidth={3}
                      />
                    </span>
                    <span className="leading-7">{part}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section className="border-t-2 border-ink bg-canvas p-7 sm:p-10 lg:border-t-0">
              <p className="text-xs font-bold tracking-[0.18em] text-signal-strong uppercase">
                RemoteOperative adds
              </p>
              <h3 className="mt-3 text-3xl font-bold tracking-tight">
                The removable retrofit
              </h3>
              <ul className="mt-7 grid gap-4">
                {addedParts.map((part) => (
                  <li className="flex items-start gap-3" key={part}>
                    <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-signal text-white">
                      <CheckIcon
                        aria-hidden="true"
                        className="size-3.5"
                        strokeWidth={3}
                      />
                    </span>
                    <span className="leading-7">{part}</span>
                  </li>
                ))}
              </ul>
            </section>
          </div>
        </div>
      </section>

      <section
        aria-labelledby="comparison-title"
        className="border-y-2 border-ink bg-night py-20 text-paper lg:py-28"
      >
        <div className={shell}>
          <FeatureSectionIntro
            description="Remote systems can enter an excavator's control path in different places. The exact installation varies by supplier and machine. The important difference is what the retrofit needs from the excavator before it can work."
            eyebrow="Control approaches"
            maxWidth="four"
            title="Mechanical actuation compared with electronic integration"
            titleId="comparison-title"
            tone="dark"
          />

          <div className="mt-10 md:overflow-x-auto md:rounded-[1.5rem] md:border-2 md:border-paper/35">
            <table className="block w-full text-left md:table md:min-w-[860px] md:border-collapse">
              <thead className="hidden md:table-header-group">
                <tr className="border-b-2 border-paper/35 bg-paper/10">
                  <th
                    className="w-[19%] px-5 py-5 text-sm font-semibold text-paper/65"
                    scope="col"
                  >
                    Question
                  </th>
                  <th
                    className="w-[27%] px-5 py-5 text-sm font-bold text-canvas"
                    scope="col"
                  >
                    Mechanical actuation
                  </th>
                  <th
                    className="w-[27%] px-5 py-5 text-sm font-semibold text-paper/80"
                    scope="col"
                  >
                    Electronic integration
                  </th>
                  <th
                    className="w-[27%] px-5 py-5 text-sm font-semibold text-paper/80"
                    scope="col"
                  >
                    OEM remote option
                  </th>
                </tr>
              </thead>
              <tbody className="block space-y-4 md:table-row-group md:space-y-0">
                {comparisonRows.map((row) => (
                  <tr
                    className="block overflow-hidden rounded-[1.5rem] border-2 border-paper/35 md:table-row md:overflow-visible md:rounded-none md:border-0 md:border-b md:border-paper/20 md:last:border-b-0"
                    key={row.label}
                  >
                    <th
                      className="block border-b border-paper/25 bg-paper/10 px-5 py-4 text-lg leading-6 font-bold text-canvas md:table-cell md:bg-transparent md:px-5 md:py-5 md:text-sm md:font-semibold md:text-paper/65"
                      scope="row"
                    >
                      {row.label}
                    </th>
                    <td className="block border-b border-paper/20 bg-canvas/10 px-5 py-5 text-sm leading-6 font-semibold text-canvas md:table-cell md:border-b-0">
                      <span className="mb-2 block text-xs font-bold tracking-[0.12em] uppercase md:hidden">
                        Mechanical actuation
                      </span>
                      {row.mechanical}
                    </td>
                    <td className="block border-b border-paper/20 px-5 py-5 text-sm leading-6 text-paper/80 md:table-cell md:border-b-0">
                      <span className="mb-2 block text-xs font-bold tracking-[0.12em] text-paper/60 uppercase md:hidden">
                        Electronic integration
                      </span>
                      {row.electronic}
                    </td>
                    <td className="block px-5 py-5 text-sm leading-6 text-paper/80 md:table-cell">
                      <span className="mb-2 block text-xs font-bold tracking-[0.12em] text-paper/60 uppercase md:hidden">
                        OEM remote option
                      </span>
                      {row.oem}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
      <div aria-hidden="true" className="hazard-stripe" />

      <section aria-labelledby="installation-title" className="py-20 lg:py-28">
        <div className={shell}>
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-start lg:gap-16">
            <div className="lg:sticky lg:top-24">
              <p className="text-xs font-bold tracking-[0.18em] text-signal-strong uppercase">
                From fit check to first operation
              </p>
              <h2
                className={`${featureSectionHeadingClass} mt-4`}
                id="installation-title"
              >
                What an installation involves
              </h2>
              <p className="mt-6 max-w-xl text-lg leading-8 text-ink-muted">
                Start with one excavator. The kit is fitted on your site and can
                be removed without turning the machine into a dedicated
                remote-only asset.
              </p>
              <div className="mt-8">
                <DemoButton />
              </div>
            </div>

            <ol className="border-t-2 border-ink">
              {installationSteps.map((step, index) => (
                <li
                  className="grid gap-4 border-b-2 border-ink py-7 sm:grid-cols-[5rem_1fr] sm:gap-7 sm:py-9"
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
        </div>
      </section>

      <section
        aria-labelledby="questions-title"
        className="border-t-2 border-ink bg-paper py-20 lg:py-28"
        id="questions"
      >
        <div
          className={`${shell} grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16`}
        >
          <div>
            <p className="text-xs font-bold tracking-[0.18em] text-signal-strong uppercase">
              Mechanical actuation FAQ
            </p>
            <h2
              className={`${featureSectionHeadingClass} mt-4`}
              id="questions-title"
            >
              Questions contractors ask
            </h2>
            <p className="mt-6 max-w-xl text-lg leading-8 text-ink-muted">
              Fit still needs to be confirmed for your excavator&apos;s make,
              model, year and cab layout.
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

      <FeatureRelatedLinks
        features={[
          {
            title: "Machine-agnostic fitment",
            description:
              "See how the same approach reaches mixed excavator fleets.",
            href: "/feature/machine-agnostic-fitment",
          },
          {
            title: "Two-hour install",
            description: "Review the on-site path from fit check to operation.",
            href: "/feature/two-hour-install",
          },
          {
            title: "Force feedback and hydraulic feel",
            description:
              "Follow resistance from the machine back to the operator.",
            href: "/feature/force-feedback-hydraulic-feel",
          },
        ]}
      />

      <section className="bg-signal py-16 text-white lg:py-20">
        <div
          className={`${shell} flex flex-wrap items-center gap-x-10 gap-y-7`}
        >
          <div className="min-w-0 flex-1 basis-[34rem]">
            <p className="text-xs font-bold tracking-[0.18em] text-white/70 uppercase">
              Start with your machine
            </p>
            <h2 className="mt-4 font-display text-4xl leading-[0.98] tracking-[-0.035em] text-balance sm:text-5xl">
              See the actuator work on your excavator
            </h2>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-white/85">
              Send the make, model and year. We will confirm the fit and show
              you what the installation looks like inside the cab.
            </p>
          </div>
          <Link
            className="inline-flex items-center gap-2 rounded-full bg-white px-7 py-4 text-base font-bold text-signal transition-transform hover:-translate-y-0.5 hover:bg-paper"
            href="/contact"
          >
            Book a demo
            <ArrowRightIcon aria-hidden="true" className="size-4" />
          </Link>
        </div>
      </section>
    </main>
  );
}
