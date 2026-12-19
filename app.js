const ICONS = {
  sun: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>',
  moon: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>',
  menu: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/></svg>',
  close: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>',
  arrowRight: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>',
  externalLink: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" x2="21" y1="14" y2="3"/></svg>',
  download: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" x2="12" y1="15" y2="3"/></svg>',
  fileText: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"/><polyline points="14 2 14 8 20 8"/></svg>',
  github: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg>',
  linkedin: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg>',
  mail: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>',
  phone: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>',
  mapPin: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>',
  copy: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>',
  check: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>',
  graduationCap: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg>',
  award: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="6"/><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"/></svg>',
  globe: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/></svg>',
  code: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>',
  sparkles: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"/></svg>',
  server: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="8" x="2" y="2" rx="2" ry="2"/><rect width="20" height="8" x="2" y="14" rx="2" ry="2"/><line x1="6" x2="6.01" y1="6" y2="6"/><line x1="6" x2="6.01" y1="18" y2="18"/></svg>',
  database: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5V19A9 3 0 0 0 21 19V5"/><path d="M3 12A9 3 0 0 0 21 12"/></svg>',
  shieldCheck: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>',
  terminal: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><polyline points="4 17 10 11 4 5"/><line x1="12" x2="20" y1="19" y2="19"/></svg>',
  layers: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>',
};

function makeArchSvg(nodes) {
  const width = 620;
  const boxW = 132;
  const boxH = 54;
  const gap = 20;
  const startX = 16;
  const y = 28;
  const boxes = nodes
    .map((node, i) => {
      const x = startX + i * (boxW + gap);
      const arrow =
        i < nodes.length - 1
          ? `<line x1="${x + boxW}" y1="${y + boxH / 2}" x2="${x + boxW + gap - 4}" y2="${y + boxH / 2}" stroke="#6366f1" stroke-width="1.75"/>
             <polygon points="${x + boxW + gap - 5},${y + boxH / 2 - 4} ${x + boxW + gap},${y + boxH / 2} ${x + boxW + gap - 5},${y + boxH / 2 + 4}" fill="#6366f1"/>`
          : "";
      return `
        <rect x="${x}" y="${y}" width="${boxW}" height="${boxH}" rx="8" fill="#17171d" stroke="rgba(255,255,255,0.16)" />
        <text x="${x + boxW / 2}" y="${y + 23}" text-anchor="middle" fill="#f4f4f5" font-size="11.5" font-weight="600" font-family="Inter, sans-serif">${node.title}</text>
        <text x="${x + boxW / 2}" y="${y + 40}" text-anchor="middle" fill="#a1a1aa" font-size="10" font-family="JetBrains Mono, monospace">${node.sub}</text>
        ${arrow}
      `;
    })
    .join("");
  return `<svg width="${width}" height="110" viewBox="0 0 ${width} 110" xmlns="http://www.w3.org/2000/svg">${boxes}</svg>`;
}

