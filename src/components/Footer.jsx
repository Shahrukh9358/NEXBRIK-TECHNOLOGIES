import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { ArrowUp, Mail, LifeBuoy, Briefcase } from "lucide-react";
import HashLink from "./HashLink";
import { servicePath } from "../data/services";
import { SITE, waLink } from "../data/site";
import { WhatsAppIcon, SocialLinks } from "./BrandIcons";

const DEV_COL = ["Development", [["Website Development", servicePath("web")], ["App Development", servicePath("app")], ["SaaS & Software", servicePath("saas")], ["E-commerce", servicePath("ecom")], ["Marketplace Handling", servicePath("market")], ["Cloud Solutions", servicePath("cloud")], ["All Services", "/services"]]];
const MKT_COL = ["Marketing", [["Social Media", servicePath("smm")], ["Google & Meta Ads", servicePath("ads")], ["SEO & Google Profile", servicePath("seo")], ["Influencer Marketing", servicePath("inf")]]];
const COMPANY_LINKS = [["About Us", "/about"], ["Our Work", "/work"], ["Solutions", "/#solutions"], ["Technologies", "/#tech"], ["Our Process", "/#process"], ["Careers", "/about#join"], ["FAQ", "/#faq"], ["Contact", "/contact"]];
const TRAINING_COL = ["Training", [["Skill Academy", "/training"], ["Courses", "/training#courses"], ["Internships", "/training#internship"], ["School Programs", "/training#school"], ["Enroll Now", "/training#enroll"]]];

// /training: full Training column. Everywhere else: just one "Training" link under Company.
const TRAINING_COLS = [DEV_COL, MKT_COL, ["Company", COMPANY_LINKS], TRAINING_COL];
const MAIN_COLS = [DEV_COL, MKT_COL, ["Company", [...COMPANY_LINKS, ["Training", "/training"]]]];

export default function Footer() {
  const { pathname } = useLocation();
  const isTraining = pathname === "/training";
  const hasOwnCta = ["/about", "/services", "/contact"].includes(pathname); // these pages already end with a call-to-action band
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 600);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const waText = isTraining
    ? "Hi NEXBRIK Skill Academy, I want to know about your courses and internships."
    : "Hi NEXBRIK TECHNOLOGIES, I want to know more about your services.";

  return (
    <>
      <footer className="footer">
        <div className="container">
          {!hasOwnCta && <div className="footer-cta">
            <h3>{isTraining ? "Ready to start your tech career?" : "Ready to grow your business digitally?"}</h3>
            <div className="hero-actions" style={{ margin: 0 }}>
              <HashLink to={isTraining ? "/training#enroll" : "/contact"} className="btn btn-primary">
                {isTraining ? "Enroll Now" : "Get a Free Quote"}
              </HashLink>
              <a href={waLink(waText)} target="_blank" rel="noopener" className="btn btn-wa">WhatsApp Us</a>
            </div>
          </div>}

          <div className={`footer-grid ${isTraining ? "five" : "four"}`}>
            <div>
              <Link to="/" className="brand" style={{ marginBottom: 16 }}>
                <img src="/logo.png" alt="NEXBRIK TECHNOLOGIES logo" />
                <div className="brand-text"><span className="brand-name">NEX<span>BRIK</span></span><span className="brand-sub">TECHNOLOGIES</span></div>
              </Link>
              <p>Websites, apps, business software, e-commerce and digital marketing for businesses across India.</p>
              <ul className="footer-mails">
                <li><Mail /> <a href={`mailto:${SITE.emails.hello}`}>{SITE.emails.hello}</a></li>
                <li><LifeBuoy /> <a href={`mailto:${SITE.emails.support}`}>{SITE.emails.support}</a></li>
                <li><Briefcase /> <a href={`mailto:${SITE.emails.hr}`}>{SITE.emails.hr}</a></li>
              </ul>
              <SocialLinks className="socials" />
            </div>
            {(isTraining ? TRAINING_COLS : MAIN_COLS).map(([title, links]) => (
              <div key={title}>
                <h4>{title}</h4>
                <ul>{links.map(([l, to]) => <li key={l}><HashLink to={to}>{l}</HashLink></li>)}</ul>
              </div>
            ))}
          </div>

          <div className="footer-bottom">
            <span>© {new Date().getFullYear()} NEXBRIK TECHNOLOGIES. All rights reserved.</span>
            <span className="footer-legal"><Link to="/privacy">Privacy Policy</Link><Link to="/terms">Terms &amp; Conditions</Link></span>
          </div>
        </div>
      </footer>

      <div className="wa-float">
        <span className="wa-label">{isTraining ? "Ask about courses" : "Chat with us"}</span>
        <a className="wa-btn" href={waLink(waText)} target="_blank" rel="noopener" aria-label="Chat on WhatsApp">
          <WhatsAppIcon size={32} />
        </a>
      </div>
      <button className={`to-top${showTop ? " show" : ""}`} aria-label="Back to top" onClick={() => window.scrollTo({ top: 0 })}>
        <ArrowUp />
      </button>
    </>
  );
}
