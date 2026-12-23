import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import ServiceScreen from "../../components/ServiceScreens";
import { SERVICE_MOCKS } from "../../components/Mockups";
import { servicePath } from "../../data/services";

/** Card with a sample screen that opens a service page. big = wide card. */
export default function ServiceCard({ service, text, big }) {
  const Icon = service.icon;
  const Mock = SERVICE_MOCKS[service.key];
  return (
    <Link to={servicePath(service.key)} className={`sp-card reveal${big ? " big" : ""}`}>
      <div className="sp-card-photo">{Mock ? <Mock /> : <ServiceScreen serviceKey={service.key} />}</div>
      <div className="sp-card-body">
        <span className="sp-card-ic"><Icon /></span>
        <h3>{service.menu || service.title}</h3>
        <p>{text}</p>
        <span className="sp-card-cta">View details <ArrowRight /></span>
      </div>
    </Link>
  );
}
