/*
 * Starting-point wording, not legal advice. Match it to what the live site and
 * product really do, then have the client's own lawyer review it (LEGAL-01).
 * Adapted in part from github.com/github/site-policy (CC0-1.0).
 */
import type { Metadata } from "next";

import { LegalTemplate, type LegalSection } from "@/components/legal-template";
import { usesDefaultSiteUrl } from "@/config/env";
import { siteConfig } from "@/config/site";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Privacy Policy",
  description: `Privacy Policy for ${siteConfig.name}: what personal information we collect, how we use and share it, how long we keep it, and the choices you have.`,
  path: "/privacy",
  noIndex: usesDefaultSiteUrl,
});

const sections: readonly LegalSection[] = [
  {
    title: "Information you give us",
    items: [
      "Contact details and messages. When you use our contact form, we collect your name, email address and message, plus your company and website if you add them.",
      "Account details. If you create an account, we collect the information needed to set it up and keep it secure, such as your name, email address and login details.",
      "Purchase details. If you buy from us, we collect billing and transaction information. Card payments may be handled by a payment provider under its own privacy policy.",
      "Content and support requests. We collect the information you upload, enter or send to us when you use our services or ask for help.",
    ],
  },
  {
    title: "Information collected automatically",
    items: [
      "Device and log information, such as your IP address, browser type, device type, pages requested, and the date and time of each request.",
      "Usage information, such as the pages you view, the links you select and how you move through our website and services.",
      "Referral information, such as the website or campaign that brought you to us, the first page you visited and the most recent pages you viewed. This is saved in your browser and sent to us only if you submit our contact form.",
      "Your visit, linked to your contact details. If you submit our contact form, our analytics provider links your name, email address, company and website to your visits, so we can see how you found us and follow up. Your message is not included.",
    ],
  },
  {
    title: "Cookies and browser storage",
    paragraphs: [
      "We use cookies and similar browser storage to run our website, remember useful information, keep our services secure and understand how people use them. Some of these may be set by providers that work for us, such as our analytics provider.",
      "The referral information described above is stored in your browser and is no longer used once it is 90 days old.",
      "You can block or delete cookies and stored data in your browser settings. Some features may stop working if you do.",
    ],
  },
  {
    title: "How we use information",
    paragraphs: ["We use personal information to:"],
    items: [
      "provide, maintain and improve our website and services;",
      "answer your questions and provide support;",
      "set up accounts, process payments and send service messages;",
      "understand how people find and use our website;",
      "send marketing messages where the law allows it, which you can opt out of at any time;",
      "prevent spam, fraud, abuse and security problems; and",
      "meet our legal obligations and enforce our agreements.",
    ],
  },
  {
    title: "Our legal reasons for using information",
    paragraphs: [
      "Some laws, including those in the European Economic Area and the United Kingdom, require a legal reason for using personal information. Where they apply, we rely on one or more of these reasons: we need the information to perform a contract with you, you have given consent, we have a legitimate interest that your rights do not override, or we must comply with the law.",
      "Our legitimate interests include answering enquiries, improving our services and keeping them secure. You can withdraw consent at any time. This does not affect anything we did before you withdrew it.",
    ],
  },
  {
    title: "How we share information",
    paragraphs: [
      "We do not sell your personal information. We share it only in these situations:",
    ],
    items: [
      "With service providers that help us run our business, such as hosting, email, analytics, payment, customer support and security providers. They may use it only to provide their services to us or as the law requires.",
      "With professional advisers, such as lawyers, accountants and insurers, when they need it to advise us.",
      "With authorities or other parties when the law requires it, or when it is reasonably needed to protect people, our rights or our services.",
      "With the parties involved in a merger, financing, acquisition or sale of all or part of our business.",
      "With anyone else when you ask us to or give us permission.",
    ],
  },
  {
    title: "How long we keep information",
    paragraphs: [
      "We keep personal information for as long as we need it for the purposes in this policy, including to provide our services, resolve disputes, keep business records and meet legal obligations. When we no longer need it, we delete it or remove the details that identify you.",
    ],
  },
  {
    title: "How we protect information",
    paragraphs: [
      "We use reasonable technical and organizational measures to protect personal information. No website or storage system is completely secure, so we cannot guarantee that information will never be accessed, lost or changed without permission.",
    ],
  },
  {
    title: "International transfers",
    paragraphs: [
      "We and our service providers may process information in countries other than the one where you live. Those countries may have different privacy laws. When the law requires it, we use recognized safeguards for these transfers.",
    ],
  },
  {
    title: "Your rights and choices",
    paragraphs: ["Depending on where you live, you may have the right to:"],
    items: [
      "ask what personal information we hold about you and get a copy;",
      "correct information that is wrong or incomplete;",
      "ask us to delete your information;",
      "object to or limit how we use it;",
      "receive your information in a format you can move to another service;",
      "withdraw consent; and",
      "complain to your local privacy or data protection authority.",
    ],
    closing:
      "To make a request, contact us. We may need to confirm your identity before we act on it. We will not treat you unfairly for using your rights.",
  },
  {
    title: "When our customers control the information",
    paragraphs: [
      "If you use our services through an organization, such as your employer, that organization may decide how your information is used. In that case we handle it on the organization's instructions, and you should send privacy requests to them.",
    ],
  },
  {
    title: "Links to other websites",
    paragraphs: [
      "Our website may link to websites and services that we do not control. Their own privacy policies apply when you visit them.",
    ],
  },
  {
    title: "Children's privacy",
    paragraphs: [
      "Our website and services are not directed to children, and we do not knowingly collect personal information from them. If you believe a child has given us personal information, contact us so we can delete it.",
    ],
  },
  {
    title: "Changes to this policy",
    paragraphs: [
      "We may update this policy when our practices or the law change. We will post the new version on this page and give additional notice of important changes when the law requires it.",
    ],
  },
];

export default function PrivacyPage() {
  return (
    <LegalTemplate
      title="Privacy Policy"
      introduction={`This Privacy Policy explains how ${siteConfig.name} (“we”, “us” or “our”) collects, uses and shares personal information when you visit our website, use our services or contact us. It also explains the choices you have.`}
      sections={sections}
      contact="If you have a question about this policy or want to make a privacy request, get in touch."
    />
  );
}
