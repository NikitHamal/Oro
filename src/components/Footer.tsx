import { Orobi } from "./Orobi";

export type FooterLink = { href: string; label: string };

/** Site footer. Stacks into a tappable list on phones, one row on desktop. */
export function Footer({ links }: { links: FooterLink[] }) {
  return (
    <footer className="ft">
      <div className="ft-in">
        <div className="ft-top">
          <a href="#top" className="ft-brand" aria-label="Oro, back to top">
            <Orobi width={40} />
            <span>Oro</span>
          </a>
          <a href="#top" className="ft-up" aria-label="Back to top">
            <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 19V5M5 12l7-7 7 7" /></svg>
          </a>
        </div>
        <nav className="ft-links" aria-label="Footer">
          {links.map((l) => <a key={l.href} href={l.href}>{l.label}</a>)}
        </nav>
        <span className="ft-year">2026</span>
      </div>
    </footer>
  );
}
