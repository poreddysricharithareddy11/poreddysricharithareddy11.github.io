import "./styles/theme.css";
import "./styles/global.css";
import * as s from "./styles/ui.css";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { renderApp, layers } from "./render";
import { profile } from "./data";
import { createNeuralField, webglAvailable, SHAPES, type NeuralField } from "./modules/neuralField";
import { initSkillsGraph } from "./modules/skillsGraph";
import { initCursor, initMagnetic, initTilt, initRoles, initProjectVisuals, toast, copyText } from "./modules/interactions";
import { initTerminal } from "./modules/terminal";
import { loadGithub } from "./modules/github";

gsap.registerPlugin(ScrollTrigger);

const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const $ = <T extends Element = HTMLElement>(sel: string) => document.querySelector<T>(sel);
const $$ = <T extends Element = HTMLElement>(sel: string) => Array.from(document.querySelectorAll<T>(sel));

/** Run a feature in isolation so one failure never takes the whole page down. */
function safe(name: string, fn: () => void) {
  try {
    fn();
  } catch (err) {
    console.warn(`[portfolio] ${name} failed:`, err);
  }
}

/* ───────── boot loader ───────── */
async function boot(): Promise<void> {
  const log = $("#loader-log")!;
  const pct = $("#loader-pct")!;
  const fill = $("#loader-fill")!;
  const steps = [
    "› importing torch as curiosity",
    "› loading weights: charitha-v2026.ckpt",
    "› mounting RAG index … 3 roles · 5 projects",
    "› compiling shaders · GLSL ok",
    "› calibrating attention heads",
  ];
  const fontsReady = (document as Document & { fonts?: FontFaceSet }).fonts?.ready ?? Promise.resolve();
  const minTime = reduced ? 300 : 1900;
  const start = performance.now();
  let done = false;
  void Promise.race([fontsReady, new Promise((r) => setTimeout(r, 2500))]).then(() => (done = true));

  await new Promise<void>((resolve) => {
    let shown = 0;
    const tick = () => {
      const t = Math.min(1, (performance.now() - start) / minTime);
      const p = done ? t : Math.min(t, 0.92);
      const v = Math.floor(p * 100);
      pct.textContent = String(v);
      fill.style.width = `${v}%`;
      const want = Math.floor(p * steps.length);
      while (shown < want) {
        log.innerHTML += `${steps[shown]} <span class="ok">✓</span>\n`;
        shown++;
      }
      if (p >= 1) resolve();
      else requestAnimationFrame(tick);
    };
    tick();
  });
  log.innerHTML += `<span class="ok">› ready. welcome.</span>`;
  await new Promise((r) => setTimeout(r, reduced ? 0 : 280));
  $("#loader")!.classList.add(s.loaderDone);
  document.body.classList.remove("is-loading");
  setTimeout(() => $("#loader")?.remove(), 1200);
}

/* ───────── split text into chars for kinetic reveals ───────── */
function splitChars(el: HTMLElement) {
  const walk = (node: Node) => {
    if (node.nodeType === Node.TEXT_NODE) {
      const frag = document.createDocumentFragment();
      (node.textContent ?? "").split(/(\s+)/).forEach((word) => {
        if (!word) return;
        if (/^\s+$/.test(word)) {
          frag.appendChild(document.createTextNode(" "));
          return;
        }
        const w = document.createElement("span");
        w.style.display = "inline-block";
        w.style.whiteSpace = "nowrap";
        [...word].forEach((ch) => {
          const c = document.createElement("span");
          c.className = s.char;
          c.textContent = ch;
          w.appendChild(c);
        });
        frag.appendChild(w);
      });
      node.parentNode?.replaceChild(frag, node);
    } else {
      [...node.childNodes].forEach(walk);
    }
  };
  [...el.childNodes].forEach(walk);
}

