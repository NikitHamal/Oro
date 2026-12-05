import { useCallback, useEffect, useState } from "react";
import { Nav } from "./Nav";
import { Hero } from "./Hero";
import { Marquee } from "./Marquee";
import { Manifesto } from "./Manifesto";
import { Gallery } from "./Gallery";
import { Showcase } from "./Showcase";
import { Chapters } from "./Chapters";
import { Bento } from "./Bento";
import { CanvasSection } from "./Canvas";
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
      <div className="v2">
        <Nav theme={theme} onTheme={toggle} />
        <main>
          <Hero />
          <Marquee />
          <Manifesto />
          <Showcase />
          <Chapters />
          <Gallery />
          <Bento />
          <CanvasSection />
          <Finale />
        </main>
      </div>
    </ThemeCtx.Provider>
  );
}
