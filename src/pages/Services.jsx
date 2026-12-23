import { Link } from "react-router-dom";
import { ArrowRight, MessageCircle } from "lucide-react";
import HashLink from "../components/HashLink";
import { SectionHead } from "../components/ui";
import { useSeo } from "../components/useSeo";
import { FEATURED_SERVICES, SERVICES, SERVICE_GROUPS, servicePath, servicesIn } from "../data/services";
import { DETAILS } from "../data/serviceDetails";
import { waLink } from "../data/site";
import { IMG, img } from "../data/images";
import ServiceCard from "../sections/service/ServiceCard";

const GROUP_TEXT = {
  dev: "Websites, apps and software, designed and built around your business.",
  enterprise: "CRM, cloud, data and AI systems for growing teams.",
  support: "Keep your websites, servers and office technology running smoothly.",
  marketing: "Get found, get enquiries and sell more, online and near you.",
};

export default function Services() {
  useSeo({
    title: "All Services | NEXBRIK TECHNOLOGIES",
    description: `Explore all ${SERVICES.length} services: websites, apps, software, e-commerce, SEO, ads, social media, AI automation, cloud and IT support for businesses in India.`,
    path: "/services",
  });

  return (
    <main className="sp">
      <section className="ab-hero sp-hero compact" style={{ "--bg": `url(${img(IMG.statement, 1800, 900)})` }}>
        <div className="container reveal">
          <nav className="ab-crumb" aria-label="Breadcrumb"><Link to="/">Home</Link> <span>/</span> Services</nav>
          <h1>Everything your business needs, from one team</h1>
          <p>{SERVICES.length} services in {SERVICE_GROUPS.length} categories. Open any service to see what you get, how it works and answers to common questions.</p>
          <nav className="sp-jump" aria-label="Service categories">
            {SERVICE_GROUPS.map((g) => <HashLink key={g.key} to={`/services#${g.key}`}>{g.title}</HashLink>)}
          </nav>
        </div>
      </section>

      <section className="section" id="popular">
        <div className="container">
          <SectionHead eyebrow="Popular" title="Where most local businesses start" />
          <div className="sp-featured">
            {FEATURED_SERVICES.map((s, i) => <ServiceCard key={s.key} service={s} text={DETAILS[s.key].card} big={i < 2} />)}
          </div>
        </div>
      </section>

      {SERVICE_GROUPS.map((g, i) => (
        <section className={`section${i % 2 ? "" : " section-soft"}`} id={g.key} key={g.key}>
          <div className="container">
            <SectionHead eyebrow={`${servicesIn(g.key).length} services`} title={g.title} text={GROUP_TEXT[g.key]} />
            <div className="sp-list">
              {servicesIn(g.key).map((s) => (
                <Link to={servicePath(s.key)} className="sp-item reveal" key={s.key}>
                  <s.icon />
                  <div><h3>{s.menu || s.title}{s.featured && <span className="sp-pop">Popular</span>}</h3><p>{DETAILS[s.key].card}</p></div>
                  <ArrowRight className="go" />
                </Link>
              ))}
            </div>
          </div>
        </section>
      ))}

      <section className="section" id="cta">
        <div className="container">
          <div className="cta-band reveal">
            <div><h2>Not sure which service you need?</h2><p>Tell us about your business and your goal. We'll suggest where to start, even if it is something small.</p></div>
            <div className="actions">
              <HashLink to="/contact" className="btn btn-white">Free Consultation <ArrowRight /></HashLink>
              <a href={waLink("Hi NEXBRIK TECHNOLOGIES, please help me choose the right service for my business.")} target="_blank" rel="noopener" className="btn btn-dark"><MessageCircle /> WhatsApp Us</a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
