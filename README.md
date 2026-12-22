# Nexbrik Technologies — Website (React + Vite)

## Chalana (VS Code terminal me)

```bash
npm install      # sirf pehli baar
npm run dev      # http://localhost:5173 par site khulegi
npm run build    # live karne ke liye "dist" folder banata hai
```

## Folder structure

```
public/logo.png            → Logo
src/data/site.js           → ⭐ Phone, WhatsApp, 3 emails, social links — yahin badlein
src/data/services.js       → 37 services, 4 categories (tabs + mega menu + form) ka content
src/data/home.js           → Industries, technologies, plans, process, FAQ
src/data/training.js       → Courses, training FAQ
src/pages/Home.jsx         → Main page (sab sections)
src/pages/Training.jsx     → Training Programs page  (/training)
src/sections/home/*        → Homepage ke sections
src/components/*           → Header (mega menu), Footer, LeadForm, WhatsApp button…
apps-script/Code.gs        → ⭐ Form backend: Google Sheet + WhatsApp alert (Apps Script me paste karein)
src/styles/global.css      → Saari styling (colors upar :root me)
```

### Emails kahan dikhte hain
| Email | Kahan |
|---|---|
| hello@nexbriktechnologies.com | Top bar, contact section, footer — general / sales |
| support@nexbriktechnologies.com | Contact section, footer — existing clients |
| hr@nexbriktechnologies.com | Contact section, footer, Training page — careers, internships, training |

---

## Form setup — Email alert + Google Sheet (Excel) + WhatsApp (optional)

**Kaise kaam karta hai:** client form bharta hai aur use bas ye dikhta hai: *"Your message has been sent to the Nexbrik team. Our team will contact you shortly."* Peeche se **Google Apps Script** ([apps-script/Code.gs](apps-script/Code.gs)) ye kaam karta hai:
1. **Aapki private email par alert** (free): poori details, saath me "Reply on WhatsApp" aur "Call client" buttons.
2. **Google Sheet me nayi row** (Business / Training alag tab), jo Excel me download ho sakti hai.
3. **WhatsApp alert** (optional, neeche Step 3).

> 🔒 Aapki personal email sirf Apps Script ki **Script Properties** me rehti hai. Website ke code, GitHub ya browser me kahin nahi dikhti, isliye client ko kabhi pata nahi chalega.

> ⚠️ Jab tak `.env` me `VITE_GOOGLE_SHEET_URL` nahi daalte, form "sent" to dikhata hai, par data kahin nahi jaata. Live karne se pehle Step 1 aur 2 zaroor karein.

### Step 1 — Google Sheet + Apps Script (zaroori)
1. Naya Google Sheet banayein (naam: "Nexbrik Leads"), phir **Extensions → Apps Script** kholein.
2. Wahan ka saara code hata kar [apps-script/Code.gs](apps-script/Code.gs) ka poora code paste karein, phir Save (💾) karein.
3. **Project Settings (⚙️) → Script Properties → Add property:**
   - `OWNER_EMAIL` = aapki Gmail ID (jis par enquiry aani hai). Do log ho to comma se: `a@gmail.com,b@gmail.com`
4. **Deploy → New deployment → ⚙️ Web app:**
   - Execute as: **Me**
   - Who has access: **Anyone**
   - Deploy karein, Google permission "Allow" karein, phir **Web app URL** copy karein.
5. Project folder me `.env` file banayein (`.env.example` copy karke) aur ye line daalein:
   `VITE_GOOGLE_SHEET_URL=<copied URL>`
6. `npm run dev` dobara chalayein. Sheet kabhi bhi **File → Download → Microsoft Excel (.xlsx)** se download kar sakte hain.

> Code.gs me kuch bhi badla ho to **Deploy → Manage deployments → ✏️ → Version: New version → Deploy** karein. Tabhi naya code live hota hai.

