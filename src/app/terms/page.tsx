/*
 * Starting-point wording, not legal advice. Match it to the client's real
 * product, pricing and customer agreements, then have the client's own lawyer
 * review it (LEGAL-01).
 * Adapted in part from github.com/github/site-policy (CC0-1.0).
 */
import type { Metadata } from "next";

import { LegalTemplate, type LegalSection } from "@/components/legal-template";
import { usesDefaultSiteUrl } from "@/config/env";
import { siteConfig } from "@/config/site";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Terms of Service",
  description: `Terms of Service for ${siteConfig.name}: the rules for using our website and services, including accounts, payments, content, cancellation and liability.`,
  path: "/terms",
  noIndex: usesDefaultSiteUrl,
});

const sections: readonly LegalSection[] = [
  {
    title: "Agreeing to these terms",
    paragraphs: [
      "By using our website or services, you agree to these terms. If you do not agree, please do not use them. If you use our services for an organization, you confirm that you have authority to accept these terms for it, and “you” includes that organization.",
      "If you have a separate signed agreement with us, that agreement applies wherever it conflicts with these terms.",
    ],
  },
  {
    title: "Who can use our services",
    paragraphs: [
      "You must be old enough to form a binding contract where you live. You must also be allowed to use our services under the laws that apply to you, including export control and sanctions laws.",
    ],
  },
  {
    title: "Your account",
    paragraphs: [
      "Some services may require an account. Give us accurate information, keep your login details secure and tell us promptly if you think someone else has used your account. You are responsible for activity under your account, unless it results from our failure to take reasonable care.",
    ],
  },
  {
    title: "Acceptable use",
    paragraphs: ["When you use our website or services, you must not:"],
    items: [
      "break the law or infringe anyone's rights;",
      "upload malware or harmful, deceptive or unlawful content;",
      "try to get into accounts, systems or data without permission;",
      "disrupt our services, place an unreasonable load on them or get around usage limits or security controls;",
      "send spam or use our services to harass, mislead or harm others;",
      "copy, resell or reverse engineer our services, except where the law or a license from us allows it; or",
      "help anyone else do any of these things.",
    ],
  },
  {
    title: "Your content",
    paragraphs: [
      "You keep ownership of the content and data you submit to our services. You give us permission to host, copy, process and display it only as needed to provide, secure and support the services, and to comply with the law.",
      "You are responsible for your content and confirm that you have the rights needed to submit it. We may remove content that breaks these terms or the law.",
    ],
  },
  {
    title: "Our intellectual property",
    paragraphs: [
      "We and our licensors own our website and services, including the software, design, text and trademarks. As long as you follow these terms, you may use them for their intended purpose. These terms give you no other rights to them. Any open source or other material supplied under its own license is covered by that license.",
      "If you send us ideas or feedback, we may use them without restriction or payment to you.",
    ],
  },
  {
    title: "Paid services",
    paragraphs: [
      "If you buy a paid service, you agree to pay the prices and any taxes shown when you order. Subscriptions are billed in advance and renew for the same length of time until you cancel. You can cancel at any time, and the cancellation takes effect at the end of the period you have paid for.",
      "Payments are non-refundable unless the law requires a refund or we have agreed otherwise. We may change our prices, and will tell you before a new price applies to your subscription. We may suspend a paid service if a payment is overdue.",
    ],
  },
  {
    title: "Third-party services",
    paragraphs: [
      "Our website and services may link to or work with services provided by others. We do not control them and are not responsible for them. Your use of them is subject to their own terms.",
    ],
  },
  {
    title: "Privacy",
    paragraphs: [
      "Our Privacy Policy explains how we collect, use and share personal information. You can find it through the link at the bottom of this website.",
    ],
  },
  {
    title: "Changes to our services",
    paragraphs: [
      "We may add, change or remove features, or stop offering a service. If we permanently end a service you have paid for, we will give you reasonable notice where we can and refund any prepaid fees for the period after it ends.",
    ],
  },
  {
    title: "Suspension and termination",
    paragraphs: [
      "You may stop using our services at any time. We may suspend or end your access if you seriously or repeatedly break these terms, if your use creates a security or legal risk, or if the law requires it. We will give you notice when it is reasonable to do so.",
      "Terms that by their nature should continue after your access ends will continue to apply. These include the terms on ownership, unpaid fees, disclaimers, liability and disputes.",
    ],
  },
  {
    title: "Disclaimers",
    paragraphs: [
      "To the fullest extent the law allows, our website and services are provided “as is” and “as available”, without warranties of any kind. This includes implied warranties of merchantability, fitness for a particular purpose, title and non-infringement.",
      "We do not promise that our services will always be available, secure or free from errors, or that they will meet all your needs. Information on our website is general and is not professional advice.",
    ],
  },
  {
    title: "Limit of liability",
    paragraphs: [
      "To the fullest extent the law allows, we are not liable for indirect, incidental, special, consequential or punitive damages, or for lost profits, revenue, goodwill or data, arising from your use of our website or services.",
      "To the fullest extent the law allows, our total liability for all claims relating to our website or services is limited to the amount you paid us for them in the 12 months before the event that led to the claim.",
      "Nothing in these terms limits liability that cannot be limited by law, or takes away rights that the law gives you as a consumer.",
    ],
  },
  {
    title: "Claims caused by your use",
    paragraphs: [
      "If you use our services for a business or organization, you agree to cover the losses and reasonable legal costs we face when a third party makes a claim against us because of your content, your unlawful use of our services or your breach of these terms. We will tell you promptly about the claim and cooperate reasonably in its defense.",
    ],
  },
  {
    title: "Governing law and disputes",
    paragraphs: [
      "Please contact us first so we can try to resolve any dispute informally. These terms are governed by the laws of the place where our business is legally established, without regard to conflict of law rules, and the courts of that place will handle disputes.",
      "If you are a consumer, you keep the protection of any mandatory laws where you live and any right to bring a claim in your local courts.",
    ],
  },
  {
    title: "Changes to these terms",
    paragraphs: [
      "We may update these terms from time to time. We will post the new version on this page and give reasonable notice of important changes. The new terms apply from the time they take effect. If you keep using our services after that, you accept them.",
    ],
  },
  {
    title: "Other terms",
    paragraphs: [
      "These terms, together with any order or additional terms we agree with you, are the whole agreement between us about our website and services. If part of these terms cannot be enforced, the rest still applies. If we do not enforce a term right away, we can still enforce it later.",
      "You may not transfer your rights under these terms without our permission. We may transfer ours as part of a merger, acquisition or sale of our business. Neither of us is responsible for delays caused by events beyond our reasonable control.",
    ],
  },
];

export default function TermsPage() {
  return (
    <LegalTemplate
      title="Terms of Service"
      introduction={`These Terms of Service are an agreement between you and ${siteConfig.name} (“we”, “us” or “our”). They explain the rules for using our website and any products or services that link to these terms.`}
      sections={sections}
      contact="If you have a question about these terms, get in touch."
    />
  );
}
