import {
  Store, ShoppingBag, Stethoscope, School, Building2, Utensils, Hotel, Factory, Scissors, Dumbbell, Gem,
  Rocket, Coffee, Code2, Layers, ShoppingCart, LayoutTemplate, FolderOpen, Cloud, Users, Workflow, TrendingUp,
  AppWindow, Infinity, BarChart3, Database, Cable, Sparkles, Bot, Box, Glasses, FileCode2, Coins, Cpu, PenTool,
} from "lucide-react";

// What we offer, by type. Do not write these as finished projects unless they are.
export const TICKER = [
  ["Local business", "Google Maps profile and social media, managed every month"],
  ["E-commerce", "Your own Shopify store, with Amazon, Flipkart and Meesho support"],
  ["Marketplaces", "Listings, orders and ads for Amazon, Flipkart, Meesho and Etsy"],
  ["Software", "Billing, stock and CRM systems for small and mid-size businesses"],
  ["Education", "School ERP, admission websites and parent apps"],
  ["Startups", "First app version, ready for Play Store and App Store"],
  ["AI automation", "WhatsApp assistants that answer common questions day and night"],
  ["Ads", "Google and Meta campaigns with call and form tracking"],
];

// [icon, name, short text, service key opened on click, true = shown in the "We also work for" row]
export const INDUSTRIES = [
  [Store, "Retail & Showrooms", "Footfall, catalogs & offers", "seo"],
  [ShoppingBag, "E-commerce & D2C", "Stores, marketplaces & ads", "ecom"],
  [Stethoscope, "Healthcare & Clinics", "Appointments & local reach", "web"],
  [School, "Education", "Schools, coaching & ERP", "saas"],
  [Building2, "Real Estate", "Lead gen & property listings", "leads"],
  [Utensils, "Restaurants & Cafés", "Maps, reels & online orders", "smm"],
  [Hotel, "Hospitality & Travel", "Bookings & reviews", "web", true],
  [Factory, "Manufacturing", "B2B leads, ERP & catalogs", "bespoke"],
  [Scissors, "Salons & Wellness", "Bookings & social presence", "smm", true],
  [Dumbbell, "Fitness & Gyms", "Memberships & community", "leads", true],
  [Gem, "Jewellery & Fashion", "Shoots, catalogs & influencers", "video", true],
  [Rocket, "Startups", "MVPs, SaaS & go-to-market", "app"],
];

