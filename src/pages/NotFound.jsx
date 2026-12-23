import { Link } from "react-router-dom";
import { useSeo } from "../components/useSeo";

export default function NotFound() {
  useSeo({ title: "Page not found | NEXBRIK TECHNOLOGIES", description: "This page does not exist or has moved.", path: "/", noindex: true });
  return (
    <main>
      <section className="legal-hero section-black not-found">
        <div className="container">
          <span className="eyebrow">Error 404</span>
          <h1>We can't find that page</h1>
          <p>The link may be old or typed incorrectly. These pages may help.</p>
          <div className="hero-actions">
            <Link to="/" className="btn btn-primary">Go to homepage</Link>
            <Link to="/services" className="btn btn-ghost-light">See all services</Link>
          </div>
        </div>
      </section>
    </main>
  );
}
