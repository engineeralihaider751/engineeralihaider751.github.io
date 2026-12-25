const reduced = matchMedia("(prefers-reduced-motion: reduce)");
document.querySelectorAll(".slider").forEach(row => {
  const list = row.querySelector("ul");
  const [prev, next] = row.querySelectorAll("button");
  let resumeAt = 0;
  const postpone = () => { resumeAt = performance.now() + 2500; };
  const update = () => {
    prev.disabled = list.scrollLeft <= 1;
    next.disabled = list.scrollLeft + list.clientWidth >= list.scrollWidth - 1;
  };
  for (const button of [prev, next]) {
    button.hidden = false;
    button.onclick = () => {
      postpone();
      list.scrollBy({
        left: Number(button.dataset.step) * list.clientWidth * 0.9,
        behavior: reduced.matches ? "instant" : "smooth"
      });
    };
  }
  list.addEventListener("scroll", update);
  list.addEventListener("pointerdown", postpone);
  list.addEventListener("touchmove", postpone);
  new ResizeObserver(update).observe(list);
  update();
  let direction = 1;
  setInterval(() => {
    if (reduced.matches || document.hidden || performance.now() < resumeAt) return;
    if (row.matches(":has(:focus-visible)") || (matchMedia("(hover: hover)").matches && row.matches(":hover"))) return;
    const bounds = row.getBoundingClientRect();
    if (bounds.bottom < 0 || bounds.top > innerHeight) return;
    if (list.scrollLeft + list.clientWidth >= list.scrollWidth - 1) direction = -1;
    if (list.scrollLeft <= 1) direction = 1;
    list.scrollLeft += direction;
  }, 38);
});