// [name, logo, tile colour]. Logo = id in public/tech-logos.svg (from Simple Icons, CC0), or a general icon where no free logo exists.
export const TECH = [
  ["Frontend", [["HTML5", "html5", "#e34f26"], ["JavaScript", "javascript", "#b8890f"], ["TypeScript", "typescript", "#3178c6"], ["React", "react", "#0b87a3"], ["Next.js", "nextdotjs", "#111"], ["Angular", "angular", "#dd0031"], ["Tailwind CSS", "tailwindcss", "#0891b2"], ["Progressive Web Apps", "pwa", "#5a0fc8"]]],
  ["Backend & Full Stack", [["Node.js", "nodedotjs", "#3c873a"], ["Express", "express", "#333"], ["Python", "python", "#3776ab"], ["Django", "django", "#0c4b33"], ["PHP", "php", "#777bb4"], ["Laravel", "laravel", "#e0412f"], ["Symfony", "symfony", "#111"], ["Java", Coffee, "#c74634"], [".NET", "dotnet", "#512bd4"], ["C#", Code2, "#68217a"], ["Ruby on Rails", "rubyonrails", "#cc0000"], ["Go (Golang)", "go", "#007d9c"], ["MERN Stack", Layers, "#3c873a"], ["MEAN Stack", Layers, "#dd0031"], ["REST & GraphQL", "graphql", "#c2268f"]]],
  ["Mobile Apps", [["Android", "android", "#2e9e5b"], ["iOS", "ios", "#111"], ["Flutter", "flutter", "#0468d7"], ["React Native", "react", "#0b87a3"], ["Kotlin", "kotlin", "#7f52ff"], ["Swift", "swift", "#e0452c"], ["Xamarin / .NET MAUI", "dotnet", "#3498db"], ["Firebase", "firebase", "#d97706"]]],
  ["E-commerce", [["Shopify", "shopify", "#5e8e3e"], ["WooCommerce", "woocommerce", "#7f54b3"], ["Magento", ShoppingCart, "#e0602a"], ["Adobe Commerce", ShoppingCart, "#eb1000"], ["BigCommerce", "bigcommerce", "#121118"]]],
  ["CMS", [["WordPress", "wordpress", "#21759b"], ["Drupal", "drupal", "#0678be"], ["Joomla", "joomla", "#5091cd"], ["Webflow", "webflow", "#4353ff"], ["Wix", "wix", "#111"], ["Craft CMS", "craftcms", "#e5422b"], ["Umbraco", "umbraco", "#3544b1"], ["Sitecore", "sitecore", "#eb1f1f"], ["Sitefinity", LayoutTemplate, "#00805a"], ["Adobe Experience Manager", LayoutTemplate, "#eb1000"], ["SharePoint", FolderOpen, "#038387"], ["Acquia", Cloud, "#1477b8"], ["Pantheon", "pantheon", "#5f41e5"]]],
  ["CRM & Business Apps", [["Salesforce", Users, "#0088c7"], ["HubSpot", "hubspot", "#e8623f"], ["Zoho CRM", "zoho", "#e42527"], ["Zoho Creator", "zoho", "#089949"], ["Microsoft Dynamics 365", Building2, "#0b53ce"], ["ServiceNow", Workflow, "#2f7d4f"], ["Odoo", "odoo", "#714b67"], ["GoHighLevel", TrendingUp, "#155eef"], ["Power Apps", AppWindow, "#742774"]]],
  ["Cloud & DevOps", [["AWS", Cloud, "#d97b00"], ["Microsoft Azure", Cloud, "#0078d4"], ["Google Cloud", "googlecloud", "#4285f4"], ["Docker", "docker", "#1d7fd0"], ["DevOps & CI/CD", Infinity, "#0b1f3f"]]],
  ["Data & Analytics", [["MySQL", "mysql", "#00758f"], ["PostgreSQL", "postgresql", "#336791"], ["MongoDB", "mongodb", "#3f9142"], ["Power BI", BarChart3, "#b8890f"], ["Microsoft Fabric", Database, "#117865"], ["Azure Data Factory", Cable, "#0078d4"], ["Databricks", "databricks", "#e8371f"]]],
  ["AI & Automation", [["OpenAI", Sparkles, "#0e8a6d"], ["Claude", "claude", "#c4623f"], ["Gemini", "googlegemini", "#4285f4"], ["LangChain", "langchain", "#1c3c3c"], ["Agentic AI", Bot, "#6d28d9"], ["n8n", "n8n", "#d93f61"], ["Zapier", "zapier", "#e64500"]]],
  ["Games, AR/VR & Web3", [["Unity", "unity", "#222"], ["Unreal Engine", "unrealengine", "#0e1128"], ["3D Development", Box, "#e0602a"], ["AR / VR", Glasses, "#7c3aed"], ["Smart Contracts", FileCode2, "#3c3c3d"], ["NFT Marketplaces", Gem, "#1868b7"], ["Token Development", Coins, "#b45309"], ["IoT", Cpu, "#0f766e"]]],
  ["Marketing", [["Google Ads", "googleads", "#4285f4"], ["Meta Ads", "meta", "#0866ff"], ["Google Analytics 4", "googleanalytics", "#d96b00"], ["Search Console", "googlesearchconsole", "#458cf5"], ["Semrush", "semrush", "#e85a26"], ["Canva", PenTool, "#0097a7"]]],
];

// Monthly marketing levels, shown on the Social Media Marketing page
export const LEVELS = ["Digital Presence", "Business Growth", "Premium Scale"];
export const COMPARE = [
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
  ["Build & Create", "Development, content and campaigns, shared with you for review at every milestone."],
  ["Launch & Optimize", "Go live with tracking in place, then improve continuously based on real data."],
  ["Support & Grow", "Monthly reports, maintenance and review calls to keep growing together."],
];

export const FAQ = [
  ["How much does a website, app or software cost?", "It depends on pages, features and integrations. Share your requirement through the form or WhatsApp and we'll send a clear, fixed quotation — usually within 24 hours."],
  ["How long does a project take?", "A business website typically takes 1–3 weeks, an e-commerce store 2–4 weeks, and apps or custom software 1–4 months depending on scope. You get a timeline in the proposal."],
  ["Is the ad budget included in the monthly plan?", "No. The plan fee covers strategy and campaign management. Ad spend on Google, Meta or YouTube is paid directly by you, and every budget change needs your approval."],
  ["Do I own my website, app code and accounts?", "Yes. Your domain, website, source code (after full payment), social and ad accounts always stay in your name and ownership."],
  ["Do you provide support after launch?", "Yes. Maintenance, updates, hosting and support plans are available for every website, app and software we build. Existing clients can write to our support team anytime."],
  ["Do you guarantee leads or sales?", "No honest agency can guarantee exact results. They depend on competition, budget, product and pricing. What we do promise is a clear process, regular work and honest reports."],
];
