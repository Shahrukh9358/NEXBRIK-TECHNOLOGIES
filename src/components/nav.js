// Small helpers shared by links, forms and sections

/** Smoothly scroll to a section id. */
export function scrollToId(id, smooth = true) {
  if (!id) return false;
  const el = document.getElementById(id);
  if (!el) return false;
  el.scrollIntoView({ behavior: smooth ? "smooth" : "instant" });
  return true;
}

/** Pre-select a value in the enquiry form (e.g. a plan or service). */
let lastEnquiry = null;
export function selectEnquiry(value) {
  lastEnquiry = value;
  window.dispatchEvent(new CustomEvent("nb:enquiry", { detail: value }));
}

/** The value picked on another page, for the form on /contact. */
export const takeEnquiry = () => lastEnquiry;
