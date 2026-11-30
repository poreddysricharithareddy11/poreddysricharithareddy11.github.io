import * as s from "../styles/ui.css";
import { icons } from "../icons";

interface Repo {
  name: string;
  html_url: string;
  description: string | null;
  language: string | null;
  stargazers_count: number;
  pushed_at: string;
  fork: boolean;
}

const LANG_COLORS: Record<string, string> = {
  Python: "#3572A5",
  JavaScript: "#f1e05a",
  TypeScript: "#3178c6",
  HTML: "#e34c26",
  Java: "#b07219",
  "Jupyter Notebook": "#DA5B0B",
  CSS: "#663399",
};

const CACHE_KEY = "gh-repos-v2";
const TTL = 1000 * 60 * 30;

const esc = (v: string) => v.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

function ago(iso: string): string {
  const d = (Date.now() - new Date(iso).getTime()) / 86400000;
  if (d < 1) return "today";
  if (d < 30) return `${Math.floor(d)}d ago`;
  if (d < 365) return `${Math.floor(d / 30)}mo ago`;
  return `${Math.floor(d / 365)}y ago`;
}

function readCache(): Repo[] | null {
  try {
    const raw = localStorage.getItem(CACHE_KEY);
    if (!raw) return null;
    const { at, data } = JSON.parse(raw) as { at: number; data: Repo[] };
    return Date.now() - at < TTL ? data : null;
  } catch {
    return null;
  }
}

function writeCache(data: Repo[]) {
  try {
    localStorage.setItem(CACHE_KEY, JSON.stringify({ at: Date.now(), data }));
  } catch {
    /* storage unavailable: ignore */
  }
}

export async function loadGithub(user: string, grid: HTMLElement, profileUrl: string, pinned: readonly string[]): Promise<void> {
  let repos = readCache();
  if (!repos) {
    try {
      const ctrl = new AbortController();
      const timer = setTimeout(() => ctrl.abort(), 7000);
      const res = await fetch(`https://api.github.com/users/${user}/repos?sort=pushed&per_page=100`, {
        signal: ctrl.signal,
        headers: { Accept: "application/vnd.github+json" },
      });
      clearTimeout(timer);
      if (!res.ok) throw new Error(String(res.status));
      repos = ((await res.json()) as Repo[]).filter((r) => !r.fork && r.name.toLowerCase() !== user.toLowerCase());
      writeCache(repos);
    } catch {
      grid.innerHTML = `<a class="${s.panel} ${s.ghRepo}" href="${profileUrl}" target="_blank" rel="noopener noreferrer">
        <strong>${icons.github(14)} ${esc(user)}</strong><p>Couldn't reach GitHub right now. Open the profile to browse every repository.</p>
        <div class="${s.ghMeta}"><span>github.com →</span></div></a>`;
      return;
    }
  }

  // Show only pinned repos, in pinned order; fall back to the latest ones if none match.
  const byName = new Map(repos.map((r) => [r.name.toLowerCase(), r]));
  const pinnedRepos = pinned.map((n) => byName.get(n.toLowerCase())).filter((r): r is Repo => !!r);
  const shown = pinnedRepos.length ? pinnedRepos : repos.slice(0, 8);

  grid.innerHTML = shown
    .map(
      (r) => `
    <a class="${s.panel} ${s.ghRepo}" href="${r.html_url}" target="_blank" rel="noopener noreferrer" data-cursor-hover>
      <strong>${esc(r.name)}</strong>
      <p>${esc(r.description ?? "No description, but the code speaks for itself.")}</p>
      <div class="${s.ghMeta}">
        ${r.language ? `<span><span style="display:inline-block;width:8px;height:8px;border-radius:50%;background:${LANG_COLORS[r.language] ?? "#a78bfa"};margin-right:6px"></span>${esc(r.language)}</span>` : ""}
        <span>${icons.star(11)} ${r.stargazers_count}</span>
        <span>${ago(r.pushed_at)}</span>
      </div>
    </a>`,
    )
    .join("");
}
