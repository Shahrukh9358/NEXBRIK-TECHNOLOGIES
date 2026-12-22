import { useEffect } from "react";
import Hero from "../sections/home/Hero";
import Services from "../sections/home/Services";
import {
  Outcomes, Statement, AiSolutions, LocalBusiness, About, Technologies, Industries,
  Engagement, Plans, Process, Careers, Contact,
} from "../sections/home/Sections";
import { SectionHead, Faq } from "../components/ui";
import { FAQ } from "../data/home";

export default function Home() {
  useEffect(() => {
    document.title = "NEXBRIK TECHNOLOGIES | Software Development, Apps, SaaS & Digital Marketing Company";
  }, []);

  return (
    <main>
      <Hero />
      <Outcomes />
      <Services />
      <Statement />
      <AiSolutions />
      <LocalBusiness />
      <About />
      <Technologies />
      <Industries />
      <Engagement />
      <Plans />
      <Process />
      <Careers />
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
