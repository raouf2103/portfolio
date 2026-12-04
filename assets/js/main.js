/* =========================================================
   BOUALEM ABDERAOUF — Portfolio
   All content lives in SITE_DATA.
   ========================================================= */

const SITE_DATA = {
  skills: [
    { title: "Reverse Engineering", icon: "code", tags: ["Software & System Analysis", "Reverse Engineering Techniques", "Software Defined Radio (SDR)"] },
    { title: "Networking", icon: "network", tags: ["Network Design", "Routing & Switching", "Network Administration", "Cisco Packet Tracer", "TCP/IP"] },
    { title: "Cisco", icon: "server", tags: ["CCNA 1 & 2", "CCNP-level Knowledge", "Cisco Networking Projects", "Configuration"] },
    { title: "Network Security", icon: "shield", tags: ["Network Security", "Cybersecurity Fundamentals", "IDS / Firewalls", "Threat Detection"] },
    { title: "Programming", icon: "layout", tags: ["Python", "JavaScript", "C / C++", "HTML", "CSS"] },
    { title: "AI & Machine Learning", icon: "cpu", tags: ["Machine Learning", "AI Fundamentals", "Computer Vision", "Handwriting Recognition", "Python"] },
    { title: "Full-Stack Web", icon: "code", tags: ["Frontend", "Backend", "Web Portals", "Responsive UI", "REST APIs"] },
    { title: "Tools", icon: "tools", tags: ["Git & GitHub", "VS Code", "PyCharm", "MATLAB", "Linux", "Windows"] }
  ],

  projects: [
    {
      name: "NetworkGuard",
      desc: "Startup — AI-powered network monitoring and anomaly detection for SMEs. Real traffic capture, persistent device identification and a detailed incident dashboard for IT teams. I lead as Founder, CEO & CTO.",
      tags: ["Startup", "Networking", "AI/ML", "Security"],
      icon: "shield",
      repo: "https://github.com/raouf2103/NetworkGuard_AI",
      demo: "",
      featured: true,
      badge: "Founder · CEO · CTO"
    },
    {
      name: "menuDZ",
      desc: "A professional digital-menu SaaS platform for restaurants, built with Node.js, Express and MongoDB.",
      tags: ["SaaS", "Node.js", "Express", "MongoDB"],
      icon: "layout",
      repo: "https://github.com/raouf2103/menuDZ",
      demo: ""
    },
    {
      name: "SDR Reverse Engineering",
      desc: "Software Defined Radio reverse engineering — signal analysis and protocol reverse engineering using Python.",
      tags: ["Reverse Engineering", "Networking"],
      icon: "code",
      repo: "https://github.com/raouf2103/Software-Defined-Radio-SDR-reverse-engineering-",
      demo: ""
    },
    {
      name: "Damage Assessment from Satellite Imagery",
      desc: "Computer-vision project exploring damage assessment from satellite imagery.",
      tags: ["AI/ML", "Computer Vision"],
      icon: "satellite",
      repo: "https://github.com/raouf2103/Damage-Assessment-from-Satellite",
      demo: ""
    },
    {
      name: "AI Handwriting Detection & Recognition",
      desc: "AI project focused on detecting handwriting and recognising handwritten text.",
      tags: ["AI/ML", "Computer Vision"],
      icon: "cpu",
      repo: "https://github.com/raouf2103",
      demo: ""
    },
    {
      name: "Gym Management Application",
      desc: "Application for gym-related management tasks — members, subscriptions and scheduling.",
      tags: ["Full-Stack"],
      icon: "layout",
      repo: "https://github.com/raouf2103/gym-app",
      demo: ""
    },
    {
      name: "Faculty of Technology Web Portal",
      desc: "Conception & realisation of a web portal for the Faculty of Technology.",
      tags: ["Full-Stack", "Web"],
      icon: "layout",
      repo: "https://github.com/raouf2103/Faculty-of-Technology-Web-Portal-Design-Implementation",
      demo: ""
    },
    {
      name: "Cisco Networking Projects",
      desc: "Practical projects applying network configuration, routing and switching using Cisco tools.",
      tags: ["Networking", "Cisco"],
      icon: "network",
      repo: "https://github.com/raouf2103",
      demo: ""
    }
  ],

  experience: [
    { date: "2025 — Present", role: "Founder, CEO & CTO", org: "NetworkGuard", desc: "Building an AI-powered network monitoring & anomaly detection platform for SMEs. Leading product, business strategy and technical architecture.", tags: ["Startup", "Leadership", "Security"] },
    { date: "Sep 2025 – May 2025", role: "Brand Ambassador", org: "Japan Tobacco International (JTI)", desc: "Represented the brand, developed commercial partnerships, supported activations and monitored market performance.", tags: ["Commercial", "Partnerships"] },
    { date: "May 2025 – Sep 2025", role: "Promoter Supervisor & Merchandiser", org: "Philip Morris International (PMI)", desc: "Supervised and coached a promoter team, coordinated field execution and monitored performance.", tags: ["Supervision", "Merchandising"] },
    { date: "Jun 2024 – May 2025", role: "Senior Commercial Promoter", org: "Philip Morris International (PMI)", desc: "Managed customer relationships and regularly exceeded monthly sales targets, reaching over 130% of quota.", tags: ["Sales", "CRM"] }
  ],

  education: [
    { date: "2025 — 2027", role: "Master's in Telecommunications and Networks", org: "M'Hamed Bougara University, Boumerdes", desc: "Second year — advanced networking, telecommunications and network systems.", tags: ["Networks", "Telecom"] },
    { date: "2022 — 2025", role: "Licence in Telecommunications", org: "M'Hamed Bougara University, Boumerdes", desc: "Bachelor's degree in Telecommunications — networks, signals, protocols and communication systems.", tags: ["Telecom"] },
    { date: "2020 — 2022", role: "Mathematics and Computer Science (MI)", org: "University studies", desc: "Mathematics and Computer Science university studies.", tags: ["Maths", "CS"] },
    { date: "2020", role: "Baccalaureate in Science", org: "Mention Bien", desc: "Scientific Baccalaureate — passed with distinction.", tags: ["Science"] }
  ],

  certifications: [
    { name: "CS50AI — Introduction to Artificial Intelligence with Python", meta: "HarvardX / edX · June 2026" },
    { name: "CS109xa — Machine Learning and AI with Python", meta: "HarvardX / edX · June 2026" },
    { name: "CS50P — Introduction to Programming with Python", meta: "HarvardX / edX · June 2026" },
    { name: "HLS2X — Contract Law: From Trust to Promise to Contract", meta: "HarvardX / edX · June 2026" },
    { name: "CCNA 1 — Introduction to Networks", meta: "Cisco Networking Academy" },
    { name: "CCNA 2 — Switching, Routing, and Wireless Essentials", meta: "Cisco Networking Academy" },
    { name: "CCNP", meta: "Cisco" }
  ],

  contacts: [
    { key: "Email", value: "abderaouf.boualem21@gmail.com", href: "mailto:abderaouf.boualem21@gmail.com", icon: "mail" },
    { key: "Phone", value: "+213 540 200 728", href: "tel:+213540200728", icon: "phone" },
    { key: "GitHub", value: "github.com/raouf2103", href: "https://github.com/raouf2103", icon: "github" },
    { key: "LinkedIn", value: "in/abderaouf-boualem", href: "https://www.linkedin.com/in/abderaouf-boualem", icon: "linkedin" },
    { key: "Location", value: "Boumerdes, Algeria", href: "", icon: "pin" }
  ],

  contactEmail: "abderaouf.boualem21@gmail.com"
};

