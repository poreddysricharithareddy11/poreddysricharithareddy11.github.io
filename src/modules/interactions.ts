import * as s from "../styles/ui.css";

const fine = () => window.matchMedia("(hover: hover) and (pointer: fine)").matches;

/* ───────── custom cursor ───────── */
export function initCursor(): void {
  if (!fine()) return;
  const dot = document.getElementById("cursor-dot");
  const ring = document.getElementById("cursor-ring");
  const text = document.getElementById("cursor-text");
  if (!dot || !ring || !text) return;
  document.documentElement.classList.add("has-cursor");

  let x = innerWidth / 2;
  let y = innerHeight / 2;
  let rx = x;
  let ry = y;
  window.addEventListener(
    "pointermove",
    (e) => {
      x = e.clientX;
      y = e.clientY;
      dot.style.transform = `translate3d(${x}px, ${y}px, 0)`;
    },
    { passive: true },
  );
  const loop = () => {
    rx += (x - rx) * 0.18;
    ry += (y - ry) * 0.18;
    ring.style.transform = `translate3d(${rx}px, ${ry}px, 0)`;
    requestAnimationFrame(loop);
  };
  loop();

  document.addEventListener("pointerover", (e) => {
    const t = e.target as HTMLElement;
    const labelled = t.closest<HTMLElement>("[data-cursor]");
    const hoverable = t.closest("a, button, [data-cursor-hover], input");
    ring.classList.toggle(s.cursorLabel, !!labelled && !hoverable);
    ring.classList.toggle(s.cursorHover, !!hoverable);
    text.textContent = labelled && !hoverable ? labelled.dataset.cursor ?? "" : "";
  });
  document.addEventListener("pointerdown", () => ring.animate([{ scale: "1" }, { scale: "0.8" }, { scale: "1" }], { duration: 300 }));
}

/* ───────── magnetic buttons ───────── */
export function initMagnetic(): void {
  if (!fine()) return;
  document.querySelectorAll<HTMLElement>("[data-magnetic]").forEach((el) => {
    el.addEventListener("pointermove", (e) => {
      const r = el.getBoundingClientRect();
      const mx = e.clientX - (r.left + r.width / 2);
      const my = e.clientY - (r.top + r.height / 2);
      el.style.transform = `translate(${mx * 0.28}px, ${my * 0.38}px)`;
    });
    el.addEventListener("pointerleave", () => {
      el.style.transition = "transform .6s cubic-bezier(.16,1,.3,1)";
      el.style.transform = "";
      setTimeout(() => (el.style.transition = ""), 600);
    });
  });
}

/* ───────── 3D tilt with glare ───────── */
export function initTilt(): void {
  if (!fine()) return;
  const bind = (sel: string, max: number) =>
    document.querySelectorAll<HTMLElement>(sel).forEach((el) => {
      el.addEventListener("pointermove", (e) => {
        const r = el.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width;
        const py = (e.clientY - r.top) / r.height;
        el.style.transition = "border-color .4s";
        el.style.transform = `perspective(1100px) rotateX(${(0.5 - py) * max}deg) rotateY(${(px - 0.5) * max}deg) translateZ(0)`;
        el.style.setProperty("--gx", `${px * 100}%`);
        el.style.setProperty("--gy", `${py * 100}%`);
      });
      el.addEventListener("pointerleave", () => {
        el.style.transition = "";
        el.style.transform = "";
      });
    });
  bind("[data-tilt]", 9);
  bind("[data-tilt-soft]", 4);
}

/* ───────── text scramble ───────── */
const GLYPHS = "!<>-_\\/[]{}—=+*^?#01ΣΔλπ";
export function scramble(el: HTMLElement, finalText: string, duration = 900): Promise<void> {
  return new Promise((resolve) => {
    const start = performance.now();
    const len = finalText.length;
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / duration);
      const revealed = Math.floor(p * len);
      let out = finalText.slice(0, revealed);
      for (let i = revealed; i < len; i++) out += finalText[i] === " " ? " " : GLYPHS[(Math.random() * GLYPHS.length) | 0];
      el.textContent = out;
      if (p < 1) requestAnimationFrame(tick);
      else resolve();
    };
    requestAnimationFrame(tick);
  });
}

