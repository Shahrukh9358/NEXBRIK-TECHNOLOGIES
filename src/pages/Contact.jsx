import { useEffect } from "react";
import { Link } from "react-router-dom";
import { selectEnquiry, takeEnquiry } from "../components/nav";
import { useSeo } from "../components/useSeo";
import { SITE } from "../data/site";
import { Contact as ContactSection } from "../sections/home/Sections";

const NEXT = [
  ["We read your message", "You get a reply on call, WhatsApp or email, usually within 24 hours."],
  ["We talk about your needs", "A short, free call about your business, your goal and your budget."],
  ["You get it in writing", "Scope, timeline and price. You decide only after reading it."],
];

export default function Contact() {
  useSeo({
    title: "Contact Us | NEXBRIK TECHNOLOGIES",
    description: "Call, WhatsApp or write to NEXBRIK TECHNOLOGIES for websites, apps, software and digital marketing. Free first consultation and a written quotation.",
    path: "/contact",
  });
  // A button on another page may have chosen a service or plan
  useEffect(() => { const v = takeEnquiry(); if (v) selectEnquiry(v); }, []);

  return (
    <main>
      <section className="legal-hero section-black contact-top">
        <div className="container">
          <nav className="ab-crumb" aria-label="Breadcrumb"><Link to="/">Home</Link> <span>/</span> Contact</nav>
          <h1>Let's talk about your project</h1>
          <p>We are available {SITE.hours}. Outside these hours, leave a message and we will get back to you.</p>
        </div>
      </section>
      <ContactSection />
      <section className="section" id="next">
        <div className="container">
          <div className="section-head"><h2>What happens after you write to us</h2></div>
          <ol className="next-steps">{NEXT.map(([t, d], i) => <li key={t}><b>{i + 1}</b><h3>{t}</h3><p>{d}</p></li>)}</ol>
        </div>
      </section>
    </main>
  );
}
