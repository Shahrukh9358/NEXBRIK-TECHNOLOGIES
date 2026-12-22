import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight, CheckCircle2, Check, Sparkles, Workflow, BarChart3, FileCheck, CalendarCheck,
  UserCheck, Lock, ReceiptIndianRupee, Phone, Mail, LifeBuoy, Briefcase, MessageCircle, MapPin,
} from "lucide-react";
import HashLink from "../../components/HashLink";
import LeadForm from "../../components/LeadForm";
import { SectionHead, CountUp } from "../../components/ui";
import { INDUSTRIES, TECH, PLANS, COMPARE, PROCESS } from "../../data/home";
import { BUSINESS_INTERESTS, BUSINESS_INTEREST_GROUPS, SERVICES } from "../../data/services";
import { SITE, waLink } from "../../data/site";
import { IMG, img } from "../../data/images";

export function Outcomes() {
  const items = [
    [<CountUp end={18} />, "Digital services", "Tech, marketing & creative under one roof"],
    [<CountUp end={12} />, "Industries covered", "From local shops to manufacturers"],
    [<><CountUp end={24} />h</>, "Response time", "Quick replies on call, email & WhatsApp"],
    [<><CountUp end={100} />%</>, "Transparent reporting", "Monthly reports you can actually understand"],
  ];
  return (
    <section className="section" id="outcomes">
      <div className="container">
        <SectionHead eyebrow="Driving success" title="Real business outcomes, powered by technology & AI" />
        <div className="outcomes">
          {items.map(([num, b, s]) => (
            <div className="outcome reveal" key={b}><div className="big">{num}</div><b>{b}</b><span>{s}</span></div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Statement() {
  return (
    <section className="statement has-bg" style={{ "--bg": `url(${img(IMG.statement, 1800)})` }}>
      <div className="container reveal">
        <small>From idea to impact</small>
        <h2>We build more than websites.<br />We build <span className="text-orange">businesses.</span></h2>
        <HashLink to="/#contact" className="btn btn-primary">Discuss Your Requirement <ArrowRight /></HashLink>
      </div>
    </section>
  );
}

export function AiSolutions() {
  const cards = [
    [Sparkles, "AI Consulting & Custom Development", "AI-powered tools, assistants and integrations designed around your business process — built to scale.", "AI/ML & Automation"],
    [Workflow, "Smart Workflow & Automation", "Automate follow-ups, lead routing, reports and repetitive tasks across WhatsApp, email, CRM and sheets.", "AI/ML & Automation"],
    [BarChart3, "Analytics & Decision Dashboards", "Live KPI dashboards that bring sales, marketing and operations data together for smarter decisions.", "Software & SaaS Development"],
  ];
  return (
    <section className="section" id="ai">
      <div className="container">
        <SectionHead eyebrow="Custom AI solutions" title="Future-ready AI for everyday business"
          text="Practical AI that saves time, answers customers faster and turns your data into decisions." />
        <div className="grid grid-3">
          {cards.map(([Icon, t, d, enq], i) => (
            <div className="ai-card reveal" key={t}>
              <div className="ai-top has-photo"><img src={img(IMG.ai[i], 800, 400)} alt="" loading="lazy" /><span className="ai-ic"><Icon /></span></div>
              <div className="ai-body"><h3>{t}</h3><p>{d}</p>
                <HashLink to="/#contact" enquiry={enq} className="link-more">Learn more <ArrowRight /></HashLink></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function LocalBusiness() {
  const list = [
    ["Google Business Profile", "setup, Maps ranking, photos, posts & reviews"],
    ["Social accounts", "creation, branding and full monthly management"],
    ["Website", "professional site with WhatsApp & call buttons"],
    ["Ads", "Google & Meta ads for walk-ins, calls and enquiries"],
    ["WhatsApp Business", "catalog, quick replies & enquiry workflow"],
    ["E-commerce", "your own store plus Amazon, Flipkart, Meesho & Etsy accounts"],
  ];
  const steps = [
    ["Get Found", "Google Business Profile, Maps & local SEO"],
    ["Look Professional", "Branding, website & consistent social content"],
    ["Get Enquiries", "Targeted ads, WhatsApp & lead capture"],
    ["Convert & Retain", "Follow-ups, offers, reviews & repeat customers"],
    ["Scale", "E-commerce, automation & growth roadmap"],
  ];
  return (
    <section className="section section-dark section-black" id="local">
      <div className="container split">
        <div className="reveal">
          <span className="eyebrow">For local businesses</span>
          <h2>Take your shop, clinic or brand to the <span className="text-orange">next level</span></h2>
          <p>We handle your complete online presence so you can focus on running your business. One team, one point of contact, clear monthly reports.</p>
          <ul className="check-list">
            {list.map(([b, t]) => <li key={b}><CheckCircle2 /><div><b>{b}</b> — {t}</div></li>)}
          </ul>
          <div className="hero-actions" style={{ marginTop: 28, marginBottom: 0 }}>
            <HashLink to="/#contact" enquiry="Local Business Growth Package" className="btn btn-primary">Get a Free Business Audit</HashLink>
            <HashLink to="/#plans" className="btn btn-ghost-light">See Plans</HashLink>
          </div>
        </div>
        <div className="journey reveal">
          <div className="local-photo">
            <img src={img(IMG.localOwner, 1000, 560)} alt="Local business owner managing her shop" loading="lazy" />
            <div className="local-tag"><MapPin /> <span><b>Rank on Google Maps</b>Be found by nearby customers</span></div>
          </div>
          {steps.map(([b, s], i) => (
            <div className="journey-step" key={b}><div className="num">{i + 1}</div><div><b>{b}</b><span>{s}</span></div></div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function About() {
  return (
    <section className="section" id="about">
      <div className="container about-grid">
        <div className="reveal">
          <span className="eyebrow">Who we are</span>
          <h2>Your trusted technology &amp; growth partner</h2>
          <p>NEXBRIK TECHNOLOGIES helps businesses design, develop and grow high-quality digital products. We combine engineering, marketing and creative under one roof — so you get one accountable partner instead of five different vendors.</p>
          <p>We stay with you at every stage — from planning and design to development, launch and ongoing support — so your product keeps working and growing long after it goes live.</p>
          <div className="pillars">
            <div className="pillar"><b>Ideas</b><span>Strategy &amp; creative thinking</span></div>
            <div className="pillar"><b>Technology</b><span>Modern, scalable engineering</span></div>
            <div className="pillar"><b>Impact</b><span>Measurable business growth</span></div>
          </div>
          <Link to="/about" className="btn btn-outline" style={{ marginTop: 28 }}>Know more about us <ArrowRight /></Link>
        </div>
        <div className="about-visual reveal">
          <div className="about-photos">
            <img className="ap-main" src={img(IMG.aboutMain, 900, 1000)} alt="NEXBRIK TECHNOLOGIES team in a planning meeting" loading="lazy" />
            <img className="ap-side" src={img(IMG.aboutSide, 600, 600)} alt="Developers writing code" loading="lazy" />
            <div className="ap-badge"><b>360°</b><span>Technology · Marketing · Support</span></div>
          </div>
        <div className="counters">
          <div className="counter"><div className="num"><CountUp end={SERVICES.length} /></div><b>Services offered</b></div>
          <div className="counter"><div className="num"><CountUp end={INDUSTRIES.length} /></div><b>Industries we work with</b></div>
          <div className="counter"><div className="num">1</div><b>Dedicated point of contact</b></div>
        </div>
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
        <SectionHead eyebrow="Technologies" title="Our technology stack & platforms"
          text="Modern, proven tools — chosen for speed, security and long-term maintainability." />
        <div className="tech-tabs reveal" role="tablist" aria-label="Technology categories" ref={listRef} onKeyDown={onKeyDown}>
          {TECH.map(([name], i) => (
            <button key={name} type="button" role="tab" id={`tech-tab-${i}`} aria-controls="tech-panel"
              aria-selected={tab === i} tabIndex={tab === i ? 0 : -1}
              className={`tab-btn${tab === i ? " active" : ""}`} onClick={() => setTab(i)}>{name}</button>
          ))}
        </div>
        <div className="reveal">
          <div className="tech-panel active" key={tab} id="tech-panel" role="tabpanel" aria-labelledby={`tech-tab-${tab}`}>
            {TECH[tab][1].map(([t, ab, c]) => (
              <div className="tech" key={t}>
                <div className={`lg${ab.length > 2 ? ` len-${Math.min(ab.length, 4)}` : ""}`} style={{ background: c }} aria-hidden="true">{ab}</div>
                <span>{t}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function Industries() {
  return (
    <section className="section section-dark section-black" id="industries">
      <div className="container">
        <SectionHead eyebrow="Industries" title="Bespoke solutions for your industry"
          text="Solutions designed around the unique challenges of each business type." />
        <div className="ind-grid">
          {INDUSTRIES.map(([Icon, b, s], i) => (
            <div className="ind has-photo reveal" key={b}>
              <img src={img(IMG.industries[i], 600, 520)} alt={b} loading="lazy" />
              <Icon /><div><b>{b}</b><span>{s}</span></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Engagement() {
  const items = [
    [FileCheck, "Fixed-Price Project", "Websites, apps and software with a clear scope, timeline and one fixed quotation. Best for well-defined projects."],
    [CalendarCheck, "Monthly Growth Plan", "Ongoing marketing, content, ads and SEO on a monthly retainer with reports and reviews. See plans below."],
    [UserCheck, "Hire Dedicated Developer", "A developer, designer or marketer working as part of your team — hourly or monthly, fully managed by us."],
  ];
  return (
    <section className="section" id="engage">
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

export function Plans() {
  return (
    <section className="section section-soft" id="plans">
      <div className="container">
        <SectionHead eyebrow="Growth plans" title="Choose your level of growth"
          text="Monthly digital marketing plans tailored to your goals, requirements and budget." />
        <div className="price-grid">
          {PLANS.map((p) => (
            <div className={`price-card reveal${p.featured ? " featured" : ""}`} key={p.no}>
              {p.featured && <span className="ribbon">Most Popular</span>}
              <span className="plan-no">{p.no}</span>
              <h3>{p.name}</h3>
              <p className="price">{p.price} <small>/ month</small></p>
              <p className="tagline">{p.tagline}</p>
              <ul>{p.items.map((it) => <li key={it}><Check /> {it}</li>)}</ul>
              <p className="best-for"><b>Best for:</b> {p.best}</p>
              <HashLink to="/#contact" enquiry={`${p.no} - ${p.name}`} className={`btn ${p.btn} btn-block`}>{p.cta}</HashLink>
            </div>
          ))}
        </div>
        <p className="price-note">GST extra as applicable. Ad spend (Google / Meta / YouTube) is paid separately by the client. Website, app &amp; software projects are quoted separately.</p>
        <details className="compare-toggle">
          <summary><span>Compare all plans in detail</span></summary>
          <div className="compare-wrap">
            <table className="compare">
              <thead><tr><th>Service</th><th>Digital Presence</th><th>Business Growth</th><th>Premium Scale</th></tr></thead>
              <tbody>{COMPARE.map((r) => <tr key={r[0]}>{r.map((c, i) => <td key={i}>{c}</td>)}</tr>)}</tbody>
            </table>
          </div>
        </details>
      </div>
    </section>
  );
}

export function Process() {
  return (
    <section className="section" id="process">
      <div className="container">
        <SectionHead eyebrow="How we work" title="A clear process from day one"
          text="No confusion, no surprises — you always know what's being done and why." />
        <div className="process">
          {PROCESS.map(([t, d]) => <div className="card reveal" key={t}><h3>{t}</h3><p>{d}</p></div>)}
        </div>
      </div>
    </section>
  );
}

export function Careers() {
  return (
    <section className="section" id="careers">
      <div className="container">
        <div className="careers reveal">
          <div className="careers-photo"><img src={img(IMG.careers, 900, 700)} alt="NEXBRIK TECHNOLOGIES office workspace" loading="lazy" /></div>
          <div className="careers-body">
            <span className="eyebrow">Careers at NEXBRIK TECHNOLOGIES</span>
            <h2>Build your career with a fast-growing tech team</h2>
            <p>We're always looking for developers, designers and marketers who love to build real things for real businesses.</p>
            <ul className="check-list">
              <li><CheckCircle2 /><div><b>Live client projects</b> from day one — websites, apps, ads and AI</div></li>
              <li><CheckCircle2 /><div><b>Experienced team</b> of developers, designers and marketers</div></li>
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
  );
}

export function Contact() {
  return (
    <section className="section touch" id="contact">
      <div className="container touch-grid">
        <div className="reveal">
          <span className="eyebrow">Get in touch</span>
          <h2>Get customized solutions, recommendations &amp; estimates</h2>
          <p className="lead">Share your requirement and we'll connect you with the right expert — usually within 24 hours.</p>
          <div className="assure">
            <div><span className="ic"><CalendarCheck /></span> Book a free consultation</div>
            <div><span className="ic"><Lock /></span> 100% confidential — we sign NDA</div>
            <div><span className="ic"><ReceiptIndianRupee /></span> Clear, fixed quotation — no hidden costs</div>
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
          </div>
        </div>
        <LeadForm variant="business" formName="Business Enquiry" interests={BUSINESS_INTERESTS} interestGroups={BUSINESS_INTEREST_GROUPS} />
      </div>
    </section>
  );
}
