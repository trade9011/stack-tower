import { AbsoluteFill, Easing, Interactive, interpolate, useCurrentFrame } from "remotion";
import { Sky } from "./Sky";
import { COLORS } from "../theme";
import { blackHan, pressStart } from "../fonts";

const RAYS = 14;

export const ComboBurst: React.FC = () => {
  const frame = useCurrentFrame();

  const flash = interpolate(frame, [0, 2, 14], [0, 0.75, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const rayScale = interpolate(frame, [0, 20], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
    output: "perceptual-scale",
  });
  const rayRotate = interpolate(frame, [0, 60], [0, 20]);

  const titleScale = interpolate(frame, [6, 16], [0.6, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.34, 1.56, 0.64, 1),
    output: "perceptual-scale",
  });
  const titleOpacity = interpolate(frame, [6, 14], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <Sky>
      <div
        style={{
          position: "absolute",
          left: "50%",
          top: "44%",
          width: 1200,
          height: 1200,
          translate: "-50% -50%",
          scale: rayScale,
          rotate: `${rayRotate}deg`,
          opacity: 0.5,
        }}
      >
        {Array.from({ length: RAYS }).map((_, i) => (
          <div
            key={i}
            style={{
              position: "absolute",
              left: "50%",
              top: "50%",
              width: 6,
              height: 600,
              background: `linear-gradient(${COLORS.accent}, transparent)`,
              translate: "-50% -50%",
              rotate: `${(360 / RAYS) * i}deg`,
              transformOrigin: "center top",
            }}
          />
        ))}
      </div>

      <Interactive.Div
        name="ComboTitle"
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: "38%",
          textAlign: "center",
          scale: titleScale,
          opacity: titleOpacity,
        }}
      >
        <div
          style={{
            fontFamily: blackHan,
            fontSize: 104,
            color: COLORS.accent,
            textShadow: "0 8px 0 rgba(0,0,0,0.25), 0 20px 46px rgba(0,0,0,0.5)",
          }}
        >
          완벽한 콤보!
        </div>
        <div
          style={{
            marginTop: 24,
            fontFamily: pressStart,
            fontSize: 30,
            color: COLORS.ink,
            letterSpacing: 4,
          }}
        >
          SCORE 320
        </div>
      </Interactive.Div>

      <AbsoluteFill style={{ backgroundColor: "#ffffff", opacity: flash }} />
    </Sky>
  );
};
