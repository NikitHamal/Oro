import { useEffect, useRef } from "react";
import { LOOP_PATH } from "../components/Orobi";
import { Phone } from "../components/Phone";
import { seg, useScrollProgress } from "../lib/hooks";
import { SiteChat, SitePreview, stepsFor } from "./PhoneDemo";
import { CHAT0 } from "./ap/Chat";
import { SITES } from "./sites";

const WORDS = ["Describe.", "Build.", "Tweak.", "Publish."];
const site = SITES[1];
const N = stepsFor(site).length;

export function Chapters() {
  const { ref, p } = useScrollProgress<HTMLElement>();
  const path = useRef<SVGPathElement>(null);
  const dot = useRef<SVGCircleElement>(null);
  const active = Math.min(3, Math.floor(p * 4));
  const local = (i: number) => seg(p, i / 4, (i + 1) / 4);
  useEffect(() => {
    const el = path.current, d = dot.current;
    if (!el || !d) return;
    const pt = el.getPointAtLength(el.getTotalLength() * p);
    d.setAttribute("cx", String(pt.x)); d.setAttribute("cy", String(pt.y));
  }, [p]);
  const layer = (i: number) => ({ position: "absolute" as const, inset: 0, opacity: active === i ? 1 : 0, transition: "opacity .45s", pointerEvents: active === i ? ("auto" as const) : ("none" as const) });
  const typed = site.prompt.slice(0, Math.round(Math.min(1, local(0) / 0.8) * site.prompt.length));
  const rows = Math.min(N, Math.round(local(1) * (N + 1)));
  const word = (i: number) => (
    <div className="w" key={i} style={{ opacity: active === i ? 1 : 0.22, transform: `translateX(${active === i ? 0 : i < 2 ? 14 : -14}px)` }}>
      <span className="v2-mono">0{i + 1}</span>{WORDS[i]}
    </div>
  );
  return (
    <section id="how" ref={ref} className="v2-section v2-chap">
      <div className="stick">
        <svg className="lp" viewBox="200 500 1200 650" aria-hidden="true">
          <path ref={path} d={LOOP_PATH} fill="none" stroke="var(--outline-variant)" strokeWidth="9" />
          <path d={LOOP_PATH} fill="none" stroke="var(--magenta)" strokeWidth="13" strokeLinecap="round" pathLength={100} strokeDasharray={`${p * 100} 200`} />
          <circle ref={dot} r="26" fill="var(--magenta)" stroke="var(--background)" strokeWidth="10" />
        </svg>
        <div className="v2-wrap cols">
          <div className="col l">{word(0)}{word(1)}</div>
          <div className="cph">
            <Phone>
              <div style={layer(0)}><SiteChat site={site} state={{ ...CHAT0, typed, focus: typed.length > 0 }} /></div>
              <div style={layer(1)}><SiteChat site={site} state={{ ...CHAT0, sent: true, steps: rows, working: rows < N, done: rows >= N }} /></div>
              <div style={layer(2)}><SitePreview site={site} /></div>
              <div style={layer(3)}><SitePreview site={site} publish={Math.min(1, local(3) * 2.2)} /></div>
            </Phone>
          </div>
          <div className="col r">{word(2)}{word(3)}</div>
        </div>
        <div className="mob" aria-hidden="true">
          <div className="rail">{WORDS.map((w, i) => <i key={w}><b style={{ transform: `scaleX(${active > i ? 1 : active === i ? local(i) : 0})` }} /></i>)}</div>
          <div className="mw">{WORDS[active]}</div>
        </div>
      </div>
    </section>
  );
}
