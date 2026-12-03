import { useState, type FormEvent } from "react";
import { apiUrl } from "../lib/api";
import {
  BUDGET_OPTIONS,
  SERVICE_OPTIONS,
  SITE_EMAIL,
} from "../lib/content";

type Status = "idle" | "sending" | "success" | "error";

const initialForm = {
  name: "",
  email: "",
  service: SERVICE_OPTIONS[0],
  budget: BUDGET_OPTIONS[0],
  message: "",
  company: "",
};

export default function ContactForm() {
  const [form, setForm] = useState(initialForm);
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");

  const endpoint =
    import.meta.env.VITE_CONTACT_ENDPOINT || apiUrl("/api/contact");

  const update = (field: keyof typeof form, value: string) => {
    setForm((current) => ({ ...current, [field]: value }));
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (form.company) return;

    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setStatus("error");
      setError("Please fill in your name, email and message.");
      return;
    }

    setStatus("sending");
    setError("");

    try {
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = (await res.json().catch(() => ({}))) as { error?: string };
      if (!res.ok) throw new Error(data.error || "Could not send your message.");
      setStatus("success");
      setForm(initialForm);
    } catch (err) {
      setStatus("error");
      setError(
        err instanceof Error
          ? err.message
          : "Could not send your message. Please email us directly.",
      );
    }
  };

  return (
    <form className="g-form" onSubmit={handleSubmit} noValidate>
      <div className="g-form-row">
        <div className="g-field">
          <label htmlFor="contact-name">Name</label>
          <input
            id="contact-name"
            name="name"
            autoComplete="name"
            required
            value={form.name}
            onChange={(event) => update("name", event.target.value)}
            placeholder="Your name"
          />
        </div>
        <div className="g-field">
          <label htmlFor="contact-email">Email</label>
          <input
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            required
            value={form.email}
            onChange={(event) => update("email", event.target.value)}
            placeholder="you@company.com"
          />
        </div>
      </div>

      <div className="g-form-row">
        <div className="g-field">
          <label htmlFor="contact-service">Service</label>
          <select
            id="contact-service"
            name="service"
            value={form.service}
            onChange={(event) => update("service", event.target.value)}
          >
            {SERVICE_OPTIONS.map((option) => (
              <option key={option}>{option}</option>
            ))}
          </select>
        </div>
        <div className="g-field">
          <label htmlFor="contact-budget">Budget range</label>
          <select
            id="contact-budget"
            name="budget"
            value={form.budget}
            onChange={(event) => update("budget", event.target.value)}
          >
            {BUDGET_OPTIONS.map((option) => (
              <option key={option}>{option}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="g-field">
        <label htmlFor="contact-message">Project details</label>
        <textarea
          id="contact-message"
          name="message"
          required
          rows={5}
          value={form.message}
          onChange={(event) => update("message", event.target.value)}
          placeholder="What are you trying to build, and what should it achieve?"
        />
      </div>

      <div className="g-honeypot" aria-hidden="true">
        <label htmlFor="contact-company">Company</label>
        <input
          id="contact-company"
          name="company"
          tabIndex={-1}
          autoComplete="off"
          value={form.company}
          onChange={(event) => update("company", event.target.value)}
        />
      </div>

      <button
        className="g-btn g-btn-primary"
        type="submit"
        disabled={status === "sending"}
      >
        {status === "sending" ? "Sending..." : "Send enquiry"}
      </button>

      <div className="g-form-status" aria-live="polite">
        {status === "success" && (
          <p className="g-success">
            Thank you — your message has been sent. We&apos;ll reply within one
            business day.
          </p>
        )}
        {status === "error" && (
          <p className="g-error">
            {error}
            <br />
            You can also email{" "}
            <a href={`mailto:${SITE_EMAIL}`}>{SITE_EMAIL}</a> directly.
          </p>
        )}
      </div>
    </form>
  );
}
