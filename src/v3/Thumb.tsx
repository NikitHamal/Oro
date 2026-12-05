import { SiteView, type SiteDef } from "./sites";

/** A site drawn at phone width and scaled down to `w` px. */
export function Thumb({ site, w, ratio = 1.85 }: { site: SiteDef; w: number; ratio?: number }) {
  return (
    <div style={{ width: w, height: w * ratio, overflow: "hidden", position: "relative" }}>
      <div style={{ width: 412, height: 412 * ratio, transform: `scale(${w / 412})`, transformOrigin: "top left" }}>
        <SiteView site={site} />
      </div>
    </div>
  );
}
