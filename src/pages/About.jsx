import { useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Briefcase, CheckCircle2, Compass, Telescope, MessageCircle, Quote } from "lucide-react";
import HashLink from "../components/HashLink";
import { SectionHead, CountUp } from "../components/ui";
import { ABOUT_HERO, WHO_WE_ARE, MISSION, VISION, VALUES, WHAT_WE_DO, WHY_US, FOUNDER } from "../data/about";
import { SERVICES } from "../data/services";
import { INDUSTRIES, TECH } from "../data/home";
import { SITE, waLink } from "../data/site";
import { IMG, img } from "../data/images";

const WHAT_IMG = { tech: IMG.svc.web, growth: IMG.svc.smm, ai: IMG.svc.ai };

// TECH = [[tabName, [[tech, abbr, color], ...]], ...] — count every technology across all tabs
const TECH_COUNT = TECH.reduce((n, [, items]) => n + items.length, 0);

const NUMBERS = [
  [SERVICES.length, "Services under one roof"],
  [INDUSTRIES.length, "Industries we work with"],
  [TECH_COUNT, "Technologies & platforms"],
  [1, "Dedicated point of contact"],
];

function Founder() {
  if (!FOUNDER.name?.trim() || !FOUNDER.message?.trim()) return null;
  const initials = FOUNDER.name.trim().split(/\s+/).map((w) => w[0]).slice(0, 2).join("").toUpperCase();
  return (
    <section className="section section-soft" id="founder">
      <div className="container">
        <div className="ab-founder reveal">
          <div className="ab-founder-photo">
            {FOUNDER.photo
              ? <img src={FOUNDER.photo} alt={FOUNDER.name} loading="lazy" />
              : <span aria-hidden="true">{initials}</span>}
          </div>
          <div>
            <span className="eyebrow">Founder's message</span>
            <Quote className="ab-quote" aria-hidden="true" />
            {FOUNDER.message.split(/\n\s*\n/).map((p, i) => <p key={i}>{p}</p>)}
            <b className="ab-founder-name">{FOUNDER.name}</b>
            {FOUNDER.designation && <span className="ab-founder-role">{FOUNDER.designation}</span>}
          </div>
        </div>
      </div>
    </section>
  );
}

