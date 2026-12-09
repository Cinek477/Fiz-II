"use strict";

const $ = id => document.getElementById(id);
const chart = $("chart");
const format = new Intl.NumberFormat("pl-PL", { maximumFractionDigits: 2 });
const human = value => format.format(value);
const fields = [$("min"), $("max")];
const clamp = (x, min, max) => Math.min(max, Math.max(min, x));
const state = { temperature: 5800, bounds: [400, 700], area: false, compare: false };
let frame, drag, pending;

function niceStep(max, count) {
  const scale = 10 ** Math.floor(Math.log10(max / count));
  const unit = max / (scale * count);
  return ([1, 2, 2.5, 5, 10].find(v => v >= unit) ?? 10) * scale;
}

function curve(start, end, samples, fn) {
  return Array.from({ length: samples + 1 }, (_, index) => {
    const lambda = start + (end - start) * index / samples;
    return fn(lambda);
  }).join(" L");
}

function renderChart() {
  const { temperature, bounds: [lo, hi], area, compare } = state;
  const width = Math.max(270, chart.clientWidth);
  const height = chart.clientHeight || 390;
  const left = width < 440 ? 57 : 67;
  const right = width - 15, top = 20, bottom = height - 46;
  const comparison = compare && temperature !== 3000;
  const currentPeak = peakWavelength(temperature, area);
  const referencePeak = peakWavelength(3000, area);
  const plotLimit = Math.max(hi * 1.08, currentPeak * 2.8, comparison ? referencePeak * 2.8 : 0);
  const xStep = drag?.frame.xStep ?? niceStep(plotLimit, width < 440 ? 4 : 7);
  const xMax = drag?.frame.xMax ?? Math.ceil(plotLimit / xStep) * xStep;
  const x = value => left + value / xMax * (right - left);
  const fn = (lambda, temp = temperature) => spectralDensity(lambda, temp, area);
  const highest = Math.max(fn(currentPeak), comparison ? fn(referencePeak, 3000) : 0);
  const yExponent = Math.floor(Math.log10(highest));
  const factor = 10 ** yExponent;
  const yStep = niceStep(highest / factor * 1.05, 5);
  const yMax = Math.ceil(highest / factor * 1.05 / yStep) * yStep;
  const y = value => bottom - value / factor / yMax * (bottom - top);
  frame = { width, left, right, xMax, xStep, top, bottom };
  chart.setAttribute("viewBox", `0 0 ${width} ${height}`);

  const xy = (lambda, temp) => `${x(lambda).toFixed(2)},${y(fn(lambda, temp)).toFixed(2)}`;
  // Próbki równomierne w widoku, z dodatkowym zagęszczeniem wokół maksimum.
  const points = [0, xMax];
  for (let i = 1; i < 420; i++) points.push(xMax * i / 420);
  for (const peak of comparison ? [currentPeak, referencePeak] : [currentPeak]) {
    for (let i = 1; i <= 160; i++) if (peak * i / 40 < xMax) points.push(peak * i / 40);
  }
  points.sort((a, b) => a - b);
  const plotPath = temp => "M" + points.map(p => xy(p, temp)).join(" L");
  const selectionStart = x(lo), selectionEnd = x(hi);
  const labelUnit = area ? "J/(m³·nm)" : "J·s/m³";
  const labelIndex = area ? "λ" : "ν";
  const grid = [];
  for (let i = 0; i <= Math.round(yMax / yStep); i++) {
    const value = yStep * i;
    const cy = y(value * factor);
    grid.push(`<path class="grid-line" d="M${left} ${cy}H${right}"/><text x="${left - 8}" y="${cy + 4}" text-anchor="end">${human(value)}</text>`);
  }
  for (let value = 0; value <= xMax + xStep / 100; value += xStep) {
    const cx = x(value);
    grid.push(`<path class="grid-line" d="M${cx} ${top}V${bottom}"/><text x="${cx}" y="${bottom + 19}" text-anchor="${value === xMax ? "end" : "middle"}">${human(value)}</text>`);
  }

  chart.innerHTML = `
    <title id="chart-title">Widmo Plancka w temperaturze ${temperature} K</title>
    <desc id="chart-description">Długość fali w nanometrach. Zaznaczony przedział: ${human(lo)}–${human(hi)} nm.
      Oś pionowa: gęstość spektralna energii ${area ? "na jednostkę długości fali" : "na jednostkę częstotliwości"}, w ${labelUnit}.</desc>
    <defs><clipPath id="plot-clip"><rect x="${left}" y="${top}" width="${right - left}" height="${bottom - top}"/></clipPath></defs>
    <g class="tick-label">${grid.join("")}
      <text x="${left}" y="12">×10<tspan baseline-shift="super" font-size="9">${yExponent}</tspan></text>
      <text class="vertical-label" transform="translate(14 ${(top + bottom) / 2}) rotate(-90)" text-anchor="middle">Gęstość spektralna energii u<tspan baseline-shift="sub" font-size="8">${labelIndex}</tspan> [${labelUnit}]</text>
      <text x="${(left + right) / 2}" y="${height - 5}" text-anchor="middle">Długość fali λ [nm]</text>
    </g>
    <g clip-path="url(#plot-clip)">
      ${area
        ? `<path class="area-fill" d="M${selectionStart},${bottom} L${curve(lo, hi, 280, lambda => xy(lambda))} L${selectionEnd},${bottom} Z"/>`
        : `<rect class="band-fill" x="${selectionStart}" y="${top}" width="${selectionEnd - selectionStart}" height="${bottom - top}"/>`}
      <path class="peak-guide" d="M${x(currentPeak)} ${y(fn(currentPeak))}V${bottom}"/>
      ${comparison ? `<path class="reference-curve" d="${plotPath(3000)}"/>` : ""}
      <path class="current-curve" d="${plotPath(temperature)}"/>
      <circle class="peak-dot" cx="${x(currentPeak)}" cy="${y(fn(currentPeak))}" r="4"/>
      ${[selectionStart, selectionEnd].map(p => `<path class="band-edge" d="M${p} ${top}V${bottom}"/><rect class="grip" x="${p - 3}" y="${top + 2}" width="6" height="13" rx="2"/>`).join("")}
    </g>
    <path class="axis-line" d="M${left} ${top}V${bottom}H${right}"/>`;
  $("peak").textContent = `Maksimum tej krzywej: ${human(currentPeak)} nm.`;
  $("legend-reference").hidden = !comparison;
}

