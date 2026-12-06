import { clamp, ease, seg } from "../lib/hooks";
import { T_END } from "../ap/Subagents";
import { TRAIN_DELAYS } from "../ap/TrainChat";
import { CHAT0, type ChatState } from "../ap/Chat";
import { stepsFor, type Demo } from "../PhoneDemo";
import type { SiteDef } from "../sites";

/** One continuous take. The film is TOTAL svh tall; scroll progress p (0..1) drives everything. */
export const TOTAL = 900;

/** Where each chapter's scrub runs, and where the phone swings between chapters. */
export const AT = {
  heroEnd: 0.06,
  delegate: [0.07, 0.42],
  swapA: [0.43, 0.49],
  train: [0.5, 0.7],
  swapB: [0.71, 0.77],
  ship: [0.78, 0.97],
} as const;

export type Chapter = 0 | 1 | 2 | 3;
export const chapterAt = (p: number): Chapter => (p < AT.heroEnd ? 0 : p < 0.46 ? 1 : p < 0.74 ? 2 : 3);

/** Phone x in vw from centre, per chapter. The phone swaps sides each chapter. */
const SIDE = [24, 24, -24, 24];

const smooth = (u: number) => u * u * (3 - 2 * u);

export type Pose = { x: number; ry: number; sc: number; hero: number; cp: number };

export function poseAt(p: number): Pose {
  const hero = 1 - ease(seg(p, 0, AT.heroEnd));
  let x = SIDE[chapterAt(p)];
  let ry = 0;
  let sc = 1 + 0.03 * hero;
  let cp = 1;
  for (const [w, from, to, dir] of [[AT.swapA, 1, 2, 1], [AT.swapB, 2, 3, -1]] as const) {
    const u = seg(p, w[0], w[1]);
    if (u > 0 && u < 1) {
      x = SIDE[from] + (SIDE[to] - SIDE[from]) * smooth(u);
      ry = dir * 18 * Math.sin(Math.PI * u);
      sc -= 0.06 * Math.sin(Math.PI * u);
      cp = Math.min(1, Math.abs(2 * u - 1) * 1.7);
    }
  }
  return { x, ry, sc, hero, cp };
}

/** Subagent run clock: the hero plays on its own up to `auto`, then scroll carries it to the end. */
export const delegateT = (p: number, auto: number) => auto + (T_END - auto) * seg(p, AT.delegate[0], AT.delegate[1]);
export const delegateView = (t: number): "chat" | "all" | "detail" => (t >= 40.5 && t < 52 ? "detail" : t >= 28 && t < 52 ? "all" : "chat");
export const delegateOpen = (t: number) => (t > 7 && t < 23) || t > 30;

export const trainK = (p: number) => Math.floor(clamp(seg(p, AT.train[0], AT.train[1]) * (TRAIN_DELAYS.length + 1), 0, TRAIN_DELAYS.length));

/** Sentence to site to publish, as a pure function of scroll. */
export function shipAt(p: number, site: SiteDef): Demo {
  const s = seg(p, AT.ship[0], AT.ship[1]);
  const n = stepsFor(site).length;
  const sent = s >= 0.2;
  const steps = Math.min(n, Math.floor(seg(s, 0.24, 0.58) * (n + 0.999)));
  const done = s >= 0.6;
  const chat: ChatState = s <= 0
    ? CHAT0
    : { typed: sent ? "" : site.prompt.slice(0, Math.floor(seg(s, 0.02, 0.18) * site.prompt.length)), focus: s > 0.01 && !sent, sent, steps: sent ? steps : 0, working: sent && !done, done };
  return { chat, preview: s >= 0.66, reveal: s >= 0.7, publish: s < 0.84 ? -1 : s < 0.9 ? 0 : s < 0.95 ? 0.55 : 1 };
}
