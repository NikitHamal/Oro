import { Icon } from "../lib/icons";
import { Loop } from "../components/Orobi";
import { PreviewScreen } from "./Preview";

/** Publish sheet over the preview. progress: 0..1 */
export function PublishScreen({ progress = 1 }: { progress?: number }) {
  const done = progress >= 1;
  return (
    <>
      <PreviewScreen columns={2} />
      <div className="scrim" />
      <div className="sheet">
        <div className="handle" />
        <div className="body">
          <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 18 }}>
            <span className="avatar shape-1" style={{ background: "var(--sc-highest)" }}><Icon name="public" /></span>
            <div style={{ font: "600 18px var(--font)" }}>Publish</div>
          </div>
          <div className="urlbox">
            <Icon name="link" />
            <span style={{ flex: 1, opacity: done ? 1 : 0.5 }}>mara-ilves.netlify.app</span>
            {done ? <Icon name="content_copy" /> : <Loop width={24} />}
          </div>
          <div className="bar" style={{ margin: "18px 0 20px" }}><i style={{ width: `${progress * 100}%` }} /></div>
          <div style={{ display: "flex", gap: 12 }}>
            <span className="btn tonal" style={{ flex: 1, height: 48, opacity: done ? 1 : 0.4 }}><Icon name="share" size="s" />Share</span>
            <span className="btn filled" style={{ flex: 1.6, height: 48, opacity: done ? 1 : 0.4 }}>Open site<Icon name="arrow_forward" size="s" /></span>
          </div>
        </div>
      </div>
    </>
  );
}
