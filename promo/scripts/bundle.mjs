// Builds the Remotion bundle into ./bundle-out so it can be rendered with `npm run render`.
// Needed because, on Remotion 4.0.523 (Windows), `remotion render` bundling into its own temp dir
// produced a bundle without bundle.js; bundling to a fixed folder first avoids that.
import { bundle } from "@remotion/bundler";
import path from "path";

const out = await bundle({
  entryPoint: path.join(process.cwd(), "src", "index.ts"),
  outDir: path.join(process.cwd(), "bundle-out"),
});
console.log("Bundle written to:", out);