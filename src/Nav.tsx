import { Loop } from "./components/Orobi";
import { M } from "./ap/M";
import type { Theme } from "./theme";

export const LINKS = [
  { href: "#agents", label: "Subagents" },
  { href: "#training", label: "Training" },
  { href: "#ship", label: "Ship" },
];

export function Nav({ theme, onTheme }: { theme: Theme; onTheme: (e: React.MouseEvent) => void }) {
  return (
    <header className="o-nav">
      <a className="brand" href="#top" aria-label="Oro">
        <Loop width={30} spin={false} stroke={110} />
        <span>Oro</span>
      </a>
      <nav className="links" aria-label="Sections">
        {LINKS.map((l) => <a key={l.href} href={l.href}>{l.label}</a>)}
      </nav>
      <button className="ic-btn" onClick={onTheme} aria-label={theme === "dark" ? "Light theme" : "Dark theme"}>
        <M n={theme === "dark" ? "light_mode" : "dark_mode"} s={20} />
      </button>
      <a className="cta" href="#get">Get Oro</a>
    </header>
  );
}
