import Hero from "../sections/home/Hero";
import FeaturedServices from "../sections/home/FeaturedServices";
import Solutions from "../sections/home/Solutions";
import {
  Commitments, WorkPreview, AuditBand, About, Technologies, Engagement, Process, Contact,
} from "../sections/home/Sections";
import { SectionHead, Faq } from "../components/ui";
import { useSeo } from "../components/useSeo";
import { FAQ } from "../data/home";

export default function Home() {
  useSeo({
    title: "NEXBRIK TECHNOLOGIES | Software Development, Apps, SaaS & Digital Marketing Company",
    description: "Websites, mobile apps, business software, e-commerce, SEO, ads and social media for local businesses, brands and startups in India. Written quotation before work starts.",
    path: "/",
  });

  return (
    <main>
      <Hero />
      <Commitments />
      <FeaturedServices />
      <Solutions />
      <WorkPreview />
      <AuditBand />
      <About />
      <Technologies />
      <Process />
      <Engagement />
      <Contact />
      <section className="section" id="faq">
        <div className="container">
          <SectionHead eyebrow="FAQ" title="Frequently asked questions" />
          <Faq items={FAQ} />
        </div>
      </section>
    </main>
  );
}
