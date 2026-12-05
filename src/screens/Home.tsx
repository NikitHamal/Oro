import { Icon } from "../lib/icons";

const PROJECTS = [
  { n: "Bean There", w: "Today", c: 3, s: "shape-1", pin: true },
  { n: "Mara Ilves portfolio", w: "Yesterday", c: 5, s: "shape-3" },
  { n: "Pond", w: "Mon", c: 1, s: "shape-5" },
  { n: "Night Market", w: "Sun", c: 2, s: "shape-1" },
  { n: "Rustle", w: "Last week", c: 7, s: "shape-3" },
];

export function HomeScreen() {
  return (
    <div className="ps">
      <div className="topbar">
        <span className="title wordmark">Oro</span>
        <span className="iconbtn"><Icon name="search" size="l" /></span>
        <span className="iconbtn"><Icon name="settings" size="l" /></span>
      </div>
      <div className="search"><Icon name="search" /> Search projects</div>
      <div className="section-label">Projects</div>
      <div className="plist">
        {PROJECTS.map((p) => (
          <div className="pcard" key={p.n}>
            <span className={`avatar ${p.s}`}>{p.n[0]}</span>
            <span className="grow"><div className="nm">{p.n}</div><div className="sub">{p.w} · {p.c} chats</div></span>
            {p.pin && <span style={{ color: "var(--on-surface-variant)" }}><Icon name="pin" size="s" /></span>}
            <span className="iconbtn dim"><Icon name="more_vert" /></span>
          </div>
        ))}
      </div>
      <div className="fab"><Icon name="add" size="l" />New project</div>
    </div>
  );
}
