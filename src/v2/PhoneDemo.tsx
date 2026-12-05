import { useEffect, useState } from "react";
import { Phone } from "../components/Phone";
import { Loop, Orobi } from "../components/Orobi";
import { Icon } from "../lib/icons";
import { reduced } from "../lib/hooks";
import { SiteView, type SiteDef } from "./sites";

export type DemoState = { typed: string; sent: boolean; rows: number; working: boolean; done: boolean; preview: boolean; reveal: boolean };
export const EMPTY: DemoState = { typed: "", sent: false, rows: 0, working: false, done: false, preview: false, reveal: false };
export const wait = (ms: number) => new Promise<void>((r) => setTimeout(r, ms));

/** Runs the whole sentence-to-site story for one site. Calls onDone once the preview has been shown. */
export function useDemo(site: SiteDef, active: boolean, onDone?: () => void): DemoState {
  const final: DemoState = { ...EMPTY, sent: true, rows: 4, done: true, preview: true, reveal: true };
  const [s, setS] = useState<DemoState>(reduced() ? final : EMPTY);
  useEffect(() => {
    if (reduced()) { setS(final); return; }
    if (!active) return;
    let dead = false;
    const set = (p: Partial<DemoState>) => { if (!dead) setS((o) => ({ ...o, ...p })); };
    (async () => {
      setS(EMPTY);
      await wait(700);
      for (let i = 1; i <= site.prompt.length && !dead; i++) { set({ typed: site.prompt.slice(0, i) }); await wait(i % 9 === 0 ? 60 : 22); }
      await wait(380);
      set({ typed: "", sent: true, working: true });
      await wait(900);
      for (let i = 1; i <= 4 && !dead; i++) { set({ rows: i }); await wait(640); }
      set({ working: false, done: true });
      await wait(1100);
      set({ preview: true });
      await wait(450);
      set({ reveal: true });
      await wait(4200);
      if (!dead) onDone?.();
    })();
    return () => { dead = true; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [site.id, active]);
  return s;
}

export function BuildScreen({ site, s }: { site: SiteDef; s: DemoState }) {
  const empty = !s.sent && s.rows === 0;
  const rows: [string, string, string?][] = [["Wrote", site.files[0][0], site.files[0][1]], ["Wrote", site.files[1][0], site.files[1][1]], ["Wrote", site.files[2][0], site.files[2][1]], ["Looked at", "the preview", ""]];
  return (
    <div className="ps">
      <div className="topbar">
        <span className="iconbtn"><Icon name="arrow_back" size="l" /></span>
        <span className="title">{site.name}</span>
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
        {s.sent && <div className="ububble">{site.prompt}</div>}
        {(s.rows > 0 || s.done) && (
          <div className="ai">
            <div className="think">{site.think}</div>
            {rows.slice(0, s.rows).map(([v, f, a], i) => {
              const last = i === s.rows - 1 && s.working;
              return (
                <div className="tool" key={i}>
                  {last ? <Loop width={18} /> : <span className="ok"><Icon name="check_circle" size="s" /></span>}
                  <span><b>{v}</b> <span className="fn">{f}</span></span>
                  <span className="meta">{a ? <span className="add">{a}</span> : "phone"}</span>
                </div>
              );
            })}
            {s.done && <p style={{ margin: "6px 0 0" }}>{site.reply}</p>}
          </div>
        )}
        {s.working && s.rows === 0 && <div className="status"><Loop width={26} /> Thinking</div>}
      </div>
      <div className="composer">
        <div className={`txt ${s.typed ? "" : "ph"}`}>{s.typed || (s.working ? "Queue a message for the next step..." : "Describe your site")}{s.typed && !s.sent && <span className="caret" />}</div>
        <span className={`send ${s.typed || s.working ? "" : "off"}`}><Loop width={22} color="currentColor" spin={s.working} stroke={110} /></span>
      </div>
    </div>
  );
}

export function SiteScreen({ site, reveal = true, children }: { site: SiteDef; reveal?: boolean; children?: React.ReactNode }) {
  return (
    <div className="ps">
      <div className="topbar">
        <span className="iconbtn"><Icon name="close" size="l" /></span>
        <span className="title">{site.name}</span>
        <span className="iconbtn dim"><Icon name="phone" size="l" /></span>
        <span className="iconbtn dim"><Icon name="ads_click" size="l" /></span>
        <span className="iconbtn dim"><Icon name="refresh" size="l" /></span>
      </div>
      <div className="v2-reveal" data-on={reveal} style={{ flex: 1, minHeight: 0, position: "relative" }}>
        <SiteView site={site} />
        {children}
      </div>
      <div style={{ height: 22 }} />
    </div>
  );
}

export function PhoneDemo({ site, active, onDone, className = "" }: { site: SiteDef; active: boolean; onDone?: () => void; className?: string }) {
  const s = useDemo(site, active, onDone);
  return (
    <Phone className={className}>
      <BuildScreen site={site} s={s} />
      <div className="v2-layer" data-on={s.preview}><SiteScreen site={site} reveal={s.reveal} /></div>
    </Phone>
  );
}
