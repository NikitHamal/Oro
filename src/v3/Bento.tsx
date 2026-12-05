import { useEffect, useRef, useState, type ReactNode } from "react";
import { Icon } from "../lib/icons";
import { Loop, Orobi } from "../components/Orobi";
import { Reveal } from "../components/Reveal";
import { useInView } from "../lib/hooks";
import { SITES, SiteView } from "./sites";
import { Thumb } from "./Thumb";

function useTick(ms: number, n: number, live: boolean) {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (!live) return;
    const t = setInterval(() => setI((v) => (v + 1) % n), ms);
    return () => clearInterval(t);
  }, [ms, n, live]);
  return i;
}

function Tile({ span, title, children }: { span: string; title: string; children: (live: boolean) => ReactNode }) {
  const { ref, live, seen } = useInView<HTMLDivElement>(0.25);
  return (
    <div ref={ref} className={`bn ${span} reveal ${seen ? "in" : ""}`}>
      <h3 className="bn-t">{title}</h3>
      <div className="bn-body">{children(live)}</div>
    </div>
  );
}

function Resize() {
  const wrap = useRef<HTMLDivElement>(null);
  const [w, setW] = useState(380);
  const [drag, setDrag] = useState(false);
  const start = useRef({ x: 0, w: 0 });
  const max = () => Math.max(260, (wrap.current?.clientWidth ?? 900) - 64);
  const fit = (v: number) => Math.round(Math.max(Math.min(300, max()), Math.min(max(), v)));
  const presets: [string, "phone" | "tablet" | "desktop", () => number][] = [["Phone", "phone", () => 380], ["Tablet", "tablet", () => 720], ["Desktop", "desktop", () => 1200]];
  const cur = fit(w);
  return (
    <div className="bn-resize" ref={wrap}>
      <div className="bn-seg">
        {presets.map(([n, ic, f]) => (
          <button key={n} className={Math.abs(cur - fit(f())) < 4 ? "on" : ""} onClick={() => setW(fit(f()))}><Icon name={ic} size="s" />{n}</button>
        ))}
      </div>
      <div className="stage">
        <div className="frame" style={{ width: cur, transition: drag ? "none" : "width .6s var(--emph)" }}>
          <SiteView site={SITES[0]} />
          <span className="dim-chip v2-mono">{cur}</span>
        </div>
        <button className="grip" aria-label="Resize" style={{ left: `calc(50% + ${cur / 2 + 14}px)` }}
          onPointerDown={(e) => { e.currentTarget.setPointerCapture(e.pointerId); start.current = { x: e.clientX, w: cur }; setDrag(true); }}
          onPointerMove={(e) => drag && setW(fit(start.current.w + (e.clientX - start.current.x) * 2))}
          onPointerUp={() => setDrag(false)} onPointerCancel={() => setDrag(false)}
          onKeyDown={(e) => { if (e.key === "ArrowRight") setW(fit(cur + 24)); if (e.key === "ArrowLeft") setW(fit(cur - 24)); }} />
      </div>
    </div>
  );
}

