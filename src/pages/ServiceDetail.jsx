import { useEffect } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import { AlertCircle, ArrowRight, CheckCircle2, MessageCircle, Phone } from "lucide-react";
import HashLink from "../components/HashLink";
import LeadForm from "../components/LeadForm";
import { selectEnquiry } from "../components/nav";
import { Faq, SectionHead } from "../components/ui";
import { useSeo } from "../components/useSeo";
import { SERVICE_MOCKS } from "../components/Mockups";
import ServiceScreen from "../components/ServiceScreens";
import { SERVICE_VISUALS } from "../data/serviceVisuals";
import { BUSINESS_INTERESTS, BUSINESS_INTEREST_GROUPS, serviceByKey, serviceBySlug, servicePath } from "../data/services";
import { DETAILS } from "../data/serviceDetails";
import { SITE, SITE_URL, waLink } from "../data/site";
import ExtraBlock from "../sections/service/ExtraBlock";
import ServiceCard from "../sections/service/ServiceCard";

export default function ServiceDetail() {
  const { slug } = useParams();
  const service = Object.hasOwn(serviceBySlug, slug) ? serviceBySlug[slug] : null;
  if (!service) return <Navigate to="/services" replace />;
  // key → a fresh page for every service (form, FAQ and reveal animations start clean)
  return <ServicePage key={slug} service={service} />;
}

function ServicePage({ service }) {
  const d = DETAILS[service.key];
  const featured = !!service.featured;
  const Visual = SERVICE_MOCKS[service.key];
  const name = service.menu || service.title;
  const path = servicePath(service.key);
  const wa = waLink(`Hi NEXBRIK TECHNOLOGIES, I want to know more about ${name}.`);

  useSeo({
    title: `${d.seo} | NEXBRIK TECHNOLOGIES`,
    description: d.lead,
    path,
    jsonLd: [
      { "@context": "https://schema.org", "@type": "Service", name: service.title, description: d.lead, url: SITE_URL + path,
        areaServed: "IN", provider: { "@type": "Organization", name: SITE.name, url: SITE_URL, telephone: SITE.phone } },
      { "@context": "https://schema.org", "@type": "FAQPage",
        mainEntity: d.faqs.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) },
    ],
  });

  // The form is mounted before this effect runs, so it receives the pre-selected service
  useEffect(() => { selectEnquiry(service.title); }, [service.title]);

  // Phones: the Call / WhatsApp bar replaces the floating WhatsApp button
  useEffect(() => {
    document.body.classList.add("has-sp-bar");
    return () => document.body.classList.remove("has-sp-bar");
  }, []);

  return (
    <main className="sp">
      <section className={`ab-hero sp-hero has-visual${featured ? "" : " compact"}`}>
        <div className="container reveal">
          <div>
          <nav className="ab-crumb" aria-label="Breadcrumb"><Link to="/">Home</Link> <span>/</span> <Link to="/services">Services</Link> <span>/</span> {name}</nav>
          <h1>{d.h1}</h1>
          <p>{d.lead}</p>
          <div className="hero-actions">
            <HashLink to={`${path}#quote`} className="btn btn-primary">Get a Free Quote <ArrowRight /></HashLink>
            <a href={wa} target="_blank" rel="noopener" className="btn btn-ghost-light"><MessageCircle /> WhatsApp Us</a>
          </div>
          </div>
          <div className="sp-hero-visual">{Visual ? <Visual /> : <ServiceScreen serviceKey={service.key} />}<small>Sample design</small></div>
        </div>
      </section>

      {featured ? <FeaturedBody d={d} service={service} /> : <StandardBody d={d} service={service} name={name} />}

      <section className={`section${featured ? "" : " section-soft"}`} id="faq">
        <div className="container">
          <SectionHead eyebrow="FAQ" title={`Questions about ${d.short || name}`} />
          <Faq items={d.faqs} />
        </div>
      </section>

      <section className="section touch" id="quote">
        <div className="container touch-grid">
          <div className="reveal">
            <span className="eyebrow">Free consultation</span>
            <h2>Tell us what you need</h2>
            <p className="lead">Share a few details about your business. We'll reply with clear advice and a custom quotation, usually within 24 hours.</p>
            <ul className="check-list">
              <li><CheckCircle2 /><div><b>No obligation</b>: ask your questions first, decide later</div></li>
              <li><CheckCircle2 /><div><b>Written scope and cost</b> before any work begins</div></li>
              <li><CheckCircle2 /><div><b>Confidential</b>: we sign an NDA on request</div></li>
            </ul>
            <div className="reach">
              <a href={SITE.phoneHref}><Phone /> {SITE.phone}</a>
              <a href={wa} target="_blank" rel="noopener"><MessageCircle /> Chat on WhatsApp</a>
            </div>
          </div>
          <LeadForm variant="business" formName="Business Enquiry" interests={BUSINESS_INTERESTS} interestGroups={BUSINESS_INTEREST_GROUPS} />
        </div>
      </section>

      <section className="section section-soft" id="related">
        <div className="container">
          <SectionHead eyebrow="Works well with" title="Related services" />
          <div className="sp-related">
            {d.related.map((k) => <ServiceCard key={k} service={serviceByKey[k]} text={DETAILS[k].card} />)}
          </div>
          <p className="sp-note"><Link to="/services">View all services</Link></p>
        </div>
      </section>

      <div className="sp-bar">
        <a href={SITE.phoneHref}><Phone /> Call</a>
        <a href={wa} target="_blank" rel="noopener" className="wa"><MessageCircle /> WhatsApp</a>
      </div>
    </main>
  );
}

