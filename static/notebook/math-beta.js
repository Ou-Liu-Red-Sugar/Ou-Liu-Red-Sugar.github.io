// Three equiprobable market states (−5, 0, +5) for the first lab, plus exact
// quadrature projection and linear beta-hedging models for the second and third labs.
const market = [-5, 0, 5];

export function fit(returns) {
  const alpha = (returns[0] + returns[1] + returns[2]) / 3;
  const beta = (returns[2] - returns[0]) / 10;
  const fitted = market.map(x => alpha + beta * x);
  const gaps = returns.map((y, i) => y - fitted[i]);
  return { alpha, beta, fitted, gaps };
}

export function rSquaredThreeState(returns) {
  const { alpha, beta } = fit(returns);
  const totalVar = returns.reduce((acc, y) => acc + (y - alpha) ** 2, 0) / 3;
  if (totalVar < 1e-12) return 0;
  const linVar = beta * beta * (50 / 3);
  return Math.min(1, Math.max(0, linVar / totalVar));
}

// Linked ends move by the same amount, even after an asymmetric edit or at a limit.
export function move(returns, index, value, linked) {
  const group = linked && index !== 1 ? [0, 2] : [index];
  const previous = group.map(i => returns[i]);
  const change = Math.max(-6 - Math.min(...previous),
    Math.min(6 - Math.max(...previous), value - returns[index]));
  return returns.map((y, i) => group.includes(i) ? y + change : y);
}

// Symmetric 9-slice quadrature on [-6, 6] with step 1.5 and bell weights.
const SLICES = [-6, -4.5, -3, -1.5, 0, 1.5, 3, 4.5, 6];
// Normalized symmetric weights over the 9 slices summing to 1, E[X] = 0.
const SLICE_W = (() => {
  const raw = [2, 4, 7, 10, 12, 10, 7, 4, 2];
  const s = raw.reduce((a, b) => a + b, 0);
  return raw.map(w => w / s);
})();
const ABS_MEAN = SLICES.reduce((acc, x, i) => acc + SLICE_W[i] * Math.abs(x), 0);
const CRASH_FN = x => Math.max(0, -x - 0.5) ** 2;
const CRASH_MEAN = SLICES.reduce((acc, x, i) => acc + SLICE_W[i] * CRASH_FN(x), 0);

export function conditionalMeanAt(regime, kappa, x) {
  if (regime === "gauss") {
    return 0.75 * x;
  }
  if (regime === "straddle") {
    return kappa * (ABS_MEAN - Math.abs(x));
  }
  // Crash skew: mild positive slope in calm markets, accelerating loss for X < -0.5%.
  return 0.35 * x - 0.20 * kappa * (CRASH_FN(x) - CRASH_MEAN);
}

export function decomposeProjection(regime, kappa, noiseSigma = 1.2) {
  const means = SLICES.map(x => conditionalMeanAt(regime, kappa, x));
  const meanY = SLICES.reduce((acc, _, i) => acc + SLICE_W[i] * means[i], 0);
  const varX = SLICES.reduce((acc, x, i) => acc + SLICE_W[i] * x * x, 0);
  const covXY = SLICES.reduce((acc, x, i) => acc + SLICE_W[i] * x * (means[i] - meanY), 0);
  const beta = covXY / varX;
  const alpha = meanY;
  const linVar = beta * beta * varX;
  const nonlinVar = SLICES.reduce((acc, x, i) => {
    const diff = means[i] - (alpha + beta * x);
    return acc + SLICE_W[i] * diff * diff;
  }, 0);
  const noiseVar = regime === "gauss"
    ? Math.max(noiseSigma * noiseSigma, 1.44)
    : noiseSigma * noiseSigma;
  const totalVar = linVar + nonlinVar + noiseVar;
  return { alpha, beta, varX, linVar, nonlinVar, noiseVar, totalVar, means };
}

// Covered-call / capped-upside portfolio m(x) = min(3, 3 + 1.8x) hedged with -h*x.
export function hedgedProfile(h) {
  const rawAt = x => Math.min(3, 3 + 1.8 * x);
  const hedgedAt = x => rawAt(x) - h * x;
  const threeStates = market.map(hedgedAt);
  const { alpha, beta } = fit(threeStates);
  return {
    alpha,
    beta,
    rawAt,
    hedgedAt,
    down5: hedgedAt(-5),
    flat0: hedgedAt(0),
    up5: hedgedAt(5),
    crash8: hedgedAt(-8),
  };
}

