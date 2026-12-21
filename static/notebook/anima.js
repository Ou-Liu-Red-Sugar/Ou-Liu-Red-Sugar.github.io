/* Both translations use the same Tag and step IDs. The notebook owns all reference popovers. */
import { mountGeometry } from "./geometry-lab.js";
import { nameControls } from "./geometry-type.js";
import { mountDisks } from "./anima-disks.js";
import { mountAlbum } from "./anima-album.js";
import { mountGrades } from "./anima-grades.js";
import { bindCopyDialog } from "./math-copy.js";

const root=document.querySelector(".anima");
const one=(sel,el=root)=>el.querySelector(sel);
const all=(sel,el=root)=>[...el.querySelectorAll(sel)];
const zh=document.documentElement.lang.startsWith("zh");
const tr=(a,b)=>zh?a:b;
const sources=JSON.parse(one("#a-sources").textContent);
const modes={intuition:tr("原书","Intuition"),brief:tr("简洁版","Concise"),graph:tr("有向图","Graph")};
const panel=document.querySelector("#reference-panel");
const nav=one("#a-index");
const menu=one(".a-menu");
const back=one(".a-return");
const agent=one(".a-agent");
const clipboard=bindCopyDialog(agent,tr);
const share=bindCopyDialog(one(".a-share"),tr);
let linkTimer;
async function copyTag(link) {
  const status=one(".a-link-status");
  const url=new URL(link.pathname+link.hash,sources[link.hash.slice(1)].pdf).href;
  clearTimeout(linkTimer);
  try {
    await navigator.clipboard.writeText(url);
    status.textContent=tr("已复制链接","Link copied")+" · "+link.hash.slice(1);
    linkTimer=setTimeout(()=>{status.textContent=""},2200);
  } catch {
    status.textContent="";
    share.select(url);
  }
}
const lab=one("#experiment");
const mobile=matchMedia("(max-width:800px)");
const counterpart=all("a.a-lang, a.masthead-language",document);
const album=mountAlbum(root,tr);
const disks=mountDisks(root,tr);
const grades=mountGrades(root,tr);
const diagrams=mountGeometry(root,tr);
nameControls(root);
let page=null, tag="", step=0, mode="intuition", choice="ok", selectedRef=null;
let expanded=false,explicitStep=false;
let depth=0, currentNode="", scope="step";
const stepTitle=(i)=>tr("第 "+(i+1)+" 步","Step "+(i+1));
const byID=id=>document.getElementById(id);
const topbar=one(".a-top");
function pressed(el,flag){el.setAttribute("aria-pressed",String(flag));}
function closeMenu(){nav.classList.remove("open");menu.setAttribute("aria-expanded","false");}
function placeMenu(){
  if(nav.classList.contains("open"))nav.style.setProperty("--menu-top",topbar.getBoundingClientRect().bottom+"px");
}
window.addEventListener("scroll",placeMenu,{passive:true});
document.addEventListener("click",e=>{if(!nav.contains(e.target)&&!menu.contains(e.target))closeMenu();});
root.addEventListener("focusin",e=>{if(!nav.contains(e.target)&&!menu.contains(e.target))closeMenu();});
menu.addEventListener("click",()=>{
  const open=nav.classList.toggle("open");
  menu.setAttribute("aria-expanded",String(open));
  placeMenu();
  if(open) one("[aria-current]",nav)?.focus();
});
mobile.addEventListener("change",closeMenu);
document.addEventListener("keydown",e=>{
  if(e.key==="Escape"&&nav.classList.contains("open")){closeMenu();menu.focus();}
});
for(const element of all("[data-step]")){
  const i=Number(element.dataset.step);
  const mark=document.createElement("button");
  mark.type="button";mark.className="a-step-mark";
  // Keep the deep link and the keyboard control in the margin.
  const title=tr("定位并保留","Keep ")+stepTitle(i);
  mark.setAttribute("aria-label",title);
  mark.title=title;
  element.prepend(mark);
}
function urlState(other=false,owner=tag){
  const url=new URL(other?one(".a-lang").href:location.href,location.href);
  url.hash=owner;
  for(const key of ["view","step","node","test","theta","lat","flip","hemi","album","scene","egg","path","degree","solution","hint"]) url.searchParams.delete(key);
  if(one("[data-solution][open]",page))url.searchParams.set("solution","1");
  if(one("[data-hint][open]",page))url.searchParams.set("hint","1");
  if(page.id===owner&&page.hasAttribute("data-proof-page")){
    if(mode!=="intuition")url.searchParams.set("view",mode);
    if(mode==="graph"?expanded:step||explicitStep)url.searchParams.set("step",String(step+1));
    if(currentNode&&mode==="graph"&&expanded)url.searchParams.set("node",currentNode);
    if(page.id==="G7QF"&&lab.open)url.searchParams.set("test",choice);
  }
  if(page.id==="G3AJ")disks.write(url);
  if(owner==="G9RK")grades.write(url);
  album.write(url,page.id);
  diagrams.write(url,byID(owner));
  return url;
}
function updateURL(){
  if(!page)return;
  const next=urlState();
  history.replaceState({...history.state,aDepth:depth}, "", next);
  for(const link of counterpart)link.href=urlState(true);
  // A chapter, its figure and a following remark can share one screen.
  // Prepare the return address before hover, keyboard focus or a new tab.
  for(const terms of all("[data-terms]",page)){
    const owner=terms.dataset.terms;
    const origin=new URLSearchParams(owner===tag?next.search:urlState(false,owner).search);
    origin.set("read",owner);
    if(origin.has("diagram")){
      origin.set("proofDiagram",origin.get("diagram"));
      origin.delete("diagram");
    }
    for(const a of all("a[data-wiki]",terms))a.search=origin;
  }
}
function focusStep(i,node="",sync=true){
  const sections=all("[data-step]",page);
  step=Number.isInteger(i)&&sections[i]?i:0;
  let activeNode;
  for(const [n,b] of all("[data-node]",page).entries()){
    if(!b.dataset.key)b.dataset.key=String(n+1);
    if(Number(b.dataset.node)===step&&(!activeNode||node===b.dataset.key))activeNode=b;
  }
  currentNode=activeNode?.dataset.key||"";
  if(activeNode){
    one("[data-graph-hint]",page).hidden=expanded;
    one("[data-collapse-step]",page).hidden=!expanded;
    if(sync)explicitStep=true;
  }
  for(const b of all("[data-node]",page))pressed(b,expanded&&b===activeNode);
  for(const [index,row] of sections.entries()){
    row.hidden=mode==="graph"&&(!expanded||index!==step);
    row.classList.toggle("a-active",index===step);
    pressed(one(".a-step-mark",row),index===step);
  }
  if(sync) updateURL();
}
function showMode(kind,save=true,which=step,node=currentNode){
  if(save&&mode!=="graph"&&kind==="graph")expanded=step!==0||!!selectedRef;
  mode=Object.hasOwn(modes,kind)?kind:"intuition";
  root.dataset.mode=mode;
  for(const button of all("button[data-mode]",page))pressed(button,mode===button.dataset.mode);
  for(const div of all("[data-v]",page))div.hidden=div.dataset.v!==(mode==="intuition"?"intuition":"brief");
  for(const g of all("[data-graph]",page))g.hidden=mode!=="graph";
  focusStep(which,node,save);
  if(page.id==="G7QF"&&mode==="intuition")disks.draw();
}
function scene(name,save=true){
  choice=["ok","point","cover"].includes(name)?name:"ok";
  for(const node of all("[data-case]"))pressed(node,node.dataset.case===choice);
  for(const div of all("[data-scene]"))div.hidden=div.dataset.scene!==choice;
  if(save){selectedRef=null;focusStep(1);}
}
function goHere(target,focus=false){
  if(!target)return;
  if(focus){
    if(!target.hasAttribute("tabindex"))target.tabIndex=-1;
    target.focus({preventScroll:true});
  }
  target.scrollIntoView({block:"start",behavior:"instant"});
}
function refTag(link){
  return link&&link.getAttribute("href")?.startsWith("#")?link.hash.slice(1):"";
}
function nameTag(id){
  tag=id;
  page.toggleAttribute("data-in-note",id!==page.id);
  const current=sources[tag];
  if(zh){
    const parent=one(".a-series"),volume=current?.vol;
    const part=volume==="卷一"?"i/":volume==="卷二"?"ii/":"";
    const label=part?volume+"目录":"几何生象";
    parent.href="/zh/notes/anima-of-geometry/"+part;
    parent.textContent="← "+label;
    parent.setAttribute("aria-label","返回"+label);
  }
  document.title=(current?current.name+" · "+current.title:tr("两卷合照","Class photos"))+" | "+tr("几何生象","The Anima of Geometry");
  const navID=one('a[href="#'+tag+'"]',nav)?tag:page.id;
  for(const a of all("a",nav)){
    if(refTag(a)===navID)a.setAttribute("aria-current","location");
    else a.removeAttribute("aria-current");
  }
}
// A remark can share its page with a proof. On a continuous read, move
// the copy target and the language switch along with the reader. Programmatic
// jumps and font reflow must not replace a freshly opened deep link.
let readingByScroll=false, scrollFrame=0;
function markReading(e){
  if(e.type==="keydown"&&!["PageUp","PageDown","ArrowUp","ArrowDown","Home","End"," "].includes(e.key))return;
  if(e.type==="keydown"&&e.target.closest?.("input,button,textarea,select,dialog,[role=slider],.geo,.a-index"))return;
  readingByScroll=!document.querySelector("dialog[open]")&&panel?.hidden;
}
for(const kind of ["wheel","touchmove","keydown"])document.addEventListener(kind,markReading,{passive:true});
function stopReadingScroll(){readingByScroll=false;}
document.addEventListener("pointerdown",stopReadingScroll,{capture:true,passive:true});
window.addEventListener("scroll",()=>{
  if(!readingByScroll||scrollFrame||!page?.hasAttribute("data-proof-page"))return;
  scrollFrame=requestAnimationFrame(()=>{
    scrollFrame=0;
    if(!readingByScroll||!panel?.hidden||document.querySelector("dialog[open]"))return;
    const boundary=Math.max(125,Math.min(320,innerHeight*.38));
    if(mode!=="graph"){
      const reading=all("[data-step]",page).find(el=>{
        const r=el.getBoundingClientRect();
        return r.top<=boundary&&r.bottom>=boundary;
      });
      if(reading&&step!==Number(reading.dataset.step)){
        selectedRef=null;
        focusStep(Number(reading.dataset.step),"",false);
      }
    }
    const note=one("[data-sub]",page);
    if(!note)return;
    const v=note.getBoundingClientRect();
    const atBottom=scrollY+innerHeight>=document.documentElement.scrollHeight-3;
    const id=(v.top<=boundary||atBottom)&&v.bottom>70?note.id:page.id;
    if(id!==tag){selectedRef=null;nameTag(id);updateURL();}
  });
},{passive:true});
let releaseLanding=()=>{};
function navigate(id,options={}){
  stopReadingScroll();
  releaseLanding();
  const params=options.params||new URLSearchParams();
  const experiment=id.startsWith("experiment");
  const special=id.endsWith("-use");
  const requested=experiment?"G7QF":special?id.slice(0,-4):id;
  const target=byID(Object.hasOwn(sources,requested)||requested==="album"?requested:"G7QF");
  selectedRef=null;
  page=target.closest("[data-page]");
  for(const p of all("[data-page]"))p.hidden=p!==page;
  nameTag(target.id);
  closeMenu();
  one(".a-copy").hidden=tag==="album";
  back.hidden=depth<1;
  const savedMode=params.get("view")||options.mode||"intuition";
  const targetStep=experiment||special?1:Number(params.get("step"))-1;
  expanded=targetStep>=0;
  explicitStep=expanded;
  showMode(savedMode,false,targetStep,params.get("node"));
  const caseName=experiment?id.split("-")[1]:params.get("test");
  scene(caseName,false);lab.open=page.id==="G7QF"&&(experiment||params.has("test"));
  if(page.id==="G3AJ")disks.read(params);
  if(page.id==="G7TH")grades.read(params);
  const figure=diagrams.read(params,page);
  const solution=one("[data-solution]",page);
  if(solution)solution.open=params.has("solution")||!!figure;
  const hint=one("[data-hint]",page);
  if(hint)hint.open=params.has("hint");
  album.read(params,page.id,options.album);
  updateURL();
  if(options.restore!=null){
    scrollTo({top:options.restore,behavior:"instant"});
    const old=options.focus?byID(options.focus):null;
    if(old&&!old.closest("[hidden]"))old.focus({preventScroll:true});
    return;
  }
  const stepLink=target===page&&params.has("step")&&expanded&&mode!=="graph";
  const graph=target===page&&mode==="graph"&&expanded&&one(".a-map",page);
  const dest=figure||(solution?.open?solution:null)||(hint?.open?hint:null)||(lab.open?lab:null)||
    (special?one('[data-step="1"]',page):graph|| (stepLink?one('[data-step="'+step+'"]',page):target));
  // Native hash scrolling can run while all the articles still occupy space.
  // Once the other articles disappear that position is the end of this one.
  // Re-align after the load and font events, unless the reader has moved on.
  function align(){
    if(dest===page&&!options.user)scrollTo({top:0,behavior:"instant"});
    else goHere(dest);
  }
  if(options.user)goHere(dest,true);
  else align();
  if(options.user)return;
  const stop=new AbortController(),signal=stop.signal;
  const realign=()=>requestAnimationFrame(()=>{if(!signal.aborted)align()});
  const timer=setTimeout(()=>stop.abort(),4000);
  releaseLanding=()=>{stop.abort();clearTimeout(timer);};
  for(const type of ["pointerdown","wheel","keydown","touchstart"])
    window.addEventListener(type,releaseLanding,{passive:true,signal,capture:true});
  window.addEventListener("load",realign,{signal,once:true});
  document.fonts.ready.then(realign);
  realign();
}
let focusCount=0;
function visit(id,link){
  if(!id)return;
  if(!Object.hasOwn(sources,id)&&!id.endsWith("-use")&&!id.startsWith("experiment")&&id!=="album")return;
  // Return keyboard focus to the cited words in the book. The reference
  // sheet is dismissed, and its footer gets replaced on every new citation.
  if(panel?.contains(link))link=one('a[data-reference][aria-expanded="true"]',page)||link;
  if(link&&!link.id)link.id="a-nav-return-"+(++focusCount);
  const scroll=window.scrollY;
  if(panel&&!panel.hidden)byID("reference-close").click();
  const dlg=root.querySelector("dialog[open]");
  if(dlg)dlg.close();
  history.replaceState({...history.state,scroll,focus:link?.id||null,aDepth:depth},"");
  const dest=new URL(location.href);
  dest.hash=id;dest.search="";
  depth++;
  history.pushState({aDepth:depth},"",dest);
  navigate(id,{user:true,mode,album:link?.dataset.openAlbum});
}
history.scrollRestoration="manual";
back.addEventListener("click",()=>history.back());
window.addEventListener("popstate",e=>{
  if(panel&&!panel.hidden)byID("reference-close").click();
  for(const d of all("dialog[open]"))d.close();
  depth=e.state?.aDepth||0;
  navigate(location.hash.slice(1),{params:new URL(location.href).searchParams,restore:e.state?.scroll,focus:e.state?.focus});
});
function closeAfterLink(e){
  const link=e.target.closest("a[href]");
  if(!link||e.defaultPrevented||e.button||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
  if(!(root.contains(link)||panel?.contains(link)))return;
  if(link.matches("a.tag")){
    e.preventDefault();e.stopPropagation();copyTag(link);return;
  }
  const here=new URL(link.href,location.href);
  if(link.dataset.wiki){
    const owner=link.closest("[data-terms]")?.dataset.terms;
    if(owner&&owner!==tag){nameTag(owner);updateURL();}
    selectedRef={key:link.dataset.reference,tag};
    return;
  }
  if(here.pathname!==location.pathname||here.origin!==location.origin||!here.hash)return;
  const id=here.hash.slice(1);
  if(link.hasAttribute("data-reference")){
    const row=link.closest("[data-step]");
    if(row){nameTag(page.id);focusStep(Number(row.dataset.step));}
    selectedRef={key:link.dataset.reference,tag:id};
    return;
  }
  if(!link.matches(".reference-open,.a-jump")&&panel?.contains(link))return;
  if(!Object.hasOwn(sources,id)&&id!=="album"&&!id.startsWith("experiment")&&!id.endsWith("-use"))return;
  e.preventDefault();e.stopPropagation();
  visit(id,link);
}
document.addEventListener("click",closeAfterLink,true);
root.addEventListener("click",e=>{
  const btn=e.target.closest("button");
  const row=e.target.closest("[data-step]");
  if(row||btn?.matches("[data-mode],[data-node],[data-case]"))nameTag(page.id);
  else if(btn?.matches("[data-degree]")){nameTag("G9RK");updateURL();}
  else if(!btn&&!e.target.closest("a")&&e.target.closest("[data-sub]")){
    nameTag(e.target.closest("[data-sub]").id);selectedRef=null;updateURL();
  }
  if(row&&!e.target.closest("a")&&!window.getSelection()?.toString()){
    selectedRef=null;
    focusStep(Number(row.dataset.step),currentNode);
  }
  if(!btn)return;
  const d=btn.dataset;
  if(d.mode){
    const bar=one(".a-switch",page);
    const pinned=bar.getBoundingClientRect().top<=53;
    const prev=mode;
    if(pinned&&prev!=="graph"){
      const top=bar.getBoundingClientRect().bottom;
      const rows=all("[data-step]",page);
      const active=rows[step].getBoundingClientRect();
      // A selected step can begin below the toolbar's clearance. Do not
      // promote the tail of the preceding step while changing versions.
      if(!selectedRef&&(active.bottom<top+16||active.top>innerHeight-40)){
        const row=rows.find(el=>el.getBoundingClientRect().bottom>top+42);
        if(row)focusStep(Number(row.dataset.step),"",false);
      }
    }
    showMode(d.mode);
    if(pinned&&prev!==mode){
      if(mode==="graph")window.scrollBy({top:one(".a-map",page).getBoundingClientRect().top-126,behavior:"instant"});
      else goHere(one(".a-active",page));
    }
  }
  if(d.node!=null){
    selectedRef=null;
    expanded=true;
    focusStep(Number(d.node),d.key);
    const target=one(".a-active",page);
    if(expanded&&target.getBoundingClientRect().top>innerHeight-70)window.scrollBy({top:target.getBoundingClientRect().top-innerHeight+130,behavior:"instant"});
  }
  if(d.collapseStep!=null){
    const active=one('[data-node][aria-pressed=true]',page);
    selectedRef=null;
    expanded=false;
    focusStep(step,currentNode);
    active?.focus({preventScroll:true});
  }
  if(d.case)scene(d.case);
  if(d.copy!=null)openAgent();
  if(d.scope)renderAgent(d.scope);
});
lab.addEventListener("toggle",()=>{if(page?.id==="G7QF")updateURL();});
for(const box of all("[data-solution],[data-hint]"))box.addEventListener("toggle",()=>{
  if(box.hasAttribute("data-solution")&&!box.open)selectedRef=null;
  if(page?.contains(box))updateURL();
});
root.addEventListener("a-state",e=>{
  const item=e.target.closest("[data-sub]");
  if(item&&page.contains(item))nameTag(item.id);
  updateURL();
});
root.addEventListener("geo-state",e=>{
  const row=e.target.closest("[data-step]");
  if(row) {
    nameTag(page.id); selectedRef=null; focusStep(Number(row.dataset.step));
  } else {
    nameTag(e.target.closest("[data-sub],[data-page]").id);
    updateURL();
  }
});
root.addEventListener("keydown",e=>{
  const group=e.target.closest(".a-options");
  if(!group||!["ArrowRight","ArrowLeft"].includes(e.key))return;
  const buttons=all("button:not([hidden]):not(:disabled)",group);
  const active=buttons.indexOf(e.target);
  if(active<0)return;
  const next=buttons[(active+(e.key==="ArrowLeft"?-1:1)+buttons.length)%buttons.length];
  e.preventDefault();next.focus();next.click();
});

// Use punctuation for steps, and the top-row digits for the three views.
// Ignore host menus, editable fields, sliders and operating-system shortcuts.
document.addEventListener("keydown",e=>{
  if(e.defaultPrevented||e.repeat||e.isComposing||e.ctrlKey||e.metaKey||e.altKey||e.shiftKey||
     e.target.closest("input,textarea,select,[contenteditable],.type-picker,[role=slider]")||
     document.querySelector("dialog[open]")||!panel?.hidden||nav.classList.contains("open"))return;
  if(e.key.toLowerCase()==="c"&&tag!=="album"){
    e.preventDefault();openAgent();return;
  }
  if(!page.hasAttribute("data-proof-page")||tag!==page.id)return;
  if(["1","2","3"].includes(e.key)){
    e.preventDefault();
    const button=all("[data-mode]",page)[Number(e.key)-1];
    button.click();
    button.focus({preventScroll:true});
    if(button.getBoundingClientRect().top>innerHeight-60)goHere(button.parentElement);
    return;
  }
  if(e.key!=="["&&e.key!=="]")return;
  e.preventDefault();
  const rows=all("[data-step]",page);
  const delta=e.key==="["?-1:1;
  const next=mode==="graph"&&!expanded?0:Math.min(rows.length-1,Math.max(0,step+delta));
  selectedRef=null;
  expanded=true;
  focusStep(next);
  goHere(rows[next]);
  one(".a-step-mark",rows[next])?.focus({preventScroll:true});
});

/* Export the original TeX annotations, not the glyphs that the math font happens to draw. */
function texOf(el){
  if(!el)return "";
  const clone=el.cloneNode(true);
  // The node itself may be a collapsed graph step. Its descendants select
  // the actual reading mode, independently of the size of the export.
  for(const n of all("figure.a-cd[data-tex]:not([hidden])",clone))
    n.replaceWith("\n"+n.dataset.tex+"\n");
  for(const n of all("button,.a-actions,.a-terms,figure,.a-step-mark,summary,svg,.a-jump,[hidden]",clone))n.remove();
  for(const n of all("math",clone)){
    const annotation=one("annotation",n);
    const delim=n.getAttribute("display")==="block"?"$$":"$";
    n.replaceWith(delim+(annotation?.textContent||n.textContent).trim()+delim);
  }
  for(const n of all(".a-square",clone)){
    const v=[...n.children].map(c=>c.textContent.trim());
    const arrow=(i,j,k)=>v[i]+" → "+v[k]+(v[j]?" ("+v[j]+")":"");
    n.replaceWith("\n"+[arrow(0,1,2),arrow(0,3,6),arrow(2,5,8),arrow(6,7,8)].join("\n")+"\n");
  }
  for(const n of all(".a-rows",clone))n.replaceWith("\n$X \\leftarrow X\\vee Y \\to Y$\n$X \\leftarrow X\\times Y \\to Y$\n"+n.getAttribute("aria-label")+"\n");
  for(const n of all("a[data-reference]",clone)){
    const id=n.hash.slice(1);
    if(sources[id])n.after(" ["+id+"]"+(/^[\p{L}]/u.test(n.nextSibling?.textContent||"")?" ":""));
  }
  for(const n of all("p,div,li,br",clone))n.append("\n");
  return clone.textContent.split(/\r?\n/).map(t=>t.trim()).filter(Boolean).join("\n")
    .replace(/\\G\b/g,"\\mathbb G").replace(/\\([ZCQ])\b/g,"\\mathbb $1").replace(/\\Spec\b/g,"\\operatorname{Spec}");
}
function graphText(base){
  const nodes=all(".a-graph [data-node]",base);
  const lines=[tr("## 有向图中的依赖","## Proof dependencies")];
  for(const [i,node] of nodes.entries()){
    const copy=node.cloneNode(true);
    for(const n of all("span,br",copy))n.before(" · ");
    const depends=(node.classList.contains("a-result")||node.classList.contains("a-goal"))
      ? tr("（用到节点 "," (from nodes ")+(i-1)+", "+i+tr("）",")") : "";
    const selected=node.getAttribute("aria-pressed")==="true"?tr("〔当前节点〕"," [selected]"):"";
    lines.push((i+1)+". "+texOf(copy).replaceAll("\n"," ")+depends+selected);
  }
  return lines.join("\n");
}
function referenceText(keys,obj){
  // Different words can invoke the same lemma for different reasons.
  // Preserve each application but quote the underlying statement once.
  const groups=new Map();
  for(const key of keys){
    const template=one('template[data-ref="'+key+'"]');
    if(!template)continue;
    const target=template.dataset;
    const entry=one(".a-ref",template.content).cloneNode(true);
    if(target.wiki){
      const term=one("[data-reference-title]",template.content).textContent;
      const link=one(".reference-open",template.content);
      const id="wiki:"+target.wiki;
      const definition=one(".a-cited",entry);
      if(!groups.has(id))groups.set(id,["### Wiki · "+term,texOf(definition),new URL(link.getAttribute("href"),obj.pdf).href]);
      definition?.remove();
      const use=texOf(entry);
      const lines=groups.get(id);
      if(use&&!lines.includes(use))lines.push(use);
      continue;
    }
    const to=sources[target.tag];
    const cited=one(".a-cited",entry);
    if(!groups.has(to.tag)){
      const lines=["### "+to.name+" · "+to.title+" ["+to.tag+"]"];
      if(to.tag!==obj.tag){
        lines.push(texOf(cited||entry),to.pdf);
      }
      groups.set(to.tag,lines);
    }
    if(cited){
      cited.remove();
      const use=texOf(entry);
      const lines=groups.get(to.tag);
      if(use&&!lines.includes(use))lines.push(use);
    }
  }
  return [...groups.values()].filter(lines=>lines.length>1).map(lines=>lines.join("\n"));
}
function packet(){
  const obj=sources[tag];
  const base=byID(tag);
  const rows=all("[data-step]",base);
  const allSteps=scope==="full";
  const solution=one("[data-solution]",base);
  const ask=Boolean(solution&&scope==="next");
  const hideAnswer=Boolean(solution&&(ask||!solution.open));
  const summary=texOf(one("[data-summary]",base));
  const out=["# "+tr("几何生象","The Anima of Geometry")+" · "+obj.vol+" · "+obj.name+" — "+obj.title,
    "Tag "+tag+" · "+obj.label+" · "+tr("中文原书第 "+obj.page+" 页","Chinese edition, p. "+obj.page),
    obj.pdf];
  const state=urlState();
  if(hideAnswer)state.searchParams.delete("solution");
  out.push(new URL(state.pathname+state.search+state.hash,obj.pdf).href);
  if(obj.vol===tr("卷二","Vol. II"))out.push(tr("约定：概形拟紧拟分离，Sm_S 为有限表现光滑 S-概形范畴。","Convention: schemes are qcqs; Sm_S denotes smooth finitely presented S-schemes."));
  if(tag==="G5CZ")out.push(tr("两张仿射坐标卡的坐标满足","The two charts have coordinates")+" $t=x/y, s=y/x$. "+
    tr("在单位圆上，","On the unit circle, ")+"$s=1/t=\\bar t$. "+
    tr("两个圆心分别是南极 $0$ 和北极 $\\infty$。","The disk centers give the south pole $0$ and the north pole $\\infty$."));
  else out.push(summary||obj.text);
  const refs=new Set();
  for(const a of all("a[data-reference]",one("[data-summary]",base)||base))refs.add(a.dataset.reference);
  if(rows.length){
    out.push(tr("当前读法","Current view")+" · "+modes[mode]+(mode==="graph"&&!expanded?"":" · "+stepTitle(step)));
    if(mode==="graph")out.push(graphText(base));
    const selected=allSteps?rows:[rows[step]];
    if(!allSteps&&tag==="G4NW")out.push("$X=\\mathbb A^{n-1}\\setminus\\{0\\}, Y=\\mathbb G_m, W=X\\times Y$.");
    if(!allSteps&&tag==="G7QF")out.push("$U=\\mathbb A^1_t, V=\\mathbb A^1_s, W=\\mathbb G_m, s=t^{-1}$. "+tr("先取共同基点 1。","Begin at the common basepoint 1."));
    if(!allSteps&&tag==="G7TH")out.push("$W=\\mathbb A^n\\setminus\\{0\\}, U=\\mathbb P^n\\setminus\\{0\\}$.");
    if(!allSteps&&tag==="G2RX")out.push("$W=U\\times_XV, P=U\\sqcup_W V$.");
    for(const el of selected){
      out.push("## "+stepTitle(Number(el.dataset.step))+"\n"+texOf(el));
      for(const ref of all("a[data-reference]",el))if(!ref.closest("[data-v][hidden]"))refs.add(ref.dataset.reference);
    }
    if(allSteps&&obj.proof)out.push("## "+tr("中文底稿证明（LaTeX）","Source proof")+"\n```latex\n"+obj.proof+"\n```");
  }else{
    if(allSteps&&tag==="G3AJ"){
      out.push(texOf(one(".a-after-disks",base)),texOf(one("#G8MN [data-summary]")),texOf(one(".a-tail",base)));
      for(const a of all("a[data-reference]",base))refs.add(a.dataset.reference);
    }
    if(allSteps||ask){
      const proofs=all(":scope > .a-subproof",base);
      if(proofs.length){
        for(const proof of proofs){
          if(solution&&(!proof.open||proof===solution&&hideAnswer))continue;
          out.push("## "+(texOf(one("summary",proof))||tr("证明","Proof"))+"\n"+texOf(proof));
          for(const a of all("a[data-reference]",proof))refs.add(a.dataset.reference);
        }
      }else if(obj.proof)out.push("## "+tr("证明","Proof")+"\n```latex\n"+obj.proof+"\n```");
      for(const el of all(":scope > p",base))out.push(texOf(el));
    }
  }
  if(tag==="G7QF"&&lab.open){
    const active=one('[data-scene="'+choice+'"]');
    out.push("## "+tr("易碎证明 · 试改条件，原命题不变","Breakable proof · modified diagram, original theorem unchanged")+
      "\n"+one('[data-case="'+choice+'"]').textContent+" — "+texOf(one("p",active)));
  }
  if(page.id==="G3AJ")out.push(tr("图 2.8.1 的当前坐标","Current coordinates in Figure 2.8.1")+" · "+one(".a-equator").textContent);
  if(tag==="G9RK")out.push(tr("双分次图","Bidegree diagram")+" · $"+grades.description()+"$");
  for(const fig of all("figure[data-caption]",base)){
    if((fig.closest("[data-sub]")||fig.closest("[data-page]"))!==base)continue;
    if(fig.closest("[data-v][hidden]"))continue;
    if(allSteps||!rows.length||fig.closest("[data-step]")===rows[step])out.push("## "+tr("图中状态","Figure state")+"\n"+fig.dataset.caption);
  }
  // Application notes for an exercise can themselves give away the proof.
  if(selectedRef&&!hideAnswer)refs.add(selectedRef.key);
  if(allSteps&&!hideAnswer)for(const a of all('[data-terms="'+tag+'"] a[data-wiki]',page))refs.add(a.dataset.reference);
  const notes=referenceText(refs,obj);
  if(notes.length)out.push("## "+tr("这次用到的陈述与用法","Statements and applications"),...notes);
  if(ask)out.push(tr("请只问我一个能帮我往下做的问题，等我回答。先别给出结论或完整解答。","Ask me one question that will help me take the next step, then wait for my reply. Please leave the conclusion and the solution for me to find."));
  return out.filter(Boolean).join("\n\n");
}
function renderAgent(nextScope){
  scope=nextScope;
  for(const el of all("[data-scope]"))pressed(el,scope===el.dataset.scope);
  clipboard.preview(packet());
}
function openAgent(){
  const solution=one("[data-solution]",byID(tag));
  const stepBtn=one("[data-scope=step],[data-scope=next]",agent);
  stepBtn.dataset.scope=solution?"next":"step";
  stepBtn.textContent=solution?tr("只问下一步","One hint only"):tr("这一步","Current step");
  one("[data-scope=full]",agent).textContent=solution?tr("当前内容","Visible text"):tr("整条与所用引理","Full entry and references");
  stepBtn.hidden=!solution&&(tag!==page.id||!page.hasAttribute("data-proof-page")||mode==="graph"&&!expanded);
  stepBtn.parentElement.hidden=stepBtn.hidden;
  renderAgent(stepBtn.hidden||solution?.open?"full":stepBtn.dataset.scope);
}
for(const dialog of all("dialog:not(.a-agent,.a-share)"))dialog.addEventListener("click",e=>{
  if(e.target!==dialog)return;
  const r=dialog.getBoundingClientRect();
  if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();
});
depth=history.state?.aDepth||0;
navigate(location.hash.slice(1),{params:new URL(location.href).searchParams});
root.dataset.ready="true";
