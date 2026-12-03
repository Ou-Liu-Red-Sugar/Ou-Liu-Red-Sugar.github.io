(function () {
  var R_COST = 0.0794;
  var FACTOR_2Y = Math.pow(1 + R_COST, 2);
  var FRICTION = 0.0005;
  var DTB3_CEY = 4.097;
  var DBAA_YLD = 6.47;
  var MIN_P = 150;
  var MAX_P = 410;

  var PATHS = [
    { key: "up", w: 0.30, v0: 370 },
    { key: "mid", w: 0.40, v0: 285 },
    { key: "stress", w: 0.20, v0: 195 },
    { key: "rem", w: 0.10, v0: 140 }
  ];

  function fmtPct(v) {
    var rounded = Math.abs(v) < 0.05 ? 0 : v;
    if (rounded > 0) return "+" + rounded.toFixed(1) + "%";
    if (rounded < 0) return "\u2212" + Math.abs(rounded).toFixed(1) + "%";
    return "0.0%";
  }

  function fmtPp(v) {
    var rounded = Math.abs(v) < 0.05 ? 0 : v;
    if (rounded > 0) return "+" + rounded.toFixed(1) + " pp";
    if (rounded < 0) return "\u2212" + Math.abs(rounded).toFixed(1) + " pp";
    return "0.0 pp";
  }

  function classifyRegime(price, wCagr) {
    if (price < 195) {
      return {
        zone: "落出承压下沿（深折价）",
        counterparty: "卖方对手盘占优",
        action: "先排雷余量与融资断崖，若无硬伤则赔率极厚",
        tone: "pos",
        pinColor: "#145343"
      };
    }
    if (price <= 265) {
      return {
        zone: "位于承压与中枢之间",
        counterparty: "卖方对手盘（折价区）",
        action: "条件回报显著跨过 DTB3 与 DBAA，进入对手盘深挖",
        tone: "pos",
        pinColor: "#145343"
      };
    }
    if (price <= 295) {
      return {
        zone: "贴近含余量加权中枢 $278",
        counterparty: "双向对手盘（同价不同梦）",
        action: "仅赚折现率，扣税费与保护后超额补偿偏薄",
        tone: "warn",
        pinColor: "#a8743f"
      };
    }
    if (price <= 370) {
      return {
        zone: "位于中枢与上行之间",
        counterparty: "买方对手盘（溢价区）",
        action: wCagr >= DTB3_CEY
          ? "算术期望高于短债、低于企业债基准，继续持有短债等待"
          : "回报低于短债与企业债基准，继续持有短债等待",
        tone: "neg",
        pinColor: "#b5483a"
      };
    }
    return {
      zone: "落出全部路径上沿（>$370）",
      counterparty: "买方对手盘（区间外）",
      action: "触发遗漏与口径核查，不迎合市价上调权重",
      tone: "neg",
      pinColor: "#b5483a"
    };
  }

  function initSim(root) {
    var slider = root.querySelector("#nb-f05-price-in");
    var out = root.querySelector("[data-f05-price-out]");
    var presetsWrap = root.querySelector(".f05-presets");
    var presetBtns = root.querySelectorAll("[data-f05-preset]");
    var pin = root.querySelector("[data-f05-pin]");
    var pinTag = root.querySelector("[data-f05-pin-tag]");
    var wCagrEl = root.querySelector("[data-f05-wcagr]");
    var spreadEl = root.querySelector("[data-f05-spread]");
    var cpEl = root.querySelector("[data-f05-cp]");
    var zoneEl = root.querySelector("[data-f05-zone]");
    var actionEl = root.querySelector("[data-f05-action]");

    if (!slider) return;

    slider.disabled = false;
    if (presetsWrap) presetsWrap.hidden = false;

    function syncProgress(price) {
      slider.style.setProperty("--attr-min", String(MIN_P));
      slider.style.setProperty("--attr-max", String(MAX_P));
      slider.style.setProperty("--control-value", String(price));
    }

    function paint(price) {
      syncProgress(price);
      var pEff = price * (1 + FRICTION);
      var ev2 = 0;
      var eLog2 = 0;

      PATHS.forEach(function (item) {
        var v2 = item.v0 * FACTOR_2Y;
        ev2 += item.w * v2;
        eLog2 += item.w * Math.log(v2 / pEff);
        var cagr = (Math.pow(v2 / pEff, 0.5) - 1) * 100;
        var row = root.querySelector('[data-f05-path="' + item.key + '"]');
        if (!row) return;
        var valEl = row.querySelector("[data-f05-cagr]");
        var barEl = row.querySelector("[data-f05-bar]");
        if (valEl) {
          valEl.textContent = fmtPct(cagr);
          valEl.className = "f05-cagr-val " + (cagr >= DTB3_CEY ? "is-pos" : cagr >= 0 ? "is-warn" : "is-neg");
        }
        if (barEl) {
          // Zero line sits at 44% of track; scale -40%..+55%
          var zeroPos = 44;
          if (cagr >= 0) {
            var wPos = Math.min(cagr / 55, 1) * (100 - zeroPos);
            barEl.style.left = zeroPos + "%";
            barEl.style.width = wPos.toFixed(1) + "%";
            barEl.style.backgroundColor = cagr >= DTB3_CEY ? "#145343" : "#a8743f";
          } else {
            var wNeg = Math.min(Math.abs(cagr) / 40, 1) * zeroPos;
            barEl.style.left = (zeroPos - wNeg).toFixed(1) + "%";
            barEl.style.width = wNeg.toFixed(1) + "%";
            barEl.style.backgroundColor = "#b5483a";
          }
        }
      });

      var wCagr = (Math.pow(ev2 / pEff, 0.5) - 1) * 100;
      var logCagr = (Math.exp(eLog2 / 2) - 1) * 100;
      var spBill = wCagr - DTB3_CEY;
      var spBaa = wCagr - DBAA_YLD;
      var regime = classifyRegime(price, wCagr);

      if (out) out.textContent = "$" + price;
      var pctPos = Math.max(0, Math.min(100, ((price - MIN_P) / (MAX_P - MIN_P)) * 100));
      if (pin) {
        pin.style.left = pctPos.toFixed(1) + "%";
        pin.style.backgroundColor = regime.pinColor;
      }
      if (pinTag) {
        pinTag.textContent = "现价 $" + price;
        pinTag.style.backgroundColor = regime.pinColor;
      }

      if (wCagrEl) {
        wCagrEl.textContent = fmtPct(wCagr) + " / 年";
        wCagrEl.className = "f05-kpi-val " + (regime.tone === "pos" ? "is-pos" : regime.tone === "warn" ? "is-warn" : "is-neg");
      }
      if (spreadEl) {
        spreadEl.textContent = "对数复利 " + fmtPct(logCagr) + " · 相对 DTB3 " + fmtPp(spBill) + " · DBAA " + fmtPp(spBaa);
      }
      if (cpEl) {
        cpEl.textContent = regime.counterparty;
        cpEl.className = "f05-kpi-val " + (regime.tone === "pos" ? "is-pos" : regime.tone === "warn" ? "is-warn" : "is-neg");
      }
      if (zoneEl) zoneEl.textContent = regime.zone;
      if (actionEl) actionEl.textContent = regime.action;

      slider.setAttribute(
        "aria-valuetext",
        price + " 美元，" + regime.zone + "，算术年化 " + fmtPct(wCagr) + "，对数复利 " + fmtPct(logCagr)
      );

      presetBtns.forEach(function (btn) {
        btn.setAttribute("aria-pressed", String(Number(btn.dataset.f05Preset) === price));
      });
    }

    slider.addEventListener("input", function () {
      paint(Number(slider.value));
    });

    presetBtns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var val = Number(btn.dataset.f05Preset);
        slider.value = String(val);
        paint(val);
      });
    });

    paint(Number(slider.value));
  }

  document.querySelectorAll("[data-f05-sim]").forEach(initSim);
})();
