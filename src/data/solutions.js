import { Store, ShoppingBag, Stethoscope, School, Utensils, Building2, Factory, Rocket } from "lucide-react";

/**
 * "Solutions" on the homepage + Solutions menu: which services fit which kind of business.
 * key → the card's address is "/#sol-<key>". services → keys from services.js.
 */
export const SOLUTIONS = [
  { key: "local", icon: Store, title: "Shops & showrooms", need: "People nearby search on Google before they visit.",
    setup: ["Google Business Profile and Maps", "Catalogue website with WhatsApp", "Festival and offer campaigns"], services: ["seo", "web", "smm"] },
  { key: "ecommerce", icon: ShoppingBag, title: "Online sellers", need: "Orders come from many places and stock goes out of step.",
    setup: ["Your own online store", "Amazon, Flipkart, Meesho and Etsy accounts", "Product photos and ads"], services: ["ecom", "market", "ads"] },
  { key: "clinic", icon: Stethoscope, title: "Clinics & doctors", need: "The phone keeps ringing for timings and appointments.",
    setup: ["Website with appointment requests", "WhatsApp replies for common questions", "Google profile with correct timings"], services: ["web", "ai", "seo"] },
  { key: "education", icon: School, title: "Schools & coaching", need: "Fees, attendance and admissions sit in separate registers.",
    setup: ["School ERP for fees and attendance", "Admission enquiry website", "Parent updates on mobile"], services: ["saas", "web", "leads"] },
  { key: "food", icon: Utensils, title: "Restaurants & cafés", need: "Guests want the menu, photos and location in one tap.",
    setup: ["Phone-friendly menu page", "Reels and food photography", "Maps profile and review replies"], services: ["smm", "video", "seo"] },
  { key: "realestate", icon: Building2, title: "Real estate", need: "Enquiries arrive daily, but follow-up gets missed.",
    setup: ["Property listing website", "Ads with enquiry forms", "CRM with follow-up reminders"], services: ["leads", "crm", "web"] },
  { key: "manufacturing", icon: Factory, title: "Manufacturers", need: "Quotations, stock and dispatch run on Excel and calls.",
    setup: ["Stock, order and billing software", "Product catalogue website", "Tally and software integration"], services: ["bespoke", "integration", "web"] },
  { key: "startup", icon: Rocket, title: "Startups", need: "You need a first version quickly, without wasting budget.",
    setup: ["Clickable design before coding", "First version of the app or SaaS", "Cloud hosting that can grow"], services: ["app", "saas", "cloud"] },
];
