import { Loop } from "../components/Orobi";
import { M } from "./M";
import { EditorBar, Composer, ChangedFiles, StepRow, type Step } from "./Chat";
import { SubagentAvatar } from "./Avatar";

/* The subagent surfaces of the Oro app (SubagentGroup, SubagentAllScreen, SubagentScreen),
   driven by a clock so a scroll position or a timer can scrub a whole run. */

export type Kind = "explore" | "plan" | "build" | "review";
export type AgentDef = {
  id: string; kind: Kind; desc: string; start: number; end: number;
  steps: [number, string][]; files?: [string, string][]; reply?: string;
};
export const T_END = 58;
export const KIND_LABEL: Record<Kind, string> = { explore: "Explore", plan: "Plan", build: "Build", review: "Review" };

export const AGENTS: AgentDef[] = [
  { id: "e1", kind: "explore", desc: "Map checkout flow", start: 1, end: 13, steps: [[0, "Listing checkout/"], [3, "Reading cart.js"], [7, "Reading totals.ts"]] },
  { id: "e2", kind: "explore", desc: "Trace payment errors", start: 1, end: 18, steps: [[0, "Searching catch blocks"], [5, "Reading pay.js"], [11, "Reading webhook.js"]] },
  { id: "e3", kind: "explore", desc: "Audit price rounding", start: 1, end: 10, steps: [[0, "Searching toFixed"], [4, "Reading format.js"]] },
  {
    id: "b1", kind: "build", desc: "Fix cart totals", start: 22, end: 43,
    steps: [[0, "Reading cart.js"], [4, "Editing cart.js"], [10, "Editing totals.ts"], [16, "Running check_syntax"]],
    files: [["cart.js", "+18"], ["totals.ts", "+9"]],
    reply: "Totals now sum integer cents and round once at the end. Both files pass check_syntax.",
  },
  {
    id: "b2", kind: "build", desc: "Add payment retries", start: 22, end: 37,
    steps: [[0, "Reading pay.js"], [5, "Editing pay.js"], [11, "Running check_syntax"]],
    files: [["pay.js", "+31"]],
    reply: "Failed charges retry twice with backoff and are logged once.",
  },
  { id: "r1", kind: "review", desc: "Review both diffs", start: 44, end: 55, steps: [[0, "Reading cart.js"], [4, "Reading pay.js"], [8, "Writing findings"]] },
];

export const PROMPT = "Audit the checkout and fix what breaks";
export type Sess = AgentDef & { stage: "running" | "done"; line: string; el: number };

export function sessionsAt(t: number): Sess[] {
  return AGENTS.filter((a) => t >= a.start).map((a) => {
    const el = Math.max(0, Math.min(t, a.end) - a.start);
    const done = t >= a.end;
    const cur = [...a.steps].reverse().find(([s]) => el >= s);
    return { ...a, el, stage: done ? "done" : "running", line: done ? `Done in ${a.end - a.start}s` : cur ? cur[1] : "Starting" };
  });
}

