// Edit these arrays to add or update portfolio content.
const projects = [
  {
    title: "Smart-AI Drainage (SAID)",
    shortDescription: "An intelligent flood monitoring and early-warning MVP for safer, more responsive cities.",
    description: "A web-based MVP for urban pluvial flood monitoring, prediction, early warning, and evacuation routing. SAID combines a hybrid LSTM–GRU model, Agentic AI, REST APIs, and Open-Meteo data to turn weather signals into practical public-safety guidance.",
    tags: ["LSTM–GRU", "Agentic AI", "REST API", "Open-Meteo"],
    demoUrl: "https://said.yuerei.dev/",
    repoUrl: null
  },
  {
    title: "FitUnity",
    shortDescription: "A gamified fitness experience designed to make progress feel social, clear, and rewarding.",
    description: "A UI/UX prototype and set of interactive web pages for a gamified fitness application. The project explores activity tracking, motivation loops, community challenges, and approachable visual feedback through Figma and front-end development.",
    tags: ["Figma", "HTML5", "CSS3", "JavaScript"],
    demoUrl: "https://mattxander.github.io/FitUnity/",
    repoUrl: null
  },
  {
    title: "Patisseri Plain",
    shortDescription: "A database simulation app for managing structured patisserie data through common CRUD operations.",
    description: "A database simulation application for practicing structured data management. Patisseri Plain supports operations such as inserting, updating, and deleting records while demonstrating relational database design normalized to Third Normal Form (3NF).",
    tags: ["Database", "CRUD", "3NF", "Web App"],
    demoUrl: "https://patisserie.yuerei.dev/login",
    repoUrl: null
  }
];

const certificates = [
  {
    title: "AIESEC Future Leaders Program",
    issuer: "AIESEC in BINUS",
    year: "2025",
    description: "A leadership development program centered on self-awareness, communication, and collaborative problem-solving.",
    credentialUrl: null
  },
  {
    title: "AI Training Program",
    issuer: "Generation Girl × AIESEC in BINUS",
    year: "2025",
    description: "An applied artificial intelligence training program covering foundational concepts, responsible use, and practical implementation.",
    credentialUrl: null
  },
  {
    title: "Video Trailer Competition",
    issuer: "Bosconian Explorers Event",
    year: "2025",
    description: "A video trailer competition with the theme of one of the characteristics of Bosconian.",
    credentialUrl: null
  },
  {
    title: "CTF Competitor",
    issuer: "DIVER OSINT CTF 2026 × Bush Bash CTF 2026",
    year: "2026",
    description: "Competitive practice in OSINT, web security, cryptography, and analytical problem-solving through timed capture-the-flag challenges.",
    credentialUrl: null
  }
];

const contact = {
  email: "matthew.widjaja001@binus.ac.id",
  github: "https://github.com/mattxander",
  linkedin: "https://www.linkedin.com/in/matthew-alexander-widjaja-84a591368?utm_source=share_via&utm_content=profile&utm_medium=member_android"
};

const projectsGrid = document.querySelector("#projects-grid");
const certificateList = document.querySelector("#certificate-list");
const modal = document.querySelector("#detail-modal");
const modalTitle = document.querySelector("#modal-title");
const modalMeta = document.querySelector("#modal-meta");
const modalDescription = document.querySelector("#modal-description");
const modalTags = document.querySelector("#modal-tags");
const modalActions = document.querySelector("#modal-actions");

const escapeHTML = (value) => {
  const element = document.createElement("span");
  element.textContent = value;
  return element.innerHTML;
};

const tagsMarkup = (tags) => tags.map((tag) => `<span>${escapeHTML(tag)}</span>`).join("");

function renderProjects() {
  projectsGrid.innerHTML = projects.map((project, index) => `
    <article class="project-card reveal" role="button" tabindex="0" data-project-index="${index}" aria-label="View details for ${escapeHTML(project.title)}">
      <div class="card__top">
        <span class="card__number">PROJECT / ${String(index + 1).padStart(2, "0")}</span>
        <span class="card__arrow" aria-hidden="true">↗</span>
      </div>
      <h3>${escapeHTML(project.title)}</h3>
      <p>${escapeHTML(project.shortDescription)}</p>
      <div class="tags">${tagsMarkup(project.tags.slice(0, 3))}</div>
    </article>
  `).join("");
}

