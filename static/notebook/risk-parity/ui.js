(function () {
  var SIGMA_S = 0.172; /* 2011-2020 SPY annualized vol */
  var DEFAULT_SIGMA_B = 0.059; /* 2011-2020 IEF annualized vol */

  function syncSlider(el) {
    el.style.setProperty("--attr-min", el.min || "0");
    el.style.setProperty("--attr-max", el.max || "100");
    el.style.setProperty("--control-value", el.value);
  }

  function fmtSigned(v, digits) {
    var d = typeof digits === "number" ? digits : 1;
    var n = Math.abs(v) < 0.05 ? 0 : v;
    if (n < 0) return "\u2212" + Math.abs(n).toFixed(d) + "%";
    return n.toFixed(d) + "%";
  }

  function fmtCorr(v) {
    var n = Math.abs(v) < 0.005 ? 0 : v;
    if (n > 0) return "+" + n.toFixed(2);
    if (n < 0) return "\u2212" + Math.abs(n).toFixed(2);
    return "0.00";
  }

  function initRcLab(root) {
    var wIn = root.querySelector("[data-p04-w-in]");
    var cIn = root.querySelector("[data-p04-c-in]");
    var wOut = root.querySelector("[data-p04-w-out]");
    var cOut = root.querySelector("[data-p04-c-out]");
    var presetsWrap = root.querySelector(".p04-presets");
    var presets = root.querySelectorAll("[data-p04-preset]");

    var capSBar = root.querySelector("[data-p04-cap-s]");
    var capBBar = root.querySelector("[data-p04-cap-b]");
    var capSVal = root.querySelector("[data-p04-cap-s-val]");
    var capBVal = root.querySelector("[data-p04-cap-b-val]");

    var rcSBar = root.querySelector("[data-p04-rc-s]");
    var rcBBar = root.querySelector("[data-p04-rc-b]");
    var rcSVal = root.querySelector("[data-p04-rc-s-val]");
    var rcBVal = root.querySelector("[data-p04-rc-b-val]");

    var volEl = root.querySelector("[data-p04-vol]");
    var sigmasEl = root.querySelector("[data-p04-sigmas]");
    var noteEl = root.querySelector("[data-p04-note]");

    if (!wIn || !cIn) return;
    wIn.disabled = false;
    cIn.disabled = false;
    if (presetsWrap) presetsWrap.hidden = false;

    var sigmaB = DEFAULT_SIGMA_B;

    function render() {
      syncSlider(wIn);
      syncSlider(cIn);
      var wsPct = parseFloat(wIn.value);
      var ws = wsPct / 100;
      var wb = 1 - ws;
      var rho = parseFloat(cIn.value);

      var vs = ws * ws * SIGMA_S * SIGMA_S;
      var vb = wb * wb * sigmaB * sigmaB;
      var cov = ws * wb * rho * SIGMA_S * sigmaB;
      var pVar = Math.max(vs + vb + 2 * cov, 1e-8);
      var pVol = Math.sqrt(pVar) * 100;

      var rcS = ((vs + cov) / pVar) * 100;
      var rcB = 100 - rcS;

      var wTxt = wsPct.toFixed(1).replace(/\.0$/, "") + "% / " + (100 - wsPct).toFixed(1).replace(/\.0$/, "") + "%";
      var cTxt = fmtCorr(rho);
      if (wOut) wOut.textContent = wTxt;
      if (cOut) cOut.textContent = cTxt;
      wIn.setAttribute("aria-valuetext", "股票 " + wsPct.toFixed(1).replace(/\.0$/, "") + "%，债券 " + (100 - wsPct).toFixed(1).replace(/\.0$/, "") + "%");
      cIn.setAttribute("aria-valuetext", cTxt);

      if (capSBar) capSBar.style.width = wsPct.toFixed(1) + "%";
      if (capBBar) capBBar.style.width = (100 - wsPct).toFixed(1) + "%";
      if (capSVal) capSVal.textContent = wsPct.toFixed(1).replace(/\.0$/, "") + "%";
      if (capBVal) capBVal.textContent = (100 - wsPct).toFixed(1).replace(/\.0$/, "") + "%";

      /* Clamp visual stacked bar between 0% and 100% while displaying exact signed % */
      var barS = Math.max(0, Math.min(100, rcS));
      var barB = Math.max(0, Math.min(100, 100 - barS));
      if (rcSBar) rcSBar.style.width = barS.toFixed(1) + "%";
      if (rcBBar) rcBBar.style.width = barB.toFixed(1) + "%";
      if (rcSVal) rcSVal.textContent = fmtSigned(rcS, 1);
      if (rcBVal) rcBVal.textContent = fmtSigned(rcB, 1);
      if (volEl) volEl.textContent = pVol.toFixed(1) + "%";
      if (sigmasEl) {
        sigmasEl.textContent =
          "股票 17.2% · 债券 " + (sigmaB * 100).toFixed(1) + "%" + (sigmaB > 0.07 ? "（2022 债波跳升）" : "");
      }

      if (noteEl) {
        if (sigmaB > 0.07 && Math.abs(wsPct - 25.5) <= 2 && Math.abs(rcS - 50) > 2.5) {
          noteEl.textContent =
            "2022 债波跳升至 " + (sigmaB * 100).toFixed(1) + "% 后，沿用平静期权重会让债券贡献 " +
            fmtSigned(rcB, 1) + " 风险（股票 " + fmtSigned(rcS, 1) + "），组合总波动跃至 " +
            pVol.toFixed(1) + "%——说明波动率体制切换会直接打破静态 50/50 风险平价。";
        } else if (sigmaB > 0.07 && Math.abs(rcS - 50) <= 2.5) {
          noteEl.textContent =
            "2022 债波跳升至 " + (sigmaB * 100).toFixed(1) + "% 下，当前权重（" + wTxt +
            "）已将股债风险贡献重调回约 " + fmtSigned(rcS, 1) + " / " + fmtSigned(rcB, 1) +
            "，但底层债波抬升仍使组合总波动维持在 " + pVol.toFixed(1) + "%。";
        } else if (sigmaB > 0.07) {
          noteEl.textContent =
            "2022 债波跳升至 " + (sigmaB * 100).toFixed(1) + "% 下，当前权重（" + wTxt +
            "）对应股票贡献 " + fmtSigned(rcS, 1) + " 风险、债券贡献 " + fmtSigned(rcB, 1) +
            " 风险，组合总波动为 " + pVol.toFixed(1) + "%。";
        } else if (rcB < -0.5) {
          noteEl.textContent =
            "\u80a1\u7968\u4ec5\u5360 " + wsPct.toFixed(1).replace(/\.0$/, "") + "% \u8d44\u91d1\uff0c\u5374\u8d21\u732e\u4e86 " +
            fmtSigned(rcS, 1) + " \u7684\u6ce2\u52a8\uff1b\u503a\u5238\u56e0\u8d1f\u76f8\u5173\u5448\u73b0 " + fmtSigned(rcB, 1) +
            " \u7684\u5bf9\u51b2\u8d21\u732e\uff0c\u7ec4\u5408\u8d70\u52bf\u51e0\u4e4e\u5168\u7531\u80a1\u5e02\u4e3b\u5bfc\u3002";
        } else if (Math.abs(rcS - 50) <= 2.5) {
          noteEl.textContent =
            "\u6309\u6ce2\u52a8\u5012\u6570\u914d\u6bd4\u65f6\uff0c\u80a1\u503a\u98ce\u9669\u8d21\u732e\u7a33\u5b9a\u5728\u7ea6 50% / 50%\uff1b\u4f46\u5927\u5934\u8d44\u91d1\u843d\u5728\u4f4e\u6ce2\u503a\u5238\u4e0a\uff0c\u7ec4\u5408\u603b\u6ce2\u52a8\u964d\u81f3 " +
            pVol.toFixed(1) + "%\uff0c\u4e14\u76f8\u5173\u6027\u7ffb\u6b63\u4ecd\u4f1a\u63a8\u9ad8\u603b\u6ce2\u52a8\u3002";
        } else if (rcS > 80) {
          noteEl.textContent =
            "\u867d\u7136\u8d44\u91d1\u50cf\u662f\u5206\u6563\u914d\u7f6e\uff0c\u80a1\u7968\u4ecd\u5360\u636e " + fmtSigned(rcS, 1) +
            " \u7684\u7ec4\u5408\u98ce\u9669\uff0c\u7ec4\u5408\u5e74\u5316\u6ce2\u52a8\u4e3a " + pVol.toFixed(1) + "%\u3002";
        } else {
          noteEl.textContent =
            "\u5f53\u524d\u80a1\u7968\u8d21\u732e " + fmtSigned(rcS, 1) + " \u98ce\u9669\u3001\u503a\u5238\u8d21\u732e " + fmtSigned(rcB, 1) +
            " \u98ce\u9669\uff0c\u7ec4\u5408\u5e74\u5316\u6ce2\u52a8\u7387\u4e3a " + pVol.toFixed(1) + "%\u3002";
        }
      }

      var key2 = wsPct.toFixed(1) + "," + rho.toFixed(2);
      var key3 = key2 + "," + (sigmaB * 100).toFixed(1);
      presets.forEach(function (btn) {
        var pv = btn.getAttribute("data-p04-preset") || "";
        var match = pv.split(",").length === 3 ? pv === key3 : (Math.abs(sigmaB - DEFAULT_SIGMA_B) < 0.001 && pv === key2);
        btn.setAttribute("aria-pressed", match ? "true" : "false");
      });
    }

    wIn.addEventListener("input", render);
    cIn.addEventListener("input", render);
    presets.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var parts = (btn.getAttribute("data-p04-preset") || "").split(",");
        if (parts.length < 2) return;
        wIn.value = parts[0];
        cIn.value = parts[1];
        sigmaB = parts.length >= 3 ? parseFloat(parts[2]) / 100 : DEFAULT_SIGMA_B;
        render();
      });
    });

    render();
  }

  document.querySelectorAll("[data-p04-rc]").forEach(initRcLab);
})();
