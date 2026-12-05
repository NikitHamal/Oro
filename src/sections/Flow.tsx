import { Phone } from "../components/Phone";
import { ChatScreen, PROMPT } from "../screens/Chat";
import { PreviewScreen } from "../screens/Preview";
import { PublishScreen } from "../screens/Publish";
import { seg, useScrollProgress } from "../lib/hooks";

const STEPS = ["Describe it.", "Watch it build.", "Tweak it live.", "Publish it."];
const MOB = ["Describe.", "Build.", "Tweak.", "Publish."];

const PW = "min(360px, 68vw, calc((100svh - 250px) * 0.462))";

export function Flow() {
  const { ref, p } = useScrollProgress<HTMLElement>();
  const active = Math.min(3, Math.floor(p * 4 - 0.001 + 0.0001 * 0));
  const local = (i: number) => seg(p, i / 4, (i + 1) / 4);
  const show = (i: number) => ({ position: "absolute" as const, inset: 0, opacity: active === i ? 1 : 0, transition: "opacity .45s", pointerEvents: active === i ? ("auto" as const) : ("none" as const) });
  const typedLen = Math.round(Math.min(1, local(0) / 0.8) * PROMPT.length);
  const rows = Math.min(5, Math.round(local(1) * 6));
  return (
    <section id="how" ref={ref} style={{ height: "420vh" }}>
      <div className="sticky top-0 flex h-[100svh] items-center pt-16 md:pt-0">
        <div className="wrap grid items-center gap-5 md:grid-cols-2 md:gap-16">
          <div className="order-2 md:order-1">
            <div className="flex flex-col items-center gap-4 md:hidden" style={{ width: PW, marginInline: "auto" }} aria-hidden="true">
              <div className="flex w-full gap-1.5">
                {STEPS.map((_, i) => (
                  <span key={i} className="h-1 flex-1 overflow-hidden rounded-full" style={{ background: "var(--sc-highest)" }}>
                    <i className="block h-full" style={{ width: `${(active > i ? 1 : active === i ? local(i) : 0) * 100}%`, background: "var(--magenta)" }} />
                  </span>
                ))}
              </div>
              <div className="display" style={{ fontSize: "clamp(40px, 11.5vw, 64px)" }}>{MOB[active]}</div>
            </div>
            <ol className="hidden flex-col gap-3 md:flex">
              {STEPS.map((s, i) => (
                <li key={s} className="display h-lg transition-all duration-500" style={{ opacity: active === i ? 1 : 0.22, transform: `translateX(${active === i ? 0 : -8}px)`, fontSize: "clamp(30px, 6vw, 84px)" }}>
                  {s}
                </li>
              ))}
            </ol>
            <div className="mt-10 hidden gap-2 md:flex" aria-hidden="true">
              {STEPS.map((_, i) => (
                <span key={i} className="h-1 flex-1 overflow-hidden rounded-full" style={{ background: "var(--sc-highest)", maxWidth: 90 }}>
                  <i className="block h-full" style={{ width: `${(active > i ? 1 : active === i ? local(i) : 0) * 100}%`, background: "var(--on-background)" }} />
                </span>
              ))}
            </div>
          </div>
          <div className="order-1 mx-auto md:order-2" style={{ width: PW }}>
            <Phone>
              <div style={show(0)}><ChatScreen typed={PROMPT.slice(0, typedLen)} /></div>
              <div style={show(1)}><ChatScreen sent rows={rows} working={rows < 5} done={rows >= 5} plan={Math.max(0, Math.min(4, rows - 1))} /></div>
              <div style={show(2)}><PreviewScreen interactive /></div>
              <div style={show(3)}><PublishScreen progress={Math.min(1, local(3) * 2.2)} /></div>
            </Phone>
          </div>
        </div>
      </div>
    </section>
  );
}