const PROJECTS = [
  {
    id: "copilot",
    category: "AI Security & Test Automation",
    title: "AI Test Copilot: Secure AI-Powered Test Planning & Browser Automation",
    github: "https://github.com/indrachoudhary29/aitest_copilot",
    ciPassing: true,
    problem: "LLM-written browser scripts are risky and can execute arbitrary code or reach unauthorized URLs.",
    built: "Built a FastAPI service running in offline deterministic mode via FakeLLMClient (with a swappable GroqClient abstraction) that restricts plans to 5 safe JSON actions, validates with Pydantic v2 + URLPolicy, locks human approvals with SHA-256, and executes deterministically in Playwright.",
    result: "72 passing pytest tests, green GitHub Actions CI, and 100% deterministic accuracy on a 22-scenario (42-run) evaluation.",
    screenshots: [
      { label: "Input (Plan)", src: "assets/copilot-input.png", caption: "Scenario composer & validated step timeline" },
      { label: "Output (Evidence)", src: "assets/copilot-output.png", caption: "Expected vs. actual diff & failure screenshot" },
      { label: "Benchmark (Eval)", src: "assets/copilot-eval.png", caption: "22-scenario Model & Execution evaluation" },
    ],
    stack: ["Python", "FastAPI", "Pydantic v2", "Playwright", "SQLAlchemy", "pytest", "Ruff", "Mypy"],
    heroDesc: "Separates untrusted LLM planning from deterministic Playwright execution with SHA-256 approval locks.",
    heroSteps: [
      "POST /scenarios -> LLM generates strict 5-action JSON",
      "PlanValidator + URLPolicy enforce schema & origin allowlist",
      "Human approves exact plan -> SHA-256 hash locked in SQLite",
      "Playwright runs approved plan with route interception & screenshots",
    ],
    heroMetrics: [
      { val: "72 Passed", lbl: "Unit, Integration & E2E Tests" },
      { val: "22 Scenarios", lbl: "Separate AI & Execution Eval" },
    ],
    archNodes: [
      { title: "FastAPI API", sub: "POST /scenarios" },
      { title: "LLM + Validator", sub: "Pydantic & URL" },
      { title: "Approval Gate", sub: "SHA-256 Hash" },
      { title: "Playwright", sub: "Isolated Run" },
    ],
  },
  {
    id: "docusense",
    category: "RAG & Distributed Workers",
    title: "DocuSense AI: RAG-Based Document Assistant",
    github: "https://github.com/indrachoudhary29/docusenseAI",
    ciPassing: false,
    problem: "Synchronous PDF embedding stalls web APIs and ungrounded LLM answers lack source citations.",
    built: "Built a FastAPI + LangChain RAG pipeline backed by Qdrant vector search, Celery + Redis async ingestion workers, MySQL metadata storage, and Docker.",
    result: "Keeps API requests responsive during document ingestion while serving grounded Q&A with cited sources.",
    video: { src: "assets/docusense-demo.mp4", label: "DocuSense AI Demo Walkthrough" },
    stack: ["Python", "FastAPI", "LangChain", "Qdrant", "MySQL", "Celery", "Redis", "Docker"],
    heroDesc: "Asynchronous PDF ingestion with Celery + Redis, vector search in Qdrant, and source-cited FastAPI Q&A.",
    heroSteps: [
      "Upload PDF -> FastAPI enqueues background task in Redis",
      "Celery worker chunks, embeds & upserts vectors into Qdrant",
      "Document metadata tracked reliably in MySQL",
      "Query retrieves top chunks & generates cited answers",
    ],
    heroMetrics: [
      { val: "Async", lbl: "Celery + Redis Worker Queue" },
      { val: "Cited", lbl: "Vector Retrieval via Qdrant" },
    ],
    archNodes: [
      { title: "PDF Upload", sub: "FastAPI Route" },
      { title: "Redis Broker", sub: "Task Queue" },
      { title: "Celery Worker", sub: "Chunk + Embed" },
      { title: "Qdrant + MySQL", sub: "Cited Q&A" },
    ],
  },
  {
    id: "migration",
    category: "Data Engineering & Validation",
    title: "Adverse Event Case Data Migration & Validation Tool",
    github: "https://github.com/indrachoudhary29/ae-migration-validator",
    ciPassing: false,
    problem: "Unvalidated safety-case CSV imports risk silently corrupting normalized clinical SQL databases.",
    built: "Designed a normalized MySQL schema and pandas migration pipeline enforcing 12 validation rules with automated reconciliation reporting.",
    result: "Migrated 5,000 synthetic safety-case records, caught 200/200 injected defects, and verified accuracy with 30 pytest test cases.",
    archMini: "CSV (5,000 rows) -> pandas (12 rules) -> MySQL + Reconciliation",
    stack: ["Python", "pandas", "MySQL", "pytest", "SQL", "Data Validation"],
    heroDesc: "Deterministic CSV-to-MySQL migration with 12 schema/domain rules and reconciliation auditing.",
    heroSteps: [
      "Ingest 5,000 synthetic adverse-event CSV records via pandas",
      "Run 12 validation rules catching missing/corrupt fields",
      "Insert clean rows into normalized MySQL tables",
      "Emit reconciliation report verified by 30 pytest cases",
    ],
    heroMetrics: [
      { val: "5,000", lbl: "Safety-Case Records Migrated" },
      { val: "200 / 200", lbl: "Injected Defects Caught" },
    ],
    archNodes: [
      { title: "CSV Source", sub: "5,000 rows" },
      { title: "pandas Rules", sub: "12 checks" },
      { title: "Defect Audit", sub: "200/200 caught" },
      { title: "MySQL + Report", sub: "30 pytest" },
    ],
  },
];

