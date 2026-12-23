// Each market state (−5, 0, +5) has probability 1/3. Both axes use percentage points.
const market = [-5, 0, 5];

export function fit(returns) {
  const alpha = (returns[0] + returns[1] + returns[2]) / 3;
  const beta = (returns[2] - returns[0]) / 10;
  const fitted = market.map(x => alpha + beta * x);
  const gaps = returns.map((y, i) => y - fitted[i]);
  return { alpha, beta, fitted, gaps };
}

// Linked ends move by the same amount, even after an asymmetric edit or at a limit.
export function move(returns, index, value, linked) {
  const group = linked && index !== 1 ? [0, 2] : [index];
  const previous = group.map(i => returns[i]);
  const change = Math.max(-6 - Math.min(...previous),
    Math.min(6 - Math.max(...previous), value - returns[index]));
  return returns.map((y, i) => group.includes(i) ? y + change : y);
}

function display(n, signed = false) {
  const value = Number(n.toFixed(2));
  const sign = value < 0 ? "−" : signed && value > 0 ? "+" : "";
  return sign + Math.abs(value);
}

function init(figure) {
  const zh = figure.dataset.lang === "zh";
  const find = s => figure.querySelector(s);
  const all = s => Array.from(figure.querySelectorAll(s));
  const inputs = all('input[type="range"]');
  const pair = find("[data-pair]");
  const reset = find("[data-reset]");
  const initial = inputs.map(input => Number(input.defaultValue));
  let values = initial;

  function draw() {
    const { alpha, beta, fitted, gaps } = fit(values);
    find("[data-beta]").textContent = display(beta);
    find("[data-alpha]").textContent = display(alpha, true) + "%";
    // The six-unit viewBox has its market states at 1, 3, 5. Clip only the extrapolated ends.
    const start = 8 - alpha + 7.5 * beta;
    const end = 8 - alpha - 7.5 * beta;
    find(".bl-line").setAttribute("d", `M0 ${start}L6 ${end}`);
    const stems = all(".bl-error");
    const fitCells = all("[data-fit]");
    const gapCells = all("[data-gap]");
    inputs.forEach((input, i) => {
      const y = values[i];
      const column = input.parentElement;
      const label = display(y, true) + "%";
      column.style.setProperty("--level", y);
      column.toggleAttribute("data-below", gaps[i] < 0 || (gaps[i] === 0 && y < 0));
      column.querySelector("b").textContent = label;
      input.value = y;
      input.setAttribute("aria-valuetext", label);
      stems[i].setAttribute("d", `M${1 + 2 * i} ${8 - fitted[i]}V${8 - y}`);
      fitCells[i].textContent = display(fitted[i], true) + "%";
      gapCells[i].textContent = display(gaps[i], true);
    });
    find('[role="status"]').textContent = zh
      ? `β 为 ${display(beta)}，截距 ${display(alpha)}%。三个残差依次为 ${gaps.map(n => display(n)).join("、")} 个百分点。`
      : `Beta ${display(beta)}, intercept ${display(alpha)}%. Residuals in percentage points: ${gaps.map(n => display(n)).join(", ")}.`;
  }

  inputs.forEach((input, i) => {
    input.hidden = false;
    input.addEventListener("input", () => {
      values = move(values, i, input.valueAsNumber, pair.checked);
      draw();
    });
  });
  reset.addEventListener("click", () => {
    values = initial;
    pair.checked = true;
    draw();
  });
  reset.hidden = false;
  find(".bl-controls").hidden = false;
  draw();
}

if (typeof document !== "undefined") {
  document.querySelectorAll(".beta-lab").forEach(init);
}
