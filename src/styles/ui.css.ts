import { style, keyframes, globalStyle, styleVariants } from "@vanilla-extract/css";
import { vars, bp } from "./theme.css";

/* ───────────────────────── keyframes ───────────────────────── */
const blink = keyframes({ "0%, 49%": { opacity: 1 }, "50%, 100%": { opacity: 0 } });
const pulse = keyframes({
  "0%": { boxShadow: `0 0 0 0 rgba(200,255,61,.55)` },
  "100%": { boxShadow: `0 0 0 12px rgba(200,255,61,0)` },
});
const marquee = keyframes({ from: { transform: "translateX(0)" }, to: { transform: "translateX(-50%)" } });
const floatY = keyframes({ "0%,100%": { transform: "translateY(0)" }, "50%": { transform: "translateY(8px)" } });
const spin = keyframes({ to: { transform: "rotate(360deg)" } });
const dash = keyframes({ to: { strokeDashoffset: "0" } });

/* ───────────────────────── loader ───────────────────────── */
export const loader = style({
  position: "fixed",
  inset: 0,
  zIndex: vars.z.loader,
  background: vars.color.bg,
  display: "grid",
  placeItems: "center",
  fontFamily: vars.font.mono,
  transition: `clip-path 1s ${vars.ease.out}, opacity .6s`,
  clipPath: "inset(0 0 0 0)",
});
export const loaderDone = style({ clipPath: "inset(0 0 100% 0)", pointerEvents: "none" });
export const loaderInner = style({ width: "min(560px, 86vw)" });
export const loaderLog = style({
  fontSize: "13px",
  color: vars.color.textDim,
  minHeight: "9.6em",
  whiteSpace: "pre-wrap",
  lineHeight: 1.6,
});
globalStyle(`${loaderLog} .ok`, { color: vars.color.signal });
export const loaderPct = style({
  fontFamily: vars.font.display,
  fontSize: "clamp(64px, 14vw, 150px)",
  fontWeight: 800,
  lineHeight: 1,
  marginTop: "18px",
  letterSpacing: "-0.04em",
});
export const loaderBar = style({
  height: "3px",
  background: vars.color.line,
  marginTop: "14px",
  borderRadius: vars.radius.pill,
  overflow: "hidden",
});
export const loaderFill = style({
  height: "100%",
  width: "0%",
  background: `linear-gradient(90deg, ${vars.color.violet}, ${vars.color.signal})`,
  transition: "width .2s linear",
});

/* ───────────────────────── canvas + cursor ───────────────────────── */
export const webgl = style({
  position: "fixed",
  inset: 0,
  width: "100%",
  height: "100%",
  zIndex: vars.z.canvas,
  pointerEvents: "none",
});
export const webglFallback = style({
  position: "fixed",
  inset: 0,
  zIndex: vars.z.canvas,
  background: `radial-gradient(60% 50% at 70% 30%, ${vars.color.violetSoft}, transparent 70%), radial-gradient(40% 40% at 20% 80%, ${vars.color.signalSoft}, transparent 70%)`,
});

export const cursorDot = style({
  position: "fixed",
  top: 0,
  left: 0,
  width: "8px",
  height: "8px",
  marginLeft: "-4px",
  marginTop: "-4px",
  borderRadius: "50%",
  background: vars.color.signal,
  zIndex: vars.z.cursor,
  pointerEvents: "none",
  mixBlendMode: "difference",
  display: "none",
  "@media": { [bp.fine]: { display: "block" } },
});
export const cursorRing = style({
  position: "fixed",
  top: 0,
  left: 0,
  width: "40px",
  height: "40px",
  marginLeft: "-20px",
  marginTop: "-20px",
  borderRadius: "50%",
  border: `1.5px solid ${vars.color.lineStrong}`,
  zIndex: vars.z.cursor,
  pointerEvents: "none",
  display: "none",
  placeItems: "center",
  fontFamily: vars.font.mono,
  fontSize: "10px",
  letterSpacing: "0.1em",
  color: vars.color.bg,
  transition: `width .35s ${vars.ease.out}, height .35s ${vars.ease.out}, margin .35s ${vars.ease.out}, background .35s, border-color .35s`,
  "@media": { [bp.fine]: { display: "grid" } },
});
export const cursorHover = style({
  width: "64px",
  height: "64px",
  marginLeft: "-32px",
  marginTop: "-32px",
  borderColor: vars.color.signal,
  background: "rgba(200,255,61,.08)",
});
export const cursorLabel = style({
  width: "84px",
  height: "84px",
  marginLeft: "-42px",
  marginTop: "-42px",
  background: vars.color.signal,
  borderColor: vars.color.signal,
});

