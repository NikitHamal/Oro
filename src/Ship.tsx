import { useState } from "react";
import { Scene } from "./Scene";
import { PhoneDemo } from "./PhoneDemo";
import { SITES } from "./sites";
import { useInView } from "./lib/hooks";

export function Ship() {
  const { ref, live } = useInView<HTMLDivElement>(0.3);
  const [i, setI] = useState(0);
  return (
    <Scene id="ship" title={<>Build. Preview.<br /><span className="dim">Publish.</span></>}>
      <div ref={ref}>
        <PhoneDemo site={SITES[i]} active={live} publish onDone={() => setI((i + 1) % SITES.length)} />
      </div>
    </Scene>
  );
}