function render() {
  const { temperature, bounds: [lo, hi], area } = state;
  const fraction = powerFraction(lo, hi, temperature);
  const percent = 100 * fraction;
  $("share").textContent = percent < 0.001 ? "< 0,001%"
    : `${percent.toLocaleString("pl-PL", { maximumFractionDigits: percent < 0.1 ? 4 : 2 })}%`;
  $("result-band").textContent = `${human(lo)}–${human(hi)} nm przy ${human(temperature)} K`;
  $("integrals").hidden = !area;
  $("band-integral").textContent = (TOTAL * fraction).toLocaleString("pl-PL", { maximumSignificantDigits: 6 });
  $("total-integral").textContent = TOTAL.toLocaleString("pl-PL", { maximumSignificantDigits: 6 });
  $("legend-current").textContent = `${human(temperature)} K`;
  $("area").textContent = area ? "Wróć do widma" : "Pokaż całkowanie";
  $("area").setAttribute("aria-pressed", String(area));
  $("plot-title").textContent = area ? "Pole pod widmem" : "Widmo Plancka";
  $("axis-caption").textContent = area
    ? "Gęstość na jednostkę długości fali. Złote pole to wkład pasma."
    : "Gęstość energii na jednostkę częstotliwości. Złoty pas oznacza zakres.";
  updatePresets();
  renderChart();
}

function schedule() {
  if (pending) return;
  pending = requestAnimationFrame(() => { pending = 0; render(); });
}

