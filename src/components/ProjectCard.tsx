import { Link } from "react-router-dom";
import { ExternalLink } from "lucide-react";
import type { EnrichedProject } from "../lib/projects";

export default function ProjectCard({ project }: { project: EnrichedProject }) {
  return (
    <article className="g-project-card">
      <Link
        to={`/projects/${project.slug}`}
        className="g-project-media"
        aria-label={`View ${project.title} case study`}
      >
        {project.image ? (
          <img
            src={project.image}
            alt={`${project.title} project preview`}
            loading="lazy"
            decoding="async"
          />
        ) : (
          <span className="g-project-placeholder" aria-hidden="true">
            {project.title.charAt(0).toUpperCase()}
          </span>
        )}
        <span
          className={`g-project-status ${
            project.status === "Available" ? "is-available" : "is-sold"
          }`}
        >
          {project.status}
        </span>
      </Link>
      <div className="g-project-body">
        <div className="g-tags">
          {project.tags.map((tag) => (
            <span className="g-tag" key={tag}>
              {tag}
            </span>
          ))}
        </div>
        <h3>
          <Link to={`/projects/${project.slug}`}>{project.title}</Link>
        </h3>
        <p>{project.description}</p>
        <div className="g-project-links">
          <Link className="g-text-link" to={`/projects/${project.slug}`}>
            Read the case study <span aria-hidden="true">→</span>
          </Link>
          {project.caseStudy.link && (
            <a
              className="g-text-link"
              href={project.caseStudy.link}
              target="_blank"
              rel="noopener noreferrer"
            >
              Visit website <ExternalLink size={14} />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