const SKILL_GROUPS = [
  {
    title: "Languages",
    iconName: "code",
    items: ["Python", "SQL", "Object-Oriented Programming (OOP)"],
  },
  {
    title: "AI & LLM Systems",
    iconName: "sparkles",
    items: ["Generative AI", "Groq LLM API", "RAG Pipelines", "LangChain", "Qdrant Vector DB", "Embeddings"],
  },
  {
    title: "Backend & APIs",
    iconName: "server",
    items: ["FastAPI", "Flask", "REST APIs", "JSON", "Pydantic v2", "SQLAlchemy", "Celery", "Redis"],
  },
  {
    title: "Databases & Data",
    iconName: "database",
    items: ["MySQL", "pandas", "NumPy", "scikit-learn", "CSV Migration", "Data Validation", "DBMS"],
  },
  {
    title: "Testing & Quality",
    iconName: "shieldCheck",
    items: ["pytest", "Playwright", "Test Case Design", "Bug Reporting", "Ruff", "Mypy"],
  },
  {
    title: "Tools & DevOps",
    iconName: "terminal",
    items: ["Git", "GitHub", "GitHub Actions (CI)", "Docker", "Linux"],
  },
];

function esc(val) {
  return String(val ?? "").replace(/[&<>"']/g, (ch) => {
    return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch];
  });
}

function showToast(msg) {
  const region = document.getElementById("toast-region");
  const el = document.createElement("div");
  el.className = "toast";
  el.innerHTML = `${ICONS.check}<span>${esc(msg)}</span>`;
  region.appendChild(el);
  setTimeout(() => el.remove(), 2600);
}

function initIcons() {
  document.getElementById("mobile-toggle").innerHTML = ICONS.menu;
  document.getElementById("modal-close").innerHTML = ICONS.close;
  document.querySelectorAll("[data-icon]").forEach((el) => {
    el.innerHTML = ICONS[el.getAttribute("data-icon")] || "";
  });
}

function initTheme() {
  const saved = localStorage.getItem("indra_portfolio_theme") || "dark";
  const apply = (theme) => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("indra_portfolio_theme", theme);
    document.getElementById("theme-toggle").innerHTML = theme === "dark" ? ICONS.sun : ICONS.moon;
  };
  apply(saved);
  document.getElementById("theme-toggle").addEventListener("click", () => {
    const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
    apply(next);
  });
}

function initMobileMenu() {
  const btn = document.getElementById("mobile-toggle");
  const drawer = document.getElementById("mobile-drawer");
  btn.addEventListener("click", () => {
    drawer.hidden = !drawer.hidden;
  });
  drawer.querySelectorAll("a").forEach((a) => {
    a.addEventListener("click", () => {
      drawer.hidden = true;
    });
  });
}

function renderHeroShowcase(projectId) {
  const proj = PROJECTS.find((p) => p.id === projectId) || PROJECTS[0];
  document.querySelectorAll(".sys-tab").forEach((tab) => {
    tab.classList.toggle("active", tab.getAttribute("data-sys") === proj.id);
  });

  document.getElementById("system-card-body").innerHTML = `
    <h3 class="sys-title">${esc(proj.title.split(":")[0])}</h3>
    <p class="sys-desc">${esc(proj.heroDesc)}</p>
    <div class="flow-steps">
      ${proj.heroSteps
        .map(
          (step, idx) => `
        <div class="flow-row">
          <span class="flow-step-num">${idx + 1}</span>
          <span>${esc(step)}</span>
        </div>
      `
        )
        .join("")}
    </div>
    <div class="sys-metrics">
      ${proj.heroMetrics
        .map(
          (m) => `
        <div class="sys-metric">
          <div class="sys-metric-val">${esc(m.val)}</div>
          <div class="sys-metric-lbl">${esc(m.lbl)}</div>
        </div>
      `
        )
        .join("")}
    </div>
  `;
}

