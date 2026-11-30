import * as THREE from "three";

export const SHAPES = ["sphere", "network", "helix", "galaxy", "torus"] as const;

export interface NeuralField {
  setProgress(p: number): void;
  setDim(d: number): void;
  pulse(): void;
  count: number;
  destroy(): void;
}

const vertex = /* glsl */ `
  uniform float uTime;
  uniform float uMorph;
  uniform float uSize;
  uniform float uPulse;
  uniform vec3 uMouse;
  attribute vec3 aP0;
  attribute vec3 aP1;
  attribute vec3 aP2;
  attribute vec3 aP3;
  attribute vec3 aP4;
  attribute float aRnd;
  varying float vRnd;
  varying float vGlow;

  float w(float m, float i) { return clamp(1.0 - abs(m - i), 0.0, 1.0); }

  void main() {
    // Staggered morph: each particle travels slightly ahead / behind the group.
    float m = clamp(uMorph + (aRnd - 0.5) * 0.35, 0.0, 4.0);
    float e = m - floor(m);
    e = e * e * (3.0 - 2.0 * e);
    m = floor(m) + e;
    vec3 p = aP0 * w(m, 0.0) + aP1 * w(m, 1.0) + aP2 * w(m, 2.0) + aP3 * w(m, 3.0) + aP4 * w(m, 4.0);

    // Organic drift.
    float t = uTime * 0.35;
    p += 0.06 * vec3(
      sin(t + p.y * 2.1 + aRnd * 6.28),
      cos(t * 1.3 + p.z * 1.7 + aRnd * 3.1),
      sin(t * 0.9 + p.x * 1.9)
    );

    // Signal pulse radiating from the centre.
    float r = length(p);
    float wave = smoothstep(0.35, 0.0, abs(r - uPulse * 4.0)) * (1.0 - uPulse);
    p += normalize(p + 0.0001) * wave * 0.35;

    vec4 world = modelMatrix * vec4(p, 1.0);

    // Mouse repulsion in world space.
    vec3 d = world.xyz - uMouse;
    float dist = length(d.xy);
    float force = smoothstep(1.1, 0.0, dist);
    world.xy += normalize(d.xy + 0.0001) * force * 0.45;

    vec4 mv = viewMatrix * world;
    gl_Position = projectionMatrix * mv;
    float twinkle = 0.75 + 0.25 * sin(uTime * 2.0 + aRnd * 40.0);
    gl_PointSize = uSize * (0.6 + aRnd * 0.9) * twinkle * (1.0 + force * 1.4 + wave * 2.0) / -mv.z;
    vRnd = aRnd;
    vGlow = force + wave;
  }
`;

const fragment = /* glsl */ `
  uniform float uDim;
  varying float vRnd;
  varying float vGlow;
  void main() {
    vec2 c = gl_PointCoord - 0.5;
    float d = length(c);
    if (d > 0.5) discard;
    float a = smoothstep(0.5, 0.0, d);
    a = pow(a, 1.6);
    vec3 lime = vec3(0.784, 1.0, 0.24);
    vec3 violet = vec3(0.655, 0.545, 0.98);
    vec3 sky = vec3(0.22, 0.74, 0.97);
    vec3 col = mix(violet, lime, smoothstep(0.35, 0.95, vRnd));
    col = mix(col, sky, step(0.93, vRnd) * 0.8);
    col = mix(col, vec3(1.0), clamp(vGlow, 0.0, 1.0) * 0.6);
    gl_FragColor = vec4(col, a * uDim * (0.55 + vGlow * 0.6));
  }
`;

/* ───────── shape generators (unit-ish radius ≈ 2.2) ───────── */
function sphere(i: number, n: number, out: Float32Array) {
  const phi = Math.acos(1 - (2 * (i + 0.5)) / n);
  const th = Math.PI * (1 + Math.sqrt(5)) * i;
  const r = 2.1 + (Math.random() - 0.5) * 0.18;
  out[i * 3] = r * Math.cos(th) * Math.sin(phi);
  out[i * 3 + 1] = r * Math.sin(th) * Math.sin(phi);
  out[i * 3 + 2] = r * Math.cos(phi);
}

