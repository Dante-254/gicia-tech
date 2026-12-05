import {
  useCallback,
  useEffect,
  useMemo,
  useState,
  type ChangeEvent,
  type FormEvent,
} from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  ExternalLink,
  Pencil,
  Plus,
  Trash2,
  Upload,
  X,
} from "lucide-react";
import ProjectCard from "../components/ProjectCard";
import { apiUrl, resolveImage } from "../lib/api";
import {
  enrichProjects,
  type EnrichedProject,
  type Project,
} from "../lib/projects";
import { usePageMeta } from "../lib/seo";

async function getAdminErrorMessage(res: Response, fallback: string) {
  if (res.status === 401) {
    return "Your session expired. Please sign out and sign in again.";
  }
  const data = (await res.json().catch(() => ({}))) as { error?: string };
  return data.error || fallback;
}

const emptyForm = {
  title: "",
  description: "",
  status: "Available",
  image: "",
  project_url: "",
};

export default function Projects({ isAdmin = false }: { isAdmin?: boolean }) {
  const navigate = useNavigate();
  const [projects, setProjects] = useState<EnrichedProject[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [filter, setFilter] = useState("All");
  const [pageView, setPageView] = useState<"list" | "add">("list");
  const [form, setForm] = useState(emptyForm);
  const [selectedProject, setSelectedProject] =
    useState<EnrichedProject | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [editForm, setEditForm] = useState(emptyForm);
  const [managerError, setManagerError] = useState("");

  const loadProjects = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch(apiUrl("/api/projects"));
      if (!res.ok) throw new Error(`Request failed (${res.status})`);
      const data: Project[] = await res.json();
      setProjects(Array.isArray(data) ? enrichProjects(data) : []);
      setError("");
    } catch {
      setProjects([]);
      setError("Projects are temporarily unavailable. Please check back soon.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadProjects();
  }, [loadProjects]);

  usePageMeta({
    title: "Projects | Gicia Technologies",
    description:
      "Explore software, cloud and mobile projects delivered by Gicia Technologies in Nairobi, Kenya.",
    path: isAdmin ? "/admin" : "/projects",
  });

  const filters = useMemo(
    () => ["All", ...Array.from(new Set(projects.flatMap((p) => p.tags))).sort()],
    [projects],
  );

  const filtered = useMemo(
    () =>
      filter === "All"
        ? projects
        : projects.filter((project) => project.tags.includes(filter)),
    [projects, filter],
  );

  const handleChange = (
    event: ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => {
    setForm((current) => ({
      ...current,
      [event.target.name]: event.target.value,
    }));
  };

  const uploadImage = async (
    event: ChangeEvent<HTMLInputElement>,
    applyUrl: (url: string) => void,
  ) => {
    const file = event.target.files?.[0];
    if (!file) return;
    setManagerError("");
    try {
      const body = new FormData();
      body.append("image", file);
      const res = await fetch(apiUrl("/api/upload"), {
        method: "POST",
        headers: {
          Authorization: `Bearer ${localStorage.getItem("gicia_token")}`,
        },
        body,
      });
      if (!res.ok) {
        throw new Error(
          await getAdminErrorMessage(res, "Image upload failed. Please try again."),
        );
      }
      const data = (await res.json()) as { url?: string };
      if (!data.url) throw new Error("Image upload failed. Please try again.");
      applyUrl(data.url);
    } catch (err) {
      setManagerError(
        err instanceof Error
          ? err.message
          : "Image upload failed. Please try again.",
      );
    }
  };

  const handleImageChange = (event: ChangeEvent<HTMLInputElement>) => {
    void uploadImage(event, (url) =>
      setForm((current) => ({ ...current, image: url })),
    );
  };

  const handleEditImageChange = (event: ChangeEvent<HTMLInputElement>) => {
    void uploadImage(event, (url) =>
      setEditForm((current) => ({ ...current, image: url })),
    );
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setManagerError("");
    try {
      const res = await fetch(apiUrl("/api/projects"), {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("gicia_token")}`,
        },
        body: JSON.stringify(form),
      });
      if (!res.ok) {
        throw new Error(
          await getAdminErrorMessage(res, "Could not save the project."),
        );
      }
      setForm(emptyForm);
      setPageView("list");
      await loadProjects();
    } catch (err) {
      setManagerError(
        err instanceof Error ? err.message : "Could not save the project.",
      );
    }
  };

  const openProject = (project: EnrichedProject) => {
    setManagerError("");
    setSelectedProject(project);
    setIsEditing(false);
    setEditForm({
      title: project.title,
      description: project.description,
      status: project.status,
      image: project.image,
      project_url: project.project_url ?? "",
    });
  };

  const closeModal = () => {
    setManagerError("");
    setSelectedProject(null);
    setIsEditing(false);
  };

  const handleStartEdit = () => {
    if (!selectedProject) return;
    setIsEditing(true);
    setEditForm({
      title: selectedProject.title,
      description: selectedProject.description,
      status: selectedProject.status,
      image: selectedProject.image,
      project_url: selectedProject.project_url ?? "",
    });
  };

  const handleUpdate = async (event?: FormEvent) => {
    if (event) event.preventDefault();
    if (!selectedProject) return;
    setManagerError("");
    try {
      const res = await fetch(apiUrl(`/api/projects/${selectedProject.id}`), {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("gicia_token")}`,
        },
        body: JSON.stringify(editForm),
      });
      if (!res.ok) {
        throw new Error(
          await getAdminErrorMessage(res, "Could not update the project."),
        );
      }
      await loadProjects();
      setIsEditing(false);
      closeModal();
    } catch (err) {
      setManagerError(
        err instanceof Error ? err.message : "Could not update the project.",
      );
    }
  };

  const handleDelete = async () => {
    if (!selectedProject) return;
    if (!confirm("Delete this project? This cannot be undone.")) return;
    setManagerError("");
    try {
      const res = await fetch(apiUrl(`/api/projects/${selectedProject.id}`), {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${localStorage.getItem("gicia_token")}`,
        },
      });
      if (!res.ok) {
        throw new Error(
          await getAdminErrorMessage(res, "Could not delete the project."),
        );
      }
      await loadProjects();
      closeModal();
    } catch (err) {
      setManagerError(
        err instanceof Error ? err.message : "Could not delete the project.",
      );
    }
  };

  if (pageView === "add") {
    return (
      <div className="add-project-page">
        <div className="page-wrap">
          <div className="add-form-header">
            <button className="btn-back" onClick={() => setPageView("list")}>
              <ArrowLeft size={18} /> Back to Projects
            </button>
            <h1 className="section-title" style={{ margin: 0 }}>
              Add New Project
            </h1>
          </div>
          <div className="add-form-card">
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label className="form-label">Project Image</label>
                {form.image ? (
                  <div className="upload-preview">
                    <img
                      src={resolveImage(form.image)}
                      alt="Project preview"
                    />
                    <button
                      type="button"
                      className="upload-preview-remove"
                      onClick={() =>
                        setForm((current) => ({ ...current, image: "" }))
                      }
                    >
                      <X size={16} />
                    </button>
                  </div>
                ) : (
                  <label className="upload-zone" htmlFor="img-upload">
                    <Upload
                      size={32}
                      className="upload-zone-icon"
                      strokeWidth={1.5}
                    />
                    <p className="upload-zone-text">Click to upload an image</p>
                    <p className="upload-zone-hint">PNG, JPG up to 5MB</p>
                    <input
                      id="img-upload"
                      type="file"
                      accept="image/*"
                      onChange={handleImageChange}
                      style={{ display: "none" }}
                    />
                  </label>
                )}
              </div>

              <div className="form-group">
                <label className="form-label">Project Title</label>
                <input
                  className="form-input"
                  name="title"
                  value={form.title}
                  onChange={handleChange}
                  placeholder="e.g. SaaS Dashboard, Mobile Banking App"
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">Description</label>
                <textarea
                  className="form-textarea"
                  name="description"
                  value={form.description}
                  onChange={handleChange}
                  placeholder="What problem does it solve, what was built and what changed?"
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">Live website URL</label>
                <input
                  className="form-input"
                  name="project_url"
                  type="url"
                  value={form.project_url}
                  onChange={handleChange}
                  placeholder="https://example.com"
                />
              </div>

              <div className="form-group">
                <label className="form-label">Status</label>
                <div className="status-pills">
                  <button
                    type="button"
                    className={`status-pill ${
                      form.status === "Available" ? "selected-available" : ""
                    }`}
                    onClick={() =>
                      setForm((current) => ({ ...current, status: "Available" }))
                    }
                  >
                    ✓ Available
                  </button>
                  <button
                    type="button"
                    className={`status-pill ${
                      form.status === "Sold" ? "selected-sold" : ""
                    }`}
                    onClick={() =>
                      setForm((current) => ({ ...current, status: "Sold" }))
                    }
                  >
                    Sold
                  </button>
                </div>
              </div>

              {managerError && <p className="g-error">{managerError}</p>}

              <div style={{ display: "flex", gap: 12, marginTop: 8 }}>
                <button
                  type="submit"
                  className="btn-primary"
                  style={{ flex: 1, padding: "13px", justifyContent: "center" }}
                >
                  Post Project
                </button>
                <button
                  type="button"
                  className="btn-ghost"
                  onClick={() => setPageView("list")}
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="g-container g-page-section">
      <div className="g-project-page-head">
        <div>
          <p className="g-kicker">{isAdmin ? "Admin" : "Our work"}</p>
          <h1>Projects</h1>
          <p className="g-page-lead">
            {isAdmin
              ? "Create, edit and remove projects from the public portfolio."
              : "A selection of products and platforms we have designed and built."}
          </p>
        </div>
        {isAdmin && (
          <button
            className="btn-primary"
            onClick={() => setPageView("add")}
            style={{ display: "flex", alignItems: "center", gap: 8 }}
          >
            <Plus size={16} /> Add Project
          </button>
        )}
      </div>

      {!isAdmin && (
        <div className="g-filter-row" role="group" aria-label="Filter projects">
          {filters.map((item) => (
            <button
              key={item}
              className={`g-filter${filter === item ? " active" : ""}`}
              onClick={() => setFilter(item)}
              aria-pressed={filter === item}
            >
              {item}
            </button>
          ))}
        </div>
      )}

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

      {!loading && !error && projects.length === 0 && (
        <div className="g-empty-state">
          <h2>No projects published yet</h2>
          <p>
            New case studies are being prepared. Tell us what you are building
            and we can share relevant examples directly.
          </p>
        </div>
      )}

      {!loading && !error && projects.length > 0 && filtered.length === 0 && (
        <p className="g-empty-note">
          No projects match that filter yet.{" "}
          <button className="g-link-button" onClick={() => setFilter("All")}>
            Show all projects
          </button>
          .
        </p>
      )}

      {!loading && !error && filtered.length > 0 && (
        <>
          <div className="g-project-grid">
            {filtered.map((project) =>
              isAdmin ? (
                <article
                  className="g-project-card g-project-card-admin"
                  key={project.id}
                  onClick={() => openProject(project)}
                >
                  <div className="g-project-media">
                    {project.image ? (
                      <img
                        src={project.image}
                        alt={`${project.title} preview`}
                        loading="lazy"
                      />
                    ) : (
                      <span className="g-project-placeholder" aria-hidden="true">
                        {project.title.charAt(0).toUpperCase()}
                      </span>
                    )}
                    <span className="g-project-status">{project.status}</span>
                  </div>
                  <div className="g-project-body">
                    <div className="g-tags">
                      {project.tags.map((tag) => (
                        <span className="g-tag" key={tag}>
                          {tag}
                        </span>
                      ))}
                    </div>
                    <h3>{project.title}</h3>
                    <p>{project.description}</p>
                    <span className="g-text-link">Click to manage →</span>
                  </div>
                </article>
              ) : (
                <ProjectCard key={project.id} project={project} />
              ),
            )}
          </div>
          {projects.length < 3 && !isAdmin && (
            <p className="g-empty-note">
              We are documenting more recent work.{" "}
              <button
                className="g-link-button"
                onClick={() => navigate("/contact")}
              >
                Ask for relevant examples
              </button>
              .
            </p>
          )}
        </>
      )}

      {selectedProject && (
        <div className="modal-backdrop" onClick={closeModal}>
          <div
            className="modal-box modal-box-admin"
            style={{ padding: 0, position: "relative" }}
            onClick={(event) => event.stopPropagation()}
          >
            <button
              className="modal-close-btn"
              onClick={closeModal}
              aria-label="Close"
            >
              <X size={18} />
            </button>

            {!isEditing ? (
              <>
                {selectedProject.image && (
                  <img
                    src={selectedProject.image}
                    alt={selectedProject.title}
                    className="modal-img"
                    style={{ borderRadius: 0, marginBottom: 0 }}
                  />
                )}
                <div style={{ padding: "24px 28px" }}>
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "flex-start",
                      gap: 12,
                      marginBottom: 12,
                    }}
                  >
                    <h2
                      style={{
                        margin: 0,
                        fontSize: "1.3rem",
                        fontWeight: 700,
                        color: "var(--text-1)",
                      }}
                    >
                      {selectedProject.title}
                    </h2>
                    <span
                      className={`badge ${
                        selectedProject.status === "Available"
                          ? "badge-available"
                          : "badge-sold"
                      }`}
                    >
                      {selectedProject.status}
                    </span>
                  </div>
                  <p
                    style={{
                      color: "var(--text-2)",
                      fontSize: "0.925rem",
                      lineHeight: 1.7,
                      margin: "0 0 16px",
                    }}
                  >
                    {selectedProject.description}
                  </p>
                  {selectedProject.project_url && (
                    <a
                      className="g-text-link"
                      href={selectedProject.project_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{ display: "inline-flex", alignItems: "center", gap: 6 }}
                    >
                      Visit website <ExternalLink size={14} />
                    </a>
                  )}
                  <p
                    style={{
                      color: "var(--text-3)",
                      fontSize: "0.8rem",
                      margin: 0,
                    }}
                  >
                    Posted by {selectedProject.created_by ?? "Unknown"}
                  </p>
                  {managerError && <p className="g-error">{managerError}</p>}
                  <div className="modal-actions">
                    <button
                      className="btn-ghost"
                      onClick={handleStartEdit}
                      style={{ display: "flex", alignItems: "center", gap: 6 }}
                    >
                      <Pencil size={14} /> Edit
                    </button>
                    <button
                      className="btn-danger"
                      onClick={handleDelete}
                      style={{ display: "flex", alignItems: "center", gap: 6 }}
                    >
                      <Trash2 size={14} /> Delete
                    </button>
                  </div>
                </div>
              </>
            ) : (
              <div style={{ padding: "28px" }}>
                <h2 style={{ margin: "0 0 24px", fontWeight: 700 }}>
                  Edit Project
                </h2>
                <form onSubmit={handleUpdate}>
                  <div className="form-group">
                    <label className="form-label">Project Image</label>
                    {editForm.image ? (
                      <div className="upload-preview">
                        <img
                          src={resolveImage(editForm.image)}
                          alt="Project preview"
                        />
                        <button
                          type="button"
                          className="upload-preview-remove"
                          onClick={() =>
                            setEditForm((current) => ({
                              ...current,
                              image: "",
                            }))
                          }
                        >
                          <X size={16} />
                        </button>
                      </div>
                    ) : (
                      <label className="upload-zone" htmlFor="edit-img-upload">
                        <Upload
                          size={32}
                          className="upload-zone-icon"
                          strokeWidth={1.5}
                        />
                        <p className="upload-zone-text">
                          Click to upload an image
                        </p>
                        <p className="upload-zone-hint">PNG, JPG up to 5MB</p>
                        <input
                          id="edit-img-upload"
                          type="file"
                          accept="image/*"
                          onChange={handleEditImageChange}
                          style={{ display: "none" }}
                        />
                      </label>
                    )}
                  </div>

                  <div className="form-group">
                    <label className="form-label">Title</label>
                    <input
                      className="form-input"
                      value={editForm.title}
                      onChange={(event) =>
                        setEditForm((current) => ({
                          ...current,
                          title: event.target.value,
                        }))
                      }
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Description</label>
                    <textarea
                      className="form-textarea"
                      value={editForm.description}
                      onChange={(event) =>
                        setEditForm((current) => ({
                          ...current,
                          description: event.target.value,
                        }))
                      }
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Live website URL</label>
                    <input
                      className="form-input"
                      type="url"
                      value={editForm.project_url}
                      onChange={(event) =>
                        setEditForm((current) => ({
                          ...current,
                          project_url: event.target.value,
                        }))
                      }
                      placeholder="https://example.com"
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Status</label>
                    <div className="status-pills">
                      <button
                        type="button"
                        className={`status-pill ${
                          editForm.status === "Available"
                            ? "selected-available"
                            : ""
                        }`}
                        onClick={() =>
                          setEditForm((current) => ({
                            ...current,
                            status: "Available",
                          }))
                        }
                      >
                        ✓ Available
                      </button>
                      <button
                        type="button"
                        className={`status-pill ${
                          editForm.status === "Sold" ? "selected-sold" : ""
                        }`}
                        onClick={() =>
                          setEditForm((current) => ({
                            ...current,
                            status: "Sold",
                          }))
                        }
                      >
                        Sold
                      </button>
                    </div>
                  </div>
                  {managerError && <p className="g-error">{managerError}</p>}
                  <div className="modal-actions">
                    <button
                      type="button"
                      className="btn-ghost"
                      onClick={() => setIsEditing(false)}
                    >
                      Cancel
                    </button>
                    <button type="submit" className="btn-primary">
                      Save Changes
                    </button>
                  </div>
                </form>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
