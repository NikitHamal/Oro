import { useState, type ReactNode } from "react";
import { Icon, type IconName } from "../lib/icons";
import { Loop, Orobi } from "../components/Orobi";
import { Reveal } from "../components/Reveal";
import { Site } from "../screens/Site";

const box = { background: "var(--sc-high)", borderRadius: 16 } as const;
const line = (w: number, o = 0.25) => <i style={{ display: "block", height: 8, width: `${w}%`, borderRadius: 4, background: "var(--on-surface)", opacity: o }} />;

function Build() {
  return (
    <div className="grid h-full grid-cols-1 gap-4 sm:grid-cols-[0.8fr_1fr]">
      <div style={{ ...box, padding: 18 }} className="hidden flex-col gap-3 text-[13px] sm:flex">
        {[["folder", "css"], ["description", "index.html"], ["description", "style.css"], ["description", "gallery.js"]].map(([ic, n], i) => (
          <div key={n} className="flex items-center gap-2 mono !bg-transparent !p-0" style={{ paddingLeft: i === 1 || i === 2 ? 0 : 0, opacity: i === 1 ? 1 : 0.6 }}><Icon name={ic as IconName} size="s" />{n}</div>
        ))}
        <div className="mt-2 flex flex-col gap-2">{line(80)}{line(55)}{line(68)}{line(40)}{line(74)}</div>
      </div>
      <div style={{ ...box, overflow: "hidden", position: "relative", minHeight: 420 }}><div style={{ position: "absolute", left: "50%", top: 0, width: 412, height: "135%", transform: "translateX(-50%) scale(.74)", transformOrigin: "top center" }}><Site dark /></div></div>
    </div>
  );
}

function Prototype() {
  const screens = ["Home", "Menu", "Order"];
  return (
    <div className="flex h-full items-center justify-center gap-3 sm:gap-8">
      {screens.map((s, i) => (
        <div key={s} className="flex items-center gap-3 sm:gap-8">
          <div style={{ width: "min(24vw, 130px)", aspectRatio: "412 / 760", borderRadius: 22, border: "1.5px solid var(--outline)", background: "var(--sc-high)", padding: 10, position: "relative" }} className="flex flex-col gap-2">
            <div style={{ fontSize: 11, fontWeight: 600 }}>{s}</div>
            {line(90)}{line(60)}
            <div style={{ flex: 1, borderRadius: 10, background: "var(--sc-highest)" }} />
            <div style={{ height: 22, borderRadius: 11, background: "var(--primary)" }} />
            {i < 2 && <span className="absolute grid size-6 place-items-center rounded-full" style={{ right: 12, bottom: 14, border: "2px solid #f800f8", background: "rgba(248,0,248,.18)" }} />}
          </div>
          {i < 2 && <Icon name="arrow_forward" size="l" className="dim" />}
        </div>
      ))}
    </div>
  );
}

function Slides() {
  return (
    <div className="flex h-full flex-col gap-3">
      <div style={{ ...box, flex: 1, padding: "7%", background: "var(--inverse-surface)", color: "var(--inverse-on-surface)" }} className="flex flex-col justify-end">
        <div style={{ font: "600 clamp(28px,5vw,60px)/1 var(--font)", letterSpacing: "-.045em" }}>Light, kept.</div>
        <div className="mt-3 text-[13px] opacity-60">Mara Ilves, 2025</div>
      </div>
      <div className="grid grid-cols-4 gap-3">
        {[0, 1, 2, 3].map((i) => (
          <div key={i} style={{ ...box, aspectRatio: "16 / 9", padding: 8, outline: i === 0 ? "2px solid var(--on-surface)" : "none" }} className="flex flex-col gap-1.5">{line(60, 0.5)}{line(80)}{line(40)}</div>
        ))}
      </div>
    </div>
  );
}

function Video() {
  return (
    <div className="flex h-full flex-col gap-4">
      <div style={{ ...box, flex: 1, background: "#000" }} className="grid place-items-center"><div className="flex flex-col items-center gap-5"><Orobi width={110} skin="#fddfc6" eye="#1a1f4a" /><Loop width={44} /></div></div>
      <div className="flex items-center gap-3">
        <Icon name="play_arrow" size="l" />
        <div className="relative h-1.5 flex-1 overflow-hidden rounded-full" style={{ background: "var(--sc-highest)" }}>
          <i className="absolute inset-y-0 left-0 block rounded-full" style={{ background: "var(--on-surface)", animation: "scrub 6s linear infinite" }} />
        </div>
        <span className="mono !bg-transparent !p-0 text-[12px] dim">0:15</span>
      </div>
    </div>
  );
}

