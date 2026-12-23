import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight, FileCheck, CalendarCheck, KeyRound, Clock,
  UserCheck, Lock, ReceiptIndianRupee, Phone, Mail, LifeBuoy, Briefcase, MessageCircle,
} from "lucide-react";
import HashLink from "../../components/HashLink";
import LeadForm from "../../components/LeadForm";
import { SectionHead } from "../../components/ui";
import { TECH, PROCESS } from "../../data/home";
import { BUSINESS_INTERESTS, BUSINESS_INTEREST_GROUPS } from "../../data/services";
import { SITE, waLink } from "../../data/site";
import { WORK } from "../../data/work";
import WorkCard from "../WorkCard";

/** Promises we already make in the FAQ and About page. No results or client numbers here unless they are real. */
export function Commitments() {
  const items = [
    [FileCheck, "Written quotation first", "Scope, timeline and price are fixed on paper before work starts."],
    [KeyRound, "Everything is in your name", "After full payment, the code is yours. So are your domain and ad accounts."],
    [Clock, "Reply within 24 hours", "We usually answer every enquiry the same or next working day."],
    [LifeBuoy, "Support after launch", "Fixes, updates and hosting help stay available once you are live."],
  ];
  return (
    <section className="section" id="why">
      <div className="container">
        <SectionHead eyebrow="Why work with us" title="What you can count on from day one" />
        <div className="outcomes">
          {items.map(([Icon, b, t]) => (
            <div className="outcome reveal" key={b}><div className="icon-box"><Icon /></div><b>{b}</b><span>{t}</span></div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function WorkPreview() {
  return (
    <section className="section section-soft" id="work">
      <div className="container">
        <SectionHead eyebrow="Our work" title="See the kind of work we do" text="Sample projects that show how we solve everyday business problems." />
        <div className="work-grid swipe">{WORK.slice(0, 3).map((w) => <WorkCard key={w.key} w={w} />)}</div>
      </div>
    </section>
  );
}

export function AuditBand() {
  return (
    <section className="section audit" id="audit">
      <div className="container">
        <div className="cta-band reveal">
          <div><h2>How does your business look online?</h2><p>Send us your business name. We check your Google profile, website and social pages, and tell you what to fix first. It is free.</p></div>
          <div className="actions">
            <HashLink to="/contact" enquiry="Local Business Growth Package" className="btn btn-white">Get a Free Audit <ArrowRight /></HashLink>
          </div>
        </div>
      </div>
    </section>
  );
}

export function About() {
  return (
    <section className="section" id="about">
      <div className="container about-brief reveal">
        <div>
          <span className="eyebrow">Who we are</span>
          <h2>One team for your software and your marketing</h2>
        </div>
        <div>
          <p>NEXBRIK TECHNOLOGIES designs, builds and promotes digital products. The people who build your website or software also understand your marketing, so you do not have to manage separate vendors.</p>
          <p>You get one point of contact from planning to launch, and the same contact when you need changes later.</p>
          <Link to="/about" className="btn btn-outline">Know more about us <ArrowRight /></Link>
        </div>
      </div>
    </section>
  );
}

export function Technologies() {
  const [tab, setTab] = useState(0);
  const listRef = useRef(null);

  // Keep the selected tab visible inside the (phone) scrollable tab row — scrolls the row only, never the page.
  useEffect(() => {
    const list = listRef.current;
    const btn = list?.children[tab];
    if (!list || !btn || list.scrollWidth <= list.clientWidth) return;
    list.scrollTo({ left: btn.offsetLeft - (list.clientWidth - btn.offsetWidth) / 2, behavior: "smooth" });
  }, [tab]);

  const select = (i) => {
    setTab(i);
    listRef.current?.children[i]?.focus({ preventScroll: true });
  };
  const onKeyDown = (e) => {
    const last = TECH.length - 1;
    const next = { ArrowRight: tab === last ? 0 : tab + 1, ArrowLeft: tab === 0 ? last : tab - 1, Home: 0, End: last }[e.key];
    if (next === undefined) return;
    e.preventDefault();
    select(next);
  };

  return (
    <section className="section section-soft" id="tech">
      <div className="container">
        <SectionHead eyebrow="Technologies" title="The right tool for each project"
          text="We choose technology by what your project needs and what will be easy to maintain later." />
        <div className="tech-tabs reveal" role="tablist" aria-label="Technology categories" ref={listRef} onKeyDown={onKeyDown}>
          {TECH.map(([name], i) => (
            <button key={name} type="button" role="tab" id={`tech-tab-${i}`} aria-controls="tech-panel"
              aria-selected={tab === i} tabIndex={tab === i ? 0 : -1}
              className={`tab-btn${tab === i ? " active" : ""}`} onClick={() => setTab(i)}>{name}</button>
          ))}
        </div>
        <div className="reveal">
          <div className="tech-panel active" key={tab} id="tech-panel" role="tabpanel" aria-labelledby={`tech-tab-${tab}`}>
            {TECH[tab][1].map(([t, Logo, c]) => (
              <div className="tech" key={t}>
                <div className="lg" style={{ background: c }} aria-hidden="true">
                  {typeof Logo === "string" ? <svg viewBox="0 0 24 24" fill="currentColor"><use href={`/tech-logos.svg#${Logo}`} /></svg> : <Logo />}
                </div>
                <span>{t}</span>
              </div>
            ))}
          </div>
          <p className="tech-note">Names and logos belong to their owners.</p>
        </div>
      </div>
    </section>
  );
}

export function Engagement() {
  const items = [
    [FileCheck, "One-time project", "Websites, apps and software with a clear scope, timeline and one fixed quotation. Best for well-defined projects."],
    [CalendarCheck, "Monthly marketing", "Ongoing marketing, content, ads and SEO every month, with regular reports and review calls."],
    [UserCheck, "Hire a developer", "A developer, designer or marketer who works as part of your team, hourly or monthly, and is managed by us."],
  ];
  return (
    <section className="section section-soft" id="engage">
      <div className="container">
        <SectionHead eyebrow="Engagement models" title="Work with us the way that suits you" />
        <div className="engage">
          {items.map(([Icon, t, d]) => (
            <div className="card reveal" key={t}><div className="icon-box"><Icon /></div><h3>{t}</h3><p>{d}</p></div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Process() {
  return (
    <section className="section" id="process">
      <div className="container">
        <SectionHead eyebrow="How we work" title="A clear process from day one"
          text="You always know what is being done, what comes next and what we need from you." />
        <div className="process">
          {PROCESS.map(([t, d]) => <div className="card reveal" key={t}><h3>{t}</h3><p>{d}</p></div>)}
        </div>
      </div>
    </section>
  );
}

export function Contact() {
  return (
    <section className="section touch" id="contact">
      <div className="container touch-grid">
        <div className="reveal">
          <span className="eyebrow">Get in touch</span>
          <h2>Tell us what you want to build or improve</h2>
          <p className="lead">Share a few details. We usually reply within 24 hours with suggestions and a clear quotation.</p>
          <div className="assure">
            <div><span className="ic"><CalendarCheck /></span> Book a free consultation</div>
            <div><span className="ic"><Lock /></span> Confidential, with an NDA on request</div>
            <div><span className="ic"><ReceiptIndianRupee /></span> Fixed quotation with no hidden costs</div>
          </div>
          <div className="reach">
            <small>Or reach out to us at</small>
            <a href={SITE.phoneHref}><Phone /> {SITE.phone}</a>
            <a href={waLink("Hi NEXBRIK TECHNOLOGIES, I'd like a free consultation.")} target="_blank" rel="noopener"><MessageCircle /> Chat on WhatsApp</a>
            <div className="mail-grid">
              <a href={`mailto:${SITE.emails.hello}`}><Mail /><span><em>Sales &amp; enquiries</em>{SITE.emails.hello}</span></a>
              <a href={`mailto:${SITE.emails.support}`}><LifeBuoy /><span><em>Client support</em>{SITE.emails.support}</span></a>
              <a href={`mailto:${SITE.emails.hr}`}><Briefcase /><span><em>Careers</em>{SITE.emails.hr}</span></a>
            </div>
            <p className="touch-privacy">We use your details only to reply to you. <Link to="/privacy">Privacy Policy</Link></p>
          </div>
        </div>
        <LeadForm variant="business" formName="Business Enquiry" interests={BUSINESS_INTERESTS} interestGroups={BUSINESS_INTEREST_GROUPS} />
      </div>
    </section>
  );
}
