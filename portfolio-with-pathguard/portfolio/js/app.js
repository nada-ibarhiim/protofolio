/* Renders everything from config.js and wires up every control. */
(() => {
  const cfg = window.SITE, UI = window.UI, { icon, esc } = UI;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const root = document.documentElement;

  const toast = msg => {
    const el = $("#toast"); el.textContent = msg; el.classList.add("on");
    clearTimeout(toast.t); toast.t = setTimeout(() => el.classList.remove("on"), 3200);
  };
  const jump = el => el.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: el.matches("section") ? "start" : "center" });
  const copy = async (text, done) => {
    try { await navigator.clipboard.writeText(text); toast(done); }
    catch { toast(text); }
  };
  const mailto = (subject, body = "") =>
    `mailto:${cfg.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  const openMail = (subject, body) => { toast(`Opening your email app. Address: ${cfg.email}`); location.href = mailto(subject, body); };

  /* ---------- header and hero ---------- */
  document.title = `${cfg.name}, ${cfg.title}`;
  const initials = cfg.name.split(/\s+/).map(w => w[0]).join("").slice(0, 2).toUpperCase();
  $(".logo").innerHTML = `<span class="mark">${esc(initials)}</span><span class="logo-name">${esc(cfg.name)}.</span>`;
  const NAV = [["about", "About", "heart"], ["projects", "Projects", "layers"], ["certificates", "Certificates", "award"],
    ["skills", "Skills", "tool"], ["experience", "Experience", "briefcase"], ["articles", "Articles", "pen"], ["contact", "Contact", "mail"]];
  $("#nav").innerHTML = NAV.map(([id, label, i]) => `<a href="#${id}">${UI.navIcon(i)}${label}</a>`).join("");
  $("#searchBtn").innerHTML = icon("search");
  $("#menuBtn").innerHTML = icon("menu");
  const resume = $("#resumeBtn");
  resume.innerHTML = icon("file") + "Resume";
  if (cfg.resumeUrl) Object.assign(resume, { href: cfg.resumeUrl, target: "_blank", rel: "noopener" });
  else { resume.href = "#"; resume.dataset.missing = "your resume (resumeUrl)"; }
  $(".greet").innerHTML = `<span class="wave">👋</span> ${esc(cfg.greeting)}`;
  const first = cfg.name.split(/\s+/)[0];
  $("h1").innerHTML = `I'm <span data-text="${esc(first)}">${esc(first)}</span>`;
  $(".chip-round.amber").innerHTML = icon("server");
  $(".chip-round.cyan").innerHTML = icon("spark");

  /* ---------- sections ---------- */
  const sample = cfg.showSampleTags;
  $("#aboutTitle").textContent = cfg.title;
  $("#bio").innerHTML = cfg.bio.map(p => `<p>${UI.bold(p)}</p>`).join("") +
    `<div class="card-btns"><a class="btn primary" href="#contact">${icon("mail")}Contact me</a><a class="btn" href="#projects">${icon("layers")}See projects</a></div>`;
  const out = (label, url) => `<a href="${esc(url)}" target="_blank" rel="noopener">${label} <span aria-hidden="true">↗</span></a>`;
  $("#facts").innerHTML = `<li class="facts-title"><h3>Direct Channels</h3></li>` + [
    ["mail", `<a href="mailto:${esc(cfg.email)}">${esc(cfg.email)}</a>`],
    ["pin", esc(cfg.location)],
    ["code", cfg.socials.GitHub && out("GitHub", cfg.socials.GitHub)],
    ["user", cfg.socials.LinkedIn && out("LinkedIn", cfg.socials.LinkedIn)]
  ].filter(([, v]) => v).map(([i, v]) => `<li>${icon(i)}<strong>${v}</strong></li>`).join("");

  $("#projectsList").innerHTML = cfg.projects.map(p => UI.project(p, sample)).join("");
  $("#certificatesList").innerHTML = cfg.certificates.map((c, i) => UI.certificate(c, i, sample)).join("");
  $("#skillsList").innerHTML = cfg.skills.map(s => UI.skill(s, sample)).join("");
  $("#experienceList").innerHTML = cfg.experience.map(e => UI.step(e, sample)).join("");
  $("#articlesList").innerHTML = cfg.articles.map((a, i) => UI.post(a, i, true)).join("");
  $('[data-for="projects"]').innerHTML = UI.filters([["all", "All"], ["web", "Web"], ["hardware", "Hardware"]]);
  $('[data-for="experience"]').innerHTML = UI.filters([["all", "All"], ["activity", "Leadership"], ["education", "Education"]]);
  const run = cfg.ticker.map(s => `<span>${esc(s)}</span>`).join("");
  $("#ticker").innerHTML = run + run;

  // a mistyped image path falls back to placeholder art instead of a broken image
  $$("img[data-fallback]").forEach(img => img.addEventListener("error", () => img.src = UI.art("Image not found", img.dataset.fallback), { once: true }));

  /* ---------- contact ---------- */
  const { GitHub, LinkedIn } = cfg.socials;
  $("#contactBtns").innerHTML =
    `<a class="cta" id="mailBtn" href="${esc(mailto("Hello"))}">${icon("mail")}Email me</a>` +
    UI.link(LinkedIn, "LinkedIn", "user", "ghost", "your LinkedIn link") +
    UI.link(GitHub, "GitHub", "code", "ghost", "your GitHub link") +
    `<button type="button" class="ghost" id="copyBtn">Copy Email</button>`;
  const SHORT = { X: "X", "Hugging Face": "HF", Medium: "M" };
  $("#socials").innerHTML = Object.entries(cfg.socials).filter(([n]) => n !== "GitHub" && n !== "LinkedIn").map(([n, url]) => url
    ? `<a href="${esc(url)}" target="_blank" rel="noopener" aria-label="${esc(n)}">${SHORT[n] || esc(n.slice(0, 2))}</a>`
    : `<button type="button" data-missing="your ${esc(n)} link" aria-label="${esc(n)}">${SHORT[n] || esc(n.slice(0, 2))}</button>`).join("");
  $("#signature").textContent = cfg.name;
  $("#rights").textContent = `© ${new Date().getFullYear()} ${cfg.name}. All rights reserved.`;
  $("#mailBtn").addEventListener("click", () => toast(`Opening your email app. Address: ${cfg.email}`));
  $("#copyBtn").addEventListener("click", () => copy(cfg.email, "Email copied"));

  const form = $("#form"), status = $("#formStatus");
  const fields = $$("input, textarea", form);
  const problem = f => {
    const v = f.value.trim(), label = f.name;
    if (!v) return `Enter your ${label}.`;
    if (f.type === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) return "Enter an email like name@example.com.";
    if (f.minLength > 0 && v.length < f.minLength) return `Use at least ${f.minLength} characters.`;
    return "";
  };
  const validate = f => {
    const msg = problem(f);
    f.setAttribute("aria-invalid", !!msg);
    f.nextElementSibling.textContent = msg;
    return !msg;
  };
  fields.forEach(f => {
    f.addEventListener("blur", () => f.value && validate(f));
    f.addEventListener("input", () => f.getAttribute("aria-invalid") === "true" && validate(f));
  });
  form.addEventListener("submit", async e => {
    e.preventDefault();
    const bad = fields.filter(f => !validate(f));
    status.textContent = "";
    if (bad.length) return bad[0].focus();
    const data = Object.fromEntries(fields.map(f => [f.name, f.value.trim()]));
    const text = `${data.message}\n\n${data.name} (${data.email})`;
    if (!cfg.formEndpoint) {
      openMail(`Portfolio message from ${data.name}`, text);
      status.innerHTML = `Finish sending in your email app. If nothing opened, email ${esc(cfg.email)}. <button type="button" id="copyMsg">Copy message</button>`;
      $("#copyMsg").addEventListener("click", () => copy(text, "Message copied"));
      return;
    }
    const btn = $("#sendBtn"); btn.disabled = true; btn.textContent = "Sending";
    try {
      const res = await fetch(cfg.formEndpoint, { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify(data) });
      if (!res.ok) throw new Error(res.status);
      form.reset(); status.textContent = "Message sent. Thank you.";
    } catch {
      status.textContent = `The message didn't send. Try again, or email ${cfg.email}.`;
    }
    btn.disabled = false; btn.textContent = "Send message";
  });

  /* ---------- rotating role, as in the reference ---------- */
  let role = 0;
  const setRole = () => {
    const chip = $("#roleChip"), [a, b] = cfg.taglines[role % cfg.taglines.length];
    chip.innerHTML = `<span>${icon(role % 2 ? "spark" : "server")}${esc(cfg.roles[role])}</span>`;
    chip.dataset.alt = role % 2;
    $(".tagline").innerHTML = `<span>${esc(a)} <b>${esc(b)}</b></span>`;
  };
  const nextRole = () => { role = (role + 1) % cfg.roles.length; setRole(); };
  setRole();

  /* ---------- opening: the hero writes itself, word by word ---------- */
  if (!reduced) {
    let t = .3;
    [".greet", "h1", ".tagline"].forEach(sel => {
      const walker = document.createTreeWalker($(sel), NodeFilter.SHOW_TEXT), texts = [];
      while (walker.nextNode()) texts.push(walker.currentNode);
      texts.forEach(node => node.replaceWith(...node.data.split(/(\s+)/).filter(Boolean).map(word => {
        if (!word.trim()) return word;
        const s = document.createElement("span");
        s.className = "w"; s.textContent = word; s.style.setProperty("--d", t + "s");
        t += .16;
        return s;
      })));
    });
    [".roles", "#coreStage"].forEach((sel, i) => {
      $(sel).classList.add("after-type"); $(sel).style.setProperty("--d", t + i * .2 + "s");
    });
  }
  const roleTimer = reduced ? 0 : setInterval(nextRole, 4200);
  $("#roleChip").addEventListener("click", () => { clearInterval(roleTimer); nextRole(); });

  /* ---------- effects, core and photo reveal ---------- */
  const stars = window.createStars($("#stars"), reduced);
  const stage = $("#coreStage"), coreBtn = $("#coreBtn");
  const eyes = window.createEyes(coreBtn, reduced);
  const portrait = window.createPortrait(cfg, reduced);
  $("#revealName").textContent = cfg.name;
  $("#revealRole").textContent = cfg.title;
  $("#revealFacts").innerHTML = [cfg.location].map(f => `<li>${esc(f)}</li>`).join("");
  const reveal = el => {
    const b = el.getBoundingClientRect();
    eyes.open(() => portrait.open({ x: b.left + b.width / 2, y: b.top + b.height / 2 }));
    coreBtn.classList.add("seen");
  };
  coreBtn.addEventListener("click", () => reveal(coreBtn));
  $("#coreHint").addEventListener("click", () => reveal(coreBtn));
  $("#reveal").addEventListener("close", eyes.shut);
  if (!reduced && scrollY < 50) window.createRain($("#rain"), stage, () => {})();

  /* ---------- filters and card spotlight ---------- */
  const filter = (bar, id) => {
    $$("button", bar).forEach(b => b.setAttribute("aria-pressed", b.dataset.filter === id));
    $$(`#${bar.dataset.for}List > *`).forEach(c => {
      const show = id === "all" || c.dataset.tags === id;
      c.hidden = !show;
      if (show && !reduced) c.animate([{ opacity: 0, transform: "scale(.97)" }, { opacity: 1, transform: "none" }], { duration: 320, easing: "ease-out" });
    });
  };
  $$(".filters").forEach(bar => bar.addEventListener("click", e => {
    const b = e.target.closest("button"); if (b) filter(bar, b.dataset.filter);
  }));
  document.addEventListener("pointermove", e => {
    const c = e.target.closest?.(".card, .contact-card");
    if (!c) return;
    const b = c.getBoundingClientRect();
    c.style.setProperty("--mx", e.clientX - b.left + "px");
    c.style.setProperty("--my", e.clientY - b.top + "px");
  }, { passive: true });

  /* ---------- navigation ---------- */
  const menu = $("#menuBtn"), nav = $("#nav");
  const setMenu = open => { nav.classList.toggle("open", open); menu.setAttribute("aria-expanded", open); };
  menu.addEventListener("click", () => setMenu(!nav.classList.contains("open")));
  const fab = $("#fab"), quick = $("#quick");
  const setQuick = open => { quick.hidden = !open; fab.setAttribute("aria-expanded", open); };
  document.addEventListener("click", e => {
    const missing = e.target.closest("[data-missing]");
    if (missing) { e.preventDefault(); return toast(`Add ${missing.dataset.missing} in js/config.js`); }
    const a = e.target.closest('a[href^="#"]');
    if (a) { e.preventDefault(); setMenu(false); jump($(a.getAttribute("href"))); }
    if (!e.target.closest("#menuBtn, #nav")) setMenu(false);
    if (!e.target.closest("#fab, #quick") && e.target !== resume) setQuick(false);
  });
  // highlight the section under the upper middle of the screen
  const sections = NAV.map(([id]) => $("#" + id));
  let ticking = false;
  const spy = () => {
    ticking = false;
    const atEnd = innerHeight + scrollY >= root.scrollHeight - 4;
    const current = atEnd ? sections.at(-1) : sections.filter(s => s.getBoundingClientRect().top <= innerHeight * .4).at(-1);
    $$("a", nav).forEach(a => a.classList.toggle("active", !!current && a.hash === "#" + current.id));
  };
  addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(spy); } }, { passive: true });

  /* ---------- quick contact ---------- */
  fab.innerHTML = icon("chat");
  quick.innerHTML = [["meet", "calendar", "Book a meeting"], ["copy", "mail", "Copy email"], ["photo", "spark", "Show my photo"], ["form", "pen", "Write a message"], ["resume", "file", "Resume"]]
    .map(([q, i, l]) => `<button type="button" data-q="${q}">${icon(i)}${l}</button>`).join("");
  fab.addEventListener("click", () => setQuick(quick.hidden));
  quick.addEventListener("click", e => {
    const q = e.target.closest("button")?.dataset.q; if (!q) return;
    setQuick(false);
    ({ meet: () => cfg.meetingUrl ? window.open(cfg.meetingUrl, "_blank", "noopener") : openMail("Meeting request"), copy: () => copy(cfg.email, "Email copied"), photo: () => reveal(fab), form: () => jump($("#form")), resume: () => resume.click() })[q]();
  });
  document.addEventListener("keydown", e => { if (e.key === "Escape") { setQuick(false); setMenu(false); } });

  /* ---------- certificate and article viewer ---------- */
  const note = $("#note"), img = $("#noteImg");
  const openNote = ({ title, text, image, url, file }) => {
    img.hidden = !image; if (image) { img.src = image; img.alt = title; } else img.removeAttribute("src");
    note.classList.toggle("wide", !!image);
    $("h3", note).textContent = title;
    $("p", note).textContent = text;
    $("#noteExtra").innerHTML = (file ? UI.link(file, "Open original file", "file", "btn", "") : "") +
      (url ? UI.link(url, "Verify Credential", "external", "btn primary", "") : "");
    note.showModal();
  };
  document.addEventListener("click", e => {
    const cert = e.target.closest("[data-cert]"), post = e.target.closest("[data-post]");
    if (cert) {
      const c = cfg.certificates[cert.dataset.cert];
      openNote({ title: c.name, text: c.date ? `${c.issuer} · ${c.date}` : c.issuer, url: c.url, file: c.file,
        image: c.image });
    }
    if (post) { const a = cfg.articles[post.dataset.post]; openNote({ title: a.title, text: a.body }); }
  });
  note.addEventListener("click", e => { if (e.target === note) note.close(); });

  /* ---------- search ---------- */
  const palette = $("#palette"), query = $("#query"), results = $("#results");
  const index = () => [
    ...NAV.map(([id, label]) => ({ label, hint: "section", el: $("#" + id) })),
    ...$$("main .card h3").map(h => ({ label: `${h.textContent} (${h.closest("section").querySelector("h2").textContent})`, hint: h.closest(".card").textContent, el: h.closest("li.step, .card") }))
  ];
  let found = [];
  const search = () => {
    const q = query.value.trim().toLowerCase();
    found = index().filter(x => (x.label + " " + x.hint).toLowerCase().includes(q)).slice(0, 7);
    results.innerHTML = found.length ? found.map((x, i) => `<li><button type="button" data-i="${i}">${esc(x.label)}</button></li>`).join("") : "<li class='empty'>No matches. Try a skill name, such as Python.</li>";
  };
  const go = i => {
    const hit = found[i]; if (!hit) return;
    palette.close();
    if (hit.el.hidden) filter($(`[data-for="${hit.el.closest("section").id}"]`), "all");
    jump(hit.el);
  };
  const openSearch = () => { query.value = ""; search(); palette.showModal(); query.focus(); };
  $("#searchBtn").addEventListener("click", openSearch);
  query.addEventListener("input", search);
  query.addEventListener("keydown", e => { if (e.key === "Enter") { e.preventDefault(); go(0); } });
  results.addEventListener("click", e => { const b = e.target.closest("button"); if (b) go(b.dataset.i); });
  palette.addEventListener("click", e => { if (e.target === palette) palette.close(); });
  document.addEventListener("keydown", e => {
    if (e.key === "/" && !/INPUT|TEXTAREA/.test(e.target.tagName) && !$("dialog[open]")) { e.preventDefault(); openSearch(); }
  });
})();