function renderProjects() {
  const grid = document.getElementById("projects-grid");
  grid.innerHTML = PROJECTS.map((p) => {
    const mediaHtml = p.screenshots
      ? `
        <div class="shot-gallery" data-gallery="${esc(p.id)}">
          <div class="shot-main-wrap" data-zoom-shot="${esc(p.screenshots[0].src)}" data-zoom-title="${esc(p.screenshots[0].caption)}">
            <img class="shot-main" src="${esc(p.screenshots[0].src)}" alt="${esc(p.screenshots[0].caption)}" />
          </div>
          <div class="shot-thumbs">
            ${p.screenshots
              .map(
                (s, idx) => `
              <button
                type="button"
                class="shot-thumb-btn ${idx === 0 ? "active" : ""}"
                data-thumb-src="${esc(s.src)}"
                data-thumb-cap="${esc(s.caption)}"
              >${esc(s.label)}</button>
            `
              )
              .join("")}
          </div>
        </div>
      `
      : p.video
        ? `
        <div class="video-demo-box" data-video-card="${esc(p.id)}">
          <video class="demo-video" controls playsinline preload="metadata" src="${esc(p.video.src)}"></video>
          <div class="video-demo-bar">
            <span>Live Demo Recording</span>
            <button type="button" class="video-expand-btn" data-open-video="${esc(p.video.src)}" data-video-title="${esc(p.video.label)}">
              Expand Player
            </button>
          </div>
        </div>
      `
        : `<div class="arch-preview-mini">${esc(p.archMini)}</div>`;

    return `
      <article class="project-card">
        <div>
          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-bottom:8px;">
            <span class="project-badge" style="margin:0;">${esc(p.category)}</span>
            ${p.ciPassing ? `<span class="pill" style="color:var(--ok-text);background:var(--ok-soft);">CI Passing</span>` : ""}
          </div>
          <h3 class="project-title">${esc(p.title)}</h3>
          ${mediaHtml}
          <div class="pbr-list">
            <div class="pbr-row"><span class="pbr-tag">Problem:</span>${esc(p.problem)}</div>
            <div class="pbr-row"><span class="pbr-tag">Built:</span>${esc(p.built)}</div>
            <div class="pbr-row"><span class="pbr-tag">Result:</span>${esc(p.result)}</div>
          </div>
        </div>
        <div>
          <div class="chip-list">
            ${p.stack.map((s) => `<span class="skill-chip mono">${esc(s)}</span>`).join("")}
          </div>
          <div class="project-footer mt-12">
            <button type="button" class="btn btn-secondary btn-sm" data-open-arch="${esc(p.id)}">
              ${ICONS.layers}<span>Architecture</span>
            </button>
            <a
              href="${esc(p.github)}"
              target="_blank"
              rel="noopener noreferrer"
              class="btn btn-ghost btn-sm"
            >
              ${ICONS.github}<span>Source</span>${ICONS.externalLink}
            </a>
          </div>
        </div>
      </article>
    `;
  }).join("");

  grid.querySelectorAll("[data-open-arch]").forEach((btn) => {
    btn.addEventListener("click", () => openProjectModal(btn.getAttribute("data-open-arch")));
  });

  grid.querySelectorAll(".shot-gallery").forEach((gallery) => {
    const wrap = gallery.querySelector(".shot-main-wrap");
    const img = gallery.querySelector(".shot-main");
    gallery.querySelectorAll(".shot-thumb-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        gallery.querySelectorAll(".shot-thumb-btn").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        const src = btn.getAttribute("data-thumb-src");
        const cap = btn.getAttribute("data-thumb-cap");
        img.src = src;
        img.alt = cap;
        wrap.setAttribute("data-zoom-shot", src);
        wrap.setAttribute("data-zoom-title", cap);
      });
    });
    wrap.addEventListener("click", () => {
      openImageModal(wrap.getAttribute("data-zoom-shot"), wrap.getAttribute("data-zoom-title"));
    });
  });

  grid.querySelectorAll("[data-open-video]").forEach((btn) => {
    btn.addEventListener("click", () => {
      grid.querySelectorAll("video").forEach((v) => v.pause());
      openVideoModal(btn.getAttribute("data-open-video"), btn.getAttribute("data-video-title"));
    });
  });
}

