import { Orobi } from "../../components/Orobi";
import { M, type MName } from "./M";

const BLOBS: [number, number, number][] = [[1, 0, 0], [9, 0.1, 0], [4, 0.34, 0], [8, 0.17, 0], [6, 0.13, 0.52]];
function blobPath([n, a, rot]: [number, number, number]) {
  const pts: string[] = [];
  for (let i = 0; i < 120; i++) {
    const t = (i / 120) * Math.PI * 2;
    const r = 0.5 - 0.5 * a + 0.5 * a * Math.cos(n * t + rot);
    pts.push(`${(0.5 + r * Math.cos(t)).toFixed(4)},${(0.5 + r * Math.sin(t)).toFixed(4)}`);
  }
  return `M${pts.join("L")}Z`;
}
const PATHS = BLOBS.map(blobPath);

export type Project = { name: string; desc: string; meta: string; pinned?: boolean; slot: number };
export const PROJECTS: Project[] = [
  { name: "Mara Ilves portfolio", desc: "Street photography with a booking button", meta: "Just now · 2 chats", pinned: true, slot: 0 },
  { name: "Marlow Bakery", desc: "Menu, opening hours and online orders", meta: "2h ago · 1 chat", slot: 1 },
  { name: "Field Notes", desc: "A quiet blog about slow travel", meta: "Yesterday · 3 chats", slot: 2 },
  { name: "Pulse", desc: "Landing page for a habit tracker", meta: "3d ago · 1 chat", slot: 3 },
  { name: "Sunday Records", desc: "Label site with a release archive", meta: "Last week", slot: 4 },
  { name: "Kite Dental", desc: "Clinic site with booking", meta: "Last week · 2 chats", slot: 0 },
];

const CHIPS: [string, MName | null][] = [["All", null], ["Pinned", "push_pin"], ["Today", "today"], ["This week", "date_range"], ["Has Git", "commit"]];

/** Projects: the app's home screen. */
export function HomeScreen({ projects = PROJECTS }: { projects?: Project[] }) {
  return (
    <div className="ap">
      <div className="ap-bar">
        <div className="ttl">
          <Orobi width={34} />
          <b>Projects</b>
        </div>
        <span className="ap-search"><M n="search" s={22} /></span>
        <div className="ap-tools">
          <span className="ap-tune"><M n="tune" s={20} /></span>
          <span className="ap-flower"><M n="settings" s={24} /></span>
        </div>
      </div>
      <div className="ap-chips">
        {CHIPS.map(([label, icon], i) => (
          <span key={label} className={`ap-chip ${i === 0 ? "on" : i === CHIPS.length - 1 ? "l" : ""} ${i === 1 ? "f2" : ""}`}>
            {i === 0 ? <M n="check" s={16} /> : icon ? <M n={icon} s={16} /> : null}{label}
          </span>
        ))}
      </div>
      <div className="ap-list">
        {projects.map((p) => (
          <div className="ap-card" key={p.name}>
            <div className="av">
              <svg viewBox="0 0 1 1" aria-hidden="true"><path d={PATHS[p.slot]} /></svg>
              <span>{p.name[0]}</span>
            </div>
            <div className="bd">
              <div className="nm">
                <span className="tme ell">{p.name}</span>
                {p.pinned && <M n="push_pin" s={16} style={{ color: "var(--on-surface-variant)" }} />}
              </div>
              <div className="bs sub ell">{p.desc}</div>
              <div className="lsm meta">{p.meta}</div>
            </div>
            <span className="mv"><M n="more_vert" s={24} /></span>
          </div>
        ))}
      </div>
      <span className="ap-fab"><M n="add" s={24} /></span>
      <i className="nav-pill" />
    </div>
  );
}
