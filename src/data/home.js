import {
  Store, ShoppingBag, Stethoscope, School, Building2, Utensils, Hotel, Factory,
  Scissors, Dumbbell, Gem, Rocket,
} from "lucide-react";

export const TICKER = [
  ["Local Business", "Google Maps ranking + social media management for shops & clinics"],
  ["E-commerce", "Shopify store with Amazon, Flipkart & Meesho account handling"],
  ["Marketplaces", "Amazon, Flipkart, Meesho & Etsy seller accounts managed end-to-end"],
  ["SaaS", "Billing, inventory & CRM software built for Indian SMEs"],
  ["Education", "School ERP, websites and management apps"],
  ["Startups", "MVP mobile apps launched on Play Store & App Store"],
  ["AI Automation", "WhatsApp chatbots that reply, qualify and book leads 24/7"],
  ["Performance Ads", "Google & Meta campaigns with full conversion tracking"],
];

export const INDUSTRIES = [
  [Store, "Retail & Showrooms", "Footfall, catalogs & offers"],
  [ShoppingBag, "E-commerce & D2C", "Stores, marketplaces & ads"],
  [Stethoscope, "Healthcare & Clinics", "Appointments & local reach"],
  [School, "Education", "Schools, coaching & ERP"],
  [Building2, "Real Estate", "Lead gen & property listings"],
  [Utensils, "Restaurants & Cafés", "Maps, reels & online orders"],
  [Hotel, "Hospitality & Travel", "Bookings & reviews"],
  [Factory, "Manufacturing", "B2B leads, ERP & catalogs"],
  [Scissors, "Salons & Wellness", "Bookings & social presence"],
  [Dumbbell, "Fitness & Gyms", "Memberships & community"],
  [Gem, "Jewellery & Fashion", "Shoots, catalogs & influencers"],
  [Rocket, "Startups", "MVPs, SaaS & go-to-market"],
];

