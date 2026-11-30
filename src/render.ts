import * as s from "./styles/ui.css";
import { icons } from "./icons";
import {
  profile,
  stats,
  education,
  experience,
  projects,
  skillGroups,
  skills,
  leadership,
  certifications,
  aiTools,
  type Project,
  type SkillGroup,
} from "./data";

export interface Layer {
  id: string;
  code: string;
  label: string;
}

export const layers: Layer[] = [
  { id: "top", code: "L0", label: "Input" },
  { id: "about", code: "L1", label: "Model Card" },
  { id: "experience", code: "L2", label: "Training" },
  { id: "projects", code: "L3", label: "Deployed" },
  { id: "skills", code: "L4", label: "Embeddings" },
  { id: "leadership", code: "L5", label: "Attention" },
  { id: "contact", code: "L6", label: "Output" },
];

const esc = (v: string) =>
  v.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

const ext = `target="_blank" rel="noopener noreferrer"`;

const head = (layer: Layer, title: string, accent: string, lede?: string, aside = "") => `
  <div class="${s.sectionHead}">
    <div>
      <p class="${s.eyebrow}" data-reveal>${layer.code} / ${layer.label}</p>
      <h2 class="${s.h2}" data-split>${title} <span class="${s.h2Accent}">${accent}</span></h2>
      ${lede ? `<p class="${s.lede}" data-reveal>${lede}</p>` : ""}
    </div>
    ${aside}
  </div>`;

/* ───────── chrome: loader, cursor, nav, rail ───────── */
const chrome = () => `
  <div class="${s.loader}" id="loader" role="status" aria-live="polite">
    <div class="${s.loaderInner}">
      <div class="${s.loaderLog}" id="loader-log"></div>
      <div class="${s.loaderPct}"><span id="loader-pct">0</span>%</div>
      <div class="${s.loaderBar}"><div class="${s.loaderFill}" id="loader-fill"></div></div>
    </div>
  </div>
  <canvas class="${s.webgl}" id="webgl" aria-hidden="true"></canvas>
  <div class="${s.progressBar}" id="progress"></div>
  <div class="${s.cursorDot}" id="cursor-dot"></div>
  <div class="${s.cursorRing}" id="cursor-ring"><span id="cursor-text"></span></div>

  <header class="${s.nav}">
    <a href="#top" class="${s.brand}" data-cursor-hover aria-label="Back to top">
      <span class="${s.liveDot}"></span>charitha<span style="opacity:.45">.ai</span>
    </a>
    <nav aria-label="Sections">
      <ul class="${s.navLinks}">
        ${layers
          .slice(1)
          .map((l) => `<li><a class="${s.navLink}" href="#${l.id}" data-nav="${l.id}"><small>${l.code}</small>${l.label}</a></li>`)
          .join("")}
      </ul>
    </nav>
    <div class="${s.navActions}">
      <button class="${s.kbdBtn}" id="open-term" data-cursor-hover aria-label="Open command terminal">${icons.terminal()}<span>⌘K</span></button>
      <a class="${s.iconBtn}" href="${profile.github}" ${ext} aria-label="GitHub" data-cursor-hover>${icons.github(17)}</a>
      <a class="${s.iconBtn}" href="${profile.linkedin}" ${ext} aria-label="LinkedIn" data-cursor-hover>${icons.linkedin(16)}</a>
    </div>
  </header>

  <nav class="${s.rail}" aria-label="Layer progress">
    ${layers
      .map(
        (l) =>
          `<a href="#${l.id}" class="${s.railDot}" data-rail="${l.id}" aria-label="${l.code} ${l.label}"><span class="${s.railLabel}">${l.code} · ${l.label}</span></a>`,
      )
      .join("")}
  </nav>`;

