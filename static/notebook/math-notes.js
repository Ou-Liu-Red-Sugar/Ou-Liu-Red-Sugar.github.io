const zh = document.body.dataset.lang === "zh";

function mountCatalogue(root) {
  const entry = new URL(location.href);
  const params = entry.searchParams;
  // Keep both generations of suspension bookmarks on the same construction.
  const oldSubject = params.get("subject");
  if (oldSubject === "homotopy" || (oldSubject === "algebra" && params.get("demo") === "homotopy")) {
    params.set("subject", "k-theory");
    params.set("demo", "homotopy");
  } else if (oldSubject === "categories") {
    params.set("subject", "algebra");
    params.set("demo", "pentagon");
  }
  if (params.has("format") || oldSubject !== params.get("subject")) {
    params.delete("format");
    history.replaceState(history.state, "", entry);
  }
  const groups = [...root.querySelectorAll(".mn-group")];
  const search = root.querySelector("input[type=search]");
  const subjects = [...root.querySelectorAll("[data-subject]")];
  const feedback = root.querySelector(".mn-feedback");
  const empty = root.querySelector(".mn-empty");
  const otherLanguage = document.querySelector(".masthead-language");
  const normalise = text => text.normalize("NFKD").replace(/\p{M}/gu, "").replace(/[‐‑–—-]/g, " ").toLowerCase();
  const subjectNames = new Map(subjects.map(btn => [btn.dataset.subject, btn.textContent]));
  const items = groups.flatMap(group => [...group.querySelectorAll(".mn-item")].map(row => ({
    row,
    text: normalise([group.querySelector("h2").textContent, subjectNames.get(row.dataset.noteSubject),
      row.textContent, row.dataset.keywords].join(" "))
  })));
  for (const toggle of root.querySelectorAll(".mn-actions button")) {
    const extra = document.getElementById(toggle.getAttribute("aria-controls"));
    extra.hidden = true;
    toggle.hidden = false;
    toggle.addEventListener("click", () => {
      extra.hidden = !extra.hidden;
      toggle.setAttribute("aria-expanded",String(!extra.hidden));
    });
    extra.addEventListener("keydown",e=>{
      if(e.key==="Escape"){ toggle.click();toggle.focus(); }
    });
  }
  const shelf=root.querySelector(".mn-proofs") || document.createElement("details");
  const proofLinks=[...shelf.querySelectorAll("[data-proof-subject]")].map(row=>({
    row, text:normalise(row.textContent+" "+row.dataset.proofNote)
  }));
  const count=shelf.querySelector(".mn-proof-count") || document.createElement("span");
  if (location.hash==="#proofs") shelf.open=true;
  window.addEventListener("hashchange",()=>{ if (location.hash==="#proofs") shelf.open=true; });
  let expanded=shelf.open;
  shelf.addEventListener("toggle",()=>{ if (!search.value.trim()) expanded=shelf.open; });
  let subject = subjects.find(btn => btn.dataset.subject === params.get("subject")) || subjects[0];
  // Each subject remembers its own construction. The first needs no URL parameter.
  for (const list of root.querySelectorAll("[data-models]")) {
    const owner = subjects.find(btn => btn.dataset.subject === list.dataset.models);
    if (!owner) continue;
    const choices = list.querySelectorAll("[data-model]");
    for (const choice of choices) {
      const value = choice === choices[0] ? "" : choice.dataset.model;
      if (owner === subject && value === params.get("demo")) owner.dataset.demo = value;
      choice.addEventListener("click", () => {
        owner.dataset.demo = value;
        apply();
      });
    }
  }
  search.value = params.get("q") || "";

  function apply(updateURL = true) {
    const words = normalise(search.value.trim()).split(/\s+/);
    let visible = 0;
    for (const {row, text} of items) {
      row.hidden = (subject.dataset.subject && row.dataset.noteSubject !== subject.dataset.subject)
        || !words.every(word => text.includes(word));
      if (!row.hidden) visible++;
    }
    let matchedProofs=0;
    for(const {row,text} of proofLinks) {
      row.hidden = (subject.dataset.subject && row.dataset.proofSubject!==subject.dataset.subject)
        || !words.every(word=>text.includes(word));
      if(!row.hidden) matchedProofs++;
    }
    count.textContent=String(matchedProofs);
    shelf.hidden=!matchedProofs;
    shelf.open=search.value.trim()?matchedProofs>0:expanded;
    root.classList.toggle("mn-selected",Boolean(subject.dataset.subject));
    groups.forEach(group => { group.hidden = !group.querySelector(".mn-item:not([hidden])"); });
    subjects.forEach(btn => btn.setAttribute("aria-pressed", String(btn===subject)));
    document.dispatchEvent(new CustomEvent("notes:subject", {detail:subject}));
    feedback.textContent = zh ? "共 " + visible + " 项" : visible + (visible === 1 ? " note" : " notes");
    if(matchedProofs)feedback.textContent+=zh?"，"+matchedProofs+" 个易碎证明":", "+matchedProofs+(matchedProofs===1?" proof":" proofs");
    empty.hidden = visible > 0 || matchedProofs > 0;
    const wiki = empty.querySelector("[data-try-wiki]");
    if (wiki && !empty.hidden) wiki.search = new URLSearchParams({q:search.value.trim()});
    if (updateURL) {
      const next = new URL(location.href);
      for (const [key, value] of Object.entries({subject:subject.dataset.subject, q:search.value.trim()})) {
        if (value) next.searchParams.set(key, value);
        else next.searchParams.delete(key);
      }
      next.searchParams.delete("view");
      if (subject.dataset.demo) next.searchParams.set("demo",subject.dataset.demo);
      else next.searchParams.delete("demo");
      if (groups.some(group => "#" + group.id === next.hash)) next.hash = "";
      history.replaceState(history.state, "", next);
    }
    if (otherLanguage) {
      const counterpart=new URL(otherLanguage.href);
      // A search written in one language may hide everything in the other.
      for(const key of ["subject","demo"]){
        const val=new URLSearchParams(location.search).get(key);
        if(val)counterpart.searchParams.set(key,val);
        else counterpart.searchParams.delete(key);
      }
      otherLanguage.href=counterpart;
    }
  }
  subjects.forEach(btn => btn.addEventListener("click", () => {
    subject = btn;
    apply();
  }));
  search.addEventListener("input", () => apply());
  empty.querySelector("button").addEventListener("click", () => {
    subject = subjects[0];
    search.value = "";
    apply();
    search.focus();
  });
  apply(false);
  root.querySelector(".mn-switcher").hidden = false;
}

