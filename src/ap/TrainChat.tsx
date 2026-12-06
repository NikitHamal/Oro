import { Loop, Orobi } from "../components/Orobi";
import { M } from "./M";
import { EditorBar, Composer, ChangedFiles, StepRow, type Step } from "./Chat";

/* A training run in the Oro chat: estimate, package, push, wake, pull. k = how far the run has got. */

export const TRAIN_PROMPT = "Fine-tune Qwen2.5-7B on my support tickets with QLoRA. Run it on Kaggle.";
export const TRAIN_DELAYS = [700, 900, 1200, 1100, 1100, 1300, 1500, 1700, 2600, 1500, 1300, 1400, 1500];

const ROWS1: Step[] = [
  { icon: "search", label: "Searched Kaggle datasets", run: "Searching Kaggle" },
  { icon: "memory", label: "Estimated 11.4 GB, fits a T4", run: "Estimating VRAM" },
  { icon: "edit", label: "Wrote kernel-metadata.json", run: "Writing kernel-metadata.json", add: "+18" },
  { icon: "edit", label: "Wrote train_kernel.py", run: "Writing train_kernel.py", add: "+96" },
  { icon: "terminal", label: "Ran kaggle kernels push", run: "Running kaggle kernels push" },
  { icon: "schedule", label: "Scheduled a wake", run: "Scheduling a wake" },
];
const ROWS2: Step[] = [
  { icon: "terminal", label: "Ran kaggle kernels output", run: "Running kaggle kernels output" },
  { icon: "description", label: "Read train.log", run: "Reading train.log" },
];

const clock = (s: number) => `0:${String(s).padStart(2, "0")}`;

export function TrainChat({ k }: { k: number }) {
  // k: 0 empty, 1 prompt, 2..7 rows 1..6, 8 reply, 9 wake bubble, 10..11 rows, 12 reply
  const working1 = k >= 1 && k < 8;
  const working2 = k >= 9 && k < 12;
  const r1 = Math.max(0, Math.min(6, k - 1));
  const r2 = Math.max(0, Math.min(2, k - 9));
  const win1 = ROWS1.slice(0, r1);
  return (
    <div className="ap">
      <EditorBar run={working1 || working2} />
      {k === 0 ? (
        <div className="ap-welcome"><Orobi width={150} /><h2>What should we build?</h2></div>
      ) : (
      <div className="ap-msgs" style={{ justifyContent: "flex-end" }}>
        {k >= 1 && k < 9 && <div className="ap-user bm">{TRAIN_PROMPT}</div>}
        {k >= 1 && k < 9 && (
          <div className="ap-turn">
            {working1 ? (
              <div className="ap-live">
                <div className="hd"><Loop width={18} /><b>{r1 === 0 ? "Thinking…" : "Working…"}</b><i>{clock(2 + r1 * 6)}</i></div>
                {win1.length > 0 && (
                  <div className="ap-rail">
                    {win1.length > 3 && <div className="ap-step"><span className="ic" /><span className="tx">+{win1.length - 3} earlier steps</span></div>}
                    {win1.slice(-3).map((s, i, a) => <StepRow key={s.label} s={s} active={i === a.length - 1} />)}
                  </div>
                )}
              </div>
            ) : (
              <span className="ap-worked">Worked for 41s · 6 steps<M n="expand_more" s={14} /></span>
            )}
            {k >= 8 && <p className="ap-resp bl">Pushed <b>nikithamal/qlora-support</b>. It needs about 11.4 GB, so the T4 is enough. I will wake when <b>train.log</b> reaches step 200.</p>}
            {k >= 8 && (
              <div className="sg-card">
                <div className="sg-head" style={{ padding: "10px 12px" }}>
                  <span className="sg-mark"><M n="schedule" s={20} /></span>
                  <div className="sg-tx"><div className="sg-t">Wake when train.log has step 200</div><div className="sg-s">Waiting</div></div>
                  <M n="chevron_right" s={20} className="sg-dim" />
                </div>
              </div>
            )}
            {k >= 8 && <ChangedFiles files={[["kernel-metadata.json", "+18"], ["train_kernel.py", "+96"]]} total="+114" />}
          </div>
        )}
        {k >= 9 && (
          <>
            <div className="ap-user bm">Scheduled wake: Training done? Read the last log lines.</div>
            <div className="ap-turn">
              {working2 ? (
                <div className="ap-live">
                  <div className="hd"><Loop width={18} /><b>Working…</b><i>{clock(3 + r2 * 4)}</i></div>
                  {r2 > 0 && <div className="ap-rail">{ROWS2.slice(0, r2).map((s, i, a) => <StepRow key={s.label} s={s} active={i === a.length - 1} />)}</div>}
                </div>
              ) : (
                <span className="ap-worked">Worked for 9s · 2 steps<M n="expand_more" s={14} /></span>
              )}
              {k >= 12 && <p className="ap-resp bl">Training finished at step 200. The adapter is in <b>outputs/lora_model</b>.</p>}
            </div>
          </>
        )}
      </div>
      )}
      <Composer typed="" focus={false} working={working1 || working2} />
      <i className="nav-pill" />
    </div>
  );
}