### Step 2 — Email test
1. Apps Script editor me upar function list se **`testEmail`** chunein, phir ▶ **Run** karein. Pehli baar Google permission maangega: **Allow** karein.
2. Aapki email par 2 demo enquiries aayengi, ek Business (Rajesh) aur ek Training (Priya).
3. Phone ki **Gmail app** me notification ON rakhein, taaki har enquiry ka turant alert mile.

Ye bilkul free hai: Gmail se roz ~100 email tak ja sakti hain. Agar email Spam me jaye, to use "Not spam" mark kar dein.

### Step 3 — WhatsApp alert (optional, dono me se ek chunein)
Script Properties me `OWNER_WHATSAPP` = `919660762519` aur `WA_PROVIDER` = `meta` ya `callmebot` daalein. `WA_PROVIDER` khaali chhodne par WhatsApp band rahega aur sirf email aayegi.

#### Option A: WhatsApp Cloud API (Meta, official) — recommended for business
Bharosemand hai aur Meta ka apna hai. Utility message ka chhota sa charge lagta hai (India me lagbhag ₹0.12–0.15 per message; latest rate Meta ki pricing page par dekhein).
1. https://business.facebook.com par Business account banayein. Phir https://developers.facebook.com → **My Apps → Create App → Business** → **WhatsApp** product add karein.
2. **Ek alag number** chahiye jo sender banega, aur jis par WhatsApp app chalu na ho. Naya SIM ya office landline chalega. Ise **WhatsApp → API Setup** me add aur verify karein. Aapka 96607 62519 number **receiver** rahega.
3. **WhatsApp Manager → Message templates → Create** se **2 templates** banayein, dono ki Category **Utility** aur Language **English** rakhein. Body neeche se copy-paste karein (emoji aur `*bold*` ke saath):

   **Template 1. Name: `new_business_lead`**
   ```
   🔔 *New Business Enquiry* — Nexbrik website

   👤 *Name:* {{1}}
   📞 *Phone:* {{2}}
   ✉️ *Email:* {{3}}
   🏢 *Company:* {{4}}
   📍 *City:* {{5}}
   ⭐ *Interested in:* {{6}}
   💰 *Budget:* {{7}}
   📝 *Message:* {{8}}

   🕒 {{9}}
   💬 Reply to client: {{10}}

   Sent from nexbriktechnologies.com
   ```

   **Template 2. Name: `new_training_lead`**
   ```
   🎓 *New Training Enquiry* — Nexbrik website

   👤 *Name:* {{1}}
   📞 *Phone:* {{2}}
   ✉️ *Email:* {{3}}
   🙋 *I am a:* {{4}}
   🏢 *School/College:* {{5}}
   📍 *City:* {{6}}
   ⭐ *Interested in:* {{7}}
   🏫 *Mode:* {{8}}
   📝 *Message:* {{9}}

   🕒 {{10}}
   💬 Reply to client: {{11}}

   Sent from nexbriktechnologies.com
   ```
   Template banate waqt Meta har `{{n}}` ka "sample" maangega. Upar wale demo jaisa koi bhi naam ya number daal dein. Aakhri line "Sent from…" zaroori hai, kyunki Meta template ko variable par khatam nahi hone deta. Jo field client khaali chhodega, wahan `-` dikhega. Approve hone ka wait karein (aam taur par kuch minute se kuch ghante).
4. **Business Settings → System users** me ek Admin system user banayein. Use apni App aur WhatsApp account assign karein, phir **Generate token** karein (permissions `whatsapp_business_messaging`, `whatsapp_business_management`). Ye permanent token hai.
5. Apps Script → Script Properties me ye daalein:
   - `WA_PROVIDER` = `meta`
   - `META_TOKEN` = token
   - `META_PHONE_NUMBER_ID` = API Setup page ka "Phone number ID"
   - `META_TEMPLATE_BUSINESS` = `new_business_lead`
   - `META_TEMPLATE_TRAINING` = `new_training_lead`
   - `META_LANG` = `en`
   - `META_GRAPH_VERSION` = API Setup ke sample curl me jo version ho (jaise `v23.0`)
