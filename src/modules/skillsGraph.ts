import { skills, skillGroups, type SkillGroup } from "../data";

interface Node {
  id: string;
  label: string;
  group: SkillGroup;
  hub: boolean;
  r: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  pinned: boolean;
  lw: number;
}
interface Link {
  a: Node;
  b: Node;
  len: number;
  cross: boolean;
}

const CROSS: [string, string][] = [
  ["Python", "Machine Learning"],
  ["Python", "PySpark"],
  ["SBERT", "NLP"],
  ["Random Forest", "Machine Learning"],
  ["RAG Chatbots", "Claude"],
  ["RAG Chatbots", "GPT"],
  ["MongoDB", "MongoDB Atlas"],
  ["Data Analysis", "Python"],
  ["Reporting", "Power BI"],
  ["Dashboards", "Power BI"],
  ["EDA", "Statistics"],
  ["Workflow Automation", "AI-Assisted Dev"],
  ["AI-Assisted Dev", "VS Code"],
  ["SQL", "MySQL"],
  ["SQL", "Hive"],
  ["Statistics", "R"],
  ["Python", "Google Colab"],
  ["Power BI", "Excel"],
];

export function initSkillsGraph(canvas: HTMLCanvasElement, legend: HTMLElement, reduced: boolean): () => void {
  const ctx = canvas.getContext("2d");
  if (!ctx) return () => {};

  let W = 0;
  let H = 0;
  let dpr = 1;
  let topPad = 64;
  const nodes: Node[] = [];
  const links: Link[] = [];
  const byId = new Map<string, Node>();

  const groups = Object.keys(skillGroups) as SkillGroup[];
  groups.forEach((g, i) => {
    const a = (i / groups.length) * Math.PI * 2;
    const n: Node = { id: `hub:${g}`, label: skillGroups[g].label, group: g, hub: true, r: 9, x: Math.cos(a) * 140, y: Math.sin(a) * 100, vx: 0, vy: 0, pinned: false, lw: 0 };
    nodes.push(n);
    byId.set(n.id, n);
  });
  skills.forEach((sk) => {
    const hub = byId.get(`hub:${sk.group}`)!;
    const n: Node = {
      id: sk.name,
      label: sk.name,
      group: sk.group,
      hub: false,
      r: 4 + sk.weight * 5,
      x: hub.x + (Math.random() - 0.5) * 80,
      y: hub.y + (Math.random() - 0.5) * 80,
      vx: 0,
      vy: 0,
      pinned: false,
      lw: 0,
    };
    nodes.push(n);
    byId.set(n.id, n);
    links.push({ a: hub, b: n, len: 92 + (1 - sk.weight) * 55, cross: false });
  });
  for (let i = 0; i < groups.length; i++) {
    links.push({ a: byId.get(`hub:${groups[i]}`)!, b: byId.get(`hub:${groups[(i + 1) % groups.length]}`)!, len: 250, cross: true });
  }
  CROSS.forEach(([a, b]) => {
    const na = byId.get(a);
    const nb = byId.get(b);
    if (na && nb) links.push({ a: na, b: nb, len: 120, cross: true });
  });

  const measure = () =>
    nodes.forEach((n) => {
      ctx.font = n.hub ? "600 12px 'JetBrains Mono', monospace" : "500 12.5px 'Space Grotesk', sans-serif";
      n.lw = ctx.measureText(n.hub ? n.label.toUpperCase() : n.label).width;
    });
  measure();
  // Web fonts may land after init; re-measure so collision boxes match the drawn labels.
  void document.fonts?.ready.then(measure);

  const neighbors = new Map<Node, Set<Node>>();
  nodes.forEach((n) => neighbors.set(n, new Set([n])));
  links.forEach((l) => {
    neighbors.get(l.a)!.add(l.b);
    neighbors.get(l.b)!.add(l.a);
  });

  // Signals travelling along links.
  const signals = Array.from({ length: 26 }, () => ({ link: links[Math.floor(Math.random() * links.length)], t: Math.random(), speed: 0.25 + Math.random() * 0.5 }));

  let hover: Node | null = null;
  let drag: Node | null = null;
  let filter: SkillGroup | "all" = "all";
  const mouse = { x: -9999, y: -9999 };

  const resize = () => {
    const rect = canvas.getBoundingClientRect();
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = rect.width;
    H = rect.height;
    topPad = legend.getBoundingClientRect().height + 36;
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
  };
  resize();
  const ro = new ResizeObserver(resize);
  ro.observe(canvas);

  const scale = () => Math.min(1.25, Math.max(0.55, Math.sqrt(W * H) / 750));

  const step = (dt: number) => {
    const k = scale();
    const cx = W / 2;
    const cy = (H + topPad) / 2;
    // repulsion
    for (let i = 0; i < nodes.length; i++) {
      const a = nodes[i];
      for (let j = i + 1; j < nodes.length; j++) {
        const b = nodes[j];
        let dx = b.x - a.x;
        let dy = b.y - a.y;
        let d2 = dx * dx + dy * dy;
        if (d2 < 1) {
          dx = Math.random() - 0.5;
          dy = Math.random() - 0.5;
          d2 = 1;
        }
        const f = (52000 * k * k) / Math.max(d2, 400);
        const d = Math.sqrt(d2);
        const fx = (dx / d) * f;
        const fy = (dy / d) * f;
        a.vx -= fx * dt;
        a.vy -= fy * dt;
        b.vx += fx * dt;
        b.vy += fy * dt;
      }
    }
    // springs
    links.forEach((l) => {
      const dx = l.b.x - l.a.x;
      const dy = l.b.y - l.a.y;
      const d = Math.sqrt(dx * dx + dy * dy) || 1;
      const diff = (d - l.len * k) * (l.cross ? 0.6 : 2.2);
      const fx = (dx / d) * diff;
      const fy = (dy / d) * diff;
      l.a.vx += fx * dt;
      l.a.vy += fy * dt;
      l.b.vx -= fx * dt;
      l.b.vy -= fy * dt;
    });
    // centering + integrate (gentle, so clusters use the whole canvas instead of a thin band)
    const portrait = H > W;
    nodes.forEach((n) => {
      n.vx += (cx - n.x) * (portrait ? 0.1 : 0.05) * dt;
      n.vy += (cy - n.y) * (portrait ? 0.03 : 0.07) * dt;
      if (n.pinned) {
        n.vx = 0;
        n.vy = 0;
        return;
      }
      n.vx *= 0.9;
      n.vy *= 0.9;
      n.x += n.vx * dt * 6;
      n.y += n.vy * dt * 6;
      clamp(n);
    });
    // A few relaxation passes so no two dot+label boxes overlap.
    for (let pass = 0; pass < 3; pass++) separate();
  };

  const clamp = (n: Node) => {
    n.x = Math.max(n.r + 10, Math.min(W - n.r - 16 - n.lw, n.x));
    n.y = Math.max(n.r + topPad, Math.min(H - n.r - 30, n.y));
  };

  // Each node occupies its dot plus the label drawn to its right.
  const LABEL_GAP = 7;
  const PAD = 5;
  const box = (n: Node) => {
    const half = Math.max(n.r, 9) + PAD / 2;
    return { x0: n.x - n.r - PAD / 2, x1: n.x + n.r + LABEL_GAP + n.lw + PAD / 2, y0: n.y - half, y1: n.y + half };
  };
  const separate = () => {
    for (let i = 0; i < nodes.length; i++) {
      const a = nodes[i];
      for (let j = i + 1; j < nodes.length; j++) {
        const b = nodes[j];
        const A = box(a);
        const B = box(b);
        const ox = Math.min(A.x1, B.x1) - Math.max(A.x0, B.x0);
        const oy = Math.min(A.y1, B.y1) - Math.max(A.y0, B.y0);
        if (ox <= 0 || oy <= 0) continue;
        // Push along the axis that needs the smaller move; labels are wide, so this is usually vertical.
        const vertical = oy < ox;
        const amount = vertical ? oy : ox;
        const sign = vertical ? (b.y >= a.y ? 1 : -1) : (b.x + (B.x1 - B.x0) / 2 >= a.x + (A.x1 - A.x0) / 2 ? 1 : -1);
        const wa = a.pinned ? 0 : b.pinned ? 1 : 0.5;
        const wb = 1 - wa;
        if (vertical) {
          a.y -= sign * amount * wa;
          b.y += sign * amount * wb;
          a.vy *= 0.5;
          b.vy *= 0.5;
        } else {
          a.x -= sign * amount * wa;
          b.x += sign * amount * wb;
          a.vx *= 0.5;
          b.vx *= 0.5;
        }
        if (!a.pinned) clamp(a);
        if (!b.pinned) clamp(b);
      }
    }
  };

  const active = (n: Node) => filter === "all" || n.group === filter;

  const draw = (dt: number) => {
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, W, H);
    const focus = hover ?? drag;
    const near = focus ? neighbors.get(focus)! : null;
    const alphaFor = (n: Node) => (!active(n) ? 0.12 : near && !near.has(n) ? 0.2 : 1);

    links.forEach((l) => {
      const lit = near && near.has(l.a) && near.has(l.b) && (l.a === focus || l.b === focus);
      const a = Math.min(alphaFor(l.a), alphaFor(l.b));
      ctx.strokeStyle = lit ? skillGroups[focus!.group].color : `rgba(255,255,255,${(l.cross ? 0.07 : 0.13) * a})`;
      ctx.lineWidth = lit ? 1.6 : 1;
      ctx.globalAlpha = lit ? 0.9 : 1;
      ctx.beginPath();
      ctx.moveTo(l.a.x, l.a.y);
      ctx.lineTo(l.b.x, l.b.y);
      ctx.stroke();
    });
    ctx.globalAlpha = 1;

    if (!reduced) {
      signals.forEach((s) => {
        s.t += s.speed * dt;
        if (s.t > 1) {
          s.t = 0;
          s.link = links[Math.floor(Math.random() * links.length)];
        }
        const a = Math.min(alphaFor(s.link.a), alphaFor(s.link.b));
        const x = s.link.a.x + (s.link.b.x - s.link.a.x) * s.t;
        const y = s.link.a.y + (s.link.b.y - s.link.a.y) * s.t;
        ctx.fillStyle = `rgba(200,255,61,${0.85 * a})`;
        ctx.beginPath();
        ctx.arc(x, y, 1.8, 0, Math.PI * 2);
        ctx.fill();
      });
    }

    nodes.forEach((n) => {
      const color = skillGroups[n.group].color;
      const a = alphaFor(n);
      const isFocus = n === focus;
      ctx.globalAlpha = a;
      ctx.shadowColor = color;
      ctx.shadowBlur = isFocus ? 26 : n.hub ? 18 : 8;
      ctx.fillStyle = n.hub ? "#07060c" : color;
      ctx.strokeStyle = color;
      ctx.lineWidth = n.hub ? 2.5 : 0;
      ctx.beginPath();
      ctx.arc(n.x, n.y, n.r * (isFocus ? 1.35 : 1), 0, Math.PI * 2);
      ctx.fill();
      if (n.hub) ctx.stroke();
      ctx.shadowBlur = 0;

      ctx.font = n.hub ? "600 12px 'JetBrains Mono', monospace" : "500 12.5px 'Space Grotesk', sans-serif";
      ctx.fillStyle = n.hub ? color : "#f4f1ff";
      ctx.textAlign = "left";
      ctx.textBaseline = "middle";
      const label = n.hub ? n.label.toUpperCase() : n.label;
      ctx.fillText(label, n.x + n.r + 7, n.y);
    });
    ctx.globalAlpha = 1;
  };

  // ── interaction ──
  const local = (e: PointerEvent) => {
    const r = canvas.getBoundingClientRect();
    return { x: e.clientX - r.left, y: e.clientY - r.top };
  };
  const pick = (x: number, y: number) => {
    let best: Node | null = null;
    let bd = 26 * 26;
    nodes.forEach((n) => {
      const d = (n.x - x) ** 2 + (n.y - y) ** 2;
      if (d < bd) {
        bd = d;
        best = n;
      }
    });
    return best as Node | null;
  };
  const onDown = (e: PointerEvent) => {
    const p = local(e);
    const n = pick(p.x, p.y);
    if (!n) return;
    drag = n;
    n.pinned = true;
    canvas.setPointerCapture(e.pointerId);
    canvas.style.cursor = "grabbing";
    e.preventDefault();
  };
  const onMove = (e: PointerEvent) => {
    const p = local(e);
    mouse.x = p.x;
    mouse.y = p.y;
    if (drag) {
      drag.x = p.x;
      drag.y = p.y;
    } else {
      hover = pick(p.x, p.y);
    }
  };
  const onUp = () => {
    if (drag) drag.pinned = false;
    drag = null;
    canvas.style.cursor = "";
  };
  const onLeave = () => {
    hover = null;
    mouse.x = mouse.y = -9999;
  };
  canvas.addEventListener("pointerdown", onDown);
  canvas.addEventListener("pointermove", onMove);
  canvas.addEventListener("pointerup", onUp);
  canvas.addEventListener("pointercancel", onUp);
  canvas.addEventListener("pointerleave", onLeave);

  const buttons = Array.from(legend.querySelectorAll<HTMLButtonElement>("[data-filter]"));
  buttons.forEach((b) =>
    b.addEventListener("click", () => {
      filter = (b.dataset.filter as SkillGroup | "all") ?? "all";
      buttons.forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
      // Nudge the graph so the change feels alive.
      nodes.forEach((n) => {
        if (active(n)) {
          n.vx += (Math.random() - 0.5) * 40;
          n.vy += (Math.random() - 0.5) * 40;
        }
      });
    }),
  );

  // Seed positions once the size is known: spread hubs on an ellipse that fills the canvas,
  // and start each skill near its own hub so clusters don't tangle.
  const rx = Math.max(60, W * 0.3);
  const ry = Math.max(60, (H - topPad) * 0.3);
  const cy0 = (H + topPad) / 2;
  groups.forEach((g, i) => {
    const hub = byId.get(`hub:${g}`)!;
    const a = (i / groups.length) * Math.PI * 2 - Math.PI / 2;
    hub.x = W / 2 + Math.cos(a) * rx;
    hub.y = cy0 + Math.sin(a) * ry;
  });
  nodes.forEach((n) => {
    if (n.hub) return;
    const hub = byId.get(`hub:${n.group}`)!;
    n.x = hub.x + (Math.random() - 0.5) * 90;
    n.y = hub.y + (Math.random() - 0.5) * 90;
  });
  for (let i = 0; i < 240; i++) step(0.016);

  let raf = 0;
  let visible = false;
  let last = performance.now();
  const loop = (now: number) => {
    const dt = Math.min((now - last) / 1000, 0.05);
    last = now;
    step(dt);
    draw(dt);
    if (visible) raf = requestAnimationFrame(loop);
  };
  const io = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (visible) {
      last = performance.now();
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(loop);
    }
  });
  io.observe(canvas);

  return () => {
    visible = false;
    cancelAnimationFrame(raf);
    io.disconnect();
    ro.disconnect();
  };
}