/* =========================================================
   ICONS
   ========================================================= */
const ICONS = {
  shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',
  cpu: '<rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><path d="M9 1v3M15 1v3M9 20v3M15 20v3M1 9h3M1 15h3M20 9h3M20 15h3"/>',
  network: '<rect x="9" y="2" width="6" height="6" rx="1"/><rect x="2" y="16" width="6" height="6" rx="1"/><rect x="16" y="16" width="6" height="6" rx="1"/><path d="M12 8v4M12 12H5v4M12 12h7v4"/>',
  code: '<path d="m16 18 6-6-6-6M8 6l-6 6 6 6"/>',
  layout: '<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M9 21V9"/>',
  server: '<rect x="2" y="2" width="20" height="8" rx="2"/><rect x="2" y="14" width="20" height="8" rx="2"/><path d="M6 6h.01M6 18h.01"/>',
  tools: '<path d="M14.7 6.3a4 4 0 0 0-5.4 5.4l-6 6a2 2 0 0 0 2.8 2.8l6-6a4 4 0 0 0 5.4-5.4l-2.5 2.5-2.8-2.8 2.5-2.5z"/>',
  satellite: '<path d="M13 7 9 3 5 7l4 4M17 11l4 4-4 4-4-4M8 12l-4 4v4h4l4-4M16 8l4-4"/>',
  github: '<path fill="currentColor" stroke="none" d="M12 .5C5.7.5.5 5.7.5 12c0 5.1 3.3 9.4 7.9 10.9.6.1.8-.3.8-.6v-2c-3.2.7-3.9-1.5-3.9-1.5-.5-1.3-1.3-1.7-1.3-1.7-1.1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.7-1.6-2.6-.3-5.3-1.3-5.3-5.8 0-1.3.5-2.3 1.2-3.1-.1-.3-.5-1.5.1-3.1 0 0 1-.3 3.3 1.2a11.5 11.5 0 0 1 6 0C17.3 5 18.3 5.3 18.3 5.3c.6 1.6.2 2.8.1 3.1.8.8 1.2 1.8 1.2 3.1 0 4.5-2.7 5.5-5.3 5.8.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6 4.6-1.5 7.9-5.8 7.9-10.9C23.5 5.7 18.3.5 12 .5z"/>',
  linkedin: '<path fill="currentColor" stroke="none" d="M4.98 3.5A2.5 2.5 0 1 0 5 8.5a2.5 2.5 0 0 0 0-5zM3 9h4v12H3zM10 9h3.8v1.7h.1c.5-.9 1.8-1.9 3.6-1.9 3.9 0 4.6 2.6 4.6 5.9V21h-4v-5.6c0-1.3 0-3-1.9-3s-2.1 1.4-2.1 2.9V21h-4z"/>',
  mail: '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m2 7 10 6 10-6"/>',
  phone: '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"/>',
  pin: '<path d="M21 10c0 7-9 12-9 12s-9-5-9-12a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>',
  award: '<circle cx="12" cy="8" r="6"/><path d="M15.5 13.5 17 22l-5-3-5 3 1.5-8.5"/>'
};

