import { useEffect, useState, type ReactNode } from "react";
import { Icon } from "../lib/icons";
import { Loop, Orobi } from "../components/Orobi";
import { Reveal } from "../components/Reveal";
import { Site } from "../screens/Site";
import { reduced, useInView } from "../lib/hooks";

function useTick(ms: number, n: number, live: boolean) {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (!live || reduced()) return;
    const t = setInterval(() => setI((x) => (x + 1) % n), ms);
    return () => clearInterval(t);
  }, [ms, n, live]);
  return i;
}

function Card({ title, span, children, delay = 0 }: { title: string; span: string; children: (live: boolean) => ReactNode; delay?: number }) {
  const { ref, live } = useInView<HTMLDivElement>(0.3);
  return (
    <div className={`${span} min-w-0`}>
      <Reveal delay={delay} className="h-full">
        <div ref={ref} className="card flex h-full flex-col">
          <div className="flex flex-1 items-center justify-center overflow-hidden p-5 sm:p-7" style={{ minHeight: 250 }}>{children(live)}</div>
          <div className="t px-6 pb-6 sm:px-8 sm:pb-8">{title}</div>
        </div>
      </Reveal>
    </div>
  );
}

function Ask({ live }: { live: boolean }) {
  const i = useTick(1800, 3, live);
  const o = [["Yes, place and year", "Under each photo"], ["No captions", "Just the photos"], ["You decide", ""]];
  return (
    <div className="ask w-full max-w-[380px]" style={{ background: "var(--sc-high)" }}>
      <div className="hd">Captions</div>
      <div className="q">Should the photos have captions?</div>
      {o.map(([a, b], k) => (
        <div key={a} className={`opt ${i === k ? "on" : ""}`} style={{ background: i === k ? undefined : "var(--sc-highest)" }}>
          <Icon name={i === k ? "radio_on" : "radio_off"} size="s" />
          <span>{a}{b && <small>{b}</small>}</span>
        </div>
      ))}
    </div>
  );
}

function Plan({ live }: { live: boolean }) {
  const i = useTick(1100, 6, live);
  const items = ["Lay out the page", "Write the styles", "Add the gallery", "Check on phone"];
  const n = Math.min(i, 4);
  return (
    <div className="plan w-full max-w-[380px]" style={{ background: "var(--sc-high)", margin: 0 }}>
      <div className="plan-head"><Icon name="checklist" size="s" /><span>Plan</span><span className="count">{n}/4</span></div>
      <div style={{ paddingBottom: 12 }}>
        {items.map((t, k) => (
          <div key={t} className={`plan-item ${k < n ? "done" : ""}`} style={{ padding: "5px 14px", fontSize: 14 }}>
            <Icon name={k < n ? "check_circle" : "radio_off"} size="s" />{t}
          </div>
        ))}
      </div>
    </div>
  );
}

function Undo({ live }: { live: boolean }) {
  const i = useTick(1600, 3, live);
  const rows = [["Run 3", "gallery.js", "+38"], ["Run 2", "style.css", "+96"], ["Run 1", "index.html", "+142"]];
  return (
    <div className="flex w-full max-w-[340px] flex-col gap-2">
      {rows.map(([r, f, a], k) => (
        <div key={r} className="flex items-center gap-3 rounded-2xl px-4 py-3 text-[13px] transition-colors duration-300" style={{ background: i === k ? "var(--inverse-surface)" : "var(--sc-high)", color: i === k ? "var(--inverse-on-surface)" : "var(--on-surface)" }}>
          <Icon name="history" size="s" />
          <span className="font-medium">{r}</span>
          <span className="mono !bg-transparent !p-0 opacity-70">{f}</span>
          <span className="add ml-auto mono !bg-transparent !p-0" style={{ color: i === k ? "#16a34a" : undefined }}>{a}</span>
        </div>
      ))}
    </div>
  );
}

function Inspect({ live }: { live: boolean }) {
  const i = useTick(2200, 2, live);
  return (
    <div className="relative w-full max-w-[340px] rounded-2xl p-6" style={{ background: "#f7f8fa", color: "#0e1117" }}>
      <div style={{ font: "700 10px var(--font)", letterSpacing: ".22em" }}>MARA ILVES</div>
      <div className="relative mt-5 inline-block">
        <div style={{ font: "600 38px/1 var(--font)", letterSpacing: "-.045em", padding: "4px 6px" }}>{i ? "Light, always." : "Light, kept."}</div>
        <span className="pointer-events-none absolute -inset-0.5" style={{ border: "1.5px solid #0e1117", borderRadius: 4 }} />
        {[[-4, -4], [-4, "calc(100% - 4px)"], ["calc(100% - 4px)", -4], ["calc(100% - 4px)", "calc(100% - 4px)"]].map(([l, t], k) => (
          <span key={k} className="absolute size-2 rounded-full" style={{ left: l, top: t, background: "#0e1117" }} />
        ))}
      </div>
      <div className="mt-8 flex gap-1.5">
        <span className="flex items-center gap-1 rounded-full px-3 py-1.5 text-[11px] font-semibold" style={{ background: "#0e1117", color: "#f7f8fa" }}><Icon name="edit" size="s" />Edit text</span>
        <span className="rounded-full px-3 py-1.5 text-[11px] font-semibold" style={{ background: "#e4e6ea" }}>Ask Orobi</span>
      </div>
    </div>
  );
}