/* ───────── hero ───────── */
const hero = () => {
  const [first, ...rest] = profile.name.split(" ");
  const tail = rest.join(" ");
  return `
  <section id="top" class="${s.hero}" data-section>
    <div class="${s.container}">
      <div class="${s.heroKicker}" data-hero-fade><span class="${s.liveDot}"></span>Freelance AI Solutions Engineer · open to roles</div>
      <h1 class="${s.heroName}" aria-label="${esc(profile.name)}">
        <span class="${s.heroLine}" data-hero-line>${esc(first)}</span>
        <span class="${s.heroLine} ${s.heroLineOutline}" data-hero-line>${esc(tail.split(" ").slice(0, 2).join(" "))}</span>
        <span class="${s.heroLine}" data-hero-line>${esc(tail.split(" ").slice(2).join(" "))}<span style="color:var(--signal, #c8ff3d)">.</span></span>
      </h1>
      <div class="${s.heroSub}">
        <div data-hero-fade>
          <p class="${s.heroRole}"><span class="accent">&gt;</span> <span id="role-text"></span><span class="${s.caret}"></span></p>
          <p class="${s.heroPitch}">${esc(profile.pitch)}</p>
        </div>
        <div class="${s.ctaRow}" data-hero-fade>
          <a href="#projects" class="${s.btn.primary}" data-magnetic data-cursor-hover>See my work ${icons.down()}</a>
          <a href="${profile.resume}" class="${s.btn.ghost}" data-magnetic data-cursor-hover download>Resume ${icons.file()}</a>
        </div>
      </div>
    </div>
    <div class="${s.hud}" style="left:max(16px, calc((100vw - 1240px)/2)); bottom:30px" data-hero-fade>
      <div>LAT <b>17.6868° N</b> · LON <b>83.2185° E</b></div>
      <div>NEURONS <b id="hud-neurons">0</b> · FPS <b id="hud-fps">--</b></div>
    </div>
    <div class="${s.hud}" style="right:max(16px, calc((100vw - 1240px)/2)); bottom:30px; text-align:right" data-hero-fade>
      <div>MODEL <b>charitha-v2026</b></div>
      <div>MORPH <b id="hud-morph">sphere</b></div>
    </div>
    <a href="#about" class="${s.scrollHint}" aria-label="Scroll to about">SCROLL ${icons.down(14)}</a>
  </section>`;
};

