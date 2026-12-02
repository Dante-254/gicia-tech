import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { usePageMeta } from "../lib/seo";

export default function NotFound() {
  usePageMeta({
    title: "Page Not Found | Gicia Technologies",
    description:
      "The page you were looking for is not available. Browse Gicia Technologies services, projects or contact the team.",
    path: "/404",
  });

  return (
    <section className="g-page-hero">
      <div className="g-container">
        <p className="g-kicker">404</p>
        <h1>That page is not here.</h1>
        <p className="g-page-lead">
          The link may be outdated, or the page may have moved. Try the
          homepage, our projects or get in touch.
        </p>
        <div className="g-hero-actions">
          <Link className="g-btn g-btn-primary" to="/">
            <ArrowLeft size={16} /> Back home
          </Link>
          <Link className="g-btn g-btn-secondary" to="/contact">
            Contact us
          </Link>
        </div>
      </div>
    </section>
  );
}
