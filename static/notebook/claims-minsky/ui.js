/* Interactive claims bridge & Minsky financing-window dilution sandbox for NB-F04. */
(function () {
  var PRESETS = {
    shop: { ev: 1000, cash: 150, debtFace: 250, debtFv: 240, lease: 100, finDebt: 0, shares: 10, gap: 0, disc: 15, ocf: 120, maint: 35, due: 45, fvMode: false, stripFin: true, win: "open" },
    tech: { ev: 2800, cash: 400, debtFace: 500, debtFv: 445, lease: 180, finDebt: 0, shares: 20, gap: 120, disc: 10, ocf: 380, maint: 90, due: 110, fvMode: true, stripFin: true, win: "open" },
    levered: { ev: 1400, cash: 100, debtFace: 550, debtFv: 460, lease: 250, finDebt: 180, shares: 12, gap: 240, disc: 45, ocf: 140, maint: 95, due: 130, fvMode: false, stripFin: false, win: "closed" }
  };

  function syncSlider(el) {
    el.style.setProperty("--attr-min", el.min || "0");
    el.style.setProperty("--attr-max", el.max || "100");
    el.style.setProperty("--control-value", el.value);
  }

  function init(root) {
    var gapEl = root.querySelector('[data-f04-in="gap"]');
    var discEl = root.querySelector('[data-f04-in="disc"]');
    if (!gapEl || !discEl) return;
    gapEl.disabled = false;
    discEl.disabled = false;

    var presetWrap = root.querySelector(".lab-presets");
    if (presetWrap) presetWrap.hidden = false;
    var presetBtns = root.querySelectorAll("[data-f04-preset]");
    var winBtns = root.querySelectorAll("[data-f04-win]");
    var fvBtn = root.querySelector('[data-f04-toggle="fv"]');
    var finBtn = root.querySelector('[data-f04-toggle="fin"]');

    var state = Object.assign({ key: "tech" }, PRESETS.tech);

    function setOut(k, v) {
      var el = root.querySelector('[data-f04-out="' + k + '"]');
      if (el) el.textContent = v;
    }

    function render() {
      syncSlider(gapEl);
      syncSlider(discEl);
      gapEl.setAttribute("aria-valuetext", state.gap + " 元");
      discEl.setAttribute("aria-valuetext", state.disc + "%");
      setOut("gap", state.gap + " 元");
      setOut("disc", state.disc + "%");

      // Only apply fair-value deduction when discount is rate-driven (non-closed credit window)
      var debtDeduct = (state.fvMode && state.win !== "closed") ? state.debtFv : state.debtFace;
      var finDeduct = state.stripFin ? 0 : state.finDebt;
      var eqBefore = Math.max(0, state.ev + state.cash - debtDeduct - state.lease - finDeduct);
      var basePerShare = eqBefore / state.shares;

      // Financing window share dilution
      var eqShareFrac = state.win === "open" ? 0.0 : state.win === "narrow" ? 0.5 : 1.0;
      var eqRaise = state.gap * eqShareFrac;
      var issuePrice = Math.max(10, basePerShare * (1 - state.disc / 100));
      var newShares = eqRaise > 0 ? eqRaise / issuePrice : 0;
      var totalShares = state.shares + newShares;
      // Under narrow/closed windows, debt-funded gap increases net debt; equity-funded gap brings in cash used for deficit
      var perShare = (eqBefore) / totalShares;
      var dilPct = ((totalShares - state.shares) / state.shares) * 100;

      // Dual Minsky check
      var rigidCov = (state.ocf - state.maint) / state.due;
      var expCov = (state.ocf - state.maint - state.gap * 0.5) / state.due;

      setOut("debt-used", debtDeduct + (finDeduct > 0 ? " + " + finDeduct + "(误含金融债)" : "") + " 元");
      setOut("eq-val", eqBefore.toFixed(0) + " 元");
      setOut("shares", totalShares.toFixed(2) + " 股 (+" + dilPct.toFixed(1) + "%)");
      setOut("pps", perShare.toFixed(1) + " 元/股");
      setOut("minsky", rigidCov.toFixed(2) + "×（维持） / " + expCov.toFixed(2) + "×（扩产）");

      var maxBar = Math.max(state.ev, eqBefore, 1000);
      function setBar(k, val, cls) {
        var b = root.querySelector('[data-f04-bar="' + k + '"]');
        if (b) {
          b.style.width = Math.max(2, Math.min(100, (val / maxBar) * 100)).toFixed(1) + "%";
          b.style.background = cls;
        }
      }
      setBar("ev", state.ev, "#4e8777");
      setBar("claims", debtDeduct + state.lease + finDeduct, "#b5483a");
      setBar("eq", eqBefore, "#145343");

      var noteEl = root.querySelector("[data-f04-note]");
      if (noteEl) {
        if (state.win === "closed" && state.gap > 0) {
          noteEl.textContent = "窗口关闭触发救援增发：按 " + state.disc + "% 折价增发 " + newShares.toFixed(2) + " 股填平 " + state.gap + " 元缺口，老股东每股价值由 " + basePerShare.toFixed(1) + " 元摊薄至 " + perShare.toFixed(1) + " 元（信用违约期旧债强制按面值扣除）。";
        } else if (!state.stripFin && state.finDebt > 0) {
          noteEl.textContent = "口径警示：未剥离金融子公司债务 " + state.finDebt + " 元，导致工业权益被错误压低，每股价值少算 " + (state.finDebt / totalShares).toFixed(1) + " 元。";
        } else if (state.fvMode && state.debtFace > state.debtFv) {
          noteEl.textContent = "久期折价校准：低息旧债按公允价值 " + state.debtFv + " 元而非面值 " + state.debtFace + " 元扣除，归还了低利率锁息创造的 +" + (state.debtFace - state.debtFv) + " 元股东价值；维持性 Minsky 覆盖 " + rigidCov.toFixed(2) + "×。";
        } else {
          noteEl.textContent = "当前窗口" + (state.win === "open" ? "畅通（债权续贷，0 增发稀释）" : "收窄（半股半债补缺口）") + "，每股净得 " + perShare.toFixed(1) + " 元；维持性刚性覆盖 " + rigidCov.toFixed(2) + "×。";
        }
      }

      presetBtns.forEach(function (b) { b.setAttribute("aria-pressed", b.getAttribute("data-f04-preset") === state.key ? "true" : "false"); });
      winBtns.forEach(function (b) { b.setAttribute("aria-pressed", b.getAttribute("data-f04-win") === state.win ? "true" : "false"); });
      if (fvBtn) fvBtn.setAttribute("aria-pressed", state.fvMode ? "true" : "false");
      if (finBtn) finBtn.setAttribute("aria-pressed", state.stripFin ? "true" : "false");
    }

    presetBtns.forEach(function (b) {
      b.addEventListener("click", function () {
        var k = b.getAttribute("data-f04-preset");
        if (!PRESETS[k]) return;
        state = Object.assign({ key: k }, PRESETS[k]);
        gapEl.value = String(state.gap);
        discEl.value = String(state.disc);
        render();
      });
    });
    winBtns.forEach(function (b) {
      b.addEventListener("click", function () {
        state.win = b.getAttribute("data-f04-win");
        state.key = "";
        render();
      });
    });
    if (fvBtn) fvBtn.addEventListener("click", function () { state.fvMode = !state.fvMode; state.key = ""; render(); });
    if (finBtn) finBtn.addEventListener("click", function () { state.stripFin = !state.stripFin; state.key = ""; render(); });
    gapEl.addEventListener("input", function () { state.gap = Number(gapEl.value); state.key = ""; render(); });
    discEl.addEventListener("input", function () { state.disc = Number(discEl.value); state.key = ""; render(); });

    gapEl.value = String(state.gap);
    discEl.value = String(state.disc);
    render();
  }

  document.querySelectorAll("[data-f04-bridge-lab]").forEach(init);
})();
