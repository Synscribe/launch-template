import { env } from "./env";

export type NavigationItem = {
  label: string;
  href: string;
  description?: string;
  allLabel?: string;
  sections?: readonly {
    label: string;
    links: readonly {
      label: string;
      href: string;
      description: string;
    }[];
  }[];
};

export const siteConfig = Object.freeze({
  name: "RemoteOperative",
  description:
    "RemoteOperative is a remote operated excavator retrofit kit for contractors that fits any make, model or year and installs in about two hours.",
  url: env.siteUrl,
  locale: "en-US",
  navigation: [
    {
      label: "Features",
      href: "/feature",
      description:
        "See how the retrofit fits the machine, moves its controls and returns the excavator's response to the operator.",
      allLabel: "See all features",
      sections: [
        {
          label: "Retrofit and fit",
          links: [
            {
              label: "Mechanical actuation",
              href: "/feature/mechanical-actuation",
              description: "Move the excavator's own joysticks and pedals.",
            },
            {
              label: "Machine-agnostic fitment",
              href: "/feature/machine-agnostic-fitment",
              description: "Fit mixed makes, models, years and older machines.",
            },
            {
              label: "Two-hour install",
              href: "/feature/two-hour-install",
              description: "Fit the clamp-on retrofit on the job site.",
            },
            {
              label: "Manual operation preserved",
              href: "/feature/manual-operation-preserved",
              description: "Keep the original cab controls available.",
            },
          ],
        },
        {
          label: "Operation and feedback",
          links: [
            {
              label: "Force feedback and hydraulic feel",
              href: "/feature/force-feedback-hydraulic-feel",
              description: "Return machine resistance to the operator.",
            },
            {
              label: "Camera and sensor stack",
              href: "/feature/camera-sensor-stack",
              description: "Bring multiple machine views to one station.",
            },
            {
              label: "Multi-machine, multi-site",
              href: "/feature/multi-machine-multi-site",
              description: "Switch between fitted excavators and sites.",
            },
            {
              label: "Supervisor takeover and safety",
              href: "/feature/supervisor-takeover-safety",
              description: "Add a separate human intervention path.",
            },
          ],
        },
      ],
    },
    { label: "Blog", href: "/blog" },
    { label: "Contact", href: "/contact" },
  ] satisfies readonly NavigationItem[],
});

export type SiteConfig = typeof siteConfig;