function svg(name, size = 18) {
  const p = ICONS[name] || ICONS.code;
  return `<svg viewBox="0 0 24 24" width="${size}" height="${size}" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${p}</svg>`;
}

/* =========================================================
   RENDER
   ========================================================= */
const $ = (s) => document.querySelector(s);
const $$ = (s) => document.querySelectorAll(s);

function renderSkills() {
  const grid = $("#skillsGrid");
  if (!grid) return;
  grid.innerHTML = SITE_DATA.skills.map((s) => `
    <article class="skill" data-reveal>
      <div class="skill__head">
        <span class="skill__icon">${svg(s.icon, 20)}</span>
        <h3 class="skill__title">${s.title}</h3>
      </div>
      <div class="skill__tags">
        ${s.tags.map((t) => `<span class="tag">${t}</span>`).join("")}
      </div>
    </article>`).join("");
}

function renderProjects() {
  const grid = $("#projectsGrid");
  if (!grid) return;
  grid.innerHTML = SITE_DATA.projects.map((p) => `
    <article class="project${p.featured ? " project--featured" : ""}" data-reveal data-tilt>
      ${p.badge ? `<span class="project__badge">${p.badge}</span>` : ""}
      <div class="project__top">
        <span class="project__icon">${svg(p.icon || "code", 22)}</span>
        <div class="project__links">
          ${p.repo ? `<a href="${p.repo}" target="_blank" rel="noopener" title="Source code">${svg("github", 17)}</a>` : ""}
          ${p.demo ? `<a href="${p.demo}" target="_blank" rel="noopener" title="Live demo">${svg("ext", 17)}</a>` : ""}
        </div>
      </div>
      <h3 class="project__name">${p.name}</h3>
      <p class="project__desc">${p.desc}</p>
      <div class="project__tags">${p.tags.map((t) => `<span class="tag">${t}</span>`).join("")}</div>
    </article>`).join("");
}

function renderTimeline(elId, items) {
  const el = $("#" + elId);
  if (!el) return;
  if (!items.length) { el.innerHTML = ""; return; }
  el.innerHTML = items.map((it) => `
    <div class="tl" data-reveal>
      <div class="tl__date">${it.date}</div>
      <div>
        <div class="tl__role">${it.role}</div>
        <div class="tl__org">${it.org}</div>
        ${it.desc ? `<p class="tl__desc">${it.desc}</p>` : ""}
        ${it.tags && it.tags.length ? `<div class="tl__tags">${it.tags.map((t) => `<span class="tag">${t}</span>`).join("")}</div>` : ""}
      </div>
    </div>`).join("");
}

