import {
  checkContactRateLimit,
  getClientIp,
  sendContactEmail,
  validateContact,
} from "../server/contact.js";

export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Method not allowed" });
  }

  let body = req.body;
  if (typeof body === "string") {
    try {
      body = JSON.parse(body);
    } catch {
      return res.status(400).json({ error: "Invalid request body" });
    }
  }

  const rate = checkContactRateLimit(getClientIp(req));
  if (!rate.allowed) {
    res.setHeader("Retry-After", String(rate.retryAfter));
    return res.status(429).json({
      error: "Too many enquiries. Please wait a few minutes before trying again.",
    });
  }

  const error = validateContact(body || {});
  if (error) return res.status(400).json({ error });

  try {
    await sendContactEmail(body);
    return res.status(200).json({
      ok: true,
      message: "Thank you. Your message has been sent.",
    });
  } catch (err) {
    console.error("Contact form error:", err.message);
    return res.status(503).json({ error: err.message });
  }
}
