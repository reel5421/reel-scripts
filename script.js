/* =========================================================
   REEL SCRIPTS — nastavení
   1) Do GITHUB_USER napiš své GitHub jméno.
      Web pak sám načte tvoje veřejné repozitáře.
   2) Framework (ESX / QBCore / Standalone) se určí podle
      "topics" repozitáře na GitHubu: esx, qbcore, standalone.
   3) Pokud GitHub nejde načíst, použije se seznam FALLBACK níže.
   ========================================================= */
const GITHUB_USER = "reel5421";

// Repozitáře, které na webu nechceš zobrazit (např. tenhle web)
const HIDE_REPOS = [
  "reel-scripts",
  `${GITHUB_USER}.github.io`,
  "San-Andreas-State-Troopers",
  "SanAndreasStatePolice.org",
  "SanAndreasStateTroopers",
];

// Ukázkové skripty — přepiš na své, pokud nechceš načítat z GitHubu
const FALLBACK = [
  { name: "reel-garage", description: "Moderní garáž s NUI, odtahovkou a sdílenými klíči.", framework: "esx", topics: ["nui", "vehicles"], stars: 0, language: "Lua", url: "#" },
  { name: "reel-hud", description: "Minimalistický HUD — rychloměr, hlad, žízeň, stamina. 0.00 ms idle.", framework: "standalone", topics: ["hud", "ui"], stars: 0, language: "Lua", url: "#" },
  { name: "reel-jobs", description: "Balíček legálních prací s progresí a odměnami.", framework: "qbcore", topics: ["jobs", "economy"], stars: 0, language: "Lua", url: "#" },
  { name: "reel-fishing", description: "Rybaření s minihrou, vzácnými úlovky a prodejcem.", framework: "esx", topics: ["minigame", "fishing"], stars: 0, language: "Lua", url: "#" },
  { name: "reel-notify", description: "Lehké notifikace s animacemi a exportem pro ostatní skripty.", framework: "standalone", topics: ["notify", "ui"], stars: 0, language: "JavaScript", url: "#" },
  { name: "reel-admin", description: "Admin menu s logy na Discord webhook a správou hráčů.", framework: "qbcore", topics: ["admin", "discord"], stars: 0, language: "Lua", url: "#" },
];

/* ========================================================= */

const FRAMEWORKS = ["esx", "qbcore", "standalone"];
const grid = document.getElementById("grid");
const tpl = document.getElementById("card-tpl");
const empty = document.getElementById("empty");
const search = document.getElementById("search");
let scripts = [];
let filter = "all";

const profileUrl = GITHUB_USER.startsWith("TVOJE") ? "https://github.com" : `https://github.com/${GITHUB_USER}`;
document.getElementById("nav-github").href = profileUrl;
document.getElementById("hero-github").href = profileUrl;

const prettify = (s) => s
  .replace(/[-_]/g, " ")
  .replace(/([a-z])([A-Z])/g, "$1 $2")
  .replace(/(^|\s)(\w)/g, (m, sp, c) => sp + c.toUpperCase());

function render() {
  const q = search.value.trim().toLowerCase();
  const list = scripts.filter((s) =>
    (filter === "all" || s.framework === filter) &&
    (!q || `${s.name} ${s.description} ${s.topics.join(" ")}`.toLowerCase().includes(q))
  );
  grid.replaceChildren(...list.map((s, i) => {
    const el = tpl.content.firstElementChild.cloneNode(true);
    el.style.animationDelay = `${i * 60}ms`;
    el.querySelector(".fw").textContent = s.framework;
    el.querySelector(".stars").textContent = `★ ${s.stars}`;
    el.querySelector(".name").textContent = prettify(s.name);
    el.querySelector(".desc").textContent = s.description || "Bez popisu.";
    el.querySelector(".lang").textContent = s.language || "";
    el.querySelector(".link").href = s.url;
    el.querySelector(".topics").replaceChildren(...s.topics.filter((t) => !FRAMEWORKS.includes(t)).slice(0, 4).map((t) => {
      const li = document.createElement("li"); li.textContent = t; return li;
    }));
    return el;
  }));
  empty.hidden = list.length > 0;
}

function setStats() {
  document.getElementById("stat-repos").textContent = scripts.length;
  document.getElementById("stat-stars").textContent = scripts.reduce((a, s) => a + s.stars, 0);
}

async function load() {
  scripts = FALLBACK;
  if (!GITHUB_USER.startsWith("TVOJE")) {
    try {
      const res = await fetch(`https://api.github.com/users/${GITHUB_USER}/repos?per_page=100&sort=updated`);
      if (!res.ok) throw new Error(res.status);
      const repos = await res.json();
      const mapped = repos
        .filter((r) => !r.fork && !r.archived && !HIDE_REPOS.includes(r.name))
        .map((r) => ({
          name: r.name,
          description: r.description,
          framework: (r.topics || []).find((t) => FRAMEWORKS.includes(t)) || "standalone",
          topics: r.topics || [],
          stars: r.stargazers_count,
          language: r.language,
          url: r.html_url,
        }));
      scripts = mapped; // i prázdný seznam — na živém webu neukazovat ukázkové skripty
      empty.textContent = "Skripty se právě připravují — brzy tu budou.";
    } catch (e) {
      console.warn("GitHub API nedostupné, používám FALLBACK.", e);
    }
  }
  setStats();
  render();
}

document.querySelectorAll(".chip").forEach((chip) =>
  chip.addEventListener("click", () => {
    document.querySelector(".chip.active").classList.remove("active");
    chip.classList.add("active");
    filter = chip.dataset.filter;
    render();
  })
);
search.addEventListener("input", render);

document.getElementById("copy").addEventListener("click", async (e) => {
  await navigator.clipboard.writeText(document.getElementById("code-snippet").textContent);
  e.target.textContent = "zkopírováno ✓";
  setTimeout(() => (e.target.textContent = "kopírovat"), 1500);
});

load();
