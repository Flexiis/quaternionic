/* ============ EDIT YOUR PROJECTS HERE ============
   featured  true = big card in "Selected work", false = row in "More projects"
   image     path relative to this file ("" = no image)
   stats     big numbers shown in the detail panel (optional)
   links     e.g. [["GitHub", "https://github.com/..."], ["Demo", "https://..."]] (optional)
   Panel order and ← → navigation follow this list. */
const PROJECTS = [
  {
    id: "igt", featured: true,
    title: "Image Guided Therapy System",
    cardMeta: "Philips N.V. · 2022",
    meta: "Philips N.V. · Innovation · Best · 2022",
    summary: "First physical mockup of Philips' next-generation IGT system — used to secure early-stage funding.",
    tags: ["SolidWorks", "MATLAB", "FEM"],
    image: "pictures/Philips_IGT-System.jpg",
    facts: { Role: "Engineer, internship", Tools: "SolidWorks, MATLAB, FEM" },
    sections: [
      ["Context", "Philips' innovation department needed a first physical mockup of its next-generation Image Guided Therapy system — something stakeholders could see and judge before committing budget."],
      ["What I did", "Led the CAD assembly in SolidWorks and ran the MATLAB simulations. Used FEM to optimise the structure for manufacturability, and chose cost-effective parts wherever the loads allowed."],
      ["Result", "A working prototype that was used to secure early-stage stakeholder funding."]
    ]
  },
  {
    id: "gas-recycler", featured: true,
    title: "Gas Recycler for a Nanoprinter",
    cardMeta: "VSParticle B.V. · 2023",
    meta: "VSParticle B.V. · Delft · 2023",
    summary: "Closed-loop recycling for an electrocatalysis nanoprinter. Gas reuse went from 0% to 88%.",
    tags: ["Python", "C++", "PCB"],
    image: "pictures/VSParticle_Gas-Recycler.jpg",
    stats: [["88%", "gas reuse, up from 0%"], ["€70K", "saved per unit, per year"]],
    facts: { Role: "System design engineer, graduation internship", Tools: "Python, C++, PCB design" },
    sections: [
      ["Context", "VSParticle's nanoprinter uses process gas for electrocatalysis — and none of it was being reused."],
      ["What I did", "Designed the system architecture for a closed-loop recycler and built the working prototype: PCB design with an EMC-proof electrical layout, C++ on the embedded side, and Python scripts that automated the test procedure."],
      ["Result", "Gas reuse went from 0% to 88%, saving around €70K per unit per year. Manual work during testing dropped to nearly zero."]
    ]
  },
  {
    id: "auv", featured: true,
    title: "Autonomous Underwater Vehicle",
    cardMeta: "Team project",
    meta: "Team project",
    summary: "Led electrical and system design — power, sensing and leak detection on a single PCB.",
    tags: ["PCB", "Power electronics", "Systems"],
    image: "pictures/AUV.jpg",
    facts: { Role: "Electrical & system design lead", Tools: "PCB design, power electronics" },
    sections: [
      ["Context", "An underwater vehicle has to manage power, sensing and water ingress inside a sealed hull, with nobody on board to intervene."],
      ["What I did", "Led the electrical and system design, and defined the constraints the rest of the team designed against. Designed the PCB that handles leak detection, power electronics and sensor processing."]
    ]
  },
  {
    id: "home-server", featured: true,
    title: "Containerised Home Server",
    cardMeta: "Personal · Ongoing",
    meta: "Personal project · Ongoing",
    summary: "Self-hosted Linux services in Docker, now moving into a 10-inch rack.",
    tags: ["Linux", "Docker", "Networking"],
    image: "pictures/homelab-rack-studio-light-800.webp",
    facts: { Role: "Solo build", Tools: "Linux, Docker, Python" },
    sections: [
      ["What I did", "Built a Linux server running multiple Docker services: a scraper that watches rental sites and pushes matching listings to my phone the moment they appear, network-wide ad-blocking, and NAS storage."],
      ["Now", "Moving the whole setup into a 10-inch rack."]
    ]
  },
  {
    id: "sensor-classification", featured: false,
    title: "Sensor Data Classification",
    meta: "Machine learning project",
    summary: "Machine-learning models that classify sensor data — 96.22% accuracy.",
    tags: ["Python", "TensorFlow", "ML"],
    image: "pictures/Data_Scatterplot.jpg",
    stats: [["96.22%", "classification accuracy"]],
    facts: { Role: "Led model development", Tools: "Python, TensorFlow" },
    sections: [
      ["What I did", "Led the development of machine-learning models for sensor data classification. Compared and tuned SVM, Random Forest and Extra Trees classifiers."],
      ["Result", "96.22% accuracy on the classification task."]
    ]
  },
  {
    id: "housing-scraper", featured: false,
    title: "Automated Housing Scraper",
    meta: "Personal project",
    summary: "Real-time rental-site monitor that pushes matching listings straight to my phone.",
    tags: ["Python", "Web scraping", "Automation"],
    image: "",
    facts: { Role: "Solo build", Tools: "Python, Telegram / Discord" },
    sections: [
      ["What I did", "Built an autonomous, real-time scraper that monitors multiple rental sites and filters new listings against custom criteria."],
      ["Result", "Matching listings are pushed to my phone via Telegram/Discord the moment they appear — a first-mover advantage in a tight rental market."]
    ]
  }
];

