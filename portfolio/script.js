/*
  Personalize this site by editing the `profile`, `skills`, `projects`, and `experience` objects.
*/

const profile = {
  name: "Alex Morgan",
  title: "Software Engineer",
  location: "Remote / US",
  email: "alex@example.com",
  github: "https://github.com/",
  linkedin: "https://www.linkedin.com/",
  resumeUrl: "#",
};

const skills = [
  {
    name: "Languages",
    detail: "TypeScript, Python, Go, SQL, C/C++",
  },
  {
    name: "Web",
    detail: "React, Next.js, Node.js, REST/GraphQL, Web perf",
  },
  {
    name: "Cloud & DevOps",
    detail: "Docker, Kubernetes, Terraform, CI/CD, AWS/GCP",
  },
  {
    name: "Data & Systems",
    detail: "Postgres, Redis, Kafka, observability, latency tuning",
  },
  {
    name: "Quality",
    detail: "Testing, code review, profiling, security-minded defaults",
  },
  {
    name: "Product",
    detail: "UX collaboration, analytics, roadmap execution",
  },
];

const projects = [
  {
    title: "Realtime Incident Dashboard",
    summary:
      "Built a realtime dashboard for incident response with role-based access, timelines, and audit trails.",
    impact: "Cut on-call triage time by 35%.",
    tags: ["fullstack", "frontend"],
    stack: ["TypeScript", "React", "Node", "Postgres"],
    links: {
      demo: "#",
      code: "#",
    },
  },
  {
    title: "Latency Budget Toolkit",
    summary:
      "Created a tooling suite to profile endpoints, visualize p95/p99, and enforce SLO-driven checks in CI.",
    impact: "Reduced p95 latency from 420ms → 120ms.",
    tags: ["tooling", "systems"],
    stack: ["Go", "OpenTelemetry", "Prometheus"],
    links: {
      demo: "#",
      code: "#",
    },
  },
  {
    title: "Secure File Upload Service",
    summary:
      "Designed a secure upload pipeline with signed URLs, malware scanning, and content-type enforcement.",
    impact: "Eliminated unsafe uploads; improved throughput 2×.",
    tags: ["systems", "fullstack"],
    stack: ["Python", "S3", "Queues", "AV"],
    links: {
      demo: "#",
      code: "#",
    },
  },
  {
    title: "Design System Starter",
    summary:
      "Implemented a lightweight design system with accessible components, theming, and documentation.",
    impact: "Accelerated UI delivery across multiple teams.",
    tags: ["frontend", "tooling"],
    stack: ["CSS", "A11y", "Storybook"],
    links: {
      demo: "#",
      code: "#",
    },
  },
];

const experience = [
  {
    role: "Senior Software Engineer",
    org: "Acme Systems",
    when: "2023 — Present",
    detail:
      "Led full-stack delivery for customer-facing workflows, improved observability, and mentored engineers across the stack.",
  },
  {
    role: "Software Engineer",
    org: "Northwind Labs",
    when: "2020 — 2023",
    detail:
      "Built APIs and frontend features, optimized database access patterns, and owned performance regression tooling.",
  },
];

function qs(sel, parent = document) {
  return parent.querySelector(sel);
}

function qsa(sel, parent = document) {
  return Array.from(parent.querySelectorAll(sel));
}

function setText(sel, text) {
  const el = qs(sel);
  if (el) el.textContent = text;
}

function setLink(id, href, label) {
  const el = qs(id);
  if (!el) return;
  el.setAttribute("href", href);
  if (label) el.textContent = label;
}

function prefersLight() {
  return window.matchMedia && window.matchMedia("(prefers-color-scheme: light)").matches;
}

function getStoredTheme() {
  return localStorage.getItem("theme");
}

function setTheme(theme) {
  if (theme === "light") {
    document.documentElement.setAttribute("data-theme", "light");
  } else {
    document.documentElement.removeAttribute("data-theme");
  }
}

function resolveInitialTheme() {
  const stored = getStoredTheme();
  if (stored === "light" || stored === "dark") return stored;
  return prefersLight() ? "light" : "dark";
}

function toggleTheme() {
  const isLight = document.documentElement.getAttribute("data-theme") === "light";
  const next = isLight ? "dark" : "light";
  localStorage.setItem("theme", next);
  setTheme(next);
}

function setHeaderElevation() {
  const header = qs(".site-header");
  if (!header) return;
  header.dataset.elevated = window.scrollY > 8 ? "true" : "false";
}

function setupNav() {
  const toggle = qs(".nav-toggle");
  const menu = qs("#nav-menu");
  if (!toggle || !menu) return;

  const closeMenu = () => {
    menu.classList.remove("is-open");
    toggle.setAttribute("aria-expanded", "false");
  };

  toggle.addEventListener("click", () => {
    const isOpen = menu.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", String(isOpen));
  });

  qsa(".nav-link", menu).forEach((a) => {
    a.addEventListener("click", () => closeMenu());
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeMenu();
  });

  document.addEventListener("click", (e) => {
    if (!(e.target instanceof Node)) return;
    if (menu.contains(e.target) || toggle.contains(e.target)) return;
    closeMenu();
  });
}

