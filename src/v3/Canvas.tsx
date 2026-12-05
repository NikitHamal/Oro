import { useEffect, useRef, useState } from "react";
import { Icon } from "../lib/icons";
import { Orobi } from "../components/Orobi";
import { Reveal } from "../components/Reveal";
import { SITES, SiteView } from "./sites";
import { opposite, useTheme } from "./theme";

const PW = 2200, PH = 980;

function Board({ x, y, w, h, name, children, pad = false }: { x: number; y: number; w: number; h: number; name: string; children: React.ReactNode; pad?: boolean }) {
  return (
    <div className="cv-board" style={{ left: x, top: y, width: w }}>
      <span className="cv-name">{name}</span>
      <div className="cv-art" style={{ height: h, padding: pad ? 28 : 0 }}>{children}</div>
    </div>
  );
}

const Slide = () => (
  <div className="cv-slide">
    <small className="v2-mono">Q3 review</small>
    <b>Sales up<br />38 percent.</b>
    <div className="bars">{[22, 34, 30, 52, 70].map((v, i) => <i key={i} style={{ height: `${v}%`, background: i === 4 ? "#F800F8" : undefined }} />)}</div>
  </div>
);

const Proto = () => (
  <div className="cv-proto">
    {["Home", "Menu", "Order"].map((n, i) => (
      <div className="step" key={n}>
        <div className="scr"><b>{n}</b><i style={{ width: "86%" }} /><i style={{ width: "58%" }} /><u /><em /></div>
        {i < 2 && <svg viewBox="0 0 40 20" width="40" height="20" aria-hidden="true"><path d="M2 10H34M27 3l8 7-8 7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>}
      </div>
    ))}
  </div>
);

const System = () => (
  <div className="cv-sys">
    <div className="sw">{["#111111", "#f4f4f4", "#e4e4e4", "#8a8a8a", "#F800F8"].map((c) => <i key={c} style={{ background: c }} />)}</div>
    <div className="type"><b>Aa</b><span>Poppins<br />Regular, Medium, Semibold</span></div>
    <div className="btns"><span className="a">Filled</span><span>Tonal</span><span className="o">Outline</span></div>
    <div className="inp">Describe your site</div>
  </div>
);

const Video = () => (
  <div className="cv-video">
    <div className="play"><Icon name="play_arrow" size="l" /></div>
    <div className="tl"><i style={{ width: "26%" }} /><i style={{ width: "34%" }} /><i style={{ width: "22%" }} /><i style={{ width: "18%" }} /><u /></div>
  </div>
);

export function CanvasSection() {
  const theme = useTheme();
  const vp = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState({ x: 24, y: 0 });
  const [drag, setDrag] = useState(false);
  const [k, setK] = useState(1);
  const st = useRef({ px: 0, py: 0, x: 0, y: 0 });
  useEffect(() => {
    const fit = () => setK(Math.min(1, Math.max(0.42, (vp.current?.clientWidth ?? 1200) / 1150)));
    fit();
    addEventListener("resize", fit);
    return () => removeEventListener("resize", fit);
  }, []);
  const clamp = (x: number, y: number) => {
    const w = vp.current?.clientWidth ?? 1200, h = vp.current?.clientHeight ?? 600;
    return { x: Math.min(24, Math.max(Math.min(24, w - PW * k), x)), y: Math.min(24, Math.max(Math.min(24, h - PH * k), y)) };
  };
  return (
    <section id="canvas" className="v2-section" data-theme={opposite(theme)} style={{ padding: "clamp(80px, 12vw, 180px) 0" }}>
      <div className="v2-wrap">
        <Reveal><h2 className="v2-d" style={{ fontSize: "clamp(44px, 7vw, 120px)", margin: "0 0 clamp(32px, 5vw, 64px)" }}>Sites. Slides.<br />Prototypes. Video.</h2></Reveal>
        <div className="cv" ref={vp} data-drag={drag} style={{ backgroundPosition: `${pos.x}px ${pos.y}px`, height: Math.min(680, Math.round(PH * k + 64)) }}
          onPointerDown={(e) => { e.currentTarget.setPointerCapture(e.pointerId); st.current = { px: e.clientX, py: e.clientY, x: pos.x, y: pos.y }; setDrag(true); }}
          onPointerMove={(e) => drag && setPos(clamp(st.current.x + e.clientX - st.current.px, st.current.y + e.clientY - st.current.py))}
          onPointerUp={() => setDrag(false)} onPointerCancel={() => setDrag(false)}>
          <div className="plane" style={{ width: PW, height: PH, transform: `translate3d(${pos.x}px, ${pos.y}px, 0) scale(${k})`, transformOrigin: "0 0" }}>
            <Board x={60} y={90} w={760} h={460} name="Site"><SiteView site={SITES[5]} /></Board>
            <div className="cv-pin" style={{ left: 600, top: 300 }}><span>1</span><div>Make the grid three wide</div></div>
            <Board x={900} y={40} w={560} h={315} name="Slides"><Slide /></Board>
            <Board x={900} y={440} w={560} h={430} name="Prototype" pad><Proto /></Board>
            <Board x={1540} y={90} w={420} h={430} name="Design system" pad><System /></Board>
            <Board x={1540} y={600} w={560} h={315} name="Video"><Video /></Board>
            <div className="cv-orobi"><Orobi width={74} track /></div>
          </div>
          <div className="cv-tools" onPointerDown={(e) => e.stopPropagation()}>
            {(["ads_click", "pin", "comment", "layers"] as const).map((n, i) => <span key={n} className={i === 0 ? "on" : ""}><Icon name={n} size="l" /></span>)}
          </div>
        </div>
      </div>
    </section>
  );
}
