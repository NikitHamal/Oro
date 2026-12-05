import { useState } from "react";
import { Icon } from "../lib/icons";
import { Site } from "./Site";

/** Preview screen with an Orobi-made slider block that drives the grid live. */
export function PreviewScreen({ columns: fixed, interactive = false, dark = true }: { columns?: number; interactive?: boolean; dark?: boolean }) {
  const [cols, setCols] = useState(2);
  const columns = fixed ?? cols;
  return (
    <div className="ps">
      <div className="topbar">
        <span className="iconbtn"><Icon name="close" size="l" /></span>
        <span className="title">Mara Ilves</span>
        <span className="iconbtn dim"><Icon name="phone" size="l" /></span>
        <span className="iconbtn dim"><Icon name="ads_click" size="l" /></span>
        <span className="iconbtn dim"><Icon name="refresh" size="l" /></span>
      </div>
      <div style={{ flex: 1, minHeight: 0, overflow: "hidden" }}><Site columns={columns} dark={dark} /></div>
      <div className="ask" style={{ margin: "10px 12px 22px", gap: 10 }}>
        <div className="q" style={{ display: "flex", justifyContent: "space-between" }}>
          <span>Columns</span><span style={{ fontFamily: "var(--mono)", fontSize: 13 }}>{columns}</span>
        </div>
        <input
          type="range" min={1} max={3} step={1} value={columns} aria-label="Columns"
          onChange={(e) => interactive && setCols(Number(e.target.value))}
          className="oro-range" style={{ pointerEvents: interactive ? "auto" : "none" }}
        />
        <div className="seg"><span className={columns === 1 ? "on" : ""}>One</span><span className={columns === 2 ? "on" : ""}>Two</span><span className={columns === 3 ? "on" : ""}>Three</span></div>
      </div>
    </div>
  );
}
