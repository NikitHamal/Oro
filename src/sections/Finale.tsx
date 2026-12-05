import { Orobi } from "../components/Orobi";
import { PlayBadge } from "../components/Play";
import { Reveal } from "../components/Reveal";
import { Footer } from "../components/Footer";

export function Finale() {
  return (
    <section className="relative overflow-hidden pt-28 text-center md:pt-44">
      <div className="wrap flex flex-col items-center pb-24 md:pb-28">
        <Reveal><div style={{ width: "clamp(180px, 26vw, 340px)" }}><Orobi width="100%" track /></div></Reveal>
        <Reveal delay={100}><h2 className="display h-xl mt-10">Coming soon.</h2></Reveal>
        <Reveal delay={200}><div className="mt-10"><PlayBadge /></div></Reveal>
      </div>
      <Footer links={[{ href: "#how", label: "How it works" }, { href: "#features", label: "Features" }, { href: "#modes", label: "Modes" }]} />
    </section>
  );
}
