import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import vm from "node:vm";

function makeEl(attrs = {}, init = {}) {
  const el = {
    attrs: { ...attrs },
    dataset: {},
    style: {
      props: {},
      setProperty(k, v) { this.props[k] = v; },
    },
    classList: {
      set: new Set(),
      toggle(c, on) { if (on) this.set.add(c); else this.set.delete(c); },
      contains(c) { return this.set.has(c); },
    },
    listeners: {},
    textContent: init.textContent ?? "",
    innerHTML: init.innerHTML ?? "",
    value: init.value ?? "",
    min: init.min ?? "0",
    max: init.max ?? "100",
    disabled: true,
    hidden: false,
    className: init.className ?? "",
    getAttribute(k) { return k in this.attrs ? this.attrs[k] : null; },
    setAttribute(k, v) { this.attrs[k] = String(v); },
    addEventListener(ev, fn) { (this.listeners[ev] ||= []).push(fn); },
    trigger(ev) { (this.listeners[ev] || []).forEach((fn) => fn()); },
  };
  for (const [k, v] of Object.entries(attrs)) {
    if (k.startsWith("data-")) {
      const camel = k.slice(5).replace(/-([a-z])/g, (_, c) => c.toUpperCase());
      el.dataset[camel] = v;
    }
  }
  return el;
}

function runLab(relPath, rootSelector, nodes) {
  const bySel = new Map();
  const listBySel = new Map();
  for (const [sel, val] of Object.entries(nodes)) {
    if (Array.isArray(val)) listBySel.set(sel, val);
    else bySel.set(sel, val);
  }
  const root = {
    querySelector(sel) {
      if (bySel.has(sel)) return bySel.get(sel);
      if (listBySel.has(sel)) return listBySel.get(sel)[0] || null;
      return null;
    },
    querySelectorAll(sel) {
      if (listBySel.has(sel)) return listBySel.get(sel);
      if (bySel.has(sel)) return [bySel.get(sel)];
      return [];
    },
  };
  const code = readFileSync(new URL("../" + relPath, import.meta.url), "utf8");
  const ctx = {
    Math,
    Number,
    String,
    Object,
    Array,
    isFinite,
    parseFloat,
    NaN,
    Infinity,
    document: {
      readyState: "complete",
      getElementById(id) { return ("#" + id) === rootSelector ? root : null; },
      querySelectorAll(sel) { return sel === rootSelector ? [root] : []; },
      addEventListener() {},
    },
  };
  vm.runInNewContext(code, ctx);
  return nodes;
}

