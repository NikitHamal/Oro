import { useCallback, useEffect, useState } from "react";
import { Nav } from "../Nav";
import { Finale } from "../Finale";
import { ThemeCtx, type Theme } from "../theme";
import { Film } from "./Film";

export default function V2App() {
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
          <Film />
          <Finale />
        </main>
      </div>
    </ThemeCtx.Provider>
  );
}
