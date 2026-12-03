import { lazy, Suspense, useEffect, useState } from "react";
import {
  Link,
  NavLink,
  Route,
  Routes,
  useLocation,
} from "react-router-dom";
import {
  LogOut,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  Moon,
  Sun,
  X,
} from "lucide-react";
import logoOnLight from "./assets/brand/gicia-logo-on-light.svg";
import logoOnDark from "./assets/brand/gicia-logo-on-dark.svg";
import markOnLight from "./assets/brand/gicia-mark-on-light.svg";
import markOnDark from "./assets/brand/gicia-mark-on-dark.svg";
const Home = lazy(() => import("./pages/Home"));
const About = lazy(() => import("./pages/About"));
const Projects = lazy(() => import("./pages/Projects"));
const ProjectDetail = lazy(() => import("./pages/ProjectDetail"));
const Services = lazy(() => import("./pages/Services"));
const Contact = lazy(() => import("./pages/Contact"));
const Admin = lazy(() => import("./pages/Admin"));
const Privacy = lazy(() => import("./pages/Privacy"));
const NotFound = lazy(() => import("./pages/NotFound"));
import {
  NAV_LINKS,
  SERVICES,
  SITE_EMAIL,
  SITE_LOCATION,
  SITE_PHONE,
  SITE_WHATSAPP,
  SOCIALS,
} from "./lib/content";
import "./App.css";

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "auto" });
  }, [pathname]);
  return null;
}

function BrandIcon({
  name,
  size = 18,
}: {
  name: "instagram" | "linkedin" | "github";
  size?: number;
}) {
  if (name === "github") {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
      </svg>
    );
  }
  if (name === "instagram") {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
      </svg>
    );
  }
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

function SocialIcon({ label }: { label: string }) {
  const size = 18;
  if (label === "Email") return <Mail size={size} aria-hidden="true" />;
  if (label === "Instagram") return <BrandIcon name="instagram" size={size} />;
  if (label === "LinkedIn") return <BrandIcon name="linkedin" size={size} />;
  if (label === "GitHub") return <BrandIcon name="github" size={size} />;
  return <MessageCircle size={size} aria-hidden="true" />;
}

