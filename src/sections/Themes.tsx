import { Phone } from "../components/Phone";
import { Reveal } from "../components/Reveal";
import { HomeScreen } from "../screens/Home";
import { ChatScreen } from "../screens/Chat";

export function Themes() {
  return (
    <section className="py-24 md:py-40" style={{ background: "var(--sc-lowest)" }}>
      <div className="wrap">
        <Reveal><h2 className="display h-lg mb-14 text-center md:mb-20">Light or dark.</h2></Reveal>
        <div className="mx-auto grid max-w-[1000px] grid-cols-2 items-start gap-4 sm:gap-12">
          <Reveal><Phone theme="light"><HomeScreen /></Phone></Reveal>
          <Reveal delay={150} className="md:mt-24">
            <Phone theme="dark"><ChatScreen sent rows={5} done plan={4} /></Phone>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
