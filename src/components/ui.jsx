import { useEffect, useRef, useState } from "react";

export function SectionHead({ eyebrow, title, text, dark }) {
  return (
    <div className="section-head reveal">
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {text && <p>{text}</p>}
    </div>
  );
}

export function Faq({ items }) {
  return (
    <div className="faq reveal">
      {items.map(([q, a]) => (
        <details key={q}><summary>{q}</summary><p>{a}</p></details>
      ))}
    </div>
  );
}

/** Number that counts up when scrolled into view */
export function CountUp({ end, duration = 1400 }) {
  const ref = useRef(null);
  const [val, setVal] = useState(end); // the real number is in the page HTML; it counts up once visible
  useEffect(() => {
    const el = ref.current;
    if (!("IntersectionObserver" in window)) { setVal(end); return; }
    let raf;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const t0 = performance.now();
      const step = (t) => {
        const p = Math.min((t - t0) / duration, 1);
        setVal(Math.round(end * (1 - Math.pow(1 - p, 3))));
        if (p < 1) raf = requestAnimationFrame(step);
      };
      raf = requestAnimationFrame(step);
    }, { threshold: 0.5 });
    io.observe(el);
    return () => { io.disconnect(); cancelAnimationFrame(raf); };
  }, [end, duration]);
  return <span ref={ref}>{val}</span>;
}

/** Typewriter that cycles through words */
export function Typed({ words }) {
  const [text, setText] = useState(words[0]);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let wi = 0, ci = words[0].length, del = true, timer;
    const tick = () => {
      if (del) { ci--; if (ci <= 0) { del = false; wi = (wi + 1) % words.length; } }
      else { ci++; if (ci >= words[wi].length) { del = true; setText(words[wi]); timer = setTimeout(tick, 1800); return; } }
      setText(words[wi].slice(0, Math.max(ci, 0)) || "​");
      timer = setTimeout(tick, del ? 45 : 90);
    };
    timer = setTimeout(tick, 1800);
    return () => clearTimeout(timer);
  }, [words]);
  return <span className="typed">{text}</span>;
}
