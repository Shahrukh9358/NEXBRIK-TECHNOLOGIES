import { useEffect, useState } from "react";
import {
  GraduationCap, ArrowRight, BadgeCheck, Code2, Briefcase, Award, Sparkles, Backpack, Check,
  Clock, Signal, BookOpen, Hammer, Rocket, FileBadge, MailCheck, CheckCircle2, Presentation,
  CalendarDays, Sun, Cpu, UsersRound, Trophy, Building2, Users, Target, Phone, MessageCircle, Mail,
} from "lucide-react";
import HashLink from "../components/HashLink";
import LeadForm from "../components/LeadForm";
import { SectionHead, Faq } from "../components/ui";
import { COURSES, COURSE_FILTERS, TRAINING_INTERESTS, TRAINING_FAQ } from "../data/training";
import { SITE, waLink } from "../data/site";
import { IMG, img } from "../data/images";

const PROGRAMS = [
  { icon: Backpack, cls: "", for: "Class 6 – 12", title: "School Students", text: "Fun, project-based learning in coding, AI, robotics basics, design and digital skills. Builds logic, creativity and confidence early.", list: ["Coding & AI for kids", "Weekend & summer batches", "Project showcase & certificate"] },
  { icon: GraduationCap, cls: " navy", for: "College Students", title: "Skill + Internship", text: "Career-track courses followed by an internship on real projects — so your resume shows work, not just marks.", list: ["Industry-level projects", "Internship certificate & LOR", "Portfolio & GitHub building"] },
  { icon: Briefcase, cls: "", for: "Graduates & Job seekers", title: "Job-Ready Program", text: "Intensive training with mock interviews, resume building and placement assistance to land your first job or freelance clients.", list: ["Resume & LinkedIn makeover", "Mock interviews", "Placement & freelance guidance"] },
];

const STEPS = [[BookOpen, "Learn", "Structured course with mentor support"], [Hammer, "Build", "Assignments & a capstone project"], [Briefcase, "Intern", "Work on live agency projects"], [Award, "Get Certified", "Certificate + Letter of Recommendation"], [Rocket, "Get Hired", "Resume, interviews & placement help"]];

const CERTS = [[Award, "Course Completion Certificate", "Issued after completing the course and passing the final project assessment."], [FileBadge, "Internship Certificate", "For students who complete the internship, with details of the projects worked on."], [MailCheck, "Letter of Recommendation", "For top performers — a strong addition to job and higher-study applications."]];

const SCHOOL_MODELS = [[Presentation, "Workshops & Seminars", "1–3 day sessions on AI, coding, careers & cyber safety."], [CalendarDays, "Weekly Skill Classes", "In-timetable or after-school periods through the session."], [Sun, "Summer & Winter Camps", "Short, fun bootcamps with a project showcase."], [Cpu, "Coding & AI Lab Setup", "Lab planning, curriculum and trainer support."], [UsersRound, "Teacher Training", "AI tools, smart content and digital classroom skills."], [Trophy, "Hackathons & Competitions", "Inter-school events that build your school's brand."]];

