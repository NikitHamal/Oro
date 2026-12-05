import { useEffect, useState } from "react";
import { Phone } from "../components/Phone";
import { Orobi } from "../components/Orobi";
import { PlayBadge } from "../components/Play";
import { ChatScreen, PROMPT, ROWS } from "../screens/Chat";
import { PreviewScreen } from "../screens/Preview";
import { PublishScreen } from "../screens/Publish";
import { reduced, useInView } from "../lib/hooks";

type S = { typed: string; sent: boolean; rows: number; working: boolean; done: boolean; plan: number; preview: boolean; publish: boolean; progress: number };
const INIT: S = { typed: "", sent: false, rows: 0, working: false, done: false, plan: -1, preview: false, publish: false, progress: 0 };
const FINAL: S = { ...INIT, typed: "", sent: true, rows: 5, done: true, plan: 4 };

function useDemo(active: boolean) {
  const [s, setS] = useState<S>(reduced() ? FINAL : INIT);
  useEffect(() => {
    if (!active || reduced()) return;
    let dead = false;
    const wait = (ms: number) => new Promise<void>((r) => setTimeout(r, ms));
    const set = (p: Partial<S>) => !dead && setS((o) => ({ ...o, ...p }));
    (async () => {
      while (!dead) {
        setS(INIT);
        await wait(900);
        for (let i = 1; i <= PROMPT.length && !dead; i++) { set({ typed: PROMPT.slice(0, i) }); await wait(i % 7 === 0 ? 55 : 28); }
        await wait(450);
        set({ typed: "", sent: true, working: true, plan: 0 });
        await wait(1000);
        for (let i = 1; i <= ROWS.length && !dead; i++) {
          set({ rows: i, plan: i >= 4 ? 3 : Math.max(0, i - 1) });
          await wait(760);
        }
        set({ working: false, done: true, plan: 4 });
        await wait(1500);
        set({ preview: true });
        await wait(3600);
        set({ publish: true, progress: 0 });
        await wait(500);
        set({ progress: 0.6 });
        await wait(900);
        set({ progress: 1 });
        await wait(3000);
        set({ publish: false, preview: false });
        await wait(900);
      }
    })();
    return () => { dead = true; };
  }, [active]);
  return s;
}

export function Hero() {
  const { ref, live } = useInView<HTMLDivElement>(0.2);
  const s = useDemo(live);
  const layer = (on: boolean, extra = "") => ({ position: "absolute" as const, inset: 0, transition: "transform .7s cubic-bezier(.05,.7,.1,1), opacity .4s", transform: on ? "none" : "translateY(104%)", opacity: on ? 1 : 0.0, ...(extra ? {} : {}) });
  return (
    <section id="top" className="relative overflow-hidden pt-28 pb-16 md:pt-32 md:pb-24">
      <div className="wrap grid items-center gap-14 lg:grid-cols-[1.3fr_0.7fr]">
        <div>
          <h1 className="display h-xl hero-h" style={{ animation: "rise-in 1s var(--emph) both" }}>
            <span className="dim">Describe it.</span>
            <br />Orobi builds it.
          </h1>
          <div className="mt-10 flex flex-wrap items-center gap-4" style={{ animation: "rise-in 1s .2s var(--emph) both" }}>
            <PlayBadge />
            <a href="#how" className="pill tonal" style={{ height: 64 }}>How it works</a>
          </div>
        </div>
        <div ref={ref} className="relative mx-auto mt-10 w-full max-w-[340px] lg:mt-0 lg:max-w-[330px]" style={{ animation: "rise-in 1.1s .1s var(--emph) both" }}>
          <div className="absolute left-1/2 z-10 -translate-x-1/2" style={{ top: "-9.5%", width: "42%" }}>
            <Orobi width="100%" track />
          </div>
          <Phone className="relative">
            <ChatScreen typed={s.typed} sent={s.sent} rows={s.rows} working={s.working} done={s.done} plan={s.plan} />
            <div style={layer(s.preview)}><PreviewScreen columns={2} /></div>
            <div style={{ position: "absolute", inset: 0, opacity: s.publish ? 1 : 0, pointerEvents: "none", transition: "opacity .4s" }}><PublishScreen progress={s.progress} /></div>
          </Phone>
        </div>
      </div>
    </section>
  );
}
