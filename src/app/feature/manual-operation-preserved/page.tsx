import type { Metadata } from "next";

import {
  FeatureBoundary,
  FeatureCta,
  FeatureFaq,
  FeatureHero,
  FeatureOutcomes,
  FeaturePremise,
  FeatureRelatedLinks,
  FeatureSteps,
} from "@/app/feature/_components/feature-page-layout";
import { ProjectVisual } from "@/components/visuals/project-visual";
import { buildFaqJsonLd, createPageMetadata, serializeJsonLd } from "@/lib/seo";

const pagePath = "/feature/manual-operation-preserved";

export const metadata: Metadata = createPageMetadata({
  title: "Manual Operation Preserved in Excavators",
  description:
    "Manual operation preserved means the excavator's original cab controls stay available after the remote retrofit, so a local operator can still use the machine.",
  path: pagePath,
  imagePath: `${pagePath}/opengraph-image`,
  imageAlt:
    "Manual excavator operation preserved alongside a remote operator station.",
});

const steps = [
  {
    title: "Fit over the original controls",
    description:
      "The retrofit mounts onto the joysticks and pedals instead of replacing the cab control system.",
  },
  {
    title: "Operate from the remote station",
    description:
      "A human operator sends commands to the actuators while working away from the machine.",
  },
  {
    title: "Return to the cab when needed",
    description:
      "A local operator can still sit in the cab and use the excavator's original controls by hand.",
  },
  {
    title: "Remove the retrofit",
    description:
      "The clamp-on hardware can be taken off when the excavator needs its stock setup.",
  },
] as const;

const outcomes = [
  {
    title: "Keep the cab useful",
    description:
      "The excavator can still handle work that calls for a local operator in the seat.",
  },
  {
    title: "Avoid a remote-only asset",
    description:
      "The retrofit adds another operating position without permanently converting the machine.",
  },
  {
    title: "Move the kit with the work",
    description:
      "A reversible installation keeps fleet planning flexible when site needs change.",
  },
] as const;

const questions = [
  {
    question: "Can an operator still use the cab?",
    answer:
      "Yes. The excavator's original joysticks and pedals stay in place and remain available for manual operation.",
  },
  {
    question: "Does the retrofit lock out the original controls?",
    answer:
      "No. The system is designed to preserve manual cab operation. The site still needs a clear procedure for deciding which operating position is active.",
  },
  {
    question:
      "Can the remote and cab operators control the machine at the same time?",
    answer:
      "The public feature definition does not promise simultaneous control. A deployment should define one active operator and confirm the handoff procedure before work begins.",
  },
  {
    question: "Can the excavator return to stock condition?",
    answer:
      "Yes. Removing the clamp-on hardware returns the machine to its original control setup.",
  },
  {
    question: "Is the excavator autonomous in remote mode?",
    answer:
      "No. A human operator remains responsible for every movement, whether operating from the remote station or from the cab.",
  },
] as const;

export default function ManualOperationPreservedPage() {
  return (
    <main id="main-content">
      <script
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd(buildFaqJsonLd(questions)),
        }}
        type="application/ld+json"
      />
      <FeatureHero
        ctaLabel="See both operating positions"
        description="RemoteOperative adds a remote station without taking the cab away. The original joysticks and pedals remain available, so the excavator can return to local work when the job calls for it."
        points={["Original cab controls remain", "Retrofit can be removed"]}
        title="Manual operation preserved after the remote retrofit"
        visual={<ProjectVisual id="manual-operation-preserved" />}
        visualCaption="The operator can work from the remote station or return to the excavator cab."
      />
      <FeaturePremise
        description="A remote-only conversion can make a useful excavator less flexible. Crews still need the cab for ordinary jobs, transport, setup and site-specific work."
        details={[
          "RemoteOperative keeps the existing controls in place. The retrofit adds another operating position instead of replacing the first one.",
          "The site remains responsible for a clear handoff procedure so everyone knows which operator has control.",
        ]}
        title="Remote work should not take the cab away"
      />
      <FeatureSteps
        description="The operating position can change while the excavator's original control system stays in place."
        eyebrow="Two operating positions"
        steps={steps}
        title="Use the remote station or return to the cab"
      />
      <FeatureOutcomes
        description="Preserving manual operation keeps the retrofit from narrowing what the excavator can do next."
        outcomes={outcomes}
        title="Add remote work without dedicating the machine"
      />
      <FeatureBoundary
        confirmed={[
          "Original joysticks and pedals remain installed",
          "A local operator can use the cab",
          "Retrofit is removable",
          "A human operator remains in control",
        ]}
        confirmFirst={[
          "Who is the active operator",
          "Site handoff and lockout procedure",
          "Pre-start communication between crew members",
          "Machine-specific fit and control checks",
        ]}
        description="The hardware preserves both operating positions. The operating procedure must prevent ambiguity about who is in control at any moment."
        title="One machine still needs one clear operator"
      />
      <FeatureFaq
        featureName="Manual operation preserved"
        intro="The capability is straightforward. The site procedure for changing operators still needs to be agreed before work starts."
        questions={questions}
      />
      <FeatureRelatedLinks
        features={[
          {
            title: "Mechanical actuation",
            description:
              "See how the kit moves the controls without replacing them.",
            href: "/feature/mechanical-actuation",
          },
          {
            title: "Two-hour install",
            description: "Review the reversible on-site installation.",
            href: "/feature/two-hour-install",
          },
          {
            title: "Supervisor takeover and safety",
            description: "Understand the separate supervisor control layer.",
            href: "/feature/supervisor-takeover-safety",
          },
        ]}
      />
      <FeatureCta
        description="See how the retrofit sits inside the cab and how your team can plan the operating handoff."
        eyebrow="Keep the machine flexible"
        title="Run remote work without giving up the cab"
      />
    </main>
  );
}
