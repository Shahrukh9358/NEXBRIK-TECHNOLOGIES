Update README.md so it matches the current project. Keep the same simple Hinglish style. Check the code before writing anything you are unsure about. Change README.md and .gitignore only.

1. Company name
- Write "NEXBRIK TECHNOLOGIES" in capitals everywhere: title "# NEXBRIK TECHNOLOGIES — Website (React + Vite)", the form success message, the Google Sheet name "NEXBRIK Leads", and EmailJS From Name `NEXBRIK TECHNOLOGIES`.
- In the two WhatsApp templates use "— NEXBRIK TECHNOLOGIES website", matching the text in apps-script/Code.gs.
- Email addresses, the domain and template names such as new_business_lead stay lowercase.

2. Add a "Pages" table after the "Chalana" section
- `/` : main website, software and digital marketing only
- `/about` : company page
- `/training` : everything about education (courses, internship, certificates, school programs, enroll form)
- Add a rule: education content goes only on /training.

3. Folder structure
- Add src/pages/About.jsx, src/data/about.js (About page text, plus the Founder's message, which stays hidden until name and message are filled in), src/data/images.js (all photos), and src/App.jsx (routes).
- home.js: mention 11 technology tabs with 91 technologies.
- training.js: mention 19 courses.
- site.js: mention that the social links are still "#" and need real URLs.
- Code.gs is the optional backend, not the main one.

4. Reorder the form setup. EmailJS is what the site uses now.
- Section A, "EmailJS (abhi yahi chal raha hai)": move the existing EmailJS steps here. Say that both forms use the same template and that the visitor sees only the success message, never the owner's email address.
- Section B, "Google Sheet + Apps Script (optional)": use this if a Sheet/Excel copy or WhatsApp alerts are needed. Move the existing Steps 1, 2 and 3 here unchanged, except remove the word "zaroori".
- Say that both can run together.
- Replace the old warning with: if neither the three VITE_EMAILJS_ values nor VITE_GOOGLE_SHEET_URL is set, the form still shows "sent" but the data goes nowhere, so always send a test enquiry from both forms after going live.
- Add a short EmailJS troubleshooting table:
  - "Invalid grant" or "Gmail_API" error 412: remove EmailJS access in the Google account, then reconnect Gmail in EmailJS Email Services.
  - Email has only name and message: the template must contain only {{{details_html}}}, pasted in the Code Editor.
  - Nothing arrives after changing .env: restart npm run dev, or redeploy the live site.
  - Email is missing: check Spam and the EmailJS Email History page.

5. Security section
- .env is never pushed to GitHub. Do not write the owner's personal email, tokens or API keys in the README or code.
- VITE_ values are included in the built site and can be seen in the browser. That is normal for the EmailJS public key, so set "Allowed origins" after launch, including both https://nexbriktechnologies.com and https://www.nexbriktechnologies.com. Never put a secret such as META_TOKEN in a VITE_ variable.

6. GitHub section
- Repo: https://github.com/Shahrukh9358/NEXBRIK-TECHNOLOGIES
- Commands to push a change: git add ., git commit -m "...", git push
- Add `.claude/` and `docs/demo-leads.xlsx` to .gitignore.

7. Live karna
- Vercel (recommended): import the GitHub repo, add the three VITE_EMAILJS_ variables, deploy. Every later push to main deploys automatically. Changing a variable needs a redeploy.
- Netlify Drop and Hostinger/cPanel: .env must be filled in before npm run build, because the values are added at build time.
- Hostinger/cPanel: include this .htaccess so /about and /training work on refresh:
```apache
RewriteEngine On
RewriteBase /
RewriteRule ^index\.html$ - [L]
RewriteCond %{REQUEST_FILENAME} !-f
RewriteCond %{REQUEST_FILENAME} !-d
RewriteRule . /index.html [L]
```
- End with a go-live checklist: test both forms, open /about and /training and refresh them, check on a phone, add social links, set Allowed origins, add Google Search Console and Analytics.

8. Remove the stray "#" on the last line.

Do not invent features, prices or numbers. Do not commit or push. When done, tell me briefly what changed.
