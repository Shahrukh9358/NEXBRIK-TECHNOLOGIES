import { ArrowRight, BadgeCheck, TrendingUp, ShieldCheck, Search, ShoppingBag, Layout, Cloud } from "lucide-react";
import HashLink from "../../components/HashLink";
import { Typed } from "../../components/ui";
import { FacebookIcon, YoutubeIcon } from "../../components/BrandIcons";
import { TICKER } from "../../data/home";
import { IMG, img } from "../../data/images";

const WORDS = ["Businesses", "Startups", "Brands", "E-commerce", "Local Shops", "Retailers"];
const BARS = [35, 48, 42, 60, 55, 72, 68, 84, 78, 95];

export default function Hero() {
  return (
    <section className="c-hero" id="home">
      <div className="container hero-grid">
        <div className="reveal">
          <span className="eyebrow">Ideas / Technology / Impact</span>
          <h1>Modern software &amp; digital growth for<br /><Typed words={WORDS} /></h1>
          <p className="hero-lead">
            NEXBRIK TECHNOLOGIES builds secure, scalable websites, apps and SaaS software — and grows them with
            data-driven marketing, AI automation and creative content. One partner, from idea to impact.
          </p>
          <div className="hero-actions">
            <HashLink to="/#contact" className="btn btn-primary">Discuss Your Requirements <ArrowRight /></HashLink>
            <HashLink to="/#services" className="btn btn-ghost-light">Explore Services</HashLink>
          </div>
          <ul className="hero-points">
            <li><BadgeCheck /> Free consultation</li>
            <li><BadgeCheck /> 100% confidential · NDA</li>
            <li><BadgeCheck /> Transparent pricing</li>
          </ul>
        </div>

        <div className="hero-visual-x reveal">
          <div className="hero-photo">
            <img src={img(IMG.heroTeam, 1100, 1250)} alt="NEXBRIK TECHNOLOGIES team collaborating on a software project" fetchpriority="high" />
          </div>
          <div className="float-badge b2"><TrendingUp /> Growth-focused</div>
          <div className="mini-dash">
            <div className="mock-bar"><i className="d" /><i className="d" /><i className="d" /><span>growth dashboard</span></div>
            <div className="kpis">
              <div className="kpi"><small>Visits</small><b>12.4k</b><em>▲</em></div>
              <div className="kpi"><small>Leads</small><b>486</b><em>▲</em></div>
              <div className="kpi"><small>ROAS</small><b>4.2x</b><em>▲</em></div>
            </div>
            <div className="chart">{BARS.map((h, i) => <i key={i} style={{ height: `${h}%` }} />)}</div>
          </div>
          <div className="float-badge b3"><ShieldCheck /> Secure &amp; scalable</div>
        </div>
      </div>

      <div className="container platforms reveal">
        PLATFORMS WE WORK ON
        <span className="p"><Search /> Google</span>
        <span className="p"><FacebookIcon size={18} /> Meta</span>
        <span className="p"><ShoppingBag /> Shopify</span>
        <span className="p"><Layout /> WordPress</span>
        <span className="p"><Cloud /> AWS</span>
        <span className="p"><YoutubeIcon size={18} /> YouTube</span>
      </div>

      <div className="ticker" aria-hidden="true">
        <div className="ticker-track">
          {[...TICKER, ...TICKER].map(([tag, text], i) => (
            <div className="t-card" key={i}><small>{tag}</small><b>{text}</b></div>
          ))}
        </div>
      </div>
    </section>
  );
}
