/**
 * "Our Work" page (/work) and the preview on the homepage.
 * demo: true  → shows the "Demo project" label. These are designs we made to show our approach, not client work.
 * Asli project jodne ke liye: naya object banayein, demo: false rakhein, aur `image` me screenshot ka path likhein
 * (jaise "/images/work/abc.jpg", file public/images/work/ me). Client ki permission zaroor lein.
 */
export const WORK = [
  { key: "clinic", mock: "clinic", demo: true, type: "Website", title: "Dental clinic website",
    text: "A calm, simple site where patients see timings, meet the doctor and request a visit from the phone.",
    problem: "Most calls to a clinic ask the same things: timings, address and whether the doctor is free. Reception spends the day repeating answers.",
    idea: "We put timings, directions and visit requests on the first screen. A patient does not have to search the site for them.",
    features: ["Visit request with time choice", "Doctor and treatment pages", "Call, WhatsApp and directions buttons", "Google Business Profile connected"],
    services: ["web", "seo", "ai"] },
  { key: "cafe", mock: "menu", demo: true, type: "Mobile menu", title: "Café menu with WhatsApp orders",
    text: "Guests scan a code on the table, choose from a photo menu and send the order on WhatsApp.",
    problem: "Printed menus go out of date, and a PDF menu is hard to read on a phone. Guests wait for staff even for a small order.",
    idea: "The menu opens without any app. Each dish has a photo and a size option, and the finished order reaches the café as one clear WhatsApp message.",
    features: ["QR code for each table", "Photo menu with categories", "Order message with table number", "Owner can hide sold-out items"],
    services: ["web", "design", "smm"] },
  { key: "billing", mock: "billing", demo: true, type: "Business software", title: "Billing and stock for a wholesale shop",
    text: "One screen for bills, stock and customers, planned for staff who have only used registers or Excel.",
    problem: "Bills are in one book and stock in another. The owner finds out an item is finished only when a customer asks for it.",
    idea: "Every bill reduces the stock by itself. The first screen shows only what needs action today: low items, pending payments and new bills.",
    features: ["GST bills with print and WhatsApp", "Low-stock and reorder alerts", "Customer credit record", "Separate access for owner and staff"],
    services: ["saas", "bespoke", "integration"] },
];