function renderSkills() {
  const grid = qs("#skillsGrid");
  if (!grid) return;

  grid.innerHTML = skills
    .map(
      (s) => `
      <article class="skill">
        <h4>${escapeHtml(s.name)}</h4>
        <p>${escapeHtml(s.detail)}</p>
      </article>
    `,
    )
    .join("");
}

function projectCard(p) {
  const links = Object.entries(p.links || {})
    .filter(([, href]) => href && href !== "#")
    .map(
      ([label, href]) =>
        `<a class="link" href="${escapeAttr(href)}" target="_blank" rel="noreferrer">${escapeHtml(
          label,
        )} →</a>`,
    )
    .join("");

  return `
    <article class="cardx" data-tags="${escapeAttr((p.tags || []).join(" "))}">
      <h3>${escapeHtml(p.title)}</h3>
      <p>${escapeHtml(p.summary)}</p>
      <p><strong>Impact:</strong> ${escapeHtml(p.impact)}</p>
      <div class="tags">
        ${(p.stack || []).map((t) => `<span class="tag">${escapeHtml(t)}</span>`).join("")}
      </div>
      <div class="links">${links || `<span class="mini">Links: add demo/code URLs in script.js</span>`}</div>
    </article>
  `;
}

function renderProjects(filter = "all") {
  const grid = qs("#projectsGrid");
  if (!grid) return;

  const visible = filter === "all" ? projects : projects.filter((p) => (p.tags || []).includes(filter));
  grid.innerHTML = visible.map(projectCard).join("");
}

function setupProjectFilters() {
  const pills = qsa(".pill");
  if (!pills.length) return;

  pills.forEach((btn) => {
    btn.addEventListener("click", () => {
      pills.forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");
      renderProjects(btn.dataset.filter || "all");
    });
  });
}

function renderExperience() {
  const list = qs("#experienceList");
  if (!list) return;

  list.innerHTML = experience
    .map(
      (x) => `
      <li class="tl-item">
        <div class="tl-top">
          <div class="role">${escapeHtml(x.role)} · ${escapeHtml(x.org)}</div>
          <div class="when">${escapeHtml(x.when)}</div>
        </div>
        <p>${escapeHtml(x.detail)}</p>
      </li>
    `,
    )
    .join("");
}

function setupThemeToggle() {
  const btn = qs(".theme-toggle");
  if (!btn) return;
  btn.addEventListener("click", toggleTheme);
}

function setupContactForm() {
  const form = qs("#contactForm");
  if (!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = qs("#name")?.value?.trim() || "";
    const email = qs("#email")?.value?.trim() || "";
    const message = qs("#message")?.value?.trim() || "";

    const subject = `Portfolio inquiry from ${name || ""}`.trim();
    const body = `Name: ${name}\nEmail: ${email}\n\n${message}`.trim();

    const mailto = `mailto:${encodeURIComponent(profile.email)}?subject=${encodeURIComponent(
      subject,
    )}&body=${encodeURIComponent(body)}`;

    window.location.href = mailto;
  });
}

function escapeHtml(s) {
  return String(s)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function escapeAttr(s) {
  // Good enough for href/data attributes in this simple app.
  return escapeHtml(s).replaceAll("`", "&#096;");
}

function hydrateProfileLinks() {
  document.title = `${profile.name} — ${profile.title}`;
  setText(".brand-text", profile.name);

  setLink("#githubLink", profile.github, "GitHub");
  setLink("#linkedinLink", profile.linkedin, "LinkedIn");
  setLink("#emailLink", `mailto:${profile.email}`, "Email");

  setLink("#contactEmail", `mailto:${profile.email}`, profile.email);
  setLink("#contactGithub", profile.github, "GitHub");
  setLink("#contactLinkedin", profile.linkedin, "LinkedIn");

  const resume = qs("#resumeLink");
  if (resume) resume.setAttribute("href", profile.resumeUrl);

  setText("#year", String(new Date().getFullYear()));
}

function main() {
  setTheme(resolveInitialTheme());
  hydrateProfileLinks();

  setupThemeToggle();
  setupNav();

  renderSkills();
  renderProjects("all");
  setupProjectFilters();

  renderExperience();
  setupContactForm();

  setHeaderElevation();
  window.addEventListener("scroll", setHeaderElevation, { passive: true });

  // Keep theme in sync if user changes OS setting and no manual override exists.
  const media = window.matchMedia?.("(prefers-color-scheme: light)");
  media?.addEventListener?.("change", () => {
    const stored = getStoredTheme();
    if (stored !== "light" && stored !== "dark") {
      setTheme(resolveInitialTheme());
    }
  });
}

main();