function FeaturedBody({ d, service }) {
  return (
    <>
      <section className="section" id="problems">
        <div className="container">
          <SectionHead eyebrow="Problems we solve" title="Does this sound familiar?" />
          <div className="sp-problems">
            {d.problems.map(([t, x]) => <div className="sp-problem reveal" key={t}><AlertCircle /><div><h3>{t}</h3><p>{x}</p></div></div>)}
          </div>
        </div>
      </section>

      <section className="section section-soft" id="what-you-get">
        <div className="container">
          <SectionHead eyebrow="What you get" title={d.getTitle} />
          <div className="sp-tiles">
            {d.get.map(([t, x]) => <div className="card sp-get reveal" key={t}><CheckCircle2 /><h3>{t}</h3><p>{x}</p></div>)}
          </div>
        </div>
      </section>

      <ExtraBlock extra={d.extra} service={service} />

      <section className="section section-dark section-black" id="for-your-business">
        <div className="container">
          <SectionHead eyebrow="Made for your business" title={d.usesTitle} />
          <div className="sp-uses">
            {d.uses.map(([b, x]) => <div className="sp-use reveal" key={b}><h3>{b}</h3><p>{x}</p></div>)}
          </div>
        </div>
      </section>

      <Steps d={d} />
      <Tools d={d} soft />
    </>
  );
}

function StandardBody({ d, service, name }) {
  return (
    <>
      <section className="section" id="overview">
        <div className="container split sp-overview">
          <div className="reveal">
            <span className="eyebrow">Overview</span>
            <h2>{d.overviewTitle}</h2>
            {d.overview.map((p) => <p key={p.slice(0, 24)} className="ab-lead">{p}</p>)}
          </div>
          <div className="sp-features reveal">
            <h3>What's included</h3>
            <ul className="check-list">{service.feats.map((f) => <li key={f}><CheckCircle2 /><div>{f}</div></li>)}</ul>
          </div>
        </div>
      </section>

      <section className="section section-soft" id="who">
        <div className="container">
          <SectionHead eyebrow="Who it is for" title={`When ${name} makes sense`} />
          <div className="sp-who">
            {d.who.map(([t, x], i) => {
              const Icon = SERVICE_VISUALS[service.key].who[i];
              return <div className="card reveal" key={t}><div className="icon-box"><Icon /></div><h3>{t}</h3><p>{x}</p></div>;
            })}
          </div>
        </div>
      </section>

      <Steps d={d} />
      <Tools d={d} />
    </>
  );
}

function Steps({ d }) {
  return (
    <section className="section" id="how-it-works">
      <div className="container">
        <SectionHead eyebrow="How it works" title={d.stepsTitle || "Simple steps, clear progress"} />
        <ol className={`sp-steps n${d.steps.length}`}>
          {d.steps.map(([t, x], i) => <li className="reveal" key={t}><b>{i + 1}</b><h3>{t}</h3><p>{x}</p></li>)}
        </ol>
      </div>
    </section>
  );
}

function Tools({ d, soft }) {
  return (
    <section className={`sp-tools${soft ? " section-soft" : ""}`}>
      <div className="container reveal">
        <h2>Tools &amp; platforms we use</h2>
        <ul>{d.tools.map((t) => <li key={t}>{t}</li>)}</ul>
      </div>
    </section>
  );
}
