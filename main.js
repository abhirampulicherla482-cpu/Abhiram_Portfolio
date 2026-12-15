(function () {
  "use strict";

  const data = window.PORTFOLIO;
  const $ = (sel) => document.querySelector(sel);

  // Escape text before putting it into HTML
  const esc = (s) =>
    String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  const p = data.profile;

  // ---------- Profile ----------
  $("#brand-mark").textContent = p.initials;
  $("#brand-name").textContent = p.name;
  $("#open-to").textContent = p.openTo;
  $("#hero-name").textContent = p.name;
  $("#hero-role").textContent = p.role;
  $("#hero-tagline").textContent = p.tagline;

  ["#nav-github", "#hero-github", "#contact-github"].forEach((id) => ($(id).href = p.github));
  ["#hero-linkedin", "#contact-linkedin"].forEach((id) => ($(id).href = p.linkedin));
  $("#contact-email").href = "mailto:" + p.email;
  $("#contact-email-text").textContent = p.email;
  $("#footer-name").textContent = "© " + new Date().getFullYear() + " " + p.name;
  $("#footer-year").textContent = "Built with HTML, CSS & JS";

  // ---------- At a glance ----------
  const glance = [
    ["Studying", data.education.degree.replace("B.Tech, ", "B.Tech ") + ", " + data.education.period],
    ["Research", data.experience[0].role.split(" — ")[0] + ", " + data.experience[0].org],
    ["Focus", "Verilog RTL · Embedded · 5G IoT"],
    [
      "Projects",
      data.projects.length +
        " projects, " +
        data.projects.filter((pr) => pr.links.some((l) => l.url.includes("github.com"))).length +
        " open-source on GitHub",
    ],
  ];
  $("#glance").innerHTML = glance
    .map(([k, v]) => `<div class="glance-row"><dt class="mono">${esc(k)}</dt><dd>${esc(v)}</dd></div>`)
    .join("");

  // ---------- Focus ----------
  $("#focus-grid").innerHTML = data.focus
    .map(
      (f, i) => `
      <article class="card focus-card">
        <span class="focus-num mono">0${i + 1}</span>
        <h3 class="card-title">${esc(f.title)}</h3>
        <p>${esc(f.text)}</p>
      </article>`
    )
    .join("");

  // ---------- Experience ----------
  $("#timeline").innerHTML = data.experience
    .map(
      (e) => `
      <article class="timeline-item">
        <div class="timeline-marker" aria-hidden="true"></div>
        <div class="card timeline-card">
          <div class="timeline-top">
            <div>
              <h3 class="card-title">${esc(e.role)}</h3>
              <p class="timeline-org">${esc(e.org)}</p>
            </div>
            <span class="period mono">${esc(e.period)}</span>
          </div>
          <p class="muted">${esc(e.meta)}</p>
          <ul class="bullets">${e.bullets.map((b) => `<li>${esc(b)}</li>`).join("")}</ul>
          <div class="link-row">
            ${e.links
              .map((l) => `<a class="text-link" href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.label)} ↗</a>`)
              .join("")}
          </div>
        </div>
      </article>`
    )
    .join("");

  // ---------- Projects ----------
  let activeFilter = "All";

  const linkButtons = (links, small) =>
    links
      .map(
        (l) =>
          `<a class="btn ${l.primary ? "btn-primary" : "btn-outline"} ${small ? "btn-small" : ""}" href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.label)}</a>`
      )
      .join("");

  function renderFilters() {
    $("#filters").innerHTML = data.categories
      .map(
        (c) =>
          `<button class="filter ${c === activeFilter ? "active" : ""}" role="tab" aria-selected="${c === activeFilter}" data-filter="${esc(c)}">${esc(c)}</button>`
      )
      .join("");
  }

  function renderProjects() {
    const list = data.projects.filter((pr) => activeFilter === "All" || pr.categories.includes(activeFilter));
    $("#projects-grid").innerHTML = list
      .map(
        (pr) => `
        <article class="card project-card ${pr.featured ? "featured" : ""}" data-id="${esc(pr.id)}" tabindex="0" aria-label="${esc(pr.title)} — open details">
          ${pr.image ? `<div class="project-media"><img src="${esc(pr.image)}" alt="${esc(pr.imageAlt || "")}" loading="${pr.featured ? "eager" : "lazy"}" /></div>` : ""}
          <div class="project-body">
            <div class="project-meta">
              <span class="badge mono">${esc(pr.badge)}</span>
              ${pr.featured ? `<span class="badge badge-accent mono">Featured</span>` : ""}
            </div>
            <h3 class="project-title">${esc(pr.title)}</h3>
            <p class="project-summary">${esc(pr.summary)}</p>
            <ul class="tags">${pr.tags.map((t) => `<li>${esc(t)}</li>`).join("")}</ul>
            <div class="project-actions">
              ${linkButtons(pr.links, true)}
              <button class="btn btn-ghost btn-small details-btn" data-id="${esc(pr.id)}">Details</button>
            </div>
          </div>
        </article>`
      )
      .join("");
  }

  $("#filters").addEventListener("click", (e) => {
    const btn = e.target.closest("[data-filter]");
    if (!btn) return;
    activeFilter = btn.dataset.filter;
    renderFilters();
    renderProjects();
  });

  // Open details when clicking a card (but not its links)
  const grid = $("#projects-grid");
  grid.addEventListener("click", (e) => {
    if (e.target.closest("a")) return;
    const card = e.target.closest("[data-id]");
    if (card) openModal(card.dataset.id);
  });
  grid.addEventListener("keydown", (e) => {
    if (e.key === "Enter" && e.target.classList.contains("project-card")) openModal(e.target.dataset.id);
  });

  // ---------- Modal ----------
  const modal = $("#modal");
  function openModal(id) {
    const pr = data.projects.find((x) => x.id === id);
    if (!pr) return;
    const d = pr.details;
    $("#modal-content").innerHTML = `
      <span class="badge mono">${esc(pr.badge)}</span>
      <h3 class="modal-title" id="modal-title">${esc(pr.title)}</h3>
      <p class="modal-overview">${esc(d.overview)}</p>
      ${d.image ? `<figure class="modal-figure"><img src="${esc(d.image)}" alt="${esc(d.imageAlt || "")}" /><figcaption class="muted">${esc(d.imageAlt || "")}</figcaption></figure>` : ""}
      <h4 class="modal-sub mono">Highlights</h4>
      <ul class="bullets">${d.highlights.map((h) => `<li>${esc(h)}</li>`).join("")}</ul>
      <ul class="tags">${pr.tags.map((t) => `<li>${esc(t)}</li>`).join("")}</ul>
      ${pr.links.length ? `<div class="project-actions">${linkButtons(pr.links, false)}</div>` : ""}
    `;
    if (typeof modal.showModal === "function") modal.showModal();
    else modal.setAttribute("open", "");
    document.body.classList.add("no-scroll");
  }
  function closeModal() {
    if (typeof modal.close === "function") modal.close();
    else modal.removeAttribute("open");
  }
  $("#modal-close").addEventListener("click", closeModal);
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });
  modal.addEventListener("close", () => document.body.classList.remove("no-scroll"));

  // ---------- Skills ----------
  $("#skills-grid").innerHTML = data.skills
    .map(
      (s) => `
      <article class="card skill-card">
        <h3 class="card-title">${esc(s.group)}</h3>
        <ul class="tags">${s.items.map((i) => `<li>${esc(i)}</li>`).join("")}</ul>
      </article>`
    )
    .join("");

  // ---------- Education ----------
  const ed = data.education;
  $("#edu-card").innerHTML = `
    <h3 class="card-title">${esc(ed.degree)}</h3>
    <p class="timeline-org">${esc(ed.school)}</p>
    <div class="edu-meta">
      <span class="period mono">${esc(ed.period)}</span>
      <span class="period mono">${esc(ed.score)}</span>
    </div>`;
  $("#cert-list").innerHTML = data.certifications
    .map((c) => `<li><span>${esc(c.title)}</span><span class="muted">${esc(c.by)}</span></li>`)
    .join("");

  // ---------- Copy email ----------
  const toast = $("#toast");
  function showToast(msg) {
    toast.textContent = msg;
    toast.classList.add("show");
    clearTimeout(showToast.t);
    showToast.t = setTimeout(() => toast.classList.remove("show"), 2200);
  }
  $("#copy-email").addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(p.email);
      showToast("Email copied");
    } catch (err) {
      showToast(p.email);
    }
  });

  // ---------- Mobile menu ----------
  const toggle = $("#menu-toggle");
  const nav = $("#nav");
  toggle.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(open));
  });
  $("#nav-links").addEventListener("click", (e) => {
    if (e.target.closest("a")) {
      nav.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
    }
  });

  // Nav shadow on scroll
  const onScroll = () => nav.classList.toggle("scrolled", window.scrollY > 8);
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // Reveal on scroll
  const revealables = document.querySelectorAll(".section-head, .card, .timeline-item");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((en) => {
          if (en.isIntersecting) {
            en.target.classList.add("in");
            io.unobserve(en.target);
          }
        }),
      { threshold: 0.08 }
    );
    revealables.forEach((el) => {
      el.classList.add("reveal");
      io.observe(el);
    });
  }

  renderFilters();
  renderProjects();
})();
