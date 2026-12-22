/* Permanent links work without scripting. Enhance lookups and copying in place. */
import {mountGeometry} from "./geometry-lab.js";
import {bindCopyDialog} from "./math-copy.js";
const book = document.querySelector(".m-library");
const q = (selector, root = book) => root.querySelector(selector);
const all = (selector, root = book) => Array.from(root.querySelectorAll(selector));
const zh = document.documentElement.lang.startsWith("zh");
const tr = (z,e) => zh ? z : e;
const language = document.querySelector(".masthead-language");
const preview = book && q(".m-manual") ? bindCopyDialog(q(".m-manual"),tr) : null;
function published(href) {
  const url = new URL(href, location.href);
  if (url.origin !== location.origin) return url.href;
  return new URL(url.pathname+url.search+url.hash,book.dataset.site||location.origin).href;
}

function syncLanguage() {
  if (!language) return;
  language.search = location.search;
  language.hash = location.hash;
  const trans=q("[data-translate]");
  if(trans)trans.href=language.href;
}

let timer;
async function copy(value) {
  const status = q("[data-status]");
  clearTimeout(timer);
  try {
    await navigator.clipboard.writeText(value);
    status.textContent = tr("已复制", "Copied");
    timer = setTimeout(() => { status.textContent = ""; }, 2300);
  } catch {
    status.textContent = "";
    preview.select(value);
  }
}

function passage(node) {
  const temp = node.cloneNode(true);
  for (const math of all("math",temp)) {
    const block = math.getAttribute("display") === "block";
    const tex = (q("annotation",math)?.textContent || math.textContent).trim();
    math.replaceWith(block ? "$$" + tex + "$$" : "$" + tex + "$");
  }
  for (const b of all("strong",temp)) {
    b.replaceWith("**" + b.textContent + "**");
  }
  for (const a of all("a",temp)) {
    const gap=a.parentElement.classList.contains("m-cite") && a.nextElementSibling ? " · " : "";
    a.replaceWith("[" + a.textContent.trim() + "](" + published(a.href) + ")"+gap);
  }
  return temp.textContent.replace(/\s+/g," ").trim();
}

