import { Easing, Interactive, interpolate, useCurrentFrame } from "remotion";
import { Sky } from "./Sky";
import { Block } from "./Block";
import { BLOCK_COLORS, COLORS } from "../theme";
import { baloo, blackHan } from "../fonts";

const MINI_BLOCKS = BLOCK_COLORS.slice(0, 6);
const BLOCK_H = 46;
const BLOCK_W = 220;

export const Intro: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <Sky>
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          bottom: 260,
          display: "flex",
          flexDirection: "column-reverse",
          alignItems: "center",
        }}
      >
        {MINI_BLOCKS.map((colors, i) => {
          const dropAt = i * 6;
          const scale = interpolate(frame, [dropAt, dropAt + 8], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.34, 1.56, 0.64, 1),
            output: "perceptual-scale",
          });
          const shrink = BLOCK_W * 0.018 * i;
          return (
            <Interactive.Div
              key={i}
              name={`MiniBlock${i}`}
              style={{ scale, marginBottom: i === 0 ? 0 : -6 }}
            >
              <Block
                width={BLOCK_W - shrink}
                height={BLOCK_H}
                colors={colors}
              />
            </Interactive.Div>
          );
        })}
      </div>

      <Interactive.Div
        name="Title"
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: "30%",
          textAlign: "center",
          fontFamily: baloo,
          fontWeight: 800,
          fontSize: 168,
          letterSpacing: 10,
          color: COLORS.ink,
          textShadow: "0 8px 0 rgba(0,0,0,0.22), 0 18px 40px rgba(0,0,0,0.5)",
          opacity: interpolate(frame, [42, 54], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
          translate: interpolate(frame, [42, 58], ["0px 26px", "0px 0px"], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
        }}
      >
        STACK
      </Interactive.Div>

      <Interactive.Div
        name="Subtitle"
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: "30%",
          marginTop: 210,
          textAlign: "center",
          fontFamily: blackHan,
          fontSize: 54,
          letterSpacing: 6,
          color: COLORS.accent,
          opacity: interpolate(frame, [52, 64], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
        }}
      >
        스택 타워
      </Interactive.Div>
    </Sky>
  );
};
