import { Composition } from "remotion";
import { StackTowerPromo } from "./StackTowerPromo";

export const StackTowerPromoComposition = () => {
  return (
    <Composition
      id="StackTowerPromo"
      component={StackTowerPromo}
      durationInFrames={480}
      fps={30}
      width={1080}
      height={1920}
    />
  );
};