(() => {
  /* broken images: show the expected filename instead (replaces inline onerror; CSP forbids inline handlers) */
  const fallback = img => img.parentNode.classList.add("is-empty");
  document.addEventListener("error", e => { if (e.target.tagName === "IMG") fallback(e.target); }, true);
  const N = PROJECTS.length;
  const pad = n => String(n).padStart(2, "0");
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const fig = (p, tag) => p.image
    ? `<figure class="fig" data-ph="${esc(p.image)}">${tag ? `<span class="fig-tag">${tag}</span>` : ""}<img src="${esc(p.image)}" alt="${esc(p.title)}" loading="lazy"></figure>`
    : "";

  /* featured cards */
  const featured = PROJECTS.map((p, i) => ({ p, i })).filter(x => x.p.featured);
  document.getElementById("featured").innerHTML = featured.map(({ p, i }, k) => `
    <a class="card" href="#${p.id}" data-project="${i}">
      ${fig(p, `FIG. ${pad(k + 1)}`) || `<figure class="fig is-empty" data-ph="Image coming soon"><span class="fig-tag">FIG. ${pad(k + 1)}</span></figure>`}
      <span class="card-body">
        <span class="card-meta mono mu"><span>${pad(k + 1)} · ${esc(p.cardMeta || p.meta)}</span><span class="card-go">View →</span></span>
        <span class="card-title">${esc(p.title)}</span>
        <span class="card-sum">${esc(p.summary)}</span>
        <span class="card-tags mono mu">${p.tags.map(esc).join(" / ")}</span>
      </span>
    </a>`).join("");

  /* more projects register */
  const others = PROJECTS.map((p, i) => ({ p, i })).filter(x => !x.p.featured);
  const more = document.getElementById("more");
  if (!others.length) more.remove();
  else {
    document.getElementById("more-count").textContent = pad(others.length);
    document.getElementById("register").innerHTML = others.map(({ p, i }, k) => `
      <li><a class="reg-row" href="#${p.id}" data-project="${i}">
        <span class="num">${pad(featured.length + k + 1)}</span>
        <span><span class="reg-title">${esc(p.title)}</span><span class="reg-sum">${esc(p.summary)}</span></span>
        <span class="reg-tags mono mu">${p.tags.map(esc).join(" / ")}</span>
        <span class="reg-go mono mu">View →</span>
      </a></li>`).join("");
    const toggle = document.getElementById("more-toggle");
    const panelEl = document.getElementById("more-panel");
    const label = document.getElementById("more-label");
    const setMore = open => {
      more.classList.toggle("is-open", open);
      toggle.setAttribute("aria-expanded", open);
      panelEl.inert = !open;
      label.textContent = open ? "Hide" : "Show all";
    };
    toggle.addEventListener("click", () => setMore(!more.classList.contains("is-open")));
  }

  /* detail panel */
  const body = document.body;
  const panel = document.getElementById("panel");
  const pbody = document.getElementById("panel-body");
  const count = document.getElementById("panel-count");
  const closeBtn = document.getElementById("panel-close");
  let cur = -1, lastFocus = null;

  function render(p) {
    const stats = (p.stats || []).map(([v, l]) => `<div class="stat"><b>${esc(v)}</b><span>${esc(l)}</span></div>`).join("");
    const facts = Object.entries(p.facts || {}).map(([k, v]) => `<div class="fact"><span>${esc(k)}</span>${esc(v)}</div>`).join("");
    const rows = (p.sections || []).map(([k, v]) => `<div class="prow"><span class="mono mu">${esc(k)}</span><p>${esc(v)}</p></div>`).join("");
    const links = (p.links || []).map(([k, u]) => `<a class="btn" href="${esc(u)}" target="_blank" rel="noopener">${esc(k)} ↗</a>`).join("");
    pbody.innerHTML = `
      <div><span class="p-meta mono mu">${esc(p.meta)}</span><h2 id="panel-title">${esc(p.title)}</h2></div>
      ${fig(p)}
      ${stats ? `<div class="stats">${stats}</div>` : ""}
      ${facts ? `<div class="facts">${facts}</div>` : ""}
      ${rows}
      ${links ? `<div class="row">${links}</div>` : ""}`;
  }

  function open(i) {
    const wasOpen = body.classList.contains("panel-open");
    cur = (i + N) % N;
    const p = PROJECTS[cur];
    render(p);
    count.textContent = `Project ${pad(cur + 1)} / ${pad(N)}`;
    panel.scrollTop = 0;
    history.replaceState(null, "", "#" + p.id);
    if (!wasOpen) {
      lastFocus = document.activeElement;
      body.classList.add("panel-open");
      closeBtn.focus({ preventScroll: true });
    }
  }
  function close() {
    if (!body.classList.contains("panel-open")) return;
    body.classList.remove("panel-open");
    history.replaceState(null, "", location.pathname + location.search);
    if (lastFocus) lastFocus.focus({ preventScroll: true });
  }

  document.addEventListener("click", e => {
    const t = e.target.closest("[data-project]");
    if (!t) return;
    e.preventDefault();
    open(+t.dataset.project);
  });
  document.getElementById("scrim").addEventListener("click", close);
  closeBtn.addEventListener("click", close);
  document.getElementById("panel-prev").addEventListener("click", () => open(cur - 1));
  document.getElementById("panel-next").addEventListener("click", () => open(cur + 1));

  document.addEventListener("keydown", e => {
    if (!body.classList.contains("panel-open")) return;
    if (e.key === "Escape") close();
    else if (e.key === "ArrowRight") open(cur + 1);
    else if (e.key === "ArrowLeft") open(cur - 1);
    else if (e.key === "Tab") {
      const f = [...panel.querySelectorAll("a[href],button")];
      const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });

  /* images that already failed before this script ran */
  document.querySelectorAll("img").forEach(i => { if (i.complete && !i.naturalWidth && i.getAttribute("src")) fallback(i); });

  /* deep link: index.html#gas-recycler opens that project */
  const start = PROJECTS.findIndex(p => "#" + p.id === location.hash);
  if (start >= 0) open(start);

  /* deep link: index.html#about — lay out every section (no content-visibility placeholders) so the jump lands right */
  if (location.hash && document.getElementById(location.hash.slice(1))) document.documentElement.classList.add("cv-off");
})();
