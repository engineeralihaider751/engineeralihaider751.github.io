function roomRates([length, width, height, outdoor, cleaner, vent, filterTarget], factor) {
  const values = [length, width, height, outdoor, cleaner, vent, filterTarget];
  if (values.some((x,i) => !Number.isFinite(x) || x < 0 || (i < 3 && x === 0))) return null;
  const volume = length * width * height;
  const required = vent * volume / factor;
  const cadr = filterTarget * volume / factor;
  const rates = [volume, outdoor * factor / volume, cleaner * factor / volume,
    required, Math.max(0, required - outdoor), cadr, Math.max(0, cadr - cleaner)];
  return rates.every(Number.isFinite) ? rates : null;
}

function setupRoom(form) {
  const inputs = [...form.querySelectorAll("input")];
  const output = document.getElementById("room-results");
  const units = form.elements.units;
  const modes = { metric:["m","m³/h",1], litres:["m","L/s",3.6], feet:["ft","CFM",60] };
  let previous = modes.metric;
  const format = value => value.toLocaleString("en", {maximumSignificantDigits:5});
  function update() {
    const mode = modes[units.value];
    const [length, flow, factor] = mode;
    if (mode !== previous) {
      const scale = (previous[0] === "ft" ? 0.3048 : 1) / (length === "ft" ? 0.3048 : 1);
      inputs.slice(0,5).forEach((field,i) => {
        if (field.value) field.value = Number((field.valueAsNumber * (i < 3 ? scale : scale ** 3 * previous[2] / factor)).toPrecision(12));
      });
      previous = mode;
    }
    form.querySelectorAll("[data-length]").forEach(el => el.textContent = length);
    form.querySelectorAll("[data-flow]").forEach(el => el.textContent = flow);
    const result = roomRates(inputs.map(input => input.valueAsNumber), factor);
    if (!result) {
      output.textContent = "Fill in every field. Dimensions must be positive and flows and targets cannot be negative.";
      return;
    }
    const [volume, ach, each, supply, extra, cadr, more] = result.map(format);
    output.replaceChildren();
    for (const [label, text] of [
      ["Current room", volume + " " + length + "³ · Outdoor air " + ach + " ACH · Particle filtration " + each + " eACH"],
      ["Outdoor airflow needed", supply + " " + flow + " total · " + extra + " " + flow + " additional"],
      ["Particle CADR needed", cadr + " " + flow + " total · " + more + " " + flow + " additional"]
    ]) {
      const row = document.createElement("p");
      const heading = document.createElement("strong");
      heading.textContent = label;
      row.append(heading, text);
      output.append(row);
    }
  }
  form.addEventListener("input", update);
  form.addEventListener("reset", () => { previous = modes.metric; setTimeout(update,0); });
  update();
  form.hidden = false;
}
setupRoom(document.getElementById("room"));
