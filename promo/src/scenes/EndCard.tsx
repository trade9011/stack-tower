import {
  CanvasImage,
  Easing,
  Interactive,
  interpolate,
  staticFile,
  useCurrentFrame,
} from "remotion";
import { Sky } from "./Sky";
import { COLORS } from "../theme";
import { baloo, blackHan } from "../fonts";

export const EndCard: React.FC = () => {
  const frame = useCurrentFrame();

  const thumbScale = interpolate(frame, [0, 16], [0.7, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.34, 1.56, 0.64, 1),
    output: "perceptual-scale",
  });
  const thumbOpacity = interpolate(frame, [0, 12], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const glow = 0.35 + 0.15 * Math.sin(frame / 14);

  const ctaOpacity = interpolate(frame, [22, 34], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const ctaY = interpolate(frame, [22, 36], [24, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });

  const tagOpacity = interpolate(frame, [34, 46], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const pulse = 1 + 0.03 * Math.sin(frame / 9);

  return (
    <Sky>
      <div
        style={{
          position: "absolute",
          left: "50%",
          top: "36%",
          translate: "-50% -50%",
          scale: thumbScale,
          opacity: thumbOpacity,
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: -40,
            borderRadius: 48,
            background: `radial-gradient(circle, rgba(255,209,102,${glow}) 0%, rgba(255,209,102,0) 70%)`,
            filter: "blur(10px)",
          }}
        />
        <CanvasImage
          src={staticFile("stack-tower-thumb.png")}
          style={{
            width: 560,
            height: 560,
            borderRadius: 32,
            boxShadow: "0 30px 70px rgba(0,0,0,0.55)",
          }}
        />
      </div>

      <Interactive.Div
        name="CTA"
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: "68%",
          textAlign: "center",
          opacity: ctaOpacity,
          translate: `0px ${ctaY}px`,
        }}
      >
        <div
          style={{
            fontFamily: blackHan,
            fontSize: 82,
            color: COLORS.ink,
            scale: pulse,
          }}
        >
          지금 무료로 플레이
        </div>
        <div
          style={{
            marginTop: 22,
            fontFamily: baloo,
            fontWeight: 800,
            fontSize: 36,
            letterSpacing: 3,
            color: COLORS.accent,
            opacity: tagOpacity,
          }}
        >
          ONE TAP · INFINITE COMBO
        </div>
        <div
          style={{
            marginTop: 16,
            fontFamily: blackHan,
            fontSize: 30,
            color: COLORS.inkDim,
            opacity: tagOpacity,
          }}
        >
          브라우저에서 바로 실행 · 설치 없음
        </div>
      </Interactive.Div>
    </Sky>
  );
};