/* ───────── rotating roles (typewriter) ───────── */
export function initRoles(el: HTMLElement, roles: readonly string[], reduced: boolean): void {
  if (reduced) {
    el.textContent = roles[0];
    return;
  }
  let i = 0;
  const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));
  const run = async () => {
    for (;;) {
      const word = roles[i % roles.length];
      await scramble(el, word, 650);
      await sleep(2200);
      for (let k = word.length; k >= 0; k--) {
        el.textContent = word.slice(0, k);
        await sleep(22);
      }
      await sleep(250);
      i++;
    }
  };
  void run();
}

/* ───────── project mini visuals (canvas) ───────── */
function whenVisible(el: Element, cb: (on: boolean) => void) {
  new IntersectionObserver(([e]) => cb(e.isIntersecting), { threshold: 0.05 }).observe(el);
}

function sizeCanvas(c: HTMLCanvasElement) {
  const dpr = Math.min(devicePixelRatio || 1, 2);
  const r = c.getBoundingClientRect();
  const cw = Math.max(1, Math.round(r.width * dpr));
  const ch = Math.max(1, Math.round(r.height * dpr));
  if (c.width !== cw || c.height !== ch) {
    c.width = cw;
    c.height = ch;
  }
  const ctx = c.getContext("2d")!;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  return { ctx, w: r.width, h: r.height };
}

