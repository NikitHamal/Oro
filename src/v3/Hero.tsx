import { PlayBadge } from "../components/Play";
import { useInView } from "../lib/hooks";
import { PhoneDemo } from "./PhoneDemo";
import { SITES } from "./sites";

const site = SITES[1];

/** The v1 hero: same phone size, no Orobi mark on top. */
export function Hero() {
  const { ref, live } = useInView<HTMLDivElement>(0.2);
  return (
    <section id="top" className="v3-hero">
      <div className="wrap v3-hero-grid">
        <div className="v3-hero-copy">
          <h1 className="display h-xl hero-h" style={{ animation: "rise-in 1s var(--emph) both" }}>
            <span className="dim">Describe it.</span>
            <br />Orobi builds it.
          </h1>
          <div className="v3-hero-cta" style={{ animation: "rise-in 1s .2s var(--emph) both" }}>
            <PlayBadge />
            <a href="#how" className="pill tonal v3-how">How it works</a>
          </div>
        </div>
        <div ref={ref} className="v3-hero-phone" style={{ animation: "rise-in 1.1s .1s var(--emph) both" }}>
          <PhoneDemo site={site} active={live} publish />
        </div>
      </div>
    </section>
  );
}
