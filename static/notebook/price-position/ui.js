// End-of-period wealth includes the dividends held as cash for two years.
(function () {
  "use strict";

  function signed(value, digits) {
    const sign = value > 0 ? "+" : value < 0 ? "−" : "";
    return sign + Math.abs(value).toFixed(digits);
  }

  function init(root) {
    const input = root.querySelector("#nb-f05-price-in");
    const price = root.querySelector("[data-f05-price]");
    const alternative = root.querySelector("[data-f05-alt]");
    const rows = root.querySelectorAll("[data-f05-cash]");
    const presets = root.querySelectorAll("[data-f05-preset]");

    function update() {
      const paid = Number(input.value);
      price.textContent = paid + " 美元";
      input.setAttribute("aria-valuetext", price.textContent);
      // Integer price in dollars times 1.05², rounded once to the nearest cent.
      const cents = Math.round(paid * 11025 / 100);
      alternative.textContent = (cents / 100).toFixed(2) + " 美元";
      rows.forEach(function (row) {
        const cash = Number(row.dataset.f05Cash);
        const net = cash - paid;
        const annual = Math.sqrt(cash / paid) - 1;
        row.querySelector("[data-f05-net]").textContent = signed(net, 0) + " 美元";
        row.querySelector("[data-f05-rate]").textContent = signed(100 * annual, 1) + "%";
        row.classList.toggle("is-loss", net < 0);
        row.classList.toggle("is-flat", net === 0);
        // One shared scale, from a $36 loss to a $54 gain. Zero sits at 40%.
        row.style.setProperty("--f05-span", (100 * Math.abs(net) / 90) + "%");
      });
      presets.forEach(function (button) {
        button.setAttribute("aria-pressed", String(Number(button.dataset.f05Preset) === paid));
      });
    }

    presets.forEach(function (button) {
      button.disabled = false;
      button.addEventListener("click", function () {
        input.value = button.dataset.f05Preset;
        update();
      });
    });
    input.disabled = false;
    input.addEventListener("input", update);
    update();
  }

  document.querySelectorAll("[data-f05-sim]").forEach(init);
})();
