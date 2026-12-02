import { Link } from "react-router-dom";
import { ArrowRight, Check } from "lucide-react";
import FadeContent from "../components/FadeContent";
import SpotlightCard from "../components/SpotlightCard";
import ServiceIcon from "../components/ServiceIcon";
import { PROCESS, SERVICES } from "../lib/content";
import { usePageMeta } from "../lib/seo";

export default function Services() {
  usePageMeta({
    title: "Services | Custom Software, Cloud & Mobile Development",
    description:
      "Custom software development, cloud solutions and mobile app development for businesses in Nairobi and across Kenya. Clear scope, practical delivery.",
    path: "/services",
  });

  return (
    <>
      <section className="g-page-hero">
        <div className="g-container">
          <p className="g-kicker">Services</p>
          <h1>Technology that earns its place in your business.</h1>
          <p className="g-page-lead">
            We build web platforms, cloud infrastructure and mobile
            applications for organisations that need reliable delivery — not
            endless discovery documents.
          </p>
          <div className="g-hero-actions">
            <Link className="g-btn g-btn-primary" to="/contact">
              Discuss your project <ArrowRight size={17} aria-hidden="true" />
            </Link>
            <Link className="g-btn g-btn-secondary" to="/projects">
              See our work
            </Link>
          </div>
        </div>
      </section>

      <section className="g-section" aria-label="Our services">
        <div className="g-container">
          <div className="g-services-grid g-services-grid-large">
            {SERVICES.map((service, index) => (
              <FadeContent
                key={service.slug}
                className="g-fade-wrap"
                delay={index * 80}
                effect="focus"
                once
              >
                <SpotlightCard
                  id={service.slug}
                  className="g-service-card g-service-card-large"
                  spotlightColor="rgba(255, 122, 26, 0.2)"
                >
                  <div className="g-service-icon">
                    <ServiceIcon name={service.icon} size={28} />
                  </div>
                  <h2>{service.title}</h2>
                  <p className="g-service-tagline">{service.tagline}</p>
                  <p className="g-service-desc">{service.description}</p>
                  <ul className="g-check-list">
                    {service.capabilities.map((item) => (
                      <li key={item}>
                        <Check size={15} aria-hidden="true" /> {item}
                      </li>
                    ))}
                  </ul>
                </SpotlightCard>
              </FadeContent>
            ))}
          </div>
        </div>
      </section>

      <section className="g-section g-section-alt" aria-labelledby="process-heading">
        <div className="g-container">
          <div className="g-section-head g-section-head-center">
            <p className="g-kicker">Engagement</p>
            <h2 id="process-heading">How a project runs</h2>
            <p className="g-section-lead">
              A predictable four-step process with clear checkpoints and no
              surprise handoffs.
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

      <section className="g-cta-band" aria-labelledby="services-cta">
        <div className="g-container g-cta-inner">
          <div>
            <p className="g-kicker">Next step</p>
            <h2 id="services-cta">Not sure which service you need?</h2>
            <p>
              Send a short description of the problem. We&apos;ll recommend the
              simplest path forward.
            </p>
          </div>
          <div className="g-cta-actions">
            <Link className="g-btn g-btn-primary" to="/contact">
              Get a recommendation
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
