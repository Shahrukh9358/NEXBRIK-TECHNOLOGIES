import {
  ShieldCheck, Target, Lightbulb, BadgeCheck, Eye, TrendingUp,
  Users, ReceiptIndianRupee, Lock, KeyRound, BarChart3, LifeBuoy,
} from "lucide-react";
import { servicePath } from "./services";

// ===== About page (/about) — saara text yahin se badlein =====

export const ABOUT_HERO = {
  title: "We are NEXBRIK TECHNOLOGIES",
  text: "A software development and digital marketing company for shops, clinics, schools, brands and startups in India.",
};

export const WHO_WE_ARE = [
  "We build websites, apps and business software, and we also run the marketing that brings people to them. You do not have to explain your business twice to two different companies.",
  "Before any work starts, you get the scope, timeline and cost in writing. You talk to one person from the first call to support after launch.",
];

export const MISSION =
  "To help local businesses use websites, software and online marketing without confusing words, unclear bills or being left alone after launch.";

export const VISION =
  "To be the first call when a local business owner wants to sell, manage or grow online.";

export const VALUES = [
  [ShieldCheck, "We say no when needed", "If you do not need a service, or we are not the right people for it, we tell you."],
  [Target, "One person is responsible", "You always know who to call about your project."],
  [Lightbulb, "Simple before clever", "We suggest the smallest setup that solves the problem. You can add more later."],
  [BadgeCheck, "Tested before handover", "We check your website or app on phone and laptop before you see it as finished."],
  [Eye, "Problems are shared early", "If something is late or not working, you hear it from us first."],
  [TrendingUp, "No promised numbers", "We do not guarantee sales or rankings. We show what was done and what changed."],
];

export const WHAT_WE_DO = [
  { key: "tech", title: "Technology", text: "Websites, mobile apps, SaaS, e-commerce, AI automation and cloud, planned around how you work.", to: "/services", cta: "Explore services" },
  { key: "growth", title: "Digital Growth", text: "Social media, performance ads, SEO, Google Business Profile and influencer marketing, with clear reports.", to: servicePath("smm"), cta: "See marketing services" },
  { key: "ai", title: "AI & Automation", text: "WhatsApp chatbots, workflow automation and smart dashboards that save time and answer customers faster.", to: servicePath("ai"), cta: "Explore AI solutions" },
];

export const WHY_US = [
  [Users, "One team for tech & marketing", "No juggling separate vendors. Development, design and marketing work together."],
  [ReceiptIndianRupee, "Clear, fixed quotations", "You know the scope, timeline and cost before work begins. No hidden charges."],
  [Lock, "NDA & confidentiality", "Your ideas, data and business information stay private. We sign an NDA on request."],
  [KeyRound, "You own the code & accounts", "Domains, ad accounts and social pages stay in your name, and the source code is yours after full payment."],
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