function linkTerms() {
  // Only annotate relationships the author explicitly made, once per paragraph group.
  const peers = all("[data-next]:not([data-disambiguate])").map(a => {
    const name = a.textContent.trim().split(/（| \(/)[0].split(" / ")[0];
    return {name, url:a.href, slug:a.pathname.split("/").filter(Boolean).at(-1)};
  }).sort((a,b) => b.name.length - a.name.length);
  const walk = document.createTreeWalker(q(".m-text"), NodeFilter.SHOW_TEXT);
  const nodes = [];
  while (walk.nextNode()) {
    if (!walk.currentNode.parentElement.closest("math,a,summary,.w-caption")) nodes.push(walk.currentNode);
  }
  const linked = new Set();
  for (const text of nodes) {
    let tail = text;
    while (tail.length) {
      const hits = [];
      for (const peer of peers) {
        if (linked.has(peer.name) || peer.name.length < 2) continue;
        if (peers.filter(p => p.name === peer.name).length > 1) continue;
        const escaped = peer.name.replace(/[.*+?^$(){}|[\]\\]/g,"\\$&");
        const match = new RegExp(zh ? escaped : "\\b" + escaped + "s?\\b","i").exec(tail.data);
        if (match) hits.push({peer,match});
      }
      if (!hits.length) break;
      hits.sort((a,b)=>a.match.index-b.match.index);
      const {peer,match} = hits[0];
      const word = tail.splitText(match.index);
      tail = word.splitText(match[0].length);
      const a = document.createElement("a");
      a.href = peer.url;
      a.textContent = word.data;
      a.dataset.reference = "wiki-" + peer.slug;
      a.dataset.noPreview = "";
      a.setAttribute("aria-haspopup","dialog");
      word.replaceWith(a);
      linked.add(peer.name);
    }
  }
}

function wikiEntry() {
  const back = q("[data-back]");
  if (document.referrer) {
    const ref = new URL(document.referrer);
    if (ref.origin === location.origin && ref.pathname === back.pathname) {
      back.search = ref.search;
      back.hash = "term-" + book.dataset.entry;
    }
  }
  const button = q("[data-copy]");
  button.hidden = false;
  const end=q(".w-end");
  end.hidden=false;
  q("button",end).addEventListener("click",()=>button.click());
  if(q('details[id^="more-"]')){
    q("#manual-info").textContent=tr("已包含补充推导。可以先核对下文，再复制。","This includes the supplementary calculations. Review the text before copying.");
  }
  button.addEventListener("click",() => {
    // Flattening a MathML heading would turn 𝔸¹ into 𝔸1.
    const heading = q("h1");
    const intro = [heading.getAttribute("aria-label") || heading.textContent,q(".m-trans").textContent];
    const parts = ["# " + intro.join(" · "),published(location.pathname)];
    for (const el of all(".m-text :is(h2,p,li,div.formula,div.w-diagram,summary,figure[data-caption]),.m-uses :is(h2,p),.m-loc :is(h2,.m-cite),.m-sources :is(h2,.m-cite)")) {
      // Supplements are part of the article. A live experiment only has
      // a state worth reporting if the reader can see it.
      if(el.matches("figure")){
        if(el.closest("details:not([open]),[hidden]"))continue;
        const active=new URL(location.pathname,location.origin);
        const diagram=new URL(location.href).searchParams.get("diagram");
        if(diagram)active.searchParams.set("diagram",diagram);
        const trial=el.closest(".w-try");
        if(trial)active.hash="illustration";
        const question=trial?passage(q("summary",trial))+"\n":"";
        parts.push("### "+tr("图中状态","Figure state")+"\n"+question+el.dataset.caption,published(active));
      }else if(el.matches("div.w-diagram")){
        const cap=q(".w-caption",el);
        parts.push((cap?passage(cap)+"\n":"")+"```latex\n"+el.dataset.tex+"\n```");
      }else if(el.matches("div.formula")){
        if(!el.closest("li,.w-try,figure,.w-diagram"))parts.push(passage(el));
      }else if(!el.closest(".w-try,figure,.w-diagram")){
        const prefix = el.matches("h2") ? "## " : el.matches("summary") ? "### " :
          el.matches("ol > li") ? (Array.from(el.parentElement.children).indexOf(el) + 1) + ". " :
          el.matches("li") ? "- " : "";
        parts.push(prefix + passage(el));
      }
    }
    for(const a of all("[data-illustration-link]"))parts.push("["+passage(a)+"]("+published(a.href)+")");
    parts.push("## "+tr("相关词条", "Related entries") + "\n" + all("[data-next]").map(a => "- [" + passage(a) + "](" + published(a.href) + ")").join("\n"));
    preview.preview(parts.join("\n\n"));
  });
  linkTerms();
  const diagrams=mountGeometry(book,tr);
  const activeFigure=diagrams.read(new URLSearchParams(location.search));
  const example=q(".w-try");
  if(example&&q("figure:not([hidden])",example)){
    example.hidden=false;
    if(activeFigure)example.open=true;
    example.addEventListener("toggle",()=>{
      const url=new URL(location.href);
      if(example.open)url.hash=example.id;
      else if(url.hash==="#"+example.id)url.hash="";
      diagrams.write(url);
      history.replaceState(history.state,"",url);
      syncLanguage();
    });
  }
  book.addEventListener("geo-state",()=>{
    const url=new URL(location.href);
    diagrams.write(url);
    history.replaceState(history.state,"",url);
    syncLanguage();
  });
  const input = new URLSearchParams(location.search);
  const read = input.get("read");
  if (/^G[A-Z0-9]{3}$/.test(read || "")) {
    const back = q(".m-return");
    const dest = new URL(back.href);
    for (const key of ["solution","hint","view","step","node","test","theta","lat","flip","degree","egg","scene"]) {
      if (input.has(key)) dest.searchParams.set(key,input.get(key));
    }
    dest.hash = read;
    if (input.has("proofDiagram")) dest.searchParams.set("diagram",input.get("proofDiagram"));
    back.href = dest;
    back.textContent = tr("↩ 回到正文", "↩ Back to the text") + " · " + read;
    back.hidden = false;
    const onward=new URLSearchParams(location.search);
    onward.delete("diagram");
    for (const a of all("[data-next],.m-text a[data-reference]")) a.search = onward;
    for(const a of all("[data-illustration-link]")){
      const url=new URL(a.href);
      for(const [k,v] of onward)url.searchParams.set(k,v);
      a.href=url.href;
    }
  }
  const home=q(".m-return:not([hidden])")||back;
  q("a",end).href=home.href;
  q("a",end).textContent=home.textContent.trim();
  const openPart = () => {
    const part = document.getElementById(location.hash.slice(1));
    if (part?.matches("details.m-aside,figure#illustration")) {
      if(part.matches("details"))part.open = true;
      part.scrollIntoView({block:"start",behavior:"instant"});
    }
    syncLanguage();
  };
  window.addEventListener("hashchange",openPart);
  openPart();
  function translatedPosition(event){
    syncLanguage();
    const figure=q("[data-geometry]");
    const within=el=>el.getBoundingClientRect().top<innerHeight*.6&&el.getBoundingClientRect().bottom>innerHeight*.25;
    const expanded=all("details[open]").find(within);
    const section=all(".w-part").find(within);
    const anchor=expanded?.id||(figure&&within(figure)&&location.search.includes("diagram=")?"":section?.id);
    if(anchor!=null)event.currentTarget.hash=anchor==="intro"?"":anchor;
  }
  for(const el of [language,q("[data-translate]")])el?.addEventListener("click",translatedPosition);
  if (activeFigure && !location.hash) activeFigure.scrollIntoView({block:"start"});
}

const norm = s => s.normalize("NFKD").replace(/\p{M}/gu,"").toLowerCase()
  .replace(/[°_^⁻\s\\\-‐‑‒–—−·'’$()（）]/g,"");
function index() {
  const tags = book.dataset.index === "tags";
  const filters = q(".m-filter");
  const controls = all("input,select",filters);
  const query = q("input",filters);
  const count = q("[data-count]");
  const more = q("[data-more]");
  const volumes = q("[name=vol]");
  const chapters = q("[name=chapter]");
  const groups = all(".m-group");
  const topics = all("[data-field]");
  const domainTabs = all("[data-domain-tab]");
  const domainHeads = all("[data-domain-head]");
  const domainSelect = q("[name=domain]");
  const subject = q("[name=topic]");
  const reset = q("[data-reset]");
  const collator = new Intl.Collator(tr("zh","en"),{numeric:true,sensitivity:"base"});
  for (const g of groups) {
    const ul = q("ul",g);
    const terms = all("li",ul);
    const titleOf = li => q("span",li)?.textContent.trim() || li.textContent.trim();
    terms.sort((a,b)=>collator.compare(titleOf(a),titleOf(b)));
    ul.append(...terms);
  }
  const items = all("[data-search]").map(el => ({
    el, attrs:el.dataset, key:norm(el.dataset.search + " " +
      (tags ? el.id + " " + q("small",el).textContent : all("span",el).map(s=>s.textContent).join(" ")))
  }));
  let limit = 48;
  function syncChapters() {
    if (!chapters) return;
    for (const option of chapters.options) {
      option.disabled = !!(volumes.value && option.value && volumes.value !== option.dataset.vol);
      option.hidden = option.disabled;
    }
    if (chapters.selectedOptions[0]?.disabled) chapters.value = "";
  }
  function render(target="") {
    syncChapters();
    const filter = controls.filter(c=>c.value && c !== query);
    const words = query.value.trim().split(/\s+/).map(norm).filter(Boolean);
    let n = 0;
    for (const {el,attrs,key} of items) {
      const hit = target ? el.id === target : words.every(w=>key.includes(w)) &&
        filter.every(c=>c.value === "html" ? el.hasAttribute("data-html") :
          c.value === "more" ? el.hasAttribute("data-extra") : attrs[c.name] === c.value);
      if (hit) n++;
      el.hidden = !hit || (tags && n > limit);
    }
    for (const g of groups) {
      const found = all("li:not([hidden])",g).length;
      g.hidden = !found;
    }
    if (more) {
      more.hidden = n <= limit;
      more.textContent = tr("再显示 ", "Show ") + Math.max(0,Math.min(48,n-limit)) + tr(" 条"," more");
    }
    count.textContent = n;
    if (!zh) q("[data-unit]").textContent = tags ? (n===1 ? "item" : "items") : (n===1 ? "entry" : "entries");
    q(".m-empty").hidden = n !== 0;
    if (tags) q(".m-trails").hidden = !!(words.length || filter.length || target);
    else {
      reset.hidden = !(words.length || filter.length);
      const activeDom = domainSelect ? domainSelect.value : "";
      for (const tab of domainTabs) {
        if (tab.dataset.domainTab === activeDom) tab.setAttribute("aria-current","true");
        else tab.removeAttribute("aria-current");
      }
      for (const h of domainHeads) {
        h.hidden = !!(activeDom && h.dataset.domainHead !== activeDom);
      }
      const domTotal = items.filter(it => !activeDom || it.attrs.domain === activeDom).length;
      for (const a of topics) {
        if (!a.dataset.field) {
          const badge = q("small", a);
          if (badge) badge.textContent = domTotal;
        }
        const fdom = a.dataset.fieldDomain || "";
        a.hidden = !!(activeDom && fdom && fdom !== activeDom);
        if (a.dataset.field === subject.value) a.setAttribute("aria-current","true");
        else a.removeAttribute("aria-current");
      }
    }
    q("[data-retry]").search = new URLSearchParams({q:query.value}).toString();
    syncLanguage();
  }
  function readURL() {
    const p = new URLSearchParams(location.search);
    for (const c of controls) c.value = p.get(c.name) || "";
    const tgt = location.hash.slice(1).toUpperCase();
    const target = tags && document.getElementById(tgt)?.matches(".m-row") ? tgt : "";
    if (target) {
      for (const c of controls) c.value = "";
      query.value = target;
    }
    limit = Math.min(items.length,Math.max(48,Number.parseInt(p.get("n"),10) || 48));
    render(target);
    if (!tags && location.hash.startsWith("#term-")) {
      const row = document.getElementById(location.hash.slice(1));
      if (row && !row.hidden) row.scrollIntoView({block:"center"});
    }
  }
  function apply(updateSize=true) {
    if (updateSize) limit = 48;
    syncChapters();
    const url = new URL(location.href);
    url.search = url.hash = "";
    for (const c of controls) if (c.value) url.searchParams.set(c.name,c.value);
    if (limit > 48) url.searchParams.set("n",limit);
    history.replaceState(null,"",url);
    render();
  }
  query.addEventListener("input",()=>apply());
  for (const c of controls.slice(1)) c.addEventListener("change",()=>{
    if (c === subject && domainSelect && subject.value) {
      const optDom = subject.selectedOptions[0]?.dataset.domain || "";
      if (domainSelect.value && optDom && optDom !== domainSelect.value) domainSelect.value = optDom;
    }
    if (c === domainSelect && domainSelect.value && subject?.value) {
      const optDom = subject.selectedOptions[0]?.dataset.domain || "";
      if (optDom && optDom !== domainSelect.value) subject.value = "";
    }
    apply();
  });
  reset.addEventListener("click",()=>{
    for (const c of controls) c.value = "";
    apply();
    query.focus({preventScroll:true});
  });
  for (const tab of domainTabs) {
    tab.addEventListener("click",event=>{
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || !domainSelect) return;
      event.preventDefault();
      domainSelect.value = tab.dataset.domainTab;
      if (domainSelect.value && subject?.value) {
        const optDom = subject.selectedOptions[0]?.dataset.domain || "";
        if (optDom && optDom !== domainSelect.value) subject.value = "";
      }
      apply();
    });
  }
  for (const a of topics) {
    a.addEventListener("click",event=>{
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      subject.value = a.dataset.field;
      apply();
      if (filters.getBoundingClientRect().top < 70) filters.scrollIntoView({block:"start"});
    });
  }
  document.addEventListener("keydown",e=>{
    if (e.key !== "/" || e.metaKey || e.altKey || e.ctrlKey || e.isComposing ||
      e.target.closest("input,select,textarea,dialog,[contenteditable]")) return;
    e.preventDefault();
    query.focus();
    query.select();
  });
  const shuffle = q("[data-shuffle]");
  const questions = all(".w-questions a");
  if (shuffle && questions.length > 1) {
    const image = q(".w-feature img");
    const faces = ["ch07","ch01","ch08","appB","ch05","ch11","ch03","appA","ch06","ch09"];
    let turn = 0;
    shuffle.hidden = false;
    shuffle.addEventListener("click",event=>{
      image.getAnimations().forEach(animation=>animation.cancel());
      questions[turn % questions.length].hidden = true;
      turn++;
      questions[turn % questions.length].hidden = false;
      image.src = "/notebook/anima/tail-" + faces[turn % faces.length] + ".png";
      if (event.detail && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
        image.animate([{transform:"translateY(4px) rotate(2deg)"},{transform:"translateY(-3px) rotate(-2deg)"},{transform:"none"}],{duration:260,easing:"cubic-bezier(.23,1,.32,1)"});
      }
    });
  }
  more?.addEventListener("click",()=>{
    const previous = all(".m-row:not([hidden])").length;
    limit += 48;
    apply(false);
    all(".m-row:not([hidden])")[previous]?.querySelector("a")?.focus({preventScroll:true});
  });
  book.addEventListener("click",e=>{
    const a = e.target.closest("a.m-id");
    if (!a || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    const reader=a.closest(zh?".m-row":"[data-html]")?.querySelector("h2 a");
    copy(published(reader?.href||location.pathname+a.hash));
  });
  filters.hidden = false;
  window.addEventListener("popstate",readURL);
  window.addEventListener("hashchange",readURL);
  readURL();
}
if (book?.hasAttribute("data-entry")) wikiEntry();
else if (book?.hasAttribute("data-index")) index();
