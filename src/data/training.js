import {
  Code2, Brain, BarChart3, Table2, Terminal, Smartphone, Binary, Cloud, ShieldCheck,
  Megaphone, Palette, Clapperboard, PenTool, Puzzle, Bot, Monitor, Mic, Laptop,
} from "lucide-react";

export const COURSE_FILTERS = [
  ["all", "All Courses"], ["school", "For School"], ["college", "For College"],
  ["dev", "Development"], ["ai", "AI & Data"], ["marketing", "Marketing & Design"],
];

// cats: school | college | dev | ai | marketing
export const COURSES = [
  { icon: Code2, title: "Full Stack Web Development", hot: true, cats: ["college", "dev"], dur: "4–6 months", level: "Beginner → Pro", desc: "HTML, CSS, JavaScript, React, Node.js, Express, MongoDB — build and deploy complete web apps." },
  { icon: Brain, title: "Generative AI & Prompt Engineering", hot: true, cats: ["college", "ai"], dur: "1–2 months", level: "All levels", desc: "ChatGPT, Claude, Gemini, AI image/video tools, building AI apps and automations for real work." },
  { icon: BarChart3, title: "Data Science & Machine Learning", cats: ["college", "ai"], dur: "4–6 months", level: "Intermediate", desc: "Python, Pandas, statistics, ML models and real datasets — from analysis to prediction." },
  { icon: Table2, title: "Data Analytics — Excel, SQL & Power BI", cats: ["college", "ai", "school"], dur: "2–3 months", level: "Beginner", desc: "Advanced Excel, SQL queries and interactive Power BI dashboards that every company needs." },
  { icon: Terminal, title: "Python Programming", cats: ["college", "school", "dev"], dur: "1–2 months", level: "Beginner", desc: "The most in-demand first language — logic, problem solving, automation scripts and mini projects." },
  { icon: Smartphone, title: "App Development (Flutter)", cats: ["college", "dev"], dur: "3–4 months", level: "Intermediate", desc: "Build Android & iOS apps from one codebase with Firebase backend and Play Store publishing." },
  { icon: Binary, title: "DSA with Java / C++", cats: ["college", "dev"], dur: "3–4 months", level: "Intermediate", desc: "Data structures, algorithms and coding interview preparation for product-company placements." },
  { icon: Cloud, title: "Cloud & DevOps", cats: ["college", "dev"], dur: "2–3 months", level: "Intermediate", desc: "AWS basics, Linux, Git, Docker, CI/CD and deployment — the skills behind every live product." },
  { icon: ShieldCheck, title: "Cyber Security Fundamentals", cats: ["college", "dev"], dur: "2–3 months", level: "Beginner", desc: "Networking, ethical hacking basics, web security and how to stay safe online." },
  { icon: Megaphone, title: "Digital Marketing (with AI)", hot: true, cats: ["college", "marketing"], dur: "2–3 months", level: "Beginner", desc: "SEO, social media, Google & Meta Ads, GMB, analytics and AI tools — taught by working marketers." },
  { icon: Palette, title: "Graphic Design — Canva & Photoshop", cats: ["college", "school", "marketing"], dur: "1–2 months", level: "Beginner", desc: "Social posts, posters, logos and brand creatives with Canva, Photoshop and Illustrator." },
  { icon: Clapperboard, title: "Video Editing & Content Creation", cats: ["college", "school", "marketing"], dur: "1–2 months", level: "Beginner", desc: "Reels, YouTube videos and shorts with Premiere Pro, CapCut and AI video tools." },
  { icon: PenTool, title: "UI / UX Design (Figma)", cats: ["college", "marketing", "dev"], dur: "2–3 months", level: "Beginner", desc: "User research, wireframes, design systems and prototypes for apps and websites." },
  { icon: Puzzle, title: "Coding for Kids (Scratch → Python)", cats: ["school"], dur: "2–3 months", level: "Class 6–10", desc: "Games, animations and logic building — the perfect first step into programming." },
  { icon: Bot, title: "AI & Robotics Basics", cats: ["school", "ai"], dur: "1–2 months", level: "Class 6–12", desc: "What AI is, how robots sense and think, with simple hands-on Arduino-style projects." },
  { icon: Monitor, title: "Computer Fundamentals & MS Office", cats: ["school"], dur: "1–2 months", level: "Class 6–12", desc: "Computer basics, typing, Word, Excel, PowerPoint, internet safety and Google Workspace." },
  { icon: Mic, title: "Communication & Interview Skills", cats: ["school", "college"], dur: "1 month", level: "All levels", desc: "Spoken English, presentation, group discussion, resume writing and interview confidence." },
  { icon: Laptop, title: "Freelancing & Personal Branding", cats: ["college", "marketing"], dur: "1 month", level: "All levels", desc: "Find clients on Fiverr, Upwork & LinkedIn, price your work and build an online brand." },
];

export const TRAINING_INTERESTS = [
  ...COURSES.map((c) => c.title),
  "Internship Program",
  "School / College Partnership",
  "Not sure — need counselling",
];

export const TRAINING_FAQ = [
  ["Do I need prior knowledge to join?", "No. Most courses start from the basics. For advanced courses we'll suggest the right starting point after a short counselling call."],
  ["Will I get a certificate?", "Yes. Every student who completes the course and final project receives a course completion certificate. Internship students also receive an internship certificate, and top performers get a Letter of Recommendation."],
  ["Is the internship paid or unpaid?", "It depends on the program and your performance. Details are shared during counselling before you enroll."],
  ["Are classes online or offline?", "Both. We run offline batches, live online classes and on-campus programs for schools and colleges."],
  ["Do you guarantee a job?", "We provide placement assistance — resume building, mock interviews and referrals — but final selection depends on the student's skills and the interview."],
  ["How can our school partner with you?", "Fill the form below choosing \"School / College Partnership\" or WhatsApp us. We'll schedule a visit and a free demo session for your students."],
];
