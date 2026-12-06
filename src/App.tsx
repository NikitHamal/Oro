import { useCallback, useEffect, useState } from "react";
import { Nav } from "./Nav";
import { Hero } from "./Hero";
import { Agents } from "./Agents";
import { Training } from "./Training";
import { Ship } from "./Ship";
import { Finale } from "./Finale";
import { ThemeCtx, type Theme } from "./theme";

export default function App() {
  const [theme, setTheme] = useState<Theme>("dark");
  useEffect(() => { document.documentElement.dataset.theme = theme; }, [theme]);
  const toggle = useCallback((e: React.MouseEvent) => {
    const next: Theme = theme === "dark" ? "light" : "dark";
    const r = (e.currentTarget as HTMLElement).getBoundingClientRect();
    document.documentElement.style.setProperty("--tx", `${r.left + r.width / 2}px`);
    document.documentElement.style.setProperty("--ty", `${r.top + r.height / 2}px`);
    const vt = (document as Document & { startViewTransition?: (cb: () => void) => unknown }).startViewTransition;
    if (vt && !matchMedia("(prefers-reduced-motion: reduce)").matches) vt.call(document, () => { document.documentElement.dataset.theme = next; setTheme(next); });
    else setTheme(next);
  }, [theme]);
  return (
    <ThemeCtx.Provider value={theme}>
      <div className="o2">
        <Nav theme={theme} onTheme={toggle} />
        <main>
          <Hero />
          <Agents />
          <Training />
          <Ship />
          <Finale />
        </main>
      </div>
    </ThemeCtx.Provider>
  );
}
