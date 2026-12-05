const A = ["A site for my bakery", "A portfolio for my band", "A landing page for my app", "A menu for our restaurant", "A shop for my ceramics", "A booking page for my barber shop", "A wedding site with an RSVP"];
const B = ["A page for my podcast", "A site for my dog walking business", "A resume that does not look like a resume", "A tracker for my reading list", "A landing page for my newsletter", "A gallery for my paintings", "A site for the club bake sale"];

const Row = ({ items, rev }: { items: string[]; rev?: boolean }) => (
  <div className={`row ${rev ? "rev" : ""}`} aria-hidden={rev ? "true" : undefined}>
    {[...items, ...items, ...items, ...items].map((t, i) => <span className="chip" key={i}>{t}</span>)}
  </div>
);

export function Marquee() {
  return (
    <div className="v2-section v2-marq" aria-label="Things people ask Orobi to build">
      <Row items={A} /><Row items={B} rev />
    </div>
  );
}
