const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const NAME_MAX = 100;
const EMAIL_MAX = 254;
const MESSAGE_MIN = 10;
const MESSAGE_MAX = 5000;
const SERVICE_OPTIONS = new Set([
  "Software development",
  "Cloud solutions",
  "Mobile development",
  "Not sure yet",
]);
const BUDGET_OPTIONS = new Set([
  "Under KES 100,000",
  "KES 100,000 – 300,000",
  "KES 300,000 – 750,000",
  "KES 750,000+",
  "Not sure yet",
]);
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX = 5;
const rateBuckets = new Map();

function clean(value) {
  return typeof value === "string" ? value.trim() : "";
}

export function validateContact(data = {}) {
  if (clean(data.company)) return "Spam check failed.";

  const name = clean(data.name);
  if (!name) return "Name is required.";
  if (name.length > NAME_MAX) return "Name is too long.";
  if (/[\u0000-\u001f\u007f]/.test(name)) {
    return "Name contains invalid characters.";
  }

  const email = clean(data.email);
  if (!email) return "Email is required.";
  if (email.length > EMAIL_MAX || !EMAIL_RE.test(email)) {
    return "A valid email address is required.";
  }

  const service = clean(data.service);
  if (!service) return "Service is required.";
  if (!SERVICE_OPTIONS.has(service)) return "Please choose a valid service.";

  const budget = clean(data.budget);
  if (!budget) return "Budget range is required.";
  if (!BUDGET_OPTIONS.has(budget)) return "Please choose a valid budget range.";

  const message = clean(data.message);
  if (message.length < MESSAGE_MIN) {
    return "Please include a few details about your project.";
  }
  if (message.length > MESSAGE_MAX) return "Message is too long.";

  return "";
}

export function getClientIp(req = {}) {
  const forwarded = req.headers?.["x-forwarded-for"];
  if (typeof forwarded === "string") {
    const first = forwarded.split(",")[0]?.trim();
    if (first) return first;
  }
  return req.ip || req.socket?.remoteAddress || "unknown";
}

export function checkContactRateLimit(ip) {
  const key = ip || "unknown";
  const now = Date.now();

  if (rateBuckets.size > 10000) {
    for (const [bucketKey, bucket] of rateBuckets) {
      if (now - bucket.start >= RATE_LIMIT_WINDOW_MS) {
        rateBuckets.delete(bucketKey);
      }
    }
  }

  let bucket = rateBuckets.get(key);
  if (!bucket || now - bucket.start >= RATE_LIMIT_WINDOW_MS) {
    bucket = { start: now, count: 0 };
    rateBuckets.set(key, bucket);
  }

  bucket.count += 1;
  if (bucket.count > RATE_LIMIT_MAX) {
    return {
      allowed: false,
      retryAfter: Math.max(
        1,
        Math.ceil((RATE_LIMIT_WINDOW_MS - (now - bucket.start)) / 1000),
      ),
    };
  }

  return { allowed: true, retryAfter: 0 };
}

export async function sendContactEmail(data) {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  if (!apiKey) {
    throw new Error("Contact form is not configured yet.");
  }

  const to =
    process.env.CONTACT_TO_EMAIL?.trim() || "giciadaniel575@gmail.com";
  const from =
    process.env.CONTACT_FROM_EMAIL?.trim() ||
    "Gicia Website <onboarding@resend.dev>";

  const name = clean(data.name);
  const email = clean(data.email);
  const service = clean(data.service);
  const budget = clean(data.budget);
  const message = clean(data.message);

  const text = [
    "New project enquiry from the Gicia website",
    "",
    `Name: ${name}`,
    `Email: ${email}`,
    `Service: ${service}`,
    `Budget: ${budget}`,
    "",
    "Message:",
    message,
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
      reply_to: email,
      subject: `New enquiry: ${service} from ${name}`,
      text,
    }),
  });

  if (!res.ok) {
    const detail = await res.text().catch(() => "");
    console.error("Resend error:", res.status, detail.slice(0, 300));
    throw new Error("Email service could not send your message right now.");
  }
}