/* ───────── about / model card ───────── */
const about = () => {
  const L = layers[1];
  const lines: string[] = [
    `<span class="c">// model_card.ts: a quick overview</span>`,
    `<span class="k">const</span> charitha = {`,
    `&nbsp;&nbsp;name: <span class="s">"${esc(profile.name)}"</span>,`,
    `&nbsp;&nbsp;arch: <span class="s">"B.Tech CSE · AI &amp; ML"</span>,`,
    `&nbsp;&nbsp;base: <span class="s">"Visakhapatnam, IN"</span>,`,
    `&nbsp;&nbsp;cgpa: <span class="n">9.13</span>,`,
    `&nbsp;&nbsp;focus: [<span class="s">"RAG"</span>, <span class="s">"NLP"</span>, <span class="s">"ML"</span>, <span class="s">"Automation"</span>],`,
    `&nbsp;&nbsp;aiTools: [<span class="s">"Claude"</span>, <span class="s">"GPT"</span>, <span class="s">"Antigravity IDE"</span>],`,
    `&nbsp;&nbsp;status: <span class="s">"shipping AI @ Jayarama"</span>,`,
    `&nbsp;&nbsp;openTo: <span class="k">true</span>,`,
    `};`,
  ];
  const glows = ["#c8ff3d", "#a78bfa", "#38bdf8", "#fb7185"];
  return `
  <section id="about" class="${s.section}" data-section>
    <div class="${s.container}">
      ${head(L, "Trained on curiosity,", "tuned for impact.", "AI & ML undergraduate at GVPCEW. I take models from the notebook to production, automate workflows, and turn raw data into analysis and reports that save people real hours.")}
      <div class="${s.aboutGrid}">
        <div class="${s.panel} ${s.modelCard}" data-reveal data-tilt-soft>
          <div class="${s.modelHead}">
            <span class="${s.tl}" style="background:#fb7185"></span><span class="${s.tl}" style="background:#fbbf24"></span><span class="${s.tl}" style="background:#c8ff3d"></span>
            <span style="margin-left:8px">~/charitha/model_card.ts</span>
          </div>
          ${lines.map((l, i) => `<div class="${s.codeLine}" data-code-line><span class="${s.ln}">${i + 1}</span><span>${l}</span></div>`).join("")}
        </div>
        <div class="${s.statGrid}">
          ${stats
            .map(
              (st, i) => `
            <div class="${s.panel} ${s.stat}" data-reveal>
              <span class="${s.statGlow}" style="background:${glows[i % glows.length]}"></span>
              <span class="${s.statLabel}">${esc(st.label)}</span>
              <span class="${s.statValue}"><span data-counter="${st.value}" data-decimals="${st.decimals}">0</span>${st.suffix}</span>
            </div>`,
            )
            .join("")}
        </div>
        <div class="${s.panel} ${s.aiPanel}" data-reveal>
          <div>
            <span class="${s.statLabel}">AI-augmented builder</span>
            <h3 class="${s.aiTitle}">I build with <span style="color:#c8ff3d">AI tools</span></h3>
            <p class="${s.aiText}">I use AI tools to design, code, debug and ship applications quickly. My web apps, including PayWise and the dental aligner platform, were built with AI-assisted development.</p>
          </div>
          <div class="${s.aiTools}">
            ${aiTools
              .map(
                (t) => `
              <div class="${s.aiTool}">
                <strong>${esc(t.name)}</strong>
                <span>${esc(t.use)}</span>
              </div>`,
              )
              .join("")}
          </div>
        </div>
        <div class="${s.panel} ${s.eduList}" data-reveal>
          ${education
            .map(
              (e) => `
            <div class="${s.eduRow}">
              <div><h3>${esc(e.degree)}</h3><p>${esc(e.school)}</p></div>
              <span class="${s.eduPeriod}">${esc(e.period)}</span>
              <span class="${s.eduScore}">${esc(e.score)}</span>
            </div>`,
            )
            .join("")}
        </div>
      </div>
    </div>
  </section>`;
};

/* ───────── experience (horizontal training run) ───────── */
const experienceSection = () => {
  const L = layers[2];
  const n = experience.length;
  return `
  <section id="experience" class="${s.section}" data-section style="padding-bottom:0">
    <div class="${s.expPin}" id="exp-pin">
      <div class="${s.expTrack}" id="exp-track">
        <div class="${s.expIntro}">
          <p class="${s.eyebrow}" data-reveal>${L.code} / ${L.label}</p>
          <h2 class="${s.h2}" data-split>Every epoch, <span class="${s.h2Accent}">lower loss.</span></h2>
          <p class="${s.lede}" data-reveal>Three roles, each one a training run that made me sharper. Scroll to move through them.</p>
        </div>
        ${experience
          .map((x, i) => {
            const epoch = n - i;
            const loss = (0.42 / (n - i + 0.4)).toFixed(3);
            return `
          <article class="${s.panel} ${s.expCard}" data-exp-card>
            <div class="${s.epoch}">
              <span>EPOCH 0${epoch}/0${n}</span>
              ${x.current ? `<span class="${s.nowBadge}"><span class="${s.liveDot}"></span>LIVE</span>` : `<span>loss ${loss}</span>`}
            </div>
            <div class="${s.lossBar}"><div class="${s.lossFill}" data-loss style="transform:scaleX(${(epoch / n).toFixed(2)})"></div></div>
            <p class="${s.chip}" style="align-self:flex-start">${esc(x.period)}</p>
            <h3 class="${s.expRole}">${esc(x.role)}</h3>
            <p class="${s.expOrg}">${esc(x.org)}${x.orgNote ? ` <span>· ${esc(x.orgNote)}</span>` : ""}</p>
            <ul class="${s.expPoints}">${x.points.map((p) => `<li>${esc(p)}</li>`).join("")}</ul>
            <div class="${s.chips}" style="margin-top:auto">${x.tags.map((t) => `<span class="${s.chip}">${esc(t)}</span>`).join("")}</div>
            <span class="${s.bigIndex}">0${epoch}</span>
          </article>`;
          })
          .join("")}
      </div>
    </div>
  </section>`;
};

