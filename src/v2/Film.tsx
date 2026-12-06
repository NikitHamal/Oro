import { useEffect, useRef, useState, type CSSProperties } from "react";
import { Phone } from "../components/Phone";
import { PlayBadge } from "../components/Play";
import { LOOP_PATH } from "../components/Orobi";
import { SubagentAll, SubagentChat, SubagentDetail } from "../ap/Subagents";
import { TrainChat } from "../ap/TrainChat";
import { SiteChat, SitePreview } from "../PhoneDemo";
import { SITES } from "../sites";
import { M } from "../ap/M";
import { reduced, useScrollProgress } from "../lib/hooks";
import { AT, TOTAL, chapterAt, delegateOpen, delegateT, delegateView, poseAt, shipAt, trainK, type Chapter } from "./timeline";

const SITE = SITES[0];

/** Headline per chapter: [text, dim] lines. */
const TITLES: [string, boolean][][] = [
  [["Software", false], ["engineering,", false], ["in your pocket.", true]],
  [["Fan out.", false], ["Verify. Merge.", true]],
  [["Train on", false], ["Kaggle, Colab.", true]],
  [["Build. Preview.", false], ["Publish.", true]],
];

/** The hero plays the subagent run once on its own, then hands it to the scroll. */
function useAutoClock(max: number, speed: number) {
  const [t, setT] = useState(reduced() ? max : 0);
  useEffect(() => {
    if (reduced()) return;
    let raf = 0, cur = 0, last = performance.now() + 700;
    const tick = (now: number) => {
      if (now > last) {
        cur = Math.min(max, cur + Math.min(0.1, (now - last) / 1000) * speed);
        setT(cur);
        last = now;
      }
      if (cur < max) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [max, speed]);
  return t;
}

function Screen({ ch, p, auto }: { ch: Chapter; p: number; auto: number }) {
  if (ch <= 1) {
    const t = delegateT(p, auto);
    const view = delegateView(t);
    return (
      <>
        <SubagentChat t={t} open={delegateOpen(t)} />
        <div className="sg-layer" data-on={view !== "chat"}><SubagentAll t={t} /></div>
        <div className="sg-layer d" data-on={view === "detail"}><SubagentDetail t={Math.max(t, 22)} id="b1" /></div>
      </>
    );
  }
  if (ch === 2) return <TrainChat k={trainK(p)} />;
  const s = shipAt(p, SITE);
  return (
    <>
      <SiteChat site={SITE} state={s.chat} />
      <div className="v2-layer" data-on={s.preview}><SitePreview site={SITE} reveal={s.reveal} publish={s.publish} /></div>
    </>
  );
}

export function Film() {
  const { ref, p } = useScrollProgress<HTMLElement>();
  const auto = useAutoClock(14, 2.2);
  const stage = useRef<HTMLDivElement>(null);
  const ch = chapterAt(p);
  const pose = poseAt(p);

  useEffect(() => {
    const el = stage.current;
    if (!el || reduced()) return;
    const mv = (e: PointerEvent) => {
      el.style.setProperty("--mx", String(Math.max(-1, Math.min(1, (e.clientX / innerWidth - 0.5) * 2))));
      el.style.setProperty("--my", String(Math.max(-1, Math.min(1, (e.clientY / innerHeight - 0.5) * 2))));
    };
    addEventListener("pointermove", mv);
    return () => removeEventListener("pointermove", mv);
  }, []);

  const vars = { "--px": pose.x, "--ry": `${pose.ry}deg`, "--sc": pose.sc, "--hero": pose.hero, "--cp": pose.cp, "--p": p } as CSSProperties;
  const side = ch === 2 ? "r" : "l";
  const mark = (v: number) => `${((v - 0.001) * (TOTAL - 100)).toFixed(1)}svh`;

  return (
    <section id="top" ref={ref} className="f-film" style={{ height: `${TOTAL}svh` }}>
      <div id="agents" className="f-anchor" style={{ top: mark(AT.delegate[0]) }} />
      <div id="training" className="f-anchor" style={{ top: mark(AT.train[0]) }} />
      <div id="ship" className="f-anchor" style={{ top: mark(AT.ship[0]) }} />
      <div className="f-stick" ref={stage} style={vars}>
        <svg className="f-loop" viewBox="200 500 1200 650" aria-hidden="true">
          <path d={LOOP_PATH} pathLength={100} className="base" />
          <path d={LOOP_PATH} pathLength={100} className="prog" style={{ strokeDasharray: `${(p * 100).toFixed(2)} 100`, opacity: p > 0.004 ? 1 : 0 }} />
        </svg>
        <div className="f-copy" data-side={side}>
          <h2 key={ch} className="o-d f-h" data-hero={ch === 0}>
            {TITLES[ch].map(([text, dim], i) => (
              <span className="ln" key={text}><span className={dim ? "dim" : ""} style={{ animationDelay: `${i * 90}ms` }}>{text}</span></span>
            ))}
          </h2>
          <div className="o-ctas f-ctas" data-on={ch === 0}>
            <PlayBadge />
            <a href="#agents" className="o-ghost">Watch a run<M n="arrow_forward" s={18} /></a>
          </div>
        </div>
        <div className="f-phone">
          <Phone><Screen ch={ch} p={p} auto={auto} /></Phone>
        </div>
        <i className="f-cue" aria-hidden="true" />
      </div>
    </section>
  );
}
