import * as s from "../styles/ui.css";
import { profile, experience, projects, skills, skillGroups, education, aiTools } from "../data";
import { copyText, toast } from "./interactions";

type Out = string | string[];
interface Cmd {
  desc: string;
  run: (args: string[]) => Out | void;
}

export interface TerminalApi {
  open(): void;
  close(): void;
}

export function initTerminal(hooks: { scrollTo: (id: string) => void; pulse: () => void }): TerminalApi {
  const overlay = document.getElementById("term-overlay")!;
  const out = document.getElementById("term-out")!;
  const input = document.getElementById("term-input") as HTMLInputElement;
  const hints = document.getElementById("term-hints")!;
  const history: string[] = [];
  let hIdx = -1;
  let lastFocus: HTMLElement | null = null;

  const print = (html: string, cls = "out") => {
    const div = document.createElement("div");
    div.className = cls;
    div.innerHTML = html;
    out.appendChild(div);
    out.scrollTop = out.scrollHeight;
  };
  const link = (href: string, text: string) => `<a href="${href}" target="_blank" rel="noopener noreferrer">${text}</a>`;
  const go = (id: string, msg: string): Out => {
    setTimeout(() => {
      close();
      hooks.scrollTo(id);
    }, 350);
    return `<span class="hl">→</span> ${msg}`;
  };

  const cmds: Record<string, Cmd> = {
    help: {
      desc: "list commands",
      run: () =>
        Object.entries(cmds)
          .filter(([k]) => !k.startsWith("_"))
          .map(([k, c]) => `<span class="hl">${k.padEnd(11)}</span>${c.desc}`),
    },
    whoami: {
      desc: "who is Charitha?",
      run: () => [
        `<span class="hl">${profile.name}</span>`,
        `${profile.title} · ${profile.location}`,
        profile.pitch,
      ],
    },
    about: { desc: "jump to the model card", run: () => go("about", "loading model card…") },
    experience: {
      desc: "list roles & jump there",
      run: () => {
        go("experience", "");
        return experience.map((x) => `<span class="vi">${x.period.padEnd(18)}</span>${x.role} @ ${x.org}`);
      },
    },
    projects: {
      desc: "list projects & jump there",
      run: () => {
        go("projects", "");
        return projects.map((p) => `<span class="hl">${p.name.padEnd(20)}</span>${p.tagline}`);
      },
    },
    skills: {
      desc: "print the skill embeddings",
      run: () => {
        const by = new Map<string, string[]>();
        skills.forEach((k) => by.set(skillGroups[k.group].label, [...(by.get(skillGroups[k.group].label) ?? []), k.name]));
        return [...by].map(([g, list]) => `<span class="vi">${g}:</span> ${list.join(", ")}`);
      },
    },
    aitools: {
      desc: "AI tools I build with",
      run: () => aiTools.map((t) => `<span class="hl">${t.name.padEnd(16)}</span>${t.use}`),
    },
    education: { desc: "academic record", run: () => education.map((e) => `<span class="hl">${e.score.padEnd(6)}</span>${e.degree}, ${e.school} (${e.period})`) },
    linkedin: {
      desc: "open LinkedIn",
      run: () => {
        window.open(profile.linkedin, "_blank", "noopener");
        return `opening ${link(profile.linkedin, "LinkedIn")}…`;
      },
    },
    github: {
      desc: "open GitHub",
      run: () => {
        window.open(profile.github, "_blank", "noopener");
        return `opening ${link(profile.github, "github.com/" + profile.githubUser)}…`;
      },
    },
    resume: {
      desc: "download resume (PDF)",
      run: () => {
        const a = document.createElement("a");
        a.href = profile.resume;
        a.download = profile.resume;
        a.click();
        return "downloading Charitha_Reddy_Resume.pdf…";
      },
    },
    email: {
      desc: "copy email address",
      run: () => {
        void copyText(profile.email).then((ok) => ok && toast("Email copied ✓"));
        return `<span class="hl">${profile.email}</span> (copied)`;
      },
    },
    contact: { desc: "jump to contact", run: () => go("contact", "opening output layer…") },
    pulse: {
      desc: "fire a signal through the network",
      run: () => {
        hooks.pulse();
        return "⚡ signal propagated through 7 layers";
      },
    },
    sudo: {
      desc: "try it",
      run: (a) =>
        a.join(" ") === "hire charitha"
          ? (hooks.pulse(), ["<span class=\"hl\">access granted ✓</span>", `great choice. → ${link(profile.linkedin, "say hi on LinkedIn")}`])
          : `<span class="err">permission denied:</span> try <span class="hl">sudo hire charitha</span>`,
    },
    clear: { desc: "clear the screen", run: () => void (out.innerHTML = "") },
    exit: { desc: "close terminal", run: () => void close() },
  };

  const exec = (raw: string) => {
    const line = raw.trim();
    if (!line) return;
    history.unshift(line);
    hIdx = -1;
    print(line.replace(/</g, "&lt;"), "cmd");
    const [name, ...args] = line.split(/\s+/);
    const cmd = cmds[name.toLowerCase()];
    if (!cmd) {
      print(`<span class="err">command not found:</span> ${name.replace(/</g, "&lt;")}. Type <span class="hl">help</span>.`);
      return;
    }
    const res = cmd.run(args);
    if (res) (Array.isArray(res) ? res : [res]).forEach((l) => l && print(l));
  };

  ["help", "whoami", "aitools", "projects", "skills", "linkedin", "github", "resume", "sudo hire charitha"].forEach((h) => {
    const b = document.createElement("button");
    b.className = s.termHint;
    b.textContent = h;
    b.addEventListener("click", () => {
      exec(h);
      input.focus();
    });
    hints.appendChild(b);
  });

  print(`<span class="hl">charitha-os v2026.11</span>: neural portfolio shell`);
  print(`type <span class="hl">help</span> to see what I can do. Tab autocompletes.`);

  input.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      exec(input.value);
      input.value = "";
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      hIdx = Math.min(history.length - 1, hIdx + 1);
      if (history[hIdx]) input.value = history[hIdx];
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      hIdx = Math.max(-1, hIdx - 1);
      input.value = hIdx >= 0 ? history[hIdx] : "";
    } else if (e.key === "Tab") {
      e.preventDefault();
      const m = Object.keys(cmds).filter((k) => k.startsWith(input.value.toLowerCase()));
      if (m.length === 1) input.value = m[0] + " ";
      else if (m.length > 1) print(m.join("  "));
    }
  });

  function open() {
    lastFocus = document.activeElement as HTMLElement | null;
    overlay.classList.add(s.overlayOpen);
    overlay.setAttribute("aria-hidden", "false");
    input.focus({ preventScroll: true });
    requestAnimationFrame(() => input.focus({ preventScroll: true }));
  }
  function close() {
    overlay.classList.remove(s.overlayOpen);
    overlay.setAttribute("aria-hidden", "true");
    lastFocus?.focus?.();
  }
  const isOpen = () => overlay.classList.contains(s.overlayOpen);

  overlay.addEventListener("click", (e) => e.target === overlay && close());
  window.addEventListener("keydown", (e) => {
    const typing = /^(INPUT|TEXTAREA)$/.test((e.target as HTMLElement).tagName);
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      isOpen() ? close() : open();
    } else if (e.key === "/" && !typing && !isOpen()) {
      e.preventDefault();
      open();
    } else if (e.key === "Escape" && isOpen()) {
      close();
    } else if (e.key === "Tab" && isOpen() && e.target !== input) {
      // keep focus inside the dialog
      const f = overlay.querySelectorAll<HTMLElement>("button, input, a");
      if (!overlay.contains(document.activeElement)) {
        e.preventDefault();
        f[0]?.focus();
      }
    }
  });

  return { open, close };
}
