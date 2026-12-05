import { Orobi } from "../components/Orobi";
import { Icon } from "../lib/icons";
import type { Theme } from "./theme";

export function Nav({ theme, onTheme }: { theme: Theme; onTheme: (e: React.MouseEvent) => void }) {
  return (
    <header className="v2-nav">
      <a className="brand" href="#top" aria-label="Oro"><Orobi width={34} />Oro</a>
      <nav className="links">
        <a href="#made">Made with Oro</a>
        <a href="#how">How it works</a>
        <a href="#tools">Tools</a>
        <a href="#canvas">Canvas</a>
      </nav>
      <button className="ic-btn" onClick={onTheme} aria-label={theme === "dark" ? "Light theme" : "Dark theme"}>
        <Icon name={theme === "dark" ? "light_mode" : "dark_mode"} size="l" />
      </button>
      <span className="cta">Coming soon</span>
    </header>
  );
}
