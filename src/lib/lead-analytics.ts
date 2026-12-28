import type { ContactFields } from "./contact";

type LeadClient = {
  identify: (distinctId: string, properties: Record<string, string>) => void;
  capture: (event: string, properties: Record<string, string>) => void;
};

/**
 * Ties a submitted form to the visitor's PostHog person, so a lead can be
 * tagged and its visit checked. The message is left out: people write private
 * things in it, and it already arrives by email.
 */
export function trackContactLead(
  client: LeadClient,
  fields: ContactFields,
): void {
  const email = fields.email.trim().toLowerCase();
  const person: Record<string, string> = { email, name: fields.name };
  if (fields.company) person.company = fields.company;
  if (fields.website) person.website = fields.website;

  client.identify(email, person);
  client.capture("contact_form_submitted", { source: "contact" });
}
