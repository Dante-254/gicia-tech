import { useEffect, useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import { Lock, LogOut } from "lucide-react";
import Projects from "./Projects";
import { apiUrl } from "../lib/api";
import { usePageMeta } from "../lib/seo";

type AdminProps = {
  loggedInUser: string;
  onLogin: (username: string) => void;
  onLogout: () => void;
};

export default function Admin({ loggedInUser, onLogin, onLogout }: AdminProps) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  usePageMeta({
    title: "Admin | Gicia Technologies",
    description: "Private project administration for Gicia Technologies.",
    path: "/admin",
  });

  useEffect(() => {
    let tag = document.head.querySelector<HTMLMetaElement>(
      'meta[name="robots"]',
    );
    const created = !tag;
    if (!tag) {
      tag = document.createElement("meta");
      tag.name = "robots";
      document.head.appendChild(tag);
    }
    const previous = tag.content;
    tag.content = "noindex, nofollow";

    return () => {
      if (created) {
        tag?.remove();
      } else if (tag) {
        tag.content = previous || "index, follow";
      }
    };
  }, []);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitting(true);
    setError("");

    try {
      const res = await fetch(apiUrl("/api/superusers/login"), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });
      const data = (await res.json()) as {
        token?: string;
        username?: string;
        error?: string;
      };
      if (!res.ok || !data.token || !data.username) {
        throw new Error(data.error || "Login failed");
      }
      localStorage.setItem("gicia_token", data.token);
      localStorage.setItem("gicia_user", data.username);
      onLogin(data.username);
      setPassword("");
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Server error, please try again.",
      );
    } finally {
      setSubmitting(false);
    }
  };

  if (loggedInUser) {
    return (
      <>
        <div className="g-container g-admin-bar">
          <div>
            <p className="g-kicker">Admin</p>
            <h1>Manage projects</h1>
            <p className="g-muted">
              Signed in as <strong>{loggedInUser}</strong>. Changes appear on the
              public site immediately.
            </p>
          </div>
          <div className="g-admin-actions">
            <Link className="g-btn g-btn-secondary" to="/projects">
              View public page
            </Link>
            <button className="g-btn g-btn-ghost" onClick={onLogout}>
              <LogOut size={16} /> Sign out
            </button>
          </div>
        </div>
        <Projects isAdmin />
      </>
    );
  }

  return (
    <section className="g-page-hero g-admin-login">
      <div className="g-container g-admin-login-inner">
        <div className="g-admin-mark" aria-hidden="true">
          <Lock size={24} />
        </div>
        <p className="g-kicker">Private area</p>
        <h1>Owner login</h1>
        <p className="g-page-lead">
          Sign in to add, edit or remove projects from the portfolio.
        </p>

        <form className="g-form g-admin-form" onSubmit={handleSubmit}>
          <div className="g-field">
            <label htmlFor="admin-username">Username</label>
            <input
              id="admin-username"
              name="username"
              autoComplete="username"
              value={username}
              onChange={(event) => setUsername(event.target.value)}
              required
            />
          </div>
          <div className="g-field">
            <label htmlFor="admin-password">Password</label>
            <input
              id="admin-password"
              name="password"
              type="password"
              autoComplete="current-password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              required
            />
          </div>
          <button
            className="g-btn g-btn-primary"
            type="submit"
            disabled={submitting}
          >
            {submitting ? "Signing in..." : "Sign in"}
          </button>
          <div aria-live="polite">
            {error && <p className="g-error">{error}</p>}
          </div>
        </form>
      </div>
    </section>
  );
}
