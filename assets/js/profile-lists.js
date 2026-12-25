const motion = document.getElementById("motion");
const reduced = matchMedia("(prefers-reduced-motion: reduce)");
let paused = reduced.matches;
function setPaused(value) {
  paused = value;
  motion.textContent = value ? "Start scrolling" : "Pause scrolling";
}
motion.hidden = false;
setPaused(paused);
motion.onclick = () => setPaused(!paused);
reduced.addEventListener("change", () => setPaused(reduced.matches));

document.querySelectorAll(".slider").forEach(row => {
  const list = row.querySelector("ul");
  const [prev, next] = row.querySelectorAll("button");
  const update = () => {
    prev.disabled = list.scrollLeft <= 1;
    next.disabled = list.scrollLeft + list.clientWidth >= list.scrollWidth - 1;
  };
  for (const button of [prev, next]) {
    button.hidden = false;
    button.onclick = () => {
      setPaused(true);
      list.scrollBy({
        left: Number(button.dataset.step) * list.clientWidth * 0.9,
        behavior: reduced.matches ? "instant" : "smooth"
      });
    };
  }
  list.addEventListener("scroll", update);
  list.addEventListener("pointerdown", () => setPaused(true));
  new ResizeObserver(update).observe(list);
  update();
  let direction = 1;
  setInterval(() => {
    if (paused || document.hidden || row.matches(":hover, :focus-within")) return;
    const bounds = row.getBoundingClientRect();
    if (bounds.bottom < 0 || bounds.top > innerHeight) return;
    if (list.scrollLeft + list.clientWidth >= list.scrollWidth - 1) direction = -1;
    if (list.scrollLeft <= 1) direction = 1;
    list.scrollLeft += direction;
  }, 38);
});
