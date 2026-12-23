(function () {
  const root = document.body.dataset.root || "./";
  const P = window.PROJECTS.filter(p => !p.hidden), S = window.SITE;
  const yr = p => parseInt(p.year, 10) || 0;
  P.sort((a, b) => yr(b) - yr(a));
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const $ = (sel, el = document) => el.querySelector(sel);

  // Theme
  const saved = localStorage.getItem("theme");
  if (saved) document.documentElement.dataset.theme = saved;
  const isDark = () => (document.documentElement.dataset.theme || (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light")) === "dark";

  // Header / footer
  const page = document.body.dataset.page;
  const navItem = (id, href, label) => `<a href="${root}${href}"${page === id ? ' aria-current="page"' : ""}>${label}</a>`;
  $("#site-header").innerHTML = `
    <div class="wrap nav">
      <a class="brand" href="${root}index.html"></a>
      <nav>
        ${navItem("about", "index.html", "About")}
        ${navItem("projects", "projects.html", "Projects")}
        ${navItem("resume", "resume.html", "Resume")}
        <button id="theme" aria-label="Toggle dark mode">${isDark() ? "☀" : "☾"}</button>
      </nav>
    </div>`;
  $("#site-footer").innerHTML = `
    <div class="wrap foot">
      <span>© ${new Date().getFullYear()} ${S.name}</span>
      <span><a href="${S.github}">GitHub</a> · <a href="${S.linkedin}">LinkedIn</a> · <a href="${root}resume.pdf">Resume</a></span>
    </div>`;
  $("#theme").onclick = e => {
    const next = isDark() ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    localStorage.setItem("theme", next);
    e.currentTarget.textContent = next === "dark" ? "☀" : "☾";
  };

  const card = p => `
    <a class="card" href="${root}projects/${p.slug}.html" data-cat="${p.category}">
      <span class="meta">${esc(p.year)}</span>
      <h3>${esc(p.title)}</h3>
      <p>${esc(p.summary)}</p>
      <span class="tags">${p.tags.map(t => `<span>${esc(t)}</span>`).join("")}</span>
    </a>`;

  const featured = $("#featured");
  if (featured) featured.innerHTML = P.filter(p => p.featured !== false).map(card).join("");

  const grid = $("#grid");
  if (grid) {
    grid.innerHTML = P.map(card).join("");
    document.querySelectorAll("[data-filter]").forEach(btn => btn.onclick = () => {
      document.querySelectorAll("[data-filter]").forEach(b => b.setAttribute("aria-pressed", b === btn));
      const f = btn.dataset.filter;
      grid.querySelectorAll(".card").forEach(c => c.hidden = f !== "all" && c.dataset.cat !== f);
    });
  }

  // Project page
  const slug = document.body.dataset.slug;
  const el = $("#project");
  if (slug && el) {
    const i = P.findIndex(p => p.slug === slug), p = P[i];
    document.title = `${p.title} · ${S.name}`;
    const gallery = (imgs, phone) => `<div class="gallery${phone ? " phone" : ""}">${imgs.map(u => `<a href="${u}" target="_blank" rel="noopener"><img src="${u}" alt="${esc(p.title)} screenshot" loading="lazy"></a>`).join("")}</div>`;
    const prev = P[(i + P.length - 1) % P.length], next = P[(i + 1) % P.length];
    el.innerHTML = `
      <a class="back" href="${root}projects.html">← All projects</a>
      <p class="meta">${esc(p.year)} · ${esc(p.context)}</p>
      <h1>${esc(p.title)}</h1>
      <span class="tags">${p.tags.map(t => `<span>${esc(t)}</span>`).join("")}</span>
      <div class="project-cols">
        <div>
          <h2>Overview</h2>
          ${p.overview.map(t => `<p>${esc(t)}</p>`).join("")}
          ${p.note ? `<p class="callout">${esc(p.note)}</p>` : ""}
          ${(p.images || []).length ? `<h2>Screenshots</h2>${gallery(p.images)}` : ""}
          ${(p.galleries || []).map(g => `<h2>${esc(g.title)}</h2>${gallery(g.images, g.phone)}`).join("")}
          ${(p.samples || []).length ? `<h2>Code samples</h2>${p.samples.map(s => `
            <details class="sample" data-file="${s.file}" data-lang="${s.lang}">
              <summary><code>${s.file}</code><span>${esc(s.note)}</span></summary>
              <div class="code"><button class="copy">Copy</button><pre><code>Loading…</code></pre></div>
            </details>`).join("")}` : ""}
        </div>
        <aside>
          <h2 class="label">Links</h2>
          <div class="actions">${p.links.map(l => `<a class="btn${l.primary ? " primary" : ""}" href="${l.url}" target="_blank" rel="noopener">${esc(l.label)}</a>`).join("")}</div>
          <h2 class="label">${p.team.length > 1 ? "Team" : "Role"}</h2>
          <p>${p.team.map(esc).join("<br>")}</p>
        </aside>
      </div>
      <nav class="pager">
        <a href="${root}projects/${prev.slug}.html"><small>Previous</small>${esc(prev.title)}</a>
        <a href="${root}projects/${next.slug}.html"><small>Next</small>${esc(next.title)}</a>
      </nav>`;

    el.querySelectorAll(".sample").forEach(d => d.addEventListener("toggle", async () => {
      if (!d.open || d.dataset.loaded) return;
      d.dataset.loaded = "1";
      const code = $("code", $(".code", d));
      try {
        const key = `${slug}/${d.dataset.file}`;
        if (window.SAMPLES && key in window.SAMPLES) {
          code.textContent = window.SAMPLES[key];
        } else {
          const r = await fetch(`${root}${key}`);
          if (!r.ok) throw new Error(r.status);
          code.textContent = await r.text();
        }
        code.className = "language-" + d.dataset.lang;
        if (window.hljs) hljs.highlightElement(code);
      } catch (e) {
        code.textContent = "Could not load this file.";
      }
    }));
    el.querySelectorAll(".copy").forEach(b => b.onclick = () => {
      navigator.clipboard.writeText($("code", b.parentElement).textContent);
      b.textContent = "Copied";
      setTimeout(() => (b.textContent = "Copy"), 1500);
    });
  }

  // Fade-in
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }));
  document.querySelectorAll(".reveal, .card").forEach(n => io.observe(n));
})();
