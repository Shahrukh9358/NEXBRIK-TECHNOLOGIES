/*
 * Basic spam checks for the enquiry form. A blocked visitor is always told and offered WhatsApp,
 * so a real enquiry is never dropped silently.
 */
const KEY = "nb_sent";
const HOUR = 60 * 60 * 1000;
const MAX_PER_HOUR = 3;
const MIN_FILL_MS = 3000;

const recent = () => {
  try { return JSON.parse(localStorage.getItem(KEY) || "[]").filter((t) => Date.now() - t < HOUR); } catch { return []; }
};

/** Call after an enquiry was really sent. */
export function rememberSent() {
  try { localStorage.setItem(KEY, JSON.stringify([...recent(), Date.now()])); } catch { /* private mode */ }
}

/** Returns "" (fine), "fast" (sent too quickly), "limit" (many from this browser), "phone" (0000000000) or "spam". */
export function spamCheck({ hidden, openedAt, data }) {
  const text = Object.values(data).join(" ");
  const links = (text.match(/https?:\/\/|www\./gi) || []).length;
  if (hidden || links > 2 || /<a\s|\[url/i.test(text)) return "spam";
  if (/^(\d)\1+$/.test(data.phone.replace(/\D/g, ""))) return "phone";
  if (recent().length >= MAX_PER_HOUR) return "limit";
  if (Date.now() - openedAt < MIN_FILL_MS) return "fast";
  return "";
}
