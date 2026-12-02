import { usePageMeta } from "../lib/seo";
import { SITE_EMAIL } from "../lib/content";

export default function Privacy() {
  usePageMeta({
    title: "Privacy Policy | Gicia Technologies",
    description:
      "How Gicia Technologies handles contact details and project enquiries submitted through this website.",
    path: "/privacy",
  });

  return (
    <article className="g-container g-legal">
      <p className="g-kicker">Legal</p>
      <h1>Privacy policy</h1>
      <p className="g-muted">Last updated: December 2026</p>

      <h2>What we collect</h2>
      <p>
        When you submit the contact form, we collect your name, email address,
        selected service and budget range, and the project details you choose to
        share. We also collect basic, aggregated analytics about site usage.
      </p>

      <h2>How we use it</h2>
      <p>
        Your details are used only to respond to your enquiry, discuss a
        potential project and keep records of the conversation. We do not sell
        your data or add you to marketing lists without consent.
      </p>

      <h2>Where it is stored</h2>
      <p>
        Enquiries are delivered by email through a transactional email provider.
        Site analytics are provided by Vercel Analytics and Speed Insights. We
        keep enquiry records only as long as needed for the relationship.
      </p>

      <h2>Your choices</h2>
      <p>
        You can ask us to delete your enquiry details at any time by emailing{" "}
        <a href={`mailto:${SITE_EMAIL}`}>{SITE_EMAIL}</a>.
      </p>

      <h2>Contact</h2>
      <p>
        Questions about this policy? Email{" "}
        <a href={`mailto:${SITE_EMAIL}`}>{SITE_EMAIL}</a>.
      </p>
    </article>
  );
}