function renderCertificates() {
  certificateList.innerHTML = certificates.map((certificate, index) => `
    <button class="certificate reveal" type="button" data-certificate-index="${index}" aria-label="View details for ${escapeHTML(certificate.title)}">
      <span class="certificate__year">${escapeHTML(certificate.year)}</span>
      <h3>${escapeHTML(certificate.title)}</h3>
      <p class="certificate__issuer">${escapeHTML(certificate.issuer)}</p>
      <span class="certificate__arrow" aria-hidden="true">→</span>
    </button>
  `).join("");
}

function actionLink(url, label, primary = false) {
  const className = `button ${primary ? "button--primary" : "button--ghost"}`;
  if (!url) return "";
  return `<a class="${className}" href="${escapeHTML(url)}" target="_blank" rel="noopener noreferrer">${label} <span aria-hidden="true">↗</span></a>`;
}

function openProject(index) {
  const project = projects[index];
  modalMeta.textContent = `Selected project / ${String(index + 1).padStart(2, "0")}`;
  modalTitle.textContent = project.title;
  modalDescription.textContent = project.description;
  modalTags.innerHTML = tagsMarkup(project.tags);
  modalActions.innerHTML = actionLink(project.demoUrl, "Live demo", true) + actionLink(project.repoUrl, "GitHub");
  modal.showModal();
}

function openCertificate(index) {
  const certificate = certificates[index];
  modalMeta.textContent = `${certificate.year} / ${certificate.issuer}`;
  modalTitle.textContent = certificate.title;
  modalDescription.textContent = certificate.description;
  modalTags.innerHTML = "";
  modalActions.innerHTML = "";
  modal.showModal();
}

renderProjects();
renderCertificates();

// Contact placeholders remain inert until verified links are provided above.
const emailLink = document.querySelector("#email-link");
emailLink.href = `mailto:${contact.email}`;
const configureSocial = (selector, url) => {
  const link = document.querySelector(selector);
  if (url) {
    link.href = url;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
  } else {
    link.href = "#contact";
    link.title = "Profile link coming soon";
    link.addEventListener("click", (event) => event.preventDefault());
  }
};
configureSocial("#github-link", contact.github);
configureSocial("#linkedin-link", contact.linkedin);

projectsGrid.addEventListener("click", (event) => {
  const card = event.target.closest("[data-project-index]");
  if (card) openProject(Number(card.dataset.projectIndex));
});

projectsGrid.addEventListener("keydown", (event) => {
  if (event.key !== "Enter" && event.key !== " ") return;
  const card = event.target.closest("[data-project-index]");
  if (card) {
    event.preventDefault();
    openProject(Number(card.dataset.projectIndex));
  }
});

certificateList.addEventListener("click", (event) => {
  const certificate = event.target.closest("[data-certificate-index]");
  if (certificate) openCertificate(Number(certificate.dataset.certificateIndex));
});

document.querySelector(".modal__close").addEventListener("click", () => modal.close());
modal.addEventListener("click", (event) => {
  const bounds = modal.getBoundingClientRect();
  const outside = event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom;
  if (outside) modal.close();
});

// Reveal content as it enters the viewport.
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const revealItems = document.querySelectorAll(".reveal");
if (reduceMotion || !("IntersectionObserver" in window)) {
  revealItems.forEach((item) => item.classList.add("is-visible"));
} else {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-visible");
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.12 });
  revealItems.forEach((item) => revealObserver.observe(item));
}

// Header state, mobile menu, and active section links.
const header = document.querySelector("#site-header");
const navToggle = document.querySelector(".nav-toggle");
const mainNav = document.querySelector("#main-nav");
const navLinks = [...mainNav.querySelectorAll("a")];

