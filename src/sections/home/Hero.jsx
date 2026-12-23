import { ArrowRight, BadgeCheck, Search, ShoppingBag, Layout, Cloud } from "lucide-react";
import HashLink from "../../components/HashLink";
import { HeroMock } from "../../components/Mockups";
import { FacebookIcon, YoutubeIcon } from "../../components/BrandIcons";
import { TICKER } from "../../data/home";

export default function Hero() {
  return (
    <section className="c-hero" id="home">
      <div className="container hero-grid">
        <div className="reveal">
          <span className="eyebrow">Ideas / Technology / Impact</span>
          <h1>Websites, apps and marketing that <span className="hl">bring you customers</span></h1>
          <p className="hero-lead">
            We design and build your website, app or business software. Then we help people find it through Google, ads
            and social media.
          </p>
          <div className="hero-actions">
            <HashLink to="/contact" className="btn btn-primary">Get a Free Consultation <ArrowRight /></HashLink>
            <HashLink to="/work" className="btn btn-ghost-light">See Our Work</HashLink>
          </div>
          <ul className="hero-points">
            <li><BadgeCheck /> Free consultation</li>
            <li><BadgeCheck /> NDA on request</li>
            <li><BadgeCheck /> Price in writing before work starts</li>
          </ul>
        </div>

        <div className="hero-mock reveal"><HeroMock /><small>Sample designs by our team</small></div>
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
