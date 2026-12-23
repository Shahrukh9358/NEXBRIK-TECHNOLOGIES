import React from "react";
import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom/server";
import App from "./App";
import { seoTags } from "./components/useSeo";
import { SERVICES, servicePath } from "./data/services";

/* Used only by `npm run build` (scripts/prerender.mjs) to write one ready HTML file per page. */

export const PATHS = ["/", "/services", ...SERVICES.map((s) => servicePath(s.key)), "/work", "/about", "/contact", "/training", "/privacy", "/terms"];

// The training page sets its title in the browser only, so its details are repeated here
const TRAINING = {
  title: "Training, Certification & Internships | NEXBRIK Skill Academy",
  description: "Practical courses, certification, internships and school programs in software development, AI and digital marketing by NEXBRIK Skill Academy.",
  path: "/training",
};

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

export function render(path) {
  globalThis.__pageSeo = null;
  const html = renderToString(<React.StrictMode><StaticRouter location={path}><App /></StaticRouter></React.StrictMode>);
  const seo = globalThis.__pageSeo || (path === "/training" ? TRAINING : null);
  if (!seo) throw new Error("No SEO details for " + path);
  const head = seoTags(seo).map(([tag, attrs, text]) => {
    const a = Object.entries(attrs).map(([k, v]) => ` ${k}="${esc(v)}"`).join("");
    return tag === "script" ? `<script${a} data-seo>${text.replace(/</g, "\\u003c")}</script>` : `<${tag}${a} data-seo />`;
  }).join("\n  ");
  return { html, head, title: esc(seo.title) };
}