const catalogue = document.querySelector("[data-math-index]");
if (catalogue) mountCatalogue(catalogue);

function mountReader(root) {
  const abstract = root.querySelector("[aria-controls=mn-summary]");
  if (abstract) {
    const summary = document.getElementById("mn-summary");
    summary.hidden = true;
    abstract.hidden = false;
    abstract.addEventListener("click", () => {
      summary.hidden = !summary.hidden;
      abstract.setAttribute("aria-expanded", String(!summary.hidden));
    });
  }
  const rail = root.querySelector(".mn-rail");
  if (!rail) return;
  const narrow = matchMedia("(max-width:960px)");
  const toggle = rail.querySelector("button");
  const menu = rail.querySelector("nav");
  const links = [...menu.querySelectorAll("a")];
  const counterpart = [root.querySelector("[data-counterpart]"),document.querySelector(".masthead-language")].filter(Boolean);
  const targets = links.map(a => document.getElementById(decodeURIComponent(a.hash.slice(1))));
  const header = document.querySelector(".masthead");
  let pinned=0;
  function updateSize() {
    const fixed=["sticky","fixed"].includes(getComputedStyle(header).position);
    const height=fixed ? Math.ceil(header.getBoundingClientRect().height) : 0;
    pinned=height+(narrow.matches?toggle.offsetHeight||44:0);
    const pagePadding=parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop)||0;
    root.style.setProperty("--mn-top",height+"px");
    root.style.setProperty("--mn-scroll-gap",Math.max(0,pinned+18-pagePadding)+"px");
  }
  updateSize();
  new ResizeObserver(updateSize).observe(header);
  const closeMenu = () => toggle.setAttribute("aria-expanded","false");
  function align(link) {
    const item = link.getBoundingClientRect(), view = menu.getBoundingClientRect();
    if (item.top < view.top || item.bottom > view.bottom) {
      menu.scrollTop += (item.top + item.bottom - view.top - view.bottom)/2;
    }
  }
  let active = -1;
  function update() {
    const edge=pinned+36;
    let current = 0;
    for (let i=1; i<targets.length; i++) {
      if (targets[i] && targets[i].getBoundingClientRect().top <= edge) current = i;
    }
    if (active===current) return;
    active=current;
    const link=links[active];
    for (const a of links) {
      if (a===link) a.setAttribute("aria-current","location");
      else a.removeAttribute("aria-current");
    }
    rail.querySelector(".mn-where").textContent=link.textContent;
    for(const a of counterpart) a.hash=active ? link.hash : "";
    if (!narrow.matches) align(link);
  }
  function responsive() {
    updateSize();
    toggle.hidden=!narrow.matches;
    closeMenu();
    active=-1;
    update();
  }
  toggle.addEventListener("click",()=>{
    const open = toggle.getAttribute("aria-expanded")!=="true";
    toggle.setAttribute("aria-expanded",String(open));
    if(open) align(links[active]);
  });
  menu.addEventListener("click",e=>{if(e.target.closest("a")) closeMenu();});
  document.addEventListener("pointerdown",e=>{if(!rail.contains(e.target))closeMenu();});
  document.addEventListener("focusin",e=>{if(!rail.contains(e.target))closeMenu();});
  rail.addEventListener("keydown",e=>{if(e.key==="Escape" && narrow.matches){closeMenu();toggle.focus();}});
  narrow.addEventListener("change",responsive);
  window.addEventListener("scroll",update,{passive:true});
  window.addEventListener("load",update);
  // Delayed TeX layout above a deep link can move its target. Track the
  // requested fragment only during navigation, never while the reader scrolls.
  let destination=null, nearest=false, release=0, pending=0;
  function releaseAnchor() {
    clearTimeout(release);
    cancelAnimationFrame(pending);
    destination=null;
    nearest=false;
  }
  function alignHeading(){
    if(!destination) return;
    cancelAnimationFrame(pending);
    pending=requestAnimationFrame(()=>{
      if(!destination)return;
      const box=destination.getBoundingClientRect();
      const inset=destination.matches("figure")?Math.min(18,Math.max(3,(innerHeight-pinned-box.height)/2)):18;
      let delta=box.top-pinned-inset;
      if(nearest)delta=Math.min(delta,Math.max(0,box.bottom+inset-innerHeight));
      if(Math.abs(delta)>2)window.scrollBy({top:delta,behavior:"instant"});
      update();
    });
  }
  // Opening a proof can put its result below the fold. Shift only as far
  // as needed and let the same layout observer handle late formula sizes.
  root.addEventListener("click",event=>{
    if(!event.isTrusted || !event.target.closest(".bp-action,.bp-toggle")) return;
    const proof=event.target.closest(".bp-fig[data-broken=true]");
    if(!proof)return;
    releaseAnchor();
    destination=proof;
    nearest=true;
    release=setTimeout(releaseAnchor,1800);
    alignHeading();
  });
  function trackFragment(){
    releaseAnchor();
    let id;
    try { id=decodeURIComponent(location.hash.slice(1)); } catch { return; }
    const target=document.getElementById(id);
    if(!target?.closest(".post-content"))return;
    // An empty inline anchor may have no box after MathJax has run.
    destination=target.getClientRects().length ? target : target.closest("p,li,section,div");
    if(!destination?.getClientRects().length){destination=null;return;}
    release=setTimeout(releaseAnchor,3500);
    alignHeading();
  }
  for(const name of ["pointerdown","keydown","wheel","touchstart"]) {
    window.addEventListener(name,releaseAnchor,{passive:true});
  }
  window.addEventListener("hashchange",trackFragment);
  window.addEventListener("load",alignHeading);
  new ResizeObserver(()=>{alignHeading();update();}).observe(root.querySelector(".mn-chapter"));
  responsive();
  trackFragment();
}
const reader = document.querySelector(".math-reader");
if (reader) mountReader(reader);
