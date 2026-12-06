import { useEffect, useRef, useState } from "react";
import { Phone } from "./components/Phone";
import { PlayBadge } from "./components/Play";
import { LOOP_PATH } from "./components/Orobi";
import { SubagentChat, T_END } from "./ap/Subagents";
import { useInView } from "./lib/hooks";
import { useRunClock } from "./lib/clock";
import { M } from "./ap/M";

export function Hero() {
  const { ref, live } = useInView<HTMLElement>(0.1);
  const t = useRunClock(T_END, 2.8, live);
  const stage = useRef<HTMLDivElement>(null);
  const [m, setM] = useState({ x: 0, y: 0 });
  useEffect(() => {
    const el = stage.current;
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const mv = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      setM({ x: Math.max(-1, Math.min(1, ((e.clientX - r.left) / r.width - 0.5) * 2)), y: Math.max(-1, Math.min(1, ((e.clientY - r.top) / r.height - 0.5) * 2)) });
    };
    addEventListener("pointermove", mv);
    return () => removeEventListener("pointermove", mv);
  }, []);
  const open = (t > 6 && t < 23) || t > 30;
  return (
    <section id="top" ref={ref} className="o-hero">
      <svg className="o-bgloop" viewBox="200 500 1200 650" aria-hidden="true">
        <path d={LOOP_PATH} pathLength={100} className="base" />
        <path d={LOOP_PATH} pathLength={100} className="glint" />
      </svg>
      <div className="o-wrap o-hero-grid">
        <div className="o-hero-copy">
          <h1 className="o-d o-h1">
            <span className="ln"><span>Engineering,</span></span>
            <span className="ln"><span className="dim">in parallel.</span></span>
          </h1>
          <div className="o-ctas">
            <PlayBadge />
            <a href="#agents" className="o-ghost">Watch a run<M n="arrow_forward" s={18} /></a>
          </div>
        </div>
        <div className="o-hero-stage" ref={stage} style={{ "--mx": m.x, "--my": m.y } as React.CSSProperties}>
          <div className="o-phone">
            <Phone><SubagentChat t={t} open={open} /></Phone>
          </div>
        </div>
      </div>
    </section>
  );
}
