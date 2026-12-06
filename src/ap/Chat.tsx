import type { ReactNode } from "react";
import { Loop, Orobi } from "../components/Orobi";
import { M, type MName } from "./M";

export type ChatState = {
  typed: string; focus: boolean; sent: boolean; steps: number; working: boolean; done: boolean; clock?: string;
};
export const CHAT0: ChatState = { typed: "", focus: false, sent: false, steps: 0, working: false, done: false };
export type Step = { icon: MName; label: string; run: string; add?: string };

export const STARTERS = [
  "Build a landing page for a coffee shop",
  "Add a responsive navbar with a mobile menu",
  "Review this project and suggest improvements",
  "Audit my site and fix what it finds",
  "Check my site on phone, tablet and desktop",
];

export const Sparkle = () => (
  <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true" style={{ flex: "none" }}>
    <path d="M6 0C6.5 3.6 8.4 5.5 12 6C8.4 6.5 6.5 8.4 6 12C5.5 8.4 3.6 6.5 0 6C3.6 5.5 5.5 3.6 6 0Z" fill="#F800F8" />
  </svg>
);

/** Back, Chat | chevron | Editor tabs, files, preview, more. Same row the editor uses. */
export function EditorBar({ run = false }: { run?: boolean }) {
  return (
    <div className="ap-etb">
      <span className="ap-ib" style={{ width: 40, height: 40 }}><M n="arrow_back" s={24} /></span>
      <div className="mid">
        <div className="ap-tabs">
          <span className="ap-seg c on">
            <Orobi width={18} skin="var(--orobi-eye)" eye="var(--orobi-skin)" />
            <span className="lbl">Chat</span>
          </span>
          <span className="ap-seg d on"><M n="r_keyboard_arrow_down" s={18} />{run && <i className="dot" />}</span>
          <span className="ap-seg e"><M n="code" s={18} /></span>
        </div>
        <span className="ap-bib"><M n="folder" s={20} /></span>
      </div>
      <span className="ap-bib"><M n="play_arrow" s={20} /></span>
      <span className="ap-ib" style={{ width: 36, height: 36 }}><M n="more_vert" s={24} /></span>
    </div>
  );
}

export function Composer({ typed, focus, working, model = "Qwen3.5 397B" }: { typed: string; focus: boolean; working: boolean; model?: string }) {
  const has = typed.length > 0;
  const ex = focus || has;
  const ph = working ? "Queue a message for the next step..." : "Ask anything, or describe what to build";
  return (
    <div className={`ap-comp ${ex ? "ex" : ""}`}>
      <div className="field">
        {has ? <span className="txt">{typed}<i className="ap-caret" /></span> : <span className="txt ph">{ph}</span>}
        <span className="plus" style={ex ? undefined : { bottom: 2 }}><M n="add" s={20} /></span>
        <span className={`act ${has || working ? "go" : ""}`}>
          <M n={has ? "r_arrow_upward" : working ? "r_stop" : "mic"} s={20} />
        </span>
        {ex && <div className="pillrow"><span className="ap-model">{model}<M n="expand_more" s={16} /></span></div>}
      </div>
    </div>
  );
}

export function StepRow({ s, active, time }: { s: Step; active: boolean; time?: string }) {
  return (
    <div className={`ap-step ${active ? "act" : ""}`}>
      <span className="ic">{active ? <i className="ap-spin" /> : <M n={s.icon} s={14} />}</span>
      <span className="tx ell">{active ? s.run : s.label}</span>
      {!active && s.add && <span className="ad">{s.add}</span>}
      {time && <span className="tm">{time}</span>}
    </div>
  );
}

export function ChangedFiles({ files, total }: { files: [string, string][]; total: string }) {
  return (
    <div className="ap-changed">
      <hr />
      <div className="row">
        <b>{files.length} files changed</b>
        <span className="add">{total}</span>
        <span className="blk"><i /><i /><i /><i /><i className="n" /></span>
        <M n="chevron_right" s={15} />
      </div>
      <hr />
      <div className="nm ell">{files.map((f) => f[0]).join(", ")}</div>
    </div>
  );
}

type Props = { state: ChatState; prompt: string; steps: Step[]; reply: ReactNode; files: [string, string][]; total: string };

/** The editor's Chat tab. */
export function ChatScreen({ state: s, prompt, steps, reply, files, total }: Props) {
  const empty = !s.sent;
  const shown = steps.slice(0, s.steps);
  return (
    <div className="ap">
      <EditorBar run={s.working} />
      {empty ? (
        <div className="ap-welcome">
          <Orobi width={150} />
          <h2>What should we build?</h2>
          {STARTERS.map((t) => (
            <div className="ap-starter" key={t}><Sparkle /><span className="bm ell">{t}</span></div>
          ))}
        </div>
      ) : (
        <div className="ap-msgs">
          <div className="ap-user bm">{prompt}</div>
          <div className="ap-turn">
            {s.working ? (
              <div className="ap-live">
                <div className="hd"><Loop width={18} /><b>{s.steps === 0 ? "Thinking…" : "Working…"}</b><i>{s.clock ?? `0:${String(2 + s.steps * 5).padStart(2, "0")}`}</i></div>
                {shown.length > 0 && (
                  <div className="ap-rail">
                    {shown.map((st, i) => <StepRow key={i} s={st} active={i === shown.length - 1} />)}
                  </div>
                )}
              </div>
            ) : (
              s.done && <span className="ap-worked">Worked for 24s · {steps.length} steps<M n="expand_more" s={14} /></span>
            )}
            {s.done && <p className="ap-resp bl">{reply}</p>}
            {s.done && <ChangedFiles files={files} total={total} />}
          </div>
        </div>
      )}
      <Composer typed={s.typed} focus={s.focus} working={s.working} />
      <i className="nav-pill" />
    </div>
  );
}
