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

const pagePath = "/feature/supervisor-takeover-safety";

export const metadata: Metadata = createPageMetadata({
  title: "Supervisor Takeover and Safety System",
  description:
    "Supervisor takeover and safety gives a supervisor a separate control path and adds object or human detection as another layer around remote excavator work.",
  path: pagePath,
  imagePath: `${pagePath}/opengraph-image`,
  imageAlt:
    "Supervisor takeover path and detection zone around a remotely operated excavator.",
});

const steps = [
  {
    title: "Monitor the active session",
    description:
      "The supervisor can follow the excavator, operator and work area through the defined oversight setup.",
  },
  {
    title: "Receive another site signal",
    description:
      "Object or human detection can add information about activity around the excavator.",
  },
  {
    title: "Take control when required",
    description:
      "The supervisor has a separate path to assume control under the deployment's defined procedure.",
  },
  {
    title: "Resolve and hand back",
    description:
      "The team confirms the area, machine state and active operator before work continues.",
  },
] as const;

const outcomes = [
  {
    title: "Give oversight an action path",
    description:
      "A supervisor can do more than watch when the operating procedure calls for intervention.",
  },
  {
    title: "Add another view of the work area",
    description:
      "Object or human detection can surface activity for the team to evaluate.",
  },
  {
    title: "Make the handoff explicit",
    description:
      "A defined takeover and return process reduces ambiguity about who controls the excavator.",
  },
] as const;

const questions = [
  {
    question: "Can a supervisor take control from the operator?",
    answer:
      "Yes. Supervisor takeover is part of the feature set. The exact trigger, priority, interface and return-of-control behavior must be defined for the deployment.",
  },
  {
    question: "Does human detection automatically stop the excavator?",
    answer:
      "This page does not claim an automatic stop. Detection is described as an additional safety layer. The exact response to a detection event must be confirmed.",
  },
  {
    question: "Is the system safety certified?",
    answer:
      "No certification or compliance claim is made here. Required standards, emergency behavior and evidence must be reviewed for the intended work and jurisdiction.",
  },
  {
    question: "Does detection replace the site spotter or exclusion zone?",
    answer:
      "No. Detection adds information. The contractor remains responsible for the site plan, exclusion controls, communication and applicable safety procedures.",
  },
  {
    question: "Is a human still responsible for the machine?",
    answer:
      "Yes. The operator and supervisor remain human decision-makers. The feature is not autonomous operation.",
  },
] as const;

export default function SupervisorTakeoverSafetyPage() {
  return (
    <main id="main-content">
      <script
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd(buildFaqJsonLd(questions)),
        }}
        type="application/ld+json"
      />
      <FeatureHero
        ctaLabel="Review the control roles"
        description="Supervisor takeover gives an authorized supervisor a separate control path. Object or human detection adds another site signal, while the operator and supervisor remain responsible for the machine."
        points={[
          "Separate supervisor control path",
          "Detection adds site context",
        ]}
        title="Supervisor takeover and safety add another control layer"
        visual={<ProjectVisual id="supervisor-takeover-safety" />}
        visualCaption="A supervisor can intervene under the site's defined takeover procedure."
      />
      <FeaturePremise
        description="Remote operation needs a clear answer when a supervisor sees something the operator has missed or when the site needs work to pause."
        details={[
          "A takeover path gives the supervisor a direct way to intervene instead of relying only on voice communication.",
          "Detection can add another signal around the excavator. Its role and response need to be defined without treating it as a substitute for site controls.",
        ]}
        title="Oversight needs a clear way to act"
      />
      <FeatureSteps
        description="The useful capability is not only taking control. It is knowing who has control before, during and after the intervention."
        eyebrow="Supervision workflow"
        steps={steps}
        title="Monitor, intervene, confirm, then return"
      />
      <FeatureOutcomes
        description="The system adds a human intervention path and another source of work-area information."
        outcomes={outcomes}
        title="Turn supervision into a defined operating role"
      />
      <FeatureBoundary
        confirmed={[
          "Supervisor has a takeover capability",
          "Object or human detection can add a safety layer",
          "Human operator and supervisor remain responsible",
          "Takeover is part of the remote operating system",
        ]}
        confirmFirst={[
          "Takeover trigger and control priority",
          "Detection response and alert behavior",
          "Connection-loss and safe-state behavior",
          "Required certification and compliance evidence",
        ]}
        description="The capability is real, but the public feature inventory does not define the exact takeover logic, automatic response or certification status."
        title="Define the intervention before deployment"
      />
      <FeatureFaq
        featureName="Supervisor takeover and safety"
        intro="The technical review must turn the capability into an approved site procedure with clear control priority."
        questions={questions}
      />
      <FeatureRelatedLinks
        features={[
          {
            title: "Camera and sensor stack",
            description:
              "See the views and signals available around the excavator.",
            href: "/feature/camera-sensor-stack",
          },
          {
            title: "Remote start and stop",
            description:
              "Review normal session control separately from intervention.",
            href: "/feature/remote-start-stop",
          },
          {
            title: "Multi-machine, multi-site",
            description: "Define oversight across machines and work locations.",
            href: "/feature/multi-machine-multi-site",
          },
        ]}
      />
      <FeatureCta
        description="Bring the supervisor, safety lead and intended work procedure into the review. We will map the control roles and open questions."
        eyebrow="Define the intervention path"
        title="Review takeover behavior before the first site"
      />
    </main>
  );
}
