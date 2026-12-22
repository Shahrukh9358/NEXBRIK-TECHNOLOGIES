import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  Phone, Mail, GraduationCap, ChevronDown, Menu, X, Store, ShoppingBag, Rocket, School, FileCheck,
  CalendarCheck, UserCheck, Building2, Workflow, HelpCircle, Briefcase, Clock,
} from "lucide-react";
import HashLink from "./HashLink";
import { SITE } from "../data/site";
import { SERVICE_GROUPS, servicesIn } from "../data/services";
import { InstagramIcon, FacebookIcon, LinkedinIcon, YoutubeIcon } from "./BrandIcons";

const MEGA = [
  {
    // Built from the services data, so the menu always matches the Services section
    label: "Services",
    services: true,
    cols: SERVICE_GROUPS.map((g) => [g.title, servicesIn(g.key).map((s) => [s.icon, s.menu || s.title, `/#svc-${s.key}`])]),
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
  const [openCol, setOpenCol] = useState(null); // phones: expanded services category
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => { setMenuOpen(false); setOpenMega(null); setOpenCol(null); }, [pathname]);

  const close = (e) => {
    setMenuOpen(false);
    setOpenMega(null);
    setOpenCol(null);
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
                <div className={`mega${m.services ? " mega-services" : ""}`}>
                  <div className={`mega-inner${m.cols.length === 3 ? " cols-3" : ""}${m.services ? " has-strip" : ""}`}>
                    {m.cols.map(([title, items], ci) => {
                      const colId = `mega-${i}-${ci}`;
                      const expanded = openCol === colId;
                      return (
                        <div className={`mega-col${expanded ? " expanded" : ""}`} key={title}>
                          <h5>{title}</h5>
                          {/* phones: each services category is a collapsible group */}
                          {m.services && (
                            <button type="button" className="mega-col-toggle" aria-expanded={expanded} aria-controls={`${colId}-links`}
                              onClick={() => setOpenCol(expanded ? null : colId)}>
                              {title} <span>{items.length}</span> <ChevronDown />
                            </button>
                          )}
                          <div className="mega-links" id={`${colId}-links`}>
                            {items.map(([Icon, label, to]) => (
                              <HashLink key={label} to={to} onClick={close}><Icon /> {label}</HashLink>
                            ))}
                          </div>
                        </div>
                      );
                    })}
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
