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

const pagePath = "/feature/machine-agnostic-fitment";

export const metadata: Metadata = createPageMetadata({
  title: "Machine-Agnostic Fitment for Excavators",
  description:
    "Machine-agnostic fitment brings remote operation to mixed excavator fleets, including older machines, without depending on one electronic control system.",
  path: pagePath,
  imagePath: `${pagePath}/opengraph-image`,
  imageAlt:
    "Machine-agnostic fitment for different excavator makes, models and years.",
});

const steps = [
  {
    title: "Identify the excavator",
    description:
      "Share the make, model, year and cab layout. The fit check starts with the controls the operator already uses.",
  },
  {
    title: "Match the physical controls",
    description:
      "Actuator mounts are configured around the machine's joysticks and pedals instead of a specific electronic architecture.",
  },
  {
    title: "Fit the common system",
    description:
      "The operator station, cameras, sensors and remote link follow the same operating approach across the fleet.",
  },
  {
    title: "Confirm operation on site",
    description:
      "The installation is checked on the actual excavator before it enters remote work.",
  },
] as const;

const outcomes = [
  {
    title: "Address a mixed fleet",
    description:
      "Plan remote operation across different makes, model years and cab layouts without replacing every excavator.",
  },
  {
    title: "Keep older machines useful",
    description:
      "A machine does not need a recent electronic control layer before it can be considered for the retrofit.",
  },
  {
    title: "Use one operating approach",
    description:
      "Operators learn a consistent remote station while the retrofit adapts to each excavator's physical controls.",
  },
] as const;

const questions = [
  {
    question: "Does one identical kit fit every excavator?",
    answer:
      "The system uses one common retrofit approach, but actuator mounts and installation details are matched to each machine's physical controls. Fit is confirmed from the make, model, year and cab layout.",
  },
  {
    question: "Can it fit an older hydraulic excavator?",
    answer:
      "Yes, older hydraulic excavators are part of the intended fit because the retrofit moves the physical controls. A machine-specific fit check is still required.",
  },
  {
    question: "Does the excavator need CAN-bus access?",
    answer:
      "No. RemoteOperative acts at the joysticks and pedals instead of depending on CAN-bus access or a supported electronic control system.",
  },
  {
    question: "Can a mixed-brand fleet use the same remote station?",
    answer:
      "The remote operating approach is designed to remain consistent across fitted excavators. Each machine still receives its own fit confirmation and on-site setup.",
  },
  {
    question: "Does this make the excavator autonomous?",
    answer:
      "No. A human operator remains in control. Machine-agnostic fitment changes which excavators can connect to the remote station, not who operates them.",
  },
] as const;

export default function MachineAgnosticFitmentPage() {
  return (
    <main id="main-content">
      <script
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd(buildFaqJsonLd(questions)),
        }}
        type="application/ld+json"
      />
      <FeatureHero
        ctaLabel="Check your fleet"
        description="RemoteOperative fits the physical controls in an excavator cab. That gives mixed fleets a path to remote operation without waiting for every machine to share the same make, year or electronic system."
        points={[
          "Built for mixed excavator fleets",
          "Older hydraulic machines included",
        ]}
        title="Machine-agnostic fitment for mixed excavator fleets"
        visual={<ProjectVisual id="machine-agnostic-fitment" />}
        visualCaption="The excavator changes. The remote operating system stays familiar."
      />
      <FeaturePremise
        description="Most fleets are not standardized. A remote system that depends on one supported electronic architecture leaves useful machines behind."
        details={[
          "RemoteOperative starts at the controls already in the cab. The retrofit can be matched to different joystick, pedal and cab layouts.",
          "That keeps the fit question practical: which excavator is on your site, and what does its control layout require?",
        ]}
        title="Your fleet should not need to match first"
      />
      <FeatureSteps
        description="The common system stays consistent while the hardware is matched to the excavator in front of you."
        eyebrow="How fitment works"
        steps={steps}
        title="Start with the machine you already own"
      />
      <FeatureOutcomes
        description="A physical-control retrofit opens a wider part of the fleet while keeping machine-specific checks visible."
        outcomes={outcomes}
        title="Bring more excavators into the plan"
      />
      <FeatureBoundary
        confirmed={[
          "Designed for excavators across makes, models and years",
          "Does not depend on CAN-bus access",
          "Includes older hydraulic excavators",
          "Keeps a human operator in control",
        ]}
        confirmFirst={[
          "Exact make, model, year and cab layout",
          "Actuator mount and control travel",
          "Camera and sensor placement",
          "Site installation plan",
        ]}
        description="Machine-agnostic means the system is not tied to one electronic platform. It does not remove the need to check the physical fit on each excavator."
        title="A broad fit with a machine-specific check"
      />
      <FeatureFaq
        featureName="Machine-agnostic fitment"
        intro="Send the fleet list to see which excavator should be fitted first and what each cab requires."
        questions={questions}
      />
      <FeatureRelatedLinks
        features={[
          {
            title: "Mechanical actuation",
            description:
              "See how the retrofit moves the machine's own controls.",
            href: "/feature/mechanical-actuation",
          },
          {
            title: "Two-hour install",
            description: "Understand the on-site installation path.",
            href: "/feature/two-hour-install",
          },
          {
            title: "Manual operation preserved",
            description: "Keep the original cab available for local work.",
            href: "/feature/manual-operation-preserved",
          },
        ]}
      />
      <FeatureCta
        description="Share the make, model and year of the first excavator. We will confirm the cab fit and show the installation plan."
        eyebrow="Start with one excavator"
        title="Check the fit before you plan the rollout"
      />
    </main>
  );
}
