const projectGrid = document.querySelector("#project-grid");
const modal = document.querySelector("#project-modal");
const modalContent = document.querySelector("#modal-content");
const filterButtons = [...document.querySelectorAll(".filter-button")];

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function projectCard(project, index) {
  const number = String(index + 1).padStart(2, "0");
  const tech = project.technologies.slice(0, 3).join(" · ");

  return `
    <article class="project-card reveal" data-category="${escapeHtml(project.category)}">
      <button class="project-open" type="button" data-project-index="${index}" aria-label="Lihat detail ${escapeHtml(project.name)}">
        <div class="project-image ${project.placeholder ? "project-placeholder" : ""}">
          ${project.image
            ? `<img src="${escapeHtml(project.image)}" alt="Tampilan proyek ${escapeHtml(project.name)}" loading="lazy" />`
            : `<div class="placeholder-art" aria-hidden="true"><span>${number}</span><strong>Project</strong></div>`}
          <span class="project-arrow" aria-hidden="true">↗</span>
        </div>
        <div class="project-info">
          <div>
            <p>${escapeHtml(project.category)}</p>
            <h3>${escapeHtml(project.name)}</h3>
          </div>
          <p class="project-description">${escapeHtml(project.description)}</p>
          <p class="project-tech">${escapeHtml(tech)}</p>
        </div>
      </button>
    </article>
  `;
}

function renderProjects(filter = "All") {
  const filtered = filter === "All"
    ? PROJECTS
    : PROJECTS.filter((project) => project.category === filter);

  projectGrid.innerHTML = filtered.length
    ? filtered.map((project) => projectCard(project, PROJECTS.indexOf(project))).join("")
    : `<div class="empty-state"><p>Belum ada proyek pada kategori ini.</p></div>`;

  observeReveal();

  document.querySelectorAll(".project-open").forEach((button) => {
    button.addEventListener("click", () => openProject(Number(button.dataset.projectIndex)));
  });
}

function openProject(index) {
  const project = PROJECTS[index];
  if (!project) return;

  const featureItems = project.features.map((item) => `<li>${escapeHtml(item)}</li>`).join("");
  const techItems = project.technologies.map((item) => `<span>${escapeHtml(item)}</span>`).join("");
  const liveLink = project.liveUrl
    ? `<a class="button button-primary" href="${escapeHtml(project.liveUrl)}" target="_blank" rel="noopener noreferrer">Live Demo <span aria-hidden="true">↗</span></a>`
    : `<span class="button button-primary unavailable" aria-disabled="true">Live Demo — Segera</span>`;
  const repoLink = project.repoUrl
    ? `<a class="button button-secondary" href="${escapeHtml(project.repoUrl)}" target="_blank" rel="noopener noreferrer">GitHub <span aria-hidden="true">↗</span></a>`
    : `<span class="button button-secondary unavailable" aria-disabled="true">GitHub — Segera</span>`;

  modalContent.innerHTML = `
    <p class="modal-category">${escapeHtml(project.category)}</p>
    <h2 id="modal-title">${escapeHtml(project.name)}</h2>
    <p class="modal-description">${escapeHtml(project.description)}</p>
    <div class="modal-details">
      <div><h3>Tujuan</h3><p>${escapeHtml(project.purpose)}</p></div>
      <div><h3>Masalah</h3><p>${escapeHtml(project.problem)}</p></div>
      <div><h3>Fitur utama</h3><ul>${featureItems}</ul></div>
      <div><h3>Tantangan</h3><p>${escapeHtml(project.challenges)}</p></div>
    </div>
    <div class="modal-tech"><h3>Teknologi</h3><div>${techItems}</div></div>
    <div class="modal-actions">${liveLink}${repoLink}</div>
  `;

  modal.showModal();
  document.body.classList.add("modal-open");
}

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    filterButtons.forEach((item) => {
      item.classList.remove("active");
      item.setAttribute("aria-pressed", "false");
    });
    button.classList.add("active");
    button.setAttribute("aria-pressed", "true");
    renderProjects(button.dataset.filter);
  });
});

document.querySelector(".modal-close").addEventListener("click", () => modal.close());
modal.addEventListener("click", (event) => {
  if (event.target === modal) modal.close();
});
modal.addEventListener("close", () => document.body.classList.remove("modal-open"));

const navToggle = document.querySelector(".nav-toggle");
const navMenu = document.querySelector("#nav-menu");
navToggle.addEventListener("click", () => {
  const isOpen = navToggle.getAttribute("aria-expanded") === "true";
  navToggle.setAttribute("aria-expanded", String(!isOpen));
  navToggle.setAttribute("aria-label", isOpen ? "Buka navigasi" : "Tutup navigasi");
  navMenu.classList.toggle("open", !isOpen);
  document.body.classList.toggle("menu-open", !isOpen);
});

navMenu.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navToggle.setAttribute("aria-expanded", "false");
    navToggle.setAttribute("aria-label", "Buka navigasi");
    navMenu.classList.remove("open");
    document.body.classList.remove("menu-open");
  });
});

const backToTop = document.querySelector(".back-to-top");
window.addEventListener("scroll", () => {
  backToTop.classList.toggle("visible", window.scrollY > 600);
}, { passive: true });
backToTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

document.querySelector("#current-year").textContent = new Date().getFullYear();

const revealObserver = "IntersectionObserver" in window
  ? new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 })
  : null;

function observeReveal() {
  document.querySelectorAll(".reveal:not(.visible)").forEach((element) => {
    if (revealObserver) revealObserver.observe(element);
    else element.classList.add("visible");
  });
}

renderProjects();
observeReveal();
