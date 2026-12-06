import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ArrowRight, Check, ExternalLink } from "lucide-react";
import { findProjectBySlug, useProjects } from "../lib/projects";
import { usePageMeta } from "../lib/seo";

export default function ProjectDetail() {
  const { slug } = useParams();
  const { projects, loading, error } = useProjects();
  const project = findProjectBySlug(projects, slug);

  usePageMeta({
    title: project?.title
      ? `${project.title} Case Study | Gicia Technologies`
      : "Project Case Study | Gicia Technologies",
    description:
      project?.description ||
      "Read a software, cloud or mobile case study from Gicia Technologies in Nairobi.",
    path: `/projects/${slug ?? ""}`,
  });

  if (loading) {
    return (
      <div className="g-container g-page-section">
        <div className="g-skeleton-line" />
        <div className="g-skeleton-line short" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="g-container g-page-section">
        <p className="g-error">{error}</p>
        <Link className="g-btn g-btn-secondary" to="/projects">
          <ArrowLeft size={16} /> Back to projects
        </Link>
      </div>
    );
  }

  if (!project) {
    return (
      <div className="g-container g-page-section">
        <p className="g-kicker">Not found</p>
        <h1>That case study has moved.</h1>
        <p className="g-page-lead">
          The project you are looking for is not available. Browse all current
          work instead.
        </p>
        <Link className="g-btn g-btn-primary" to="/projects">
          View all projects <ArrowRight size={16} />
        </Link>
      </div>
    );
  }

  const { caseStudy } = project;

  return (
    <article className="g-case-study">
      <div className="g-container">
        <Link className="g-back-link" to="/projects">
          <ArrowLeft size={16} /> All projects
        </Link>

        <header className="g-case-head">
          <div>
            <p className="g-kicker">Case study</p>
            <h1>{project.title}</h1>
            <p className="g-page-lead">{project.description}</p>
            <span
              className={`badge ${
                project.status === "Available"
                  ? "badge-available"
                  : "badge-sold"
              }`}
            >
              {project.status}
            </span>
            <div className="g-tags">
              {project.tags.map((tag) => (
                <span className="g-tag" key={tag}>
                  {tag}
                </span>
              ))}
            </div>
          </div>
          {caseStudy.link && (
            <a
              className="g-btn g-btn-secondary"
              href={caseStudy.link}
              target="_blank"
              rel="noopener noreferrer"
            >
              Visit website <ExternalLink size={16} />
            </a>
          )}
        </header>

        {project.image && (
          <div className="g-case-hero-image">
            <img
              src={project.image}
              alt={`${project.title} interface preview`}
              width={1200}
              height={675}
            />
          </div>
        )}

        <div className="g-case-grid">
          <section>
            <h2>The challenge</h2>
            <p>{caseStudy.problem}</p>
          </section>
          <section>
            <h2>Our approach</h2>
            <p>{caseStudy.solution}</p>
          </section>
        </div>

        <section className="g-case-results">
          <h2>What we focused on</h2>
          <ul className="g-check-list">
            {caseStudy.results.map((result) => (
              <li key={result}>
                <Check size={16} aria-hidden="true" /> {result}
              </li>
            ))}
          </ul>
        </section>

        <section className="g-case-stack">
          <h2>Stack</h2>
          <ul className="g-chip-list">
            {caseStudy.stack.map((item) => (
              <li className="g-chip" key={item}>
                {item}
              </li>
            ))}
          </ul>
        </section>

        <div className="g-case-cta">
          <h2>Have a similar problem?</h2>
          <p>Tell us what you need to build and we&apos;ll suggest a next step.</p>
          <Link className="g-btn g-btn-primary" to="/contact">
            Start a project <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </article>
  );
}
