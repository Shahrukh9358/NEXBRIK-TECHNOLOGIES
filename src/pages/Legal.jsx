import { Link } from "react-router-dom";
import { useSeo } from "../components/useSeo";
import { LEGAL_UPDATED } from "../data/legal";

/** Privacy Policy and Terms. The text is in src/data/legal.js. */
export default function Legal({ page, path }) {
  useSeo({ title: `${page.title} | NEXBRIK TECHNOLOGIES`, description: page.text, path });
  return (
    <main>
      <section className="legal-hero section-black">
        <div className="container legal">
          <nav className="ab-crumb" aria-label="Breadcrumb"><Link to="/">Home</Link> <span>/</span> {page.title}</nav>
          <h1>{page.title}</h1>
          <p>{page.text}</p>
          <small>Last updated: {LEGAL_UPDATED}</small>
        </div>
      </section>
      <section className="section">
        <div className="container legal">
          {page.sections.map(([title, paras]) => (
            <section key={title}><h2>{title}</h2>{paras.map((p) => <p key={p}>{p}</p>)}</section>
          ))}
        </div>
      </section>
    </main>
  );
}