function Time() {
  const [run, setRun] = useState(3);
  const rows = [["Run 1", "index.html", "+96"], ["Run 2", "style.css", "+88"], ["Run 3", "week.js", "+26"]];
  return (
    <div className="bn-time">
      <div className="tt" data-run={run}><div className="thumb"><Thumb site={SITES[3]} w={200} ratio={1.3} /></div></div>
      <div className="list">
        {rows.map(([r, f, a], k) => (
          <button key={r} className={run === k + 1 ? "on" : ""} onClick={() => setRun(k + 1)}>
            <Icon name="history" size="s" /><b>{r}</b><span className="v2-mono">{f}</span><span className="v2-mono add">{a}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

function Edit() {
  return (
    <div className="bn-edit">
      <div className="pad">
        <small>MARA ILVES</small>
        <div className="sel">
          <span contentEditable suppressContentEditableWarning spellCheck={false} aria-label="Editable heading">Light, kept.</span>
          <i /><i /><i /><i />
        </div>
      </div>
      <div className="chips"><span className="a"><Icon name="edit" size="s" />Edit text</span><span>Ask Orobi</span></div>
    </div>
  );
}

function Ask() {
  const [o, setO] = useState(1);
  const [busy, setBusy] = useState(false);
  useEffect(() => { if (!busy) return; const t = setTimeout(() => setBusy(false), 1600); return () => clearTimeout(t); }, [busy]);
  return (
    <div className="ask bn-ask">
      <div className="hd">Orobi asks</div>
      <div className="q">Who is it for?</div>
      {["Locals", "Visitors", "Both"].map((t, i) => (
        <button key={t} className={`opt ${o === i ? "on" : ""}`} onClick={() => setO(i)}>
          <Icon name={o === i ? "radio_on" : "radio_off"} size="s" />{t}
        </button>
      ))}
      <button className="btn filled" style={{ height: 44 }} onClick={() => setBusy(true)}>{busy ? <Loop width={26} color="currentColor" /> : "Build"}</button>
    </div>
  );
}

function Voice({ live }: { live: boolean }) {
  const [on, setOn] = useState(true);
  const run = on && live;
  return (
    <div className="bn-voice">
      <button className="mic" onClick={() => setOn((v) => !v)} aria-pressed={on} aria-label="Dictation">
        {run && <i />}<Icon name="mic" size="l" />
      </button>
      <div className="wave">
        {Array.from({ length: 19 }).map((_, k) => <i key={k} style={{ animation: run ? `bar ${0.7 + (k % 5) * 0.13}s ease-in-out ${k * 0.05}s infinite` : undefined, transform: run ? undefined : "scaleY(.25)" }} />)}
      </div>
    </div>
  );
}

function Away({ live }: { live: boolean }) {
  const i = useTick(1300, 7, live);
  const n = Math.min(i, 5) + 1;
  return (
    <div className="bn-away">
      <div className="row"><span className="ic-box"><Orobi width={30} /></span><div><b>Orobi is working</b><small>{n} of 6 steps</small></div><Loop width={30} /></div>
      <div className="bar"><i style={{ width: `${(n / 6) * 100}%` }} /></div>
    </div>
  );
}

function Git() {
  const [open, setOpen] = useState(false);
  return (
    <div className="bn-git">
      <div className="row"><Icon name="branch" size="s" /><span className="v2-mono">orobi/gallery</span><span className="v2-mono add">+276</span><span className="v2-mono del">-2</span></div>
      <button className={`pr ${open ? "done" : ""}`} onClick={() => setOpen((v) => !v)}>
        <Icon name={open ? "check_circle" : "merge"} size="s" />{open ? "Pull request opened" : "Open pull request"}
      </button>
    </div>
  );
}

function Secrets() {
  return (
    <div className="bn-sec">
      {["STRIPE_KEY", "MAPS_TOKEN", "MAIL_KEY"].map((k) => (
        <div className="row" key={k}><Icon name="lock" size="s" /><span className="v2-mono">{k}</span><span className="v2-mono dots">••••••••</span></div>
      ))}
    </div>
  );
}

export function Bento() {
  return (
    <section id="tools" className="v2-section" style={{ padding: "clamp(80px, 12vw, 180px) 0" }}>
      <div className="v2-wrap">
        <Reveal><h2 className="v2-d" style={{ fontSize: "clamp(44px, 7vw, 120px)", margin: "0 0 clamp(36px, 6vw, 80px)" }}>A studio in your pocket.</h2></Reveal>
        <div className="bn-grid">
          <Tile span="s4" title="Every screen size">{() => <Resize />}</Tile>
          <Tile span="s2" title="Undo any run">{() => <Time />}</Tile>
          <Tile span="s2" title="Edit on the page">{() => <Edit />}</Tile>
          <Tile span="s2" title="Asks before it builds">{() => <Ask />}</Tile>
          <Tile span="s2" title="Talk, don't type">{(l) => <Voice live={l} />}</Tile>
          <Tile span="s3" title="Keeps working">{(l) => <Away live={l} />}</Tile>
          <Tile span="s3" title="Pull requests">{() => <Git />}</Tile>
          <Tile span="s6" title="Secrets stay sealed">{() => <Secrets />}</Tile>
        </div>
      </div>
    </section>
  );
}