function classifierViz(c: HTMLCanvasElement, reduced: boolean) {
  const pts = Array.from({ length: 90 }, () => {
    const x = Math.random();
    const y = Math.random();
    const label = y > 0.25 + 0.5 * x + (Math.random() - 0.5) * 0.18 ? 1 : 0;
    return { x, y, label, ph: Math.random() * 6.28 };
  });
  let raf = 0;
  let t = 0;
  let on = false;
  const frame = () => {
    const { ctx, w, h } = sizeCanvas(c);
    t += 0.016;
    ctx.clearRect(0, 0, w, h);
    // decision boundary sweeps as the model "trains", then settles.
    const settle = Math.min(1, t / 4);
    const wob = (1 - settle) * Math.sin(t * 2.2) * 0.35;
    const b0 = 0.25 + wob;
    const b1 = 0.5 - wob;
    ctx.beginPath();
    ctx.moveTo(0, h - b0 * h);
    ctx.lineTo(w, h - (b0 + b1) * h);
    ctx.lineTo(w, 0);
    ctx.lineTo(0, 0);
    ctx.closePath();
    ctx.fillStyle = "rgba(167,139,250,.10)";
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(0, h - b0 * h);
    ctx.lineTo(w, h - (b0 + b1) * h);
    ctx.strokeStyle = "#a78bfa";
    ctx.setLineDash([6, 6]);
    ctx.lineWidth = 1.5;
    ctx.stroke();
    ctx.setLineDash([]);
    pts.forEach((p) => {
      const pr = p.y > b0 + b1 * p.x ? 1 : 0;
      const ok = pr === p.label;
      const px = 16 + p.x * (w - 32);
      const py = h - (16 + p.y * (h - 32));
      const pulse = 1 + 0.15 * Math.sin(t * 3 + p.ph);
      ctx.beginPath();
      ctx.arc(px, py, (ok ? 3.4 : 4.6) * pulse, 0, 6.28);
      ctx.fillStyle = p.label ? "#c8ff3d" : "#38bdf8";
      ctx.globalAlpha = ok ? 0.9 : 0.5;
      ctx.fill();
      if (!ok) {
        ctx.strokeStyle = "#fb7185";
        ctx.lineWidth = 1.5;
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
    });
    const acc = pts.filter((p) => (p.y > b0 + b1 * p.x ? 1 : 0) === p.label).length / pts.length;
    ctx.font = "600 12px 'JetBrains Mono', monospace";
    ctx.fillStyle = "#f4f1ff";
    ctx.fillText(`RF · acc ${(acc * 100).toFixed(1)}%`, 16, 22);
    ctx.fillStyle = "#a9a3c2";
    ctx.fillText(t < 4 ? "training…" : "converged ✓", 16, 40);
    if (on && !reduced) raf = requestAnimationFrame(frame);
  };
  whenVisible(c, (v) => {
    on = v;
    cancelAnimationFrame(raf);
    if (v) frame();
  });
}

function examViz(c: HTMLCanvasElement, reduced: boolean) {
  const rows = 6;
  const cols = 4;
  const answers = Array.from({ length: rows }, () => (Math.random() * cols) | 0);
  let raf = 0;
  let t = 0;
  let on = false;
  const frame = () => {
    const { ctx, w, h } = sizeCanvas(c);
    t += 0.016;
    ctx.clearRect(0, 0, w, h);
    const gw = Math.min(260, w - 40);
    const ox = (w - gw) / 2;
    const gh = h - 50;
    const oy = 30;
    const filled = Math.floor((t * 1.6) % (rows + 3));
    ctx.font = "600 11px 'JetBrains Mono', monospace";
    for (let r = 0; r < rows; r++) {
      const y = oy + (r + 0.5) * (gh / rows);
      ctx.fillStyle = "#6e6888";
      ctx.fillText(`Q${r + 1}`, ox - 4, y + 4);
      for (let k = 0; k < cols; k++) {
        const x = ox + 40 + k * ((gw - 40) / cols);
        const sel = r < filled && answers[r] === k;
        ctx.beginPath();
        ctx.arc(x, y, 8, 0, 6.28);
        ctx.strokeStyle = sel ? "#c8ff3d" : "rgba(255,255,255,.2)";
        ctx.lineWidth = 1.5;
        ctx.stroke();
        if (sel) {
          ctx.fillStyle = "#c8ff3d";
          ctx.fill();
        }
      }
    }
    const blinkOn = Math.sin(t * 6) > 0;
    ctx.fillStyle = blinkOn ? "#fb7185" : "rgba(251,113,133,.35)";
    ctx.beginPath();
    ctx.arc(w - 26, 20, 5, 0, 6.28);
    ctx.fill();
    ctx.fillStyle = "#a9a3c2";
    ctx.textAlign = "right";
    ctx.fillText("PROCTOR ON", w - 38, 24);
    ctx.textAlign = "left";
    if (on && !reduced) raf = requestAnimationFrame(frame);
  };
  whenVisible(c, (v) => {
    on = v;
    cancelAnimationFrame(raf);
    if (v) frame();
  });
}

export function initProjectVisuals(reduced: boolean): void {
  document.querySelectorAll<HTMLCanvasElement>("canvas[data-viz]").forEach((c) => {
    if (c.dataset.viz === "classifier") classifierViz(c, reduced);
    if (c.dataset.viz === "exam") examViz(c, reduced);
  });

  // ATS rings fill when visible.
  document.querySelectorAll<SVGCircleElement>("[data-ring]").forEach((arc) => {
    whenVisible(arc, (v) => {
      if (!v) return;
      const pct = Number(arc.dataset.ring) / 100;
      arc.style.strokeDashoffset = String(251.3 * (1 - pct));
    });
  });

  // Payment tickers jitter like live balances.
  document.querySelectorAll<HTMLElement>("[data-ticker]").forEach((el) => {
    const base = Number(el.dataset.ticker);
    if (reduced) return;
    setInterval(() => {
      el.textContent = Math.round(base * (0.85 + Math.random() * 0.3)).toLocaleString("en-IN");
    }, 1800 + Math.random() * 800);
  });
}

/* ───────── toast ───────── */
let toastTimer = 0;
export function toast(msg: string): void {
  const el = document.getElementById("toast");
  if (!el) return;
  el.textContent = msg;
  el.classList.add(s.toastShow);
  clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => el.classList.remove(s.toastShow), 2200);
}

export async function copyText(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand("copy");
    ta.remove();
    return ok;
  }
}
