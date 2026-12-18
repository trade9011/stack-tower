import { Audio } from "@remotion/media";
import { fade } from "@remotion/transitions/fade";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { AbsoluteFill, staticFile } from "remotion";
import { Intro } from "./scenes/Intro";
import { Gameplay } from "./scenes/Gameplay";
import { ComboBurst } from "./scenes/ComboBurst";
import { EndCard } from "./scenes/EndCard";

// Total on-screen time: 75 + 260 + 60 + 121 - (3 fades x 12) = 480 frames (16s at 30fps).
const FADE = 12;

export const StackTowerPromo: React.FC = () => {
  return (
    <AbsoluteFill name="StackTowerPromo">
      <Audio src={staticFile("bgm.wav")} volume={0.9} />
      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={75} name="Intro">
          <Intro />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: FADE })}
        />
        <TransitionSeries.Sequence durationInFrames={260} name="Gameplay">
          <Gameplay />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: FADE })}
        />
        <TransitionSeries.Sequence durationInFrames={60} name="ComboBurst">
          <ComboBurst />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: FADE })}
        />
        <TransitionSeries.Sequence durationInFrames={121} name="EndCard">
          <EndCard />
        </TransitionSeries.Sequence>
      </TransitionSeries>
    </AbsoluteFill>
  );
};
