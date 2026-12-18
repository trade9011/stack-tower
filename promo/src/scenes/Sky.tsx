import { AbsoluteFill, useCurrentFrame } from "remotion";
import { COLORS } from "../theme";

const STARS = [
  { x: 8, y: 6, r: 3, big: false },
  { x: 82, y: 9, r: 3, big: false },
  { x: 18, y: 14, r: 4, big: true },
  { x: 70, y: 17, r: 3, big: false },
  { x: 92, y: 22, r: 3, big: false },
  { x: 6, y: 27, r: 4, big: true },
  { x: 40, y: 8, r: 3, big: false },
  { x: 55, y: 20, r: 3, big: false },
  { x: 88, y: 40, r: 3, big: false },
  { x: 12, y: 46, r: 3, big: false },
  { x: 30, y: 58, r: 4, big: true },
  { x: 78, y: 62, r: 3, big: false },
  { x: 60, y: 70, r: 3, big: false },
  { x: 15, y: 78, r: 3, big: false },
  { x: 90, y: 82, r: 4, big: true },
  { x: 45, y: 88, r: 3, big: false },
];

// Shared starry navy-gradient backdrop, reused across every scene so the trailer reads as one world.
export const Sky: React.FC<{ children?: React.ReactNode }> = ({
  children,
}) => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill
      name="Sky"
      style={{
        background: `radial-gradient(ellipse 80% 55% at 50% 38%, ${COLORS.bgTop} 0%, ${COLORS.bgMid} 45%, ${COLORS.bgLow} 72%, ${COLORS.bgBottom} 100%)`,
      }}
    >
      {STARS.map((s, i) => {
        const twinkle = 0.45 + 0.4 * Math.abs(Math.sin(frame / 22 + i * 1.7));
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: `${s.x}%`,
              top: `${s.y}%`,
              width: s.r,
              height: s.r,
              borderRadius: "50%",
              background: "#ffffff",
              opacity: s.big ? twinkle * 0.9 : twinkle * 0.6,
            }}
          />
        );
      })}
      {children}
    </AbsoluteFill>
  );
};
