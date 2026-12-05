import { useEffect, useState } from "react";
import { Phone } from "../components/Phone";
import { reduced } from "../lib/hooks";
import { SiteView, type SiteDef } from "./sites";
import { ChatScreen, CHAT0, type ChatState, type Step } from "./ap/Chat";
import { PreviewScreen, PublishSheet } from "./ap/Preview";

export const wait = (ms: number) => new Promise<void>((r) => setTimeout(r, ms));

export const stepsFor = (site: SiteDef): Step[] => [
  { icon: "list_alt", label: "Planned 4 steps", run: "Planning" },
  ...site.files.map(([f, add]): Step => ({ icon: "edit", label: `Wrote ${f}`, run: `Writing ${f}`, add })),
  { icon: "play_arrow", label: "Previewed", run: "Previewing" },
];
const total = (site: SiteDef) => `+${site.files.reduce((n, [, a]) => n + Number(a.replace("+", "")), 0)}`;

export function SiteChat({ site, state }: { site: SiteDef; state: ChatState }) {
  return <ChatScreen state={state} prompt={site.prompt} steps={stepsFor(site)} reply={site.reply} files={site.files} total={total(site)} />;
}

export function SitePreview({ site, reveal = true, publish = -1 }: { site: SiteDef; reveal?: boolean; publish?: number }) {
  return (
    <PreviewScreen title={site.name}>
      <div className="v2-reveal" data-on={reveal} style={{ position: "absolute", inset: 0 }}><SiteView site={site} /></div>
      {publish >= 0 && <PublishSheet progress={publish} name={site.url} site={site.url} />}
    </PreviewScreen>
  );
}

export type Demo = { chat: ChatState; preview: boolean; reveal: boolean; publish: number };
export const DEMO0: Demo = { chat: CHAT0, preview: false, reveal: false, publish: -1 };

/** Sentence to site, then publish. Loops through onDone. */
export function useDemo(site: SiteDef, active: boolean, opts: { publish?: boolean; onDone?: () => void } = {}): Demo {
  const n = stepsFor(site).length;
  const final: Demo = { chat: { ...CHAT0, sent: true, steps: n, done: true }, preview: true, reveal: true, publish: opts.publish ? 1 : -1 };
  const [s, setS] = useState<Demo>(reduced() ? final : DEMO0);
  useEffect(() => {
    if (reduced()) { setS(final); return; }
    if (!active) return;
    let dead = false;
    const chat = (p: Partial<ChatState>) => { if (!dead) setS((o) => ({ ...o, chat: { ...o.chat, ...p } })); };
    const set = (p: Partial<Demo>) => { if (!dead) setS((o) => ({ ...o, ...p })); };
    (async () => {
      while (!dead) {
        setS(DEMO0);
        await wait(900);
        chat({ focus: true });
        await wait(500);
        for (let i = 1; i <= site.prompt.length && !dead; i++) { chat({ typed: site.prompt.slice(0, i) }); await wait(i % 9 === 0 ? 60 : 24); }
        await wait(420);
        chat({ typed: "", focus: false, sent: true, working: true });
        await wait(1100);
        for (let i = 1; i <= n && !dead; i++) { chat({ steps: i }); await wait(i === n ? 900 : 760); }
        chat({ working: false, done: true });
        await wait(1500);
        set({ preview: true });
        await wait(450);
        set({ reveal: true });
        await wait(opts.publish ? 3400 : 4200);
        if (opts.publish) {
          set({ publish: 0 });
          await wait(900);
          set({ publish: 0.55 });
          await wait(1000);
          set({ publish: 1 });
          await wait(3000);
        }
        if (opts.onDone) { if (!dead) opts.onDone(); return; }
        await wait(600);
      }
    })();
    return () => { dead = true; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [site.id, active]);
  return s;
}

export function PhoneDemo({ site, active, publish = false, onDone, className = "" }: { site: SiteDef; active: boolean; publish?: boolean; onDone?: () => void; className?: string }) {
  const s = useDemo(site, active, { publish, onDone });
  return (
    <Phone className={className}>
      <SiteChat site={site} state={s.chat} />
      <div className="v2-layer" data-on={s.preview}><SitePreview site={site} reveal={s.reveal} publish={s.publish} /></div>
    </Phone>
  );
}
