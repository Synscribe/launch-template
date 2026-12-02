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

const pagePath = "/feature/two-hour-install";

export const metadata: Metadata = createPageMetadata({
  title: "Two-Hour Install for Excavator Retrofit",
  description:
    "Two-hour install gets an excavator ready for remote operation on site, using clamp-on hardware that can be removed when the machine needs to return to stock.",
  path: pagePath,
  imagePath: `${pagePath}/opengraph-image`,
  imageAlt:
    "Two-hour excavator retrofit installation with actuators, cameras and sensors fitted on site.",
});

const steps = [
  {
    title: "Confirm the fit",
    description:
      "The make, model, year and cab layout are checked before the crew arrives.",
  },
  {
    title: "Clamp on the actuators",
    description:
      "The joystick and pedal hardware is fitted over the excavator's existing controls.",
  },
  {
    title: "Mount cameras and sensors",
    description:
      "The operator view and supporting sensors are positioned for that machine and work area.",
  },
  {
    title: "Test both operating positions",
    description:
      "The crew checks remote response and confirms that the original cab controls remain available.",
  },
] as const;

const outcomes = [
  {
    title: "Run the pilot on your site",
    description:
      "Fit the first excavator where the work is, without sending it away for a control conversion.",
  },
  {
    title: "Use the crew already there",
    description:
      "The on-site installation is designed around the people and machine already assigned to the job.",
  },
  {
    title: "Keep the decision reversible",
    description:
      "Remove the clamp-on hardware when the machine needs to return to its stock setup.",
  },
] as const;

const questions = [
  {
    question: "Is installation guaranteed to take exactly two hours?",
    answer:
      "Plan on about two hours after the machine fit and site conditions are confirmed. The actual time depends on the excavator, cab layout, access and installation readiness.",
  },
  {
    question: "Does the excavator need to visit a dealer?",
    answer:
      "The retrofit is designed to be installed on site. RemoteOperative confirms the machine and installation plan before the work is scheduled.",
  },
  {
    question: "What gets installed?",
    answer:
      "The install includes actuators for the physical controls, cameras and sensors for the operator view, and the hardware needed to connect the excavator to the remote station.",
  },
  {
    question: "Can the hardware be removed?",
    answer:
      "Yes. The retrofit is clamp-on and reversible. Removing it returns the excavator to its original control setup.",
  },
  {
    question: "Can the cab still be used after installation?",
    answer:
      "Yes. The original controls stay available for a local operator. The site should still define a clear procedure for choosing the active operating position.",
  },
] as const;

export default function TwoHourInstallPage() {
  return (
    <main id="main-content">
      <script
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd(buildFaqJsonLd(questions)),
        }}
        type="application/ld+json"
      />
      <FeatureHero
        ctaLabel="Plan an installation"
        description="RemoteOperative is fitted on the job site in about two hours. The crew clamps hardware onto the existing controls, mounts the operator view, and checks the excavator before remote work starts."
        points={["About two hours on site", "Clamp-on and reversible"]}
        title="Two-hour install gets the excavator ready on site"
        visual={<ProjectVisual id="two-hour-install" />}
        visualCaption="The retrofit is added in place. The excavator's original control system stays intact."
      />
      <FeaturePremise
        description="A long conversion makes a pilot harder to justify. It takes the excavator away from the job and makes the first decision feel permanent."
        details={[
          "A short on-site install lets the team begin with one excavator and the crew already working around it.",
          "The hardware can be removed, so the first installation remains a practical test instead of a fleet-wide commitment.",
        ]}
        title="The first install should not stop the job"
      />
      <FeatureSteps
        description="Preparation happens before the crew starts. The on-site work focuses on fitting, positioning and checking the system."
        eyebrow="Installation path"
        steps={steps}
        title="From fit check to remote-ready"
      />
      <FeatureOutcomes
        description="A shorter, reversible install reduces the operational friction around the first machine."
        outcomes={outcomes}
        title="Test remote operation without a long conversion"
      />
      <FeatureBoundary
        confirmed={[
          "Designed for installation on the job site",
          "Typical installation takes about two hours",
          "Hardware clamps onto existing controls",
          "Retrofit can be removed",
        ]}
        confirmFirst={[
          "Machine fit and cab layout",
          "Safe access to the excavator",
          "Camera and sensor mounting positions",
          "Crew, tools and site readiness",
        ]}
        description="Two hours is a planning figure after the machine and site are checked. It is not a guarantee for every excavator or every work area."
        title="Prepare the machine before the clock starts"
      />
      <FeatureFaq
        featureName="Two-hour install"
        intro="The fastest install starts with an accurate machine record and a prepared work area."
        questions={questions}
      />
      <FeatureRelatedLinks
        features={[
          {
            title: "Machine-agnostic fitment",
            description: "See how mixed excavator fleets are addressed.",
            href: "/feature/machine-agnostic-fitment",
          },
          {
            title: "Mechanical actuation",
            description: "See what the clamp-on actuators move.",
            href: "/feature/mechanical-actuation",
          },
          {
            title: "Manual operation preserved",
            description: "Keep the cab ready for local operation.",
            href: "/feature/manual-operation-preserved",
          },
        ]}
      />
      <FeatureCta
        description="Send the make, model, year and cab photos. We will confirm the fit and what the crew needs for the first installation."
        eyebrow="Prepare the first machine"
        title="Plan the install around your actual excavator"
      />
    </main>
  );
}