function network(i: number, n: number, out: Float32Array) {
  // 5 fully connected layers of square node grids; ~35% of particles sit on edges.
  const layerSizes = [4, 9, 16, 9, 4];
  const layerX = [-3.2, -1.6, 0, 1.6, 3.2];
  const nodeOf = (l: number, k: number) => {
    const side = Math.sqrt(layerSizes[l]);
    const row = Math.floor(k / side);
    const col = k % side;
    return { x: layerX[l], y: (row - (side - 1) / 2) * 0.62, z: (col - (side - 1) / 2) * 0.62 };
  };
  const rnd = Math.random();
  if (rnd < 0.65) {
    const l = Math.floor(Math.random() * layerSizes.length);
    const k = Math.floor(Math.random() * layerSizes[l]);
    const p = nodeOf(l, k);
    const u = Math.random() * Math.PI * 2;
    const v = Math.acos(2 * Math.random() - 1);
    const r = 0.11 * Math.cbrt(Math.random());
    out[i * 3] = p.x + r * Math.sin(v) * Math.cos(u);
    out[i * 3 + 1] = p.y + r * Math.sin(v) * Math.sin(u);
    out[i * 3 + 2] = p.z + r * Math.cos(v);
  } else {
    const l = Math.floor(Math.random() * (layerSizes.length - 1));
    const a = nodeOf(l, Math.floor(Math.random() * layerSizes[l]));
    const b = nodeOf(l + 1, Math.floor(Math.random() * layerSizes[l + 1]));
    const t = Math.random();
    out[i * 3] = a.x + (b.x - a.x) * t;
    out[i * 3 + 1] = a.y + (b.y - a.y) * t;
    out[i * 3 + 2] = a.z + (b.z - a.z) * t;
  }
  void n;
}

function helix(i: number, n: number, out: Float32Array) {
  const t = (i / n) * Math.PI * 7;
  const strand = i % 3;
  const y = (i / n) * 6 - 3;
  if (strand === 2) {
    // rungs
    const s = Math.random() * 2 - 1;
    const tt = Math.round(t * 2) / 2;
    out[i * 3] = Math.cos(tt) * 1.1 * s;
    out[i * 3 + 1] = (tt / (Math.PI * 7)) * 6 - 3;
    out[i * 3 + 2] = Math.sin(tt) * 1.1 * s;
  } else {
    const off = strand * Math.PI;
    out[i * 3] = Math.cos(t + off) * 1.1 + (Math.random() - 0.5) * 0.12;
    out[i * 3 + 1] = y;
    out[i * 3 + 2] = Math.sin(t + off) * 1.1 + (Math.random() - 0.5) * 0.12;
  }
}

function galaxy(i: number, _n: number, out: Float32Array) {
  const arms = 4;
  const r = Math.pow(Math.random(), 1.4) * 3.6;
  const arm = ((i % arms) / arms) * Math.PI * 2;
  const spin = r * 1.25;
  const sc = 0.32 * (1.1 - r / 4);
  out[i * 3] = Math.cos(arm + spin) * r + (Math.random() - 0.5) * sc * 2;
  out[i * 3 + 1] = (Math.random() - 0.5) * sc;
  out[i * 3 + 2] = Math.sin(arm + spin) * r + (Math.random() - 0.5) * sc * 2;
}

function torus(i: number, _n: number, out: Float32Array) {
  const u = Math.random() * Math.PI * 2;
  const v = Math.random() * Math.PI * 2;
  const R = 2.0;
  const r = 0.55 + (Math.random() - 0.5) * 0.08;
  out[i * 3] = (R + r * Math.cos(v)) * Math.cos(u);
  out[i * 3 + 1] = (R + r * Math.cos(v)) * Math.sin(u);
  out[i * 3 + 2] = r * Math.sin(v);
}

export function webglAvailable(): boolean {
  try {
    const c = document.createElement("canvas");
    return !!(window.WebGLRenderingContext && (c.getContext("webgl2") || c.getContext("webgl")));
  } catch {
    return false;
  }
}

