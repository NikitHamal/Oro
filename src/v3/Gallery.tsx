import { Phone } from "../components/Phone";
import { Reveal } from "../components/Reveal";
import { HomeScreen } from "./ap/Home";
import { SiteChat, SitePreview, stepsFor } from "./PhoneDemo";
import { CHAT0 } from "./ap/Chat";
import { SITES } from "./sites";

const site = SITES[0];
const done = { ...CHAT0, sent: true, steps: stepsFor(site).length, done: true };

/** The four screens people live in, drawn exactly as the app draws them. */
export function Gallery() {
  const cards: [string, React.ReactNode][] = [
    ["Projects", <HomeScreen />],
    ["Chat", <SiteChat site={site} state={done} />],
    ["Preview", <SitePreview site={site} />],
    ["Publish", <SitePreview site={site} publish={1} />],
  ];
  return (
    <section id="app" className="v2-section v3-gal">
      <div className="v2-wrap">
        <Reveal as="h2" className="v2-d v3-gal-h">The app, as it ships.</Reveal>
      </div>
      <div className="v3-gal-row">
        {cards.map(([label, screen], i) => (
          <Reveal key={label} delay={i * 90} className="v3-gal-card">
            <Phone>{screen}</Phone>
            <div className="v2-mono cap"><span>0{i + 1}</span>{label}</div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
