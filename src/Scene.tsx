import type { ReactNode } from "react";

type Props = { id: string; flip?: boolean; title: ReactNode; children: ReactNode; aside?: ReactNode };

/** One scene: a headline on one side, a phone on the other. */
export function Scene({ id, flip, title, children, aside }: Props) {
  return (
    <section id={id} className="o-scene" data-flip={flip}>
      <div className="o-wrap o-scene-grid">
        <div className="o-scene-copy">
          <h2 className="o-d o-h2">{title}</h2>
          {aside}
        </div>
        <div className="o-scene-phone">{children}</div>
      </div>
    </section>
  );
}