/* ───────────────────────── nav + progress ───────────────────────── */
export const nav = style({
  position: "fixed",
  top: "16px",
  left: "50%",
  transform: "translateX(-50%)",
  zIndex: vars.z.nav,
  width: "min(1240px, calc(100% - 32px))",
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  gap: "12px",
  padding: "8px 8px 8px 18px",
  borderRadius: vars.radius.pill,
  background: "rgba(10, 9, 18, 0.55)",
  border: `1px solid ${vars.color.line}`,
  backdropFilter: "blur(18px) saturate(140%)",
  WebkitBackdropFilter: "blur(18px) saturate(140%)",
});
export const brand = style({
  display: "flex",
  alignItems: "center",
  gap: "10px",
  fontFamily: vars.font.mono,
  fontSize: "14px",
  fontWeight: 600,
  whiteSpace: "nowrap",
});
export const liveDot = style({
  width: "8px",
  height: "8px",
  borderRadius: "50%",
  background: vars.color.signal,
  animation: `${pulse} 1.6s infinite`,
  flexShrink: 0,
});
export const navLinks = style({
  display: "flex",
  gap: "2px",
  listStyle: "none",
  "@media": { [bp.tablet]: { display: "none" } },
});
export const navLink = style({
  display: "block",
  padding: "8px 14px",
  borderRadius: vars.radius.pill,
  fontSize: "13.5px",
  color: vars.color.textDim,
  transition: "color .25s, background .25s",
  ":hover": { color: vars.color.text, background: "rgba(255,255,255,.06)" },
});
export const navLinkActive = style({ color: vars.color.bg, background: vars.color.signal, ":hover": { color: vars.color.bg, background: vars.color.signal } });
globalStyle(`${navLink} small`, { fontFamily: vars.font.mono, fontSize: "10px", opacity: 0.6, marginRight: "6px" });
export const navActions = style({ display: "flex", gap: "6px", alignItems: "center" });
export const kbdBtn = style({
  display: "flex",
  alignItems: "center",
  gap: "8px",
  padding: "8px 14px",
  borderRadius: vars.radius.pill,
  border: `1px solid ${vars.color.lineStrong}`,
  fontFamily: vars.font.mono,
  fontSize: "12.5px",
  color: vars.color.textDim,
  transition: "all .25s",
  ":hover": { color: vars.color.text, borderColor: vars.color.signal },
});
export const iconBtn = style({
  width: "38px",
  height: "38px",
  display: "grid",
  placeItems: "center",
  borderRadius: "50%",
  background: "rgba(255,255,255,.06)",
  transition: "background .25s, color .25s",
  ":hover": { background: vars.color.signal, color: vars.color.bg },
});

export const progressBar = style({
  position: "fixed",
  top: 0,
  left: 0,
  height: "2px",
  width: "100%",
  transformOrigin: "0 50%",
  transform: "scaleX(0)",
  background: `linear-gradient(90deg, ${vars.color.violet}, ${vars.color.signal})`,
  zIndex: vars.z.nav,
});

export const rail = style({
  position: "fixed",
  right: "22px",
  top: "50%",
  transform: "translateY(-50%)",
  zIndex: vars.z.nav,
  display: "flex",
  flexDirection: "column",
  gap: "14px",
  "@media": { [bp.tablet]: { display: "none" } },
});
export const railDot = style({
  position: "relative",
  width: "10px",
  height: "10px",
  borderRadius: "50%",
  border: `1.5px solid ${vars.color.textFaint}`,
  transition: `all .4s ${vars.ease.out}`,
});
export const railDotActive = style({ background: vars.color.signal, borderColor: vars.color.signal, transform: "scale(1.35)" });
export const railLabel = style({
  position: "absolute",
  right: "22px",
  top: "50%",
  transform: "translate(8px, -50%)",
  opacity: 0,
  whiteSpace: "nowrap",
  fontFamily: vars.font.mono,
  fontSize: "11px",
  color: vars.color.text,
  padding: "4px 10px",
  borderRadius: vars.radius.pill,
  background: "rgba(10,9,18,.85)",
  border: `1px solid ${vars.color.line}`,
  transition: `all .3s ${vars.ease.out}`,
  pointerEvents: "none",
});
globalStyle(`${railDot}:hover ${railLabel}, ${railDot}:focus-visible ${railLabel}`, { opacity: 1, transform: "translate(0, -50%)" });

/* ───────────────────────── layout primitives ───────────────────────── */
export const main = style({ position: "relative", zIndex: vars.z.content });

export const section = style({
  position: "relative",
  padding: "clamp(90px, 14vh, 160px) 0",
});
export const container = style({
  width: "min(1240px, calc(100% - 32px))",
  margin: "0 auto",
});
export const eyebrow = style({
  display: "inline-flex",
  alignItems: "center",
  gap: "10px",
  fontFamily: vars.font.mono,
  fontSize: "12.5px",
  letterSpacing: "0.12em",
  textTransform: "uppercase",
  color: vars.color.signal,
  marginBottom: "18px",
  "::before": { content: "''", width: "28px", height: "1px", background: "currentColor" },
});
export const h2 = style({
  fontFamily: vars.font.display,
  fontWeight: 800,
  fontSize: "clamp(38px, 6.4vw, 88px)",
  lineHeight: 0.98,
  letterSpacing: "-0.035em",
  maxWidth: "16ch",
  // Phones: size from the viewport so the longest word ("embedding", italic) always fits the gutter.
  "@media": { [bp.mobile]: { fontSize: "min(calc((100vw - 32px) / 9.4), 44px)" } },
});
export const h2Accent = style({
  color: "transparent",
  WebkitTextStroke: `1.5px ${vars.color.text}`,
  fontStyle: "italic",
});
export const lede = style({ color: vars.color.textDim, fontSize: "clamp(16px, 1.4vw, 19px)", maxWidth: "58ch", marginTop: "22px" });
export const sectionHead = style({
  display: "flex",
  justifyContent: "space-between",
  alignItems: "flex-end",
  gap: "32px",
  flexWrap: "wrap",
  marginBottom: "clamp(40px, 6vw, 72px)",
});