/* ───────── projects ───────── */
const visual = (p: Project) => {
  switch (p.visual) {
    case "ats":
      return `
      <div class="${s.atsWrap}" data-ats>
        <div class="${s.atsBar}" role="img" aria-label="Hybrid ATS scoring weights: SBERT 50%, TF-IDF 30%, rules 20%">
          <span class="${s.atsSeg}" style="width:50%;background:#c8ff3d">SBERT 50%</span>
          <span class="${s.atsSeg}" style="width:30%;background:#a78bfa">TF-IDF 30%</span>
          <span class="${s.atsSeg}" style="width:20%;background:#38bdf8">RULES 20%</span>
        </div>
        <div class="${s.atsRings}">
          ${[
            { v: 92.41, l: "SHORTLIST", c: "#c8ff3d" },
            { v: 89.57, l: "RECOMMEND", c: "#a78bfa" },
          ]
            .map(
              (r) => `
            <div class="${s.ring}">
              <svg viewBox="0 0 100 100" width="92" height="92" style="transform:rotate(-90deg)">
                <circle cx="50" cy="50" r="40" fill="none" stroke="rgba(255,255,255,.08)" stroke-width="7"/>
                <circle class="${s.ringArc}" data-ring="${r.v}" cx="50" cy="50" r="40" fill="none" stroke="${r.c}" stroke-width="7" stroke-linecap="round"/>
              </svg>
              <span class="${s.ringLabel}"><span>${r.v}%<small>${r.l}</small></span></span>
            </div>`,
            )
            .join("")}
        </div>
      </div>`;
    case "payments":
      return `
      <div class="${s.payWrap}" data-pay>
        <svg class="${s.spark}" viewBox="0 0 300 70" preserveAspectRatio="none" aria-hidden="true">
          <defs><linearGradient id="pg" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#c8ff3d" stop-opacity=".35"/><stop offset="1" stop-color="#c8ff3d" stop-opacity="0"/></linearGradient></defs>
          <path d="M0 55 L30 48 L60 52 L90 34 L120 40 L150 22 L180 30 L210 14 L240 24 L270 8 L300 12 L300 70 L0 70Z" fill="url(#pg)"/>
          <path class="${s.sparkPath}" d="M0 55 L30 48 L60 52 L90 34 L120 40 L150 22 L180 30 L210 14 L240 24 L270 8 L300 12" fill="none" stroke="#c8ff3d" stroke-width="2.5"/>
        </svg>
        <div class="${s.payRow}"><span>↗ UPI · groceries</span><span style="color:#fb7185">−₹<span data-ticker="1240">1240</span></span></div>
        <div class="${s.payRow}"><span>↙ phone · salary</span><span style="color:#c8ff3d">+₹<span data-ticker="42000">42000</span></span></div>
      </div>`;
    case "classifier":
      return `<canvas class="${s.vizCanvas}" data-viz="classifier" aria-label="Animated classifier decision boundary" role="img"></canvas>`;
    case "exam":
      return `<canvas class="${s.vizCanvas}" data-viz="exam" aria-label="Animated MCQ answer sheet" role="img"></canvas>`;
    case "orbit":
      return `
        <div class="${s.orbit}" style="width:180px;height:180px"><span class="${s.orbitBody}" style="background:#c8ff3d;box-shadow:0 0 18px #c8ff3d"></span></div>
        <div class="${s.orbit}" style="width:120px;height:120px;animation-duration:8s;animation-direction:reverse"><span class="${s.orbitBody}" style="background:#a78bfa;box-shadow:0 0 18px #a78bfa"></span></div>
        <div style="font-size:44px;filter:drop-shadow(0 0 20px rgba(200,255,61,.4))" aria-hidden="true">🦸</div>`;
  }
};

