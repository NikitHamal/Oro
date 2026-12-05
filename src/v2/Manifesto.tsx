import { seg, useScrollProgress } from "../lib/hooks";

const TEXT = "Websites used to need a laptop, a toolchain, three accounts and a free weekend. Now they need a sentence.";
const HOT = new Set(["a", "sentence."]);

export function Manifesto() {
  const { ref, p } = useScrollProgress<HTMLElement>();
  const words = TEXT.split(" ");
  const last = words.length - 1;
  return (
    <section ref={ref} className="v2-section v2-mani" aria-label="Websites used to need more">
      <div>
        <div className="v2-wrap">
          <p>
            {words.map((w, i) => {
              const lit = seg(p, 0.08 + (i / words.length) * 0.62, 0.08 + ((i + 1) / words.length) * 0.62 + 0.02) > 0.5;
              const hot = i >= last - 1 && HOT.has(w);
              return <span key={i} className="w" style={{ color: hot ? (lit ? "var(--magenta)" : "var(--outline-variant)") : lit ? "var(--on-background)" : "var(--outline-variant)" }}>{w}{i < last ? " " : ""}</span>;
            })}
          </p>
        </div>
      </div>
    </section>
  );
}
