import { Orobi } from "./components/Orobi";
import { PlayBadge } from "./components/Play";
import { Footer } from "./components/Footer";

const LINKS = [
  { href: "#top", label: "Run" },
  { href: "#agents", label: "Subagents" },
  { href: "#training", label: "Training" },
  { href: "#ship", label: "Ship" },
];

export function Finale() {
  return (
    <>
      <section id="get" className="o-finale">
        <div className="o-wrap">
          <div className="o-finale-orobi"><Orobi width="100%" track /></div>
          <h2 className="o-d o-h2">Coming soon.</h2>
          <PlayBadge />
        </div>
      </section>
      <Footer links={LINKS} />
    </>
  );
}