export default function Training() {
  const [filter, setFilter] = useState("all");

  useEffect(() => {
    document.title = "Training, Certification & Internships | NEXBRIK Skill Academy";
  }, []);

  return (
    <main>
      {/* HERO */}
      <section className="academy-hero" id="top">
        <div className="container hero-grid">
          <div className="reveal">
            <span className="eyebrow">NEXBRIK Skill Academy</span>
            <h1>Learn skills. Build projects. <span className="text-orange">Get job-ready.</span></h1>
            <p className="hero-lead">Practical, industry-focused training by the team that builds real websites, apps and marketing campaigns every day — with certificates, live projects and internships.</p>
            <div className="hero-actions">
              <HashLink to="/training#enroll" className="btn btn-primary">Enroll Now <ArrowRight /></HashLink>
              <HashLink to="/training#school" className="btn btn-ghost-light">School Partnership</HashLink>
            </div>
            <ul className="hero-points">
              <li><BadgeCheck /> Certificate on completion</li>
              <li><BadgeCheck /> Live client projects</li>
              <li><BadgeCheck /> Internship &amp; placement support</li>
            </ul>
          </div>
          <div className="hero-visual-x reveal">
            <div className="hero-photo">
              <img src={img(IMG.trainHero, 1100, 1250)} alt="Trainer guiding students on a computer" fetchpriority="high" />
            </div>
            <div className="float-badge b2"><Award /> Certified programs</div>
            <div className="train-chips">
              <div className="academy-badge"><Code2 /><b>Hands-on learning</b><span>80% practical, 20% theory</span></div>
              <div className="academy-badge"><Briefcase /><b>Real internships</b><span>Live agency projects</span></div>
            </div>
            <div className="float-badge b3"><Sparkles /> AI-first curriculum</div>
          </div>
        </div>
      </section>

      {/* PROGRAMS */}
      <section className="section" id="programs">
        <div className="container">
          <SectionHead eyebrow="Programs" title="A program for every stage" text="From curious school students to final-year graduates — learn what the market actually needs." />
          <div className="grid grid-3">
            {PROGRAMS.map(({ icon: Icon, ...p }, i) => (
              <div className="audience-card has-photo reveal" key={p.title}>
                <div className="aud-photo"><img src={img(IMG.programs[i], 800, 480)} alt={p.title} loading="lazy" /></div>
                <div className={`icon-box${p.cls}`}><Icon /></div>
                <span className="for">{p.for}</span>
                <h3>{p.title}</h3>
                <p>{p.text}</p>
                <ul className="check-list">{p.list.map((l) => <li key={l}><Check /> {l}</li>)}</ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* COURSES */}
      <section className="section section-soft" id="courses">
        <div className="container">
          <SectionHead eyebrow="Courses" title="In-demand courses for today's market" text="Every course includes practical assignments, a final project and a certificate." />
          <div className="course-filter reveal">
            {COURSE_FILTERS.map(([k, l]) => (
              <button key={k} className={`tab-btn${filter === k ? " active" : ""}`} onClick={() => setFilter(k)}>{l}</button>
            ))}
          </div>
          <div className="grid grid-3">
            {COURSES.map(({ icon: Icon, ...c }) => (
              <article className="card course-card" key={c.title} hidden={filter !== "all" && !c.cats.includes(filter)}>
                {c.hot && <span className="hot">Trending</span>}
                <div className="icon-box"><Icon /></div>
                <h3>{c.title}</h3>
                <p>{c.desc}</p>
                <div className="meta"><span><Clock /> {c.dur}</span><span><Signal /> {c.level}</span></div>
              </article>
            ))}
          </div>
          <p className="price-note">Online, offline and on-campus batches available. Contact us for fees and the next batch date.</p>
        </div>
      </section>

      {/* INTERNSHIP */}
      <section className="section" id="internship">
        <div className="container">
          <SectionHead eyebrow="Internship program" title="From classroom to career in 5 steps" text="College students learn with us, then intern on real client work at NEXBRIK TECHNOLOGIES." />
          <div className="timeline">
            {STEPS.map(([Icon, b, s]) => (
              <div className="tl-step reveal" key={b}><div className="tl-dot"><Icon /></div><b>{b}</b><span>{s}</span></div>
            ))}
          </div>
          <div className="cert-split">
            <div className="cert-photo reveal">
              <img src={img(IMG.certificate, 900, 760)} alt="Students receiving their certificates" loading="lazy" />
              <div className="local-tag"><Award /> <span><b>Recognised certification</b>Course, internship &amp; LOR</span></div>
            </div>
            <div className="cert-list">
              {CERTS.map(([Icon, t, d]) => (
                <div className="cert-card reveal" key={t}><div className="icon-box"><Icon /></div><div><h3>{t}</h3><p>{d}</p></div></div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SCHOOLS */}
      <section className="section section-soft" id="school">
        <div className="container">
          <div className="school-box split reveal">
            <div>
              <span className="eyebrow">For schools &amp; colleges</span>
              <h2>Skill-development partnership for your institution</h2>
              <p>We bring future-ready skills to your campus — aligned with NEP 2020's focus on coding, AI and vocational skills. Our trainers handle curriculum, delivery, assessments and certificates.</p>
              <ul className="check-list">
                <li><CheckCircle2 /><div><b>Zero setup hassle</b> — we bring the curriculum, trainers and material</div></li>
                <li><CheckCircle2 /><div><b>Certificates</b> for every participating student</div></li>
                <li><CheckCircle2 /><div><b>Progress reports</b> and a final project showcase for parents</div></li>
                <li><CheckCircle2 /><div><b>Teacher training</b> on AI tools and digital teaching</div></li>
              </ul>
              <div className="hero-actions" style={{ margin: "28px 0 0" }}>
                <HashLink to="/training#enroll" enquiry="School / College Partnership" className="btn btn-primary">Request a School Visit</HashLink>
                <a href={waLink("Hi NEXBRIK TECHNOLOGIES, I'm from a school and would like to know about your skill-development program.")} target="_blank" rel="noopener" className="btn btn-wa">WhatsApp Us</a>
              </div>
            </div>
            <div>
            <div className="school-photo"><img src={img(IMG.school, 1000, 520)} alt="Classroom full of students learning" loading="lazy" /></div>
            <div className="school-models">
              {SCHOOL_MODELS.map(([Icon, b, s]) => (
                <div className="school-model" key={b}><b><Icon /> {b}</b><span>{s}</span></div>
              ))}
            </div>
            </div>
          </div>
        </div>
      </section>

      {/* WHY */}
      <section className="section section-dark section-black">
        <div className="container">
          <SectionHead eyebrow="Why learn with us" title="Learn from people who do the work" />
          <div className="why-grid">
            {[[Building2, "Backed by an agency", "Our trainers work on real client projects every day."], [Hammer, "Project-based", "Build a portfolio, not just notes."], [Users, "Small batches", "Personal attention and doubt support."], [Target, "Career-focused", "Resume, interview and placement guidance."]].map(([Icon, b, s]) => (
              <div className="why-item reveal" key={b}><Icon /><b>{b}</b><span>{s}</span></div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section" id="faq">
        <div className="container">
          <SectionHead eyebrow="FAQ" title="Questions students & parents ask" />
          <Faq items={TRAINING_FAQ} />
        </div>
      </section>

      {/* ENROLL */}
      <section className="section section-soft" id="enroll">
        <div className="container">
          <SectionHead eyebrow="Enroll / Enquire" title="Start your learning journey" text="Fill the form and our counsellor will call you within 24 hours." />
          <div className="contact-grid">
            <aside className="contact-info reveal">
              <h3>Talk to a counsellor</h3>
              <p>Free career counselling for students and parents.</p>
              <div className="contact-line"><div className="ic"><Phone /></div><div><small>Call</small><a href={SITE.phoneHref}>{SITE.phone}</a></div></div>
              <div className="contact-line"><div className="ic"><MessageCircle /></div><div><small>WhatsApp</small><a href={waLink("Hi NEXBRIK Skill Academy, I want to know about your courses and internships.")} target="_blank" rel="noopener">Chat instantly</a></div></div>
              <div className="contact-line"><div className="ic"><Mail /></div><div><small>Training &amp; internships</small><a href={`mailto:${SITE.emails.hr}`}>{SITE.emails.hr}</a></div></div>
              <div className="contact-line"><div className="ic"><Mail /></div><div><small>General enquiries</small><a href={`mailto:${SITE.emails.hello}`}>{SITE.emails.hello}</a></div></div>
            </aside>
            <LeadForm variant="training" formName="Training Enquiry" interests={TRAINING_INTERESTS} />
          </div>
        </div>
      </section>
    </main>
  );
}
