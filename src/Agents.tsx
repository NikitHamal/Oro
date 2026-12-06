import { Phone } from "./components/Phone";
import { Scene } from "./Scene";
import { useScrollProgress } from "./lib/hooks";
import { SubagentChat, SubagentAll, SubagentDetail, T_END } from "./ap/Subagents";

const ROUNDS: [string, string, number][] = [
  ["Explore", "3", 0],
  ["Build", "2", 22],
  ["Review", "1", 44],
];

function Rounds({ t }: { t: number }) {
  const at = t >= ROUNDS[2][2] ? 2 : t >= ROUNDS[1][2] ? 1 : 0;
  return (
    <ol className="o-rounds" aria-label="Subagent rounds">
      {ROUNDS.map(([name, n], i) => (
        <li key={name} data-state={i < at ? "done" : i === at ? "on" : "next"}>
          <span>{name}</span>
          <b>{n}</b>
        </li>
      ))}
    </ol>
  );
}

export function Agents() {
  const { ref, p } = useScrollProgress<HTMLDivElement>();
  const t = p * T_END;
  const view = t >= 40.5 && t < 52 ? "detail" : t >= 28 && t < 52 ? "all" : "chat";
  const open = (t > 7 && t < 23) || t > 30;
  return (
    <div id="agents" ref={ref} className="o-pin">
      <div className="o-stick">
        <Scene id="agents-scene" title={<>Fan out.<br /><span className="dim">Verify. Merge.</span></>} aside={<Rounds t={t} />}>
          <Phone>
            <SubagentChat t={t} open={open} />
            <div className="sg-layer" data-on={view !== "chat"}><SubagentAll t={t} /></div>
            <div className="sg-layer d" data-on={view === "detail"}><SubagentDetail t={Math.max(t, 22)} id="b1" /></div>
          </Phone>
        </Scene>
      </div>
    </div>
  );
}
