import { loadFont as loadBaloo } from "@remotion/google-fonts/Baloo2";
import { loadFont as loadBlackHan } from "@remotion/google-fonts/BlackHanSans";
import { loadFont as loadPressStart } from "@remotion/google-fonts/PressStart2P";

// Latin wordmark: rounded, bouncy weight to match the game's playful rainbow-block identity.
export const { fontFamily: baloo } = loadBaloo("normal", {
  weights: ["800"],
  subsets: ["latin"],
});

// Korean display face: heavy poster-style strokes for the "스택 타워" lockup and CTA lines.
export const { fontFamily: blackHan } = loadBlackHan("normal", {
  subsets: ["korean"],
});

// Arcade/HUD face for score, combo tags, and small uppercase labels.
export const { fontFamily: pressStart } = loadPressStart("normal", {
  subsets: ["latin"],
});
