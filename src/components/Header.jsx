import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  Phone, Mail, GraduationCap, ChevronDown, Menu, X, Globe, Smartphone, Layers, ShoppingCart, Cloud,
  Megaphone, Target, Search, MapPin, Users, PenTool, Palette, Camera, Clapperboard, Bot,
  MessageCircle, Filter, Store, ShoppingBag, Rocket, School, FileCheck, CalendarCheck, UserCheck,
  Building2, Workflow, HelpCircle, Briefcase, Clock,
} from "lucide-react";
import HashLink from "./HashLink";
import { SITE } from "../data/site";
import { InstagramIcon, FacebookIcon, LinkedinIcon, YoutubeIcon } from "./BrandIcons";

const MEGA = [
  {
    label: "Services",
    cols: [
      ["Development", [[Globe, "Website Development", "/#svc-web"], [Smartphone, "Mobile App Development", "/#svc-app"], [Layers, "SaaS & Custom Software", "/#svc-saas"], [ShoppingCart, "E-commerce Development", "/#svc-ecom"], [Store, "Marketplace Handling", "/#svc-market"], [Cloud, "Cloud & Maintenance", "/#svc-cloud"]]],
      ["Digital Marketing", [[Megaphone, "Social Media Marketing", "/#svc-smm"], [Target, "Google & Meta Ads", "/#svc-ads"], [Search, "SEO & Local SEO", "/#svc-seo"], [MapPin, "Google Business Profile", "/#svc-seo"], [Users, "Influencer Marketing", "/#svc-inf"]]],
      ["Creative", [[PenTool, "UI/UX Design", "/#svc-design"], [Palette, "Branding & Logo", "/#svc-design"], [Camera, "Product Shoots", "/#svc-video"], [Clapperboard, "Reels & Video", "/#svc-video"]]],
      ["AI & Growth", [[Bot, "AI Chatbots", "/#svc-ai"], [MessageCircle, "WhatsApp Automation", "/#svc-ai"], [Filter, "Lead Generation & CRM", "/#svc-crm"], [ShoppingBag, "Amazon · Flipkart · Meesho · Etsy", "/#svc-market"]]],
    ],
    promo: { title: "Not sure what you need?", text: "Get a free consultation and a clear roadmap for your business.", cta: "Talk to an Expert", to: "/#contact" },
  },
  {
    label: "Solutions",
    cols: [
      ["By Business", [[Store, "Local Business Growth", "/#local"], [ShoppingBag, "E-commerce Brands", "/#svc-ecom"], [Rocket, "Startups & MVPs", "/#svc-saas"], [School, "School ERP & Websites", "/#svc-saas"]]],
      ["Engagement Models", [[FileCheck, "Fixed-Price Projects", "/#engage"], [CalendarCheck, "Monthly Growth Plans", "/#plans"], [UserCheck, "Hire Dedicated Developer", "/#engage"]]],
      ["Company", [[Building2, "About NEXBRIK TECHNOLOGIES", "/about"], [Workflow, "How We Work", "/#process"], [Briefcase, "Careers", "/#careers"], [HelpCircle, "FAQ", "/#faq"]]],
    ],
    promo: { title: "Local business owner?", text: "Get a free audit of your Google profile, social pages and website.", cta: "Free Audit", to: "/#contact", enquiry: "Local Business Growth Package" },
  },
];

const LINKS = [["Industries", "/#industries"], ["Technologies", "/#tech"], ["Plans", "/#plans"], ["About", "/about"]];

export default function Header() {
  const { pathname } = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const [openMega, setOpenMega] = useState(null);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => { setMenuOpen(false); setOpenMega(null); }, [pathname]);

  const close = (e) => {
    setMenuOpen(false);
    setOpenMega(null);
    e?.currentTarget?.blur?.();
  };

  return (
    <>
      <div className="topbar">
        <div className="container">
          <div className="topbar-links">
            <a href={SITE.phoneHref}><Phone /> {SITE.phone}</a>
            <a href={`mailto:${SITE.emails.hello}`} className="hide-sm"><Mail /> {SITE.emails.hello}</a>
            {pathname === "/training"
              ? <Link to="/training" className="hide-sm"><GraduationCap /> Admissions open — Training &amp; Internships</Link>
              : SITE.hours && <span className="hide-sm"><Clock /> Support: {SITE.hours}</span>}
          </div>
          <div className="t-socials">
            <a href={SITE.socials.instagram} aria-label="Instagram"><InstagramIcon size={14} /></a>
            <a href={SITE.socials.facebook} aria-label="Facebook"><FacebookIcon size={14} /></a>
            <a href={SITE.socials.linkedin} aria-label="LinkedIn"><LinkedinIcon size={14} /></a>
            <a href={SITE.socials.youtube} aria-label="YouTube"><YoutubeIcon size={14} /></a>
          </div>
        </div>
      </div>

      <header className={`navbar${scrolled ? " scrolled" : ""}`}>
        <div className="container nav-inner">
          <Link to="/" className="brand" aria-label="NEXBRIK TECHNOLOGIES home">
            <img src="/logo.png" alt="NEXBRIK TECHNOLOGIES logo" />
            <div className="brand-text">
              <span className="brand-name">NEX<span>BRIK</span></span>
              <span className="brand-sub">TECHNOLOGIES</span>
            </div>
          </Link>

          <nav className={`nav-links${menuOpen ? " open" : ""}`} aria-label="Main">
            {MEGA.map((m, i) => (
              <div key={m.label} className={`nav-item has-mega${openMega === i ? " open" : ""}`}>
                <button className="nav-parent" aria-haspopup="true" aria-expanded={openMega === i}
                  onClick={() => setOpenMega(openMega === i ? null : i)}>
                  {m.label} <ChevronDown />
                </button>
                <div className="mega">
                  <div className={`mega-inner${m.cols.length === 3 ? " cols-3" : ""}`}>
                    {m.cols.map(([title, items]) => (
                      <div className="mega-col" key={title}>
                        <h5>{title}</h5>
                        {items.map(([Icon, label, to]) => (
                          <HashLink key={label} to={to} onClick={close}><Icon /> {label}</HashLink>
                        ))}
                      </div>
                    ))}
                    <div className="mega-promo">
                      <div><b>{m.promo.title}</b><p>{m.promo.text}</p></div>
                      <HashLink to={m.promo.to} enquiry={m.promo.enquiry} className="btn btn-primary" onClick={close}>{m.promo.cta}</HashLink>
                    </div>
                  </div>
                </div>
              </div>
            ))}
            {LINKS.map(([label, to]) => (
              <HashLink key={label} to={to} onClick={close} className={to === pathname ? "active" : undefined}
                aria-current={to === pathname ? "page" : undefined}>{label}</HashLink>
            ))}
            <Link to="/training" className={`nav-training${pathname === "/training" ? " active" : ""}`} onClick={close}>
              <GraduationCap /> Training
            </Link>
          </nav>

          <div className="nav-cta">
            <HashLink to="/#contact" className="btn btn-primary btn-quote">Contact us</HashLink>
            <button className="nav-toggle" aria-label={menuOpen ? "Close menu" : "Open menu"} aria-expanded={menuOpen}
              onClick={() => setMenuOpen((v) => !v)}>
              {menuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </header>
    </>
  );
}
