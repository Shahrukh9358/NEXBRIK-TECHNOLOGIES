import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { scrollToId } from "./nav";

/** Scroll to top on page change, or to #section when the URL has a hash. Also runs scroll-reveal. */
export default function ScrollManager() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    let tries = 0, timer;
    const go = () => {
      if (hash) {
        if (scrollToId(hash.slice(1), false) || tries++ > 20) return;
        timer = setTimeout(go, 50);
      } else window.scrollTo({ top: 0, behavior: "instant" });
    };
    go();
    return () => clearTimeout(timer);
  }, [pathname, hash]);

  // Reveal-on-scroll for every .reveal element on the current page
  useEffect(() => {
    const els = document.querySelectorAll(".reveal:not(.in)");
    if (!("IntersectionObserver" in window)) { els.forEach((el) => el.classList.add("in")); return; }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
    }, { threshold: 0.12 });
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [pathname]);

  return null;
}
