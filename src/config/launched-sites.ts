// TEMPLATE_PLACEHOLDER_CUSTOMERS: a client site uses its own customers here.
// Owner-supplied Launch Template sites in a fixed shuffled order. `showName`
// pairs a symbol-only logo with the company name, as each site does itself.
export const launchedSites = [
  {
    name: "VehiLoop",
    logo: "/media/customers/vehiloop.png",
    href: "https://www.vehiloop.com/",
    width: 640,
    height: 134,
    showName: false,
  },
  {
    name: "RemoteOperative",
    logo: "/media/customers/remote-operative-logo.svg",
    href: "https://www.remoteoperative.com/",
    width: 32,
    height: 32,
    showName: true,
  },
  {
    name: "Cyber Sierra",
    logo: "/media/customers/cyber-sierra.svg",
    href: "https://cybersierra.co/",
    width: 188,
    height: 30,
    showName: false,
  },
  {
    name: "AI Pentest Agent",
    logo: "/media/customers/ai-pentest-agent.svg",
    href: "https://aipentestagent.com/",
    width: 32,
    height: 32,
    showName: true,
  },
  {
    name: "Kuote",
    logo: "/media/customers/kuote.svg",
    href: "https://trykuote.com/",
    width: 2004,
    height: 540,
    showName: false,
  },
  {
    name: "Seavoice",
    logo: "/media/customers/seavoice.png",
    href: "https://seavoice.ai/",
    width: 190,
    height: 160,
    showName: true,
  },
  {
    name: "Ailytics",
    logo: "/media/customers/ailytics.png",
    href: "https://www.ailytics.ai/",
    width: 531,
    height: 160,
    showName: false,
  },
  {
    name: "AI Hardware Engineer",
    logo: "/media/customers/ai-hardware-engineer-logo.svg",
    href: "https://www.aihardwareengineer.com/",
    width: 32,
    height: 32,
    showName: true,
  },
] as const;
