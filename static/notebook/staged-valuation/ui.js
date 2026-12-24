/* Interactive staged discount rate & 3-layer EV sensitivity lab for NB-F03. */
(function () {
  var ERP = 3.92;
  var G_SS = 2.5;
  var ROIIC_SS = 12.0;

  var PRESETS = {
    cafe: { rf: 4.5, lam: 1.0, roiic: 15, g: 2, tc: 5, label: "街角咖啡馆（稳态低增长）" },
    compounder: { rf: 4.5, lam: 0.85, roiic: 30, g: 14, tc: 8, label: "高 ROIIC 轻资产复利型" },
    growth: { rf: 4.5, lam: 1.10, roiic: 22, g: 24, tc: 8, label: "早期高成长（负 FCF 扩产）" },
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
    var evLbl = root.querySelector("[data-f03-ev-lbl]");
    var evOutEl = root.querySelector('[data-f03-out="ev"]');
    var multOutEl = root.querySelector('[data-f03-out="mult"]');
    var stackEl = root.querySelector(".lab-stack");
    var legendEl = root.querySelector(".lab-stack-legend");
    var defaultLegendHtml = legendEl ? legendEl.innerHTML : "";

    function fmtVal(v) {
      return (v < 0 ? "\u2212" : "") + Math.abs(v).toFixed(1);
    }

    function fmtSigned(v) {
      return (v < 0 ? "\u2212" : "+") + Math.abs(v).toFixed(1);
    }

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
      // Allow b > 100% so early high-growth firms with negative near-term FCF can be modeled cleanly
      var b = g / roiic;

      var nopat0 = 10;
      var nopat = nopat0;
      var pvTotalExp = 0;
      var pvBaseExp = 0;
      for (var t = 1; t <= tc; t++) {
        nopat = nopat * (1 + g / 100);
        var fcf = nopat * (1 - b);
        var df = Math.pow(1 + ku, t);
        pvTotalExp += fcf / df;
        pvBaseExp += nopat0 / df;
      }
      var bSs = G_SS / ROIIC_SS;
      var fcfTerm1 = nopat * (1 + G_SS / 100) * (1 - bSs);
      var denom = kuSs - G_SS / 100;
      var nonConv = denom <= 0;
      var dfTc = Math.pow(1 + ku, tc);
      var tv = nonConv ? NaN : fcfTerm1 / denom;
      var pvTv = nonConv ? NaN : tv / dfTc;

      // Raw signed path present value (never clamped to fake positive EV)
      var ev = nonConv ? NaN : pvTotalExp + pvTv;

      // True economic 3-layer decomposition (McKinsey/Mauboussin):
      // Layer 1 = zero-growth franchise base (NOPAT_0 perpetuity);
      // Layer 2 = NPV of reinvestment during competitive-advantage window T_c;
      // Layer 3 = incremental terminal value from steady-state ROIIC_SS vs ku_ss after T_c.
      var vBase = pvBaseExp + (nopat0 / kuSs) / dfTc;
      var vNoExcessTerm = pvTotalExp + (nopat / kuSs) / dfTc;
      var vMoat = vNoExcessTerm - vBase;
      var vTermExcess = nonConv ? NaN : ev - vNoExcessTerm;

      setOut("ku", (ku * 100).toFixed(2) + "%");
      setOut("reinv", (b * 100).toFixed(0) + "%" + (b > 1 ? " 负 FCF" : ""));

      var spread = roiic - ku * 100;
      var noteEl = root.querySelector("[data-f03-note]");

      if (nonConv || ev <= 0) {
        if (evLbl) evLbl.textContent = "按当前假设算出的净现值";
        setOut("ev", nonConv ? "不收敛" : fmtVal(ev) + " 元");
        if (evOutEl) evOutEl.className = "is-neg";
        setOut("mult", "—");
        if (multOutEl) multOutEl.className = "is-neg";
        setOut("tv-share", "—");
        if (stackEl) stackEl.hidden = true;
        if (legendEl) {
          legendEl.textContent = nonConv
            ? "稳态折现率不高于永续增速，终值不收敛。"
            : "底座 " + fmtVal(vBase) + " · 再投 " + fmtSigned(vMoat) + " · 稳态 " + fmtSigned(vTermExcess) + " ＝ " + fmtVal(ev) + " 元";
        }
        if (noteEl) {
          noteEl.textContent = nonConv
            ? "稳态折现率 k_u,ss（" + (kuSs * 100).toFixed(2) + "%）不高于永续增速（" + G_SS + "%），永续终值不收敛。"
            : "增量 ROIIC（" + roiic + "%）低于 k_u（" + (ku * 100).toFixed(1) + "%）且高再投资率（" + (b * 100).toFixed(0) + "%）持续吞噬现金流，按当前假设算出的净现值为 " + fmtVal(ev) + " 元，正向市场倍数与构成占比不适用。";
        }
      } else {
        var evMult = ev / (nopat0 * (1 + g / 100));
        var tvDurationPct = (pvTv / ev) * 100;
        if (evLbl) evLbl.textContent = "基期 10 元 EV";
        setOut("ev", ev.toFixed(1) + " 元");
        if (evOutEl) evOutEl.className = "";
        setOut("mult", evMult.toFixed(1) + "×");
        if (multOutEl) multOutEl.className = vMoat < 0 ? "is-warn" : "is-pos";
        setOut("tv-share", tvDurationPct.toFixed(0) + "%");

        var hasNegLayer = vMoat < 0 || vTermExcess < 0;
        if (hasNegLayer) {
          if (stackEl) stackEl.hidden = true;
          if (legendEl) {
            legendEl.textContent = "底座 " + fmtVal(vBase) + " · 再投 " + fmtSigned(vMoat) + " · 稳态 " + fmtSigned(vTermExcess) + " ＝ " + ev.toFixed(1) + " 元";
          }
        } else {
          var l1Pct = Math.max(0, Math.min(100, (vBase / ev) * 100));
          var l3Pct = Math.max(0, Math.min(100 - l1Pct, (vTermExcess / ev) * 100));
          var l2Pct = Math.max(0, 100 - l1Pct - l3Pct);
          if (stackEl) stackEl.hidden = false;
          if (legendEl) legendEl.innerHTML = defaultLegendHtml;
          var s1 = root.querySelector('[data-f03-seg="l1"]');
          var s2 = root.querySelector('[data-f03-seg="l2"]');
          var s3 = root.querySelector('[data-f03-seg="l3"]');
          if (s1) {
            s1.style.width = l1Pct.toFixed(1) + "%";
            s1.textContent = l1Pct >= 28 ? "存量底座 " + l1Pct.toFixed(0) + "%" : l1Pct >= 18 ? "存量 " + l1Pct.toFixed(0) + "%" : l1Pct >= 10 ? l1Pct.toFixed(0) + "%" : "";
          }
          if (s2) {
            s2.style.width = l2Pct.toFixed(1) + "%";
            s2.textContent = l2Pct >= 28 ? "优势再投 " + l2Pct.toFixed(0) + "%" : l2Pct >= 18 ? "优势 " + l2Pct.toFixed(0) + "%" : l2Pct >= 10 ? l2Pct.toFixed(0) + "%" : "";
          }
          if (s3) {
            s3.style.width = l3Pct.toFixed(1) + "%";
            s3.textContent = l3Pct >= 28 ? "稳态超额 " + l3Pct.toFixed(0) + "%" : l3Pct >= 18 ? "超额 " + l3Pct.toFixed(0) + "%" : l3Pct >= 10 ? l3Pct.toFixed(0) + "%" : "";
          }
        }

        if (noteEl) {
          if (vMoat < -0.5 || spread <= 0.5) {
            noteEl.textContent = "增量 ROIIC（" + roiic + "%）几乎不高于 k_u（" + (ku * 100).toFixed(1) + "%）：再投资率 " + (b * 100).toFixed(0) + "% 吞噬资本，优势再投净现值 " + fmtSigned(vMoat) + " 元，合理 EV/NOPAT 压低至 " + evMult.toFixed(1) + "×。";
          } else if (b > 1.0) {
            noteEl.textContent = "高成长负 FCF 期（b = " + (b * 100).toFixed(0) + "%）：ROIIC（" + roiic + "%）跑赢 k_u（" + (ku * 100).toFixed(1) + "%），优势再投占 EV " + ((vMoat / ev) * 100).toFixed(0) + "%（" + evMult.toFixed(1) + "×）；当期 P/E 失灵，终值现值占 EV " + tvDurationPct.toFixed(0) + "%，对利率敏感。";
          } else {
            noteEl.textContent = "增量 ROIIC 跑赢 k_u +" + spread.toFixed(1) + " pp：优势再投贡献 " + ((vMoat / ev) * 100).toFixed(0) + "% EV（稳态超额 " + ((vTermExcess / ev) * 100).toFixed(0) + "%），隐含 " + evMult.toFixed(1) + "×；终值现值占 EV " + tvDurationPct.toFixed(0) + "%，对利率与 λ_u 敏感。";
          }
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
