import { useEffect } from "react";
import { SITE_URL } from "../data/site";

const DEFAULT = {
  title: "NEXBRIK TECHNOLOGIES | Software Development, Apps, SaaS & Digital Marketing Company",
  description: "Websites, apps, business software, e-commerce and digital marketing for businesses in India.",
};

/** Page details as a list of head tags: [tag, attributes, text]. Also used by the build (src/entry-server.jsx). */
export function seoTags({ title, description, path, jsonLd, noindex }) {
  const url = SITE_URL + (path === "/" ? "/" : path);
  const image = `${SITE_URL}/og-image.jpg`;
  return [
    ["meta", { name: "description", content: description }],
    ...(noindex ? [["meta", { name: "robots", content: "noindex" }]] : [["link", { rel: "canonical", href: url }]]),
    ["meta", { property: "og:title", content: title }],
    ["meta", { property: "og:description", content: description }],
    ["meta", { property: "og:url", content: url }],
    ["meta", { property: "og:image", content: image }],
    ["meta", { property: "og:image:width", content: "1200" }],
    ["meta", { property: "og:image:height", content: "630" }],
    ["meta", { name: "twitter:card", content: "summary_large_image" }],
    ...(jsonLd ? [["script", { type: "application/ld+json" }, JSON.stringify(jsonLd)]] : []),
  ];
}

function apply(seo) {
  document.title = seo.title;
  document.head.querySelectorAll("[data-seo]").forEach((el) => el.remove());
  seoTags(seo).forEach(([tag, attrs, text]) => {
    const el = document.createElement(tag);
    Object.entries(attrs).forEach(([k, v]) => el.setAttribute(k, v));
    el.setAttribute("data-seo", "");
    if (text) el.textContent = text;
    document.head.appendChild(el);
  });
}

/** Title, description, share preview, canonical link and structured data for one page. */
export function useSeo(seo) {
  if (import.meta.env.SSR) globalThis.__pageSeo = seo; // the build reads this while making the page's HTML
  const key = JSON.stringify(seo);
  useEffect(() => {
    apply(JSON.parse(key));
    return () => apply({ ...DEFAULT, path: window.location.pathname }); // for a page that sets no details itself
  }, [key]);
}
