import { useEffect, useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import { Send, CheckCircle2, RotateCcw } from "lucide-react";
import { CONFIG, waLink } from "../data/site";
import { rememberSent, spamCheck } from "./spamGuard";

const ejsReady = !!(CONFIG.emailjs.publicKey && CONFIG.emailjs.serviceId && CONFIG.emailjs.templateId);
const sheetReady = !!CONFIG.googleSheetUrl;

const esc = (v) => String(v).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

/** The same enquiry as a WhatsApp message, for when the form cannot be sent. */
const whatsappText = (d) => ["Hi NEXBRIK TECHNOLOGIES, this is my enquiry:",
  ...[["Name", d.name], ["Phone", d.phone], ["Email", d.email], ["Company", d.organization], ["City", d.city],
    ["Interested in", d.interest], ["Budget", d.budget], ["Mode", d.mode], ["Message", d.message]].filter(([, v]) => v).map(([k, v]) => `${k}: ${v}`),
].join("\n");

/** All enquiry details as one ready-made HTML block — the EmailJS template only needs {{{details_html}}}. */
function detailsHtml(d, isTraining, wa) {
  const rows = [
    ["👤 Name", d.name], ["📞 Phone", d.phone], ["✉️ Email", d.email],
    ["🙋 I am a", d.enquiry_type], [isTraining ? "🏫 School / College" : "🏢 Company", d.organization],
    ["📍 City", d.city], ["⭐ Interested in", d.interest], ["💰 Budget", d.budget],
    ["🎓 Mode", d.mode], ["📝 Message", d.message],
  ].filter(([, v]) => v)
    .map(([k, v]) => `<tr><td style="padding:9px 12px;color:#64748b;white-space:nowrap;vertical-align:top;border-bottom:1px solid #eef2f7">${k}</td><td style="padding:9px 12px;color:#0f172a;font-weight:600;border-bottom:1px solid #eef2f7">${esc(v).replace(/\n/g, "<br>")}</td></tr>`)
    .join("");
  const title = isTraining ? "🎓 New Training Enquiry" : "🔔 New Business Enquiry";
  return `<div style="font-family:Arial,sans-serif;max-width:560px;background:#fff;border:1px solid #e2e8f0;border-radius:14px;overflow:hidden">
<div style="background:#0b1f3f;color:#fff;padding:18px 20px"><div style="font-size:18px;font-weight:700">${title}</div><div style="color:#f36b1c;font-size:13px;margin-top:4px">NEXBRIK TECHNOLOGIES website · ${esc(d.submitted_at)}</div></div>
<table style="width:100%;border-collapse:collapse;font-size:14px">${rows}</table>
<div style="padding:16px 20px;background:#f8fafc"><a href="https://wa.me/${wa}" style="background:#25d366;color:#fff;text-decoration:none;padding:10px 16px;border-radius:8px;font-weight:700;display:inline-block;margin:0 8px 8px 0">💬 Reply on WhatsApp</a><a href="tel:+${wa}" style="background:#f36b1c;color:#fff;text-decoration:none;padding:10px 16px;border-radius:8px;font-weight:700;display:inline-block">📞 Call client</a></div></div>`;
}

/**
 * Enquiry form → Google Apps Script (Sheet row + WhatsApp alert to the owner) + EmailJS (email).
 * The visitor never leaves the page: they just see a "submitted" confirmation.
 * Setup: README.md → "Form setup".
 *
 * variant: "business" | "training"
 * interests: options for the "Interested in" dropdown
 * interestGroups: optional [{ label, options }] to show the same options under <optgroup> headings
 */
export default function LeadForm({ variant = "business", formName, interests, interestGroups }) {
  const formRef = useRef(null);
  const openedAt = useRef(0); // when the form appeared, for the spam check
  const [interest, setInterest] = useState("");
  const [status, setStatus] = useState(null); // {type, msg}
  const [sending, setSending] = useState(false);
  const [done, setDone] = useState(null); // name of the person after a successful submit
  const isTraining = variant === "training";

  useEffect(() => { openedAt.current = Date.now(); }, []);

  // Buttons elsewhere (plans, services…) can pre-select an option
  useEffect(() => {
    const onPick = (e) => {
      if (!interests.includes(e.detail)) return;
      setInterest(e.detail);
      const msg = formRef.current?.elements.message;
      if (msg && !msg.value) msg.value = `I'm interested in: ${e.detail}`;
    };
    window.addEventListener("nb:enquiry", onPick);
    return () => window.removeEventListener("nb:enquiry", onPick);
  }, [interests]);

  const onSubmit = async (ev) => {
    ev.preventDefault();
    const form = formRef.current;

    const phone = form.elements.phone.value.replace(/\D/g, "");
    if (!form.elements.name.value.trim()) { setStatus({ type: "err", msg: "Please enter your name." }); return; }
    if (phone.length < 10) { setStatus({ type: "err", msg: "Please enter a valid 10-digit mobile number." }); form.elements.phone.focus(); return; }
    if (!interest) { setStatus({ type: "err", msg: "Please select what you're interested in." }); return; }

    const data = {};
    new FormData(form).forEach((v, k) => { if (k !== "website_hp") data[k] = String(v).trim(); });
    data.form_name = formName;
    data.page = window.location.pathname;
    data.submitted_at = new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" });

    const onWhatsApp = (text) => <a href={waLink(whatsappText(data))} target="_blank" rel="noopener"><u>{text}</u></a>;
    const blocked = spamCheck({ hidden: form.elements.website_hp.value, openedAt: openedAt.current, data });
    form.elements.website_hp.value = ""; // if a browser's autofill filled it, the next try works
    if (blocked) {
      setStatus({ type: "err", msg: {
        phone: "Please enter a valid 10-digit mobile number.",
        fast: "Please check your details once and press send again.",
        limit: <>You have already sent a few enquiries. For anything more, please {onWhatsApp("message us on WhatsApp")}.</>,
        spam: <>Your message was not sent. Please remove any links and try again, or {onWhatsApp("send it on WhatsApp")}.</>,
      }[blocked] });
      return;
    }

    setStatus(null);
    setSending(true);
    const jobs = [];
    if (ejsReady) {
      const wa = phone.length === 10 ? "91" + phone : phone;
      jobs.push(emailjs.send(CONFIG.emailjs.serviceId, CONFIG.emailjs.templateId,
        { ...data, time: data.submitted_at, whatsapp_link: `https://wa.me/${wa}`, call_link: `tel:+${wa}`,
          details_html: detailsHtml(data, isTraining, wa) },
        { publicKey: CONFIG.emailjs.publicKey }));
    }
    if (sheetReady) {
      const fd = new FormData();
      Object.entries(data).forEach(([k, v]) => fd.append(k, v));
      jobs.push(fetch(CONFIG.googleSheetUrl, { method: "POST", mode: "no-cors", body: fd }));
    }
    // Never show "Thank you" when the enquiry had nowhere to go
    if (!jobs.length) console.error("[LeadForm] No form backend configured. Add the VITE_EMAILJS_* values to .env / hosting settings (see README).");
    const [res] = await Promise.all([Promise.allSettled(jobs), new Promise((r) => setTimeout(r, 700))]);
    setSending(false);

    if (res.some((r) => r.status === "fulfilled")) {
      rememberSent();
      form.reset(); setInterest("");
      setDone(data.name.split(" ")[0]);
    } else {
      setStatus({ type: "err", msg: <>We couldn't send your message right now. Your details are still in the form. Please try again, or {onWhatsApp("send them on WhatsApp")}.</> });
    }
  };

  if (done !== null) {
    return (
      <div className="form-card lead-form form-success" role="status" aria-live="polite">
        <div className="fs-icon"><CheckCircle2 /></div>
        <h3>Thank you{done ? `, ${done}` : ""}!</h3>
        <p>Your message has been sent to the NEXBRIK TECHNOLOGIES team. Our team will contact you shortly — usually within 24 hours.</p>
        <ul>
          <li><b>1</b> Our team reviews your {isTraining ? "enquiry" : "requirement"}</li>
          <li><b>2</b> We call / WhatsApp you on the number you shared</li>
          <li><b>3</b> {isTraining ? "We share batch, fees & next steps" : "We share a plan & clear quotation"}</li>
        </ul>
        <button type="button" className="btn btn-outline" onClick={() => setDone(null)}><RotateCcw /> Submit another enquiry</button>
      </div>
    );
  }

  return (
    <form ref={formRef} className="form-card lead-form reveal" onSubmit={onSubmit} noValidate>
      <div className="form-grid">
        <div className="field"><label htmlFor={`${variant}-name`}>Full name <span className="req">*</span></label>
          <input id={`${variant}-name`} name="name" required placeholder={isTraining ? "Student / contact name" : "Your name"} /></div>
        <div className="field"><label htmlFor={`${variant}-phone`}>Mobile number <span className="req">*</span></label>
          <input id={`${variant}-phone`} name="phone" type="tel" required placeholder="10-digit mobile" /></div>
        <div className="field"><label htmlFor={`${variant}-email`}>Email</label>
          <input id={`${variant}-email`} name="email" type="email" placeholder={isTraining ? "you@email.com" : "you@business.com"} /></div>

        {isTraining ? (
          <div className="field"><label htmlFor="training-type">I am a <span className="req">*</span></label>
            <select id="training-type" name="enquiry_type" required defaultValue="">
              <option value="">Select</option>
              {["School Student", "College Student", "Graduate / Job Seeker", "Parent", "School / College Representative", "Working Professional"].map((o) => <option key={o}>{o}</option>)}
            </select></div>
        ) : (
          <div className="field"><label htmlFor="business-org">Company / Business</label>
            <input id="business-org" name="organization" placeholder="Your business / brand" /></div>
        )}

        {isTraining && (
          <div className="field"><label htmlFor="training-org">School / College name</label>
            <input id="training-org" name="organization" placeholder="Institution" /></div>
        )}
        <div className="field"><label htmlFor={`${variant}-city`}>City</label>
          <input id={`${variant}-city`} name="city" placeholder="City" /></div>

        <div className={`field${isTraining ? " full" : ""}`}><label htmlFor={`${variant}-interest`}>{isTraining ? "Interested in" : "I'm interested in"} <span className="req">*</span></label>
          <select id={`${variant}-interest`} name="interest" required value={interest} onChange={(e) => setInterest(e.target.value)}>
            <option value="">{isTraining ? "Select a course / program" : "Select a service"}</option>
            {interestGroups
              ? interestGroups.map((g) => (
                <optgroup key={g.label} label={g.label}>{g.options.map((o) => <option key={o}>{o}</option>)}</optgroup>
              ))
              : interests.map((o) => <option key={o}>{o}</option>)}
          </select></div>

        {isTraining ? (
          <div className="field full"><label htmlFor="training-mode">Preferred mode</label>
            <select id="training-mode" name="mode"><option>Offline</option><option>Online</option><option>On-campus (school / college)</option></select></div>
        ) : (
          <div className="field full"><label htmlFor="business-budget">Approx. budget</label>
            <select id="business-budget" name="budget" defaultValue="">
              <option value="">Prefer not to say</option>
              {["Under ₹25,000", "₹25,000 – ₹50,000", "₹50,000 – ₹1,00,000", "₹1,00,000 – ₹5,00,000", "₹5,00,000+"].map((o) => <option key={o}>{o}</option>)}
            </select></div>
        )}

        <div className="field full"><label htmlFor={`${variant}-msg`}>{isTraining ? "Message" : "Tell us about your requirement"}</label>
          <textarea id={`${variant}-msg`} name="message" placeholder={isTraining ? "Any questions? (For schools: number of students, classes, preferred dates)" : "What would you like to build or grow?"} /></div>
        <div className="hp" aria-hidden="true"><input name="website_hp" tabIndex={-1} autoComplete="off" /></div>
      </div>

      <div className="form-foot">
        <small>{isTraining ? "We'll only use your details to contact you about this enquiry." : "We respect your privacy. No spam, ever."}</small>
        <button type="submit" className="btn btn-primary" disabled={sending}>
          {sending ? "Sending…" : <>{isTraining ? "Submit Enquiry" : "Send Enquiry"} <Send /></>}
        </button>
      </div>
      {status && <div className={`form-status ${status.type}`} role="status" aria-live="polite">{status.msg}</div>}
    </form>
  );
}
