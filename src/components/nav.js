// Small helpers shared by links, forms and sections

/** Smoothly scroll to a section id. "svc-<key>" opens that service tab first. */
export function scrollToId(id, smooth = true) {
  if (!id) return false;
  if (id.startsWith("svc-")) {
    window.dispatchEvent(new CustomEvent("nb:svc", { detail: id.slice(4) }));
    id = "services";
  }
  const el = document.getElementById(id);
  if (!el) return false;
  el.scrollIntoView({ behavior: smooth ? "smooth" : "instant" });
  return true;
}

/** Pre-select a value in the enquiry form (e.g. a plan or service). */
export function selectEnquiry(value) {
  window.dispatchEvent(new CustomEvent("nb:enquiry", { detail: value }));
}
