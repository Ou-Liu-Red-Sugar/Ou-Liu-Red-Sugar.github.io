/* Interactive staged discount rate & 3-layer EV sensitivity lab for NB-F03. */
(function () {
  var ERP = 3.92;
  var G_SS = 2.5;
  var ROIIC_SS = 12.0;

  var PRESETS = {
    cafe: { rf: 4.5, lam: 1.0, roiic: 15, g: 2, tc: 5, label: "街角咖啡馆（稳态低增长）" },
    compounder: { rf: 4.5, lam: 0.85, roiic: 30, g: 14, tc: 8, label: "高 ROIIC 轻资产复利型" },
    heavy: { rf: 5.0, lam: 1.15, roiic: 14, g: 12, tc: 5, label: "重资产高投入扩产型" }
  };

  function syncSlider(el) {
    el.style.setProperty("--attr-min", el.min || "0");
    el.style.setProperty("--attr-max", el.max || "100");
    el.style.setProperty("--control-value", el.value);
  }

  function init(root) {
    var rfEl = root.querySelector('[data-f03-in="rf"]');
    var lamEl = root.querySelector('[data-f03-in="lam"]');
    var roiicEl = root.querySelector('[data-f03-in="roiic"]');
    var gEl = root.querySelector('[data-f03-in="g"]');
    var tcEl = root.querySelector('[data-f03-in="tc"]');
    if (!rfEl || !lamEl || !roiicEl || !gEl || !tcEl) return;

    var inputs = [rfEl, lamEl, roiicEl, gEl, tcEl];
    inputs.forEach(function (el) { el.disabled = false; });
    var presetWrap = root.querySelector(".lab-presets");
    if (presetWrap) presetWrap.hidden = false;
    var presetBtns = root.querySelectorAll("[data-f03-preset]");

    function setOut(k, v) {
      var el = root.querySelector('[data-f03-out="' + k + '"]');
      if (el) el.textContent = v;
    }

    function render(activeKey) {
      inputs.forEach(syncSlider);
      var rf = Number(rfEl.value);
      var lam = Number(lamEl.value);
      var roiic = Number(roiicEl.value);
      var g = Number(gEl.value);
      var tc = Number(tcEl.value);

      rfEl.setAttribute("aria-valuetext", rf.toFixed(1) + "%");
      lamEl.setAttribute("aria-valuetext", lam.toFixed(2));
      roiicEl.setAttribute("aria-valuetext", roiic.toFixed(0) + "%");
      gEl.setAttribute("aria-valuetext", g.toFixed(0) + "%");
      tcEl.setAttribute("aria-valuetext", tc.toFixed(0) + " 年");

      setOut("rf", rf.toFixed(1) + "%");
      setOut("lam", lam.toFixed(2));
      setOut("roiic", roiic.toFixed(0) + "%");
      setOut("g", g.toFixed(0) + "%");
      setOut("tc", tc.toFixed(0) + " 年");

      var ku = (rf + lam * ERP) / 100;
      var kuSs = (Math.min(4.5, rf) + lam * ERP) / 100;
      var b = Math.min(0.95, g / roiic);

      // Base NOPAT_0 = 10; Layer 1 = PV of flat base NOPAT_0 over Tc years;
      // Layer 2 = PV of incremental FCF during Tc (growth minus reinvestment);
      // Layer 3 = PV of steady-state terminal value after Tc.
      var nopat0 = 10;
      var nopat = nopat0;
      var pvTotalExp = 0;
      var pvBaseRunoff = 0;
      for (var t = 1; t <= tc; t++) {
        nopat = nopat * (1 + g / 100);
        var fcf = nopat * (1 - b);
        var df = Math.pow(1 + ku, t);
        pvTotalExp += fcf / df;
        pvBaseRunoff += nopat0 / df;
      }
      var bSs = G_SS / ROIIC_SS;
      var fcfTerm1 = nopat * (1 + G_SS / 100) * (1 - bSs);
      var tv = fcfTerm1 / Math.max(0.025, kuSs - G_SS / 100);
      var pvTv = tv / Math.pow(1 + ku, tc);

      var ev = pvTotalExp + pvTv;
      var evMult = ev / (nopat0 * (1 + g / 100));
      var l1Pct = Math.max(0, Math.min(100, (pvBaseRunoff / ev) * 100));
      var l3Pct = Math.max(0, Math.min(100 - l1Pct, (pvTv / ev) * 100));
      var l2Pct = Math.max(0, 100 - l1Pct - l3Pct);

      setOut("ku", (ku * 100).toFixed(2) + "%");
      setOut("reinv", (b * 100).toFixed(0) + "%");
      setOut("mult", evMult.toFixed(1) + "×");
      setOut("ev", ev.toFixed(1) + " 元");
      setOut("tv-share", l3Pct.toFixed(0) + "%");

      var s1 = root.querySelector('[data-f03-seg="l1"]');
      var s2 = root.querySelector('[data-f03-seg="l2"]');
      var s3 = root.querySelector('[data-f03-seg="l3"]');
      if (s1) { s1.style.width = l1Pct.toFixed(1) + "%"; s1.textContent = l1Pct > 16 ? "存量 " + l1Pct.toFixed(0) + "%" : ""; }
      if (s2) { s2.style.width = l2Pct.toFixed(1) + "%"; s2.textContent = l2Pct > 16 ? "增量 " + l2Pct.toFixed(0) + "%" : ""; }
      if (s3) { s3.style.width = l3Pct.toFixed(1) + "%"; s3.textContent = l3Pct > 16 ? "终值 " + l3Pct.toFixed(0) + "%" : ""; }

      var spread = roiic - ku * 100;
      var noteEl = root.querySelector("[data-f03-note]");
      if (noteEl) {
        if (spread <= 0.5) {
          noteEl.textContent = "增量 ROIIC（" + roiic + "%）几乎不高于无杠杆资本成本 " + (ku * 100).toFixed(1) + "%：增长越快反而吞噬越多资本（再投资率 " + (b * 100).toFixed(0) + "%），合理 EV/NOPAT 锁死在 " + evMult.toFixed(1) + "×。";
        } else if (l3Pct >= 72) {
          noteEl.textContent = "高久期警示：稳态终值占全部企业价值的 " + l3Pct.toFixed(0) + "%（隐含 " + evMult.toFixed(1) + "× EV/NOPAT）。无风险利率或 λ 稍上移，远期现值就会剧烈收缩。";
        } else {
          noteEl.textContent = "增量 ROIIC 跑赢无杠杆资本成本 +" + spread.toFixed(1) + " pp：基期 10 元 NOPAT 对应合理企业价值 " + ev.toFixed(1) + " 元（隐含 " + evMult.toFixed(1) + "× EV/NOPAT），其中终值占 " + l3Pct.toFixed(0) + "%。";
        }
      }

      presetBtns.forEach(function (btn) {
        btn.setAttribute("aria-pressed", btn.getAttribute("data-f03-preset") === activeKey ? "true" : "false");
      });
    }

    presetBtns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var key = btn.getAttribute("data-f03-preset");
        var p = PRESETS[key];
        if (!p) return;
        rfEl.value = String(p.rf);
        lamEl.value = String(p.lam);
        roiicEl.value = String(p.roiic);
        gEl.value = String(p.g);
        tcEl.value = String(p.tc);
        render(key);
      });
    });

    inputs.forEach(function (el) {
      el.addEventListener("input", function () { render(""); });
    });

    render("compounder");
  }

  document.querySelectorAll("[data-f03-dcf-lab]").forEach(init);
})();
