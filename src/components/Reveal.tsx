import type { ReactNode, CSSProperties } from "react";
import { useInView } from "../lib/hooks";

export function Reveal({ children, delay = 0, className = "", as: Tag = "div" }: { children: ReactNode; delay?: number; className?: string; as?: "div" | "h2" | "h1" | "p" | "section" }) {
  const { ref, seen } = useInView<HTMLDivElement>(0.15);
  const style = { "--d": `${delay}ms` } as CSSProperties;
  const T = Tag as "div";
  return <T ref={ref} className={`reveal ${seen ? "in" : ""} ${className}`} style={style}>{children}</T>;
}
