export function setTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("theme", theme);
  }
  
  export function getSavedTheme() {
    return localStorage.getItem("theme") || "light";
  }
  
  export function renderSkills(skills, container) {
    container.innerHTML = "";
    skills.forEach((skill) => {
      const badge = document.createElement("span");
      badge.className = "badge rounded-pill badge-skill px-3 py-2";
      badge.textContent = skill;
      container.appendChild(badge);
    });
  }
  
  export function renderList(items, container) {
    container.innerHTML = "";
    items.forEach((item) => {
      const li = document.createElement("li");
      li.textContent = item;
      container.appendChild(li);
    });
  }
  
  export function renderProjects(projects, container) {
    container.innerHTML = "";
  
    projects.forEach((p) => {
      const col = document.createElement("div");
      col.className = "col-md-6 col-lg-4";
  
      const tagHtml = p.tags
        .map((t) => `<span class="badge text-bg-secondary">${t}</span>`)
        .join("");
  
      col.innerHTML = `
        <article class="card h-100 border">
          <div class="card-body">
            <h3 class="h5 card-title">${p.title}</h3>
            <p class="card-text">${p.desc}</p>
            <div class="d-flex flex-wrap gap-2">${tagHtml}</div>
          </div>
        </article>
      `;
  
      container.appendChild(col);
    });
  }
  