function Voice({ live }: { live: boolean }) {
  return (
    <div className="flex flex-col items-center gap-7">
      <div className="relative grid size-20 place-items-center rounded-full" style={{ background: "var(--primary)", color: "var(--on-primary)" }}>
        {live && <span className="absolute inset-0 rounded-full" style={{ border: "2px solid var(--primary)", animation: "pulse-ring 1.8s ease-out infinite" }} />}
        <Icon name="mic" size="l" />
      </div>
      <div className="flex h-12 items-center gap-1.5">
        {Array.from({ length: 17 }).map((_, k) => (
          <i key={k} className="block w-1 rounded-full" style={{ height: 44, background: "var(--on-surface-variant)", animation: live ? `bar ${0.7 + (k % 5) * 0.13}s ease-in-out ${k * 0.05}s infinite` : undefined, transform: live ? undefined : "scaleY(.3)" }} />
        ))}
      </div>
    </div>
  );
}

function Background({ live }: { live: boolean }) {
  const i = useTick(1400, 7, live);
  return (
    <div className="w-full max-w-[340px] rounded-3xl p-4" style={{ background: "var(--sc-high)" }}>
      <div className="flex items-center gap-3">
        <div className="grid size-10 place-items-center rounded-xl" style={{ background: "var(--sc-highest)" }}><Orobi width={30} /></div>
        <div className="flex-1 text-[14px] font-medium">Orobi is working<div className="text-[12px] font-normal dim">{Math.min(i, 5) + 1} of 6 steps</div></div>
        <Loop width={30} />
      </div>
      <div className="bar mt-4"><i style={{ width: `${((Math.min(i, 5) + 1) / 6) * 100}%` }} /></div>
    </div>
  );
}

function Git() {
  return (
    <div className="flex w-full max-w-[340px] flex-col gap-3 text-[13px]">
      <div className="flex items-center gap-3 rounded-2xl px-4 py-3" style={{ background: "var(--sc-high)" }}>
        <Icon name="branch" size="s" /><span className="mono !bg-transparent !p-0">orobi/gallery</span>
        <span className="mono add ml-auto !bg-transparent !p-0">+276</span><span className="mono del !bg-transparent !p-0">-2</span>
      </div>
      <div className="flex items-center justify-center gap-2 rounded-full py-3.5 font-semibold" style={{ background: "var(--primary)", color: "var(--on-primary)" }}><Icon name="merge" size="s" />Open pull request</div>
    </div>
  );
}

function Secrets() {
  return (
    <div className="flex w-full max-w-[340px] flex-col gap-2 text-[13px]">
      {["STRIPE_KEY", "MAPS_TOKEN"].map((k) => (
        <div key={k} className="flex items-center gap-3 rounded-2xl px-4 py-3.5" style={{ background: "var(--sc-high)" }}>
          <Icon name="lock" size="s" /><span className="mono !bg-transparent !p-0">{k}</span>
          <span className="mono ml-auto tracking-widest dim !bg-transparent !p-0">••••••••</span>
        </div>
      ))}
    </div>
  );
}

const DEVICES = [
  { icon: "phone" as const, w: 412, h: 600, cols: 2, label: "Phone" },
  { icon: "tablet" as const, w: 800, h: 640, cols: 3, label: "Tablet" },
  { icon: "desktop" as const, w: 1200, h: 680, cols: 4, label: "Desktop" },
];
function Devices({ live }: { live: boolean }) {
  const i = useTick(2600, 3, live);
  const d = DEVICES[i];
  const boxW = 520, boxH = 300, s = Math.min(boxW / d.w, boxH / d.h);
  return (
    <div className="flex w-full flex-col items-center gap-6">
      <div className="seg w-full max-w-[420px]">
        {DEVICES.map((x, k) => <span key={x.label} className={i === k ? "on" : ""} style={{ display: "flex", justifyContent: "center", gap: 8, alignItems: "center" }}><Icon name={x.icon} size="s" />{x.label}</span>)}
      </div>
      <div style={{ width: boxW, height: boxH, maxWidth: "100%", display: "grid", placeItems: "center" }}>
        <div style={{ width: d.w * s, height: d.h * s, borderRadius: 14, overflow: "hidden", border: "1.5px solid var(--outline)", transition: "all .6s cubic-bezier(.05,.7,.1,1)", background: "#0e1117" }}>
          <div style={{ width: d.w, height: d.h, transform: `scale(${s})`, transformOrigin: "top left", transition: "transform .6s cubic-bezier(.05,.7,.1,1)" }}><Site columns={d.cols} dark /></div>
        </div>
      </div>
    </div>
  );
}

export function Features() {
  return (
    <section id="features" className="wrap py-24 md:py-40">
      <Reveal><h2 className="display h-lg mb-14 md:mb-20">More than a chat box.</h2></Reveal>
      <div className="grid grid-cols-[minmax(0,1fr)] gap-4 md:grid-cols-6">
        <Card span="md:col-span-3" title="Asks before it builds">{(l) => <Ask live={l} />}</Card>
        <Card span="md:col-span-3" title="A plan you can watch" delay={80}>{(l) => <Plan live={l} />}</Card>
        <Card span="md:col-span-2" title="Undo any run">{(l) => <Undo live={l} />}</Card>
        <Card span="md:col-span-2" title="Edit on the page" delay={80}>{(l) => <Inspect live={l} />}</Card>
        <Card span="md:col-span-2" title="Talk, don't type" delay={160}>{(l) => <Voice live={l} />}</Card>
        <Card span="md:col-span-2" title="Keeps working">{(l) => <Background live={l} />}</Card>
        <Card span="md:col-span-2" title="Pull requests" delay={80}>{() => <Git />}</Card>
        <Card span="md:col-span-2" title="Secrets stay sealed" delay={160}>{() => <Secrets />}</Card>
        <Card span="md:col-span-6" title="Every screen size">{(l) => <Devices live={l} />}</Card>
      </div>
    </section>
  );
}
