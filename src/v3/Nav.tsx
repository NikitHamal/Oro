import { useEffect, useState } from "react";
import { Orobi } from "../components/Orobi";
import { Icon } from "../lib/icons";
import type { Theme } from "./theme";

/** The v1 header. */
export function Nav({ theme, onTheme }: { theme: Theme; onTheme: (e: React.MouseEvent) => void }) {
  const [solid, setSolid] = useState(false);
  useEffect(() => {
    const on = () => setSolid(scrollY > 24);
    on();
    addEventListener("scroll", on, { passive: true });
    return () => removeEventListener("scroll", on);
  }, []);
  const link = "transition-colors hover:text-[var(--on-background)]";
  return (
    <header className="fixed inset-x-0 top-0 z-50 transition-colors duration-300" style={{ background: solid ? "var(--background)" : "transparent", borderBottom: `1px solid ${solid ? "var(--outline-variant)" : "transparent"}` }}>
      <div className="wrap flex h-16 items-center justify-between">
        <a href="#top" className="flex items-center gap-3" aria-label="Oro">
          <Orobi width={42} />
          <span className="text-[26px] font-bold" style={{ letterSpacing: "-0.03em" }}>Oro</span>
        </a>
        <nav className="hidden items-center gap-8 text-[15px] font-medium md:flex dim">
          <a href="#how" className={link}>How it works</a>
          <a href="#app" className={link}>The app</a>
          <a href="#made" className={link}>Made with Oro</a>
          <a href="#tools" className={link}>Tools</a>
        </nav>
        <div className="flex items-center gap-2">
          <button onClick={onTheme} aria-label={theme === "dark" ? "Light theme" : "Dark theme"} className="grid size-11 place-items-center rounded-full transition-colors hover:bg-[var(--sc-high)]">
            <Icon name={theme === "dark" ? "light_mode" : "dark_mode"} size="l" />
          </button>
          <span className="hidden h-11 items-center rounded-full px-5 text-[14px] font-semibold sm:inline-flex" style={{ background: "var(--inverse-surface)", color: "var(--inverse-on-surface)" }}>Coming soon</span>
        </div>
      </div>
    </header>
  );
}
