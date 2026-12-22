/**
 * Nexbrik Technologies — website form backend (Google Apps Script)
 * -----------------------------------------------------------------
 * Har enquiry par:
 *   1) Google Sheet me nayi row  (Business / Training tab)  → Excel me download ho sakti hai
 *   2) Aapki email par alert (client ki poori details) — FREE, Gmail se
 *   3) (optional) Aapke WhatsApp par alert
 *
 * Setup: README.md → "Form setup" dekhein.
 * Settings (keys) yahan code me NAHI, balki
 *   Project Settings (⚙️) → Script Properties  me daalein:
 *
 *   OWNER_EMAIL           jis email par enquiry aani hai (kai ho to comma se: a@x.com,b@y.com)
 *                         ⚠️ Ye sirf yahin rahegi — website ke code me kabhi nahi dikhegi.
 *
 *   — WhatsApp (optional) —
 *   OWNER_WHATSAPP        919660762519            (jis number par alert aana hai, country code ke saath)
 *   WA_PROVIDER           meta   ya   callmebot   (khaali chhodein to WhatsApp band)
 *
 *   — agar WA_PROVIDER = meta (official WhatsApp Cloud API, recommended) —
 *   META_TOKEN            permanent access token (System User token)
 *   META_PHONE_NUMBER_ID  WhatsApp Manager → API Setup → "Phone number ID"
 *   META_TEMPLATE_BUSINESS new_business_lead       (approved template ke naam — README dekhein)
 *   META_TEMPLATE_TRAINING new_training_lead
 *   META_LANG             en                       (template ki language code)
 *   META_GRAPH_VERSION    v23.0                    (Meta dashboard ke sample curl me jo version dikhe)
 *
 *   — agar WA_PROVIDER = callmebot (free, sirf personal use) —
 *   CALLMEBOT_APIKEY      CallMeBot se mila apikey
 */

const HEADERS = ["submitted_at", "form_name", "name", "phone", "email", "enquiry_type",
                 "organization", "city", "interest", "budget", "mode", "message", "page", "email_alert", "whatsapp_alert"];

function doPost(e) {
  const p = (e && e.parameter) || {};
  if (!p.name || !p.phone) return json_({ ok: false, error: "missing fields" });

  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  const status = {};
  try { status.email_alert = sendEmailAlert_(p); } catch (err) { status.email_alert = "error: " + err; }
  try { status.whatsapp_alert = sendWhatsAppAlert_(p); } catch (err) { status.whatsapp_alert = "error: " + err; }
  try {
    saveRow_(p, status);
  } finally {
    lock.releaseLock();
  }
  return json_({ ok: true });
}