const updateHeader = () => header.classList.toggle("scrolled", window.scrollY > 30);
updateHeader();
window.addEventListener("scroll", updateHeader, { passive: true });

navToggle.addEventListener("click", () => {
  const open = navToggle.getAttribute("aria-expanded") === "true";
  navToggle.setAttribute("aria-expanded", String(!open));
  navToggle.setAttribute("aria-label", open ? "Open navigation" : "Close navigation");
  mainNav.classList.toggle("open", !open);
});

navLinks.forEach((link) => link.addEventListener("click", () => {
  navToggle.setAttribute("aria-expanded", "false");
  navToggle.setAttribute("aria-label", "Open navigation");
  mainNav.classList.remove("open");
}));

const observedSections = navLinks.map((link) => document.querySelector(link.getAttribute("href"))).filter(Boolean);
const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    navLinks.forEach((link) => link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`));
  });
}, { rootMargin: "-35% 0px -60%", threshold: 0 });
observedSections.forEach((section) => sectionObserver.observe(section));

// Soft pointer glow on project cards.
projectsGrid.addEventListener("pointermove", (event) => {
  const card = event.target.closest(".project-card");
  if (!card) return;
  const rect = card.getBoundingClientRect();
  card.style.setProperty("--pointer-x", `${event.clientX - rect.left}px`);
  card.style.setProperty("--pointer-y", `${event.clientY - rect.top}px`);
});

// Lightweight, DPR-capped particle network with gentle mouse parallax.
function initializeNetwork() {
  if (reduceMotion) return;
  const canvas = document.querySelector("#network-canvas");
  const context = canvas.getContext("2d", { alpha: true });
  if (!context) return;

  let width = 0;
  let height = 0;
  let particles = [];
  const pointer = { x: 0, y: 0, active: false };
  const dpr = Math.min(window.devicePixelRatio || 1, 1.5);

  const createParticles = () => {
    const count = Math.min(72, Math.max(30, Math.floor((width * height) / 24000)));
    particles = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - .5) * .12,
      vy: (Math.random() - .5) * .12,
      radius: Math.random() * .8 + .35
    }));
  };

  const resize = () => {
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    context.setTransform(dpr, 0, 0, dpr, 0, 0);
    createParticles();
  };

  const draw = () => {
    context.clearRect(0, 0, width, height);
    const offsetX = pointer.active ? (pointer.x / width - .5) * 10 : 0;
    const offsetY = pointer.active ? (pointer.y / height - .5) * 10 : 0;

    particles.forEach((particle, index) => {
      particle.x += particle.vx;
      particle.y += particle.vy;
      if (particle.x < -10) particle.x = width + 10;
      if (particle.x > width + 10) particle.x = -10;
      if (particle.y < -10) particle.y = height + 10;
      if (particle.y > height + 10) particle.y = -10;

      const x = particle.x + offsetX;
      const y = particle.y + offsetY;
      context.beginPath();
      context.arc(x, y, particle.radius, 0, Math.PI * 2);
      context.fillStyle = "rgba(150, 220, 232, .42)";
      context.fill();

      for (let next = index + 1; next < particles.length; next += 1) {
        const other = particles[next];
        const distance = Math.hypot(particle.x - other.x, particle.y - other.y);
        if (distance > 125) continue;
        context.beginPath();
        context.moveTo(x, y);
        context.lineTo(other.x + offsetX, other.y + offsetY);
        context.strokeStyle = `rgba(93, 153, 177, ${.1 * (1 - distance / 125)})`;
        context.lineWidth = .6;
        context.stroke();
      }
    });
    requestAnimationFrame(draw);
  };

  window.addEventListener("resize", resize, { passive: true });
  window.addEventListener("pointermove", (event) => {
    pointer.x = event.clientX;
    pointer.y = event.clientY;
    pointer.active = true;
  }, { passive: true });
  document.addEventListener("mouseleave", () => { pointer.active = false; });
  resize();
  draw();
}

initializeNetwork();
document.querySelector("#current-year").textContent = new Date().getFullYear();
