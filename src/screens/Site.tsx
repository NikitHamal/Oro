import p1 from "../assets/photos/p1.webp";
import p2 from "../assets/photos/p2.webp";
import p3 from "../assets/photos/p3.webp";
import p4 from "../assets/photos/p4.webp";
import p5 from "../assets/photos/p5.webp";

export const PHOTOS = { p1, p2, p3, p4, p5 };
const TILES = [
  { src: p2, cap: "Luxembourg, 2024" },
  { src: p3, cap: "Kadikoy, 2023" },
  { src: p4, cap: "Grenoble, 2024" },
  { src: p5, cap: "Istanbul, 2023" },
];

/** The site Orobi builds in the demo: a street photographer's portfolio. */
export function Site({ columns = 2, dark = false }: { columns?: number; dark?: boolean }) {
  const bg = dark ? "#0e1117" : "#f7f8fa", fg = dark ? "#f7f8fa" : "#0e1117";
  return (
    <div style={{ background: bg, color: fg, fontFamily: "var(--font)", height: "100%", overflow: "hidden", transition: "background .4s, color .4s" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "14px 16px", font: "700 12px var(--font)", letterSpacing: ".22em" }}>
        MARA ILVES
        <span style={{ background: fg, color: bg, borderRadius: 99, padding: "7px 16px", letterSpacing: 0, fontWeight: 600, transition: "background .4s, color .4s" }}>Book</span>
      </div>
      <div style={{ margin: "0 12px", height: 250, borderRadius: 20, overflow: "hidden", position: "relative", background: `#222 url(${p1}) center/cover` }}>
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, rgba(0,0,0,0) 40%, rgba(0,0,0,.72))" }} />
        <div style={{ position: "absolute", left: 16, bottom: 14, color: "#fff" }}>
          <div style={{ font: "600 44px/1 var(--font)", letterSpacing: "-.045em" }}>Light, kept.</div>
          <div style={{ font: "400 12px var(--font)", opacity: 0.85, marginTop: 6 }}>Street photography</div>
        </div>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: `repeat(${columns}, 1fr)`, gap: 10, padding: 12, transition: "all .3s" }}>
        {TILES.map((t) => (
          <figure key={t.cap} style={{ margin: 0 }}>
            <div style={{ aspectRatio: columns === 1 ? "16 / 10" : "4 / 5", borderRadius: 12, background: `#333 url(${t.src}) center/cover` }} />
            <figcaption style={{ font: "500 10.5px var(--font)", opacity: 0.6, padding: "5px 2px 0" }}>{t.cap}</figcaption>
          </figure>
        ))}
      </div>
    </div>
  );
}