/* Live demo inside the page. Ctrl/Cmd-click still opens a new tab. */
document.addEventListener("click", e => {
  const btn = e.target.closest("[data-demo]");
  if (!btn || e.ctrlKey || e.metaKey || e.shiftKey) return;
  e.preventDefault();
  document.querySelector(".demo")?.remove();
  const box = document.createElement("div");
  box.className = "demo";
  box.innerHTML = `
    <div class="demo-bar"><strong></strong>
      <span><a target="_blank" rel="noopener">Open full screen ↗</a><button type="button" aria-label="Close demo">✕</button></span></div>
    <iframe allow="camera; microphone; fullscreen; clipboard-write; serial"></iframe>
    <p>If the demo stays blank or sign-in fails, use “Open full screen”.</p>`;
  box.querySelector("strong").textContent = `▷ Live demo: ${btn.dataset.demo}`;
  box.querySelector("a").href = btn.href;
  const frame = box.querySelector("iframe");
  frame.title = `${btn.dataset.demo} live demo`;
  frame.src = btn.href;
  box.querySelector("button").onclick = () => { box.remove(); btn.focus(); };
  btn.closest("section").append(box);
  box.scrollIntoView({ behavior: "smooth", block: "start" });
});

/* Project photo switcher */
document.addEventListener("click", e => {
  const btn = e.target.closest("[data-gallery]");
  if (!btn) return;
  const photos = btn.dataset.gallery.split("|");
  const next = (Number(btn.dataset.at || 0) + 1) % photos.length;
  btn.dataset.at = next;
  btn.closest(".card").querySelector("img").src = photos[next];
});