const clock = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s) % 60).padStart(2, "0")}`;

function StateMark({ s }: { s: Sess }) {
  return (
    <span className="sg-mark">
      {s.stage === "running" ? <Loop width={18} /> : <M n="check" s={20} />}
    </span>
  );
}

function Row({ s }: { s: Sess }) {
  return (
    <div className="sg-row">
      <SubagentAvatar kind={s.kind} seed={s.id} size={26} />
      <div className="sg-tx">
        <div className="sg-t ell">{s.desc}</div>
        <div className="sg-s ell">{s.line}</div>
      </div>
      <StateMark s={s} />
      <M n="chevron_right" s={20} className="sg-dim" />
    </div>
  );
}

/** The ticker under a turn: one line closed, the rows that matter open. */
export function SubagentGroup({ sessions, open }: { sessions: Sess[]; open: boolean }) {
  const total = sessions.length;
  if (!total) return null;
  const running = sessions.filter((s) => s.stage === "running").length;
  const title = running > 0 ? (running === 1 ? "1 subagent working" : `${running} subagents working`) : total === 1 ? "1 subagent done" : `${total} subagents done`;
  const cur = sessions.find((s) => s.stage === "running");
  const sub = cur ? `${cur.desc} · ${cur.line}` : `Finished in ${Math.max(...sessions.map((s) => s.end - s.start))}s`;
  const order = ["running", "done"];
  const rows = total > 3 ? [...sessions].sort((a, b) => order.indexOf(a.stage) - order.indexOf(b.stage)).slice(0, 3) : sessions;
  const shown = total > 3 ? sessions.slice(0, 2) : sessions;
  return (
    <div className="sg-card" data-open={open}>
      <div className="sg-head">
        <div className="sg-cluster">
          {shown.map((s) => <SubagentAvatar key={s.id} kind={s.kind} seed={s.id} size={22} ring />)}
          {total > 3 && <span className="sg-more">+{total - 2}</span>}
        </div>
        <div className="sg-tx">
          <div className="sg-t">{title}</div>
          <div className="sg-s ell">{sub}</div>
        </div>
        <M n="expand_more" s={20} className="sg-chev" />
      </div>
      <div className="sg-body"><div>
        {rows.map((s) => <div key={s.id}><div className="sg-div" /><Row s={s} /></div>)}
        {total > 3 && (<><div className="sg-div" /><div className="sg-all"><span>All {total} subagents</span><M n="chevron_right" s={20} className="sg-dim" /></div></>)}
      </div></div>
    </div>
  );
}

const PARENT: [number, string, string, string][] = [
  [0.4, "Planned 4 steps", "Planning", "list_alt"],
  [1, "Spawned 3 subagents", "Waiting for 3 subagents", "layers"],
  [22, "Spawned 2 subagents", "Waiting for 2 subagents", "layers"],
  [44, "Spawned 1 subagent", "Waiting for 1 subagent", "layers"],
];

const FILES: [string, string][] = [["cart.js", "+18"], ["totals.ts", "+9"], ["pay.js", "+31"]];

/** The chat turn: live rail, then the subagent group, then the finished reply. */
export function SubagentChat({ t, open }: { t: number; open: boolean }) {
  const sessions = sessionsAt(t);
  const done = t >= T_END;
  const steps: Step[] = PARENT.filter((p) => t >= p[0]).map(([, label, run, icon]) => ({ icon: icon as Step["icon"], label, run }));
  const win = steps.slice(-3);
  const hidden = steps.length - win.length;
  return (
    <div className="ap">
      <EditorBar run={!done} />
      <div className="ap-msgs">
        <div className="ap-user bm" style={{ animation: "none" }}>{PROMPT}</div>
        <div className="ap-turn" style={{ animation: "none" }}>
          {!done ? (
            <div className="ap-live">
              <div className="hd"><Loop width={18} /><b>{steps.length < 2 ? "Thinking…" : "Working…"}</b><i>{clock(t)}</i></div>
              {steps.length > 0 && (
                <div className="ap-rail">
                  {hidden > 0 && <div className="ap-step"><span className="ic" /><span className="tx">+{hidden} earlier {hidden === 1 ? "step" : "steps"}</span></div>}
                  {win.map((s, i) => <StepRow key={s.label} s={s} active={i === win.length - 1} />)}
                </div>
              )}
            </div>
          ) : (
            <span className="ap-worked">Worked for {T_END}s · 6 subagents<M n="expand_more" s={14} /></span>
          )}
          <SubagentGroup sessions={sessions} open={open} />
          {done && <p className="ap-resp bl">Fixed the cart rounding and added payment retries. The review found nothing left.</p>}
          {done && <ChangedFiles files={FILES} total="+58" />}
        </div>
      </div>
      <Composer typed="" focus={false} working={!done} />
      <i className="nav-pill" />
    </div>
  );
}

const FILTERS = (s: Sess[]) => {
  const run = s.filter((x) => x.stage === "running").length;
  const dn = s.filter((x) => x.stage === "done").length;
  return [["All", s.length], ["Running", run], ["Done", dn]].filter(([n, c]) => n === "All" || (c as number) > 0) as [string, number][];
};

/** "All N subagents": search, filters, one stacked list. */
export function SubagentAll({ t }: { t: number }) {
  const s = sessionsAt(t);
  const run = s.filter((x) => x.stage === "running").length;
  const f = FILTERS(s);
  return (
    <div className="ap">
      <div className="sg-bar">
        <span className="ap-ib" style={{ width: 48, height: 48 }}><M n="arrow_back" s={24} /></span>
        <div className="sg-tx" style={{ paddingLeft: 4 }}>
          <div className="sg-bt">Subagents</div>
          <div className="sg-bs">{run > 0 ? `${run} running` : `${s.length} done`}</div>
        </div>
      </div>
      <div className="sg-search"><M n="search" s={20} /></div>
      <div className="sg-filters">
        {f.map(([n, c], i) => <span key={n} className={`ap-chip ${i === 0 ? "f on" : ""} ${i === f.length - 1 && i > 0 ? "l" : ""}`}>{n} {c}</span>)}
      </div>
      <div className="sg-stack">
        {s.map((x) => <div key={x.id} className="sg-item"><Row s={x} /></div>)}
      </div>
      <i className="nav-pill" />
    </div>
  );
}

/** One subagent on its own screen: a read-only mirror of a chat. */
export function SubagentDetail({ t, id }: { t: number; id: string }) {
  const all = sessionsAt(t);
  const s = all.find((x) => x.id === id);
  if (!s) return <div className="ap" />;
  const live = s.stage === "running";
  const shownSteps = s.steps.filter(([at]) => s.el >= at);
  const steps: Step[] = shownSteps.map(([, label]) => ({ icon: /^Edit/.test(label) ? "edit" : /check/.test(label) ? "check" : "description", label, run: label }));
  return (
    <div className="ap">
      <div className="sg-bar">
        <span className="ap-ib" style={{ width: 48, height: 48 }}><M n="arrow_back" s={24} /></span>
        <SubagentAvatar kind={s.kind} seed={s.id} size={34} />
        <div className="sg-tx" style={{ paddingLeft: 10 }}>
          <div className="sg-bt">{s.desc}</div>
          <div className="sg-bs ell">{KIND_LABEL[s.kind]} agent · {s.line}</div>
        </div>
        {live && <StateMark s={s} />}
      </div>
      <div className="sg-trans">
        <div className="sg-card sg-brief">
          <div className="sg-head" style={{ padding: "10px 12px" }}>
            <SubagentAvatar kind={s.kind} seed={s.id} size={30} />
            <div className="sg-tx"><div className="sg-t ell">{s.desc}</div><div className="sg-s ell">{s.line}</div></div>
            <StateMark s={s} />
          </div>
        </div>
        {live ? (
          <div className="ap-live">
            <div className="hd"><Loop width={18} /><b>Working…</b><i>{clock(s.el)}</i></div>
            <div className="ap-rail">
              {steps.slice(-3).map((st, i, a) => <StepRow key={st.label} s={st} active={i === a.length - 1} />)}
            </div>
          </div>
        ) : (
          <>
            <span className="ap-worked">Worked for {s.end - s.start}s · {s.steps.length} steps<M n="expand_more" s={14} /></span>
            {s.reply && <p className="ap-resp bl" style={{ margin: 0 }}>{s.reply}</p>}
            {s.files && <ChangedFiles files={s.files} total={`+${s.files.reduce((n, f) => n + Number(f[1].slice(1)), 0)}`} />}
          </>
        )}
      </div>
      {live && (
        <div className="sg-foot"><Loop width={16} /><span>{s.line}</span><b>Stop</b></div>
      )}
      <div className="sg-pills">
        {all.map((x) => (
          <span key={x.id} className="sg-pill" data-on={x.id === id}>
            <i style={{ opacity: x.stage === "running" ? 1 : 0.35 }} />{x.desc.split(" ")[0]}
          </span>
        ))}
      </div>
      <i className="nav-pill" />
    </div>
  );
}
