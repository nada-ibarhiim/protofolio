/* The two hero eyes: pupils follow the pointer, lids open on click. */
window.createEyes = (host, reduced) => {
  const eyes = [...host.querySelectorAll(".eye")];
  const look = e => eyes.forEach(eye => {
    const b = eye.getBoundingClientRect();
    const dx = e.clientX - (b.left + b.width / 2), dy = e.clientY - (b.top + b.height / 2);
    const d = Math.hypot(dx, dy) || 1, k = Math.min(1, d / 300) * b.width * .19 / d;
    eye.style.setProperty("--x", dx * k + "px");
    eye.style.setProperty("--y", dy * k + "px");
  });
  addEventListener("pointermove", look, { passive: true });
  addEventListener("pointerdown", look, { passive: true });
  return {
    // open the lids, then run `done` once they have finished moving
    open(done) { host.classList.add("open"); setTimeout(done, reduced ? 0 : 900); },
    shut() { host.classList.remove("open"); }
  };
};
