// ===== Company contact details — yahin se poori website me update hota hai =====
export const SITE = {
  name: "NEXBRIK TECHNOLOGIES",
  tagline: "Ideas / Technology / Impact",
  phone: "+91 96607 62519",
  phoneHref: "tel:+919660762519",
  whatsapp: "919660762519", // country code ke saath, bina +
  emails: {
    hello: "hello@nexbriktechnologies.com", // general enquiries / sales
    support: "support@nexbriktechnologies.com", // existing clients ka support
    hr: "hr@nexbriktechnologies.com", // careers, internships, training
  },
  hours: "Mon – Sat, 10:00 AM – 7:00 PM",
  socials: {
    instagram: "#", // apne links yahan daalein
    facebook: "#",
    linkedin: "#",
    youtube: "#",
  },
};

export const waLink = (text = "Hi NEXBRIK TECHNOLOGIES, I want to know more about your services.") =>
  `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(text)}`;

export const CONFIG = {
  emailjs: {
    publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY || "",
    serviceId: import.meta.env.VITE_EMAILJS_SERVICE_ID || "",
    templateId: import.meta.env.VITE_EMAILJS_TEMPLATE_ID || "",
  },
  googleSheetUrl: import.meta.env.VITE_GOOGLE_SHEET_URL || "",
};