export default function App() {
  const location = useLocation();
  const [loggedInUser, setLoggedInUser] = useState<string>(
    () => localStorage.getItem("gicia_user") || "",
  );
  const [darkMode, setDarkMode] = useState(() => {
    const saved = localStorage.getItem("gicia_darkmode");
    return saved === null ? true : saved === "true";
  });
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    localStorage.setItem("gicia_darkmode", darkMode.toString());
    document.documentElement.setAttribute("data-theme", darkMode ? "dark" : "light");
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute("content", darkMode ? "#0E0E10" : "#f8fafc");
  }, [darkMode]);

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  const logout = () => {
    localStorage.removeItem("gicia_token");
    localStorage.removeItem("gicia_user");
    setLoggedInUser("");
  };

  const whatsappLink = `https://wa.me/${SITE_WHATSAPP}?text=${encodeURIComponent(
    "Hi Gicia, I'd like to discuss a project.",
  )}`;

  return (
    <div className="app-root">
      <a className="g-skip-link" href="#main-content">
        Skip to content
      </a>

      <header className="site-header g-site-header">
        <div className="g-header-inner">
          <Link
            to="/"
            className="logo-section"
            aria-label="Gicia Technologies home"
            onClick={() => setMenuOpen(false)}
          >
            <span className="logo-mark" aria-hidden="true">
              <img
                className="brand-mark brand-mark-light"
                src={markOnLight}
                alt=""
                width="40"
                height="40"
              />
              <img
                className="brand-mark brand-mark-dark"
                src={markOnDark}
                alt=""
                width="40"
                height="40"
              />
            </span>
            <span>
              <span className="logo-text">Gicia</span>
              <span className="logo-sub">Technologies</span>
            </span>
          </Link>

          <nav
            className={`nav-menu${menuOpen ? " nav-menu-open" : ""}`}
            aria-label="Main navigation"
          >
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === "/"}
                className={({ isActive }) =>
                  `nav-item${isActive ? " active" : ""}`
                }
                onClick={() => setMenuOpen(false)}
              >
                {link.label}
              </NavLink>
            ))}

            <div className="nav-right">
              {loggedInUser && (
                <Link to="/admin" className="user-chip">
                  <span className="user-chip-avatar" aria-hidden="true">
                    {loggedInUser[0].toUpperCase()}
                  </span>
                  <span className="user-chip-name">{loggedInUser}</span>
                </Link>
              )}
              {loggedInUser && (
                <button
                  className="btn-logout"
                  onClick={logout}
                  aria-label="Logout"
                >
                  <LogOut size={15} />
                </button>
              )}
              <button
                className="dark-toggle"
                onClick={() => setDarkMode((value) => !value)}
                aria-label={darkMode ? "Switch to light mode" : "Switch to dark mode"}
              >
                {darkMode ? (
                  <Sun size={18} aria-hidden="true" />
                ) : (
                  <Moon size={18} aria-hidden="true" />
                )}
              </button>
              <Link
                className="g-btn g-btn-primary g-nav-cta"
                to="/contact"
                onClick={() => setMenuOpen(false)}
              >
                Start a project
              </Link>
            </div>
          </nav>

          <button
            className="hamburger"
            onClick={() => setMenuOpen((open) => !open)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </header>

      <main id="main-content" className="main-content">
        <ScrollToTop />
        <Suspense
          fallback={
            <div className="g-container g-page-section" aria-live="polite">
              <p className="g-muted">Loading…</p>
            </div>
          }
        >
          <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/services" element={<Services />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/projects/:slug" element={<ProjectDetail />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/privacy" element={<Privacy />} />
          <Route
            path="/admin"
            element={
              <Admin
                loggedInUser={loggedInUser}
                onLogin={setLoggedInUser}
                onLogout={logout}
              />
            }
          />
          <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </main>

      <footer className="g-footer">
        <div className="g-container g-footer-grid">
          <div className="g-footer-brand">
            <Link
              to="/"
              className="logo-section"
              aria-label="Gicia Technologies home"
            >
              <img
                className="brand-lockup brand-lockup-light"
                src={logoOnLight}
                alt=""
                width="223"
                height="72"
              />
              <img
                className="brand-lockup brand-lockup-dark"
                src={logoOnDark}
                alt=""
                width="223"
                height="72"
              />
            </Link>
            <p>
              Software, cloud and mobile development built in Nairobi for
              businesses that value clarity and quality.
            </p>
            <div className="g-footer-socials">
              {SOCIALS.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target={social.href.startsWith("http") ? "_blank" : undefined}
                  rel={
                    social.href.startsWith("http")
                      ? "noopener noreferrer"
                      : undefined
                  }
                  aria-label={social.label}
                  title={social.label}
                >
                  <SocialIcon label={social.label} />
                </a>
              ))}
            </div>
          </div>

          <nav className="g-footer-col" aria-label="Footer navigation">
            <h2>Company</h2>
            {NAV_LINKS.map((link) => (
              <Link key={link.to} to={link.to}>
                {link.label}
              </Link>
            ))}
            <Link to="/privacy">Privacy policy</Link>
          </nav>

          <nav className="g-footer-col" aria-label="Services">
            <h2>Services</h2>
            {SERVICES.map((service) => (
              <Link key={service.slug} to={`/services#${service.slug}`}>
                {service.title}
              </Link>
            ))}
          </nav>

          <div className="g-footer-col">
            <h2>Contact</h2>
            <a href={`mailto:${SITE_EMAIL}`}>
              <Mail size={15} aria-hidden="true" /> {SITE_EMAIL}
            </a>
            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp Gicia Technologies"
            >
              <MessageCircle size={15} aria-hidden="true" /> {SITE_PHONE}
            </a>
            <span>
              <MapPin size={15} aria-hidden="true" /> {SITE_LOCATION}
            </span>
          </div>
        </div>

        <div className="g-container g-footer-bottom">
          <p>
            © {new Date().getFullYear()} Gicia Technologies. All rights
            reserved.
          </p>
          <div>
            <Link to="/privacy">Privacy</Link>
            <Link className="g-footer-admin" to="/admin">
              Admin
            </Link>
          </div>
        </div>
      </footer>

      <a
        className="g-whatsapp-float"
        href={whatsappLink}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Gicia Technologies on WhatsApp"
      >
        <MessageCircle size={24} aria-hidden="true" />
      </a>
    </div>
  );
}
