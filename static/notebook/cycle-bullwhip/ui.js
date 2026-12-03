/* Interactive bullwhip wave & buyer runway stress simulator for NB-D06. */
(function () {
  var PRESETS = {
    tea: { shock: 10, mult: 1.5, rigid: 20, label: "奶茶杯厂温和补库" },
    memory: { shock: 20, mult: 2.2, rigid: 45, label: "存储芯片剧烈周期（MU 镜鉴）" },
    ai: { shock: 25, mult: 1.8, rigid: 65, label: "高租约棘轮算力扩产" }
  };

  function syncSlider(el) {
    el.style.setProperty("--attr-min", el.min || "0");
    el.style.setProperty("--attr-max", el.max || "100");
    el.style.setProperty("--control-value", el.value);
  }

  function fmtSignedPct(n) {
    if (n > 0) return "+" + n + "%";
    if (n < 0) return "\u2212" + Math.abs(n) + "%";
    return "0%";
  }

  function init(root) {
    var shockEl = root.querySelector('[data-d06-in="shock"]');
    var multEl = root.querySelector('[data-d06-in="mult"]');
    var rigidEl = root.querySelector('[data-d06-in="rigid"]');
    if (!shockEl || !multEl || !rigidEl) return;
    [shockEl, multEl, rigidEl].forEach(function (el) { el.disabled = false; });

    var presetWrap = root.querySelector(".lab-presets");
    if (presetWrap) presetWrap.hidden = false;
    var presetBtns = root.querySelectorAll("[data-d06-preset]");

    var state = Object.assign({ key: "memory" }, PRESETS.memory);

    function setOut(k, v) {
      var el = root.querySelector('[data-d06-out="' + k + '"]');
      if (el) el.textContent = v;
    }

    function render() {
      [shockEl, multEl, rigidEl].forEach(syncSlider);
      shockEl.setAttribute("aria-valuetext", fmtSignedPct(state.shock));
      multEl.setAttribute("aria-valuetext", state.mult.toFixed(1) + " 倍");
      rigidEl.setAttribute("aria-valuetext", state.rigid + "%");

      setOut("shock", fmtSignedPct(state.shock));
      setOut("mult", state.mult.toFixed(1) + "×");
      setOut("rigid", state.rigid + "%");

      // 4-quarter wave: Q1 demand steps by shock%; Q2 holds; Q3 moderates toward baseline; Q4 returns to 100
      var d1 = 100 + state.shock;
      var d2 = d1;
      var d3 = 100 + Math.round(state.shock * 0.4);
      var d4 = 100;
      // Upstream orders amplify change via inventory target multiplier
      var o1 = Math.max(40, Math.round(100 + state.shock * (1 + state.mult)));
      var o2 = Math.max(40, Math.round(d2 + state.shock * state.mult * 0.4));
      var o3 = Math.max(30, Math.round(d3 - state.shock * state.mult * 0.9));
      var o4 = Math.max(25, Math.round(d4 - state.shock * state.mult * 0.4));

      var q1Shift = o1 - 100;
      var q3Swing = Math.round(((o3 - o1) / o1) * 100);
      // Rigid lease ratchet compresses buyer runway when demand cools: base cash 120, quarterly burn scales with rigid%
      var flexBurn = Math.max(4, (state.rigid / 100) * 32 + Math.abs(state.shock) * 0.35);
      var runwayMonths = Math.round((120 / flexBurn) * 3);
      var runwayTxt = runwayMonths >= 60 ? "60+ 个月" : runwayMonths + " 个月";

      setOut("peak", fmtSignedPct(q1Shift));
      setOut("drop", fmtSignedPct(q3Swing));
      setOut("runway", runwayTxt);

      var labels = state.shock === 0
        ? ["Q1 维持基准", "Q2 维持基准", "Q3 维持基准", "Q4 维持基准"]
        : state.shock < 0
          ? ["Q1 急刹砍单", "Q2 低位去库", "Q3 补库反弹", "Q4 回归均衡"]
          : ["Q1 抢货补库", "Q2 高位延续", "Q3 急刹去库", "Q4 探底出清"];

      var orders = [o1, o2, o3, o4];
      var demands = [d1, d2, d3, d4];
      var maxO = Math.max(160, o1, o2, o3, o4);
      for (var i = 0; i < 4; i++) {
        var l = root.querySelector('[data-d06-lbl="q' + (i + 1) + '"]');
        var b = root.querySelector('[data-d06-bar="q' + (i + 1) + '"]');
        var v = root.querySelector('[data-d06-val="q' + (i + 1) + '"]');
        if (l) l.textContent = labels[i];
        if (b) {
          b.style.width = Math.max(8, Math.min(100, (orders[i] / maxO) * 100)).toFixed(1) + "%";
          b.style.background = orders[i] >= 115 ? "#a8743f" : orders[i] < 85 ? "#b5483a" : "#145343";
        }
        if (v) v.textContent = orders[i] + "（终" + demands[i] + "）";
      }

      var noteEl = root.querySelector("[data-d06-note]");
      if (noteEl) {
        if (state.shock > 0) {
          noteEl.textContent = "终端仅增长 " + fmtSignedPct(state.shock) + "，经 " + state.mult.toFixed(1) + "× 安全库存放大后，上游 Q1 订单冲至 " + o1 + "、Q3 急跌至 " + o3 + "（高点回撤 " + fmtSignedPct(q3Swing) + "）；在不可撤销租约占 " + state.rigid + "% 下，紧缩期现金跑道约 " + runwayTxt + "。";
        } else if (state.shock < 0) {
          noteEl.textContent = "终端收缩 " + fmtSignedPct(state.shock) + "，经 " + state.mult.toFixed(1) + "× 去库放大后，上游 Q1 订单骤降至 " + o1 + "（较基准 " + fmtSignedPct(q1Shift) + "），待渠道库存出清后 Q3 回补至 " + o3 + "（Q1 至 Q3 摆幅 " + fmtSignedPct(q3Swing) + "）；不可撤销租约占 " + state.rigid + "% 下，紧缩期现金跑道约 " + runwayTxt + "。";
        } else {
          noteEl.textContent = "终端需求持平（0%），渠道不触发安全库存加减，上游四季订单维持基准 100；高不可撤销租约占比（" + state.rigid + "%）在平稳期暂不爆发，一旦转入衰退则会迅速压缩现金跑道。";
        }
      }

      presetBtns.forEach(function (b) { b.setAttribute("aria-pressed", b.getAttribute("data-d06-preset") === state.key ? "true" : "false"); });
    }

    presetBtns.forEach(function (b) {
      b.addEventListener("click", function () {
        var k = b.getAttribute("data-d06-preset");
        if (!PRESETS[k]) return;
        state = Object.assign({ key: k }, PRESETS[k]);
        shockEl.value = String(state.shock);
        multEl.value = String(state.mult);
        rigidEl.value = String(state.rigid);
        render();
      });
    });
    shockEl.addEventListener("input", function () { state.shock = Number(shockEl.value); state.key = ""; render(); });
    multEl.addEventListener("input", function () { state.mult = Number(multEl.value); state.key = ""; render(); });
    rigidEl.addEventListener("input", function () { state.rigid = Number(rigidEl.value); state.key = ""; render(); });

    shockEl.value = String(state.shock);
    multEl.value = String(state.mult);
    rigidEl.value = String(state.rigid);
    render();
  }

  document.querySelectorAll("[data-d06-cycle-lab]").forEach(init);
})();