/* ───────── main ───────── */
function main() {
  const root = $("#app")!;
  renderApp(root);

  // WebGL neural field
  let field: NeuralField | null = null;
  safe("webgl", () => {
    const canvas = $<HTMLCanvasElement>("#webgl")!;
    if (!webglAvailable()) {
      canvas.className = s.webglFallback;
      return;
    }
    const fpsEl = $("#hud-fps");
    field = createNeuralField(canvas, { reduced, onFrame: (fps) => fpsEl && (fpsEl.textContent = String(fps)) });
    const n = $("#hud-neurons");
    if (n) n.textContent = field.count.toLocaleString();
  });

  // Smooth scroll
  let lenis: Lenis | null = null;
  safe("lenis", () => {
    if (reduced) return;
    lenis = new Lenis({ lerp: 0.1, smoothWheel: true });
    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add((t) => lenis?.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
  });

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    if (lenis) lenis.scrollTo(el, { offset: 0, duration: 1.6 });
    else el.scrollIntoView({ behavior: reduced ? "auto" : "smooth" });
  };

  // Intercept in-page anchors for smooth navigation.
  document.addEventListener("click", (e) => {
    const a = (e.target as HTMLElement).closest<HTMLAnchorElement>('a[href^="#"]');
    if (!a) return;
    const id = a.getAttribute("href")!.slice(1);
    if (!id || !document.getElementById(id)) return;
    e.preventDefault();
    scrollTo(id);
    history.replaceState(null, "", `#${id}`);
  });

  // Pinned sections first so every later trigger accounts for pin spacing.
  // Experience: pinned horizontal scroll on desktop
  safe("experience", () => {
    const mm = gsap.matchMedia();
    mm.add("(min-width: 961px) and (prefers-reduced-motion: no-preference)", () => {
      const track = $("#exp-track")!;
      const pin = $("#exp-pin")!;
      const distance = () => Math.max(0, track.scrollWidth - window.innerWidth);
      const tween = gsap.to(track, {
        x: () => -distance(),
        ease: "none",
        scrollTrigger: {
          trigger: pin,
          start: "center center",
          end: () => `+=${distance()}`,
          pin: true,
          scrub: 0.8,
          invalidateOnRefresh: true,
          anticipatePin: 1,
        },
      });
      $$("[data-exp-card]").forEach((card) => {
        gsap.from(card, {
          rotateY: -14,
          y: 40,
          opacity: 0.25,
          ease: "power2.out",
          scrollTrigger: { trigger: card, containerAnimation: tween, start: "left 95%", end: "left 55%", scrub: true },
        });
      });
    });
    mm.add("(max-width: 960px)", () => {
      $$("[data-exp-card]").forEach((card) =>
        gsap.from(card, { y: 50, opacity: 0, duration: 1, ease: "expo.out", scrollTrigger: { trigger: card, start: "top 88%" } }),
      );
    });
  });

  // Global progress → morph + progress bar
  safe("progress", () => {
    const bar = $("#progress")!;
    const morph = $("#hud-morph");
    ScrollTrigger.create({
      trigger: document.body,
      start: "top top",
      end: "bottom bottom",
      onUpdate: (self) => {
        bar.style.transform = `scaleX(${self.progress})`;
        field?.setProgress(self.progress);
        field?.setDim(self.progress < 0.06 ? 1 : 0.6);
        if (morph) morph.textContent = SHAPES[Math.round(self.progress * (SHAPES.length - 1))];
      },
    });
  });

  // Active layer tracking (nav + rail)
  safe("layers", () => {
    layers.forEach((l) => {
      const el = document.getElementById(l.id);
      if (!el) return;
      ScrollTrigger.create({
        trigger: el,
        start: "top 55%",
        end: "bottom 55%",
        onToggle: (self) => {
          if (!self.isActive) return;
          $$("[data-nav]").forEach((n) => n.classList.toggle(s.navLinkActive, n.dataset.nav === l.id));
          $$("[data-rail]").forEach((n) => n.classList.toggle(s.railDotActive, n.dataset.rail === l.id));
          field?.pulse();
        },
      });
    });
  });

  // Section headings: split + kinetic reveal
  safe("split", () => {
    $$("[data-split]").forEach((el) => {
      splitChars(el);
      if (reduced) return;
      gsap.from(el.querySelectorAll(`.${s.char}`), {
        yPercent: 110,
        rotate: 8,
        opacity: 0,
        duration: 0.9,
        ease: "expo.out",
        stagger: 0.018,
        scrollTrigger: { trigger: el, start: "top 85%" },
      });
    });
  });

  // Generic reveals
  safe("reveal", () => {
    if (reduced) return;
    $$("[data-reveal]").forEach((el) => {
      gsap.from(el, {
        y: 50,
        opacity: 0,
        duration: 1.1,
        ease: "expo.out",
        scrollTrigger: { trigger: el, start: "top 90%" },
      });
    });
    gsap.from("[data-code-line]", {
      x: -16,
      opacity: 0,
      stagger: 0.06,
      duration: 0.6,
      ease: "power3.out",
      scrollTrigger: { trigger: "#about", start: "top 60%" },
    });
  });

  // Counters
  safe("counters", () => {
    $$("[data-counter]").forEach((el) => {
      const target = Number(el.dataset.counter);
      const dec = Number(el.dataset.decimals ?? 0);
      const obj = { v: 0 };
      if (reduced) {
        el.textContent = target.toFixed(dec);
        return;
      }
      gsap.to(obj, {
        v: target,
        duration: 2.2,
        ease: "expo.out",
        scrollTrigger: { trigger: el, start: "top 92%" },
        onUpdate: () => (el.textContent = obj.v.toFixed(dec)),
      });
    });
  });

  // ATS bar segments grow when visible
  safe("ats", () => {
    if (reduced) return;
    gsap.from(`.${s.atsSeg}`, {
      scaleX: 0,
      duration: 1.2,
      ease: "expo.out",
      stagger: 0.15,
      scrollTrigger: { trigger: "[data-ats]", start: "top 85%" },
    });
  });

  // Hero parallax on scroll
  safe("hero-parallax", () => {
    if (reduced) return;
    gsap.to(`.${s.heroName}`, {
      yPercent: -25,
      opacity: 0.15,
      ease: "none",
      scrollTrigger: { trigger: "#top", start: "top top", end: "bottom top", scrub: true },
    });
  });

  safe("skills", () => {
    const c = $<HTMLCanvasElement>("#skills-canvas");
    const legend = $(`.${s.skillsLegend}`);
    if (c && legend) initSkillsGraph(c, legend, reduced);
  });
  safe("visuals", () => initProjectVisuals(reduced));
  safe("cursor", initCursor);
  safe("magnetic", initMagnetic);
  safe("tilt", initTilt);
  safe("terminal", () => {
    const t = initTerminal({ scrollTo, pulse: () => field?.pulse() });
    $("#open-term")?.addEventListener("click", t.open);
  });
  safe("email", () => {
    $("#copy-email")?.addEventListener("click", async () => {
      const ok = await copyText(profile.email);
      toast(ok ? "Email copied to clipboard ✓" : profile.email);
    });
  });
  safe("github", () => {
    const grid = $("#gh-grid");
    if (!grid) return;
    // Load lazily when the section approaches.
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        void loadGithub(profile.githubUser, grid, profile.github, profile.pinnedRepos).then(() => ScrollTrigger.refresh());
      },
      { rootMargin: "600px" },
    );
    io.observe(grid);
  });

  // Intro after the loader
  void boot().then(() => {
    safe("intro", () => {
      field?.pulse();
      const roleEl = $("#role-text");
      if (roleEl) initRoles(roleEl, profile.roles, reduced);
      if (reduced) return;
      const lines = $$("[data-hero-line]");
      lines.forEach(splitChars);
      const tl = gsap.timeline({ defaults: { ease: "expo.out" } });
      lines.forEach((line, i) => {
        tl.from(line.querySelectorAll(`.${s.char}`), { yPercent: 120, rotate: 12, duration: 1.3, stagger: 0.035 }, i * 0.12);
      });
      tl.from("[data-hero-fade]", { y: 24, opacity: 0, duration: 1, stagger: 0.1 }, 0.5);
      tl.from(`.${s.nav}`, { y: -80, opacity: 0, duration: 1 }, 0.3);
    });
    ScrollTrigger.refresh();
    // Honour deep links (e.g. /#projects) once layout has settled.
    const hash = location.hash.slice(1);
    if (hash) setTimeout(() => scrollTo(hash), 120);
  });

  window.addEventListener("load", () => ScrollTrigger.refresh());
}

try {
  main();
} catch (err) {
  console.error(err);
  document.body.classList.remove("is-loading");
  document.getElementById("loader")?.remove();
}
