import { defineConfig } from "vite";
import { vanillaExtractPlugin } from "@vanilla-extract/vite-plugin";

// Relative base so the build works on GitHub Pages sub-paths and any static host.
export default defineConfig({
  base: "./",
  plugins: [vanillaExtractPlugin()],
  build: {
    target: "es2020",
    sourcemap: false,
    chunkSizeWarningLimit: 900,
  },
});
