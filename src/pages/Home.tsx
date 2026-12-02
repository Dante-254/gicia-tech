import { lazy, Suspense } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Check,
  Clock,
  MapPin,
  MessageCircle,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import SplitText from "../components/SplitText";
import ShinyText from "../components/ShinyText";
import SpotlightCard from "../components/SpotlightCard";
import CountUp from "../components/CountUp";
import FadeContent from "../components/FadeContent";
import Magnet from "../components/Magnet";
import RotatingWord from "../components/RotatingWord";
import TechMarquee from "../components/TechMarquee";
import ProjectCard from "../components/ProjectCard";
import ServiceIcon from "../components/ServiceIcon";
import { useProjects } from "../lib/projects";
import { usePageMeta } from "../lib/seo";
import { usePrefersReducedMotion } from "../lib/motion";
import {
  PROCESS,
  SERVICES,
  SITE_WHATSAPP,
  STATS,
  TESTIMONIALS,
} from "../lib/content";

const Aurora = lazy(() => import("../components/Aurora"));

export default function Home() {
  const reduced = usePrefersReducedMotion();
  const { projects, loading, error } = useProjects();

  usePageMeta({
    title: "Gicia Technologies | Software, Cloud & Mobile Development in Nairobi",
    description:
      "Gicia Technologies is a Nairobi software development company building web, cloud and mobile products for businesses in Kenya and beyond.",
    path: "/",
  });

  const featured = projects.slice(0, 3);

  return (
    <>
      <section className="g-hero">
        <div className="g-hero-bg" aria-hidden="true">
          {!reduced && (
            <Suspense fallback={null}>
              <Aurora
                colorStops={["#ff7a1a", "#ff9d4d", "#3b1a08"]}
                amplitude={0.9}
                blend={0.55}
                speed={0.45}
                height={1.1}
                opacity={0.55}
                lightMode={false}
              />
            </Suspense>
          )}
        </div>
        <div className="g-hero-inner">
          <p className="g-eyebrow">
            <MapPin size={15} aria-hidden="true" /> Nairobi, Kenya · Software ·
            Cloud · Mobile
          </p>

          <h1 className="g-hero-title">
            {reduced ? (
              <>
                Building <span className="g-accent">Tomorrow</span>, Today
              </>
            ) : (
              <SplitText
                text="Building Tomorrow, Today"
                tag="span"
                splitType="words, chars"
                effect="rise"
                delay={120}
                duration={0.7}
                staggerFrom="start"
                className="g-split"
              />
            )}
          </h1>

          <p className="g-hero-lead">
            We design and build <RotatingWord /> products that help Kenyan
            businesses work faster, serve customers better and grow with
            confidence.
          </p>

          <div className="g-hero-actions">
            <Magnet padding={18} magnetStrength={0.18} disabled={reduced}>
              <Link className="g-btn g-btn-primary" to="/contact">
                Start a project <ArrowRight size={17} aria-hidden="true" />
              </Link>
            </Magnet>
            <Link className="g-btn g-btn-secondary" to="/projects">
              View our work
            </Link>
          </div>

          <ul className="g-hero-points">
            <li>
              <Check size={15} aria-hidden="true" /> Clear scope and pricing
            </li>
            <li>
              <Check size={15} aria-hidden="true" /> Built for mobile first
            </li>
            <li>
              <Check size={15} aria-hidden="true" /> Support after launch
            </li>
          </ul>
        </div>
      </section>

      <section className="g-trust" aria-labelledby="trust-heading">
        <div className="g-container">
          <div className="g-trust-header">
            <h2 id="trust-heading">Technologies we use</h2>
            <p>Practical tools chosen for reliability, not hype.</p>
          </div>
          <TechMarquee />
        </div>
      </section>

      <section className="g-section" id="services" aria-labelledby="services-heading">
        <div className="g-container">
          <div className="g-section-head">
            <p className="g-kicker">What we do</p>
            <h2 id="services-heading">Three ways we help you ship.</h2>
            <p className="g-section-lead">
              Every engagement starts with the business problem — then we choose
              the right technology to solve it.
            </p>
          </div>

          <div className="g-services-grid">
            {SERVICES.map((service, index) => (
              <FadeContent
                key={service.slug}
                className="g-fade-wrap"
                delay={index * 90}
                duration={0.6}
                effect="focus"
                once
              >
                <SpotlightCard
                  className="g-service-card"
                  spotlightColor="rgba(255, 122, 26, 0.22)"
                  intensity={0.7}
                >
                  <div className="g-service-icon">
                    <ServiceIcon name={service.icon} />
                  </div>
                  <h3>{service.title}</h3>
                  <p className="g-service-tagline">{service.tagline}</p>
                  <p className="g-service-desc">{service.description}</p>
                  <ul className="g-check-list">
                    {service.capabilities.map((item) => (
                      <li key={item}>
                        <Check size={15} aria-hidden="true" /> {item}
                      </li>
                    ))}
                  </ul>
                  <Link className="g-text-link" to={`/services#${service.slug}`}>
                    Learn more <span aria-hidden="true">→</span>
                  </Link>
                </SpotlightCard>
              </FadeContent>
            ))}
          </div>
        </div>
      </section>

      <section className="g-section g-section-alt" aria-labelledby="stats-heading">
        <div className="g-container">
          <div className="g-section-head g-section-head-center">
            <p className="g-kicker">Why Gicia</p>
            <h2 id="stats-heading">Small team. Serious delivery.</h2>
            <p className="g-section-lead">
              We keep the team close to the work, so decisions are fast and
              quality is never outsourced.
            </p>
          </div>
          <div className="g-stats">
            {STATS.map((stat) => (
              <div className="g-stat" key={stat.label}>
                <span className="g-stat-value">
                  <CountUp
                    to={stat.value}
                    suffix={stat.suffix}
                    duration={1.4}
                    trigger="view"
                  />
                </span>
                <span className="g-stat-label">{stat.label}</span>
              </div>
            ))}
          </div>
          <div className="g-assurances">
            <span>
              <ShieldCheck size={18} aria-hidden="true" /> Built with security in
              mind
            </span>
            <span>
              <Clock size={18} aria-hidden="true" /> Clear milestones and updates
            </span>
            <span>
              <Sparkles size={18} aria-hidden="true" /> Design that feels
              considered
            </span>
          </div>
        </div>
      </section>

      <section className="g-section" aria-labelledby="work-heading">
        <div className="g-container">
          <div className="g-section-head g-section-head-row">
            <div>
              <p className="g-kicker">Selected work</p>
              <h2 id="work-heading">Recent projects</h2>
              <p className="g-section-lead">
                Real problems, considered solutions and maintainable code.
              </p>
            </div>
            <Link className="g-btn g-btn-secondary" to="/projects">
              View all projects
            </Link>
          </div>

          {loading && (
            <div className="g-project-grid" aria-live="polite">
              {[0, 1, 2].map((item) => (
                <div className="g-project-card g-skeleton" key={item}>
                  <div className="g-project-media" />
                  <div className="g-project-body">
                    <div className="g-skeleton-line" />
                    <div className="g-skeleton-line short" />
                  </div>
                </div>
              ))}
            </div>
          )}

          {!loading && error && <p className="g-error">{error}</p>}

          {!loading && !error && featured.length > 0 && (
            <>
              <div className="g-project-grid">
                {featured.map((project) => (
                  <ProjectCard key={project.id} project={project} />
                ))}
              </div>
              {projects.length < 3 && (
                <p className="g-empty-note">
                  More case studies are being documented. In the meantime,{" "}
                  <Link to="/contact">tell us what you&apos;re building</Link>.
                </p>
              )}
            </>
          )}

          {!loading && !error && featured.length === 0 && (
            <div className="g-empty-state">
              <MessageCircle size={28} aria-hidden="true" />
              <h3>Case studies coming soon</h3>
              <p>
                We are documenting recent work. Tell us about your project and
                we&apos;ll share relevant examples directly.
              </p>
              <Link className="g-btn g-btn-primary" to="/contact">
                Start a conversation
              </Link>
            </div>
          )}
        </div>
      </section>

      <section className="g-section g-section-alt" aria-labelledby="process-heading">
        <div className="g-container">
          <div className="g-section-head g-section-head-center">
            <p className="g-kicker">How we work</p>
            <h2 id="process-heading">A process built for clarity.</h2>
            <p className="g-section-lead">
              No black boxes. You always know what is happening, what comes next
              and what it costs.
            </p>
          </div>
          <ol className="g-process">
            {PROCESS.map((step) => (
              <li className="g-process-step" key={step.step}>
                <span className="g-process-number">{step.step}</span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {TESTIMONIALS.length > 0 && (
        <section className="g-section" aria-labelledby="testimonials-heading">
          <div className="g-container">
            <div className="g-section-head g-section-head-center">
              <p className="g-kicker">Client feedback</p>
              <h2 id="testimonials-heading">What clients say</h2>
            </div>
            <div className="g-testimonials">
              {TESTIMONIALS.map((testimonial) => (
                <blockquote className="g-testimonial" key={testimonial.name}>
                  <p>&ldquo;{testimonial.quote}&rdquo;</p>
                  <footer>
                    <strong>{testimonial.name}</strong>
                    <span>{testimonial.role}</span>
                  </footer>
                </blockquote>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="g-cta-band" aria-labelledby="cta-heading">
        <div className="g-container g-cta-inner">
          <div>
            <p className="g-kicker">Let&apos;s build</p>
            <h2 id="cta-heading">
              <ShinyText
                text="Have an idea? Let's build it."
                color="#f8fafc"
                shineColor="#ffb26b"
                speed={4}
                className="g-shiny"
              />
            </h2>
            <p>
              Share the problem and we&apos;ll come back with a clear next step —
              usually within one business day.
            </p>
          </div>
          <div className="g-cta-actions">
            <Link className="g-btn g-btn-primary" to="/contact">
              Start a project <ArrowRight size={17} aria-hidden="true" />
            </Link>
            <a
              className="g-btn g-btn-whatsapp"
              href={`https://wa.me/${SITE_WHATSAPP}?text=${encodeURIComponent(
                "Hi Gicia, I'd like to discuss a project.",
              )}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              <MessageCircle size={17} aria-hidden="true" /> Chat on WhatsApp
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
