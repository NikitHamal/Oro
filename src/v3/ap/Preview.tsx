import type { ReactNode } from "react";
import { Loop } from "../../components/Orobi";
import { M } from "./M";

/** Preview: top bar, device bar and the page. */
export function PreviewScreen({ title, children, dark = false }: { title: string; children: ReactNode; dark?: boolean }) {
  return (
    <div className="ap">
      <div className="ap-top">
        <span className="back"><M n="arrow_back" s={24} /></span>
        <span className="t ell">{title}</span>
        <span className="ab"><M n="touch_app" s={22} /></span>
        <span className="ab" style={{ marginLeft: -8 }}><M n="more_vert" s={24} /></span>
      </div>
      <div className="ap-dev">
        <div className="grp">
          <span className="on"><M n="phone_android" s={18} /></span>
          <span><M n="tablet_android" s={18} /></span>
          <span><M n="desktop_windows" s={18} /></span>
        </div>
        <span className="lm px">412 px</span>
        <span className="ib"><M n={dark ? "light_mode" : "dark_mode"} s={20} /></span>
        <span className="ib"><M n="screen_rotation" s={20} /></span>
        <span className="ib"><M n="fit_screen" s={20} /></span>
      </div>
      <div className="ap-page">{children}</div>
      <i className="nav-pill" />
    </div>
  );
}

/** Publish: the sheet over the preview. progress 0 = form, 0..1 = publishing, 1 = live. */
export function PublishSheet({ progress, name, site }: { progress: number; name: string; site: string }) {
  const busy = progress > 0 && progress < 1;
  const done = progress >= 1;
  return (
    <>
      <div className="ap-scrim" />
      <div className="ap-sheet">
        <div className="grab" />
        <div className="in">
          <div className="hdr"><b>Publish</b><span className="x"><M n="close" s={18} /></span></div>
          <div className="ap-segp"><span className="on">Netlify</span><span>GitHub Pages</span></div>
          {done ? (
            <div className="ap-done">
              <div className="u"><M n="cloud_done" s={24} /><span className="bm" style={{ flex: 1 }}>{site}.netlify.app</span></div>
              <span className="lsm" style={{ color: "var(--on-surface-variant)" }}>Pages can take a minute to go live the first time.</span>
              <div className="acts">
                <span><M n="open_in_new" s={16} />Open</span>
                <span><M n="content_copy" s={16} />Copy</span>
              </div>
            </div>
          ) : (
            <>
              <div className="ap-field"><label>Site name</label><span className="v">{name}</span></div>
              <div className="ap-urlrow"><M n="cloud_upload" s={16} /><span className="bm">{site}.netlify.app</span></div>
            </>
          )}
          {busy && <div className="ap-prog"><i style={{ width: `${progress * 100}%` }} /></div>}
          <div className="ap-btn" style={{ opacity: busy ? 0.9 : done ? 1 : 1 }}>
            {busy ? <><Loop width={22} color="currentColor" stroke={110} />Uploading…</> : done ? "Update site" : "Publish"}
          </div>
        </div>
      </div>
    </>
  );
}
