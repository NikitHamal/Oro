import { useEffect, useRef, useState } from "react";
import { reduced } from "./hooks";

/** A looping clock in seconds. `speed` compresses a run into watchable time; `rest` holds the final frame. */
export function useRunClock(total: number, speed: number, active: boolean, rest = 3): number {
  const [t, setT] = useState(reduced() ? total : 0);
  const ref = useRef(0);
  useEffect(() => {
    if (reduced() || !active) return;
    let raf = 0, last = performance.now(), hold = 0;
    const tick = (now: number) => {
      const dt = Math.min(0.1, (now - last) / 1000);
      last = now;
      if (ref.current >= total) {
        hold += dt;
        if (hold > rest) { ref.current = 0; hold = 0; }
      } else ref.current = Math.min(total, ref.current + dt * speed);
      setT(ref.current);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [total, speed, active, rest]);
  return t;
}

/** Walks an index from 0 to `count`, one entry per delay, then loops. */
export function useStepper(delays: number[], active: boolean, rest = 3200): number {
  const [k, setK] = useState(reduced() ? delays.length : 0);
  useEffect(() => {
    if (reduced() || !active) return;
    let dead = false, id = 0;
    const go = (i: number) => {
      if (dead) return;
      setK(i);
      id = window.setTimeout(() => go(i >= delays.length ? 0 : i + 1), i >= delays.length ? rest : delays[i]);
    };
    go(0);
    return () => { dead = true; clearTimeout(id); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active]);
  return k;
}
