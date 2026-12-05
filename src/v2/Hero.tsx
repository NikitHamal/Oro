import { useRef, useState } from "react";
import { Orobi, LOOP_PATH } from "../components/Orobi";
import { PlayBadge } from "../components/Play";
import { useInView } from "../lib/hooks";
import { PhoneDemo } from "./PhoneDemo";
import { SITES } from "./sites";
import { Thumb } from "./Thumb";

export function Hero() {
  const [i, setI] = useState(0);
  const { ref, live } = useInView<HTMLDivElement>(0.2);
  const stage = useRef<HTMLDivElement>(null);
  const move = (e: React.PointerEvent) => {
    const r = stage.current?.getBoundingClientRect();
    if (!r) return;
    const x = ((e.clientX - r.left) / r.width - 0.5) * 2, y = ((e.clientY - r.top) / r.height - 0.5) * 2;
    stage.current!.style.setProperty("--mx", String(Math.max(-1, Math.min(1, x))));
    stage.current!.style.setProperty("--my", String(Math.max(-1, Math.min(1, y))));
  };
  const n = SITES.length;
  return (
    <section id="top" className="v2-section v2-hero" onPointerMove={move}>
      <svg className="v2-bgloop" viewBox="200 500 1200 650" aria-hidden="true">
        <path d={LOOP_PATH} fill="none" stroke="var(--outline-variant)" strokeWidth="3" pathLength={100} vectorEffect="non-scaling-stroke" />
      </svg>
      <div className="v2-wrap v2-hero-grid" style={{ position: "relative" }}>
        <div>
          <h1 className="v2-d v2-h1"><span className="dim">One sentence.</span>One site.</h1>
          <div className="v2-hero-ctas"><PlayBadge /></div>
          <div className="v2-tabs" role="tablist" aria-label="Examples">
            {SITES.map((s, k) => (
              <button key={s.id} role="tab" aria-selected={k === i} className="v2-tab" onClick={() => setI(k)}>
                <b>{s.name}</b><span>{s.prompt}</span>
              </button>
            ))}
          </div>
        </div>
        <div ref={(el) => { stage.current = el; (ref as React.MutableRefObject<HTMLDivElement | null>).current = el; }} className="v2-stage">
          <div className="v2-float l"><Thumb site={SITES[(i + n - 1) % n]} w={190} /></div>
          <div className="v2-float r"><Thumb site={SITES[(i + 1) % n]} w={210} /></div>
          <div className="v2-phone">
            <div className="v2-orobi-perch"><Orobi width="100%" track /></div>
            <PhoneDemo site={SITES[i]} active={live} onDone={() => setI((k) => (k + 1) % n)} />
          </div>
        </div>
      </div>
    </section>
  );
}