test("#1/#2 F03 staged-valuation: raw signed DCF, no clamp distortion, negative moat signed breakdown", () => {
  const rf = makeEl({}, { value: "2.5", min: "2.5", max: "6.0" });
  const lam = makeEl({}, { value: "0.5", min: "0.5", max: "1.5" });
  const roiic = makeEl({}, { value: "30", min: "8", max: "35" });
  const g = makeEl({}, { value: "14", min: "2", max: "26" });
  const tc = makeEl({}, { value: "8", min: "3", max: "10" });
  const evLbl = makeEl({}, { textContent: "基期 10 元 EV" });
  const evOut = makeEl();
  const multOut = makeEl();
  const tvOut = makeEl();
  const stack = makeEl();
  const legend = makeEl({}, { innerHTML: "<span>default</span>" });
  const note = makeEl();
  runLab("static/notebook/staged-valuation/ui.js", "[data-f03-dcf-lab]", {
    '[data-f03-in="rf"]': rf,
    '[data-f03-in="lam"]': lam,
    '[data-f03-in="roiic"]': roiic,
    '[data-f03-in="g"]': g,
    '[data-f03-in="tc"]': tc,
    "[data-f03-ev-lbl]": evLbl,
    '[data-f03-out="ev"]': evOut,
    '[data-f03-out="mult"]': multOut,
    '[data-f03-out="tv-share"]': tvOut,
    '[data-f03-out="ku"]': makeEl(),
    '[data-f03-out="reinv"]': makeEl(),
    '[data-f03-out="rf"]': makeEl(),
    '[data-f03-out="lam"]': makeEl(),
    '[data-f03-out="roiic"]': makeEl(),
    '[data-f03-out="g"]': makeEl(),
    '[data-f03-out="tc"]': makeEl(),
    '[data-f03-seg="l1"]': makeEl(),
    '[data-f03-seg="l2"]': makeEl(),
    '[data-f03-seg="l3"]': makeEl(),
    ".lab-stack": stack,
    ".lab-stack-legend": legend,
    "[data-f03-note]": note,
    "[data-f03-preset]": [],
  });

  // Case 1a: valid 1.96% Gordon denominator -> EV = 897.5 (not clamped 717.6)
  rf.value = "2.5"; lam.value = "0.5"; roiic.value = "30"; g.value = "14"; tc.value = "8";
  rf.trigger("input");
  assert.equal(evOut.textContent, "897.5 元");
  assert.equal(evLbl.textContent, "基期 10 元 EV");
  assert.equal(stack.hidden, false);

  // Case 1b: negative path PV = -120.2 -> labeled 按当前假设算出的净现值, em-dash for mult/tv-share
  rf.value = "6"; lam.value = "1.5"; roiic.value = "8"; g.value = "26"; tc.value = "10";
  rf.trigger("input");
  assert.equal(evLbl.textContent, "按当前假设算出的净现值");
  assert.equal(evOut.textContent, "\u2212120.2 元");
  assert.equal(multOut.textContent, "—");
  assert.equal(tvOut.textContent, "—");
  assert.equal(stack.hidden, true);
  assert.match(legend.textContent, /88\.1.*230\.2.*21\.8.*120\.2/);

  // Case 2: positive EV 129.1 with negative moat -17.0 -> signed 3-layer sum, bar hidden
  rf.value = "4.5"; lam.value = "1.0"; roiic.value = "8"; g.value = "14"; tc.value = "8";
  rf.trigger("input");
  assert.equal(evLbl.textContent, "基期 10 元 EV");
  assert.equal(evOut.textContent, "129.1 元");
  assert.equal(stack.hidden, true);
  assert.match(legend.textContent, /118\.8.*\u221217\.0.*\+27\.3.*129\.1/);
});

test("#4/#5 F04 claims-minsky: closed window with gap=0 uses face debt and matches note", () => {
  const gapEl = makeEl({}, { value: "0", min: "0", max: "400" });
  const discEl = makeEl({}, { value: "10", min: "0", max: "60" });
  const debtUsed = makeEl();
  const eqVal = makeEl();
  const pps = makeEl();
  const note = makeEl();
  const closedBtn = makeEl({ "data-f04-win": "closed" });
  runLab("static/notebook/claims-minsky/ui.js", "[data-f04-bridge-lab]", {
    '[data-f04-in="gap"]': gapEl,
    '[data-f04-in="disc"]': discEl,
    '[data-f04-out="gap"]': makeEl(),
    '[data-f04-out="disc"]': makeEl(),
    '[data-f04-out="debt-used"]': debtUsed,
    '[data-f04-out="eq-val"]': eqVal,
    '[data-f04-out="shares"]': makeEl(),
    '[data-f04-out="pps"]': pps,
    '[data-f04-out="minsky"]': makeEl(),
    '[data-f04-bar="ev"]': makeEl(),
    '[data-f04-bar="claims"]': makeEl(),
    '[data-f04-bar="eq"]': makeEl(),
    "[data-f04-note]": note,
    "[data-f04-preset]": [],
    "[data-f04-win]": [closedBtn],
    '[data-f04-toggle="fv"]': makeEl(),
    '[data-f04-toggle="fin"]': makeEl(),
  });
  // Switch default tech preset to closed window with gap=0
  closedBtn.trigger("click");
  gapEl.value = "0";
  gapEl.trigger("input");
  assert.equal(debtUsed.textContent, "500 元");
  assert.equal(eqVal.textContent, "2520 元");
  assert.equal(pps.textContent, "126.0 元/股");
  assert.doesNotMatch(note.textContent, /445/);
  assert.match(note.textContent, /按面值 500 元扣除/);
});

