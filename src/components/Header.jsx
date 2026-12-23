import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  Phone, Mail, GraduationCap, ChevronDown, Menu, X, FileCheck, CalendarCheck, UserCheck, Workflow, Clock,
} from "lucide-react";
import HashLink from "./HashLink";
import { SITE } from "../data/site";
import { SERVICE_GROUPS, servicePath, servicesIn } from "../data/services";
import { SOLUTIONS } from "../data/solutions";
import { SocialLinks } from "./BrandIcons";

const MEGA = [
  {
    // Built from the services data, so the menu always matches the Services section
    label: "Services",
    services: true,
    cols: SERVICE_GROUPS.map((g) => [g.title, servicesIn(g.key).map((s) => [s.icon, s.menu || s.title, servicePath(s.key), !!s.featured])]),
    promo: { title: "Not sure what you need?", text: "Get a free consultation and a clear roadmap for your business.", cta: "Talk to an Expert", to: "/contact", all: "/services" },
  },
  {
    label: "Solutions",
    cols: [
      ["Local business", SOLUTIONS.slice(0, 4).map((s) => [s.icon, s.title, `/#sol-${s.key}`])],
      ["Growing business", SOLUTIONS.slice(4).map((s) => [s.icon, s.title, `/#sol-${s.key}`])],
      ["How we work", [[FileCheck, "One-time project", "/#engage"], [CalendarCheck, "Monthly marketing", "/#engage"], [UserCheck, "Hire a developer", "/#engage"], [Workflow, "Our process", "/#process"]]],
    ],
    promo: { title: "Local business owner?", text: "Get a free audit of your Google profile, social pages and website.", cta: "Free Audit", to: "/contact", enquiry: "Local Business Growth Package" },
  },
];

const LINKS = [["Our Work", "/work"], ["About", "/about"]];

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
          <SocialLinks className="t-socials" size={14} />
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
                            {items.map(([Icon, label, to, popular]) => (
                              <HashLink key={label} to={to} onClick={close}><Icon /> {label}{popular && <span className="mega-pop">Popular</span>}</HashLink>
                            ))}
                          </div>
                        </div>
                      );
                    })}
                    {m.promo.all && <HashLink to={m.promo.all} className="mega-all" onClick={close}>View all services</HashLink>}
                    <div className="mega-promo">
                      <div><b>{m.promo.title}</b><p>{m.promo.text}</p></div>
                      <HashLink to={m.promo.to} enquiry={m.promo.enquiry} className="btn btn-primary" onClick={close}>{m.promo.cta}</HashLink>
                      {m.promo.all && <HashLink to={m.promo.all} className="btn btn-ghost-light" onClick={close}>View all services</HashLink>}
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
            <HashLink to="/contact" className="btn btn-primary btn-quote">Contact us</HashLink>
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
