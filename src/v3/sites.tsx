import type { ReactNode } from "react";
import { PHOTOS } from "../screens/Site";
import "./sites.css";

export type SiteDef = {
  id: string; name: string; prompt: string; think: string;
  files: [string, string][]; reply: string; url: string; Comp: () => ReactNode;
};

const Bakery = () => (
  <div className="bk">
    <div className="bk-nav">Marlow<span className="bk-btn">Order</span></div>
    <div className="bk-top">
      <h3>Bread, before sunrise.</h3>
      <div className="bk-loaf"><i /><i /><i /></div>
    </div>
    <div className="bk-bot">
      <div>
        {[["Sourdough", "6.50"], ["Rye and seed", "7.20"], ["Cardamom bun", "3.80"]].map(([n, p]) => (
          <div className="bk-row" key={n}><span>{n}</span><b>{p}</b></div>
        ))}
      </div>
      <div className="bk-map"><u /><span>Open 6 to 14</span></div>
    </div>
  </div>
);

const TILES = [PHOTOS.p2, PHOTOS.p3, PHOTOS.p4, PHOTOS.p5];
const Photographer = () => (
  <div className="pg">
    <div className="ph-nav">MARA ILVES<span>Book</span></div>
    <div className="ph-hero" style={{ backgroundImage: `url(${PHOTOS.p1})` }}><div><b>Light, kept.</b><small>Street photography</small></div></div>
    <div className="ph-grid">{TILES.map((t) => <i key={t} style={{ backgroundImage: `url(${t})` }} />)}</div>
  </div>
);

const Coffee = () => (
  <div className="cf">
    <div className="cf-nav">TARN<span>Cart 2</span></div>
    <div className="cf-sun"><u /><h3>Roasted<br />slowly.</h3></div>
    <div className="cf-bags">
      {[["#e5432d", "Ember", "Dark"], ["#f2f2f2", "Alder", "Light"], ["#7fb08a", "Fern", "Medium"]].map(([c, n, r]) => (
        <div className="cf-bag" key={n} style={{ background: c }}><span>{n}</span><span><small>{r}</small><br />250 g</span></div>
      ))}
    </div>
    <div className="cf-sub">Subscribe and save</div>
  </div>
);

const Coach = () => (
  <div className="fc">
    <div className="fc-nav">KADE<span>Start</span></div>
    <h3>Move.<br />Again.</h3>
    <div className="fc-stats">{[["12", "weeks"], ["3x", "a week"], ["1:1", "coaching"]].map(([a, b]) => <div key={b}><b>{a}</b>{b}</div>)}</div>
    <div className="fc-week">{[1, 0, 1, 1, 0, 1, 0].map((o, i) => <i key={i} className={o ? "on" : ""} />)}</div>
    <div className="fc-go">Book a first session</div>
  </div>
);

const Wedding = () => (
  <div className="wd serif">
    <div className="wd-nav"><span>Schedule</span><span>RSVP</span></div>
    <div className="wd-arch"><small>We are marrying</small><h3>Ana<br />&amp; Theo</h3><small>14 June 2026</small></div>
    <div className="wd-list">{[["Ceremony", "15:00"], ["Dinner", "18:30"], ["Dancing", "21:00"]].map(([a, b]) => <div key={a}><span>{a}</span><span>{b}</span></div>)}</div>
    <span className="wd-rsvp">Reply by 1 May</span>
  </div>
);

const Ceramics = () => (
  <div className="cr">
    <div className="cr-nav">Nori<span>Cart 1</span></div>
    <h3>Made by hand, in small batches.</h3>
    <div className="cr-grid">
      {[["vase", "Tall vase", "64"], ["bowl", "Ink bowl", "38"], ["cup", "Sage cup", "24"], ["plate", "Plate", "32"]].map(([k, n, p]) => (
        <div key={k}><div className={`cr-p cr-${k}`}><i /><u /></div><div className="cr-cap"><span>{n}</span><span>{p}</span></div></div>
      ))}
    </div>
  </div>
);

export const SITES: SiteDef[] = [
  { id: "bakery", name: "Marlow", prompt: "A site for my bakery, with a menu and a map", think: "A bakery needs a warm hero, a short menu and a map. Start with the page.",
    files: [["index.html", "+148"], ["style.css", "+112"], ["map.js", "+34"]], reply: "Built a bakery site with a menu and a map.", url: "marlow-bread", Comp: Bakery },
  { id: "photo", name: "Mara Ilves", prompt: "A portfolio for a street photographer, with a gallery and a booking button", think: "A gallery needs a grid, captions and a booking button.",
    files: [["index.html", "+142"], ["style.css", "+96"], ["gallery.js", "+38"]], reply: "Built a portfolio with a gallery and a booking button.", url: "mara-ilves", Comp: Photographer },
  { id: "coffee", name: "Tarn", prompt: "A shop for our coffee roastery, with a subscribe button", think: "A roastery shop needs bold type, three bags and one clear button.",
    files: [["index.html", "+131"], ["style.css", "+104"], ["cart.js", "+57"]], reply: "Built a shop with three coffees and a subscribe button.", url: "tarn-coffee", Comp: Coffee },
  { id: "coach", name: "Kade", prompt: "A landing page for my fitness coaching, bold and loud", think: "Loud means one colour, huge type and numbers that earn their space.",
    files: [["index.html", "+96"], ["style.css", "+88"], ["week.js", "+26"]], reply: "Built a loud landing page with a weekly plan.", url: "kade-coaching", Comp: Coach },
  { id: "wedding", name: "Ana and Theo", prompt: "A wedding site with the date, the schedule and an RSVP", think: "Quiet type, one arch, and the details guests came for.",
    files: [["index.html", "+88"], ["style.css", "+74"], ["rsvp.js", "+41"]], reply: "Built a wedding site with the schedule and an RSVP.", url: "ana-and-theo", Comp: Wedding },
  { id: "ceramics", name: "Nori", prompt: "An online shop for my ceramics studio", think: "Four pieces on a quiet grid, with prices and a cart.",
    files: [["index.html", "+120"], ["style.css", "+99"], ["cart.js", "+63"]], reply: "Built a shop with four pieces and a cart.", url: "nori-ceramics", Comp: Ceramics },
];

export function SiteView({ site }: { site: SiteDef }) {
  return <div className="site"><site.Comp /></div>;
}
