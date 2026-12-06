import { Phone } from "./components/Phone";
import { Scene } from "./Scene";
import { useInView } from "./lib/hooks";
import { useStepper } from "./lib/clock";
import { TrainChat, TRAIN_DELAYS } from "./ap/TrainChat";

export function Training() {
  const { ref, live } = useInView<HTMLDivElement>(0.3);
  const k = useStepper(TRAIN_DELAYS, live);
  return (
    <Scene id="training" flip title={<>Kaggle and Colab,<br /><span className="dim">from a phone.</span></>}>
      <div ref={ref}><Phone><TrainChat k={k} /></Phone></div>
    </Scene>
  );
}
