/* Ambient particles, and the stream of tech badges that pours into the core. */
window.createStars = (canvas, reduced) => {
  const ctx = canvas.getContext("2d");
  let W, H, dots = [], mx = 0, my = 0;
  const resize = () => {
    W = canvas.width = innerWidth; H = canvas.height = innerHeight;
    dots = Array.from({ length: Math.min(80, W * H / 18000) }, () => ({ x: Math.random() * W, y: Math.random() * H, z: .2 + Math.random() * .8 }));
    paint();
  };
  const paint = () => {
    ctx.clearRect(0, 0, W, H);
    for (const d of dots) {
      ctx.fillStyle = `rgba(88,66,190,${d.z * .35})`;
      ctx.fillRect(d.x + mx * d.z, d.y + my * d.z, d.z * 1.8, d.z * 1.8);
    }
  };
  const loop = () => {
    for (const d of dots) { d.y -= d.z * .12; if (d.y < -4) d.y = H + 4; }
    paint(); requestAnimationFrame(loop);
  };
  addEventListener("pointermove", e => { mx = (e.clientX / W - .5) * -14; my = (e.clientY / H - .5) * -14; }, { passive: true });
  addEventListener("resize", resize);
  resize();
  if (!reduced) requestAnimationFrame(loop);
  return { repaint: paint };
};

window.createRain = (host, stage, onAbsorb) => {
  const items = [["Py", "#3ef3ff"], ["Go", "#4d9fff"], ["{ }", "#a78bfa"], ["SQL", "#ffc56b"], ["AI", "#e879f9"], ["API", "#4d7cff"], ["λ", "#3ef3ff"], ["</>", "#a78bfa"],
    ["JS", "#ffe066"], ["ML", "#ff7ab6"], [">_", "#7dffb3"], ["DB", "#4d9fff"], ["K8s", "#6b8cff"], ["#", "#c084fc"], ["TS", "#3ea8ff"], ["∑", "#7dffb3"]];
  return () => {
    const W = host.clientWidth, H = host.clientHeight;
    const tx = W / 2, ty = stage.offsetTop + stage.offsetHeight / 2;
    items.forEach(([label, color], i) => {
      const el = document.createElement("span");
      el.textContent = label; el.style.setProperty("--c", color);
      host.append(el);
      const x = W * (.06 + .88 * ((i * 7) % items.length) / items.length), y = (i % 4) * 46;
      const at = (px, py, s, o, off) => ({ transform: `translate(${px}px,${py}px) scale(${s})`, opacity: o, offset: off });
      const anim = el.animate([
        at(x, -90 - y, .7, 0, 0), at(x, H * .18 + y, 1, 1, .25), at(x + (tx - x) * .15, H * .42 + y * .6, 1, 1, .55), at(tx, ty, .15, 0, 1)
      ], { duration: 3600, delay: i * 45, easing: "cubic-bezier(.45,.05,.55,.95)", fill: "both" });
      anim.onfinish = () => { el.remove(); onAbsorb(); };
    });
  };
};
