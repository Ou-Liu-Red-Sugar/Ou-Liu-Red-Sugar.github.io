/* Interactive hurdle waterfall & switching-friction simulator for NB-M02. */
(function () {
  var PRESETS = {
    notax: { gross: 14.5, rf: 4.1, gain: 60, taxRate: 0.0, hedge: true, label: "零佣免利得税账户" },
    ltcg: { gross: 15.0, rf: 4.1, gain: 60, taxRate: 0.238, hedge: true, label: "美股应税长期浮盈换仓" },
    stcg: { gross: 15.0, rf: 4.1, gain: 60, taxRate: 0.37, hedge: true, label: "美股应税短期换仓" }
  };

  function syncSlider(el) {
    el.style.setProperty("--attr-min", el.min || "0");
    el.style.setProperty("--attr-max", el.max || "100");
    el.style.setProperty("--control-value", el.value);
  }

  function init(root) {
    var grossEl = root.querySelector('[data-m02-in="gross"]');
    var rfEl = root.querySelector('[data-m02-in="rf"]');
    var gainEl = root.querySelector('[data-m02-in="gain"]');
    if (!grossEl || !rfEl || !gainEl) return;
    [grossEl, rfEl, gainEl].forEach(function (el) { el.disabled = false; });

    var presetWrap = root.querySelector(".lab-presets");
    if (presetWrap) presetWrap.hidden = false;
    var presetBtns = root.querySelectorAll("[data-m02-preset]");
    var hedgeBtn = root.querySelector('[data-m02-toggle="hedge"]');

    var state = Object.assign({ key: "notax" }, PRESETS.notax);

    function setOut(k, v) {
      var el = root.querySelector('[data-m02-out="' + k + '"]');
      if (el) el.textContent = v;
    }

    function render() {
      [grossEl, rfEl, gainEl].forEach(syncSlider);
      grossEl.setAttribute("aria-valuetext", state.gross.toFixed(1) + "%");
      rfEl.setAttribute("aria-valuetext", state.rf.toFixed(1) + "%");
      gainEl.setAttribute("aria-valuetext", state.gain + "%");

      setOut("gross", state.gross.toFixed(1) + "%");
      setOut("rf", state.rf.toFixed(1) + "%");
      setOut("gain", state.gain + "%");

      var hedgeCost = state.hedge ? 1.4 : 0.0;
      // Low/zero-commission liquid equity execution spread ~0.05% annualized;
      // embedded gain fraction g/(1+g) taxed at taxRate, amortized over 2-year holding horizon.
      var execFriction = 0.05;
      var gainFrac = state.gain / (100 + state.gain);
      var realizedTaxDrag = (gainFrac * state.taxRate * 100) / 2;
      var switchDrag = realizedTaxDrag + execFriction;
      var netSpread = state.gross - state.rf - hedgeCost - switchDrag;

      setOut("hedge-drag", "\u2212" + hedgeCost.toFixed(1) + " pp");
      setOut("tax-drag", "\u2212" + switchDrag.toFixed(2) + " pp");
      var netEl = root.querySelector('[data-m02-out="net"]');
      if (netEl) {
        netEl.textContent = (netSpread >= 0 ? "+" : "\u2212") + Math.abs(netSpread).toFixed(1) + " pp";
        netEl.className = netSpread >= 5.0 ? "is-pos" : netSpread >= 2.0 ? "is-warn" : "is-neg";
      }

      var verdictEl = root.querySelector('[data-m02-out="verdict"]');
      var verdict, cls;
      if (netSpread >= 5.0) {
        verdict = "跨过宽漏斗 · 可进核心/成长弹性仓";
        cls = "is-pos";
      } else if (netSpread >= 2.0) {
        verdict = "灰区偏薄 · 暂留短债观察";
        cls = "is-warn";
      } else {
        verdict = "未过门槛 · 拒绝换仓/留短债";
        cls = "is-neg";
      }
      if (verdictEl) {
        verdictEl.textContent = verdict;
        verdictEl.className = cls;
      }

      var scale = Math.max(25, state.gross);
      function paintBar(k, val, color) {
        var b = root.querySelector('[data-m02-bar="' + k + '"]');
        if (b) {
          b.style.width = Math.max(2, Math.min(100, (Math.abs(val) / scale) * 100)).toFixed(1) + "%";
          b.style.background = color;
        }
      }
      paintBar("gross", state.gross, "#4e8777");
      paintBar("rf", state.rf, "#a8743f");
      paintBar("cost", hedgeCost + switchDrag, "#b5483a");
      paintBar("net", Math.max(0, netSpread), netSpread >= 5 ? "#145343" : netSpread >= 2 ? "#a8743f" : "#b5483a");

      var noteEl = root.querySelector("[data-m02-note]");
      if (noteEl) {
        if (state.rf <= 1.0) {
          noteEl.textContent = "低实际利率提示：短债票息仅 " + state.rf.toFixed(1) + "%，账户宜保留核心宽基/复利底仓防长期踏空，增量资金仍须对照净补偿 " + (netSpread >= 0 ? "+" : "\u2212") + Math.abs(netSpread).toFixed(1) + " pp 决策。";
        } else if (realizedTaxDrag === 0) {
          noteEl.textContent = "低／零佣金且无即期资本利得税：换仓执行价差摩擦仅约 \u22120.05 pp，几乎不构成换股阻力，只要新标的净进攻补偿（" + (netSpread >= 0 ? "+" : "\u2212") + Math.abs(netSpread).toFixed(1) + " pp）明显更优即可果断调仓。";
        } else if (realizedTaxDrag > 3.0) {
          noteEl.textContent = "税务锁仓效应显著：低佣金下真正构成门槛的是卖出浮盈 " + state.gain + "% 旧仓触发的即期利得税（折合两年期年化拖拽 \u2212" + realizedTaxDrag.toFixed(1) + " pp），新标的赔率须明显高出一截才值得换仓。";
        } else {
          noteEl.textContent = "从 " + state.gross.toFixed(1) + "% 毛回报扣除短债基准（" + state.rf.toFixed(1) + "%）、保护预算（" + hedgeCost.toFixed(1) + " pp）与税费摩擦（" + switchDrag.toFixed(2) + " pp）后，净进攻补偿为 " + (netSpread >= 0 ? "+" : "\u2212") + Math.abs(netSpread).toFixed(1) + " pp。";
        }
      }

      presetBtns.forEach(function (b) { b.setAttribute("aria-pressed", b.getAttribute("data-m02-preset") === state.key ? "true" : "false"); });
      if (hedgeBtn) hedgeBtn.setAttribute("aria-pressed", state.hedge ? "true" : "false");
    }

    presetBtns.forEach(function (b) {
      b.addEventListener("click", function () {
        var k = b.getAttribute("data-m02-preset");
        if (!PRESETS[k]) return;
        state = Object.assign({ key: k }, PRESETS[k]);
        grossEl.value = String(state.gross);
        rfEl.value = String(state.rf);
        gainEl.value = String(state.gain);
        render();
      });
    });
    if (hedgeBtn) hedgeBtn.addEventListener("click", function () { state.hedge = !state.hedge; state.key = ""; render(); });
    grossEl.addEventListener("input", function () { state.gross = Number(grossEl.value); state.key = ""; render(); });
    rfEl.addEventListener("input", function () { state.rf = Number(rfEl.value); state.key = ""; render(); });
    gainEl.addEventListener("input", function () { state.gain = Number(gainEl.value); state.key = ""; render(); });

    grossEl.value = String(state.gross);
    rfEl.value = String(state.rf);
    gainEl.value = String(state.gain);
    render();
  }

  document.querySelectorAll("[data-m02-hurdle-lab]").forEach(init);
})();