export const TECH = [
  ["Frontend", [["HTML5", "H5", "#e34f26"], ["JavaScript", "JS", "#b8890f"], ["TypeScript", "TS", "#3178c6"], ["React", "Re", "#0b87a3"], ["Next.js", "N", "#111"], ["Angular", "Ng", "#dd0031"], ["Tailwind CSS", "Tw", "#0891b2"], ["Progressive Web Apps", "PWA", "#5a0fc8"]]],
  ["Backend & Full Stack", [["Node.js", "No", "#3c873a"], ["Express", "Ex", "#333"], ["Python", "Py", "#3776ab"], ["Django", "Dj", "#0c4b33"], ["PHP", "PHP", "#777bb4"], ["Laravel", "La", "#e0412f"], ["Symfony", "Sf", "#111"], ["Java", "Jv", "#c74634"], [".NET", ".N", "#512bd4"], ["C#", "C#", "#68217a"], ["Ruby on Rails", "RoR", "#cc0000"], ["Go (Golang)", "Go", "#007d9c"], ["MERN Stack", "ME", "#3c873a"], ["MEAN Stack", "MN", "#dd0031"], ["REST & GraphQL", "API", "#c2268f"]]],
  ["Mobile Apps", [["Android", "An", "#2e9e5b"], ["iOS", "iOS", "#111"], ["Flutter", "Fl", "#0468d7"], ["React Native", "RN", "#0b87a3"], ["Kotlin", "Kt", "#7f52ff"], ["Swift", "Sw", "#e0452c"], ["Xamarin / .NET MAUI", "Xa", "#3498db"], ["Firebase", "Fb", "#d97706"]]],
  ["E-commerce", [["Shopify", "Sh", "#5e8e3e"], ["WooCommerce", "Wo", "#7f54b3"], ["Magento", "Ma", "#e0602a"], ["Adobe Commerce", "AC", "#eb1000"], ["BigCommerce", "BC", "#121118"]]],
  ["CMS", [["WordPress", "WP", "#21759b"], ["Drupal", "Dr", "#0678be"], ["Joomla", "Jo", "#5091cd"], ["Webflow", "Wf", "#4353ff"], ["Wix", "Wx", "#111"], ["Craft CMS", "Cr", "#e5422b"], ["Umbraco", "Um", "#3544b1"], ["Sitecore", "Si", "#eb1f1f"], ["Sitefinity", "Sy", "#00805a"], ["Adobe Experience Manager", "AEM", "#eb1000"], ["SharePoint", "SP", "#038387"], ["Acquia", "Aq", "#1477b8"], ["Pantheon", "Pa", "#5f41e5"]]],
  ["CRM & Business Apps", [["Salesforce", "SF", "#0088c7"], ["HubSpot", "HS", "#e8623f"], ["Zoho CRM", "Zo", "#e42527"], ["Zoho Creator", "ZC", "#089949"], ["Microsoft Dynamics 365", "D365", "#0b53ce"], ["ServiceNow", "SN", "#2f7d4f"], ["Odoo", "Od", "#714b67"], ["GoHighLevel", "GHL", "#155eef"], ["Power Apps", "PA", "#742774"]]],
  ["Cloud & DevOps", [["AWS", "AWS", "#d97b00"], ["Microsoft Azure", "Az", "#0078d4"], ["Google Cloud", "GC", "#4285f4"], ["Docker", "Dk", "#1d7fd0"], ["DevOps & CI/CD", "CI", "#0b1f3f"]]],
  ["Data & Analytics", [["MySQL", "My", "#00758f"], ["PostgreSQL", "Pg", "#336791"], ["MongoDB", "Mo", "#3f9142"], ["Power BI", "BI", "#b8890f"], ["Microsoft Fabric", "MF", "#117865"], ["Azure Data Factory", "ADF", "#0078d4"], ["Databricks", "Db", "#e8371f"]]],
  ["AI & Automation", [["OpenAI", "AI", "#0e8a6d"], ["Claude", "Cl", "#c4623f"], ["Gemini", "Ge", "#4285f4"], ["LangChain", "LC", "#1c3c3c"], ["Agentic AI", "AG", "#6d28d9"], ["n8n", "n8n", "#d93f61"], ["Zapier", "Za", "#e64500"]]],
  ["Games, AR/VR & Web3", [["Unity", "Un", "#222"], ["Unreal Engine", "UE", "#0e1128"], ["3D Development", "3D", "#e0602a"], ["AR / VR", "XR", "#7c3aed"], ["Smart Contracts", "SC", "#3c3c3d"], ["NFT Marketplaces", "NFT", "#1868b7"], ["Token Development", "Tk", "#b45309"], ["IoT", "IoT", "#0f766e"]]],
  ["Marketing", [["Google Ads", "GA", "#4285f4"], ["Meta Ads", "Me", "#0866ff"], ["Google Analytics 4", "G4", "#d96b00"], ["Search Console", "GS", "#458cf5"], ["Semrush", "Se", "#e85a26"], ["Canva", "Ca", "#0097a7"]]],
];

