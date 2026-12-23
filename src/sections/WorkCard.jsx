import { ArrowRight } from "lucide-react";
import HashLink from "../components/HashLink";
import WorkVisual from "./WorkVisual";

export default function WorkCard({ w }) {
  return (
    <HashLink to={`/work#${w.key}`} className="work-card reveal">
      <WorkVisual w={w} />
      <div className="work-card-body">
        <span className="work-tag">{w.demo && "Demo project · "}{w.type}</span>
        <h3>{w.title}</h3>
        <p>{w.text}</p>
        <span className="sp-card-cta">See how it works <ArrowRight /></span>
      </div>
    </HashLink>
  );
}
