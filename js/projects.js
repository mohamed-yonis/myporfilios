/* ============================================================
   projects.js
   Data-driven project rendering.
   Add future verified projects to the `projects` array below.
   IMPORTANT: Keep technologies / liveUrl / githubUrl EMPTY until
   the real details are verified. Empty links are never rendered.
   ============================================================ */

const projects = [
  {
    id: 1,
    title: "Sombright Academy Website",
    category: "Web Development",
    description: "A responsive, feature-rich website for academic purposes.",
    image: "assets/images/projects/sombright-academy.webp",
    technologies: [], // leave empty until verified
    liveUrl: "",       // leave empty until verified
    githubUrl: "",     // leave empty until verified
  },
  // Add more verified projects here, e.g.:
  // {
  //   id: 2,
  //   title: "",
  //   category: "",
  //   description: "",
  //   image: "assets/images/projects/your-image.webp",
  //   technologies: ["React", "Node.js"],
  //   liveUrl: "https://...",
  //   githubUrl: "https://github.com/...",
  // },
];

const GITHUB_PROFILE = "https://github.com/mohamed-yonis";

/* -------- Rendering -------- */

function escapeHtml(str = "") {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function projectCard(p) {
  const techChips = (p.technologies || [])
    .map((t) => `<li class="chip">${escapeHtml(t)}</li>`)
    .join("");

  // Only render links that actually exist (no fake/empty links).
  const liveBtn = p.liveUrl
    ? `<a href="${escapeHtml(p.liveUrl)}" target="_blank" rel="noopener noreferrer" class="btn-secondary px-3 py-2 text-xs">
         <i data-lucide="external-link" class="h-3.5 w-3.5"></i> Live Demo
       </a>`
    : "";
  const repoBtn = p.githubUrl
    ? `<a href="${escapeHtml(p.githubUrl)}" target="_blank" rel="noopener noreferrer" class="btn-secondary px-3 py-2 text-xs">
         <i data-lucide="github" class="h-3.5 w-3.5"></i> Source
       </a>`
    : "";

  const hasDetails = (p.technologies || []).length > 0 || p.liveUrl || p.githubUrl;
  const detailsBtn = hasDetails
    ? `<button type="button" class="btn-ghost px-3 py-2 text-xs" data-project-details="${p.id}">
         Details <i data-lucide="arrow-right" class="h-3.5 w-3.5"></i>
       </button>`
    : "";

  return `
    <article class="reveal card group flex flex-col overflow-hidden" data-category="${escapeHtml(p.category)}">
      <div class="relative aspect-video overflow-hidden bg-base-600">
        <img src="${escapeHtml(p.image)}" alt="Screenshot of ${escapeHtml(p.title)}"
             class="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
             loading="lazy"
             onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';" />
        <div class="hidden h-full w-full items-center justify-center bg-gradient-to-br from-base-600 to-base-800 text-ink-faint" aria-hidden="true">
          <i data-lucide="image" class="h-10 w-10"></i>
        </div>
      </div>
      <div class="flex flex-1 flex-col p-6">
        <span class="chip mb-3 self-start">${escapeHtml(p.category)}</span>
        <h3 class="font-display text-lg font-semibold text-white">${escapeHtml(p.title)}</h3>
        <p class="mt-2 flex-1 text-sm leading-relaxed text-ink-muted">${escapeHtml(p.description)}</p>
        ${techChips ? `<ul class="mt-4 flex flex-wrap gap-2">${techChips}</ul>` : ""}
        <div class="mt-5 flex flex-wrap gap-2">${liveBtn}${repoBtn}${detailsBtn}</div>
      </div>
    </article>`;
}

function renderProjects(list = projects) {
  const grid = document.getElementById("projectGrid");
  if (!grid) return;

  if (!list.length) {
    grid.innerHTML = `
      <div class="card col-span-full p-8 text-center text-sm text-ink-muted">
        Projects coming soon. In the meantime, see my work on
        <a href="${GITHUB_PROFILE}" target="_blank" rel="noopener noreferrer" class="text-accent-400 hover:underline">GitHub</a>.
      </div>`;
  } else {
    grid.innerHTML = list.map(projectCard).join("");
  }

  if (window.lucide) window.lucide.createIcons();
  // Re-arm scroll-reveal for freshly inserted cards.
  if (typeof window.observeReveals === "function") window.observeReveals();
}

/* -------- Optional category filter (only when >1 category) -------- */

function renderFilters() {
  const bar = document.getElementById("projectFilters");
  if (!bar) return;
  const categories = [...new Set(projects.map((p) => p.category))];
  if (categories.length <= 1) return; // no filter needed for a single category

  const all = ["All", ...categories];
  bar.innerHTML = all
    .map(
      (c, i) =>
        `<button type="button" role="tab" aria-selected="${i === 0}"
           class="chip transition-colors ${i === 0 ? "border-accent-400/60 text-white" : ""}"
           data-filter="${escapeHtml(c)}">${escapeHtml(c)}</button>`
    )
    .join("");
  bar.classList.remove("hidden");
  bar.classList.add("flex");

  bar.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-filter]");
    if (!btn) return;
    const cat = btn.dataset.filter;
    bar.querySelectorAll("[data-filter]").forEach((b) => {
      const active = b === btn;
      b.setAttribute("aria-selected", String(active));
      b.classList.toggle("border-accent-400/60", active);
      b.classList.toggle("text-white", active);
    });
    renderProjects(cat === "All" ? projects : projects.filter((p) => p.category === cat));
  });
}