export const panel = style({
  background: vars.color.panel,
  border: `1px solid ${vars.color.line}`,
  borderRadius: vars.radius.lg,
  backdropFilter: "blur(14px)",
  WebkitBackdropFilter: "blur(14px)",
});

export const chip = style({
  display: "inline-flex",
  alignItems: "center",
  padding: "5px 11px",
  borderRadius: vars.radius.pill,
  fontFamily: vars.font.mono,
  fontSize: "11.5px",
  color: vars.color.textDim,
  border: `1px solid ${vars.color.line}`,
  background: "rgba(255,255,255,.03)",
  whiteSpace: "nowrap",
});
export const chips = style({ display: "flex", flexWrap: "wrap", gap: "7px" });

const btnBase = style({
  position: "relative",
  display: "inline-flex",
  alignItems: "center",
  gap: "10px",
  padding: "15px 24px",
  borderRadius: vars.radius.pill,
  fontWeight: 600,
  fontSize: "15px",
  overflow: "hidden",
  isolation: "isolate",
  transition: `color .35s ${vars.ease.out}, border-color .35s`,
  willChange: "transform",
  "::before": {
    content: "''",
    position: "absolute",
    inset: 0,
    zIndex: -1,
    borderRadius: "inherit",
    transform: "translateY(101%)",
    transition: `transform .45s ${vars.ease.out}`,
  },
  selectors: { "&:hover::before": { transform: "translateY(0)" } },
});
export const btn = styleVariants({
  primary: [btnBase, {
    background: vars.color.signal,
    color: vars.color.bg,
    "::before": { background: vars.color.text },
  }],
  ghost: [btnBase, {
    border: `1px solid ${vars.color.lineStrong}`,
    color: vars.color.text,
    "::before": { background: vars.color.violet },
    ":hover": { borderColor: vars.color.violet, color: vars.color.bg },
  }],
});

/* ───────────────────────── hero ───────────────────────── */
export const hero = style({
  position: "relative",
  minHeight: "100svh",
  display: "flex",
  flexDirection: "column",
  justifyContent: "center",
  paddingTop: "120px",
  paddingBottom: "90px",
});
export const heroKicker = style({
  display: "inline-flex",
  alignItems: "center",
  gap: "10px",
  padding: "7px 14px 7px 10px",
  borderRadius: vars.radius.pill,
  border: `1px solid ${vars.color.line}`,
  background: "rgba(10,9,18,.5)",
  fontFamily: vars.font.mono,
  fontSize: "12.5px",
  color: vars.color.textDim,
  marginBottom: "28px",
  backdropFilter: "blur(8px)",
});
export const heroName = style({
  fontFamily: vars.font.display,
  fontWeight: 800,
  fontSize: "clamp(40px, 8.4vw, 136px)",
  lineHeight: 0.88,
  letterSpacing: "-0.045em",
  textTransform: "uppercase",
  // Phones: "CHARITHA" is the widest line; scale it to the viewport so it isn't clipped.
  "@media": { [bp.mobile]: { fontSize: "min(calc((100vw - 32px) / 9.2), 60px)" } },
});
// overflow:hidden masks the line-reveal animation; the padding gives the outlined strokes room
// so the edges of the first/last letters aren't shaved off.
export const heroLine = style({ display: "block", overflow: "hidden", padding: "0.04em 0.06em 0.06em 0", margin: "-0.04em 0 -0.02em" });
export const heroLineOutline = style({ color: "transparent", WebkitTextStroke: `2px ${vars.color.text}` });
export const char = style({ display: "inline-block", willChange: "transform" });
export const heroSub = style({
  display: "grid",
  gridTemplateColumns: "1fr auto",
  alignItems: "end",
  gap: "32px",
  marginTop: "40px",
  "@media": { [bp.tablet]: { gridTemplateColumns: "1fr" } },
});
export const heroRole = style({
  fontFamily: vars.font.mono,
  fontSize: "clamp(16px, 1.7vw, 21px)",
  color: vars.color.text,
  minHeight: "1.6em",
});
globalStyle(`${heroRole} .accent`, { color: vars.color.signal });
export const caret = style({
  display: "inline-block",
  width: "0.55em",
  height: "1.1em",
  verticalAlign: "-0.18em",
  marginLeft: "4px",
  background: vars.color.signal,
  animation: `${blink} 1s infinite`,
});
export const heroPitch = style({ color: vars.color.textDim, maxWidth: "52ch", marginTop: "14px", fontSize: "clamp(15px,1.25vw,17.5px)" });
export const ctaRow = style({ display: "flex", flexWrap: "wrap", gap: "12px" });
export const scrollHint = style({
  position: "absolute",
  bottom: "28px",
  left: "50%",
  transform: "translateX(-50%)",
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  gap: "10px",
  fontFamily: vars.font.mono,
  fontSize: "11px",
  letterSpacing: "0.2em",
  color: vars.color.textFaint,
  animation: `${floatY} 2.4s ease-in-out infinite`,
});
export const hud = style({
  position: "absolute",
  fontFamily: vars.font.mono,
  fontSize: "11px",
  lineHeight: 1.7,
  color: vars.color.textFaint,
  letterSpacing: "0.06em",
  "@media": { [bp.mobile]: { display: "none" } },
});
globalStyle(`${hud} b`, { color: vars.color.textDim, fontWeight: 500 });