const projectCard = (p: Project, i: number) => {
  const span = p.featured ? s.projFeatured : i >= 3 ? s.projWide : "";
  return `
  <article class="${s.panel} ${s.projCard} ${span}" data-tilt data-reveal data-cursor="${p.live ? "LIVE" : "CODE"}">
    <span class="${s.glare}"></span>
    <div class="${s.projVisual}">${visual(p)}</div>
    <div class="${s.projBody}">
      <span class="${s.projKind}">${esc(p.kind)}</span>
      <h3 class="${s.projName}">${esc(p.name)}</h3>
      <p class="${s.projTag}">${esc(p.tagline)}</p>
      <p class="${s.projDesc}">${esc(p.description)}</p>
      <ul class="${s.projHi}">${p.highlights.map((h) => `<li>${esc(h)}</li>`).join("")}</ul>
      <div class="${s.chips}">${p.stack.map((t) => `<span class="${s.chip}">${esc(t)}</span>`).join("")}</div>
      <div class="${s.projLinks}">
        ${p.live ? `<a class="${s.projLink}" href="${p.live}" ${ext}>Live demo ${icons.arrow(14)}</a>` : ""}
        ${p.repo ? `<a class="${s.projLink}" href="${p.repo}" ${ext}>${icons.github(14)} ${p.repo === profile.github ? "GitHub" : "Source"}</a>` : ""}
      </div>
    </div>
  </article>`;
};

const projectsSection = () => {
  const L = layers[3];
  return `
  <section id="projects" class="${s.section}" data-section>
    <div class="${s.container}">
      ${head(L, "Models in", "production.", "Work that left the notebook. Tilt the cards, open the code, try the live demos.")}
      <div class="${s.projGrid}">${projects.map(projectCard).join("")}</div>
      <div class="${s.ghStrip}" data-reveal>
        <div class="${s.ghHead}">
          <p class="${s.ghTitle}"><span class="${s.liveDot}"></span>LIVE FROM GITHUB · latest public repos</p>
          <a class="${s.projLink}" href="${profile.github}" ${ext}>${icons.github(14)} All repositories ${icons.arrow(14)}</a>
        </div>
        <div class="${s.ghGrid}" id="gh-grid">
          ${Array.from({ length: 4 }, () => `<div class="${s.panel} ${s.ghRepo} ${s.skeleton}"></div>`).join("")}
        </div>
      </div>
    </div>
  </section>`;
};

/* ───────── skills ───────── */
const skillsSection = () => {
  const L = layers[4];
  const groups = Object.entries(skillGroups) as [SkillGroup, { label: string; color: string }][];
  return `
  <section id="skills" class="${s.section}" data-section>
    <div class="${s.container}">
      ${head(L, "My skill", "embedding space.", "Every skill is a node, and related skills cluster together. Drag nodes, hover to light up connections, or filter by group.")}
      <div class="${s.panel} ${s.skillsShell}" data-reveal data-cursor="DRAG">
        <div class="${s.skillsLegend}" role="group" aria-label="Filter skills">
          <button class="${s.legendBtn}" data-filter="all" aria-pressed="true">All</button>
          ${groups
            .map(
              ([k, g]) =>
                `<button class="${s.legendBtn}" data-filter="${k}" aria-pressed="false"><span class="${s.legendSwatch}" style="background:${g.color}"></span>${g.label}</button>`,
            )
            .join("")}
        </div>
        <canvas class="${s.skillsCanvas}" id="skills-canvas" aria-hidden="true"></canvas>
        <span class="${s.skillsHint}">drag · hover · filter</span>
        <ul class="sr-only">${skills.map((k) => `<li>${esc(k.name)} (${skillGroups[k.group].label})</li>`).join("")}</ul>
      </div>
    </div>
  </section>`;
};

