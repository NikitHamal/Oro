import type { CSSProperties, ReactNode } from "react";

/* Generative subagent art, ported from SubagentAvatar.kt: one family per agent type,
   one seed per agent. Flat fills only. Light and dark tiles come from CSS variables. */

type Art = "critter" | "stars" | "truchet" | "face" | "orbit";
const ART: Record<string, Art> = { build: "critter", explore: "stars", plan: "truchet", review: "face", general: "orbit" };
const HUES = [14, 34, 48, 96, 150, 172, 330, 0];

function hash(s: string) { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
function rng(seed: number) { let a = seed; return () => { a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }

function draw(art: Art, r: () => number): ReactNode {
  const f = "currentColor";
  if (art === "critter") {
    const cells: ReactNode[] = [];
    for (let y = 0; y < 6; y++) for (let x = 0; x < 3; x++) {
      if ((y >= 1 && y <= 4 && x > 0) || r() > 0.45) {
        cells.push(<rect key={`a${x}${y}`} x={3 + x * 3} y={3 + y * 3} width="3.05" height="3.05" fill={f} />);
        cells.push(<rect key={`b${x}${y}`} x={3 + (5 - x) * 3} y={3 + y * 3} width="3.05" height="3.05" fill={f} />);
      }
    }
    const ey = 1 + (r() > 0.5 ? 1 : 0);
    return <>{cells}<rect x="7" y={3 + ey * 3 + 0.6} width="1.8" height="1.8" fill="var(--abg)" /><rect x="15.2" y={3 + ey * 3 + 0.6} width="1.8" height="1.8" fill="var(--abg)" /></>;
  }
  if (art === "stars") {
    const n = 6 + Math.floor(r() * 2);
    const pts = Array.from({ length: n }, () => [4 + r() * 16, 4 + r() * 16]).sort((a, b) => a[0] - b[0]);
    return (
      <>
        <polyline points={pts.map((p) => p.join(",")).join(" ")} fill="none" stroke={f} strokeOpacity=".6" strokeWidth="1" />
        {pts.map((p, i) => <circle key={i} cx={p[0]} cy={p[1]} r={i === 2 ? 2.3 : 1.3} fill={f} />)}
      </>
    );
  }
  if (art === "truchet") {
    const t = 6.6667, off = 2, rad = t / 2, out: ReactNode[] = [];
    for (let y = 0; y < 3; y++) for (let x = 0; x < 3; x++) {
      const x0 = off + x * t, y0 = off + y * t;
      const d = r() > 0.5
        ? `M${x0 + rad} ${y0} A${rad} ${rad} 0 0 1 ${x0} ${y0 + rad} M${x0 + t} ${y0 + t - rad} A${rad} ${rad} 0 0 0 ${x0 + t - rad} ${y0 + t}`
        : `M${x0 + t - rad} ${y0} A${rad} ${rad} 0 0 0 ${x0 + t} ${y0 + rad} M${x0} ${y0 + t - rad} A${rad} ${rad} 0 0 1 ${x0 + rad} ${y0 + t}`;
      out.push(<path key={`${x}${y}`} d={d} fill="none" stroke={f} strokeWidth="1.4" strokeLinecap="round" />);
    }
    return <>{out}</>;
  }
  if (art === "face") {
    const sm = r() > 0.3;
    return (
      <>
        <circle cx="12" cy="12" r="9" fill="none" stroke={f} strokeWidth="1.4" />
        <circle cx="8.6" cy="10" r="1.3" fill={f} /><circle cx="15.4" cy="10" r="1.3" fill={f} />
        <path d={sm ? "M8 14.5Q12 18 16 14.5" : "M8.5 15.5H15.5"} fill="none" stroke={f} strokeWidth="1.4" strokeLinecap="round" />
      </>
    );
  }
  const rings = r() > 0.4 ? [5.2, 8.4, 11.2] : [5.2, 8.4];
  return (
    <>
      <circle cx="12" cy="12" r={1.8 + r() * 1.4} fill={f} />
      {rings.map((rad, i) => {
        const a = r() * Math.PI * 2;
        return (
          <g key={rad}>
            <circle cx="12" cy="12" r={rad} fill="none" stroke={f} strokeOpacity={i > 0 ? 0.55 : 0.9} strokeWidth="1.2" strokeDasharray={r() > 0.6 ? "2 2.4" : undefined} />
            <circle cx={12 + Math.cos(a) * rad} cy={12 + Math.sin(a) * rad} r="1.5" fill={f} />
          </g>
        );
      })}
    </>
  );
}

export function SubagentAvatar({ kind, seed, size = 36, ring = false }: { kind: string; seed: string; size?: number; ring?: boolean }) {
  const art = ART[kind] ?? "orbit";
  const hue = HUES[Math.floor(rng(hash(seed) ^ 0x5bd1e995)() * HUES.length)];
  const shape = art === "orbit" || art === "stars" ? "50%" : art === "critter" ? "30%" : "36% 36% 36% 14%";
  const style = {
    width: size, height: size, borderRadius: shape,
    "--bl": `hsl(${hue} 45% 90%)`, "--bd": `hsl(${hue} 22% 17%)`,
    "--fl": `hsl(${hue} 55% 30%)`, "--fd": `hsl(${hue} 62% 72%)`,
  } as CSSProperties;
  return (
    <span className={`sga ${ring ? "ring" : ""}`} style={style} aria-hidden="true">
      <svg viewBox="0 0 24 24" width={size * 0.78} height={size * 0.78}>{draw(art, rng(hash(seed + art)))}</svg>
    </span>
  );
}