export const PLANS = [
  { no: "Plan 01", name: "Digital Presence", price: "₹25,000", tagline: "Look Professional • Stay Active • Get Found",
    items: ["Instagram + Facebook", "15 posts/designs & 15 stories per month", "8 AI videos or 4 custom reels", "Google Business Profile setup & optimization", "Basic SEO & keyword research", "1 product shoot per month", "Existing website support", "Monthly performance report"],
    best: "Startups & small businesses building their online presence.", cta: "Choose Plan", btn: "btn-outline" },
  { no: "Plan 02", name: "Business Growth", price: "₹35,000", tagline: "Reach More • Generate Leads • Acquire Customers", featured: true,
    items: ["Instagram + Facebook + LinkedIn", "20 posts/designs & 20 stories per month", "12 AI reels or 6 custom reels", "Google Ads + Meta Ads management", "Local SEO + Social SEO", "5-page business website included", "Lead tracking & WhatsApp workflow", "2 product shoots + monthly KPI report"],
    best: "Businesses that want enquiries, a website and new customers.", cta: "Choose Plan", btn: "btn-primary" },
  { no: "Plan 03", name: "Premium Scale", price: "₹50K–1L+", tagline: "Build Authority • Convert More • Scale Your Business",
    items: ["Instagram, Facebook, YouTube & LinkedIn", "20–25 posts & 20–25 stories per month", "15–20 AI videos or 12 custom reels", "Advanced Google, Meta & YouTube Ads", "Lead funnels, CRM & KPI dashboard", "4 product/brand shoots per month", "Fortnightly strategy reviews", "Dedicated account manager"],
    best: "Established brands, manufacturers & premium businesses.", cta: "Get Custom Quote", btn: "btn-dark" },
];

export const COMPARE = [
  ["Monthly fee", "₹25,000", "₹35,000", "₹50,000–₹1,00,000+"],
  ["Social platforms", "Instagram + Facebook", "+ LinkedIn", "+ LinkedIn + YouTube"],
  ["Posts / month", "15", "20", "20–25"],
  ["AI videos or custom reels", "8 or 4", "12 or 6", "15–20 or 12"],
  ["Carousels / month", "2", "4", "8–10"],
  ["Stories / month", "15", "20", "20–25"],
  ["Community management", "Basic", "Included", "Premium"],
  ["Google Business Profile & Maps", "Setup & support", "Optimization", "Advanced optimization"],
  ["SEO", "Basic", "Local + Social SEO", "Advanced Local + Social"],
  ["Google & Meta Ads", "—", "Campaign management", "Advanced management"],
  ["YouTube Ads", "—", "—", "As per tier"],
  ["Lead tracking", "Optional add-on", "Included", "Advanced"],
  ["WhatsApp workflow", "—", "Included", "Customized"],
  ["Website", "Existing site support", "5-page website", "Conversion optimization / custom"],
  ["Product shoots / month", "1", "2", "4"],
  ["Reporting", "Monthly", "Monthly KPI report", "Advanced + fortnightly reviews"],
  ["Account management", "Standard", "Standard", "Dedicated"],
];

export const PROCESS = [
  ["Free Consultation", "We understand your business, audience, goals and challenges, and suggest the right solution."],
  ["Proposal & Agreement", "Scope, deliverables, timelines and cost are documented clearly before work begins."],
  ["Design & Strategy", "Wireframes, content plans, competitor research and a roadmap you approve."],
  ["Build & Create", "Development, content and campaigns — shared with you for review at every milestone."],
  ["Launch & Optimize", "Go live with tracking in place, then improve continuously based on real data."],
  ["Support & Grow", "Monthly reports, maintenance and review calls to keep growing together."],
];

export const FAQ = [
  ["How much does a website, app or software cost?", "It depends on pages, features and integrations. Share your requirement through the form or WhatsApp and we'll send a clear, fixed quotation — usually within 24 hours."],
  ["How long does a project take?", "A business website typically takes 1–3 weeks, an e-commerce store 2–4 weeks, and apps or custom software 1–4 months depending on scope. You get a timeline in the proposal."],
  ["Is the ad budget included in the monthly plan?", "No. The plan fee covers strategy and campaign management. Ad spend on Google, Meta or YouTube is paid directly by you, and every budget change needs your approval."],
  ["Do I own my website, app code and accounts?", "Yes. Your domain, website, source code (after full payment), social and ad accounts always stay in your name and ownership."],
  ["Do you provide support after launch?", "Yes — maintenance, updates, hosting and support plans are available for every website, app and software we build. Existing clients can write to our support team anytime."],
  ["Do you guarantee leads or sales?", "No honest agency can guarantee exact results — they depend on competition, budget, product and pricing. What we guarantee is a professional process, consistent work and transparent reporting."],
];