export function createNeuralField(
  canvas: HTMLCanvasElement,
  opts: { reduced: boolean; onFrame?: (fps: number) => void },
): NeuralField {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, alpha: true, powerPreference: "high-performance" });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
  renderer.setClearColor(0x000000, 0);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
  camera.position.set(0, 0, 9);

  const isSmall = window.innerWidth < 760;
  const count = isSmall ? 3800 : 7200;

  const geo = new THREE.BufferGeometry();
  const gens = [sphere, network, helix, galaxy, torus];
  gens.forEach((g, k) => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) g(i, count, arr);
    geo.setAttribute(`aP${k}`, new THREE.BufferAttribute(arr, 3));
  });
  // `position` is required by three for bounding-sphere maths; mirror shape 0.
  geo.setAttribute("position", geo.getAttribute("aP0"));
  const rnd = new Float32Array(count);
  for (let i = 0; i < count; i++) rnd[i] = Math.random();
  geo.setAttribute("aRnd", new THREE.BufferAttribute(rnd, 1));
  geo.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 10);

  const uniforms = {
    uTime: { value: 0 },
    uMorph: { value: 0 },
    uSize: { value: 70 * renderer.getPixelRatio() },
    uDim: { value: 1 },
    uPulse: { value: 1 },
    uMouse: { value: new THREE.Vector3(99, 99, 0) },
  };

  const mat = new THREE.ShaderMaterial({
    vertexShader: vertex,
    fragmentShader: fragment,
    uniforms,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });

  const points = new THREE.Points(geo, mat);
  const group = new THREE.Group();
  group.add(points);
  scene.add(group);

  // State
  let targetMorph = 0;
  let targetDim = 1;
  const pointer = new THREE.Vector2(0, 0);
  const pointerSmooth = new THREE.Vector2(0, 0);
  const mouseWorld = new THREE.Vector3(99, 99, 0);
  const ray = new THREE.Raycaster();
  const plane = new THREE.Plane(new THREE.Vector3(0, 0, 1), 0);

  const resize = () => {
    const w = window.innerWidth;
    const h = window.innerHeight;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    // Pull back on portrait screens so shapes still fit.
    camera.position.z = camera.aspect < 1 ? 9 / Math.max(camera.aspect, 0.5) : 9;
    camera.updateProjectionMatrix();
  };
  resize();

  const onMove = (e: PointerEvent) => {
    pointer.set((e.clientX / window.innerWidth) * 2 - 1, -(e.clientY / window.innerHeight) * 2 + 1);
    ray.setFromCamera(pointer, camera);
    ray.ray.intersectPlane(plane, mouseWorld);
  };
  const onLeave = () => mouseWorld.set(99, 99, 0);

  window.addEventListener("resize", resize);
  window.addEventListener("pointermove", onMove, { passive: true });
  document.addEventListener("pointerleave", onLeave);

  let lastT = performance.now();
  let raf = 0;
  let running = true;
  let frames = 0;
  let fpsT = 0;

  const tick = () => {
    if (!running) return;
    raf = requestAnimationFrame(tick);
    const nowT = performance.now();
    const dt = Math.min((nowT - lastT) / 1000, 0.05);
    lastT = nowT;
    const speed = opts.reduced ? 0.15 : 1;
    uniforms.uTime.value += dt * speed;
    uniforms.uMorph.value += (targetMorph - uniforms.uMorph.value) * Math.min(1, dt * 3.2);
    uniforms.uDim.value += (targetDim - uniforms.uDim.value) * Math.min(1, dt * 2.5);
    if (uniforms.uPulse.value < 1) uniforms.uPulse.value = Math.min(1, uniforms.uPulse.value + dt * 0.8);
    uniforms.uMouse.value.lerp(mouseWorld, Math.min(1, dt * 8));

    pointerSmooth.lerp(pointer, Math.min(1, dt * 2.5));
    group.rotation.y += dt * 0.08 * speed;
    group.rotation.x = pointerSmooth.y * 0.25 + Math.sin(uniforms.uTime.value * 0.2) * 0.08;
    group.rotation.z = -pointerSmooth.x * 0.12;

    renderer.render(scene, camera);

    frames++;
    fpsT += dt;
    if (fpsT >= 0.5) {
      opts.onFrame?.(Math.round(frames / fpsT));
      frames = 0;
      fpsT = 0;
    }
  };

  const onVis = () => {
    if (document.hidden) {
      running = false;
      cancelAnimationFrame(raf);
    } else if (!running) {
      running = true;
      lastT = performance.now();
      tick();
    }
  };
  document.addEventListener("visibilitychange", onVis);

  canvas.addEventListener("webglcontextlost", (e) => {
    e.preventDefault();
    running = false;
    cancelAnimationFrame(raf);
    canvas.style.display = "none";
  });

  tick();

  return {
    count,
    setProgress(p: number) {
      targetMorph = Math.max(0, Math.min(1, p)) * (SHAPES.length - 1);
    },
    setDim(d: number) {
      targetDim = d;
    },
    pulse() {
      uniforms.uPulse.value = 0;
    },
    destroy() {
      running = false;
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
      document.removeEventListener("visibilitychange", onVis);
      geo.dispose();
      mat.dispose();
      renderer.dispose();
    },
  };
}
