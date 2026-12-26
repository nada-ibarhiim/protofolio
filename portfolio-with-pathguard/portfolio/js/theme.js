/* Dark mode switch, with small dots that drift down like snow. */
(() => {
  const root = document.documentElement, btn = document.getElementById("themeBtn");
  const canvas = document.getElementById("snow"), ctx = canvas.getContext("2d");
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let dots = [], frame = 0, last = 0;

  const resize = () => {
    canvas.width = innerWidth; canvas.height = innerHeight;
    dots = Array.from({ length: Math.round(innerWidth * innerHeight / 14000) }, () => ({
      x: Math.random() * innerWidth, y: Math.random() * innerHeight,
      r: .7 + Math.random() * 1.8, v: 18 + Math.random() * 34, p: Math.random() * 6.3
    }));
    draw(0);
  };
  const draw = dt => {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = "rgba(255,255,255,.6)";
    for (const d of dots) {
      d.y += d.v * dt; d.p += dt; d.x += Math.sin(d.p) * 8 * dt;
      if (d.y > canvas.height + 4) { d.y = -4; d.x = Math.random() * canvas.width; }
      ctx.beginPath(); ctx.arc(d.x, d.y, d.r, 0, 7); ctx.fill();
    }
  };
  const tick = now => {
    draw(Math.min(.05, (now - (last || now)) / 1000)); last = now;
    frame = requestAnimationFrame(tick);
  };
  const apply = dark => {
    root.dataset.theme = dark ? "dark" : "light";
    btn.textContent = dark ? "☀️" : "🌙";
    btn.setAttribute("aria-label", dark ? "Switch to light mode" : "Switch to dark mode");
    cancelAnimationFrame(frame); last = 0;
    if (dark && !reduced) frame = requestAnimationFrame(tick);
  };

  let saved = null;
  try { saved = localStorage.getItem("theme"); } catch {}
  addEventListener("resize", resize);
  resize();
  apply(saved !== "light");
  btn.addEventListener("click", () => {
    const dark = root.dataset.theme !== "dark";
    apply(dark);
    try { localStorage.setItem("theme", dark ? "dark" : "light"); } catch {}
  });
})();
