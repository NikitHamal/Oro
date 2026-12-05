import { Icon } from "../lib/icons";
import { Loop, Orobi } from "../components/Orobi";

export type Row = { verb: string; file: string; meta?: string; add?: string };
export const ROWS: Row[] = [
  { verb: "Read", file: "index.html", meta: "124 lines" },
  { verb: "Wrote", file: "index.html", add: "+142" },
  { verb: "Wrote", file: "style.css", add: "+96" },
  { verb: "Wrote", file: "gallery.js", add: "+38" },
  { verb: "Looked at", file: "the preview", meta: "phone" },
];
export const PROMPT = "A portfolio for a street photographer, with a gallery and a booking button";
const PLAN = ["Lay out the page", "Write the styles", "Add the gallery", "Check on phone"];

type Props = {
  typed?: string;          // text currently in the composer
  sent?: boolean;          // prompt has been sent
  rows?: number;           // tool rows shown
  working?: boolean;       // loader status line
  done?: boolean;          // final answer shown
  plan?: number;           // plan items checked (-1 hides the plan)
  title?: string;
};

export function ChatScreen({ typed = "", sent = false, rows = 0, working = false, done = false, plan = -1, title = "Mara Ilves portfolio" }: Props) {
  const empty = !sent && rows === 0;
  return (
    <div className="ps">
      <div className="topbar">
        <span className="iconbtn"><Icon name="arrow_back" size="l" /></span>
        <span className="title">{title}</span>
        <span className="iconbtn dim"><Icon name="visibility" size="l" /></span>
        <span className="iconbtn dim"><Icon name="more_vert" size="l" /></span>
      </div>
      <div className="chat">
        {empty && (
          <div style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 14 }}>
            <Orobi width={150} />
            <div style={{ font: "500 20px var(--font)", letterSpacing: "-.01em" }}>What shall we build?</div>
          </div>
        )}
        {sent && <div className="ububble">{PROMPT}</div>}
        {(rows > 0 || working || done) && (
          <div className="ai">
            {rows > 0 && <div className="think">A gallery needs a grid, captions and a booking button. Start with the page, then the styles.</div>}
            {ROWS.slice(0, rows).map((r, i) => {
              const last = i === rows - 1 && working;
              return (
                <div className="tool" key={i}>
                  {last ? <Loop width={18} /> : <span className="ok"><Icon name="check_circle" size="s" /></span>}
                  <span><b>{r.verb}</b> <span className="fn">{r.file}</span></span>
                  <span className="meta">{r.add ? <span className="add">{r.add}</span> : r.meta}</span>
                </div>
              );
            })}
            {done && (
              <>
                <p style={{ margin: "6px 0 0" }}>Built a dark portfolio with a two-column <code>gallery</code> and a booking button.</p>
                <div className="changed">
                  <span>3 files changed</span><small className="add">+276</small>
                  <span className="blocks"><i /><i /><i /><i /><i className="r" /></span>
                  <span style={{ flex: 1 }} /><Icon name="chevron_right" size="s" />
                </div>
              </>
            )}
          </div>
        )}
        {working && rows === 0 && <div className="status"><Loop width={26} /> Thinking</div>}
      </div>
      {plan >= 0 && (
        <div className="plan">
          <div className="plan-head"><Icon name="checklist" size="s" /><span>Plan</span><span className="count">{Math.min(plan, 4)}/4</span></div>
          <div style={{ paddingBottom: 8 }}>
            {PLAN.map((t, i) => (
              <div key={t} className={`plan-item ${i < plan ? "done" : ""}`}>
                <Icon name={i < plan ? "check_circle" : "radio_off"} size="s" />{t}
              </div>
            ))}
          </div>
        </div>
      )}
      <div className="composer">
        <div className={`txt ${typed ? "" : "ph"}`}>
          {typed || (working ? "Queue a message for the next step..." : "Describe your site")}
          {typed && !sent && <span className="caret" />}
        </div>
        <span className={`send ${typed || working ? "" : "off"}`}><Loop width={22} color="currentColor" spin={working} stroke={110} /></span>
      </div>
    </div>
  );
}
