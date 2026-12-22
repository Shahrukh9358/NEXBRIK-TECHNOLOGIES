import { useEffect, useRef, useState } from "react";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import HashLink from "../../components/HashLink";
import { SectionHead } from "../../components/ui";
import { SERVICES, SERVICE_GROUPS, servicesIn } from "../../data/services";
import { waLink } from "../../data/site";
import { IMG, img } from "../../data/images";

const BY_KEY = Object.fromEntries(SERVICES.map((s) => [s.key, s]));
const photoFor = (s) => IMG.svc[s.key] || IMG.svcGroup[s.group];

/** Arrow-key navigation for a tablist: returns the index to move to, or undefined. */
function nextIndex(e, i, count) {
  const last = count - 1;
  return {
    ArrowRight: i === last ? 0 : i + 1, ArrowDown: i === last ? 0 : i + 1,
    ArrowLeft: i === 0 ? last : i - 1, ArrowUp: i === 0 ? last : i - 1,
    Home: 0, End: last,
  }[e.key];
}

/** Scroll a child into view inside its own scroll container only (never the page). */
function revealInList(list, el) {
  if (!list || !el) return;
  if (list.scrollWidth > list.clientWidth) {
    list.scrollTo({ left: el.offsetLeft - (list.clientWidth - el.offsetWidth) / 2, behavior: "smooth" });
  } else if (list.scrollHeight > list.clientHeight) {
    const top = el.offsetTop, bottom = top + el.offsetHeight;
    if (top < list.scrollTop || bottom > list.scrollTop + list.clientHeight) {
      list.scrollTo({ top: top - (list.clientHeight - el.offsetHeight) / 2, behavior: "smooth" });
    }
  }
}

export default function Services() {
  const [active, setActive] = useState(SERVICES[0].key);
  const group = BY_KEY[active].group; // the open category always follows the open service
  const items = servicesIn(group);
  const catRef = useRef(null);
  const listRef = useRef(null);

  // Mega-menu / footer links open a specific service ("/#svc-ads")
  useEffect(() => {
    const onSvc = (e) => { if (BY_KEY[e.detail]) setActive(e.detail); };
    window.addEventListener("nb:svc", onSvc);
    const h = window.location.hash;
    if (h.startsWith("#svc-")) onSvc({ detail: h.slice(5) });
    return () => window.removeEventListener("nb:svc", onSvc);
  }, []);

  // Keep the active service / category visible inside their own scrolling rows
  useEffect(() => {
    revealInList(listRef.current, listRef.current?.querySelector(".svc-tab.active"));
  }, [active]);
  useEffect(() => {
    revealInList(catRef.current, catRef.current?.querySelector(".svc-cat.active"));
  }, [group]);

  const openGroup = (key) => setActive(servicesIn(key)[0].key);

  const onCatKey = (e) => {
    const i = SERVICE_GROUPS.findIndex((g) => g.key === group);
    const n = nextIndex(e, i, SERVICE_GROUPS.length);
    if (n === undefined) return;
    e.preventDefault();
    openGroup(SERVICE_GROUPS[n].key);
    catRef.current?.children[n]?.focus({ preventScroll: true });
  };
  const onSvcKey = (e) => {
    const i = items.findIndex((s) => s.key === active);
    const n = nextIndex(e, i, items.length);
    if (n === undefined) return;
    e.preventDefault();
    setActive(items[n].key);
    listRef.current?.children[n]?.focus({ preventScroll: true });
  };

  return (
    <section className="section section-soft" id="services">
      <div className="container">
        <SectionHead eyebrow="Services" title="Bridging innovation & excellence with modern tech solutions"
          text="We design, build and market scalable digital solutions tailored to your business — helping you improve performance, streamline operations and grow." />

        <div className="svc-cats reveal" role="tablist" aria-label="Service categories" ref={catRef} onKeyDown={onCatKey}>
          {SERVICE_GROUPS.map((g) => (
            <button key={g.key} type="button" role="tab" id={`svc-cat-${g.key}`} aria-controls="svc-cat-panel"
              aria-selected={group === g.key} tabIndex={group === g.key ? 0 : -1}
              className={`svc-cat${group === g.key ? " active" : ""}`} onClick={() => openGroup(g.key)}>
              <b>{g.title}</b><span>{servicesIn(g.key).length} services</span>
            </button>
          ))}
        </div>

        <div className="svc-wrap" id="svc-cat-panel" role="tabpanel" aria-labelledby={`svc-cat-${group}`}>
          <div className="svc-list reveal" role="tablist" aria-label={`${SERVICE_GROUPS.find((g) => g.key === group).title} services`}
            aria-orientation="vertical" ref={listRef} onKeyDown={onSvcKey}>
            {items.map(({ key, icon: Icon, title }) => (
              <button key={key} type="button" role="tab" id={`svc-tab-${key}`} aria-controls={`svc-${key}`}
                aria-selected={active === key} tabIndex={active === key ? 0 : -1}
                className={`svc-tab${active === key ? " active" : ""}`} onClick={() => setActive(key)}>
                <Icon /> {title}
              </button>
            ))}
          </div>
          <div>
            {items.map((s) => {
              const { key, icon: Icon, title, desc, chips, feats, platforms } = s;
              return (
                <article key={key} className={`svc-panel${active === key ? " active" : ""}`} id={`svc-${key}`}
                  role="tabpanel" aria-labelledby={`svc-tab-${key}`} hidden={active !== key}>
                  <div className="svc-visual has-photo">
                    {active === key && (
                      <img src={img(photoFor(s), 1000, 460)} alt={title} loading="lazy"
                        onError={(e) => {
                          const fb = img(IMG.svcGroup[s.group], 1000, 460);
                          if (e.currentTarget.src !== fb) e.currentTarget.src = fb;
                        }} />
                    )}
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
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
