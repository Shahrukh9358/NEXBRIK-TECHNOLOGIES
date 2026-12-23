import { SITE } from "./site";

/*
 * Privacy Policy (/privacy) and Terms (/terms).
 * Live karne se pehle apne CA / vakil se ek baar padhwa lein, aur company ka registered address ya GST number ho to jodein.
 * Google Analytics, Meta Pixel ya koi naya tool lagayein to privacy ka "What we collect" bhi badlein.
 */
export const LEGAL_UPDATED = "23 December 2026";

export const PRIVACY = {
  title: "Privacy Policy",
  text: "What we collect when you contact us, why we need it and how you can ask us to delete it.",
  sections: [
    ["What we collect", [
      "We collect only what you type into our enquiry forms: your name, mobile number, email, business or institution name, city, budget, the service or course you are interested in, and your message.",
      "We also receive the time of your enquiry and the page you sent it from. If you call, email or message us on WhatsApp, we receive what you share there.",
    ]],
    ["Why we use it", [
      "We use your details to reply to your enquiry, prepare a quotation, and deliver and support the work you ask for. We do not sell your details.",
    ]],
    ["Services that help us run this website", [
      "Enquiry forms are delivered to our inbox through EmailJS, an email delivery service. Enquiries may also be stored in a private Google Sheet that we use to track them.",
      "Pages load fonts from Google Fonts and photos from Unsplash. Like any website you open, these services can see your IP address and browser type.",
      "WhatsApp chats are covered by WhatsApp's own privacy policy.",
    ]],
    ["Cookies", [
      "This website does not set advertising or analytics cookies. If we add such tools later, we will update this page first.",
    ]],
    ["How long we keep it", [
      "We keep enquiry details for as long as we need them to reply, do the work and meet legal or accounting requirements. After that we delete them.",
    ]],
    ["Your choices", [
      `You can ask us to show, correct or delete your details at any time. Write to ${SITE.emails.support} or call ${SITE.phone}. We may ask you to confirm your identity first.`,
    ]],
    ["Students under 18", [
      "If you are under 18, please ask a parent or guardian to fill in the form or contact us for you.",
    ]],
  ],
};

export const TERMS = {
  title: "Terms & Conditions",
  text: "The basic rules for using this website and working with us. Your written quotation always has the exact details.",
  sections: [
    ["Using this website", [
      "The information here is a general guide to our services. It can change, and it is not a final offer until we send you a written quotation.",
    ]],
    ["Quotations and scope", [
      "Before work starts, we share a written scope, timeline and price. Work outside that scope is quoted separately and starts only after you approve it.",
    ]],
    ["Payments", [
      "Payment stages are written in your quotation or agreement. Prices do not include GST unless we say so. Domain, hosting, paid plugins, app store fees and advertising budgets are paid by you unless the quotation says they are included.",
    ]],
    ["What we need from you", [
      "Timelines depend on receiving your content, access and approvals on time. Please share only text, photos and logos that you have the right to use.",
    ]],
    ["Ownership", [
      "After full payment, the website, source code and designs made for you belong to you. Third-party and open-source components stay under their own licences. Your domain, ad accounts and social pages stay in your name.",
    ]],
    ["Results", [
      "We do not guarantee rankings, leads or sales, because they depend on competition, budget, product and platforms we do not control.",
    ]],
    ["Confidentiality", [
      "We keep your business information private and can sign a non-disclosure agreement (NDA) on request.",
    ]],
    ["Cancellation", [
      "Cancellation and refund terms are written in your quotation or agreement. Work already completed, and money already paid to third parties for you, is charged.",
    ]],
    ["Third-party names", [
      "Names and logos such as Google, Meta, Amazon, Shopify and WordPress belong to their owners. We mention them to describe the platforms we work with. It does not mean they endorse us.",
    ]],
    ["Law and contact", [
      `These terms follow the laws of India. For any question, write to ${SITE.emails.hello} or call ${SITE.phone}.`,
    ]],
  ],
};
