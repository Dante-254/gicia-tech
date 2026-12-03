import { useEffect, useState } from "react";
import { apiUrl, resolveImage } from "./api";

export type Project = {
  id: number;
  title: string;
  description: string;
  status: string;
  image: string;
  project_url?: string;
  created_by?: string;
  created_at?: string;
};

export type CaseStudy = {
  problem: string;
  solution: string;
  results: string[];
  stack: string[];
  link?: string;
};

export type EnrichedProject = Project & {
  slug: string;
  tags: string[];
  caseStudy: CaseStudy;
};

type CaseStudyOverride = Partial<CaseStudy> & { match: RegExp };

const CASE_STUDY_OVERRIDES: CaseStudyOverride[] = [
  {
    match: /villakazi|rover|scout/i,
    problem:
      "The team needed a credible online home that made their programmes easy to understand and gave parents and volunteers a simple way to get in touch.",
    solution:
      "We designed and built a responsive website around clear programme content, mobile-first navigation and a maintainable publishing workflow.",
    results: [
      "Mobile-first experience for parents and volunteers",
      "Clear programme and contact information",
      "A content structure the team can keep updated",
    ],
    stack: ["React", "Vite", "Supabase", "Cloudinary"],
  },
];

const TAG_RULES: { tag: string; match: RegExp }[] = [
  { tag: "React", match: /\breact\b/i },
  { tag: "Next.js", match: /\bnext(?:\.js)?\b/i },
  { tag: "TypeScript", match: /\btypescript\b/i },
  { tag: "Node.js", match: /\bnode(?:\.js)?\b/i },
  { tag: "Flutter", match: /\bflutter\b/i },
  { tag: "React Native", match: /\breact native\b/i },
  { tag: "AWS", match: /\baws\b|amazon web services/i },
  { tag: "Firebase", match: /\bfirebase\b/i },
  { tag: "PostgreSQL", match: /\bpostgres(?:ql)?\b/i },
  { tag: "Supabase", match: /\bsupabase\b/i },
  { tag: "Docker", match: /\bdocker\b/i },
  { tag: "Mobile", match: /\bmobile|android|ios|app\b/i },
  { tag: "Cloud", match: /\bcloud|hosting|deploy/i },
];

export function slugify(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function deriveTags(project: Project): string[] {
  const haystack = `${project.title} ${project.description}`;
  const tags = TAG_RULES.filter((rule) => rule.match.test(haystack)).map(
    (rule) => rule.tag,
  );
  return Array.from(new Set(tags.length ? tags : ["Web"])).slice(0, 4);
}

function buildCaseStudy(project: Project, tags: string[]): CaseStudy {
  const override = CASE_STUDY_OVERRIDES.find((item) =>
    item.match.test(`${project.title} ${project.description}`),
  );

  return {
    problem: project.description || "A focused digital product for a real operational need.",
    solution:
      "We worked through discovery, interface design, build and launch — keeping the scope tight and the feedback loop short.",
    results: [
      "A responsive experience that works from 360px up",
      "Accessible, keyboard-friendly interactions",
      "A codebase the team can keep extending",
    ],
    stack: tags,
    link: project.project_url || undefined,
    ...override,
  };
}

export function enrichProjects(raw: Project[]): EnrichedProject[] {
  const seen = new Map<string, number>();

  return raw.map((project) => {
    const base = slugify(project.title) || `project-${project.id}`;
    const count = seen.get(base) ?? 0;
    seen.set(base, count + 1);
    const slug = count === 0 ? base : `${base}-${project.id}`;
    const tags = deriveTags(project);

    return {
      ...project,
      image: resolveImage(project.image),
      slug,
      tags,
      caseStudy: buildCaseStudy(project, tags),
    };
  });
}

type ProjectsState = {
  projects: EnrichedProject[];
  loading: boolean;
  error: string;
};

export function useProjects(): ProjectsState {
  const [state, setState] = useState<ProjectsState>({
    projects: [],
    loading: true,
    error: "",
  });

  useEffect(() => {
    let cancelled = false;

    fetch(apiUrl("/api/projects"))
      .then((res) => {
        if (!res.ok) throw new Error(`Request failed (${res.status})`);
        return res.json();
      })
      .then((data) => {
        if (cancelled) return;
        if (!Array.isArray(data)) throw new Error("Unexpected projects response");
        setState({ projects: enrichProjects(data), loading: false, error: "" });
      })
      .catch(() => {
        if (cancelled) return;
        setState({
          projects: [],
          loading: false,
          error: "Projects are temporarily unavailable. Please check back soon.",
        });
      });

    return () => {
      cancelled = true;
    };
  }, []);

  return state;
}

export function findProjectBySlug(
  projects: EnrichedProject[],
  slug: string | undefined,
): EnrichedProject | undefined {
  if (!slug) return undefined;
  return projects.find((project) => project.slug === slug);
}