/* ───────────────────────── about ───────────────────────── */
export const aboutGrid = style({
  display: "grid",
  gridTemplateColumns: "1.05fr 1fr",
  gap: "22px",
  "@media": { [bp.tablet]: { gridTemplateColumns: "1fr" } },
});
export const modelCard = style({ padding: "26px", fontFamily: vars.font.mono, fontSize: "14px", position: "relative", overflow: "hidden" });
export const modelHead = style({
  display: "flex",
  alignItems: "center",
  gap: "8px",
  paddingBottom: "16px",
  marginBottom: "18px",
  borderBottom: `1px dashed ${vars.color.line}`,
  color: vars.color.textFaint,
  fontSize: "12px",
});
export const tl = style({ width: "11px", height: "11px", borderRadius: "50%" });
export const codeLine = style({ display: "flex", gap: "16px", lineHeight: 2, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" });
export const ln = style({ color: vars.color.textFaint, width: "1.6em", textAlign: "right", flexShrink: 0, userSelect: "none" });
globalStyle(`${codeLine} .k`, { color: vars.color.violet });
globalStyle(`${codeLine} .s`, { color: vars.color.signal });
globalStyle(`${codeLine} .n`, { color: vars.color.amber });
globalStyle(`${codeLine} .p`, { color: vars.color.textDim });
globalStyle(`${codeLine} .c`, { color: vars.color.textFaint, fontStyle: "italic" });

export const statGrid = style({ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "22px" });
export const stat = style({
  padding: "24px",
  display: "flex",
  flexDirection: "column",
  justifyContent: "space-between",
  minHeight: "158px",
  position: "relative",
  overflow: "hidden",
  "@media": { [bp.mobile]: { padding: "18px", minHeight: "128px" } },
});
export const statValue = style({
  fontFamily: vars.font.display,
  fontWeight: 800,
  fontSize: "clamp(32px, 3.3vw, 48px)",
  // Wide display face: keep "92.41%" inside a half-width card on phones.
  "@media": { [bp.mobile]: { fontSize: "clamp(22px, 6.4vw, 32px)" } },
  lineHeight: 1,
  letterSpacing: "-0.04em",
});
export const statLabel = style({ fontFamily: vars.font.mono, fontSize: "12px", color: vars.color.textDim, letterSpacing: "0.05em", textTransform: "uppercase" });
export const statGlow = style({
  position: "absolute",
  width: "140px",
  height: "140px",
  right: "-40px",
  top: "-40px",
  borderRadius: "50%",
  filter: "blur(40px)",
  opacity: 0.35,
});

export const eduList = style({ gridColumn: "1 / -1", padding: "8px 26px" });
export const eduRow = style({
  display: "grid",
  gridTemplateColumns: "1fr auto auto",
  gap: "24px",
  alignItems: "center",
  padding: "18px 0",
  borderBottom: `1px solid ${vars.color.line}`,
  selectors: { "&:last-child": { borderBottom: 0 } },
  "@media": { [bp.mobile]: { gridTemplateColumns: "1fr auto", gap: "6px 16px" } },
});
globalStyle(`${eduRow} h3`, { fontSize: "17px", fontWeight: 600 });
globalStyle(`${eduRow} p`, { color: vars.color.textDim, fontSize: "14px" });
export const eduPeriod = style({ fontFamily: vars.font.mono, fontSize: "12.5px", color: vars.color.textFaint, "@media": { [bp.mobile]: { gridRow: 2, gridColumn: 1 } } });
export const eduScore = style({
  fontFamily: vars.font.display,
  fontWeight: 800,
  fontSize: "26px",
  color: vars.color.signal,
  "@media": { [bp.mobile]: { gridRow: "1 / span 2", gridColumn: 2 } },
});

/* ───────────────────────── experience (horizontal) ───────────────────────── */
export const expPin = style({ position: "relative", overflow: "hidden" });
export const expTrack = style({
  display: "flex",
  gap: "24px",
  paddingLeft: "max(16px, calc((100vw - 1240px) / 2))",
  paddingRight: "16px",
  width: "max-content",
  "@media": {
    [bp.tablet]: { flexDirection: "column", width: "auto", paddingRight: "max(16px, calc((100vw - 1240px) / 2))" },
    // No pinned horizontal scroll when motion is reduced: wrap cards instead of clipping them.
    "(prefers-reduced-motion: reduce)": { flexWrap: "wrap", width: "auto", rowGap: "24px", paddingRight: "max(16px, calc((100vw - 1240px) / 2))" },
  },
});
export const expIntro = style({ width: "min(540px, 80vw)", flexShrink: 0, display: "flex", flexDirection: "column", justifyContent: "center", "@media": { [bp.tablet]: { width: "auto" } } });
export const expCard = style({
  width: "min(560px, 84vw)",
  flexShrink: 0,
  padding: "30px",
  display: "flex",
  flexDirection: "column",
  gap: "18px",
  position: "relative",
  overflow: "hidden",
  "@media": {
    "(prefers-reduced-motion: reduce)": { flex: "1 1 460px", width: "auto" },
    [bp.tablet]: { width: "auto" },
  },
});
export const epoch = style({
  display: "flex",
  justifyContent: "space-between",
  fontFamily: vars.font.mono,
  fontSize: "12px",
  color: vars.color.textFaint,
});
export const lossBar = style({ height: "4px", borderRadius: vars.radius.pill, background: vars.color.line, overflow: "hidden" });
export const lossFill = style({ height: "100%", background: `linear-gradient(90deg, ${vars.color.violet}, ${vars.color.signal})`, transformOrigin: "0 50%" });
export const expRole = style({ fontFamily: vars.font.display, fontWeight: 700, fontSize: "clamp(24px, 2.4vw, 32px)", lineHeight: 1.1, letterSpacing: "-0.02em" });
export const expOrg = style({ color: vars.color.signal, fontWeight: 500 });
globalStyle(`${expOrg} span`, { color: vars.color.textDim, fontWeight: 400 });
export const expPoints = style({ listStyle: "none", display: "grid", gap: "10px", color: vars.color.textDim, fontSize: "15px" });
globalStyle(`${expPoints} li`, { position: "relative", paddingLeft: "22px" });
globalStyle(`${expPoints} li::before`, { content: "'→'", position: "absolute", left: 0, color: vars.color.violet });
export const nowBadge = style({
  display: "inline-flex",
  alignItems: "center",
  gap: "7px",
  color: vars.color.signal,
});
export const bigIndex = style({
  position: "absolute",
  right: "18px",
  bottom: "-26px",
  fontFamily: vars.font.display,
  fontWeight: 800,
  fontSize: "150px",
  lineHeight: 1,
  color: "transparent",
  WebkitTextStroke: `1px ${vars.color.line}`,
  pointerEvents: "none",
});

/* ───────────────────────── projects ───────────────────────── */
export const projGrid = style({
  display: "grid",
  gridTemplateColumns: "repeat(6, 1fr)",
  gap: "22px",
  "@media": { [bp.tablet]: { gridTemplateColumns: "1fr" } },
});
export const projCard = style({
  position: "relative",
  gridColumn: "span 2",
  display: "flex",
  flexDirection: "column",
  overflow: "hidden",
  transformStyle: "preserve-3d",
  transition: `border-color .4s, transform .6s ${vars.ease.out}`,
  willChange: "transform",
  ":hover": { borderColor: "rgba(200,255,61,.35)" },
  "@media": { [bp.tablet]: { gridColumn: "auto" } },
});
// Row 1: featured (4) + one card (2). Every later row: three equal cards (2 + 2 + 2).
export const projFeatured = style({ gridColumn: "span 4" });
export const glare = style({
  position: "absolute",
  inset: 0,
  pointerEvents: "none",
  zIndex: 3,
  opacity: 0,
  transition: "opacity .4s",
  background: "radial-gradient(420px circle at var(--gx, 50%) var(--gy, 50%), rgba(255,255,255,.12), transparent 45%)",
  selectors: { [`${projCard}:hover &`]: { opacity: 1 } },
});
export const projVisual = style({
  position: "relative",
  height: "220px",
  borderBottom: `1px solid ${vars.color.line}`,
  background: `linear-gradient(160deg, rgba(167,139,250,.08), rgba(200,255,61,.03))`,
  overflow: "hidden",
  display: "grid",
  placeItems: "center",
});
export const projBody = style({ padding: "26px", display: "flex", flexDirection: "column", gap: "14px", flex: 1, transform: "translateZ(30px)" });
export const projKind = style({ fontFamily: vars.font.mono, fontSize: "11.5px", color: vars.color.violet, letterSpacing: "0.08em", textTransform: "uppercase" });
export const projName = style({ fontFamily: vars.font.display, fontWeight: 800, fontSize: "clamp(26px, 2.6vw, 36px)", lineHeight: 1, letterSpacing: "-0.03em" });
export const projTag = style({ color: vars.color.text, fontWeight: 500, marginTop: "-6px" });
export const projDesc = style({ color: vars.color.textDim, fontSize: "14.5px" });
export const projHi = style({ listStyle: "none", display: "grid", gap: "6px", fontSize: "13.5px", fontFamily: vars.font.mono, color: vars.color.text });
globalStyle(`${projHi} li::before`, { content: "'▸ '", color: vars.color.signal });
export const projLinks = style({ display: "flex", gap: "10px", marginTop: "auto", paddingTop: "8px", flexWrap: "wrap" });
export const projLink = style({
  display: "inline-flex",
  alignItems: "center",
  gap: "8px",
  padding: "9px 16px",
  borderRadius: vars.radius.pill,
  border: `1px solid ${vars.color.lineStrong}`,
  fontSize: "13px",
  fontWeight: 600,
  transition: "all .25s",
  ":hover": { background: vars.color.signal, color: vars.color.bg, borderColor: vars.color.signal },
});

// Visual: ATS engine
export const atsWrap = style({ width: "86%", display: "grid", gap: "18px" });
export const atsBar = style({ display: "flex", height: "46px", borderRadius: "12px", overflow: "hidden", border: `1px solid ${vars.color.line}` });
export const atsSeg = style({
  display: "grid",
  placeItems: "center",
  fontFamily: vars.font.mono,
  fontSize: "12px",
  fontWeight: 600,
  color: vars.color.bg,
  transformOrigin: "0 50%",
  whiteSpace: "nowrap",
  overflow: "hidden",
});
export const atsRings = style({ display: "flex", gap: "26px", justifyContent: "center", alignItems: "center" });
export const ring = style({ position: "relative", width: "92px", height: "92px" });
export const ringLabel = style({
  position: "absolute",
  inset: 0,
  display: "grid",
  placeItems: "center",
  textAlign: "center",
  fontFamily: vars.font.mono,
  fontSize: "15px",
  fontWeight: 700,
  lineHeight: 1.1,
});
globalStyle(`${ringLabel} small`, { display: "block", fontSize: "9px", fontWeight: 400, color: vars.color.textDim, letterSpacing: "0.08em" });
export const ringArc = style({ strokeDasharray: "251.3", strokeDashoffset: "251.3", transition: `stroke-dashoffset 1.8s ${vars.ease.out}` });

// Visual: payments
export const payWrap = style({ width: "84%", display: "grid", gap: "12px" });
export const payRow = style({
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  padding: "10px 14px",
  borderRadius: "12px",
  background: "rgba(255,255,255,.04)",
  border: `1px solid ${vars.color.line}`,
  fontFamily: vars.font.mono,
  fontSize: "12.5px",
});
export const spark = style({ width: "100%", height: "70px", overflow: "visible" });
export const sparkPath = style({ strokeDasharray: "600", strokeDashoffset: "600", animation: `${dash} 2.4s ${vars.ease.out} forwards` });

// Visual: classifier / orbit / exam
export const vizCanvas = style({ position: "absolute", inset: 0, width: "100%", height: "100%" });
export const orbit = style({
  position: "absolute",
  borderRadius: "50%",
  border: `1px dashed ${vars.color.lineStrong}`,
  animation: `${spin} 14s linear infinite`,
});
export const orbitBody = style({ position: "absolute", top: "-6px", left: "50%", width: "12px", height: "12px", borderRadius: "50%", marginLeft: "-6px" });

// Live GitHub strip
export const ghStrip = style({ marginTop: "56px" });
export const ghHead = style({ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "16px", marginBottom: "18px", flexWrap: "wrap" });
export const ghTitle = style({ fontFamily: vars.font.mono, fontSize: "13px", color: vars.color.textDim, display: "flex", alignItems: "center", gap: "10px" });
// Fixed column counts so the 6 pinned repos always fill complete rows (3+3, 2+2+2, 1 per row).
export const ghGrid = style({
  display: "grid",
  gridTemplateColumns: "repeat(3, 1fr)",
  gap: "14px",
  "@media": { [bp.tablet]: { gridTemplateColumns: "repeat(2, 1fr)" }, [bp.mobile]: { gridTemplateColumns: "1fr" } },
});
export const ghRepo = style({
  padding: "18px",
  borderRadius: vars.radius.md,
  display: "flex",
  flexDirection: "column",
  gap: "8px",
  minHeight: "128px",
  transition: `transform .35s ${vars.ease.out}, border-color .35s`,
  ":hover": { transform: "translateY(-4px)", borderColor: vars.color.violet },
});
globalStyle(`${ghRepo} strong`, { fontFamily: vars.font.mono, fontSize: "14px", wordBreak: "break-word" });
globalStyle(`${ghRepo} p`, { fontSize: "13px", color: vars.color.textDim, flex: 1 });
export const ghMeta = style({ display: "flex", gap: "14px", fontFamily: vars.font.mono, fontSize: "11.5px", color: vars.color.textFaint });
export const skeleton = style({
  background: `linear-gradient(90deg, rgba(255,255,255,.03), rgba(255,255,255,.08), rgba(255,255,255,.03))`,
  backgroundSize: "200% 100%",
  animation: `${keyframes({ to: { backgroundPosition: "-200% 0" } })} 1.4s linear infinite`,
});

/* ───────────────────────── skills graph ───────────────────────── */
export const skillsShell = style({
  position: "relative",
  height: "clamp(520px, 74vh, 680px)",
  overflow: "hidden",
  touchAction: "pan-y",
  // Narrow screens stack labels vertically, so give the graph more height there.
  "@media": { [bp.mobile]: { height: "clamp(620px, 96vh, 820px)" } },
});
export const skillsCanvas = style({ width: "100%", height: "100%", cursor: "grab" });
export const skillsLegend = style({
  position: "absolute",
  left: "20px",
  top: "20px",
  display: "flex",
  flexWrap: "wrap",
  gap: "8px",
  maxWidth: "calc(100% - 40px)",
  zIndex: 2,
});
export const legendBtn = style({
  display: "inline-flex",
  alignItems: "center",
  gap: "8px",
  padding: "7px 13px",
  borderRadius: vars.radius.pill,
  border: `1px solid ${vars.color.line}`,
  background: "rgba(10,9,18,.7)",
  fontFamily: vars.font.mono,
  fontSize: "11.5px",
  color: vars.color.textDim,
  transition: "all .25s",
  selectors: { '&[aria-pressed="true"]': { color: vars.color.text, borderColor: vars.color.lineStrong, background: "rgba(255,255,255,.08)" } },
});
export const legendSwatch = style({ width: "9px", height: "9px", borderRadius: "50%" });
export const skillsHint = style({
  position: "absolute",
  right: "20px",
  bottom: "18px",
  fontFamily: vars.font.mono,
  fontSize: "11px",
  color: vars.color.textFaint,
  pointerEvents: "none",
});

/* ───────────────────────── leadership + marquee ───────────────────────── */
export const leadGrid = style({
  display: "grid",
  gridTemplateColumns: "repeat(3, 1fr)",
  gap: "22px",
  "@media": { [bp.tablet]: { gridTemplateColumns: "1fr" } },
});
export const leadCard = style({ padding: "28px", display: "flex", flexDirection: "column", gap: "12px", position: "relative", overflow: "hidden" });
globalStyle(`${leadCard} h3`, { fontFamily: vars.font.display, fontSize: "22px", fontWeight: 700, lineHeight: 1.15, letterSpacing: "-0.01em" });
globalStyle(`${leadCard} p`, { color: vars.color.textDim, fontSize: "14.5px" });
export const leadNum = style({ fontFamily: vars.font.mono, fontSize: "12px", color: vars.color.signal });

export const marqueeWrap = style({
  marginTop: "64px",
  overflow: "hidden",
  borderTop: `1px solid ${vars.color.line}`,
  borderBottom: `1px solid ${vars.color.line}`,
  padding: "22px 0",
  maskImage: "linear-gradient(90deg, transparent, #000 10%, #000 90%, transparent)",
  WebkitMaskImage: "linear-gradient(90deg, transparent, #000 10%, #000 90%, transparent)",
});
export const marqueeTrack = style({
  display: "flex",
  width: "max-content",
  animation: `${marquee} 38s linear infinite`,
  selectors: { [`${marqueeWrap}:hover &`]: { animationPlayState: "paused" } },
});
export const marqueeItem = style({
  display: "flex",
  alignItems: "center",
  gap: "26px",
  paddingRight: "26px",
  fontFamily: vars.font.display,
  fontWeight: 700,
  fontSize: "clamp(20px, 2.4vw, 30px)",
  whiteSpace: "nowrap",
  "::after": { content: "'✦'", color: vars.color.signal, fontSize: "0.7em" },
});

/* ───────────────────────── contact ───────────────────────── */
export const contact = style({ textAlign: "center", paddingBottom: "60px" });
export const contactTitle = style({
  fontFamily: vars.font.display,
  fontWeight: 800,
  fontSize: "clamp(44px, 9vw, 140px)",
  lineHeight: 0.92,
  letterSpacing: "-0.045em",
  margin: "0 auto",
  // Phones: keep "something" / "intelligent." inside the screen.
  "@media": { [bp.mobile]: { fontSize: "min(calc((100vw - 32px) / 8.8), 60px)" } },
});
export const contactRow = style({ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "14px", marginTop: "48px" });
export const emailBtn = style({
  display: "inline-flex",
  alignItems: "center",
  gap: "12px",
  marginTop: "38px",
  padding: "14px 22px",
  borderRadius: vars.radius.pill,
  fontFamily: vars.font.mono,
  fontSize: "clamp(13px, 1.6vw, 17px)",
  border: `1px dashed ${vars.color.lineStrong}`,
  color: vars.color.textDim,
  transition: "all .3s",
  maxWidth: "100%",
  overflowWrap: "anywhere",
  ":hover": { color: vars.color.signal, borderColor: vars.color.signal },
});
export const footer = style({
  display: "flex",
  justifyContent: "space-between",
  flexWrap: "wrap",
  gap: "14px",
  padding: "28px 0 40px",
  borderTop: `1px solid ${vars.color.line}`,
  fontFamily: vars.font.mono,
  fontSize: "12px",
  color: vars.color.textFaint,
});

/* ───────────────────────── terminal palette ───────────────────────── */
export const overlay = style({
  position: "fixed",
  inset: 0,
  zIndex: vars.z.overlay,
  display: "grid",
  placeItems: "start center",
  paddingTop: "12vh",
  background: "rgba(4,3,8,.6)",
  backdropFilter: "blur(6px)",
  WebkitBackdropFilter: "blur(6px)",
  opacity: 0,
  visibility: "hidden",
  transition: "opacity .3s, visibility 0s .3s",
});
export const overlayOpen = style({ opacity: 1, visibility: "visible", transition: "opacity .3s, visibility 0s" });
export const term = style({
  width: "min(720px, calc(100% - 32px))",
  borderRadius: vars.radius.md,
  background: "#0b0a14",
  border: `1px solid ${vars.color.lineStrong}`,
  boxShadow: "0 40px 120px rgba(0,0,0,.6), 0 0 0 1px rgba(200,255,61,.06)",
  overflow: "hidden",
  fontFamily: vars.font.mono,
  fontSize: "13.5px",
  transform: "translateY(16px) scale(.98)",
  transition: `transform .4s ${vars.ease.out}`,
  selectors: { [`${overlayOpen} &`]: { transform: "none" } },
});
export const termBar = style({
  display: "flex",
  alignItems: "center",
  gap: "8px",
  padding: "12px 16px",
  borderBottom: `1px solid ${vars.color.line}`,
  color: vars.color.textFaint,
  fontSize: "12px",
});
export const termOut = style({ maxHeight: "48vh", overflowY: "auto", padding: "16px 18px 6px", lineHeight: 1.7, whiteSpace: "pre-wrap", wordBreak: "break-word" });
globalStyle(`${termOut} .cmd`, { color: vars.color.text });
globalStyle(`${termOut} .cmd::before`, { content: "'❯ '", color: vars.color.signal });
globalStyle(`${termOut} .out`, { color: vars.color.textDim });
globalStyle(`${termOut} .hl`, { color: vars.color.signal });
globalStyle(`${termOut} .vi`, { color: vars.color.violet });
globalStyle(`${termOut} .err`, { color: vars.color.rose });
globalStyle(`${termOut} a`, { color: vars.color.sky, textDecoration: "underline" });
export const termIn = style({ display: "flex", alignItems: "center", gap: "10px", padding: "12px 18px 16px" });
export const termPrompt = style({ color: vars.color.signal });
export const termInput = style({
  flex: 1,
  background: "none",
  border: 0,
  outline: "none",
  color: vars.color.text,
  font: "inherit",
  caretColor: vars.color.signal,
});
export const termHints = style({ display: "flex", flexWrap: "wrap", gap: "6px", padding: "0 18px 16px" });
export const termHint = style({
  padding: "4px 10px",
  borderRadius: vars.radius.pill,
  border: `1px solid ${vars.color.line}`,
  fontSize: "11.5px",
  color: vars.color.textDim,
  transition: "all .2s",
  ":hover": { color: vars.color.bg, background: vars.color.signal, borderColor: vars.color.signal },
});

export const toast = style({
  position: "fixed",
  left: "50%",
  bottom: "28px",
  transform: "translate(-50%, calc(100% + 60px))",
  visibility: "hidden",
  zIndex: vars.z.overlay,
  padding: "12px 20px",
  borderRadius: vars.radius.pill,
  background: vars.color.signal,
  color: vars.color.bg,
  fontFamily: vars.font.mono,
  fontSize: "13px",
  fontWeight: 600,
  transition: `transform .5s ${vars.ease.spring}, visibility 0s .5s`,
});
export const toastShow = style({ transform: "translate(-50%, 0)", visibility: "visible", transition: `transform .5s ${vars.ease.spring}, visibility 0s` });

export const reveal = style({});

globalStyle(`${ghMeta} > span, ${ghRepo} strong`, { display: "inline-flex", alignItems: "center", gap: "5px" });

/* ───────── mobile refinements ───────── */
globalStyle(`${codeLine}`, { "@media": { [bp.mobile]: { whiteSpace: "normal", fontSize: "12.5px", lineHeight: 1.8, overflow: "visible" } } });
globalStyle(`${modelCard}`, { "@media": { [bp.mobile]: { padding: "20px 16px" } } });
globalStyle(`${atsSeg}`, { "@media": { [bp.mobile]: { fontSize: "10px" } } });

/* ───────── AI tools panel ───────── */
export const aiPanel = style({
  gridColumn: "1 / -1",
  padding: "28px",
  display: "grid",
  gridTemplateColumns: "1fr 1.3fr",
  gap: "28px",
  alignItems: "center",
  "@media": { [bp.tablet]: { gridTemplateColumns: "1fr" } },
});
export const aiTitle = style({
  fontFamily: vars.font.display,
  fontWeight: 800,
  fontSize: "clamp(26px, 2.8vw, 38px)",
  lineHeight: 1.05,
  letterSpacing: "-0.03em",
  margin: "10px 0 12px",
});
export const aiText = style({ color: vars.color.textDim, fontSize: "15px", maxWidth: "48ch" });
export const aiTools = style({
  display: "grid",
  gridTemplateColumns: "repeat(3, 1fr)",
  gap: "12px",
  "@media": { [bp.mobile]: { gridTemplateColumns: "1fr" } },
});
export const aiTool = style({
  padding: "18px",
  borderRadius: vars.radius.md,
  border: `1px solid ${vars.color.line}`,
  background: "rgba(251,191,36,.05)",
  display: "flex",
  flexDirection: "column",
  gap: "6px",
  transition: `transform .35s ${vars.ease.out}, border-color .35s`,
  ":hover": { transform: "translateY(-4px)", borderColor: vars.color.amber },
});
globalStyle(`${aiTool} strong`, { fontFamily: vars.font.mono, fontSize: "15px", color: vars.color.amber });
globalStyle(`${aiTool} span`, { fontSize: "13px", color: vars.color.textDim });