export default function About() {
  useEffect(() => {
    document.title = "About Us | NEXBRIK TECHNOLOGIES";
  }, []);

  return (
    <main>
      {/* HERO */}
      <section className="ab-hero" style={{ "--bg": `url(${img(IMG.heroTeam, 1920, 1000)})` }}>
        <div className="container reveal">
          <nav className="ab-crumb" aria-label="Breadcrumb"><Link to="/">Home</Link> <span>/</span> About Us</nav>
          <h1>{ABOUT_HERO.title}</h1>
          <p>{ABOUT_HERO.text}</p>
          <div className="hero-actions">
            <HashLink to="/#contact" className="btn btn-primary">Start a Project <ArrowRight /></HashLink>
            <HashLink to="/#services" className="btn btn-ghost-light">Our Services</HashLink>
          </div>
        </div>
      </section>

      {/* WHO WE ARE */}
      <section className="section" id="who">
        <div className="container split">
          <div className="reveal">
            <span className="eyebrow">Who we are</span>
            <h2>One accountable partner for software &amp; digital growth</h2>
            {WHO_WE_ARE.map((p) => <p key={p.slice(0, 20)} className="ab-lead">{p}</p>)}
          </div>
          <div className="ab-photo reveal">
            <img src={img(IMG.aboutMain, 900, 760)} alt="People discussing a project around a table" loading="lazy" />
          </div>
        </div>
      </section>

      {/* NUMBERS */}
      <section className="ab-numbers section-black">
        <div className="container">
          {NUMBERS.map(([n, label]) => (
            <div className="ab-num reveal" key={label}>
              <div className="big"><CountUp end={n} /></div>
              <span>{label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* MISSION & VISION */}
      <section className="section" id="mission">
        <div className="container">
          <SectionHead eyebrow="Purpose" title="Our mission & vision" />
          <div className="grid grid-2 ab-mv">
            <div className="ab-mv-card reveal">
              <div className="icon-box"><Compass /></div>
              <h3>Our Mission</h3>
              <p>{MISSION}</p>
            </div>
            <div className="ab-mv-card dark reveal">
              <div className="icon-box"><Telescope /></div>
              <h3>Our Vision</h3>
              <p>{VISION}</p>
            </div>
          </div>
        </div>
      </section>

      {/* VALUES */}
      <section className="section section-soft" id="values">
        <div className="container">
          <SectionHead eyebrow="Our values" title="What we stand for" text="The principles that guide every project, every client conversation and every line of code we ship." />
          <div className="grid ab-values">
            {VALUES.map(([Icon, t, d]) => (
              <div className="card reveal" key={t}><div className="icon-box"><Icon /></div><h3>{t}</h3><p>{d}</p></div>
            ))}
          </div>
        </div>
      </section>

      {/* WHAT WE DO */}
      <section className="section" id="what-we-do">
        <div className="container">
          <SectionHead eyebrow="What we do" title="Three practices, one team" text="Build it, grow it and automate it — with the same people who understand your goals." />
          <div className="grid grid-3">
            {WHAT_WE_DO.map((w) => (
              <HashLink to={w.to} className="ab-what reveal" key={w.key}>
                <img src={img(WHAT_IMG[w.key], 800, 1000)} alt="" loading="lazy" />
                <div className="ab-what-body">
                  <h3>{w.title}</h3>
                  <p>{w.text}</p>
                  <span className="ab-what-cta">{w.cta} <ArrowRight /></span>
                </div>
              </HashLink>
            ))}
          </div>
        </div>
      </section>

      {/* WHY US */}
      <section className="section section-dark section-black" id="why-us">
        <div className="container">
          <SectionHead eyebrow="Why clients choose us" title="Working with us is simple" />
          <div className="grid grid-3 ab-why">
            {WHY_US.map(([Icon, t, d]) => (
              <div className="ab-why-item reveal" key={t}><Icon /><div><h3>{t}</h3><p>{d}</p></div></div>
            ))}
          </div>
        </div>
      </section>

      <Founder />

      {/* JOIN US */}
      <section className="section" id="join">
        <div className="container">
          <div className="careers reveal">
            <div className="careers-photo"><img src={img(IMG.careers, 900, 700)} alt="Modern office workspace" loading="lazy" /></div>
            <div className="careers-body">
              <span className="eyebrow">Join us</span>
              <h2>Grow your career with us</h2>
              <p>We're looking for developers, designers and marketers who enjoy building real things for real businesses.</p>
              <ul className="check-list">
                <li><CheckCircle2 /><div><b>Real projects</b> — websites, apps, ads and AI for live clients</div></li>
                <li><CheckCircle2 /><div><b>Room to grow</b> — new tools, new challenges and honest feedback</div></li>
                <li><CheckCircle2 /><div><b>Flexible roles</b> — full-time and part-time</div></li>
              </ul>
              <div className="hero-actions" style={{ margin: "24px 0 0" }}>
                <a href={`mailto:${SITE.emails.hr}?subject=Job%20Application%20-%20NEXBRIK%20TECHNOLOGIES`} className="btn btn-primary"><Briefcase /> Send your CV</a>
                <HashLink to="/#contact" className="btn btn-outline">Contact us</HashLink>
              </div>
              <p className="careers-mail">Email your resume to <a href={`mailto:${SITE.emails.hr}`}>{SITE.emails.hr}</a></p>
            </div>
          </div>
        </div>
      </section>

      {/* CLOSING CTA */}
      <section className="section section-soft" id="cta">
        <div className="container">
          <div className="cta-band reveal">
            <div>
              <h2>Let's build something that grows your business</h2>
              <p>Tell us what you have in mind — we'll reply with a clear plan and a fixed quotation.</p>
            </div>
            <div className="actions">
              <HashLink to="/#contact" className="btn btn-white">Contact Us <ArrowRight /></HashLink>
              <a href={waLink("Hi NEXBRIK TECHNOLOGIES, I'd like to discuss a project.")} target="_blank" rel="noopener" className="btn btn-dark"><MessageCircle /> WhatsApp Us</a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
