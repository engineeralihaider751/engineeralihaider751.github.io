document.querySelectorAll(".slider").forEach(row => {
  const list = row.querySelector("ul");
  const [prev, next] = row.querySelectorAll("button");
  const update = () => {
    prev.disabled = list.scrollLeft <= 1;
    next.disabled = list.scrollLeft + list.clientWidth >= list.scrollWidth - 1;
  };
  for (const button of [prev, next]) {
    button.hidden = false;
    button.onclick = () => list.scrollBy({
      left: Number(button.dataset.step) * list.clientWidth * 0.9,
      behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth"
    });
  }
  list.addEventListener("scroll", update);
  new ResizeObserver(update).observe(list);
  update();
});
