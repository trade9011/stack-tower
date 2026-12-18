import React from "react";

// One tower slab: gradient fill + glossy top highlight + left-edge shade, matching the game's own block art.
export const Block: React.FC<{
  width: number;
  height: number;
  colors: [string, string];
  style?: React.CSSProperties;
}> = ({ width, height, colors, style }) => {
  return (
    <div
      style={{
        position: "relative",
        width,
        height,
        borderRadius: 6,
        background: `linear-gradient(${colors[0]}, ${colors[1]})`,
        boxShadow: "0 10px 22px rgba(0,0,0,0.4)",
        ...style,
      }}
    >
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 0,
          height: "18%",
          borderRadius: "6px 6px 0 0",
          background: "rgba(255,255,255,0.4)",
        }}
      />
      <div
        style={{
          position: "absolute",
          left: 0,
          top: 0,
          bottom: 0,
          width: "4%",
          background: "rgba(0,0,0,0.18)",
        }}
      />
    </div>
  );
};
