import { Orobi } from "../components/Orobi";
import { PlayBadge } from "../components/Play";
import { Reveal } from "../components/Reveal";
import { Footer } from "../components/Footer";

export function Finale() {
  return (
    <section className="v2-section v2-fin">
      <div className="v2-wrap" style={{ position: "relative", textAlign: "center" }}>
        <Reveal><div className="orobi"><Orobi width="100%" track /></div></Reveal>
        <Reveal delay={100}><h2 className="v2-d">Coming soon.</h2></Reveal>
        <Reveal delay={200}><div style={{ marginTop: 36, display: "flex", justifyContent: "center" }}><PlayBadge /></div></Reveal>
      </div>
      <div className="mark" aria-hidden="true">Oro</div>
      <Footer links={[{ href: "#how", label: "How it works" }, { href: "#app", label: "The app" }, { href: "#made", label: "Made with Oro" }, { href: "#tools", label: "Tools" }]} />
    </section>
  );
}
