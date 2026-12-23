import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { SectionHead } from "../../components/ui";
import { FEATURED_SERVICES, SERVICES } from "../../data/services";
import { DETAILS } from "../../data/serviceDetails";
import ServiceCard from "../service/ServiceCard";

/** The services with `featured` in services.js, in that order. The first two get wide cards. */
export default function FeaturedServices() {
  return (
    <section className="section section-dark section-black" id="popular-services">
      <div className="container">
        <SectionHead eyebrow="Popular services" title="What growing businesses need first"
          text="Open a service to see what you get, how it works and answers to common questions." />
        <div className="sp-featured">
          {FEATURED_SERVICES.map((s, i) => <ServiceCard key={s.key} service={s} text={DETAILS[s.key].card} big={i < 2} />)}
        </div>
        <p className="center sp-all"><Link to="/services" className="btn btn-ghost-light">View all {SERVICES.length} services <ArrowRight /></Link></p>
      </div>
    </section>
  );
}
