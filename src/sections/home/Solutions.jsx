import { Link } from "react-router-dom";
import { ArrowRight, Check } from "lucide-react";
import { SectionHead } from "../../components/ui";
import { SOLUTIONS } from "../../data/solutions";
import { INDUSTRIES } from "../../data/home";
import { serviceByKey, servicePath } from "../../data/services";

// Businesses that have no card of their own above
const MORE = INDUSTRIES.filter(([, , , , more]) => more);

export default function Solutions() {
  return (
    <section className="section" id="solutions">
      <div className="container">
        <SectionHead eyebrow="Solutions" title="Find the right setup for your business"
          text="Pick your type of business to see where we would start and which services it needs." />
        <div className="sol-grid">
          {SOLUTIONS.map(({ key, icon: Icon, title, need, setup, services }) => (
            <article className="sol-card reveal" id={`sol-${key}`} key={key}>
              <div className="icon-box"><Icon /></div>
              <h3>{title}</h3>
              <p>{need}</p>
              <ul>{setup.map((s) => <li key={s}><Check /> {s}</li>)}</ul>
              <div className="sol-links">
                {services.map((k) => {
                  const s = serviceByKey[k];
                  return <Link to={servicePath(k)} key={k}>{s.menu || s.title} <ArrowRight /></Link>;
                })}
              </div>
            </article>
          ))}
        </div>
        <div className="sol-more reveal" id="industries">
          <b>We also work for</b>
          {MORE.map(([Icon, name, , key]) => <Link to={servicePath(key)} key={name}><Icon /> {name}</Link>)}
        </div>
      </div>
    </section>
  );
}