function renderSkills() {
  const grid = document.getElementById("skills-grid");
  grid.innerHTML = SKILL_GROUPS.map(
    (g) => `
    <div class="card">
      <h3 class="card-heading">
        <span class="btn-icon">${ICONS[g.iconName]}</span>
        <span>${esc(g.title)}</span>
      </h3>
      <div class="chip-list">
        ${g.items.map((item) => `<span class="skill-chip">${esc(item)}</span>`).join("")}
      </div>
    </div>
  `
  ).join("");
}

function openImageModal(src, caption) {
  document.getElementById("modal-category").textContent = "Live UI Screenshot";
  document.getElementById("modal-title").textContent = caption || "Screenshot";
  document.getElementById("modal-body").innerHTML = `
    <img src="${esc(src)}" alt="${esc(caption)}" style="width:100%;border-radius:8px;border:1px solid var(--border);" />
  `;
  document.getElementById("arch-modal").hidden = false;
}

function openVideoModal(src, title) {
  document.getElementById("modal-category").textContent = "Live Product Walkthrough";
  document.getElementById("modal-title").textContent = title || "Demo Video";
  document.getElementById("modal-body").innerHTML = `
    <video controls playsinline autoplay src="${esc(src)}" style="width:100%;max-height:70vh;border-radius:8px;border:1px solid var(--border);background:#000;"></video>
  `;
  document.getElementById("arch-modal").hidden = false;
}

function openProjectModal(projectId) {
  const p = PROJECTS.find((item) => item.id === projectId);
  if (!p) return;
  document.getElementById("modal-category").textContent = p.category;
  document.getElementById("modal-title").textContent = p.title;
  document.getElementById("modal-body").innerHTML = `
    <p style="margin:0 0 14px;color:var(--text-secondary);font-size:13.5px;">${esc(p.heroDesc)}</p>
    <div class="section-eyebrow" style="margin-bottom:8px;">System Architecture Diagram</div>
    <div class="svg-arch-wrap">${makeArchSvg(p.archNodes)}</div>
    <div class="section-eyebrow mt-16" style="margin-bottom:8px;">Problem → Built → Result</div>
    <div class="pbr-list">
      <div class="pbr-row"><span class="pbr-tag">Problem:</span>${esc(p.problem)}</div>
      <div class="pbr-row"><span class="pbr-tag">Built:</span>${esc(p.built)}</div>
      <div class="pbr-row"><span class="pbr-tag">Result:</span>${esc(p.result)}</div>
    </div>
    <div style="display:flex;gap:10px;margin-top:18px;flex-wrap:wrap;">
      <a href="${esc(p.github)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">
        ${ICONS.github}<span>View Repository on GitHub</span>${ICONS.externalLink}
      </a>
    </div>
  `;
  document.getElementById("arch-modal").hidden = false;
}

function initModal() {
  const modal = document.getElementById("arch-modal");
  const close = () => {
    modal.hidden = true;
    modal.querySelectorAll("video").forEach((v) => v.pause());
    document.getElementById("modal-body").innerHTML = "";
  };
  document.getElementById("modal-close").addEventListener("click", close);
  document.getElementById("modal-backdrop").addEventListener("click", close);
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !modal.hidden) close();
  });
}

function initCopyEmail() {
  document.getElementById("copy-email-btn").addEventListener("click", async () => {
    const email = "indrachoudhary362@gmail.com";
    try {
      await navigator.clipboard.writeText(email);
      showToast("Email copied: " + email);
    } catch {
      showToast(email);
    }
  });
}

window.addEventListener("DOMContentLoaded", () => {
  initIcons();
  initTheme();
  initMobileMenu();
  initModal();
  initCopyEmail();
  renderProjects();
  renderSkills();
  renderHeroShowcase("copilot");

  document.querySelectorAll(".sys-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      renderHeroShowcase(tab.getAttribute("data-sys"));
    });
  });
});
