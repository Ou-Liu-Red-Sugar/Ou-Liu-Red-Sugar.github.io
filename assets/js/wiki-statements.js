// Accounting articles retain their native details and section anchors without JS.
(() => {
  const root = document.querySelector("[data-statements]");
  if (!root) return;
  const select = document.querySelector("#rc-version");
  const questions = [...root.querySelectorAll("button[data-ask]")];
  const entries = questions.map(button => document.getElementById(button.getAttribute("aria-controls")));
  const rule = [...root.querySelectorAll("[data-standard]")];
  const target = () => document.getElementById(location.hash.slice(1));
  const sync = () => questions.forEach((button,i) => button.setAttribute("aria-expanded",String(entries[i].open)));
  function link(hash) {
    const url = new URL(location.href);
    url.hash = hash;
    if (select) url.searchParams.set("basis", select.value);
    history.replaceState(history.state, "", url);
    for (const a of document.querySelectorAll(".masthead-language, [data-translate]")) {
      a.hash = url.hash;
      if (select) a.search = root.dataset.edition;
    }
  }
  function choose(value) {
    const options = [...select.options];
    const option = options.find(o => o.value === value) || options[0];
    select.value = option.value;
    const label = select.closest("label");
    label.querySelector(".rc-current").textContent = option.textContent;
    label.querySelector(".rc-mini").textContent = option.dataset.short;
    root.dataset.version = option.textContent;
    root.dataset.edition = new URLSearchParams({basis: option.value}).toString();
    root.dataset.basis = option.value;
    for (const panel of rule) panel.hidden = panel.dataset.standard !== option.value;
  }
  const reveal = (el,scroll) => {
    for (const other of entries) if (other !== el && el.parentNode === other.parentNode) other.open = false;
    el.open = true;
    sync();
    if (scroll) requestAnimationFrame(() => {
      const {top} = el.getBoundingClientRect();
      if (top < 95 || top > innerHeight * .62) el.scrollIntoView({block:"start",behavior:"instant"});
    });
  };
  function read() {
    const el = target();
    if (select) {
      const basis = el?.dataset.standard || new URL(location.href).searchParams.get("basis");
      choose(basis);
      if (el?.dataset.standard) {
        link(location.hash);
        requestAnimationFrame(() => el.scrollIntoView({block:"start",behavior:"instant"}));
      } else {
        for(const a of document.querySelectorAll(".masthead-language,[data-translate]")) a.search=root.dataset.edition;
      }
    } else root.dataset.basis="shared";
    if (entries.includes(el)) reveal(el,true);
    sync();
  }
  root.addEventListener("wiki-note-reveal",event => {
    const panel = event.target.closest("[data-standard][hidden]");
    if (!select || !panel) return;
    choose(panel.dataset.standard);
    link(target()?.dataset.standard ? "" : location.hash);
  });
  select?.addEventListener("change",() => {
    choose(select.value);
    link(target()?.dataset.standard ? "" : location.hash);
  });
  questions.forEach((button,i) => {
    const el = entries[i];
    button.addEventListener("click",() => {
      if (el.open) {
        el.open = false;
        sync();
      } else reveal(el,true);
      link(el.open ? el.id : "");
    });
    el.addEventListener("toggle",() => {
      sync();
      if (!el.open && target() === el) {
        link("");
        if (el.contains(document.activeElement)) button.focus({preventScroll:true});
      }
    });
  });
  let folded = [];
  addEventListener("beforeprint",() => {
    folded=entries.filter(el => !el.open);
    folded.forEach(el => { el.open = true; });
  });
  addEventListener("afterprint",() => {
    folded.forEach(el => { el.open = false; });
    folded=[];
  });
  addEventListener("hashchange",read);
  addEventListener("pageshow",read);
  read();
})();
