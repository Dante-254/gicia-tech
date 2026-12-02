import { Link } from "react-router-dom";
import { ArrowRight, Check, Globe2, HeartHandshake, Target } from "lucide-react";
import { TECHNOLOGIES } from "../lib/content";
import { usePageMeta } from "../lib/seo";

const VALUES = [
  {
    title: "Integrity",
    text: "Honest scoping, clear trade-offs and no promises we cannot keep.",
  },
  {
    title: "Excellence",
    text: "We care about the details — performance, accessibility and maintainable code.",
  },
  {
    title: "Clarity",
    text: "Plain-language updates, visible progress and documentation you can use.",
  },
];

export default function About() {
  usePageMeta({
    title: "About | A Nairobi Software Company",
    description:
      "Meet Gicia Technologies, a Kenyan software company in Nairobi focused on web, cloud and mobile products built with integrity and excellence.",
    path: "/about",
  });

  return (
    <>
      <section className="g-page-hero">
        <div className="g-container">
          <p className="g-kicker">About Gicia</p>
          <h1>A Kenyan technology company built on delivery.</h1>
          <p className="g-page-lead">
            Gicia Technologies is a Nairobi-based software company helping
            organisations turn ideas into dependable digital products. We work
            closely with founders, teams and institutions that value clear
            communication and long-term quality.
          </p>
        </div>
      </section>

      <section className="g-section" aria-labelledby="mission-heading">
        <div className="g-container">
          <div className="g-about-grid">
            <div className="g-about-copy">
              <p className="g-kicker">Who we are</p>
              <h2 id="mission-heading">
                Local roots. Global standards.
              </h2>
              <p>
                We are a small, senior team based in Nairobi. That means the
                people who plan your project are the same people who design,
                build and support it. No layers of account management, no
                handoffs to anonymous teams.
              </p>
              <p>
                Our work spans custom software, cloud infrastructure and mobile
                applications — always with an emphasis on solving the real
                operational problem first.
              </p>
              <ul className="g-check-list">
                <li>
                  <Check size={15} aria-hidden="true" /> Direct communication
                  with the people doing the work
                </li>
                <li>
                  <Check size={15} aria-hidden="true" /> Documentation and
                  handover included
                </li>
                <li>
                  <Check size={15} aria-hidden="true" /> Long-term maintenance
                  available
                </li>
              </ul>
            </div>
            <div className="g-about-cards">
              <div className="g-about-card">
                <Target size={24} aria-hidden="true" />
                <h3>Mission</h3>
                <p>
                  To create technology that simplifies lives, improves business
                  efficiency and inspires growth.
                </p>
              </div>
              <div className="g-about-card">
                <Globe2 size={24} aria-hidden="true" />
                <h3>Vision</h3>
                <p>
                  To be Kenya&apos;s most trusted partner for building
                  practical, high-quality digital products.
                </p>
              </div>
              <div className="g-about-card">
                <HeartHandshake size={24} aria-hidden="true" />
                <h3>Values</h3>
                <p>
                  Integrity, excellence and clarity in every engagement — from
                  first conversation to post-launch support.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="g-section g-section-alt" aria-labelledby="values-heading">
        <div className="g-container">
          <div className="g-section-head g-section-head-center">
            <p className="g-kicker">What guides us</p>
            <h2 id="values-heading">How we work with clients</h2>
          </div>
          <div className="g-value-grid">
            {VALUES.map((value) => (
              <article className="g-value-card" key={value.title}>
                <h3>{value.title}</h3>
                <p>{value.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="g-section" aria-labelledby="founder-heading">
        <div className="g-container">
          <div className="g-founder">
            <div className="g-founder-avatar" aria-hidden="true">
              DG
            </div>
            <div>
              <p className="g-kicker">Founder</p>
              <h2 id="founder-heading">Daniel Gicia Ndiritu</h2>
              <p className="g-founder-role">Founder & Lead Engineer</p>
              <p>
                Daniel leads product and engineering at Gicia Technologies,
                working directly with clients to shape solutions that are
                practical, secure and built to last. His focus is simple:
                understand the problem properly, then ship something the client
                can rely on.
              </p>
              <div className="g-hero-actions">
                <Link className="g-btn g-btn-secondary" to="/contact">
                  Work with Daniel <ArrowRight size={17} aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="g-section g-section-alt" aria-labelledby="stack-heading">
        <div className="g-container">
          <div className="g-section-head g-section-head-center">
            <p className="g-kicker">Toolbox</p>
            <h2 id="stack-heading">Technologies we work with</h2>
          </div>
          <ul className="g-chip-list">
            {TECHNOLOGIES.map((tech) => (
              <li className="g-chip" key={tech}>
                {tech}
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