/* Demo data — editor me ▶ Run karke test karein */
function demoBusiness_() {
  return { form_name: "Business Enquiry", name: "Rajesh Agarwal", phone: "9829012345",
    email: "rajesh@agarwalsarees.in", organization: "Agarwal Sarees", city: "Jaipur",
    interest: "Marketplace Account Handling", budget: "₹25,000 – ₹50,000",
    message: "Amazon aur Meesho par sarees bechni hai, listing aur ads chahiye.", page: "/",
    submitted_at: new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" }) };
}
function demoTraining_() {
  return { form_name: "Training Enquiry", name: "Priya Sharma", phone: "9414056789",
    email: "priya.sharma@gmail.com", enquiry_type: "College Student", organization: "Poornima College, Jaipur",
    city: "Jaipur", interest: "Full Stack Web Development", mode: "Offline",
    message: "B.Tech 3rd year hoon, internship ke saath course chahiye.", page: "/training",
    submitted_at: new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" }) };
}
/** ▶ Run: dono demo enquiries aapki email par bhejta hai (Sheet me row nahi banti). */
function testEmail() {
  Logger.log(sendEmailAlert_(demoBusiness_()));
  Logger.log(sendEmailAlert_(demoTraining_()));
}
/** ▶ Run: WhatsApp setup test. */
function testWhatsApp() {
  Logger.log(sendWhatsAppAlert_(demoBusiness_()));
}

/* ---------------- Sheet ---------------- */
function saveRow_(p, status) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const tabName = p.form_name === "Training Enquiry" ? "Training" : "Business";
  let sh = ss.getSheetByName(tabName);
  if (!sh) {
    sh = ss.insertSheet(tabName);
    sh.appendRow(HEADERS.map(h => h.replace(/_/g, " ").toUpperCase()));
    sh.getRange(1, 1, 1, HEADERS.length).setFontWeight("bold").setBackground("#0b1f3f").setFontColor("#ffffff");
    sh.setFrozenRows(1);
  }
  const row = HEADERS.map(h => (h in status ? status[h] : (p[h] || "")));
  row[HEADERS.indexOf("phone")] = "'" + (p.phone || ""); // keep leading zeros / no number formatting
  sh.appendRow(row);
}

/* ---------------- Email (free — Gmail, ~100 emails/day) ---------------- */
function sendEmailAlert_(p) {
  const to = (PropertiesService.getScriptProperties().getProperty("OWNER_EMAIL") || "").trim();
  if (!to) return "skipped (OWNER_EMAIL not set)";
  const isTraining = p.form_name === "Training Enquiry";
  const esc = v => String(v).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const fields = [
    ["👤", "Name", p.name], ["📞", "Phone", p.phone], ["✉️", "Email", p.email],
    ["🙋", "I am a", p.enquiry_type], ["🏢", isTraining ? "School/College" : "Company", p.organization],
    ["📍", "City", p.city], ["⭐", "Interested in", p.interest], ["💰", "Budget", p.budget],
    ["🏫", "Mode", p.mode], ["📝", "Message", p.message],
  ].filter(f => f[2]);
  const title = isTraining ? "🎓 New Training Enquiry" : "🔔 New Business Enquiry";
  const wa = clientWaLink_(p.phone);
  const tel = "tel:+" + digits_(wa);
  const rows = fields.map(([i, k, v]) =>
    '<tr><td style="padding:9px 12px;color:#64748b;white-space:nowrap;vertical-align:top">' + i + " " + k + '</td>' +
    '<td style="padding:9px 12px;color:#0f172a;font-weight:600">' + esc(v).replace(/\n/g, "<br>") + "</td></tr>").join("");
  const html =
    '<div style="font-family:Arial,sans-serif;max-width:560px;margin:auto;background:#ffffff;border:1px solid #e2e8f0;border-radius:14px;overflow:hidden">' +
    '<div style="background:#0b1f3f;color:#fff;padding:18px 20px"><div style="font-size:18px;font-weight:700">' + title + '</div>' +
    '<div style="color:#f36b1c;font-size:13px;margin-top:4px">NEXBRIK TECHNOLOGIES website · ' + esc(p.submitted_at || "") + "</div></div>" +
    '<table style="width:100%;border-collapse:collapse;font-size:14px">' + rows + "</table>" +
    '<div style="padding:16px 20px;background:#f8fafc">' +
    '<a href="' + wa + '" style="background:#25d366;color:#fff;text-decoration:none;padding:10px 16px;border-radius:8px;font-weight:700;display:inline-block;margin-right:8px">💬 Reply on WhatsApp</a>' +
    '<a href="' + tel + '" style="background:#f36b1c;color:#fff;text-decoration:none;padding:10px 16px;border-radius:8px;font-weight:700;display:inline-block">📞 Call client</a>' +
    "</div></div>";
  const options = { name: "NEXBRIK TECHNOLOGIES Website", htmlBody: html };
  if (p.email && /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(p.email)) options.replyTo = p.email;
  MailApp.sendEmail(to, title + " — " + p.name + " (" + (p.interest || "-") + ")", buildText_(p).replace(/\*/g, ""), options);
  return "email sent";
}

/* ---------------- WhatsApp (optional) ---------------- */
function sendWhatsAppAlert_(p) {
  const props = PropertiesService.getScriptProperties();
  const provider = (props.getProperty("WA_PROVIDER") || "").toLowerCase().trim();
  const owner = digits_(props.getProperty("OWNER_WHATSAPP") || "");
  if (!provider) return "skipped (WA_PROVIDER not set)";
  if (!owner) return "skipped (OWNER_WHATSAPP not set)";

  if (provider === "meta") return sendViaMeta_(p, owner, props);
  if (provider === "callmebot") return sendViaCallMeBot_(p, owner, props);
  return "skipped (unknown WA_PROVIDER: " + provider + ")";
}

function clientWaLink_(phone) {
  let d = digits_(phone);
  if (d.length === 10) d = "91" + d;
  return "https://wa.me/" + d;
}

/** Plain-text message (used by CallMeBot). */
function buildText_(p) {
  const isTraining = p.form_name === "Training Enquiry";
  const lines = [
    (isTraining ? "🎓 *New Training Enquiry*" : "🔔 *New Business Enquiry*") + " — NEXBRIK TECHNOLOGIES website",
    "",
    "👤 *Name:* " + (p.name || "-"),
    "📞 *Phone:* " + (p.phone || "-"),
    p.email ? "✉️ *Email:* " + p.email : null,
    p.enquiry_type ? "🙋 *I am a:* " + p.enquiry_type : null,
    p.organization ? "🏢 *" + (isTraining ? "School/College" : "Company") + ":* " + p.organization : null,
    p.city ? "📍 *City:* " + p.city : null,
    "⭐ *Interested in:* " + (p.interest || "-"),
    p.budget ? "💰 *Budget:* " + p.budget : null,
    p.mode ? "🏫 *Mode:* " + p.mode : null,
    p.message ? "📝 *Message:* " + p.message : null,
    "",
    "🕒 " + (p.submitted_at || ""),
    "💬 Reply to client: " + clientWaLink_(p.phone),
  ];
  return lines.filter(l => l !== null).join("\n");
}

function sendViaCallMeBot_(p, owner, props) {
  const key = props.getProperty("CALLMEBOT_APIKEY");
  if (!key) return "skipped (CALLMEBOT_APIKEY not set)";
  const url = "https://api.callmebot.com/whatsapp.php?phone=" + owner +
              "&text=" + encodeURIComponent(buildText_(p)) + "&apikey=" + encodeURIComponent(key);
  const res = UrlFetchApp.fetch(url, { muteHttpExceptions: true });
  return "callmebot " + res.getResponseCode();
}

/**
 * Official WhatsApp Cloud API — sends an approved template to the owner's number.
 * Two "Utility" templates (language English) that look exactly like the CallMeBot message.
 * Full template text: README.md → "Option A".
 *   new_business_lead  → 10 variables: name, phone, email, company, city, interest, budget, message, time, reply link
 *   new_training_lead  → 11 variables: name, phone, email, I am a, school/college, city, interest, mode, message, time, reply link
 * Empty fields are shown as "-" (WhatsApp templates can't skip lines).
 */
function sendViaMeta_(p, owner, props) {
  const token = props.getProperty("META_TOKEN");
  const phoneId = props.getProperty("META_PHONE_NUMBER_ID");
  if (!token || !phoneId) return "skipped (META_TOKEN / META_PHONE_NUMBER_ID not set)";
  const version = props.getProperty("META_GRAPH_VERSION") || "v23.0";
  const lang = props.getProperty("META_LANG") || "en";
  const isTraining = p.form_name === "Training Enquiry";
  const template = isTraining
    ? (props.getProperty("META_TEMPLATE_TRAINING") || "new_training_lead")
    : (props.getProperty("META_TEMPLATE_BUSINESS") || "new_business_lead");

  const values = isTraining
    ? [p.name, p.phone, p.email, p.enquiry_type, p.organization, p.city, p.interest, p.mode, p.message, p.submitted_at, clientWaLink_(p.phone)]
    : [p.name, p.phone, p.email, p.organization, p.city, p.interest, p.budget, p.message, p.submitted_at, clientWaLink_(p.phone)];
  const params = values.map(v => ({ type: "text", text: clean_(v) }));

  const res = UrlFetchApp.fetch("https://graph.facebook.com/" + version + "/" + phoneId + "/messages", {
    method: "post",
    contentType: "application/json",
    headers: { Authorization: "Bearer " + token },
    muteHttpExceptions: true,
    payload: JSON.stringify({
      messaging_product: "whatsapp",
      to: owner,
      type: "template",
      template: { name: template, language: { code: lang }, components: [{ type: "body", parameters: params }] },
    }),
  });
  const code = res.getResponseCode();
  return code === 200 ? "meta sent" : "meta " + code + ": " + res.getContentText().slice(0, 300);
}

/* ---------------- helpers ---------------- */
// Template variables may not contain new lines, tabs or 4+ spaces, and must not be empty.
function clean_(v) {
  const s = String(v || "").replace(/\s+/g, " ").trim().slice(0, 900);
  return s || "-";
}
function digits_(s) { return String(s || "").replace(/\D/g, ""); }
function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