function updatePresets() {
  for (const button of document.querySelectorAll("[data-temp]")) {
    button.setAttribute("aria-pressed", String(Number(button.dataset.temp) === state.temperature));
  }
  for (const button of document.querySelectorAll("[data-band]")) {
    button.setAttribute("aria-pressed", String(button.dataset.band === state.bounds.join(",")));
  }
}

function setTemperature(temperature) {
  state.temperature = temperature;
  $("temp").value = temperature;
  $("slider").value = temperature;
  $("temp").removeAttribute("aria-invalid");
  schedule();
}

$("temp").addEventListener("input", () => {
  const field = $("temp");
  if (field.checkValidity() && field.value) setTemperature(field.valueAsNumber);
  else field.setAttribute("aria-invalid", "true");
});
$("temp").addEventListener("change", () => {
  const value = $("temp").valueAsNumber;
  setTemperature(Number.isFinite(value) ? clamp(Math.round(value), 300, 20000) : state.temperature);
});
$("slider").addEventListener("input", event => setTemperature(event.target.valueAsNumber));
$("compare").addEventListener("change", event => { state.compare = event.target.checked; schedule(); });
$("area").addEventListener("click", () => { state.area = !state.area; schedule(); });
$("plot-size").addEventListener("click", event => {
  const expanded = chart.closest(".workspace").classList.toggle("expanded");
  event.currentTarget.setAttribute("aria-pressed", String(expanded));
  event.currentTarget.textContent = expanded ? "Przywróć rozmiar" : "Rozciągnij wykres";
  schedule();
});

function updateBounds(bounds) {
  state.bounds = bounds;
  for (const [i, field] of fields.entries()) {
    if (field.valueAsNumber !== bounds[i]) field.value = bounds[i];
    field.removeAttribute("aria-invalid");
  }
  $("error").hidden = true;
  schedule();
}

for (const field of fields) field.addEventListener("input", () => {
  const values = fields.map(input => input.valueAsNumber);
  if (fields.every(input => input.value && input.checkValidity()) && values[0] < values[1]) {
    updateBounds(values);
  } else {
    for (const input of fields) input.setAttribute("aria-invalid", "true");
    $("error").textContent = "Wpisz granice od 1 do 200 000 nm. Dolna granica musi być mniejsza od górnej; wykres zachowuje ostatni poprawny zakres.";
    $("error").hidden = false;
  }
});

for (const button of document.querySelectorAll("[data-temp]")) {
  button.onclick = () => setTemperature(Number(button.dataset.temp));
}
for (const button of document.querySelectorAll("[data-band]")) {
  button.onclick = () => updateBounds(button.dataset.band.split(",").map(Number));
}

function point(event) {
  const rect = chart.getBoundingClientRect();
  return [event.clientX - rect.left, event.clientY - rect.top];
}

chart.addEventListener("pointerdown", event => {
  if (!event.isPrimary || event.button !== 0 || !frame) return;
  const [x, y] = point(event);
  const { left, right, top, bottom, xMax } = frame;
  if (x < left || x > right || y < top || y > bottom) return;
  const lambda = (x - left) * xMax / (right - left);
  const edge = Math.abs(lambda - state.bounds[0]) < Math.abs(lambda - state.bounds[1]) ? 0 : 1;
  drag = { id: event.pointerId, edge, frame };
  chart.setPointerCapture(event.pointerId);
  move(event);
});

function move(event) {
  if (drag?.id !== event.pointerId) return;
  const { frame: { left, right, xMax }, edge } = drag;
  const [x] = point(event);
  const lambda = Math.round((x - left) * xMax / (right - left));
  const bounds = [...state.bounds];
  bounds[edge] = edge === 0
    ? clamp(lambda, 1, Math.max(1, bounds[1] - 0.001))
    : clamp(lambda, Math.min(200000, bounds[0] + 0.001), 200000);
  if (bounds[0] < bounds[1]) updateBounds(bounds);
}
chart.addEventListener("pointermove", move);
chart.addEventListener("lostpointercapture", () => { drag = null; schedule(); });
new ResizeObserver(schedule).observe(chart);
render();
