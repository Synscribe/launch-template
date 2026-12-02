import { ArrowRightIcon } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";

import {
  FeatureCta,
  featureShellClass,
} from "@/app/feature/_components/feature-page-layout";
import { ProjectVisual } from "@/components/visuals/project-visual";
import { createPageMetadata } from "@/lib/seo";

const pagePath = "/feature";

export const metadata: Metadata = createPageMetadata({
  title: "Excavator Teleoperation Features",
  description:
    "Excavator teleoperation features explained in depth, from mechanical actuation and mixed-fleet fitment to operator feedback, remote links and supervision.",
  path: pagePath,
  imagePath: `${pagePath}/opengraph-image`,
  imageAlt:
    "RemoteOperative excavator teleoperation features from machine controls to operator feedback and fleet operation.",
});

const groups = [
  {
    id: "fit-and-control",
    eyebrow: "Fit and control",
    title: "Put remote control on the excavator you already own",
    description:
      "These features explain what changes inside the cab, which machines can be fitted, and how the original excavator remains available.",
    features: [
      {
        title: "Mechanical actuation",
        description:
          "Move the machine's own joysticks and pedals without changing its hydraulic controls.",
        href: "/feature/mechanical-actuation",
        visualId: "mechanical-actuation",
      },
      {
        title: "Machine-agnostic fitment",
        description:
          "Address mixed makes, models, years and older hydraulic excavators.",
        href: "/feature/machine-agnostic-fitment",
        visualId: "machine-agnostic-fitment",
      },
      {
        title: "Two-hour install",
        description: "Fit a clamp-on retrofit on site in about two hours.",
        href: "/feature/two-hour-install",
        visualId: "two-hour-install",
      },
      {
        title: "Manual operation preserved",
        description:
          "Keep the original cab controls available for a local operator.",
        href: "/feature/manual-operation-preserved",
        visualId: "manual-operation-preserved",
      },
    ],
  },
  {
    id: "operator-feedback",
    eyebrow: "Operator feedback",
    title: "Give the remote operator the machine's response",
    description:
      "The operator needs more than a command path. These features carry the view, sound, resistance and connection information back to the station.",
    features: [
      {
        title: "Force feedback and hydraulic feel",
        description:
          "Return resistance from the physical controls toward the operator's hand.",
        href: "/feature/force-feedback-hydraulic-feel",
        visualId: "force-feedback-hydraulic-feel",
      },
      {
        title: "Engine audio",
        description:
          "Hear engine load and track response during a remote session.",
        href: "/feature/engine-audio",
        visualId: "engine-audio",
      },
      {
        title: "Camera and sensor stack",
        description:
          "Build multiple views and depth cues around the excavator and task.",
        href: "/feature/camera-sensor-stack",
        visualId: "camera-sensor-stack",
      },
      {
        title: "Low-latency link",
        description:
          "Carry control, video, audio and force feedback on one connection.",
        href: "/feature/low-latency-link",
        visualId: "low-latency-link",
      },
      {
        title: "LOS and NLOS operation",
        description:
          "Work within sight or from another approved location when the network supports it.",
        href: "/feature/los-and-nlos",
        visualId: "los-and-nlos",
      },
    ],
  },
  {
    id: "fleet-operation",
    eyebrow: "Fleet operation",
    title: "Run prepared machines from one remote station",
    description:
      "These features cover the complete session, switching between fitted excavators, and a separate supervisor intervention path.",
    features: [
      {
        title: "Remote start and stop",
        description:
          "Begin and end a prepared excavator session from the station.",
        href: "/feature/remote-start-stop",
        visualId: "remote-start-stop",
      },
      {
        title: "Multi-machine, multi-site",
        description:
          "Switch between fitted excavators and work locations, one machine at a time.",
        href: "/feature/multi-machine-multi-site",
        visualId: "multi-machine-multi-site",
      },
      {
        title: "Supervisor takeover and safety",
        description:
          "Add an authorized supervisor control path and another site signal.",
        href: "/feature/supervisor-takeover-safety",
        visualId: "supervisor-takeover-safety",
      },
    ],
  },
] as const;