function Artifact() {
  return (
    <div className="relative h-full overflow-hidden rounded-2xl" style={{ background: "var(--sc-high)", backgroundImage: "radial-gradient(var(--outline-variant) 1.2px, transparent 1.2px)", backgroundSize: "22px 22px" }}>
      {[[6, 14, 28, 62], [38, 8, 28, 70], [70, 20, 24, 56]].map(([l, t, w, h], i) => (
        <div key={i} className="absolute flex flex-col gap-2 p-3" style={{ left: `${l}%`, top: `${t}%`, width: `${w}%`, height: `${h}%`, background: "var(--surface)", borderRadius: 12, border: "1px solid var(--outline-variant)" }}>{line(60, 0.5)}{line(80)}<div style={{ flex: 1, borderRadius: 8, background: "var(--sc-high)" }} /></div>
      ))}
      <span className="absolute grid size-8 place-items-center rounded-full text-[12px] font-semibold" style={{ left: "58%", top: "30%", background: "#f800f8", color: "#fff" }}>1</span>
      <div className="absolute rounded-2xl px-4 py-3 text-[13px]" style={{ left: "62%", top: "40%", background: "var(--inverse-surface)", color: "var(--inverse-on-surface)" }}>Make this bigger</div>
    </div>
  );
}

function System() {
  const sw = ["#151515", "#555555", "#838383", "#d7d7d7", "#f2f2f2", "#fddfc6"];
  return (
    <div className="grid h-full grid-cols-[1fr_1fr] gap-4">
      <div style={{ ...box, padding: 20 }} className="flex flex-col justify-between">
        <div style={{ font: "600 clamp(60px,9vw,110px)/1 var(--font)", letterSpacing: "-.05em" }}>Aa</div>
        <div className="flex flex-col gap-2">{line(90, 0.5)}{line(70)}{line(50)}</div>
      </div>
      <div className="flex flex-col gap-4">
        <div className="grid flex-1 grid-cols-3 gap-2">{sw.map((c) => <i key={c} style={{ background: c, borderRadius: 14, border: "1px solid var(--outline-variant)" }} />)}</div>
        <div style={{ ...box, padding: "14px 18px" }} className="flex items-baseline gap-2"><span style={{ font: "600 36px/1 var(--font)", letterSpacing: "-.04em" }}>150</span><span className="text-[13px] dim">design systems</span></div>
      </div>
    </div>
  );
}

const MODES: { n: string; icon: IconName; v: () => ReactNode }[] = [
  { n: "Build", icon: "web", v: Build },
  { n: "Prototype", icon: "layers", v: Prototype },
  { n: "Slides", icon: "slideshow", v: Slides },
  { n: "Video", icon: "movie", v: Video },
  { n: "Artifact", icon: "comment", v: Artifact },
  { n: "Design system", icon: "palette", v: System },
];

export function Modes() {
  const [i, setI] = useState(0);
  const V = MODES[i].v;
  return (
    <section id="modes" className="wrap py-24 md:py-40">
      <Reveal><h2 className="display h-lg mb-12 max-w-[900px] md:mb-16">Not just websites.</h2></Reveal>
      <Reveal>
        <div className="grid grid-cols-[minmax(0,1fr)] gap-4 lg:grid-cols-[320px_minmax(0,1fr)]">
          <div className="tabs row lg:!flex-col" role="tablist">
            {MODES.map((m, k) => (
              <button key={m.n} role="tab" aria-selected={i === k} className={`tab ${i === k ? "on" : ""}`} onClick={() => setI(k)}>
                <Icon name={m.icon} size="l" />{m.n}
              </button>
            ))}
          </div>
          <div className="card p-4 sm:p-7" style={{ minHeight: "clamp(340px, 46vw, 520px)" }}>
            <div key={i} className="h-full" style={{ animation: "rise-in .6s var(--emph) both", minHeight: "inherit" }}><V /></div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
