import { globalStyle, globalKeyframes } from "@vanilla-extract/css";
import { vars, bp } from "./theme.css";

globalStyle("*, *::before, *::after", { boxSizing: "border-box", margin: 0, padding: 0 });

globalStyle("html", {
  colorScheme: "dark",
  background: vars.color.bg,
  WebkitTextSizeAdjust: "100%",
  scrollbarWidth: "thin",
  scrollbarColor: `${vars.color.violet} transparent`,
});

globalStyle("html.lenis, html.lenis body", { height: "auto" });
globalStyle(".lenis.lenis-smooth", { scrollBehavior: "auto" });
globalStyle(".lenis.lenis-stopped", { overflow: "hidden" });

globalStyle("body", {
  background: vars.color.bg,
  color: vars.color.text,
  fontFamily: vars.font.body,
  fontSize: "16px",
  lineHeight: 1.6,
  overflowX: "hidden",
  WebkitFontSmoothing: "antialiased",
  textRendering: "optimizeLegibility",
});

globalStyle("body.is-loading", { overflow: "hidden" });

globalStyle("::selection", { background: vars.color.signal, color: vars.color.bg });

globalStyle("a", { color: "inherit", textDecoration: "none" });
globalStyle("button", { font: "inherit", color: "inherit", background: "none", border: 0, cursor: "pointer" });
globalStyle("img, svg, canvas", { display: "block", maxWidth: "100%" });

globalStyle(":focus-visible", {
  outline: `2px solid ${vars.color.signal}`,
  outlineOffset: "3px",
  borderRadius: "6px",
});

// Hide the native cursor only where the custom cursor is active (fine pointers).
globalStyle("html.has-cursor, html.has-cursor *", {
  "@media": { [bp.fine]: { cursor: "none !important" } },
});

// Film-grain overlay for texture.
globalStyle("body::after", {
  content: "''",
  position: "fixed",
  inset: "-50%",
  zIndex: 1,
  pointerEvents: "none",
  opacity: 0.05,
  backgroundImage:
    "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
  animation: "grain 1.2s steps(6) infinite",
});

globalKeyframes("grain", {
  "0%, 100%": { transform: "translate(0, 0)" },
  "20%": { transform: "translate(-3%, 2%)" },
  "40%": { transform: "translate(2%, -4%)" },
  "60%": { transform: "translate(-4%, -1%)" },
  "80%": { transform: "translate(3%, 3%)" },
});

globalStyle("*, *::before, *::after", {
  "@media": {
    [bp.reduced]: {
      animationDuration: "0.001ms !important",
      animationIterationCount: "1 !important",
      transitionDuration: "0.001ms !important",
    },
  },
});

globalStyle(".sr-only", {
  position: "absolute",
  width: "1px",
  height: "1px",
  padding: 0,
  margin: "-1px",
  overflow: "hidden",
  clip: "rect(0,0,0,0)",
  whiteSpace: "nowrap",
  border: 0,
});