function renderCerts() {
  const el = $("#certsGrid");
  if (!el) return;
  if (!SITE_DATA.certifications.length) { el.innerHTML = ""; return; }
  el.innerHTML = SITE_DATA.certifications.map((c) => `
    <div class="cert" data-reveal>
      <span class="cert__icon">${svg("award", 20)}</span>
      <div>
        <div class="cert__name">${c.name}</div>
        <div class="cert__meta">${c.meta}</div>
      </div>
    </div>`).join("");
}

function renderContacts() {
  const el = $("#contactGrid");
  if (!el) return;
  el.innerHTML = SITE_DATA.contacts.map((c) => {
    const tag = c.href ? "a" : "div";
    const attrs = c.href ? ` href="${c.href}"${c.href.startsWith("http") ? ' target="_blank" rel="noopener"' : ""}` : "";
    return `<${tag} class="contact-card"${attrs}>
      <span class="contact-card__icon">${svg(c.icon, 19)}</span>
      <span>
        <span class="contact-card__k">${c.key}</span><br/>
        <span class="contact-card__v">${c.value}</span>
      </span>
    </${tag}>`;
  }).join("");
}

/* =========================================================
   INTERACTIONS
   ========================================================= */
function initTheme() {
  const saved = localStorage.getItem("theme");
  const prefersLight = window.matchMedia("(prefers-color-scheme: light)").matches;
  document.documentElement.setAttribute("data-theme", saved || (prefersLight ? "light" : "dark"));
  $("#themeToggle")?.addEventListener("click", () => {
    const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    localStorage.setItem("theme", next);
  });
}

function initNav() {
  const nav = $("#nav");
  const links = $("#navLinks");
  const burger = $("#hamburger");

  let scrollFrame = 0;
  const updateNav = () => {
    if (scrollFrame) return;
    scrollFrame = requestAnimationFrame(() => {
      nav.classList.toggle("is-scrolled", window.scrollY > 20);
      scrollFrame = 0;
    });
  };
  window.addEventListener("scroll", updateNav, { passive: true });
  updateNav();

  burger?.addEventListener("click", () => { links.classList.toggle("is-open"); burger.classList.toggle("is-open"); });
  links?.querySelectorAll("a").forEach((a) =>
    a.addEventListener("click", () => { links.classList.remove("is-open"); burger.classList.remove("is-open"); })
  );

  const sections = $$("main section[id]");
  const navLinks = $$(".nav__link");
  const obs = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) navLinks.forEach((l) => l.classList.toggle("is-active", l.getAttribute("href") === "#" + e.target.id));
    });
  }, { rootMargin: "-45% 0px -50% 0px" });
  sections.forEach((s) => obs.observe(s));
}

function initProgress() {
  const bar = $("#scrollProgress");
  let scrollFrame = 0;
  const updateProgress = () => {
    if (scrollFrame) return;
    scrollFrame = requestAnimationFrame(() => {
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      const progress = maxScroll > 0 ? Math.max(0, Math.min(window.scrollY / maxScroll, 1)) : 0;
      bar.style.transform = `scaleX(${progress})`;
      scrollFrame = 0;
    });
  };
  window.addEventListener("scroll", updateProgress, { passive: true });
  window.addEventListener("resize", updateProgress);
  updateProgress();
}

function initCursor() {
  const dot = $("#cursorDot");
  const ring = $("#cursorRing");
  if (!dot || !ring) return;
  if (window.matchMedia("(pointer: coarse)").matches) { dot.style.display = "none"; ring.style.display = "none"; return; }

  let mx = 0, my = 0, rx = 0, ry = 0;
  document.addEventListener("mousemove", (e) => {
    mx = e.clientX; my = e.clientY;
    dot.style.transform = `translate(${mx}px, ${my}px) translate(-50%, -50%)`;
  });
  function loop() {
    rx += (mx - rx) * 0.15; ry += (my - ry) * 0.15;
    ring.style.transform = `translate(${rx}px, ${ry}px) translate(-50%, -50%)`;
    requestAnimationFrame(loop);
  }
  loop();

  const hoverables = "a, button, .btn, .project, .cert, .contact-card, .fact, .skill, .icon-btn, .nav__link, input, textarea, [data-tilt]";
  document.querySelectorAll(hoverables).forEach((el) => {
    el.addEventListener("mouseenter", () => ring.classList.add("is-hover"));
    el.addEventListener("mouseleave", () => ring.classList.remove("is-hover"));
  });
}