function display(n, signed = false, digits = 2) {
  const clean = Math.abs(n) < 1e-9 ? 0 : Number(n.toFixed(digits));
  const sign = clean < 0 ? "−" : signed && clean > 0 ? "+" : "";
  return sign + Math.abs(clean);
}

function syncRangePct(input) {
  const min = Number(input.min || 0);
  const max = Number(input.max || 100);
  const val = Number(input.value || 0);
  const pct = max > min ? ((val - min) / (max - min)) * 100 : 0;
  input.style.setProperty("--bl-pct", `${pct.toFixed(1)}%`);
}

function svgEl(tag, attrs = {}) {
  const el = document.createElementNS("http://www.w3.org/2000/svg", tag);
  for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, String(v));
  return el;
}

function initSlope(figure) {
  const zh = figure.dataset.lang === "zh";
  const find = s => figure.querySelector(s);
  const all = s => Array.from(figure.querySelectorAll(s));
  const inputs = all('input[type="range"]');
  const pair = find("[data-pair]");
  const reset = find("[data-reset]");
  const r2Node = find("[data-r2]");
  const condPath = find(".bl-cond");
  const initial = inputs.map(input => Number(input.defaultValue));
  let values = initial;

  function draw() {
    const { alpha, beta, fitted, gaps } = fit(values);
    const r2 = Math.round(rSquaredThreeState(values) * 100);
    find("[data-beta]").textContent = display(beta);
    find("[data-alpha]").textContent = display(alpha, true) + "%";
    if (r2Node) r2Node.textContent = `${r2}%`;
    const start = 8 - alpha + 7.5 * beta;
    const end = 8 - alpha - 7.5 * beta;
    find(".bl-line").setAttribute("d", `M0 ${start}L6 ${end}`);
    if (condPath) {
      condPath.setAttribute("d", `M1 ${8 - values[0]}L3 ${8 - values[1]}L5 ${8 - values[2]}`);
    }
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
      ? `β 为 ${display(beta)}，截距 ${display(alpha)}%，线性 R² 为 ${r2}%。三个残差依次为 ${gaps.map(n => display(n)).join("、")} 个百分点。`
      : `Beta ${display(beta)}, intercept ${display(alpha)}%, linear R² ${r2}%. Residuals in percentage points: ${gaps.map(n => display(n)).join(", ")}.`;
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

function buildAxes(group, xMap, yMap, xTicks, yTicks, xMin, xMax, yMin, yMax) {
  group.replaceChildren();
  for (const yv of yTicks) {
    const py = yMap(yv);
    group.append(
      svgEl("line", {
        x1: xMap(xMin), y1: py, x2: xMap(xMax), y2: py,
        class: yv === 0 ? "bl-zero-line" : "bl-grid-line",
      }),
      Object.assign(svgEl("text", { x: xMap(xMin) - 5, y: py + 3.5, class: "bl-tick bl-tick-end" }), {
        textContent: (yv > 0 ? `+${yv}` : yv < 0 ? `−${Math.abs(yv)}` : "0") + "%",
      })
    );
  }
  const pyBottom = yMap(yMin);
  for (const xv of xTicks) {
    const px = xMap(xv);
    if (xv === 0) {
      group.append(svgEl("line", { x1: px, y1: yMap(yMax), x2: px, y2: pyBottom, class: "bl-zero-v" }));
    }
    group.append(
      Object.assign(svgEl("text", { x: px, y: pyBottom + 13, class: "bl-tick" }), {
        textContent: (xv > 0 ? `+${xv}` : xv < 0 ? `−${Math.abs(xv)}` : "0") + "%",
      })
    );
  }
}

function initProjection(figure) {
  const zh = figure.dataset.lang === "zh";
  const find = s => figure.querySelector(s);
  const pills = Array.from(figure.querySelectorAll("[data-regime]"));
  const kappaInput = find("[data-kappa]");
  const kappaOut = find("[data-kappa-out]");
  const sliceInput = find("[data-slice]");
  const sliceOut = find("[data-slice-out]");
  const stage = find(".bl-stage");
  const axesGroup = find("[data-axes]");
  const cloudGroup = find("[data-cloud]");
  const sliceLine = find("[data-slice-line]");
  const linPath = find("[data-lin-path]");
  const condPath = find("[data-cond-path]");
  const sliceGap = find("[data-slice-gap]");
  const dotLin = find("[data-dot-lin]");
  const dotCond = find("[data-dot-cond]");

  const xMin = -7.5, xMax = 7.5, yMin = -9, yMax = 9;
  const xMap = x => 38 + ((x - xMin) / (xMax - xMin)) * 308;
  const yMap = y => 10 + ((yMax - Math.max(yMin, Math.min(yMax, y))) / (yMax - yMin)) * 124;
  buildAxes(axesGroup, xMap, yMap, [-6, -3, 0, 3, 6], [8, 4, 0, -4, -8], xMin, xMax, yMin, yMax);

  let regime = "straddle";
  const OFFSETS = [-Math.sqrt(1.5), 0, Math.sqrt(1.5)]; // exact sample mean 0, variance 1

  function draw() {
    const kappa = kappaInput.valueAsNumber;
    const sliceX = sliceInput.valueAsNumber;
    kappaInput.disabled = regime === "gauss";
    syncRangePct(kappaInput);
    syncRangePct(sliceInput);
    const effKappa = regime === "gauss" ? 0 : kappa;
    kappaOut.textContent = regime === "gauss" ? "0" : effKappa.toFixed(1);
    const sliceLabel = display(sliceX, true, 1) + "%";
    sliceOut.textContent = sliceLabel;
    kappaInput.setAttribute("aria-valuetext", kappaOut.textContent);
    sliceInput.setAttribute("aria-valuetext", sliceLabel);

    const noiseSigma = 1.2;
    const { alpha, beta, linVar, nonlinVar, noiseVar, totalVar } = decomposeProjection(regime, effKappa, noiseSigma);

    // Scatter cloud: 9 slices x 3 symmetric intra-slice points (exact moments).
    cloudGroup.replaceChildren();
    SLICES.forEach(x => {
      const m = conditionalMeanAt(regime, effKappa, x);
      const active = Math.abs(x - sliceX) < 0.01;
      OFFSETS.forEach(z => {
        const y = m + noiseSigma * z;
        cloudGroup.append(svgEl("circle", {
          cx: xMap(x).toFixed(1),
          cy: yMap(y).toFixed(1),
          r: active ? 3.1 : 2.2,
          class: active ? "bl-pt bl-pt-active" : "bl-pt",
        }));
      });
    });

    // Regression line and conditional mean curve across [-7.2, 7.2].
    const xL = -7.2, xR = 7.2;
    linPath.setAttribute("d", `M${xMap(xL).toFixed(1)} ${yMap(alpha + beta * xL).toFixed(1)}L${xMap(xR).toFixed(1)} ${yMap(alpha + beta * xR).toFixed(1)}`);
    const curvePts = [];
    for (let step = 0; step <= 48; step++) {
      const x = xL + ((xR - xL) * step) / 48;
      const y = conditionalMeanAt(regime, effKappa, x);
      curvePts.push(`${step === 0 ? "M" : "L"}${xMap(x).toFixed(1)} ${yMap(y).toFixed(1)}`);
    }
    condPath.setAttribute("d", curvePts.join(""));

    // Active slice probe.
    const sx = xMap(sliceX);
    const linAtSlice = alpha + beta * sliceX;
    const condAtSlice = conditionalMeanAt(regime, effKappa, sliceX);
    const gapAtSlice = condAtSlice - linAtSlice;
    sliceLine.setAttribute("x1", sx.toFixed(1));
    sliceLine.setAttribute("x2", sx.toFixed(1));
    sliceGap.setAttribute("x1", sx.toFixed(1));
    sliceGap.setAttribute("x2", sx.toFixed(1));
    sliceGap.setAttribute("y1", yMap(linAtSlice).toFixed(1));
    sliceGap.setAttribute("y2", yMap(condAtSlice).toFixed(1));
    dotLin.setAttribute("cx", sx.toFixed(1));
    dotLin.setAttribute("cy", yMap(linAtSlice).toFixed(1));
    dotCond.setAttribute("cx", sx.toFixed(1));
    dotCond.setAttribute("cy", yMap(condAtSlice).toFixed(1));

    // Three-way Pythagorean variance percentages summing to 100%.
    const pLin = totalVar > 0 ? Math.round((linVar / totalVar) * 100) : 0;
    const pNonlin = totalVar > 0 ? Math.round((nonlinVar / totalVar) * 100) : 0;
    const pNoise = Math.max(0, 100 - pLin - pNonlin);
    find("[data-bar-lin]").style.width = `${pLin}%`;
    find("[data-bar-nonlin]").style.width = `${pNonlin}%`;
    find("[data-bar-noise]").style.width = `${pNoise}%`;
    find("[data-pct-lin]").textContent = `${pLin}%`;
    find("[data-pct-nonlin]").textContent = `${pNonlin}%`;
    find("[data-pct-noise]").textContent = `${pNoise}%`;

    find("[data-proj-beta]").textContent = display(beta, false, 2);
    find("[data-proj-cond]").textContent = display(condAtSlice, true, 1) + "%";
    find("[data-proj-lin]").textContent = display(linAtSlice, true, 1) + "%";
    find("[data-proj-gap]").textContent = display(gapAtSlice, true, 1) + " pp";
    find('[role="status"]').textContent = zh
      ? `β 为 ${display(beta)}。在 X = ${sliceLabel} 处，条件均值为 ${display(condAtSlice, true, 1)}%，直线拟合为 ${display(linAtSlice, true, 1)}%，非线性方差占比 ${pNonlin}%。`
      : `Beta ${display(beta)}. At X = ${sliceLabel}, conditional mean is ${display(condAtSlice, true, 1)}%, linear fit is ${display(linAtSlice, true, 1)}%, nonlinear variance share ${pNonlin}%.`;
  }

  pills.forEach(btn => {
    btn.addEventListener("click", () => {
      regime = btn.dataset.regime;
      pills.forEach(b => b.setAttribute("aria-pressed", String(b === btn)));
      if (regime !== "gauss" && kappaInput.valueAsNumber === 0) {
        kappaInput.value = "1.2";
      }
      draw();
    });
  });
  kappaInput.addEventListener("input", draw);
  sliceInput.addEventListener("input", draw);

  // Pointer scrubbing across the SVG snaps smoothly to the 9 slices.
  let dragging = false;
  function pickSlice(clientX) {
    const rect = stage.getBoundingClientRect();
    if (!rect.width) return;
    const svgX = ((clientX - rect.left) / rect.width) * 360;
    const rawX = xMin + ((svgX - 38) / 308) * (xMax - xMin);
    const snapped = Math.max(-6, Math.min(6, Math.round(rawX / 1.5) * 1.5));
    if (snapped !== sliceInput.valueAsNumber) {
      sliceInput.value = String(snapped);
      draw();
    }
  }
  stage.addEventListener("pointerdown", e => {
    dragging = true;
    stage.setPointerCapture?.(e.pointerId);
    pickSlice(e.clientX);
  });
  stage.addEventListener("pointermove", e => {
    if (dragging) pickSlice(e.clientX);
  });
  stage.addEventListener("pointerup", () => { dragging = false; });
  stage.addEventListener("pointercancel", () => { dragging = false; });

  draw();
}

function initHedge(figure) {
  const zh = figure.dataset.lang === "zh";
  const find = s => figure.querySelector(s);
  const presets = Array.from(figure.querySelectorAll("[data-hpreset]"));
  const hInput = find("[data-hinput]");
  const hOut = find("[data-hout]");
  const axesGroup = find("[data-hedge-axes]");
  const rawPath = find("[data-raw-path]");
  const linPath = find("[data-hlin-path]");
  const condPath = find("[data-hcond-path]");
  const dotsGroup = find("[data-hedge-dots]");
  const tailRect = find(".bl-tail-zone");

  const xMin = -8.5, xMax = 8.5, yMin = -12, yMax = 8;
  const xMap = x => 38 + ((x - xMin) / (xMax - xMin)) * 308;
  const yMap = y => 10 + ((yMax - Math.max(yMin, Math.min(yMax, y))) / (yMax - yMin)) * 122;
  buildAxes(axesGroup, xMap, yMap, [-8, -5, 0, 5, 8], [8, 4, 0, -4, -8, -12], xMin, xMax, yMin, yMax);
  tailRect.setAttribute("x", xMap(xMin).toFixed(1));
  tailRect.setAttribute("width", (xMap(-5) - xMap(xMin)).toFixed(1));

  // Unhedged reference curve m_0(x) = min(3, 3 + 1.8x).
  rawPath.setAttribute("d", `M${xMap(-8.2).toFixed(1)} ${yMap(3 + 1.8 * -8.2).toFixed(1)}L${xMap(0).toFixed(1)} ${yMap(3).toFixed(1)}L${xMap(8.2).toFixed(1)} ${yMap(3).toFixed(1)}`);

  function syncPresets(h) {
    presets.forEach(btn => {
      const match = Math.abs(Number(btn.dataset.hpreset) - h) < 0.02;
      btn.setAttribute("aria-pressed", String(match));
    });
  }

  function draw() {
    const h = hInput.valueAsNumber;
    syncRangePct(hInput);
    hOut.textContent = h.toFixed(2);
    hInput.setAttribute("aria-valuetext", hOut.textContent);
    syncPresets(h);

    const prof = hedgedProfile(h);
    const xL = -8.2, xR = 8.2;
    linPath.setAttribute("d", `M${xMap(xL).toFixed(1)} ${yMap(prof.alpha + prof.beta * xL).toFixed(1)}L${xMap(xR).toFixed(1)} ${yMap(prof.alpha + prof.beta * xR).toFixed(1)}`);
    condPath.setAttribute("d", `M${xMap(xL).toFixed(1)} ${yMap(prof.hedgedAt(xL)).toFixed(1)}L${xMap(0).toFixed(1)} ${yMap(prof.hedgedAt(0)).toFixed(1)}L${xMap(xR).toFixed(1)} ${yMap(prof.hedgedAt(xR)).toFixed(1)}`);

    dotsGroup.replaceChildren();
    [-8, -5, 0, 5].forEach(xv => {
      const yv = prof.hedgedAt(xv);
      dotsGroup.append(svgEl("circle", {
        cx: xMap(xv).toFixed(1),
        cy: yMap(yv).toFixed(1),
        r: xv === -8 ? 3.2 : 3.9,
        class: xv < 0 && yv < -1e-6 ? "bl-dot-warn" : "bl-dot-cond",
      }));
    });

    find("[data-h-beta]").textContent = display(prof.beta, true, 2);
    find("[data-h-down]").textContent = display(prof.down5, true, 1) + "%";
    find("[data-h-flat]").textContent = display(prof.flat0, true, 1) + "%";
    find("[data-h-up]").textContent = display(prof.up5, true, 1) + "%";
    find("[data-h-crash]").textContent = display(prof.crash8, true, 1) + "%";
    find('[role="status"]').textContent = zh
      ? `空头对冲比例 h 为 ${h.toFixed(2)}，对冲后 β 为 ${display(prof.beta)}；X = −5% 时条件均值为 ${display(prof.down5, true, 1)}%，X = −8% 时为 ${display(prof.crash8, true, 1)}%。`
      : `Hedge ratio h ${h.toFixed(2)}, hedged beta ${display(prof.beta)}; conditional mean is ${display(prof.down5, true, 1)}% at X = −5% and ${display(prof.crash8, true, 1)}% at X = −8%.`;
  }

  presets.forEach(btn => {
    btn.addEventListener("click", () => {
      hInput.value = btn.dataset.hpreset;
      draw();
    });
  });
  hInput.addEventListener("input", draw);
  draw();
}

function init(figure) {
  const kind = figure.dataset.betaKind || "slope";
  if (kind === "projection") return initProjection(figure);
  if (kind === "hedge") return initHedge(figure);
  return initSlope(figure);
}

if (typeof document !== "undefined") {
  document.querySelectorAll(".beta-lab").forEach(init);
}
