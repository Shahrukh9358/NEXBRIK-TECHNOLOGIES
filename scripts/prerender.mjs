// Runs after `vite build`: writes a ready HTML file for every page into dist, so Google and WhatsApp see full content.
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { build, loadEnv } from "vite";

const dist = path.resolve("dist");
const tmp = path.resolve("node_modules/.nexbrik-ssr");
await build({ logLevel: "warn", build: { ssr: "src/entry-server.jsx", outDir: tmp, emptyOutDir: true, copyPublicDir: false } });
const { PATHS, render } = await import(pathToFileURL(path.join(tmp, "entry-server.js")));

const template = fs.readFileSync(path.join(dist, "index.html"), "utf8");
for (const mark of ["<!--seo-->", "<!--app-->", '<div id="root">']) {
  if (!template.includes(mark)) throw new Error("index.html is missing " + mark);
}

function write(file, url, dataPath) {
  const { html, head, title } = render(url);
  const page = template
    .replace(/<title>[\s\S]*?<\/title>/, () => `<title>${title}</title>`)
    .replace("<!--seo-->", () => head)
    .replace('<div id="root">', () => `<div id="root" data-path="${dataPath}">`)
    .replace("<!--app-->", () => html);
  const out = path.join(dist, file);
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, page);
}

for (const p of PATHS) write(p === "/" ? "index.html" : `${p.slice(1)}.html`, p, p);
write("404.html", "/404", "*");
fs.rmSync(tmp, { recursive: true, force: true });
console.log(`✓ ${PATHS.length} pages + 404.html ready`);

const env = { ...loadEnv("production", process.cwd(), "VITE_"), ...process.env };
const missing = ["VITE_EMAILJS_PUBLIC_KEY", "VITE_EMAILJS_SERVICE_ID", "VITE_EMAILJS_TEMPLATE_ID"].filter((k) => !env[k]);
if (missing.length && !env.VITE_GOOGLE_SHEET_URL) {
  console.warn(`\n⚠️  FORM WILL NOT WORK: ${missing.join(", ")} not set. Visitors will be asked to use WhatsApp instead.\n`);
}
