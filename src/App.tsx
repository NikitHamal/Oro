import { useEffect, useState } from "react";
import { Nav } from "./components/Nav";
import { Hero } from "./sections/Hero";
import { Pile } from "./sections/Pile";
import { Flow } from "./sections/Flow";
import { Features } from "./sections/Features";
import { Modes } from "./sections/Modes";
import { Themes } from "./sections/Themes";
import { Finale } from "./sections/Finale";

export default function App() {
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  useEffect(() => { document.documentElement.dataset.theme = theme; }, [theme]);
  return (
    <>
      <Nav theme={theme} onTheme={() => setTheme((t) => (t === "dark" ? "light" : "dark"))} />
      <main>
        <Hero />
        <Pile />
        <Flow />
        <Features />
        <Modes />
        <Themes />
        <Finale />
      </main>
    </>
  );
}
