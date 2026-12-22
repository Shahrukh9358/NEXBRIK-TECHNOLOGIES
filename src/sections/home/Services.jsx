import { useEffect, useRef, useState } from "react";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import HashLink from "../../components/HashLink";
import { SectionHead } from "../../components/ui";
import { SERVICES } from "../../data/services";
import { waLink } from "../../data/site";
import { IMG, img } from "../../data/images";

export default function Services() {
  const [active, setActive] = useState(SERVICES[0].key);
  const listRef = useRef(null);

  // Mega-menu / footer links open a specific service ("/#svc-ads")
  useEffect(() => {
    const onSvc = (e) => { if (SERVICES.some((s) => s.key === e.detail)) setActive(e.detail); };
    window.addEventListener("nb:svc", onSvc);
    const h = window.location.hash;
    if (h.startsWith("#svc-")) onSvc({ detail: h.slice(5) });
    return () => window.removeEventListener("nb:svc", onSvc);
  }, []);

  // On mobile the tab list scrolls sideways — keep the active tab visible
  useEffect(() => {
    const list = listRef.current;
    const btn = list?.querySelector(".svc-tab.active");
    if (btn && list.scrollWidth > list.clientWidth) {
      list.scrollTo({ left: btn.offsetLeft - list.clientWidth / 2 + btn.clientWidth / 2, behavior: "smooth" });
    }
  }, [active]);

  return (
    <section className="section section-soft" id="services">
      <div className="container">
        <SectionHead eyebrow="Services" title="Bridging innovation & excellence with modern tech solutions"
          text="We design, build and market scalable digital solutions tailored to your business — helping you improve performance, streamline operations and grow." />
        <div className="svc-wrap">
          <div className="svc-list reveal" role="tablist" ref={listRef}>
            {SERVICES.map(({ key, icon: Icon, title }) => (
              <button key={key} role="tab" aria-selected={active === key}
                className={`svc-tab${active === key ? " active" : ""}`} onClick={() => setActive(key)}>
                <Icon /> {title}
              </button>
            ))}
          </div>
          <div>
            {SERVICES.map(({ key, icon: Icon, title, desc, chips, feats, platforms }) => (
              <article key={key} className={`svc-panel${active === key ? " active" : ""}`} id={`svc-${key}`} role="tabpanel">
                <div className="svc-visual has-photo">
                  {active === key && <img src={img(IMG.svc[key], 1000, 460)} alt={title} loading="lazy" />}
                  <div className="orb"><Icon /></div>
                  <div className="chips">{chips.map((c) => <span key={c}>{c}</span>)}</div>
                </div>
                <div className="svc-body">
                  <h3>{title}</h3>
                  <p>{desc}</p>
                  <ul className="svc-feats">{feats.map((f) => <li key={f}><CheckCircle2 /> {f}</li>)}</ul>
                  {platforms && (
                    <div className="svc-platforms">
                      <small>Marketplaces we manage</small>
                      <div>{platforms.map((p) => <span key={p}>{p}</span>)}<span className="more">+ more on request</span></div>
                    </div>
                  )}
                  <div className="svc-actions">
                    <HashLink to="/#contact" enquiry={title} className="btn btn-primary">Get a Quote <ArrowRight /></HashLink>
                    <a href={waLink(`Hi NEXBRIK TECHNOLOGIES, I want to discuss ${title}.`)} target="_blank" rel="noopener" className="btn btn-outline">Discuss on WhatsApp</a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