test("#15 D03 operating-leverage: negative and zero unit contribution avoid Infinity and mislabeling", () => {
  const vol = makeEl({}, { value: "10", min: "-30", max: "30" });
  const price = makeEl({}, { value: "-15", min: "-20", max: "20" });
  const cost = makeEl({}, { value: "20", min: "-20", max: "25" });
  const beRev = makeEl();
  const note = makeEl();
  const highVarBtn = makeEl({ "data-d03-preset": "highvar" });
  runLab("static/notebook/operating-leverage/ui.js", "#nb-d03-lev-lab", {
    "[data-d03-sl='vol']": vol,
    "[data-d03-sl='price']": price,
    "[data-d03-sl='cost']": cost,
    "[data-d03-out='be-rev']": beRev,
    "[data-d03-out='note']": note,
    "[data-d03-preset]": [highVarBtn],
    "[data-d03-scenario]": [],
  });
  highVarBtn.trigger("click");
  // Negative contribution: rev 93.5 < vc 105.6
  vol.value = "10"; vol.trigger("input");
  price.value = "-15"; price.trigger("input");
  cost.value = "20"; cost.trigger("input");
  assert.equal(beRev.textContent, "无解");
  assert.doesNotMatch(note.textContent, /Infinity/);
  assert.match(note.textContent, /单位边际贡献非正/);
  // Exact zero contribution: rev 105.6 === vc 105.6, fixed 10, EBIT -10
  vol.value = "10"; vol.trigger("input");
  price.value = "-4"; price.trigger("input");
  cost.value = "20"; cost.trigger("input");
  assert.equal(beRev.textContent, "无解");
  assert.doesNotMatch(note.textContent, /Infinity|转负|高于|放大亏损/);
  assert.match(note.textContent, /单位边际贡献非正.*105\.6 M.*105\.6 M.*无法覆盖固定成本/);
});

test("#16 D06 cycle-bullwhip: zero demand shock displays flat baseline labels", () => {
  const shock = makeEl({}, { value: "0", min: "-15", max: "25" });
  const mult = makeEl({}, { value: "2.2", min: "0.5", max: "2.5" });
  const rigid = makeEl({}, { value: "45", min: "10", max: "70" });
  const lbls = [1, 2, 3, 4].map(() => makeEl());
  runLab("static/notebook/cycle-bullwhip/ui.js", "[data-d06-cycle-lab]", {
    '[data-d06-in="shock"]': shock,
    '[data-d06-in="mult"]': mult,
    '[data-d06-in="rigid"]': rigid,
    '[data-d06-lbl="q1"]': lbls[0],
    '[data-d06-lbl="q2"]': lbls[1],
    '[data-d06-lbl="q3"]': lbls[2],
    '[data-d06-lbl="q4"]': lbls[3],
    "[data-d06-note]": makeEl(),
    "[data-d06-preset]": [],
  });
  shock.value = "0";
  shock.trigger("input");
  assert.deepEqual(lbls.map((l) => l.textContent), ["Q1 维持基准", "Q2 维持基准", "Q3 维持基准", "Q4 维持基准"]);
});

test("#17 P04 risk-parity: 2022 regime weight changes update note accurately", () => {
  const wIn = makeEl({}, { value: "25.5", min: "5", max: "95" });
  const cIn = makeEl({}, { value: "0.19", min: "-0.6", max: "0.8" });
  const p2022 = makeEl({ "data-p04-preset": "25.5,0.19,9.5" });
  const note = makeEl();
  runLab("static/notebook/risk-parity/ui.js", "[data-p04-rc]", {
    "[data-p04-w-in]": wIn,
    "[data-p04-c-in]": cIn,
    "[data-p04-preset]": [p2022],
    "[data-p04-note]": note,
    "[data-p04-vol]": makeEl(),
    "[data-p04-sigmas]": makeEl(),
  });
  p2022.trigger("click");
  assert.match(note.textContent, /沿用平静期权重.*打破静态 50\/50/);
  wIn.value = "35.5";
  wIn.trigger("input");
  assert.doesNotMatch(note.textContent, /打破静态 50\/50/);
  assert.match(note.textContent, /重调回约 49\.9% \/ 50\.1%/);
  wIn.value = "60";
  wIn.trigger("input");
  assert.doesNotMatch(note.textContent, /沿用平静期权重|打破静态 50\/50/);
  assert.match(note.textContent, /当前权重（60% \/ 40%）/);
});

