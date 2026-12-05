import { useEffect, useRef } from "react";
import { SITES, SiteView } from "./sites";
import { opposite, useTheme } from "./theme";

/** Vertical scroll drives a horizontal strip of sites; the card nearest the centre grows. */
export function Showcase() {
  const theme = useTheme();
  const sec = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLElement>(null);
  useEffect(() => {
    let raf = 0;
    const calc = () => {
      const s = sec.current, t = track.current;
      if (!s || !t) return;
      const r = s.getBoundingClientRect();
      const total = r.height - innerHeight;
      const p = Math.min(1, Math.max(0, total > 0 ? -r.top / total : 0));
      const max = Math.max(0, t.scrollWidth - innerWidth);
      t.style.transform = `translate3d(${-p * max}px,0,0)`;
      if (bar.current) bar.current.style.transform = `scaleX(${p})`;
      t.querySelectorAll<HTMLElement>("[data-card]").forEach((c) => {
        const b = c.getBoundingClientRect();
        const d = Math.min(1, Math.abs(b.left + b.width / 2 - innerWidth / 2) / (innerWidth * 0.6));
        c.style.setProperty("--k", String(1 - d));
      });
    };
    const on = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(calc); };
    calc();
    addEventListener("scroll", on, { passive: true });
    addEventListener("resize", on);
    return () => { removeEventListener("scroll", on); removeEventListener("resize", on); cancelAnimationFrame(raf); };
  }, []);
  return (
    <section id="made" ref={sec} className="v2-section v2-show" data-theme={opposite(theme)}>
      <div className="stick">
        <div className="track" ref={track}>
          <div className="lead"><h2 className="v2-d">One sentence each.</h2></div>
          {SITES.map((s, i) => (
            <figure className="cd" data-card key={s.id}>
              <div className="frame"><SiteView site={s} /></div>
              <figcaption><span className="v2-mono">{String(i + 1).padStart(2, "0")}</span>{s.prompt}</figcaption>
            </figure>
          ))}
        </div>
        <div className="prog" aria-hidden="true"><i ref={bar as React.RefObject<HTMLElement & HTMLDivElement>} /></div>
      </div>
    </section>
  );
}
