import { createGlobalTheme } from "@vanilla-extract/css";

export const vars = createGlobalTheme(":root", {
  color: {
    bg: "#07060c",
    bgSoft: "#0e0c17",
    panel: "rgba(20, 17, 34, 0.62)",
    panelSolid: "#141122",
    line: "rgba(255, 255, 255, 0.09)",
    lineStrong: "rgba(255, 255, 255, 0.18)",
    text: "#f4f1ff",
    textDim: "#a9a3c2",
    textFaint: "#6e6888",
    signal: "#c8ff3d",
    signalSoft: "rgba(200, 255, 61, 0.14)",
    violet: "#a78bfa",
    violetSoft: "rgba(167, 139, 250, 0.16)",
    sky: "#38bdf8",
    rose: "#fb7185",
    amber: "#fbbf24",
  },
  font: {
    display: "'Syne', 'Space Grotesk', system-ui, sans-serif",
    body: "'Space Grotesk', system-ui, -apple-system, Segoe UI, sans-serif",
    mono: "'JetBrains Mono', ui-monospace, SFMono-Regular, Consolas, monospace",
  },
  radius: { sm: "10px", md: "18px", lg: "28px", pill: "999px" },
  ease: {
    out: "cubic-bezier(0.16, 1, 0.3, 1)",
    spring: "cubic-bezier(0.34, 1.56, 0.64, 1)",
  },
  z: { canvas: "0", content: "2", nav: "50", overlay: "100", cursor: "150", loader: "200" },
});

export const bp = {
  tablet: "screen and (max-width: 960px)",
  mobile: "screen and (max-width: 640px)",
  fine: "(hover: hover) and (pointer: fine)",
  reduced: "(prefers-reduced-motion: reduce)",
} as const;