/* -------- Project detail modal -------- */

function initProjectModal() {
  const modal = document.getElementById("projectModal");
  const body = document.getElementById("modalBody");
  const closeBtn = document.getElementById("modalClose");
  const backdrop = document.getElementById("modalBackdrop");
  if (!modal || !body) return;

  let lastFocused = null;

  function open(p) {
    const techChips = (p.technologies || [])
      .map((t) => `<li class="chip">${escapeHtml(t)}</li>`)
      .join("");
    const liveBtn = p.liveUrl
      ? `<a href="${escapeHtml(p.liveUrl)}" target="_blank" rel="noopener noreferrer" class="btn-primary"><i data-lucide="external-link" class="h-4 w-4"></i> Live Demo</a>`
      : "";
    const repoBtn = p.githubUrl
      ? `<a href="${escapeHtml(p.githubUrl)}" target="_blank" rel="noopener noreferrer" class="btn-secondary"><i data-lucide="github" class="h-4 w-4"></i> Source</a>`
      : "";

    body.innerHTML = `
      <span class="chip">${escapeHtml(p.category)}</span>
      <h3 id="modalTitle" class="mt-3 font-display text-xl font-bold text-white">${escapeHtml(p.title)}</h3>
      <p class="mt-3 text-sm leading-relaxed text-ink-muted">${escapeHtml(p.description)}</p>
      ${techChips ? `<ul class="mt-4 flex flex-wrap gap-2">${techChips}</ul>` : ""}
      <div class="mt-6 flex flex-wrap gap-3">${liveBtn}${repoBtn}</div>`;

    lastFocused = document.activeElement;
    modal.classList.remove("hidden");
    modal.classList.add("flex");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    if (window.lucide) window.lucide.createIcons();
    closeBtn.focus();
  }

  function close() {
    modal.classList.add("hidden");
    modal.classList.remove("flex");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    if (lastFocused) lastFocused.focus();
  }

  document.getElementById("projectGrid").addEventListener("click", (e) => {
    const btn = e.target.closest("[data-project-details]");
    if (!btn) return;
    const p = projects.find((x) => String(x.id) === btn.dataset.projectDetails);
    if (p) open(p);
  });

  closeBtn.addEventListener("click", close);
  backdrop.addEventListener("click", close);
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !modal.classList.contains("hidden")) close();
  });
}

document.addEventListener("DOMContentLoaded", () => {
  renderFilters();
  renderProjects();
  initProjectModal();
});
