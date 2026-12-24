// Compare two liquidation dates at one assumed tax rate.
// Basis is $100, returns are cumulative, and dividends and fees are excluded.
(function () {
  "use strict";

  function init(root) {
    const controls = root.querySelectorAll("[data-m02-in]");
    const reset = root.querySelector("[data-m02-reset]");
    const set = (key, value) => {
      root.querySelector('[data-m02-out="' + key + '"]').textContent = value;
    };

    function render() {
      const state = {};
      controls.forEach((input) => {
        const key = input.dataset.m02In;
        state[key] = Number(input.value);
        input.setAttribute("aria-valuetext", input.value + "%");
        set(key, input.value + "%");
      });

      // Keep the balances in cents, rounding only each actual sale and tax.
      const basis = 10000;
      const market = basis + state.gain * 100;
      const reserve = (gain) => Math.round(gain * state.tax / 100);
      const withheld = reserve(market - basis);
      const next = market - withheld;
      const exit = (key, principal, costBasis, growth) => {
        const sale = Math.round(principal * (100 + growth) / 100);
        const tax = reserve(sale - costBasis);
        set(key + "-start", (principal / 100).toFixed(2));
        set(key + "-sale", (sale / 100).toFixed(2));
        set(key + "-tax", (tax / 100).toFixed(2));
        set(key + "-cash", ((sale - tax) / 100).toFixed(2));
        return sale - tax;
      };
      const hold = exit("hold", market, basis, state.old);
      const swap = exit("swap", next, next, state.new);
      const gap = swap - hold;
      set("reserve", (withheld / 100).toFixed(2));
      set("comparison", gap === 0 ? "两种做法最后拿到的钱一样多" :
        "换股后比继续持有" + (gap > 0 ? "多" : "少") +
          "拿 " + (Math.abs(gap) / 100).toFixed(2) + " 美元");
    }

    controls.forEach((input) => {
      input.disabled = false;
      input.addEventListener("input", render);
    });
    reset.disabled = false;
    reset.addEventListener("click", () => {
      controls.forEach((input) => { input.value = input.defaultValue; });
      render();
    });
    render();
  }

  document.querySelectorAll("[data-m02-hurdle-lab]").forEach(init);
})();
