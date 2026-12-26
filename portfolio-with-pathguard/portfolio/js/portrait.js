/* Photo loading, and the "materialise from the core" reveal. */
window.createPortrait = (cfg, reduced) => {
  const dialog = document.getElementById("reveal");
  const slices = document.getElementById("slices");
  const canvas = document.getElementById("burst");
  const ctx = canvas.getContext("2d");
  const trigger = document.getElementById("tryPhoto");
  const COUNT = 16;
  let src = cfg.placeholder, raf = 0, closing = 0;

  slices.innerHTML = Array.from({ length: COUNT }, (_, i) =>
    `<i style="--i:${i};--n:${COUNT};--from:${i % 2 ? 60 : -60}px"></i>`).join("");

  const apply = url => {
    src = url;
    slices.style.setProperty("--photo", `url("${new URL(url, document.baseURI).href}")`);
    document.querySelectorAll("img[data-photo]").forEach(img => img.src = url);
  };
  apply(cfg.placeholder);
  const probe = new Image();
  probe.onload = () => { apply(cfg.photo); trigger.hidden = true; };
  probe.src = cfg.photo;

  // local preview only: the chosen file never leaves the browser
  trigger.querySelector("input").addEventListener("change", e => {
    const file = e.target.files[0];
    if (file) { apply(URL.createObjectURL(file)); play(); }
  });

  function burst(from) {
    cancelAnimationFrame(raf);
    const W = canvas.width = innerWidth, H = canvas.height = innerHeight;
    const box = dialog.querySelector(".frame").getBoundingClientRect();
    const dots = Array.from({ length: 260 }, (_, i) => {
      const u = Math.random(), side = i % 4;
      const tx = side < 2 ? box.left + u * box.width : side === 2 ? box.left : box.right;
      const ty = side >= 2 ? box.top + u * box.height : side === 0 ? box.top : box.bottom;
      return { tx, ty, x: from.x + (Math.random() - .5) * 120, y: from.y + (Math.random() - .5) * 120,
        bx: (Math.random() - .5) * W * .7, by: (Math.random() - .5) * H * .7, c: ["#3ef3ff", "#8b5cf6", "#4d7cff"][i % 3] };
    });
    const start = performance.now();
    const frame = now => {
      const p = Math.min(1, (now - start) / 1500), e = 1 - Math.pow(1 - p, 3), bend = Math.sin(p * Math.PI) * .5;
      ctx.clearRect(0, 0, W, H);
      ctx.globalAlpha = 1 - Math.max(0, (p - .7) / .3);
      for (const d of dots) {
        ctx.fillStyle = d.c;
        ctx.fillRect(d.x + (d.tx - d.x) * e + d.bx * bend, d.y + (d.ty - d.y) * e + d.by * bend, 2.4, 2.4);
      }
      if (p < 1) raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);
  }

  let origin = { x: innerWidth / 2, y: innerHeight };
  function play() {
    dialog.classList.remove("on");
    void dialog.offsetWidth;
    dialog.classList.add("on");
    if (!reduced) burst(origin);
  }
  function open(from) {
    origin = from; clearTimeout(closing);
    if (!dialog.open) dialog.showModal();
    play();
  }
  function close() {
    dialog.classList.remove("on");
    cancelAnimationFrame(raf); ctx.clearRect(0, 0, canvas.width, canvas.height);
    closing = setTimeout(() => dialog.close(), reduced ? 0 : 380);
  }
  document.getElementById("closeReveal").addEventListener("click", close);
  dialog.addEventListener("cancel", e => { e.preventDefault(); close(); });
  dialog.addEventListener("click", e => { if (e.target === dialog || e.target === canvas) close(); });

  return { open };
};
