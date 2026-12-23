import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import HashLink from "../components/HashLink";
import { SectionHead } from "../components/ui";
import { useSeo } from "../components/useSeo";
import { serviceByKey, servicePath } from "../data/services";
import { WORK } from "../data/work";
import WorkVisual from "../sections/WorkVisual";

const hasDemo = WORK.some((w) => w.demo);

export default function Work() {
  useSeo({
    title: "Our Work | NEXBRIK TECHNOLOGIES",
    description: "See demo projects by NEXBRIK TECHNOLOGIES: a clinic website, a café menu with WhatsApp orders and billing software, plus a sample quotation and monthly report.",
    path: "/work",
  });
  return (
    <main className="sp">
      <section className="legal-hero section-black">
        <div className="container">
          <nav className="ab-crumb" aria-label="Breadcrumb"><Link to="/">Home</Link> <span>/</span> Our Work</nav>
          <h1>See how we think before you hire us</h1>
          <p>Each project starts with a common business problem and shows the screens we would design for it.</p>
          {hasDemo && <p className="work-honest">Projects marked "Demo project" are our own sample designs, not client work.</p>}
        </div>
      </section>

      {WORK.map((w, i) => (
        <section className={`section${i % 2 ? " section-soft" : ""}`} id={w.key} key={w.key}>
          <div className={`container work-row${i % 2 ? " flip" : ""}`}>
            <div className="work-visual reveal"><WorkVisual w={w} /></div>
            <div className="reveal">
              <span className="work-tag">{w.demo && "Demo project · "}{w.type}</span>
              <h2>{w.title}</h2>
              <h3>The problem</h3><p>{w.problem}</p>
              <h3>Our approach</h3><p>{w.idea}</p>
              <ul className="work-feats">{w.features.map((f) => <li key={f}><CheckCircle2 /> {f}</li>)}</ul>
              <div className="work-links">
                {w.services.map((k) => <Link key={k} to={servicePath(k)}>{serviceByKey[k].menu || serviceByKey[k].title}</Link>)}
              </div>
              <HashLink to="/contact" enquiry={serviceByKey[w.services[0]].title} className="btn btn-primary">I need something like this <ArrowRight /></HashLink>
            </div>
          </div>
        </section>
      ))}

      <section className="section section-soft" id="samples">
        <div className="container">
          <SectionHead eyebrow="Samples" title="What you will receive from us" text="A quotation before we start and a report every month. These are examples, and all details in them are made up." />
          <div className="samples"><SampleQuotation /><SampleReport /></div>
        </div>
      </section>
    </main>
  );
}

function SampleQuotation() {
  const rows = [["Design of 5 pages", "Week 1"], ["Development and testing", "Week 2"], ["Content upload and Google setup", "Week 3"], ["Launch and training", "Week 3"]];
  return (
    <figure className="doc reveal">
      <figcaption><b>Quotation</b><span>Sample</span></figcaption>
      <div className="doc-meta"><span>For<b>Your business name</b></span><span>Project<b>Business website</b></span></div>
      <table>
        <thead><tr><th scope="col">Work</th><th scope="col">When</th></tr></thead>
        <tbody>{rows.map(([a, b]) => <tr key={a}><td>{a}</td><td>{b}</td></tr>)}</tbody>
      </table>
      <dl>
        <div><dt>Price</dt><dd>One fixed amount, with GST shown separately</dd></div>
        <div><dt>Not included</dt><dd>Domain, hosting and paid plugins, listed with their cost</dd></div>
        <div><dt>Payment</dt><dd>In stages, linked to finished work</dd></div>
        <div><dt>Ownership</dt><dd>Code and design are yours after full payment</dd></div>
      </dl>
    </figure>
  );
}

function SampleReport() {
  const bars = [["Week 1", 9], ["Week 2", 14], ["Week 3", 12], ["Week 4", 19]];
  return (
    <figure className="doc reveal">
      <figcaption><b>Monthly report</b><span>Sample numbers</span></figcaption>
      <div className="doc-meta"><span>For<b>Your business name</b></span><span>Period<b>One month</b></span></div>
      <div className="doc-chart" role="img" aria-label="Sample chart. Enquiries per week: 9, 14, 12 and 19.">
        <p>Enquiries per week</p>
        <div>{bars.map(([t, n]) => <span key={t}><b>{n}</b><i style={{ height: `${n * 5}px` }} />{t}</span>)}</div>
      </div>
      <dl>
        <div><dt>Work done</dt><dd>Posts, ads and website changes, with links</dd></div>
        <div><dt>What worked</dt><dd>The posts and ads that brought the most enquiries</dd></div>
        <div><dt>Money spent</dt><dd>Ad budget used, shown separately from our fee</dd></div>
        <div><dt>Next month</dt><dd>What we will continue, change or stop</dd></div>
      </dl>
    </figure>
  );
}
