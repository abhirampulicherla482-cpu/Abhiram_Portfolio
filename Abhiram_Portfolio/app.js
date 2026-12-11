(function () {
  "use strict";

  const data = window.PORTFOLIO_DATA;
  if (!data) return;

  const escapeHtml = (str) =>
    String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");

  const ICONS = {
    cpu: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><path d="M9 1v3M15 1v3M9 20v3M15 20v3M20 9h3M20 14h3M1 9h3M1 14h3"/></svg>',
    terminal: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><polyline points="4 17 10 11 4 5"/><line x1="12" y1="19" x2="20" y2="19"/></svg>',
    layout: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><line x1="3" y1="9" x2="21" y2="9"/><line x1="9" y1="21" x2="9" y2="9"/></svg>',
    wrench: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg>',
  };

  /* 1. Hydrate Profile & Links */
  const setText = (id, value) => {
    const el = document.getElementById(id);
    if (el) el.textContent = value;
  };

  setText("hero-badge-text", data.profile.badge);
  setText("hero-name-text", data.profile.name);
  setText("hero-subtitle", data.profile.subtitle);
  setText("hero-bio", data.profile.bio);
  setText("footer-name", data.profile.name);

  const navGithub = document.getElementById("nav-github");
  if (navGithub) navGithub.href = data.profile.githubUrl;

  const contactGithub = document.getElementById("contact-github");
  if (contactGithub) contactGithub.href = data.profile.githubUrl;

  const contactLinkedin = document.getElementById("contact-linkedin");
  if (contactLinkedin) contactLinkedin.href = data.profile.linkedinUrl;

  const emailDisplay = document.getElementById("contact-email-label");
  if (emailDisplay) emailDisplay.textContent = data.profile.email;

  /* 2. Render Marquee (duplicated for seamless loop) */
  const marqueeTrack = document.getElementById("marquee-track");
  if (marqueeTrack) {
    const items = [...data.marquee, ...data.marquee];
    marqueeTrack.innerHTML = items
      .map((item) => `<span class="marquee-item">${escapeHtml(item)}</span>`)
      .join("");
  }

  /* 3. Render Featured Spotlight */
  const featuredContainer = document.getElementById("featured-card");
  if (featuredContainer && data.featured) {
    const f = data.featured;
    featuredContainer.innerHTML = `
      <div>
        <div class="featured-label">
          <span class="status-dot" aria-hidden="true"></span>
          <span>${escapeHtml(f.label)}</span>
        </div>
        <h3 class="featured-title">${escapeHtml(f.title)}</h3>
        <p class="featured-summary">${escapeHtml(f.summary)}</p>
        <ul class="featured-points">
          ${f.points.map((pt) => `<li>${escapeHtml(pt)}</li>`).join("")}
        </ul>
        <div class="tag-row">
          ${f.tags.map((tag) => `<span class="tag">${escapeHtml(tag)}</span>`).join("")}
        </div>
        <div class="featured-actions">
          <button type="button" class="btn btn-primary" data-open-project="${escapeHtml(f.projectId)}">
            Inspect Architecture
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="7" y1="17" x2="17" y2="7"/><polyline points="7 7 17 7 17 17"/></svg>
          </button>
          <a href="../5G_Smart_RFID_Vehicle_Access_Control/dashboard/rfid.html" class="btn btn-secondary">
            Open Live Gate UI
          </a>
        </div>
      </div>
      <div class="architecture-stack">
        ${f.architecture
          .map(
            (layer) => `
          <div class="arch-layer">
            <div class="arch-layer-title">${escapeHtml(layer.title)}</div>
            <div class="arch-layer-desc">${escapeHtml(layer.desc)}</div>
          </div>
        `
          )
          .join("")}
      </div>
    `;
  }

  /* 4. Render Experience Timeline */
  const expTimeline = document.getElementById("experience-timeline");
  if (expTimeline) {
    expTimeline.innerHTML = data.experience
      .map(
        (exp) => `
      <article class="card exp-card reveal">
        <div class="exp-top">
          <div>
            <h3 class="exp-role">${escapeHtml(exp.role)}</h3>
            <p class="exp-org">${escapeHtml(exp.org)}</p>
          </div>
          <span class="exp-meta">${escapeHtml(exp.meta)}</span>
        </div>
        <ul class="exp-bullets">
          ${exp.bullets.map((b) => `<li>${escapeHtml(b)}</li>`).join("")}
        </ul>
      </article>
    `
      )
      .join("");
  }

  /* 5. Render Project Filters & Grid */
  let activeCategory = "All";
  const filterBar = document.getElementById("project-filters");
  const projectsGrid = document.getElementById("projects-grid");

  const renderFilters = () => {
    if (!filterBar) return;
    filterBar.innerHTML = data.categories
      .map(
        (cat) => `
      <button
        type="button"
        class="filter-pill ${cat === activeCategory ? "active" : ""}"
        data-category="${escapeHtml(cat)}"
      >${escapeHtml(cat)}</button>
    `
      )
      .join("");
  };

  const renderProjects = () => {
    if (!projectsGrid) return;
    const filtered =
      activeCategory === "All"
        ? data.projects
        : data.projects.filter((p) => p.category === activeCategory);

    projectsGrid.innerHTML = filtered
      .map(
        (project) => `
      <article class="card project-card" tabindex="0" role="button" data-open-project="${escapeHtml(project.id)}" aria-label="View details for ${escapeHtml(project.title)}">
        <div>
          <div class="project-top">
            <span class="project-category">${escapeHtml(project.category)}</span>
            <span class="project-year">${escapeHtml(project.year)}</span>
          </div>
          <h3 class="project-title">${escapeHtml(project.title)}</h3>
          <p class="project-desc">${escapeHtml(project.shortDesc)}</p>
        </div>
        <div>
          <div class="tag-row" style="margin-bottom: 16px;">
            ${project.tags.map((t) => `<span class="tag">${escapeHtml(t)}</span>`).join("")}
          </div>
          <div class="project-links">
            <span class="text-link">
              View Details
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="7" y1="17" x2="17" y2="7"/><polyline points="7 7 17 7 17 17"/></svg>
            </span>
            <a href="${escapeHtml(project.repoUrl)}" class="text-link" onclick="event.stopPropagation()" target="${project.repoUrl.startsWith("http") ? "_blank" : "_self"}" rel="noopener noreferrer">
              ${escapeHtml(project.repoLabel)}
            </a>
          </div>
        </div>
      </article>
    `
      )
      .join("");
  };

  if (filterBar) {
    filterBar.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-category]");
      if (!btn) return;
      activeCategory = btn.getAttribute("data-category");
      renderFilters();
      renderProjects();
    });
  }

  renderFilters();
  renderProjects();

  /* 6. Render Skills */
  const skillsGrid = document.getElementById("skills-grid");
  if (skillsGrid) {
    skillsGrid.innerHTML = data.skills
      .map(
        (group) => `
      <article class="card skill-group reveal">
        <div class="skill-group-header">
          <span class="skill-icon" aria-hidden="true">${ICONS[group.icon] || ICONS.cpu}</span>
          <h3>${escapeHtml(group.group)}</h3>
        </div>
        <div class="tag-row">
          ${group.items.map((item) => `<span class="tag">${escapeHtml(item)}</span>`).join("")}
        </div>
      </article>
    `
      )
      .join("");
  }

  /* 7. Project Details Modal */
  const modalBackdrop = document.getElementById("project-modal");
  const modalBody = document.getElementById("modal-body");
  const modalCloseBtn = document.getElementById("modal-close");

  const openModal = (projectId) => {
    const project = data.projects.find((p) => p.id === projectId);
    if (!project || !modalBackdrop || !modalBody) return;

    modalBody.innerHTML = `
      <div class="modal-header">
        <div>
          <div style="display:flex;align-items:center;gap:10px;margin-bottom:10px;">
            <span class="project-category">${escapeHtml(project.category)}</span>
            <span class="project-year">${escapeHtml(project.year)}</span>
          </div>
          <h3 class="featured-title" style="margin-bottom:0;">${escapeHtml(project.title)}</h3>
        </div>
      </div>
      <p class="modal-subtitle">${escapeHtml(project.details.overview)}</p>
      <div class="tag-row">
        ${project.tags.map((t) => `<span class="tag">${escapeHtml(t)}</span>`).join("")}
      </div>
      <div class="modal-section-title">Key Highlights</div>
      <ul class="modal-list">
        ${project.details.highlights.map((h) => `<li>${escapeHtml(h)}</li>`).join("")}
      </ul>
      <div class="modal-section-title">System Files & Architecture</div>
      <ul class="modal-list">
        ${project.details.architecture.map((a) => `<li>${escapeHtml(a)}</li>`).join("")}
      </ul>
      <div class="featured-actions" style="margin-top:24px;">
        <a href="${escapeHtml(project.repoUrl)}" class="btn btn-primary" target="${project.repoUrl.startsWith("http") ? "_blank" : "_self"}" rel="noopener noreferrer">
          ${escapeHtml(project.repoLabel)}
        </a>
        ${
          project.id === "5g-rfid-access"
            ? '<a href="../5G_Smart_RFID_Vehicle_Access_Control/dashboard/rfid.html" class="btn btn-secondary">Open Gate Monitor Dashboard</a>'
            : ""
        }
      </div>
    `;

    modalBackdrop.classList.add("open");
    modalBackdrop.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    if (modalCloseBtn) modalCloseBtn.focus();
  };

  const closeModal = () => {
    if (!modalBackdrop) return;
    modalBackdrop.classList.remove("open");
    modalBackdrop.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  };

  document.addEventListener("click", (e) => {
    const trigger = e.target.closest("[data-open-project]");
    if (trigger) {
      openModal(trigger.getAttribute("data-open-project"));
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeModal();
    if (e.key === "Enter") {
      const card = document.activeElement?.closest("[data-open-project]");
      if (card && card.tagName !== "BUTTON") {
        openModal(card.getAttribute("data-open-project"));
      }
    }
  });

  if (modalCloseBtn) modalCloseBtn.addEventListener("click", closeModal);
  if (modalBackdrop) {
    modalBackdrop.addEventListener("click", (e) => {
      if (e.target === modalBackdrop) closeModal();
    });
  }

  /* 8. Copy Email & Toast Notification */
  const toastEl = document.getElementById("toast");
  const copyBtn = document.getElementById("copy-email-btn");
  let toastTimer = null;

  const showToast = (msg) => {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("show"), 2200);
  };

  if (copyBtn) {
    copyBtn.addEventListener("click", async () => {
      const email = data.profile.email;
      try {
        await navigator.clipboard.writeText(email);
        showToast(`Copied ${email}`);
      } catch {
        showToast(email);
      }
    });
  }

  /* 9. Scroll-Spy Navigation & Reveal Animations */
  const navLinks = Array.from(document.querySelectorAll(".nav-link[data-section]"));
  const sections = navLinks
    .map((link) => document.getElementById(link.getAttribute("data-section")))
    .filter(Boolean);

  const updateActiveNav = () => {
    const scrollPos = window.scrollY + 180;
    let currentId = sections[0]?.id || "home";
    for (const sec of sections) {
      if (sec.offsetTop <= scrollPos) {
        currentId = sec.id;
      }
    }
    for (const link of navLinks) {
      link.classList.toggle("active", link.getAttribute("data-section") === currentId);
    }
  };

  window.addEventListener("scroll", updateActiveNav, { passive: true });
  updateActiveNav();

  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("visible"));
  }
})();
