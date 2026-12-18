import { Easing, Interactive, interpolate, useCurrentFrame } from "remotion";
import { Sky } from "./Sky";
import { Block } from "./Block";
import { BLOCK_COLORS, COLORS } from "../theme";
import { pressStart } from "../fonts";

type DropEvent = {
  atFrame: number;
  width: number;
  perfect: boolean;
  jitter: number;
};

const EVENTS: DropEvent[] = [
  { atFrame: 14, width: 260, perfect: false, jitter: 0 },
  { atFrame: 48, width: 236, perfect: false, jitter: 10 },
  { atFrame: 82, width: 236, perfect: true, jitter: 0 },
  { atFrame: 116, width: 214, perfect: false, jitter: -12 },
  { atFrame: 150, width: 214, perfect: true, jitter: 0 },
  { atFrame: 184, width: 194, perfect: false, jitter: 8 },
  { atFrame: 218, width: 194, perfect: true, jitter: 0 },
];

const BLOCK_H = 78;

export const Gameplay: React.FC = () => {
  const frame = useCurrentFrame();

  const completed = EVENTS.filter((e) => frame >= e.atFrame);
  const perfectCount = completed.filter((e) => e.perfect).length;
  const score = completed.length * 10 + perfectCount * 40;

  const moverColor = BLOCK_COLORS[(completed.length + 3) % BLOCK_COLORS.length];
  const moverX = Math.sin(frame * 0.1) * 220;
  const zoom = interpolate(frame, [0, 260], [1, 1.05], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const lastEvent = completed[completed.length - 1];
  const scorePunch = lastEvent
    ? interpolate(
        frame,
        [lastEvent.atFrame, lastEvent.atFrame + 6, lastEvent.atFrame + 16],
        [1.35, 1.35, 1],
        {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.out(Easing.cubic),
          output: "perceptual-scale",
        },
      )
    : 1;

  return (
    <Sky>
      <div
        style={{
          position: "absolute",
          inset: 0,
          scale: zoom,
        }}
      >
        {/* HUD */}
        <div
          style={{
            position: "absolute",
            left: 80,
            top: 120,
            fontFamily: pressStart,
            color: COLORS.inkDim,
            fontSize: 22,
          }}
        >
          SCORE
          <div
            style={{
              color: COLORS.ink,
              fontSize: 56,
              marginTop: 10,
              scale: scorePunch,
              transformOrigin: "left center",
            }}
          >
            {score}
          </div>
        </div>

        {/* Sliding mover block, representing the one-button timing mechanic */}
        <Interactive.Div
          name="Mover"
          style={{
            position: "absolute",
            left: "50%",
            top: 380,
            translate: `${moverX - 340 / 2}px 0px`,
          }}
        >
          <Block width={340} height={BLOCK_H} colors={moverColor} />
        </Interactive.Div>

        {/* Tower, growing from the bottom */}
        <div
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            bottom: 300,
            display: "flex",
            flexDirection: "column-reverse",
            alignItems: "center",
          }}
        >
          {EVENTS.map((ev, i) => {
            const scale = interpolate(
              frame,
              [ev.atFrame, ev.atFrame + 10],
              [0, 1],
              {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
                easing: Easing.bezier(0.34, 1.56, 0.64, 1),
                output: "perceptual-scale",
              },
            );
            return (
              <Interactive.Div
                key={i}
                name={`TowerBlock${i}`}
                style={{
                  position: "relative",
                  scale,
                  marginBottom: i === 0 ? 0 : -8,
                  translate: `${ev.jitter}px 0px`,
                }}
              >
                <Block
                  width={ev.width}
                  height={BLOCK_H}
                  colors={BLOCK_COLORS[i]}
                />
                {ev.perfect ? (
                  <div
                    style={{
                      position: "absolute",
                      left: "50%",
                      bottom: "100%",
                      fontFamily: pressStart,
                      fontSize: 26,
                      color: COLORS.accent,
                      whiteSpace: "nowrap",
                      textShadow: "0 3px 0 rgba(0,0,0,0.35)",
                      opacity: interpolate(
                        frame,
                        [
                          ev.atFrame + 4,
                          ev.atFrame + 12,
                          ev.atFrame + 30,
                          ev.atFrame + 42,
                        ],
                        [0, 1, 1, 0],
                        { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
                      ),
                      translate: `-50% ${interpolate(
                        frame,
                        [ev.atFrame + 4, ev.atFrame + 42],
                        [0, -30],
                        { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
                      )}px`,
                    }}
                  >
                    PERFECT!
                  </div>
                ) : null}
              </Interactive.Div>
            );
          })}
        </div>
      </div>
    </Sky>
  );
};