6. Apps Script editor me function **`testWhatsApp`** chun kar ▶ Run karein. Aapke WhatsApp par test enquiry aani chahiye. Na aaye to **Executions** me log dekhein.

#### Option B: CallMeBot — free (sirf personal use, slot milne par)
1. https://www.callmebot.com/blog/free-api-whatsapp-messages/ kholein. Wahan diya bot number contacts me save karein aur use WhatsApp par `I allow callmebot to send me messages` bhejein. (Kabhi-kabhi "bot is full" likha hota hai, tab kuch din baad try karein.)
2. Bot aapko **APIKEY** bhejega. Apps Script → Script Properties me ye daalein:
   - `WA_PROVIDER` = `callmebot`
   - `CALLMEBOT_APIKEY` = mila hua key
3. **`testWhatsApp`** ▶ Run karke check karein.

> Sheet ke last 2 columns **EMAIL ALERT** aur **WHATSAPP ALERT** me har enquiry ka status dikhega (`meta sent`, `callmebot 200`, ya error). Isse pata chalta rahega ki alert gaya ya nahi. WhatsApp fail ho jaye tab bhi row Sheet me save rehti hai.

### Option: EmailJS (sirf email, frontend se seedha — Apps Script ki zaroorat nahi)
Form bharte hi data browser se seedha EmailJS jaata hai aur aapki email par aa jaata hai. Aapki email ID EmailJS dashboard ke template me rehti hai, website ke code me nahi.
**Free plan:** 200 emails/month (latest limit emailjs.com par dekhein). Isme Google Sheet me row nahi banti; Sheet/Excel bhi chahiye to Step 1 bhi karein. Dono saath chal sakte hain.

1. https://www.emailjs.com par free account banayein.
2. **Email Services → Add New Service → Gmail** chunein, apna Gmail connect karein, phir **Service ID** copy karein.
3. **Email Templates → Create New Template**, phir **Settings** tab me ye bharein:
   - **To Email:** aapki Gmail ID
   - **From Name:** `Nexbrik Website`
   - **Reply To:** `{{email}}`
   - **Subject:** `{{form_name}} — {{name}} ({{interest}})`
4. **Content** me **Edit Content → Code Editor** kholein. Andar ka sab hata kar sirf ye **ek line** paste karein (3 brackets ke saath):
   ```
   {{{details_html}}}
   ```
   Website khud poori details (Name, Phone, Email, Company/College, City, Interest, Budget/Mode, Message, WhatsApp/Call buttons) ek sundar table me bhejti hai. Save karein, phir **Template ID** copy karein.
5. **Account → General → Public Key** copy karein.
6. Project ki `.env` file me ye daalein:
   ```
   VITE_EMAILJS_PUBLIC_KEY=...
   VITE_EMAILJS_SERVICE_ID=...
   VITE_EMAILJS_TEMPLATE_ID=...
   ```
7. **Account → Security** me "Allowed origins" me `https://nexbriktechnologies.com` daalein, taaki koi aur aapki keys use na kar sake.
8. `npm run dev` dobara chalayein aur form bhar kar test karein. Email kuch second me aa jaayegi.

> `.env` badalne ke baad `npm run dev` dobara chalayein. Vercel/Netlify par live karte waqt yahi values unki **Environment Variables** me bhi daalein.

---

## Live karna
- **Vercel** (recommended): GitHub par push → vercel.com → Import → Environment Variables me `.env` wali values daalein → Deploy. (`vercel.json` already hai.)
- **Netlify**: `npm run build` → `dist` folder https://app.netlify.com/drop par drag karein. (`public/_redirects` already hai, `/training` refresh par bhi chalega.)
- **Hostinger / cPanel**: `dist` folder ka content `public_html` me upload karein + `.htaccess` me SPA rewrite.

Domain `nexbriktechnologies.com` connect karein, phir Google Search Console + Analytics lagayein.
#   N E X B R I K - T E C H N O L O G I E S  
 