function initParticles() {
  const wrap = $("#particles");
  if (!wrap) return;
  const colors = ["#e8b85b", "#22d3ee", "#818cf8", "#34d399"];
  const isCompact = window.matchMedia("(pointer: coarse)").matches || window.innerWidth <= 768;
  const COUNT = isCompact ? 6 : 18;
  for (let i = 0; i < COUNT; i++) {
    const p = document.createElement("div");
    p.className = "particle";
    const size = 2 + Math.random() * 4;
    p.style.width = size + "px";
    p.style.height = size + "px";
    p.style.left = Math.random() * 100 + "%";
    p.style.background = colors[Math.floor(Math.random() * colors.length)];
    p.style.animationDuration = (10 + Math.random() * 18) + "s";
    p.style.animationDelay = (Math.random() * 15) + "s";
    wrap.appendChild(p);
  }
}

function initTilt() {
  if (window.matchMedia("(pointer: coarse)").matches) return;
  $$("[data-tilt]").forEach((el) => {
    el.addEventListener("mousemove", (e) => {
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      el.style.transform = `perspective(900px) rotateX(${-y * 6}deg) rotateY(${x * 6}deg) translateY(-4px)`;
    });
    el.addEventListener("mouseleave", () => { el.style.transform = ""; });
  });
}

let revealObserver = null;
function observeReveals() {
  const els = $$("[data-reveal]:not(.is-visible)");
  if (!revealObserver) {
    revealObserver = new IntersectionObserver((entries, o) => {
      entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("is-visible"); o.unobserve(e.target); } });
    }, { threshold: 0.1, rootMargin: "0px 0px -8% 0px" });
  }
  els.forEach((el) => revealObserver.observe(el));
}

function initForm() {
  const form = $("#contactForm");
  if (!form) return;
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const note = $("#formNote");
    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const msg = form.message.value.trim();
    if (!name || !email || !msg) { note.textContent = "Please fill in all fields."; return; }
    const subject = encodeURIComponent(`Portfolio contact from ${name}`);
    const body = encodeURIComponent(`${msg}\n\n— ${name} (${email})`);
    window.location.href = `mailto:${SITE_DATA.contactEmail}?subject=${subject}&body=${body}`;
    note.textContent = "Opening your email client…";
  });
}

function initYear() {
  const y = $("#year");
  if (y) y.textContent = new Date().getFullYear();
}

function initMobileHeroLayout() {
  const style = document.createElement("style");
  style.textContent = `
    @media (max-width: 560px) {
      .hero__grid {
        align-content: space-evenly;
        row-gap: clamp(14px, 1.8svh, 20px);
      }

      .hero__meta {
        grid-column: 1 / -1;
        grid-row: 4;
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 8px 12px;
        border-top: 1px solid var(--border);
        padding-top: 12px;
        font-size: 11px;
      }

      .hero__meta li { min-width: 0; }
      .hero__meta li:nth-child(3) {
        grid-column: 1 / -1;
        overflow-wrap: anywhere;
      }

      .portrait-card__body {
        display: flex;
        grid-column: 1 / -1;
        grid-row: 5;
        padding: 12px 14px;
        border: 1px solid var(--border);
        border-radius: 14px;
        background: var(--surface);
      }
    }

    @media (max-width: 560px) and (max-height: 720px) {
      .hero__meta,
      .portrait-card__body { display: none; }
    }
  `;
  document.head.appendChild(style);
}

document.addEventListener("DOMContentLoaded", () => {
  renderSkills();
  renderProjects();
  renderTimeline("experienceTimeline", SITE_DATA.experience);
  renderTimeline("educationTimeline", SITE_DATA.education);
  renderCerts();
  renderContacts();

  initTheme();
  initNav();
  initProgress();
  initCursor();
  initParticles();
  initTilt();
  initForm();
  initYear();
  observeReveals();
  initMobileHeroLayout();
});