test("#21 F05: separate two-year returns, break-even points and equal-period comparison", () => {
  const slider = makeEl({}, { value: "100", min: "70", max: "140" });
  function outcome(cash) {
    const row = makeEl({ "data-f05-cash": String(cash) });
    row.net = makeEl();
    row.rate = makeEl();
    row.querySelector = (sel) => ({ "[data-f05-net]": row.net, "[data-f05-rate]": row.rate })[sel];
    return row;
  }
  const high = outcome(124);
  const low = outcome(104);
  const alt = makeEl();
  const preset = makeEl({ "data-f05-preset": "110" });
  runLab("static/notebook/price-position/ui.js", "[data-f05-sim]", {
    "#nb-f05-price-in": slider,
    "[data-f05-price]": makeEl(),
    "[data-f05-alt]": alt,
    "[data-f05-cash]": [high, low],
    "[data-f05-preset]": [preset],
  });
  assert.equal(slider.disabled, false);
  assert.equal(high.rate.textContent, "+11.4%");
  assert.equal(low.rate.textContent, "+2.0%");
  assert.equal(alt.textContent, "110.25 美元");
  preset.trigger("click");
  assert.equal(preset.getAttribute("aria-pressed"), "true");
  assert.equal(high.net.textContent, "+14 美元");
  assert.equal(low.net.textContent, "−6 美元");
  assert.equal(low.rate.textContent, "−2.8%");
  assert.equal(alt.textContent, "121.28 美元");
  for (let p = 70; p <= 140; p++) {
    slider.value = String(p);
    slider.trigger("input");
    for (const [row, cash] of [[high, 124], [low, 104]]) {
      assert.equal(row.classList.contains("is-loss"), p > cash);
      assert.equal(row.classList.contains("is-flat"), p === cash);
      const rate = parseFloat(row.rate.textContent.replace("−", "-"));
      assert.ok(Math.abs(rate - 100 * ((cash / p) ** 0.5 - 1)) < 0.051);
      const span = parseFloat(row.style.props["--f05-span"]);
      assert.ok(Math.abs(span - Math.abs(cash - p) / 0.9) < 1e-9);
    }
  }
});

test("#20 M02: compare after both sales, including tax on the original gain", () => {
  const controls = Object.entries({ gain: 60, tax: 20, old: 25, new: 25 })
    .map(([key, v]) => {
      const el = makeEl({ "data-m02-in": key }, { value: String(v) });
      el.defaultValue = String(v);
      return el;
    });
  const reset = makeEl();
  const outputs = {};
  const nodes = { "[data-m02-in]": controls, "[data-m02-reset]": reset };
  for (const key of ["gain", "tax", "old", "new", "reserve", "comparison",
    "hold-start", "hold-sale", "hold-tax", "hold-cash",
    "swap-start", "swap-sale", "swap-tax", "swap-cash"]) {
    nodes['[data-m02-out="' + key + '"]'] = outputs[key] = makeEl();
  }
  runLab("static/notebook/capital-hurdles/ui.js", "[data-m02-hurdle-lab]", nodes);
  const cash = key => outputs[key].textContent;
  assert.equal(cash("hold-cash"), "180.00");
  assert.equal(cash("reserve"), "12.00");
  assert.equal(cash("swap-start"), "148.00");
  assert.equal(cash("swap-tax"), "7.40");
  assert.equal(cash("swap-cash"), "177.60");
  assert.equal(cash("comparison"), "换股后比继续持有少拿 2.40 美元");
  function change(index, value) {
    controls[index].value = String(value);
    controls[index].trigger("input");
  }
  change(3, 27);
  assert.equal(cash("swap-cash"), "179.97");
  change(3, 28);
  assert.equal(cash("swap-cash"), "181.15");
  reset.trigger("click");
  change(1, 0);
  assert.equal(cash("hold-cash"), cash("swap-cash"));
  change(0, 100);
  change(1, 30);
  change(2, 50);
  change(3, 50);
  assert.equal(cash("comparison"), "换股后比继续持有少拿 10.50 美元");
  change(0, 0);
  assert.equal(cash("hold-cash"), cash("swap-cash"));
});

test("#25 P05 credit-tail", () => {
  // #25 P05 99,050 / 100,000 - 1 = -0.95% -> −1.0% matching static HTML
  const eqIn = makeEl({}, { value: "-35", min: "-55", max: "30" });
  const bgIn = makeEl({}, { value: "3", min: "1", max: "6" });
  const rTail = makeEl();
  runLab("static/notebook/credit-tail/ui.js", "[data-p05-tail]", {
    "[data-p05-eq-in]": eqIn,
    "[data-p05-bg-in]": bgIn,
    "[data-p05-rtail]": rTail,
    "[data-p05-preset]": [],
  });
  assert.equal(rTail.textContent, "\u22121.0%");
});
