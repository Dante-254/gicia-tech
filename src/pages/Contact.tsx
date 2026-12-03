import { Mail, MapPin, MessageCircle, Clock } from "lucide-react";
import { Link } from "react-router-dom";
import ContactForm from "../components/ContactForm";
import {
  SITE_EMAIL,
  SITE_LOCATION,
  SITE_PHONE,
  SITE_WHATSAPP,
} from "../lib/content";
import { usePageMeta } from "../lib/seo";

export default function Contact() {
  usePageMeta({
    title: "Contact | Start a Software Project in Nairobi",
    description:
      "Talk to Gicia Technologies about custom software, cloud or mobile development. Based in Nairobi, Kenya. Email, WhatsApp or send a project enquiry.",
    path: "/contact",
  });

  return (
    <>
      <section className="g-page-hero">
        <div className="g-container">
          <p className="g-kicker">Contact</p>
          <h1>Let&apos;s talk about what you&apos;re building.</h1>
          <p className="g-page-lead">
            Send a short brief and we&apos;ll reply with a clear next step. No
            pressure, no jargon — just a practical conversation about the work.
          </p>
        </div>
      </section>

      <section className="g-section" aria-label="Contact options">
        <div className="g-container g-contact-grid">
          <div className="g-contact-panel">
            <h2>Project enquiry</h2>
            <p className="g-muted">
              Fields marked required help us respond properly. We aim to reply
              within one business day.
            </p>
            <ContactForm />
          </div>

          <aside className="g-contact-aside" aria-label="Other ways to reach us">
            <h2>Other ways to reach us</h2>

            <a className="g-contact-card" href={`mailto:${SITE_EMAIL}`}>
              <Mail size={20} aria-hidden="true" />
              <div>
                <strong>Email</strong>
                <span>{SITE_EMAIL}</span>
                <small>
                  A domain email (hello@gicia…) is planned — use this for now.
                </small>
              </div>
            </a>

            <a
              className="g-contact-card"
              href={`https://wa.me/${SITE_WHATSAPP}?text=${encodeURIComponent(
                "Hi Gicia, I'd like to discuss a project.",
              )}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              <MessageCircle size={20} aria-hidden="true" />
              <div>
                <strong>WhatsApp</strong>
                <span>{SITE_PHONE}</span>
                <small>Best for quick questions and voice notes.</small>
              </div>
            </a>

            <div className="g-contact-card">
              <MapPin size={20} aria-hidden="true" />
              <div>
                <strong>Location</strong>
                <span>{SITE_LOCATION}</span>
                <small>Working with clients across Kenya and remotely.</small>
              </div>
            </div>

            <div className="g-contact-card">
              <Clock size={20} aria-hidden="true" />
              <div>
                <strong>Response time</strong>
                <span>Within one business day</span>
                <small>Monday to Friday, East Africa Time.</small>
              </div>
            </div>

            <p className="g-privacy-note">
              By sending an enquiry you agree to us using your details only to
              respond to your request. Read our{" "}
              <Link to="/privacy">privacy policy</Link>.
            </p>
          </aside>
        </div>
      </section>
    </>
  );
}
