import { useEffect, useRef, useState, type ReactNode } from "react";

type Props = { children: ReactNode; theme?: "light" | "dark"; className?: string; time?: string };

/** A phone at true dp size (412 x 892), scaled to fit its container's width. */
export function Phone({ children, theme, className = "", time = "9:41" }: Props) {
  const outer = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0.8);
  useEffect(() => {
    const el = outer.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setScale(el.clientWidth / 412));
    ro.observe(el);
    setScale(el.clientWidth / 412);
    return () => ro.disconnect();
  }, []);
  return (
    <div ref={outer} className={`phone-outer ${className}`}>
      <div className="phone-inner" style={{ transform: `scale(${scale})` }}>
        <div className="phone-shell" data-theme={theme}>
          <div className="statusbar"><span>{time}</span><i /></div>
          <div className="punch" />
          {children}
        </div>
      </div>
    </div>
  );
}
