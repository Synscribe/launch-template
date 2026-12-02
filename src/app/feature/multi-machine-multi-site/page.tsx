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

const pagePath = "/feature/multi-machine-multi-site";

export const metadata: Metadata = createPageMetadata({
  title: "Multi-Machine, Multi-Site Control",
  description:
    "Multi-machine, multi-site control lets one operator switch between fitted excavators and work locations from one remote station, one machine at a time.",
  path: pagePath,
  imagePath: `${pagePath}/opengraph-image`,
  imageAlt:
    "One remote operator station switching between excavators at different work sites.",
});

const steps = [
  {
    title: "Fit the excavators",
    description:
      "Each excavator receives its machine-specific controls, views and remote connection.",
  },
  {
    title: "Show availability at the station",
    description:
      "The operator sees which fitted machine and site are ready for a session.",
  },
  {
    title: "Select one machine",
    description:
      "The operator connects to one excavator and confirms the view, link and work area.",
  },
  {
    title: "Finish, then switch",
    description:
      "After the task is complete and the first machine is secured, the operator can move to another fitted excavator.",
  },
] as const;

const outcomes = [
  {
    title: "Cover several work locations",
    description:
      "One operator station can connect to excavators at different sites when each deployment is ready.",
  },
  {
    title: "Move skill to the next machine",
    description:
      "The operator changes machine connection instead of travelling to every cab.",
  },
  {
    title: "Use a consistent station",
    description:
      "A common operating setup supports excavators with different makes, models and years.",
  },
] as const;

const questions = [
  {
    question: "Can one operator control several excavators?",
    answer:
      "One operator can switch between several fitted excavators and sites. The feature does not claim that one person operates multiple machines at the same time.",
  },
  {
    question: "Can the machines be different makes or years?",
    answer:
      "Yes. The retrofit is designed for mixed excavator fleets. Each machine still needs its own fit, connection and operating check.",
  },
  {
    question: "Does the operator need to travel between sites?",
    answer:
      "The remote station is intended to reduce that travel. Site support, inspections and the network still need to be available at each work location.",
  },
  {
    question: "How does the operator know a machine is ready?",
    answer:
      "The workflow should confirm the selected excavator, camera views, link quality and work area before control begins. The exact readiness interface should be reviewed in the demo.",
  },
  {
    question: "Is this autonomous fleet management?",
    answer:
      "No. A human operator chooses the machine and controls every movement. The system does not assign tasks or run excavators autonomously.",
  },
] as const;

export default function MultiMachineMultiSitePage() {
  return (
    <main id="main-content">
      <script
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd(buildFaqJsonLd(questions)),
        }}
        type="application/ld+json"
      />
      <FeatureHero
        ctaLabel="Map your fleet"
        description="Multi-machine, multi-site operation lets one human operator switch between fitted excavators from one remote station. Finish one task, secure the machine, then connect to the next site."
        points={[
          "One station for fitted excavators",
          "One active machine at a time",
        ]}
        title="Multi-machine, multi-site operation from one station"
        visual={<ProjectVisual id="multi-machine-multi-site" />}
        visualCaption="The operator finishes with one excavator before moving to the next connection."
      />
      <FeaturePremise
        description="Excavator skill is often in one place while the next machine is somewhere else. Travel time and site distance make that operator harder to use across the fleet."
        details={[
          "A remote station gives the operator a common place to reach fitted excavators at multiple work locations.",
          "The workflow stays sequential. The operator confirms one machine, completes the work, and secures it before switching.",
        ]}
        title="The operator should not have to follow every machine"
      />
      <FeatureSteps
        description="Each session has a clear machine, work area and operator. Switching happens only after the current task is complete."
        eyebrow="Machine switching"
        steps={steps}
        title="Connect, complete the task, then move on"
      />
      <FeatureOutcomes
        description="A shared station lets scarce operating skill reach more fitted equipment without implying simultaneous control."
        outcomes={outcomes}
        title="Move the operator between machines without moving the seat"
      />
      <FeatureBoundary
        confirmed={[
          "One station can reach several fitted excavators",
          "Machines can be at different sites",
          "Operator can switch between connections",
          "Human controls one selected machine",
        ]}
        confirmFirst={[
          "Which machine is active and ready",
          "Network and site support at each location",
          "Handoff and shutdown procedure",
          "Permissions and supervisor access",
        ]}
        description="Multi-machine means one operator can move between fitted excavators. It does not mean one operator runs several excavators simultaneously."
        title="One operator, one active excavator"
      />
      <FeatureFaq
        featureName="Multi-machine, multi-site"
        intro="Map the machines, sites, networks and handoff rules before planning the operator's daily workflow."
        questions={questions}
      />
      <FeatureRelatedLinks
        features={[
          {
            title: "Remote start and stop",
            description: "Manage prepared machine sessions from the station.",
            href: "/feature/remote-start-stop",
          },
          {
            title: "LOS and NLOS operation",
            description: "Place the operator on site or farther away.",
            href: "/feature/los-and-nlos",
          },
          {
            title: "Machine-agnostic fitment",
            description: "Address different makes, models and years.",
            href: "/feature/machine-agnostic-fitment",
          },
        ]}
      />
      <FeatureCta
        description="Share the excavators, work locations and operator workflow. We will help identify the first machine and site to connect."
        eyebrow="Map the first workflow"
        title="See how one station can cover your fitted fleet"
      />
    </main>
  );
}
