import { Check, CheckCircle2, MessageCircle } from "lucide-react";
import { SectionHead } from "../../components/ui";
import { COMPARE, LEVELS } from "../../data/home";

function Table({ head, rows }) {
  return (
    <div className="compare-wrap sp-table reveal" tabIndex={0} role="region" aria-label="Comparison table">
      <table className="compare">
        <thead><tr>{head.map((h) => <th key={h} scope="col">{h}</th>)}</tr></thead>
        <tbody>{rows.map((r) => <tr key={r[0]}>{r.map((c, i) => <td key={i}>{c}</td>)}</tr>)}</tbody>
      </table>
    </div>
  );
}

const PLAN_ROWS = ["Social platforms", "Posts / month", "AI videos or custom reels", "Carousels / month", "Stories / month", "Community management", "Reporting"];

/** The one block that is different on every featured service page (see `extra` in serviceDetails.js). */
export default function ExtraBlock({ extra, service }) {
  const { type, eyebrow, title, text, items, note } = extra;
  return (
    <section className="section" id="more">
      <div className="container">
        <SectionHead eyebrow={eyebrow} title={title} text={text} />

        {type === "cards" && (
          <div className="sp-tiles">
            {items.map(([t, d]) => <div className="card reveal" key={t}><h3>{t}</h3><p>{d}</p></div>)}
          </div>
        )}

        {type === "checklist" && (
          <ul className="sp-checklist reveal">{items.map((t) => <li key={t}><CheckCircle2 /> {t}</li>)}</ul>
        )}

        {type === "table" && <Table head={extra.head} rows={extra.rows} />}

        {type === "plans" && (
          <Table head={["Every month", ...LEVELS]} rows={COMPARE.filter((r) => PLAN_ROWS.includes(r[0]))} />
        )}

        {type === "platforms" && (
          <>
            <div className="svc-platforms sp-platforms reveal">
              <small>Marketplaces we manage</small>
              <div>{service.platforms.map((p) => <span key={p}>{p}</span>)}<span className="more">+ more on request</span></div>
            </div>
            <div className="sp-tiles">
              {items.map(([t, d]) => <div className="card reveal" key={t}><h3>{t}</h3><p>{d}</p></div>)}
            </div>
          </>
        )}

        {type === "chat" && (
          <figure className="sp-chat reveal">
            <figcaption><MessageCircle /> <b>{extra.business}</b> <span>Example</span></figcaption>
            <ol>{items.map(([who, msg], i) => (
              <li key={i} className={who}><span className="sr-only">{who === "bot" ? "Assistant: " : "Customer: "}</span>{msg}</li>
            ))}</ol>
          </figure>
        )}

        {type === "flow" && (
          <ol className="sp-flow">
            {items.map(([t, d], i) => <li className="reveal" key={t}><b>{i + 1}</b><h3>{t}</h3><p>{d}</p></li>)}
          </ol>
        )}

        {note && <p className="sp-note"><Check /> {note}</p>}
      </div>
    </section>
  );
}
