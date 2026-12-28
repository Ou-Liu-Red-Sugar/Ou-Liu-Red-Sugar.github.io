/* Permanent links work without scripting. Enhance lookups and copying in place. */
import {bindCopyDialog} from "./math-copy.js";
import {readingURL, saveReadingReturn, loadReadingReturn, clearReadingReturn} from "./wiki-links.js";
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
  url.searchParams.delete("from");
  return new URL(url.pathname+url.search+url.hash,book.dataset.site||location.origin).href;
}

function syncLanguage() {
  if (!language) return;
  if (book?.hasAttribute("data-entry")) {
    const clean = new URLSearchParams();
    const diagram = new URLSearchParams(location.search).get("diagram");
    if (diagram && q("[data-geometry]")) clean.set("diagram", diagram);
    language.search = q("[data-edition]")?.dataset.edition || clean.toString();
  } else {
    const params = new URLSearchParams(location.search);
    params.delete("giscus");
    language.search = params.toString();
  }
  // The paired edition shares section IDs, not the selected text offsets.
  const note = location.hash.match(/^#note-([a-z-]+)\./);
  language.hash = note ? (document.getElementById(note[1]) ? note[1] : "") : location.hash;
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
  const group = q(".w-src-group",temp) || q(".m-cite > span > cite",temp)?.parentElement;
  if (group) group.append(" · ");
  for (const a of all("a",temp)) {
    const gap=a.closest(".m-cite") && a.nextElementSibling ? " · " : "";
    a.replaceWith("[" + a.textContent.trim() + "](" + published(a.href) + ")"+gap);
  }
  return temp.textContent.replace(/\s+/g," ").trim();
}

function linkTerms() {
  // Only annotate relationships the author explicitly made, once per target entry.
  const peers = all("[data-next]:not([data-disambiguate])").map(a => {
    const name = a.textContent.trim().split(/（| \(/)[0].split(" / ")[0];
    return {name, url:a.href, slug:a.pathname.split("/").filter(Boolean).at(-1)};
  });
  const linkedSlugs = new Set(
    all(".m-text a[data-reference]").map(a => (a.dataset.reference || "").replace(/^wiki-/, ""))
  );
  // Match whole names before shorter ones, including titles we must never
  // link. In 非零化轨迹, 零化轨迹 is a different term. It may occur on its
  // own later in the same paragraph, where it should still be linked.
  const own = all(".w-title h1,.w-title .m-trans,.w-named h3").map(e => e.textContent.trim());
  for (const el of all(".w-meta .m-alias:not(.w-senses)")) {
    own.push(...Array.from(el.childNodes).filter(n => n.nodeType === Node.TEXT_NODE)
      .flatMap(n => n.textContent.split(" · ")));
  }
  const names = new Set();
  const targets = new Map();
  for (const peer of peers) {
    const key = peer.name.toLowerCase();
    if (key.length < 2) continue;
    // Keep ambiguous names out of the map even if a third sense is added.
    if (names.has(key) || linkedSlugs.has(peer.slug)) targets.delete(key);
    else targets.set(key,peer);
    names.add(key);
  }
  for (const title of own) {
    const key = title.split(/（| \(/)[0].trim().toLowerCase();
    if (!key) continue;
    names.add(key);
    targets.delete(key);
    // Also protect shorter compounds such as 子范畴 in a 满子范畴
    // article and 拉回态射 when the leading p is a MathML node.
    if (zh) for (const term of targets.keys()) {
      const start = key.indexOf(term);
      if (start < 0) continue;
      if (start > 0) names.add(key.slice(start-1));
      if (start+term.length < key.length) names.add(key.slice(start));
    }
  }
  if (!targets.size) return;
  // E.g. the words "indexing category" on Diagram refer to the entire
  // phrase. A separate mention of "category" can still receive a link.
  for (const term of JSON.parse(q(".m-text").dataset.wholeTerms || "[]")) names.add(term);
  const alternatives = [...names].sort((a,b)=>b.length-a.length)
    .map(name=>name.replace(/[.*+?^$(){}|[\]\\]/g,"\\$&")).join("|");
  const pattern = new RegExp(zh ? "(" + alternatives + ")" : "\\b(" + alternatives + ")s?\\b","gi");
  const walk = document.createTreeWalker(q(".m-text"), NodeFilter.SHOW_TEXT);
  const nodes = [];
  while (walk.nextNode()) {
    // Bold run-in headings and defined terms may themselves contain a
    // related term. Leave links there to the author.
    if (!walk.currentNode.parentElement.closest("math,code,a,button,summary,h2,h3,strong,.w-caption")) nodes.push(walk.currentNode);
  }
  for (const node of nodes) {
    let tail = node, offset = 0;
    for (const match of node.data.matchAll(pattern)) {
      // A preceding formula may be the qualifier in e.g. (∞,2)-category.
      if (match.index && /[-‑]/.test(match.input[match.index-1])) continue;
      const peer = targets.get(match[1].toLowerCase());
      if (!peer || linkedSlugs.has(peer.slug)) continue;
      const word = tail.splitText(match.index-offset);
      tail = word.splitText(match[0].length);
      offset = match.index+match[0].length;
      const a = document.createElement("a");
      a.href = peer.url;
      a.textContent = word.data;
      a.dataset.reference = "wiki-" + peer.slug;
      a.dataset.autoLink = "";
      a.dataset.noPreview = "";
      a.setAttribute("aria-haspopup","dialog");
      word.replaceWith(a);
      linkedSlugs.add(peer.slug);
    }
  }
}

function readingLabel(url) {
  const area = url.pathname.split("/")[2];
  const hash = url.hash.slice(1);
  let label = {
    notes:tr("数学讲义","Math notes"),
    notebook:tr("投资学笔记","Investment notebook"),
    accounting:tr("会计学原理","Accounting"),
    fieldnotes:tr("田野笔记","Fieldnotes"),
  }[area];
  let code = hash.match(/^(nb-[a-z]\d+|ac-\d+)/i)?.[0].toUpperCase();
  if (area === "fieldnotes" && url.pathname.endsWith("/register/")) code = hash;
  if (url.pathname.includes("/anima-of-geometry/")) {
    label = url.pathname.endsWith("/tags/") ? tr("Tag 索引","Tag index") :
      /\/(terms|index)\/$/.test(url.pathname) ? tr("术语索引","Glossary") : tr("《几何生象》","Anima of Geometry");
    if (/^G[A-Z0-9]{3}$/.test(hash)) code = hash;
  }
  return tr("↩ 回到","↩ Back to ") + label + (code ? " · " + code : "");
}

const READER_KEYS = ["solution","hint","view","step","node","test","theta","lat","flip","degree","egg","scene"];

function resolveReturnSession() {
  const current = new URL(location.href);
  const input = current.searchParams;
  const hasRead = input.has("read");
  const hasFrom = input.has("from");
  let saved = null;
  if (hasRead || hasFrom) {
    const read = input.get("read");
    const from = readingURL(input.get("from"));
    if (/^G[A-Z0-9]{3}$/.test(read || "")) {
      const params = new URLSearchParams();
      for (const key of READER_KEYS) {
        if (input.has(key)) params.set(key, input.get(key));
      }
      if (input.has("proofDiagram")) params.set("diagram", input.get("proofDiagram"));
      saved = { kind: "read", tag: read, params: params.toString() };
    } else if (from) {
      saved = { kind: "from", url: from.pathname + from.search + from.hash };
    }
    saveReadingReturn(saved);
    input.delete("from");
    if (hasRead) {
      input.delete("read");
      input.delete("proofDiagram");
      for (const key of READER_KEYS) input.delete(key);
    }
    history.replaceState(history.state, "", current);
    return saved;
  }
  const navType = performance.getEntriesByType?.("navigation")?.[0]?.type || "";
  let fromWikiEntry = false;
  if (document.referrer) {
    try {
      const ref = new URL(document.referrer);
      fromWikiEntry = ref.origin === location.origin && /^\/(zh|en)\/wiki\/[^/]+\/$/.test(ref.pathname);
    } catch {}
  }
  if (fromWikiEntry || navType === "reload" || navType === "back_forward") {
    return loadReadingReturn();
  }
  clearReadingReturn();
  return null;
}

async function wikiEntry() {
  const savedReturn = resolveReturnSession();
  const back = q("[data-back]");
  if (document.referrer) {
    const ref = new URL(document.referrer);
    if (ref.origin === location.origin && ref.pathname === back.pathname) {
      back.search = ref.search;
      back.hash = "term-" + book.dataset.entry;
    }
  }
  const button = q("[data-copy]");
  const end=q(".w-end");
  q("button",end).addEventListener("click",()=>button.click());
  const edition = q("[data-edition]");
  if(edition){
    q("#manual-info").textContent=tr("以下内容按本页所选准则和会计政策整理，包含可展开的说明。","This includes the selected reporting framework, policy and supporting explanations.");
  }else if(q('details[id^="more-"]')){
    q("#manual-info").textContent=tr("已包含补充推导。可以先核对下文，再复制。","This includes the supplementary calculations. Review the text before copying.");
  }
  const includeTex=q("[data-include-tex]");
  includeTex?.addEventListener("change",()=>button.click());
  button.addEventListener("click",() => {
    // Flattening a MathML heading would turn 𝔸¹ into 𝔸1.
    const heading = q("h1");
    const intro = [heading.getAttribute("aria-label") || heading.textContent,q(".m-trans").textContent];
    const parts = ["# " + intro.join(" · ")];
    const authorNote = q("[data-agent-note]")?.dataset.agentNote;
    if (authorNote) parts.push("> " + authorNote);
    for (const el of all(".m-text :is(h2,h3,.w-definition-links,p,li,div.formula,div.w-diagram,summary,figure[data-caption]),.m-uses :is(h2,p,li,div.formula),.m-loc :is(h2,.m-cite),.m-sources :is(h2,.m-cite)")) {
      // Supplements are part of the article. A live experiment only has
      // a state worth reporting if the reader can see it.
      if(edition && el.closest("[data-edition] [hidden],[data-edition] [data-copy-skip]"))continue;
      if(edition && el.matches("[data-edition-title]")){
        parts.push("## "+passage(el)+" · "+edition.dataset.version);
        if(edition.dataset.amounts)parts.push(edition.dataset.amounts);
        continue;
      }
      if(el.matches(".w-definition-links")){
        parts.push(all("a",el).map(a=>"["+a.textContent+"]("+published(a.pathname+a.hash)+")").join(" · "));
      }else if(el.matches("figure")){
        if(el.closest("details:not([open]),[hidden]"))continue;
        const active=new URL(location.pathname,location.origin);
        const diagram=new URL(location.href).searchParams.get("diagram");
        if(diagram)active.searchParams.set("diagram",diagram);
        const trial=el.closest(".w-try");
        if(trial)active.hash="illustration";
        const question=trial?passage(q("summary",trial))+"\n":"";
        parts.push("### "+tr("图中状态","Figure state")+"\n"+question+el.dataset.caption,published(active));
      }else if(el.matches("div.w-diagram")){
        const cap=q(".w-caption",el), image=q("img",el);
        const link="["+image.alt+"]("+published(image.src)+")";
        parts.push((cap?passage(cap)+"\n":"")+link);
        if(includeTex?.checked)parts.push("```latex\n"+el.dataset.tex+"\n```");
      }else if(el.matches("div.formula")){
        if(!el.closest("li,.w-try,figure,.w-diagram"))parts.push(passage(el));
      }else if(!el.closest(".w-try,figure,.w-diagram")){
        const prefix = el.matches("h2") ? "## " : el.matches("h3,summary") ? "### " :
          el.matches("ol > li") ? (Array.from(el.parentElement.children).indexOf(el) + 1) + ". " :
          el.matches("li") ? "- " : "";
        parts.push(prefix + passage(el));
      }
    }
    const citations = all(".w-references .m-cite");
    if (citations.length) {
      parts.push("## " + passage(q(".w-references summary")) + "\n" +
        citations.map(el => "- " + passage(el)).join("\n"));
    }
    for(const a of all("[data-illustration-link]"))parts.push("["+passage(a)+"]("+published(a.href)+")");
    const related = all("[data-next]");
    if (related.length) parts.push("## "+tr("相关词条", "Related entries") + "\n" + related.map(a => "- [" + passage(a) + "](" + published(a.href) + ")").join("\n"));
    const source = new URL(location.pathname,location.origin);
    if(edition?.dataset.edition)source.search=edition.dataset.edition;
    parts.push("["+tr("网页原文","Article")+"]("+published(source.href)+") · "+
      "[Markdown]("+published(q(".w-copy-options a").href)+")");
    preview.preview(parts.join("\n\n"));
  });
  linkTerms();
  const diagrams=q("[data-geometry]") && (await import("./geometry-lab.js")).mountGeometry(book,tr);
  const activeFigure=diagrams?.read(new URLSearchParams(location.search));
  button.hidden = end.hidden = false;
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
  if(diagrams)book.addEventListener("geo-state",()=>{
    const url=new URL(location.href);
    diagrams.write(url);
    history.replaceState(history.state,"",url);
    syncLanguage();
  });
  const returnLink = q(".m-return");
  if (savedReturn?.kind === "read") {
    const dest = new URL(returnLink.href);
    dest.search = savedReturn.params;
    dest.hash = savedReturn.tag;
    returnLink.href = dest;
    returnLink.textContent = tr("↩ 回到正文", "↩ Back to the text") + " · " + savedReturn.tag;
    returnLink.hidden = false;
  } else if (savedReturn?.kind === "from") {
    const from = readingURL(savedReturn.url);
    if (from) {
      returnLink.href = from.href;
      returnLink.textContent = readingLabel(from);
      returnLink.hidden = false;
    }
  }
  const home = q(".m-return:not([hidden])") || back;
  const endLink = q("a", end);
  endLink.href = home.href;
  endLink.textContent = home.textContent.trim();
  if (!returnLink.hidden) {
    const onReturn = event => {
      if (event.button === 0 && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey) {
        clearReadingReturn();
      }
    };
    returnLink.addEventListener("click", onReturn);
    endLink.addEventListener("click", onReturn);
  }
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
    // Explicit supplement and reporting-basis links are more precise
    // than the enclosing section selected from its screen position.
    const target=document.getElementById(location.hash.slice(1));
    if(edition && target?.matches("details[open],[data-standard]:not([hidden])"))return;
    // Near the end of an entry the preceding section may still fill the
    // top of the screen. Prefer the selected heading while it is in view.
    if(target?.matches(".w-part,.w-named,#sources")){
      const top=target.getBoundingClientRect().top;
      if(top>=0 && top<innerHeight*.6)return;
    }
    const figure=q("[data-geometry]");
    const within=el=>el.getBoundingClientRect().top<innerHeight*.6&&el.getBoundingClientRect().bottom>innerHeight*.25;
    const expanded=all("details[open]").find(within);
    const section=all(".w-named[id],[data-edition] [data-standard][id]:not([hidden])").find(within) || all(".w-part").find(within);
    const anchor=expanded?.id||(figure&&within(figure)&&location.search.includes("diagram=")?"":section?.id);
    if(anchor!=null)event.currentTarget.hash=anchor==="intro"?"":anchor;
  }
  for(const el of [language,q("[data-translate]")])el?.addEventListener("click",translatedPosition);
  if (activeFigure && !location.hash) activeFigure.scrollIntoView({block:"start"});
}

const norm = s => s.normalize("NFKD").replace(/\p{M}/gu,"").toLowerCase()
  .replace(/[°_^⁻\s\\\-‐‑‒–—−·'’$()（）]/g,"");
function index() {
  clearReadingReturn();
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
  const collection = q("[name=collection]");
  const subject = q("[name=topic]");
  const reset = q("[data-reset]");
  const collator = new Intl.Collator(tr("zh","en"),{numeric:true,sensitivity:"base"});
  if (subject) {
    const mobile = matchMedia("(max-width:820px)");
    const syncSubject = () => { subject.tabIndex = mobile.matches ? 0 : -1; };
    syncSubject();
    mobile.addEventListener("change",syncSubject);
  }
  for (const g of groups) {
    const ul = q("ul",g);
    const terms = all("li",ul);
    const titleOf = li => q("span",li)?.textContent.trim() || li.textContent.trim();
    terms.sort((a,b)=>collator.compare(titleOf(a),titleOf(b)));
    ul.append(...terms);
  }
  // Preserve short names such as Lᵖ as tokens. After normalization the same
  // letters also occur inside unrelated words such as "nilpotent".
  const powers = new Set();
  const items = all("[data-search]").map(el => {
    const titles = tags ? [] : all("span",el).map(s=>s.textContent);
    const group = q("[data-definitions]",el);
    const definitions = group && JSON.parse(group.dataset.definitions).map(d=>({
      id:d.id, names:[norm(d.zh),norm(d.en)]
    }));
    const tokens = tags ? [] : (el.dataset.search + " " + titles.join(" ")).split(/\s+/);
    for (const token of tokens) {
      if (/^[A-Za-zℓ](?:\^[a-z0-9∞]|[ᵖ⁰¹²³⁴⁵⁶⁷⁸⁹])$/u.test(token)) powers.add(norm(token));
    }
    return {
      el, definitions, attrs:el.dataset, groups:(el.dataset.collection || "").split(" "),
      codes:(el.dataset.codes || "").split(" ").map(norm).filter(Boolean),
      cases:el.dataset.cases ? JSON.parse(el.dataset.cases) : [],
      capitalized:tokens.filter(t=>/^[A-Z][A-Z0-9.-]+$/.test(t)),
      tokens:tokens.map(norm),
      titles:titles.map(norm),
      key:norm(el.dataset.search + " " +
        (tags ? el.id + " " + q("small",el).textContent : titles.join(" ")))
    };
  });
  // A title can also match words spread across another entry's aliases.
  // Move just the exact hit within its topic, preserving the original order.
  let pinned = null;
  function pinTitle(el) {
    if (el === pinned?.el) return;
    if (pinned) pinned.el.parentNode.insertBefore(pinned.el,pinned.next);
    pinned = el?.previousElementSibling ? {el, next:el.nextElementSibling} : null;
    if (pinned) el.parentNode.prepend(el);
  }
  const identifiers = new Set(items.flatMap(it=>it.codes));
  // For a case label such as CAT or COST the original case is meaningful.
  // Lowercase prefixes (cat, cost) remain ordinary text queries.
  const caseCodes = new Set(items.flatMap(it=>it.cases.map(([,code])=>code)));
  const inCollection = item => !collection?.value || item.groups.includes(collection.value);
  const inSubject = (item, field) => !field || (field === "more" ?
    item.el.hasAttribute("data-extra") : item.attrs.topic === field);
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
    const filter = controls.filter(c=>c.value && c !== query && c !== collection);
    const phrase = query.value.trim().replace(/^(?:tag\s*[:：]?\s*|#)(?=g[a-z0-9]{3}$)/i, "");
    const raw = phrase.split(/\s+/);
    const words = raw.filter(w=>!caseCodes.has(w)).map(norm).filter(Boolean);
    const codesInQuery = raw.filter(w=>caseCodes.has(w));
    const title = norm(phrase);
    let exact = null;
    let n = 0;
    for (const item of items) {
      const {el,attrs,key,codes} = item;
      const hit = target ? el.id === target : inCollection(item) &&
        // A ticker can be both a source identifier and an explicit keyword.
        // Keep exact tokens so a short code like UI cannot match "equity".
        codesInQuery.every(c=>item.capitalized.includes(c) || codes.includes(norm(c)) ||
          item.cases.some(([,code])=>code===c)) &&
        words.every(w=>identifiers.has(w) || powers.has(w) ?
          codes.includes(w) || item.tokens.includes(w) : key.includes(w)) &&
        filter.every(c=>c.value === "html" ? el.hasAttribute("data-html") :
          c === subject ? inSubject(item,c.value) : attrs[c.name] === c.value);
      if (hit) {
        n++;
        if (title && !exact && item.titles.includes(title)) exact = el;
        // Deep-link only an exact definition or case. Titles, partial
        // queries and clearing the search always restore the article link.
        if(item.definitions || item.cases.length){
          const link=q("a",el);
          const href=link.getAttribute("href").split("#")[0];
          let anchor;
          if(title && !item.titles.includes(title)){
            const definition=item.definitions?.find(d=>d.names.includes(title));
            const example=item.cases.find(([name,code])=>
              code===phrase || norm(name)===title || norm(name.replace(/(?: Co\.)?,.*$/, ""))===title);
            anchor=definition?.id || example?.[2];
          }
          link.setAttribute("href",anchor ? href+"#"+anchor : href);
        }
      }
      el.hidden = !hit || (tags && n > limit);
    }
    if (!tags) pinTitle(exact);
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
      reset.hidden = !(words.length || codesInQuery.length || filter.length || collection.value);
      const activeDom = domainSelect ? domainSelect.value : "";
      const pool = items.filter(inCollection);
      const inDomain = key => pool.filter(it=>!key || it.attrs.domain === key);
      for (const tab of domainTabs) {
        const total = inDomain(tab.dataset.domainTab).length;
        tab.hidden = !total && tab.dataset.domainTab !== activeDom;
        q("small",tab).textContent = total;
        if (tab.dataset.domainTab === activeDom) tab.setAttribute("aria-current","true");
        else tab.removeAttribute("aria-current");
      }
      for (const h of domainHeads) {
        h.hidden = !!(activeDom && h.dataset.domainHead !== activeDom) || !inDomain(h.dataset.domainHead).length;
      }
      const fields = inDomain(activeDom);
      for (const a of topics) {
        const total = fields.filter(it=>inSubject(it,a.dataset.field)).length;
        q("small",a).textContent = total;
        a.hidden = !total && !!a.dataset.field && a.dataset.field !== subject.value;
        const option = subject.querySelector('option[value="' + a.dataset.field + '"]');
        if (option) option.hidden = option.disabled = a.hidden;
        if (a.dataset.field === subject.value) a.setAttribute("aria-current","true");
        else a.removeAttribute("aria-current");
      }
    }
    q("[data-retry]").search = new URLSearchParams({q:query.value}).toString();
    syncLanguage();
  }
  function readURL(event) {
    const p = new URLSearchParams(location.search);
    // A reader can type into the server-rendered controls before this
    // module arrives. Preserve that input on startup, but respect history.
    const edited = !event && !tags && controls.some(c => c.value);
    for (const c of controls) {
      if (!edited || !c.value) c.value = p.get(c.name) || "";
    }
    if (edited) return apply();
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
    const domains = !tags && q(".w-domains");
    if (updateSize) limit = 48;
    syncChapters();
    const url = new URL(location.href);
    url.search = url.hash = "";
    for (const c of controls) if (c.value) url.searchParams.set(c.name,c.value);
    if (limit > 48) url.searchParams.set("n",limit);
    // Filtering still works when a webview restricts history writes.
    if (url.href !== location.href) {
      try { history.replaceState(history.state, "", url); }
      catch (error) { if (error.name !== "SecurityError") throw error; }
    }
    render();
    if (domains) {
      const search = q(".w-search-row");
      const header = document.querySelector(".masthead");
      const top = Math.max(header?.getBoundingClientRect().bottom || 0,
        getComputedStyle(search).position === "sticky" ? search.getBoundingClientRect().bottom : 0);
      const offset = domains.getBoundingClientRect().top - top - 6;
      if (offset < 0) window.scrollBy({top:offset, behavior:"instant"});
    }
  }
  query.addEventListener("input",()=>apply());
  for (const c of controls.slice(1)) c.addEventListener("change",()=>{
    if (c === collection) {
      const pool = items.filter(inCollection);
      if (!pool.some(it=>it.attrs.domain === domainSelect.value)) domainSelect.value = "";
      if (!pool.some(it=>(!domainSelect.value || it.attrs.domain === domainSelect.value) &&
          inSubject(it,subject.value))) subject.value = "";
    }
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
  function chooseDomain(tab) {
    const domain = tab.dataset.domainTab;
    const topicDomain = subject?.selectedOptions[0]?.dataset.domain;
    if (topicDomain && topicDomain !== domain) subject.value = "";
    domainSelect.value = domain;
    apply();
  }
  for (const tab of domainTabs) {
    // A native click may not arrive after a touch in an embedded browser.
    // Handle a short stationary tap once, leaving drags and long presses alone.
    let start;
    tab.addEventListener("touchstart", event => {
      const touch = event.touches[0];
      start = event.touches.length === 1 ? {
        id:touch.identifier, x:touch.clientX, y:touch.clientY, time:event.timeStamp
      } : null;
    }, {passive:true});
    tab.addEventListener("touchmove", event => {
      const touch = event.touches[0];
      if (start && (event.touches.length !== 1 ||
          Math.hypot(start.x - touch.clientX, start.y - touch.clientY) > 10)) start = null;
    }, {passive:true});
    tab.addEventListener("touchcancel", () => { start = null; });
    tab.addEventListener("touchend", event => {
      const first = start;
      start = null;
      if (!first || event.touches.length || !event.changedTouches.length || !event.cancelable || event.defaultPrevented ||
          event.timeStamp - first.time > 450) return;
      const touch = event.changedTouches[0];
      if (touch.identifier !== first.id ||
          Math.hypot(first.x - touch.clientX, first.y - touch.clientY) > 10) return;
      event.preventDefault();
      chooseDomain(tab);
    }, {passive:false});
    tab.addEventListener("click",event=>{
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.defaultPrevented) return;
      event.preventDefault();
      chooseDomain(tab);
    });
  }
  for (const a of topics) {
    a.addEventListener("click",event=>{
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      subject.value = a.dataset.field;
      apply();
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
    const faces = image.dataset.faces.split(" ");
    let turn = 0;
    shuffle.hidden = false;
    shuffle.addEventListener("click",event=>{
      image.getAnimations().forEach(animation=>animation.cancel());
      questions[turn % questions.length].hidden = true;
      turn++;
      questions[turn % questions.length].hidden = false;
      image.src = faces[turn % faces.length];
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