/* ───────── leadership + certs ───────── */
const leadershipSection = () => {
  const L = layers[5];
  const items = [...certifications, ...certifications];
  return `
  <section id="leadership" class="${s.section}" data-section>
    <div class="${s.container}">
      ${head(L, "Where I put my", "attention.", "Leading people, running clubs and staying curious about maths.")}
      <div class="${s.leadGrid}">
        ${leadership
          .map(
            (l, i) => `
          <div class="${s.panel} ${s.leadCard}" data-reveal data-tilt-soft>
            <span class="${s.leadNum}">head_${i + 1} · ${esc(l.period)}</span>
            <h3>${esc(l.title)}</h3>
            <p>${esc(l.text)}</p>
          </div>`,
          )
          .join("")}
      </div>
    </div>
    <div class="${s.marqueeWrap}" aria-label="Certifications">
      <div class="${s.marqueeTrack}">
        ${items.map((c, i) => `<span class="${s.marqueeItem}" ${i >= certifications.length ? 'aria-hidden="true"' : ""}>${esc(c)}</span>`).join("")}
      </div>
    </div>
  </section>`;
};

/* ───────── contact ───────── */
const contactSection = () => {
  const L = layers[6];
  return `
  <section id="contact" class="${s.section} ${s.contact}" data-section>
    <div class="${s.container}">
      <p class="${s.eyebrow}" data-reveal>${L.code} / ${L.label} · softmax(you, me) → 1.0</p>
      <h2 class="${s.contactTitle}" data-split>Let's build something <span class="${s.h2Accent}">intelligent.</span></h2>
      <div class="${s.contactRow}" data-reveal>
        <a class="${s.btn.primary}" href="${profile.linkedin}" ${ext} data-magnetic data-cursor-hover>${icons.linkedin(16)} Connect on LinkedIn</a>
        <a class="${s.btn.ghost}" href="${profile.github}" ${ext} data-magnetic data-cursor-hover>${icons.github(16)} Follow on GitHub</a>
        <a class="${s.btn.ghost}" href="${profile.resume}" download data-magnetic data-cursor-hover>${icons.file()} Download resume</a>
      </div>
      <button class="${s.emailBtn}" id="copy-email" data-cursor-hover aria-label="Copy email address">${icons.mail()} ${profile.email} ${icons.copy(14)}</button>
    </div>
    <div class="${s.container}" style="margin-top:110px">
      <footer class="${s.footer}">
        <span>© ${new Date().getFullYear()} ${esc(profile.name)}</span>
        <span>Built with TypeScript · Three.js · GLSL · GSAP · vanilla-extract</span>
        <span>press <b style="color:#c8ff3d">⌘K</b> / <b style="color:#c8ff3d">/</b> for the terminal</span>
      </footer>
    </div>
  </section>`;
};

/* ───────── terminal + toast ───────── */
const terminal = () => `
  <div class="${s.overlay}" id="term-overlay" aria-hidden="true">
    <div class="${s.term}" role="dialog" aria-modal="true" aria-label="Command terminal">
      <div class="${s.termBar}">
        <span class="${s.tl}" style="background:#fb7185"></span><span class="${s.tl}" style="background:#fbbf24"></span><span class="${s.tl}" style="background:#c8ff3d"></span>
        <span style="margin-left:8px">charitha@neural-net: ~</span><span style="margin-left:auto">esc to close</span>
      </div>
      <div class="${s.termOut}" id="term-out"></div>
      <div class="${s.termIn}">
        <span class="${s.termPrompt}">❯</span>
        <input class="${s.termInput}" id="term-input" autocomplete="off" spellcheck="false" aria-label="Terminal command" placeholder="type 'help'…" />
      </div>
      <div class="${s.termHints}" id="term-hints"></div>
    </div>
  </div>
  <div class="${s.toast}" id="toast" role="status" aria-live="polite"></div>`;

export function renderApp(root: HTMLElement): void {
  root.innerHTML = `
    ${chrome()}
    <main class="${s.main}" id="main">
      ${hero()}
      ${about()}
      ${experienceSection()}
      ${projectsSection()}
      ${skillsSection()}
      ${leadershipSection()}
      ${contactSection()}
    </main>
    ${terminal()}`;
}
