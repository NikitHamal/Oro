import { Loop, Orobi } from "../components/Orobi";
import { Icon } from "../lib/icons";
import { ease, seg, useScrollProgress } from "../lib/hooks";

const OLD = [
  { t: "npm ERR! ERESOLVE", x: -38, y: -32, r: -7 },
  { t: "Install Node.js 20", x: 6, y: -40, r: 4 },
  { t: "Sign in to continue", x: 36, y: -30, r: -4 },
  { t: "Paste your API key", x: -43, y: -6, r: 5 },
  { t: "Choose a framework", x: 42, y: -4, r: -6 },
  { t: "Open a laptop", x: -34, y: 24, r: -5 },
  { t: "Set up a bundler", x: -4, y: 38, r: 7 },
  { t: "Update required", x: 33, y: 30, r: 4 },
  { t: "Billing details", x: -18, y: -18, r: 8 },
  { t: "Configure git", x: 20, y: -16, r: -9 },
  { t: "Install an IDE", x: -22, y: 14, r: 3 },
  { t: "Pay to publish", x: 22, y: 12, r: -3 },
];
const SENTENCE = "A site for my bakery, with a menu and a map";

export function Pile() {
  const { ref, p } = useScrollProgress<HTMLElement>();
  const collapse = ease(seg(p, 0.05, 0.5));
  const born = ease(seg(p, 0.4, 0.6));
  const typed = Math.round(seg(p, 0.62, 0.9) * SENTENCE.length);
  return (
    <section ref={ref} style={{ height: "300vh" }} aria-label="All this, or one sentence">
      <div className="sticky top-0 h-screen overflow-hidden">
        <h2 className="display h-lg absolute inset-x-0 top-[17vh] z-10 text-center">
          <span style={{ color: p > 0.45 ? "var(--on-surface-variant)" : "var(--on-background)", transition: "color .4s" }}>All this,</span>
          <br />
          <span style={{ opacity: born, transform: `translateY(${(1 - born) * 24}px)`, display: "inline-block" }}>or one sentence.</span>
        </h2>
        <div className="absolute inset-0">
          {OLD.map((c, i) => {
            const k = collapse;
            const o = 1 - seg(k, 0.6, 1);
            return (
              <div key={c.t} className="absolute whitespace-nowrap rounded-2xl px-4 py-3 text-[12px] sm:text-[14px]"
                style={{
                  left: `calc(50% + ${c.x * (1 - k)}vw)`, top: `calc(50% + ${c.y * (1 - k) * 0.9}vh)`,
                  transform: `translate(-50%, -50%) rotate(${c.r * (1 - k)}deg) scale(${1 - k * 0.7})`,
                  opacity: o, background: "var(--sc-low)", border: "1px solid var(--outline-variant)", fontFamily: "var(--mono)", color: "var(--on-surface-variant)",
                  display: "flex", gap: 8, alignItems: "center", zIndex: i,
                }}>
                <Icon name="close" size="s" />{c.t}
              </div>
            );
          })}
        </div>
        <div className="absolute inset-x-0 top-[58vh] flex flex-col items-center gap-8" style={{ opacity: born, transform: `scale(${0.6 + born * 0.4})` }}>
          <div style={{ width: "clamp(120px, 16vw, 200px)" }}><Orobi width="100%" track /></div>
        </div>
        <div className="absolute inset-x-0 bottom-[9vh] flex justify-center px-5" style={{ opacity: seg(p, 0.58, 0.66) }}>
          <div className="flex w-full max-w-[640px] items-center gap-3 rounded-[32px] py-3 pr-3 pl-6 text-[15px] sm:text-[18px]" style={{ background: "var(--sc-low)" }}>
            <span className="flex-1">{SENTENCE.slice(0, typed)}<span className="caret" /></span>
            <span className="grid size-12 place-items-center rounded-full" style={{ background: "var(--primary)", color: "var(--on-primary)" }}><Loop width={26} color="currentColor" spin={false} stroke={110} /></span>
          </div>
        </div>
      </div>
    </section>
  );
}
