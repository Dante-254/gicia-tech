const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateContact(data = {}) {
  if (data.company) return "Spam check failed.";
  if (!data.name || !String(data.name).trim()) return "Name is required.";
  if (!data.email || !EMAIL_RE.test(String(data.email))) {
    return "A valid email address is required.";
  }
  if (!data.message || String(data.message).trim().length < 10) {
    return "Please include a few details about your project.";
  }
  if (String(data.message).length > 5000) return "Message is too long.";
  return "";
}

export async function sendContactEmail(data) {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    throw new Error(
      "Contact form is not configured yet. Please email giciadaniel575@gmail.com directly.",
    );
  }

  const to = process.env.CONTACT_TO_EMAIL || "giciadaniel575@gmail.com";
  const from =
    process.env.CONTACT_FROM_EMAIL ||
    "Gicia Website <onboarding@resend.dev>";

  const text = [
    "New project enquiry from the Gicia website",
    "",
    `Name: ${data.name}`,
    `Email: ${data.email}`,
    `Service: ${data.service || "Not specified"}`,
    `Budget: ${data.budget || "Not specified"}`,
    "",
    "Message:",
    data.message,
  ].join("\n");

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from,
      to: [to],
      reply_to: data.email,
      subject: `Website enquiry: ${data.service || "New project"}`,
      text,
    }),
  });

  if (!res.ok) {
    const detail = await res.text().catch(() => "");
    console.error("Resend error:", res.status, detail.slice(0, 300));
    throw new Error("Email service could not send your message right now.");
  }
}
