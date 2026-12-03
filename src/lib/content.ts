export const SITE_NAME = "Gicia Technologies";
export const SITE_URL = (
  import.meta.env.VITE_SITE_URL || "https://gicia-tech-silk.vercel.app"
).replace(/\/+$/, "");
export const SITE_EMAIL = "giciadaniel575@gmail.com";
export const SITE_PHONE = "+254 792 180 726";
export const SITE_WHATSAPP = "254792180726";
export const SITE_LOCATION = "Nairobi, Kenya";
export const DEFAULT_OG_IMAGE = "/og-image.png";

export const NAV_LINKS = [
  { label: "Home", to: "/" },
  { label: "Services", to: "/services" },
  { label: "Projects", to: "/projects" },
  { label: "About", to: "/about" },
  { label: "Contact", to: "/contact" },
];

export const SOCIALS = [
  { label: "Email", href: `mailto:${SITE_EMAIL}` },
  { label: "Instagram", href: "https://www.instagram.com/_d.an.te_/" },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/daniel-gicia-ndiritu",
  },
  { label: "GitHub", href: "https://github.com/Dante-254" },
  { label: "WhatsApp", href: `https://wa.me/${SITE_WHATSAPP}` },
];

export const SERVICES = [
  {
    slug: "software-development",
    icon: "code",
    title: "Software Development",
    tagline: "Custom systems that remove friction from your business.",
    description:
      "Web platforms, internal tools and APIs designed around how your team actually works — built to be fast, secure and maintainable.",
    capabilities: [
      "Web applications and dashboards",
      "Business systems and internal tools",
      "API design and integrations",
      "Maintenance and performance work",
    ],
  },
  {
    slug: "cloud-solutions",
    icon: "cloud",
    title: "Cloud Solutions",
    tagline: "Infrastructure that scales without surprises.",
    description:
      "Practical cloud setup, deployment pipelines and managed data so your product stays online and your costs stay predictable.",
    capabilities: [
      "Cloud architecture and migration",
      "CI/CD and deployment automation",
      "Managed databases and storage",
      "Monitoring, backups and security",
    ],
  },
  {
    slug: "mobile-development",
    icon: "mobile",
    title: "Mobile Development",
    tagline: "Mobile experiences your customers will keep using.",
    description:
      "Android and iOS applications with clean interfaces, reliable offline behaviour and a clear path from first release to growth.",
    capabilities: [
      "Cross-platform mobile apps",
      "Consumer and field-worker apps",
      "Push notifications and payments",
      "Store release and ongoing support",
    ],
  },
];

export const TECHNOLOGIES = [
  "React",
  "Next.js",
  "TypeScript",
  "Node.js",
  "Flutter",
  "React Native",
  "AWS",
  "Firebase",
  "PostgreSQL",
  "Supabase",
  "Docker",
  "Cloudinary",
];

export const STATS = [
  { value: 3, suffix: "", label: "Core service lines" },
  { value: 10, suffix: "+", label: "Technologies in use" },
  { value: 1, suffix: "", label: "Direct point of contact" },
  { value: 4, suffix: "", label: "Delivery stages" },
];

export const PROCESS = [
  {
    step: "01",
    title: "Discover",
    text: "We clarify the problem, users, constraints and what success looks like before writing code.",
  },
  {
    step: "02",
    title: "Design",
    text: "We map the flow and interface, agree the scope, and remove ambiguity early.",
  },
  {
    step: "03",
    title: "Build",
    text: "We ship in short, visible increments with regular demos and room for feedback.",
  },
  {
    step: "04",
    title: "Launch & support",
    text: "We deploy, document, monitor and stay available for the next iteration.",
  },
];

export const TESTIMONIALS: {
  quote: string;
  name: string;
  role: string;
}[] = [];

export const SERVICE_OPTIONS = [
  "Software development",
  "Cloud solutions",
  "Mobile development",
  "Not sure yet",
];

export const BUDGET_OPTIONS = [
  "Under KES 100,000",
  "KES 100,000 – 300,000",
  "KES 300,000 – 750,000",
  "KES 750,000+",
  "Not sure yet",
];