export default function FeatureHubPage() {
  return (
    <main id="main-content">
      <section className="border-b-2 border-ink py-8 sm:py-10 lg:py-12">
        <div
          className={`${featureShellClass} grid gap-5 lg:grid-cols-[1.15fr_0.85fr] lg:items-end lg:gap-10`}
        >
          <div>
            <p className="text-xs font-bold tracking-[0.18em] text-signal-strong uppercase">
              RemoteOperative system
            </p>
            <h1 className="mt-4 max-w-4xl font-display text-[clamp(2.2rem,4vw,3.75rem)] leading-[0.95] tracking-[-0.04em] text-balance">
              Excavator teleoperation features
            </h1>
          </div>
          <p className="max-w-2xl text-base leading-7 font-medium sm:text-lg sm:leading-8">
            Excavator teleoperation features cover the retrofit, operator
            feedback, remote link, and controls for fitted machines and sites.
            See how each part works and what your deployment needs.
          </p>
        </div>
      </section>

      <nav
        aria-label="Feature categories"
        className="border-b-2 border-ink bg-paper"
      >
        <div
          className={`${featureShellClass} flex flex-nowrap justify-between gap-2 py-2 text-sm font-bold sm:justify-start sm:gap-x-7`}
        >
          {groups.map((group) => (
            <a
              className="inline-flex min-h-11 items-center py-2 underline-offset-4 hover:text-signal-strong hover:underline"
              href={`#${group.id}`}
              key={group.id}
            >
              {group.eyebrow}
            </a>
          ))}
        </div>
      </nav>

      {groups.map((group) => (
        <section
          aria-labelledby={`${group.id}-title`}
          className="scroll-mt-24 border-b-2 border-ink py-16 lg:py-20"
          id={group.id}
          key={group.id}
        >
          <div className={featureShellClass}>
            <div className="max-w-3xl">
              <p className="text-xs font-bold tracking-[0.18em] text-signal-strong uppercase">
                {group.eyebrow}
              </p>
              <h2
                className="mt-4 font-display text-3xl leading-[1] tracking-[-0.03em] text-balance sm:text-4xl lg:text-5xl"
                id={`${group.id}-title`}
              >
                {group.title}
              </h2>
              <p className="mt-5 max-w-2xl text-lg leading-8 text-ink-muted">
                {group.description}
              </p>
            </div>

            <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
              {group.features.map((feature) => (
                <Link
                  className="group flex min-w-0 flex-col overflow-hidden rounded-[1.5rem] border-2 border-ink bg-paper transition-transform hover:-translate-y-1 focus-visible:outline-4 focus-visible:outline-offset-4 focus-visible:outline-signal"
                  href={feature.href}
                  key={feature.href}
                >
                  <div
                    aria-hidden="true"
                    className="flex h-80 items-center justify-center overflow-hidden border-b-2 border-ink bg-canvas/55"
                  >
                    <div className="w-[113.64%] shrink-0 scale-[0.88]">
                      <ProjectVisual id={feature.visualId} />
                    </div>
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <h3 className="text-2xl leading-7 font-bold tracking-tight">
                      {feature.title}
                    </h3>
                    <p className="mt-4 flex-1 leading-7 text-ink-muted">
                      {feature.description}
                    </p>
                    <span className="mt-6 inline-flex items-center gap-2 font-bold text-signal-strong">
                      Explore feature{" "}
                      <ArrowRightIcon
                        aria-hidden="true"
                        className="size-4 transition-transform group-hover:translate-x-1"
                      />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      ))}
      <FeatureCta
        description="Share the first excavator, work area and operator location. We will show which parts of the system matter for that deployment."
        eyebrow="Start with the actual job"
        title="Choose the first feature path from your machine"
      />
    </main>
  );
}
