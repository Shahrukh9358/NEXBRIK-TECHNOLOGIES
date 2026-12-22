import {
  ShieldCheck, Target, Lightbulb, BadgeCheck, Eye, TrendingUp,
  Users, ReceiptIndianRupee, Lock, KeyRound, BarChart3, LifeBuoy,
} from "lucide-react";

// ===== About page (/about) — saara text yahin se badlein =====

export const ABOUT_HERO = {
  title: "We are NEXBRIK TECHNOLOGIES",
  text: "A software development and digital marketing company helping businesses turn ideas into products, customers and measurable growth.",
};

export const WHO_WE_ARE = [
  "NEXBRIK TECHNOLOGIES is one accountable partner for software and digital marketing. We design and build websites, apps and custom software, then help them grow with marketing, content and automation — all under one roof.",
  "We work with startups, local businesses, growing brands and institutions. Whether you need your first website, a scalable SaaS product or a steady flow of enquiries, you deal with one team and one point of contact — from planning to launch and support.",
];

export const MISSION =
  "To make modern technology and digital growth simple, affordable and accountable for every business we work with — with clear communication, fair pricing and work that delivers results.";

export const VISION =
  "To be the partner businesses trust first when they want to build and grow in the digital world — known for honest work, reliable delivery and results that last.";

export const VALUES = [
  [ShieldCheck, "Integrity", "We say what we will do, do what we say, and never hide costs or problems."],
  [Target, "Ownership", "We treat every project as our own and stay accountable for the outcome, not just the task."],
  [Lightbulb, "Innovation", "We keep learning and apply modern tools and AI where they genuinely help our clients."],
  [BadgeCheck, "Quality", "Clean code, thoughtful design and careful testing go into everything we deliver."],
  [Eye, "Transparency", "Clear quotations, regular updates and reports you can actually understand."],
  [TrendingUp, "Growth", "We measure our success by how much our clients grow with us."],
];

export const WHAT_WE_DO = [
  { key: "tech", title: "Technology", text: "Websites, mobile apps, SaaS, e-commerce, AI automation and cloud — engineered to be fast, secure and scalable.", to: "/#services", cta: "Explore services" },
  { key: "growth", title: "Digital Growth", text: "Social media, performance ads, SEO, Google Business Profile and influencer marketing that bring real enquiries.", to: "/#svc-smm", cta: "See marketing services" },
  { key: "ai", title: "AI & Automation", text: "WhatsApp chatbots, workflow automation and smart dashboards that save time and answer customers faster.", to: "/#svc-ai", cta: "Explore AI solutions" },
];

export const WHY_US = [
  [Users, "One team for tech & marketing", "No juggling separate vendors — development, design and marketing work together."],
  [ReceiptIndianRupee, "Clear, fixed quotations", "You know the scope, timeline and cost before work begins. No hidden charges."],
  [Lock, "NDA & confidentiality", "Your ideas, data and business information stay private. We sign an NDA on request."],
  [KeyRound, "You own the code & accounts", "Source code, domains, ad accounts and social pages are registered in your name."],
  [BarChart3, "Monthly reporting", "Simple reports on what was done, what it achieved and what comes next."],
  [LifeBuoy, "Support after launch", "We stay with you after go-live for fixes, updates, hosting and improvements."],
];

/*
 * Founder's message — the section shows on /about only when BOTH `name` and `message` are filled in.
 * How to fill:
 *   photo:       put the photo in public/images/ (e.g. public/images/founder.jpg) and write "/images/founder.jpg".
 *                Leave "" to show initials instead of a photo.
 *   name:        full name, e.g. "Firstname Lastname"
 *   designation: e.g. "Founder & CEO"
 *   message:     one or more paragraphs; separate paragraphs with a blank line ("\n\n").
 */
export const FOUNDER = {
  photo: "",
  name: "",
  designation: "",
  message: "",
};
