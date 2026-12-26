/* Reusable building blocks: icons, placeholder art and card templates. */
window.UI = (() => {
  const paths = {
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c0-5 4-7 8-7s8 2 8 7"/>',
    layers: '<path d="M12 3 3 8l9 5 9-5zM3 13l9 5 9-5"/>',
    award: '<circle cx="12" cy="9" r="6"/><path d="m9 14-2 7 5-3 5 3-2-7"/>',
    tool: '<path d="M14 6a4 4 0 0 0 5 5l-9 9a3 3 0 0 1-4-4l9-9zM14 6l3-3 1 4 3 1-3 3"/>',
    briefcase: '<path d="M4 8h16v11H4zM9 8V5h6v3M4 12h16"/>',
    pen: '<path d="M4 20l4-1L20 7l-3-3L5 16zM14 7l3 3"/>',
    mail: '<path d="M3 6h18v12H3zM3 7l9 7 9-7"/>',
    phone: '<path d="M5 4h4l2 5-3 2a12 12 0 0 0 5 5l2-3 5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/>',
    search: '<circle cx="11" cy="11" r="6"/><path d="m16 16 4 4"/>',
    file: '<path d="M6 3h8l4 4v14H6zM9 12h6M9 16h6"/>',
    menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5M17.5 17.5 19 19M19 5l-1.5 1.5M6.5 17.5 5 19"/>',
    moon: '<path d="M20 14A8 8 0 0 1 10 4a8 8 0 1 0 10 10z"/>',
    spark: '<path d="M12 3l2 7 7 2-7 2-2 7-2-7-7-2 7-2z"/>',
    server: '<path d="M4 4h16v6H4zM4 14h16v6H4zM8 7h.01M8 17h.01"/>',
    code: '<path d="m8 7-5 5 5 5M16 7l5 5-5 5M14 4l-4 16"/>',
    chat: '<path d="M4 5h16v11H10l-5 4v-4H4z"/>',
    calendar: '<path d="M4 6h16v14H4zM4 10h16M9 3v5M15 3v5"/>',
    pin: '<path d="M12 21s-6-6-6-11a6 6 0 0 1 12 0c0 5-6 11-6 11z"/><circle cx="12" cy="10" r="2"/>',
    external: '<path d="M14 4h6v6M20 4l-9 9M18 14v6H4V6h6"/>',
    db: '<ellipse cx="12" cy="6" rx="7" ry="3"/><path d="M5 6v12c0 4 14 4 14 0V6M5 12c0 4 14 4 14 0"/>'
  };
  /* solid icons for the header buttons */
  const solid = {
    heart: '<path d="M12 21C7 17 3 13.5 3 9a4.8 4.8 0 0 1 9-2.400A4.800 4.800 0 0 1 21 9c0 4.500-4 8-9 12z"/>',
    layers: '<path d="M12 2 2 7.5 12 13l10-5.500zM4.200 11.200 2 12.500 12 18l10-5.500-2.200-1.300L12 15.500zM4.200 16.200 2 17.500 12 23l10-5.500-2.200-1.300L12 20.500z"/>',
    award: '<path d="M12 2a7 7 0 1 1 0 14 7 7 0 0 1 0-14zM7.500 15.500 6 22l6-3 6 3-1.500-6.500a8.500 8.500 0 0 1-9 0z"/>',
    tool: '<path d="M21.500 7.500 18 11l-4-1-1-4 3.500-3.500a6 6 0 0 0-7.300 7.700L2.600 16.800a2.400 2.400 0 0 0 0 3.400l1.200 1.200a2.400 2.400 0 0 0 3.400 0l6.600-6.600a6 6 0 0 0 7.700-7.300z"/>',
    briefcase: '<path d="M9 3h6a2 2 0 0 1 2 2v2h3a2 2 0 0 1 2 2v3H2V9a2 2 0 0 1 2-2h3V5a2 2 0 0 1 2-2zm0 2v2h6V5zM2 13.500h20V19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2z"/>',
    pen: '<path d="M3 17.200V21h3.800L17.900 9.900l-3.800-3.800zM20.700 7.100a1 1 0 0 0 0-1.400l-2.400-2.400a1 1 0 0 0-1.400 0l-1.700 1.700L19 8.800z"/>',
    mail: '<path d="M2 6a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2l-10 6.500zM2 8.500 12 15l10-6.500V18a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2z"/>'
  };
  const navIcon = n => `<svg class="ico solid" viewBox="0 0 24 24" aria-hidden="true">${solid[n]}</svg>`;
  const icon = n => `<svg class="ico" viewBox="0 0 24 24" aria-hidden="true">${paths[n]}</svg>`;
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const bold = s => esc(s).replace(/\*\*(.+?)\*\*/g, "<b>$1</b>");

  /* placeholder artwork, used until you supply a real image */
  const art = (label, kind) => {
    const shape = kind === "certificate"
      ? '<rect x="70" y="40" width="500" height="280" rx="10" fill="none" stroke="url(#g)" stroke-width="4"/><path d="M190 120h260M160 165h320M220 205h200" stroke="#8d90b8" stroke-width="8" stroke-linecap="round"/><circle cx="320" cy="262" r="28" fill="url(#g)"/>'
      : '<rect x="120" y="60" width="400" height="220" rx="16" fill="#f2f3f9" stroke="url(#g)" stroke-width="3"/><path d="M150 110h120M150 145h220M180 180h160M150 215h90" stroke="url(#g)" stroke-width="10" stroke-linecap="round"/>';
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 360"><defs><linearGradient id="g" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="640" y2="360"><stop stop-color="#3ef3ff"/><stop offset=".5" stop-color="#3b72ff"/><stop offset="1" stop-color="#8b5cf6"/></linearGradient></defs><rect width="640" height="360" fill="#ffffff"/>${shape}<text x="320" y="344" fill="#4d4e66" font-family="system-ui,sans-serif" font-size="18" text-anchor="middle">${label}</text></svg>`;
    return "data:image/svg+xml," + encodeURIComponent(svg);
  };

  /* a real link when a URL exists, otherwise a button that explains what to add */
  const link = (url, label, ic, cls, what) => url
    ? `<a class="${cls}" href="${esc(url)}" target="_blank" rel="noopener">${icon(ic)}${label}</a>`
    : `<button type="button" class="${cls}" data-missing="${esc(what)}">${icon(ic)}${label}</button>`;

  const tag = on => on ? '<span class="sample">Sample</span>' : "";
  const chips = list => `<div class="chips">${list.map(s => `<em>${esc(s)}</em>`).join("")}</div>`;

  const project = (p, sample) => `
    <article class="card project" data-tags="${p.category}">
      <img class="preview" src="${esc(p.image || art("Project preview", "project"))}" data-fallback="project" alt="Preview of ${esc(p.name)}" loading="lazy">
      <div class="body">
        <header><h3>${esc(p.name)}</h3>${tag(sample)}</header>
        <p>${bold(p.description)}</p>
        ${chips(p.tech)}
        <div class="card-btns">
          ${p.github ? link(p.github, "GitHub", "code", "btn", "this project's GitHub link") : ""}
          ${p.gallery ? `<button type="button" class="btn" data-gallery="${esc(p.gallery.join("|"))}">${icon("layers")}Next photo</button>` : ""}
          ${p.demo ? `<a class="btn primary" href="${esc(p.demo)}" target="_blank" rel="noopener" data-demo="${esc(p.name)}">${icon("external")}Live Demo</a>` : ""}
        </div>
      </div>
    </article>`;

  const certificate = (c, i, sample) => `
    <article class="card project cert">
      ${c.image ? `<img class="preview" src="${esc(c.image)}" data-fallback="certificate" alt="${esc(c.name)}" loading="lazy">` : ""}
      <div class="body">
        <header><h3>${esc(c.name)}</h3>${tag(sample)}</header>
        <p class="tight">${esc(c.issuer)}</p>
        ${c.date ? `<p class="meta"><span>${icon("calendar")}${esc(c.date)}</span></p>` : ""}
        ${c.image || c.url ? `<div class="card-btns">
          ${c.image ? `<button type="button" class="btn primary" data-cert="${i}">${icon("award")}View Certificate</button>` : ""}
          ${c.url ? link(c.url, "Verify Credential", "external", "btn", "") : ""}
        </div>` : ""}
      </div>
    </article>`;

  const skill = (s, sample) => `
    <article class="card skill">
      <header><span class="badge">${icon(s.icon)}</span><h3>${esc(s.group)}</h3>${tag(sample)}</header>
      ${chips(s.items)}
    </article>`;

  const TYPES = { work: ["Work", "briefcase"], internship: ["Internship", "code"], training: ["Training", "tool"], education: ["Education", "award"], activity: ["Leadership", "user"] };
  const step = (e, sample) => `
    <li class="step" data-tags="${e.type}">
      <span class="node">${icon(TYPES[e.type][1])}</span>
      <article class="card">
        <header><h3>${esc(e.title)}</h3><span class="kind">${TYPES[e.type][0]}</span>${tag(sample)}</header>
        <p class="tight org">${esc(e.org)}</p>
        <p class="meta">${e.when ? `<span>${icon("calendar")}${esc(e.when)}</span>` : ""}${e.place ? `<span>${icon("pin")}${esc(e.place)}</span>` : ""}</p>
        <p class="tight">${bold(e.text)}</p>
      </article>
    </li>`;

  const post = (a, i, sample) => `
    <article class="card post">
      <header><p class="meta"><span>${icon("calendar")}${esc(a.date)}</span></p>${tag(sample)}</header>
      <h3>${esc(a.title)}</h3>
      <p>${esc(a.summary)}</p>
      <div class="card-btns">${a.url
        ? link(a.url, "Read More", "external", "btn", "")
        : `<button type="button" class="btn" data-post="${i}">${icon("pen")}Read More</button>`}</div>
    </article>`;

  const filters = list => list.map(([id, label], i) =>
    `<button type="button" data-filter="${id}" aria-pressed="${!i}">${label}</button>`).join("");

  return { navIcon, icon, esc, bold, art, link, project, certificate, skill, step, post, filters };
})();
