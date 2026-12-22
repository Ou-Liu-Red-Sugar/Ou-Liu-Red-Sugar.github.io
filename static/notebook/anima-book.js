/* A chapter never needs JavaScript to read, cite or follow a link. */
import {mountGeometry} from "./geometry-lab.js";
import {mountGrades} from "./anima-grades.js";
import {mountDisks} from "./anima-disks.js";
const root=document.querySelector(".b-edition");
const one=(sel,inEl=root)=>inEl.querySelector(sel);
const all=(sel,inEl=root)=>Array.from(inEl.querySelectorAll(sel));
const page=one("article.b-text");
const base="/zh/notes/anima-of-geometry/";
const params=new URL(location.href).searchParams;
const el=(kind,body,cls="")=>{
  const e=document.createElement(kind);e.className=cls;e.textContent=body;return e;
};
const target=id=>document.getElementById(id);
const safeUrl=val=>{
  try{const url=new URL(val,location.origin);return url.origin===location.origin&&url.pathname.startsWith(base)?url:null;}catch{return null;}
};
const plain=node=>{
  if(!node)return "";
  const c=node.cloneNode(true);
  c.querySelectorAll("annotation,.b-loc").forEach(e=>e.remove());
  return c.textContent.replace(/\s+/g," ").trim();
};
function jump(label,url,cls=""){
  const a=el("a",label,cls);a.href=url;return a;
}
const local=(name,value)=>{
  try{
    if(value==null)return localStorage.getItem("anima.book."+name);
    localStorage.setItem("anima.book."+name,value);
  }catch{}
};
const isPlainClick=e=>!e.button&&!e.ctrlKey&&!e.metaKey&&!e.altKey&&!e.shiftKey;
const remembered="place."+root.dataset.volume;
function paths(){
  const host=one("[data-route]");
  if(!host)return;
  if(params.get("via")==="unstable"){
    const home=base+"ii/1/#map-unstable";
    const back=one(".b-top .a-series");back.href=home;back.textContent="← 构造图";
    host.append(jump("← 回到第 1 章构造图",home),el("small","不稳定母题同伦论"));
    host.hidden=false;
    return;
  }
  const data=JSON.parse(target("route-data").textContent);
  const route=data.find(r=>r.id===params.get("route"));
  const step=Number(params.get("stop"));
  if(!route||!route.steps[step]||!Number.isInteger(step))return;
  if(safeUrl(route.steps[step].url)?.pathname!==location.pathname)return;
  const path=(n,label)=>{
    const url=safeUrl(route.steps[n].url);
    url.searchParams.set("route",route.id);url.searchParams.set("stop",n);
    return jump(label,url.href);
  };
  const home=base+(route.vol?"ii/":"i/")+"#route-"+route.id;
  const back=one(".b-top .a-series");back.href=home;back.textContent="← 路线";
  host.append(jump(route.name,home,"b-stop-name"),el("small",(step+1)+" / "+route.steps.length));
  if(step)host.append(path(step-1,"← 上一站"));
  host.append(route.steps[step+1]?path(step+1,"下一站 →"):jump("路线目录",home));
  const exit=jump("按原书读",location.pathname+location.hash);
  host.append(exit);
  host.hidden=false;
  const tail=host.cloneNode(true);
  tail.removeAttribute("data-route");tail.classList.add("b-route-end");
  if(step>0&&step===route.steps.length-1)tail.firstChild.textContent="读完这条路线";
  one(".b-turn")?.before(tail);
}
function initDialogs(){
  for(const dialog of all("dialog")){
    one("[data-close]",dialog).addEventListener("click",()=>dialog.close());
    dialog.addEventListener("click",e=>{
      if(e.target!==dialog)return;
      const r=dialog.getBoundingClientRect();
      if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();
    });
  }
  const menu=one(".b-menu");
  one("[data-open-menu]").addEventListener("click",e=>{
    if(!isPlainClick(e)||!menu.showModal)return;
    e.preventDefault();menu.showModal();
    const active=one('[aria-current="page"]',menu)||one("details[open]",menu);
    if(active)menu.scrollTop=Math.max(0,active.offsetTop-menu.clientHeight*.34);
  });
  menu.addEventListener("click",e=>{if(e.target.closest("a"))menu.close()});
  const photo=one(".b-photo");
  const img=one("img",photo),scale=one("[data-scale]",photo);
  const large=on=>{
    img.toggleAttribute("data-large",on);scale.textContent=on?"整图":"放大";
    if(!on){img.parentElement.scrollLeft=0;img.parentElement.scrollTop=0}
  };
  scale.onclick=img.onclick=()=>large(!img.hasAttribute("data-large"));
  root.addEventListener("click",e=>{
    const a=e.target.closest(".b-zoom");
    if(!a||!isPlainClick(e)||!photo.showModal)return;
    e.preventDefault();
    const label=one("img",a)?.alt||"原书图";
    one("header span",photo).textContent=label;one("footer a",photo).href=a.href;
    img.alt=label;img.src=a.href;large(false);photo.showModal();
  });
}
function handleLocation(){
  const key=location.hash.slice(1);
  let dest=target(key);
  // A link to a chosen step should land on its diagram, even after a long statement.
  const query=new URLSearchParams(location.search);
  const view=query.get("view");
  const id=query.get("proof")||key||page?.dataset.single;
  if(page&&id&&(view==="graph"||view==="brief")){
    const panel=inText("[data-variants]").find(n=>n.dataset.variants===id&&n.dataset.view===view);
    const host=panel?.parentElement;
    if(host&&(!key||key===host.dataset.owner||dest===host))dest=host;
  }
  if(!dest){
    // Existing deep links used to share their chapter URL with §1.
    const moved=safeUrl(page?.dataset.moved||"");
    if(page?.dataset.moved&&moved&&/^(G[A-Z0-9]{3}|p-\d+(?:-\d+)?|proof-G[A-Z0-9]{3}|r-[a-f0-9]+)$/.test(key)){
      moved.hash=key;moved.search=location.search;location.replace(moved.href);
    }
    return;
  }
  if(dest.matches("details"))dest.open=true;
  for(let p=dest.parentElement;p;p=p.parentElement)if(p.matches("details"))p.open=true;
  if(params.has("diagram")&&page?.querySelector("figure[data-geometry]"))return;
  dest.scrollIntoView({block:"start",behavior:"instant"});
  if(dest.matches(".b-proof[data-view=graph]")){
    const choice=one(":scope>[data-variants] [data-node][aria-pressed=true]",dest);
    if(choice&&choice.getBoundingClientRect().bottom>innerHeight-90)
      choice.scrollIntoView({block:"center",behavior:"instant"});
  }
}
function glossary(){
  const input=one("[data-term-filter]");
  if(!input)return;
  const lists=all(".b-gloss ol").map(ol=>[ol,all("li",ol).map(li=>[li,plain(li.firstElementChild).toLowerCase()])]);
  input.addEventListener("input",()=>{
    const q=input.value.trim().toLowerCase();let n=0;
    for(const [ol,rows] of lists){
      let seen=0;
      for(const [li,value] of rows){li.hidden=!value.includes(q);if(!li.hidden)seen++;}
      ol.hidden=ol.previousElementSibling.hidden=!seen;n+=seen;
    }
    one("[data-no-terms]").hidden=!!n;
    one(".b-gloss nav").hidden=!!q;
  });
  if(params.has("term")){
    input.value=params.get("term");
    input.dispatchEvent(new Event("input"));
  }
}
let disks;
function wheels(){
  const diagram=one('[data-disks="full"]');
  if(!diagram)return;
  diagram.hidden=false;
  disks=mountDisks(root,(zh,en)=>zh);
  disks.read(params);
  one(".b-disk-fallback").hidden=true;
  diagram.addEventListener("a-state",()=>{
    const url=new URL(location.href);
    for(const k of ["theta","lat","flip","hemi"])url.searchParams.delete(k);
    disks.write(url);url.hash="G5CZ";history.replaceState(history.state,"",url);
  });
}
function resumeLink(){
  const a=one("[data-resume]");
  if(!a)return;
  try{
    const rec=JSON.parse(local(remembered)||"null");
    if(!rec||!safeUrl(rec.url)?.pathname.startsWith(root.dataset.volume))return;
    a.href=rec.url;a.textContent="接着读 · "+rec.name;a.hidden=false;
  }catch{}
}


// Follow the place being read, preserving the author's paragraph and list structure.
const inText=sel=>all(sel,page);
const landmark=()=>Math.min(innerHeight*.39,365);
function nearest(rows,line){
  let near=null,delta=Infinity;
  for(const node of rows){
    const {top,bottom,height}=node.getBoundingClientRect();
    if(!height)continue;
    const d=Math.max(0,top-line,line-bottom);
    if(d<delta){near=node;delta=d;}
    if(!delta||top>line)break;
  }
  return near;
}
const readingRows=page?inText(":scope > :is([data-tag],[id^=p-],details.b-proof),:scope > .b-notes"):[];

// Prefer a label directly below a deep link, including a short proposition
// followed by its proof. A later unlabelled paragraph belongs to its section.
function linkedParagraph(){
  // The current link highlights the requested text near the top of the page.
  // A former ID can point to the second half of a reunited paragraph.
  if(page.dataset.single)return null;
  const linked=one(':scope>p:target,:scope>.b-anchor[id^="p-"]:target+p',page);
  if(!linked)return null;
  const box=linked.getBoundingClientRect(),top=one(".b-top").getBoundingClientRect().bottom;
  return box.height&&box.top>=top-3&&box.top<=landmark()?linked:null;
}
function paragraphParts(p){
  const parts=[p];
  // Display math following the introductory phrase belongs to the same
  // reading, even though the HTML paragraph cannot contain its block box.
  for(let next=p.nextElementSibling;next;next=next.nextElementSibling){
    if(next.matches(".b-anchor"))continue;
    if(!next.matches(".formula,.b-equation"))break;
    parts.push(next);
  }
  return parts;
}
function readingPlace(){
  const supplement=inText(":scope>.b-supplement").find(el=>{
    const r=el.getBoundingClientRect();return r.height&&r.top<=landmark()&&r.bottom>=landmark();
  });
  if(supplement&&target(supplement.dataset.extra))return target(supplement.dataset.extra);
  const block=nearest(readingRows,landmark());
  if(!block)return page;
  if(block.matches("[data-owner]"))return target(block.dataset.owner)||block;
  if(block.matches(".b-statement,figure,[data-tag]"))return block;
  return block;
}
function readerPosition(){
  let pending=false,saveTimer,current;
  const proofs=inText("details.b-proof"),fold=one(".b-fold");
  const headings=all("[data-local]").map(a=>[a,target(a.dataset.local)]).filter(pair=>pair[1]);
  const long=inText(".b-long>.b-argument").map(e=>[e,Array.from(e.children)]);
  const write=()=>{
    if(page.dataset.single||document.visibilityState==="hidden"&&!current)return;
    const dest=current?.id||page.dataset.entry;
    const url=location.pathname+location.search+(dest?"#"+dest:"");
    local(remembered,JSON.stringify({url,name:page.dataset.name}));
  };
  function update(){
    pending=false;
    const top=one(".b-top").getBoundingClientRect().bottom;
    const r=page.getBoundingClientRect();
    const p=Math.min(1,Math.max(0,(top-r.top)/Math.max(1,r.height-innerHeight+top)));
    root.style.setProperty("--b-progress",p);
    let here=headings[0];
    for(const pair of headings)if(pair[1].getBoundingClientRect().top<=top+42)here=pair;
    for(const pair of headings){
      if(pair===here)pair[0].setAttribute("aria-current","location");
      else pair[0].removeAttribute("aria-current");
    }
    for(const [body,children] of long){
      const b=body.getBoundingClientRect();
      if(!b.height||b.bottom<=top||b.top>=innerHeight){
        body.classList.remove("b-inview");continue;
      }
      const active=nearest(children,landmark());
      if(!active)continue;
      const mark=active.getBoundingClientRect();
      body.style.setProperty("--mark-top",Math.max(0,mark.top-b.top)+"px");
      body.style.setProperty("--mark-height",mark.height+"px");
      body.classList.add("b-inview");
    }
    if(!page.dataset.single){
      current=nearest(readingRows,landmark());
      if(current?.classList.contains("b-proof"))
        current=nearest(all("[id^=p-]",current),landmark())||current;
      clearTimeout(saveTimer);saveTimer=setTimeout(write,360);
    }
  }
  function request(){
    if(!pending){pending=true;requestAnimationFrame(update);}
  }
  const folded=()=>proofs.every(n=>!n.open);
  const sync=()=>{
    const off=folded();
    fold.setAttribute("aria-pressed",String(off));
    fold.textContent=off?"展开证明":"收起证明";
    fold.title=off?"展开本页所有证明":"收起本页所有证明";
    request();
  };
  if(proofs.length){
    fold.hidden=false;
    fold.onclick=()=>{
      const section=nearest(readingRows,landmark());
      const top=section?.getBoundingClientRect().top;
      const open=folded();
      for(const p of proofs)p.open=open;
      if(section){
        const now=section.getBoundingClientRect().top;
        const anchor=Math.max(top,one(".b-top").offsetHeight+8);
        scrollBy({top:now-(section.matches("details")?anchor:top),behavior:"instant"});
      }
      sync();
    };
    for(const p of proofs)p.addEventListener("toggle",sync);
    sync();
  }
  addEventListener("scroll",request,{passive:true});
  addEventListener("resize",request);
  addEventListener("pagehide",write);
  document.addEventListener("visibilitychange",()=>{if(document.hidden)write();});
  new ResizeObserver(request).observe(page);
  request();
}
function citation(){
  const cite=one(".b-citation");
  if(!cite)return;
  const button=one(".b-cite-action");
  button.setAttribute("aria-controls","cite");
  const state=()=>{
    button.setAttribute("aria-expanded",String(cite.open));
    if(!cite.open&&location.hash==="#cite")history.replaceState(history.state,"",location.pathname+location.search);
  };
  if(location.hash==="#cite")cite.open=true;
  cite.addEventListener("toggle",state);state();
  button.addEventListener("click",e=>{
    if(!isPlainClick(e))return;
    e.preventDefault();
    cite.open=!cite.open;
    if(cite.open)history.replaceState(history.state,"","#cite");
    state();
  });
  for(const b of all("[data-bcopy]",cite)){
    const code=b.previousElementSibling,action=b.textContent;
    let timer;
    b.onclick=async()=>{
      clearTimeout(timer);
      try{await navigator.clipboard.writeText(code.textContent);b.textContent="已复制";}
      catch{
        const r=document.createRange();r.selectNodeContents(code);
        const s=getSelection();s.removeAllRanges();s.addRange(r);
        b.textContent="已选中，请手动复制";
      }
      timer=setTimeout(()=>b.textContent=action,2300);
    };
  }
}


// Keep a short document cache for repeated references in one reading session.
const books=new Map();
function getChapter(url){
  if(url.pathname===location.pathname)return Promise.resolve(document);
  if(books.has(url.pathname))return books.get(url.pathname);
  const pending=fetch(url.pathname).then(async response=>{
    if(!response.ok||!safeUrl(response.url))throw Error("Missing chapter");
    return new DOMParser().parseFromString(await response.text(),"text/html");
  }).catch(error=>{books.delete(url.pathname);throw error;});
  if(books.size>=5)books.delete(books.keys().next().value);
  books.set(url.pathname,pending);return pending;
}
const tagLink=key=>new URL(base+"tag/"+key+"/",location.origin).href;
const isTag=k=>/^G[A-Z0-9]{3}$/.test(k);
const absoluteLink=(node)=>new URL(node.getAttribute("href"),location.href).href;
function tagProofs(node){
  const proofs=[];
  // Preparatory paragraphs and even another numbered example can intervene.
  for(let n=node?.nextElementSibling;node?.dataset.tag&&n;n=n.nextElementSibling){
    if(n.matches("details.b-proof")&&n.dataset.owner===node.dataset.tag)proofs.push(n);
  }
  return proofs;
}
function fragment(...nodes){
  const box=document.createElement("div");
  for(const n of nodes)if(n)box.append(n.cloneNode(true));
  return box;
}
function tex(node){
  if(node.nodeType===Node.TEXT_NODE)return node.nodeValue;
  if(node.nodeType!==Node.ELEMENT_NODE)return "";
  if(node.matches("template,.b-outline,.b-vocab,.b-loc,.b-companion,.b-anchor,.b-zoom,.b-hint-link,.b-notes a[aria-label],script,button,svg,.b-disk-fallback"))return "";
  if(node.matches("math")){
    const eq=one("annotation",node)?.textContent?.trim()||plain(node);
    if(!eq)return "";
    return node.getAttribute("display")==="block"||node.closest(".formula")?"\n$$\n"+eq+"\n$$\n":"$"+eq+"$";
  }
  if(node.matches("figure.geo"))return "\n〔交互图〕"+(node.dataset.caption||"")+"\n";
  if(node.matches(".a-disks")){
    const angle=one("[data-angle]",node),radius=one("[data-radius]",node);
    const polar=angle?.disabled?"":"arg t = "+angle?.getAttribute("aria-valuetext")+"，";
    const abs=radius?.getAttribute("aria-valuetext")||"";
    const draw=one("[data-flip][aria-pressed=true]",node)?"已翻转 t 盘":"未翻转 t 盘";
    const face=one("[data-reverse][aria-pressed=true]",node)?"背面":"正面";
    return "\n〔交互图〕"+polar+abs+"，"+draw+"，"+face+"\n"+plain(one(".a-equator",node))+"\n"+plain(one("[data-disk-caption]",node))+"\n";
  }
  if(node.matches("figure.b-flow"))return "\n〔"+node.getAttribute("aria-label")+"〕\n"+node.dataset.tex+"\n";
  if(node.matches("figure.b-art")){
    const a=one(".b-zoom",node),cap=one("figcaption",node),live=one(".a-disks",node);
    return "\n"+(cap?tex(cap):"")+(live?tex(live):"")+(node.dataset.tex?"\n"+node.dataset.tex:"")+
      (a?"\n"+(one("img",a).alt||"原图")+" "+absoluteLink(a):"")+"\n";
  }
  if(node.matches(".b-edge"))return " "+node.lastElementChild.textContent+"（"+tex(node.firstElementChild)+"）";
  if(node.matches(".b-foot"))return "[注 "+plain(node)+"]";
  const s=Array.from(node.childNodes,tex).join("");
  if(node.matches(".b-number"))return " "+s;
  if(node.matches(".b-section-no"))return s+" ";
  if(node.matches("summary"))return "\n"+s+"\n";
  if(node.matches("li")){
    const n=Array.from(node.parentElement.children).indexOf(node)+1;
    return "\n"+(node.parentElement.matches("ol")?n+". ":"- ")+s.trim()+"\n";
  }
  if(node.matches("td,th"))return s+" | ";
  if(node.matches("tr,figcaption,br"))return s+"\n";
  if(node.matches("p,h1,h2,h3,h4,h5,section,article,figure,aside,details,header,div,ol,ul"))return "\n"+s.trim()+"\n";
  return s;
}
function bodyText(node){
  return tex(node).replace(/[ \t]+\n/g,"\n").replace(/\n{3,}/g,"\n\n").trim();
}
function selection(){
  const sel=getSelection();
  if(!sel.rangeCount||sel.isCollapsed||!page.contains(sel.anchorNode)||!page.contains(sel.focusNode))return;
  const r=sel.getRangeAt(0).cloneRange();
  const math=n=>(n.nodeType===1?n:n.parentElement)?.closest("math");
  const first=math(r.startContainer),last=math(r.endContainer);
  if(first)r.setStartBefore(first);
  if(last)r.setEndAfter(last);
  const nearest=(r.startContainer.nodeType===1?r.startContainer:r.startContainer.parentElement).closest("[data-owner],[data-tag],[id^=p-]");
  return {section:nearest,part:fragment(r.cloneContents())};
}
// Produce a single coherent reading. Hidden graph labels, other versions,
// collapsed answers, the navigation and the same formula twice do not belong
// in a pasted proof. The manuscript view is always available as a separate scope.
function copyText(nodes,edition="visible"){
  const c=fragment(...nodes);
  c.dataset.edition=edition;
  for(const x of all("template,.b-vocab,.b-loc,.a-switch,.b-companion,.b-zoom:not(.b-art .b-zoom)",c))x.remove();
  for(const proof of all(".b-interactive",c)){
    const mode=edition==="source"?"original":proof.dataset.view;
    const variants=one(":scope>[data-variants]",proof),source=one(":scope>.b-argument",proof);
    if(!variants||!source)continue;
    if(mode==="original"){
      variants.remove();source.hidden=false;
      if(edition==="source")for(const x of all(":scope>.b-illustration",proof))x.remove();
    }else{
      source.remove();
      if(mode==="graph"){
        const diagram=one("[data-graph]",variants),list=el("ol","");
        for(const button of all("[data-node]",diagram)){
          const item=el("li","");
          for(const child of Array.from(button.childNodes)){
            if(item.hasChildNodes()&&child.nodeType===1)item.append("　");
            item.append(child);
          }
          if(button.getAttribute("aria-pressed")==="true")item.prepend("〔当前节点〕");
          const i=list.children.length;
          if(button.dataset.from)item.append("（由 "+button.dataset.from.replaceAll(" ","、")+" 得到）");
          else if(i>=2&&button.matches(".a-result,.a-goal"))item.append("（由 "+(i-1)+"、"+i+" 得到）");
          list.append(item);
        }
        diagram.replaceWith(list);
      }
    }
    const head=one(":scope>summary",proof);
    if(head&&mode!=="original")head.textContent+=" · "+(mode==="graph"?"有向图":"简洁版");
  }
  for(const x of all(".b-supplement",c)){
    if(edition==="source")x.remove();
    else for(const y of all("details:not([open]),nav",x))y.remove();
  }
  if(edition==="source")for(const dial of all(".a-disks",c)){
    const fallback=one(".b-disk-fallback",dial.parentElement);
    if(fallback)fallback.hidden=false;
    dial.remove();
  }
  for(const x of all("[hidden],.a-actions,.wk-gloss-link",c))x.remove();
  return c;
}
function ownedContent(item){
  if(!item?.dataset.tag)return item?[item]:[];
  const key=item.dataset.tag;
  const last=all('details[data-owner="'+key+'"]',page).filter(e=>e.parentNode===item.parentNode).at(-1);
  if(!last)return [item];
  const out=[item];
  for(let n=item.nextElementSibling;n;n=n.nextElementSibling){
    out.push(n);if(n===last)return out;
  }
  return [item];
}
function packet(content,start){
  const owner=start?.closest("[data-owner],[data-tag]");
  const anchor=target(owner?.dataset.owner)||owner;
  const key=anchor?.dataset.tag||page.dataset.single;
  const text=bodyText(content);
  const url=new URL(page.dataset.single&&one(".b-context")?one(".b-context").href:location.href);
  // A pasted link must recreate the chosen material, even if another
  // proof, route or experiment had previously changed the address bar.
  const experiment=one("#experiment[open]",content);
  const source=content.dataset.edition==="source";
  if(source)url.search="";
  else{
    const address=new URLSearchParams(location.search);
    if(!experiment)address.delete("test");
    if(!one(".a-disks",content))for(const x of ["lat","theta","hemi","flip"])address.delete(x);
    const view=content.dataset.proof;
    if(view){
      if(content.dataset.mode==="original"){
        address.delete("view");
        if(view===key)address.delete("proof");else address.set("proof",view);
      }else{
        address.set("proof",view);address.set("view",content.dataset.mode);
      }
      if(content.dataset.node)address.set("node",content.dataset.node);else address.delete("node");
    }
    const current=address.get("proof")?.split("-")[0];
    if(current!==key||(!one(".b-interactive",content)&&!one("[data-step]",content))){
      for(const x of ["proof","view","node"])address.delete(x);
    }
    if(!one("[data-geometry]",content))address.delete("diagram");
    for(const x of ["route","stop","via"])address.delete(x);
    url.search=address.toString();
  }
  if(experiment){
    const scene=one("[data-scene]:not([hidden])",experiment)?.dataset.scene;
    if(scene)url.searchParams.set("test",scene);
  }
  const ownerId=url.searchParams.get("proof");
  const part=ownerId&&inText("[data-variants]").find(p=>p.dataset.variants===ownerId);
  url.hash=experiment?"experiment":(part&&ownerId!==key?part.parentElement.id:start?.id||key||page.dataset.entry||"");
  const lines=["# 刘欧《几何生象》 · "+root.dataset.title+" · "+page.dataset.name];
  if(isTag(key))lines.push("Tag "+key+"  "+tagLink(key));
  lines.push("原文  "+url.href);
  if(anchor?.dataset.paper)
    lines.push("原书第 "+anchor.dataset.folio+" 页  "+new URL(root.dataset.pdf.split("#")[0]+"#page="+anchor.dataset.paper,location.origin).href);
  lines.push("",text);
  const refs=new Map(),notes=new Map();
  for(const a of all("a[data-ref],a.b-ref,a.b-hint-link,a[data-jump]",content)){
    const key=a.dataset.ref||a.dataset.jump;
    if(key?.startsWith("note-")){
      if(!one("#"+key,content)&&target(key))notes.set(key,"[注 "+plain(a)+"] "+bodyText(target(key)).replace(/^[\d]+[.]\s*/,""));
      continue;
    }
    const href=absoluteLink(a);
    refs.set(href,"- "+(a.dataset.jump?a.getAttribute("aria-label"):plain(a))+(isTag(key)?" (Tag "+key+") ":" ")+href);
  }
  if(notes.size)lines.push("","## 注释",...notes.values());
  if(refs.size)lines.push("","## 文中引用",...refs.values());
  return lines.join("\n");
}
let lastProof=null;
function readingProof(){
  const line=landmark();
  let current=null;
  // In a nested argument the innermost open proof owns its own controls.
  for(const proof of inText("details.b-proof[open]")){
    const box=proof.getBoundingClientRect();
    if(box.height&&box.top<=line&&line<=box.bottom)current=proof;
  }
  if(lastProof?.open){
    const panel=one(":scope>[data-variants]",lastProof);
    const visible=one("[data-node][aria-pressed=true]",panel)||one(":scope>.a-switch",lastProof);
    const r=visible?.getBoundingClientRect();
    if(r?.height&&r.bottom>one(".b-top").offsetHeight&&r.top<innerHeight&&
       (!current||current.contains(lastProof)||visible.hasAttribute("data-node")))return lastProof;
  }
  return current;
}
function copyForAgent(){
  const agent=one(".b-agent"),open=one("[data-agent]");
  const scopes=one("[data-scopes]",agent),area=one("textarea",agent);
  const status=one("[role=status]",agent),copy=one("[data-write]",agent);
  let chosen,requested;
  open.addEventListener("pointerdown",()=>{chosen=selection();});
  for(const b of inText("button[data-copy]"))b.addEventListener("click",()=>{
    const owner=b.closest("[data-extra],[data-owner]");
    requested=owner&&target(owner.dataset.extra||owner.dataset.owner);
    open.click();
  });
  open.addEventListener("click",()=>{
    scopes.replaceChildren();
    const selected=chosen||selection();chosen=undefined;
    const focus=readingProof();
    const item=requested||linkedParagraph()||target(focus?.dataset.owner)||(page.dataset.single?target(page.dataset.single):readingPlace());
    requested=undefined;
    const contents=ownedContent(item);
    const proofs=contents.filter(x=>x.matches(".b-proof")&&x.dataset.owner===item?.dataset.tag);
    const id=new URL(location.href).searchParams.get("proof");
    const proof=proofs.includes(focus)?focus:
      proofs.find(x=>one(":scope>[data-variants]",x)?.dataset.variants===id)||proofs[0];
    const statement=proof&&item.matches("header")?contents.slice(0,contents.indexOf(proofs[0])):[item];
    const panel=proof&&one(":scope>[data-variants]",proof);
    const chosenNode=panel&&one("[data-graph]:not([hidden]) [data-node][aria-pressed=true]",panel);
    const withView=parts=>{
      const copy=copyText(parts);
      if(panel){
        copy.dataset.proof=panel.dataset.variants;
        copy.dataset.mode=proof.dataset.view;
        if(chosenNode)copy.dataset.node=all("[data-node]",panel).indexOf(chosenNode)+1;
      }
      return copy;
    };
    const extra=item?.dataset.tag?one('[data-extra="'+item.dataset.tag+'"]',page):null;
    const choose=(label,content,start)=>{
      const button=el("button",label);
      button.type="button";
      button.onclick=()=>{
        for(const b of all("button",scopes))b.setAttribute("aria-pressed",String(b===button));
        const text=packet(content(),start);
        area.value=text;area.scrollTop=0;
        one("[data-meta]",agent).textContent=page.dataset.name+" · "+text.length.toLocaleString("zh")+" 字符 · LaTeX";
        status.textContent="";
      };
      scopes.append(button);
    };
    if(selected)choose("选中文字",()=>selected.part,selected.section);
    if(proof||item?.classList.contains("b-statement")||item?.matches("figure,[data-tag]:not(header)")){
      if(extra&&one("#experiment[open]",extra))choose("易碎证明",()=>copyText([item,proof,extra]),item);
      if(one(".a-disks",item)){
        choose("交互图与坐标",()=>copyText([item]),item);
        choose("原书插图",()=>copyText([item],"source"),item);
      }else choose(proof?"陈述与证明":"当前条目",()=>withView(extra&&!proof?[item,extra]:contents),item);
      if(proof){
        if(proofs.length>1)choose("当前证明",()=>withView([item,proof]),item);
        choose("只复制陈述",()=>copyText(statement),item);
        if(panel){
          choose("原书证明",()=>copyText(contents,"source"),item);
          if(chosenNode){
            const crumb=el("p","〔当前节点〕");
            crumb.append(...chosenNode.cloneNode(true).childNodes);
            const step=one('[data-step="'+chosenNode.dataset.node+'"]',panel);
            choose("当前节点",()=>withView([...statement,crumb,step]),item);
          }
          const active=proof.dataset.view==="brief"?one("[data-step].a-active:not([hidden])",panel):null;
          if(active&&active.getBoundingClientRect().height)choose("当前步骤",()=>withView([...statement,active]),item);
        }
      }
    }else if(item?.matches("p,details")){
      const paragraph=item.matches("p");
      choose(paragraph?"当前段落":"当前证明",()=>copyText(paragraph?paragraphParts(item):[item]),item);
    }
    if(!page.dataset.single||!scopes.children.length||item?.matches("header"))
      choose(page.dataset.single?"整条":"本页原书全文",()=>copyText([page],"source"),page.dataset.single?item:null);
    scopes.firstElementChild.click();agent.showModal();agent.scrollTop=0;
  });
  copy.onclick=async()=>{
    try{await navigator.clipboard.writeText(area.value);status.textContent="已复制";}catch{
      area.focus();area.select();status.textContent="已选中全文，请手动复制";
    }
  };
}


// Read the same numbered text seen in the book. Render a local clone without
// duplicate fragment IDs, and retain the paragraph where it was applied.
function referencePreview(){
  const dialog=one(".b-preview"),slot=one(".b-preview-body",dialog);
  const follow=one("[data-original]",dialog),permanent=one("[data-permanent]",dialog);
  let serial=0;
  const reset=()=>{
    serial++;slot.replaceChildren();dialog.scrollTop=0;
  };
  dialog.addEventListener("close",reset);
  function excerpt(node,url,select){
    const block=node.cloneNode(true);
    for(const part of [block,...all("[id]",block)])part.removeAttribute("id");
    for(const ui of all(".b-companion,.b-loc,.a-proof,.a-switch,button,.a-disks",block))ui.remove();
    for(const orig of all(".b-argument",block))orig.hidden=false;block.classList.remove("b-interactive");
    for(const fallback of all(".b-disk-fallback",block))fallback.hidden=false;
    for(const a of all("a",block)){
      if(a.dataset.ref&&a.dataset.ref===select){
        const m=el("mark","");m.append(...a.childNodes);a.replaceWith(m);continue;
      }
      if(a.getAttribute("href")?.startsWith("#"))a.href=new URL(a.getAttribute("href"),url).href;
      if(a.matches("[aria-label=回正文]"))a.remove();
    }
    if(block.matches("li")){
      const p=el("p","");p.append(...block.childNodes);return p;
    }
    return block;
  }
  root.addEventListener("click",async e=>{
    const a=e.target.closest("a[data-ref],a[data-use]");
    if(!a||!isPlainClick(e)||!dialog.showModal)return;
    const url=safeUrl(a.href);
    if(!url?.hash)return;
    e.preventDefault();
    const ref=a.dataset.ref,linked=isTag(ref);
    const citation=a.classList.contains("b-cite");
    const source=ref&&a.closest("p,li");
    const title=linked?"此处引用的"+plain(a):citation?"参考文献":ref?"注释":"用在 "+plain(a);
    // The manuscript and concise view use the very same lemma here.
    // Reuse an explanation only for a unique application in this proof.
    const proofSource=a.closest(".b-argument")?.parentElement;
    const choices=linked&&proofSource?all('[data-step] a[data-reference][data-ref="'+ref+'"]',proofSource):[];
    const use=a.dataset.reference||(choices.length===1?choices[0].dataset.reference:null);
    const applied=use&&one('template[data-applied="'+CSS.escape(use)+'"]',proofSource||page);
    const here=applied?applied.content.cloneNode(true):source?excerpt(source,new URL(location.href),ref):null;
    reset();
    const request=serial;
    one("[data-preview-title]",dialog).textContent=title;
    follow.href=url.href;follow.textContent=citation?"查看文献表 →":"在书中读 →";
    permanent.hidden=!linked;
    if(linked){permanent.href=tagLink(ref);permanent.textContent="独立条目 · "+ref;}
    slot.textContent="正在读入原文…";
    if(!dialog.open)dialog.showModal();
    try{
      const doc=await getChapter(url);
      if(serial!==request)return;
      const node=doc.getElementById(url.hash.slice(1));
      if(!node)throw Error("Missing reference");
      slot.replaceChildren(excerpt(node,url,ref?null:page.dataset.single));
      if(node.matches("header")){
        let next=node.nextElementSibling;
        if(next?.matches(".b-companion"))next=next.nextElementSibling;
        if(next?.matches("p,section,.formula"))slot.append(excerpt(next,url));
      }
      if(here&&linked){
        slot.append(el("h4","此处的用法","b-current-use"),here);
      }
      const proofs=tagProofs(node);
      for(const proof of proofs){
        const details=excerpt(proof,url);details.open=false;
        const label=proofs.length>1?plain(one("summary",proof)):"所引结果的证明";
        one("summary",details).textContent="展开"+label;
        details.addEventListener("toggle",()=>one("summary",details).textContent=(details.open?"收起":"展开")+label);
        slot.append(details);
      }
      dialog.scrollTop=0;
    }catch{
      if(serial===request)slot.textContent="未能载入这一段，可以直接打开原文。";
    }
  });
  follow.addEventListener("click",e=>{if(isPlainClick(e))dialog.close();});
  slot.addEventListener("click",e=>{
    const link=e.target.closest("a:not([data-ref],.b-zoom)");
    if(link&&isPlainClick(e))dialog.close();
  });
}


// A proof owns its own view and selection. Several proofs can be open in the
// same chapter without a switch or graph changing its neighbours.
function inlineProofs(){
  // Paint every tap immediately. Coalesce history writes during rapid traversal
  // and leave a later navigation or citation alone.
  let lastWrite=-Infinity, timer;
  function publishView(url){
    clearTimeout(timer);
    const at=location.href;
    const commit=()=>{
      if(location.href!==at||at===url.href)return;
      history.replaceState(history.state,"",url);
      lastWrite=performance.now();
    };
    const delay=140-(performance.now()-lastWrite);
    if(delay>0)timer=setTimeout(commit,delay);else commit();
  }
  for(const panel of inText("[data-variants]")){
    const host=panel.closest(".b-proof"),tag=panel.dataset.variants;
    const original=one(":scope>.b-argument",host);
    one("button[data-mode=source]",panel)?.remove();
    const switches=all("button[data-mode]",panel);
    const illustration=one('[data-v=intuition]:has(>figure.geo)',panel);
    if(illustration){
      illustration.removeAttribute("data-v");illustration.classList.add("b-illustration");
      illustration.prepend(el("div","交互演示","b-demo-title"));
      original.after(illustration);
    }
    const chapters=all("[data-step]",panel),nodes=all("[data-node]",panel);
    const graph=one(".a-map",panel),body=one(".a-reading",panel);
    const sticky=one(".a-switch",panel);
    const active=params.has("proof")?params.get("proof")===tag:location.hash==="#"+tag||page.dataset.single===tag;
    const address=target(location.hash.slice(1));
    let mode="original",chosen=null;
    const toggle=()=>{
      panel.dataset.view=mode;
      host.dataset.view=mode;
      for(const b of switches)b.setAttribute("aria-pressed",String(b.dataset.mode===mode));
      graph.hidden=mode!=="graph";
      original.hidden=mode!=="original";
      if(illustration)illustration.hidden=mode!=="original";
      body.hidden=mode==="original";
      for(const n of nodes)n.setAttribute("aria-pressed",String(n===chosen));
      one("[data-graph-hint]",graph).hidden=!!chosen;
      one("[data-collapse-step]",graph).hidden=!chosen;
      for(const step of chapters)step.hidden=mode==="graph"&&chosen?.dataset.node!==step.dataset.step;
    };
    const remember=()=>{
      const url=new URL(location.href);
      url.searchParams.set("proof",tag);
      if(mode==="original")url.searchParams.delete("view");else url.searchParams.set("view",mode);
      if(chosen&&mode==="graph")url.searchParams.set("node",nodes.indexOf(chosen)+1);else url.searchParams.delete("node");
      url.searchParams.delete("diagram");url.hash=tag===host.dataset.owner?tag:host.id;
      lastProof=host;
      publishView(url);
    };
    host.insertBefore(sticky,panel);
    // Some proofs have a descriptive title. Give it a line of its own
    // whenever the title and the three measured controls cannot share one.
    const heading=one(":scope>summary",host),options=one(".a-options",sticky);
    host.classList.toggle("b-titled",plain(heading).length>4);
    const fitHeading=()=>{
      if(!host.open||!host.clientWidth)return;
      host.classList.toggle("b-stacked",heading.offsetWidth+options.offsetWidth+32>host.clientWidth);
    };
    let headingFrame;
    const fit=new ResizeObserver(()=>{
      if(!headingFrame)headingFrame=requestAnimationFrame(()=>{headingFrame=null;fitHeading();});
    });
    for(const element of [heading,options,host])fit.observe(element);
    fitHeading();
    host.addEventListener("click",e=>{
      const b=e.target.closest("button");if(!b||b.closest(".b-proof")!==host)return;
      const d=b.dataset;
      if(d.mode){
        if(mode===d.mode)return;
        const picked=mode==="graph"?chapters[Number(chosen?.dataset.node)]:nearest(chapters,landmark());
        const pinned=sticky.getBoundingClientRect().top<=one(".b-top").getBoundingClientRect().bottom+6;
        mode=d.mode;chosen=null;toggle();remember();
        if(pinned){
          const next=(mode==="graph"?graph:mode==="original"?original:picked||body);
          scrollBy({top:next.getBoundingClientRect().top-one(".b-top").offsetHeight-sticky.offsetHeight-18,behavior:"instant"});
        }
      }else if(d.node!=null||d.collapseStep!=null){
        const last=chosen;chosen=d.node!=null&&last!==b?b:null;toggle();remember();
        if(chosen){
          const y=chapters[+d.node]?.getBoundingClientRect().top;
          if(y>innerHeight-105)scrollBy({top:y-innerHeight+145,behavior:"instant"});
        }else last?.focus({preventScroll:true});
      }
    });
    const reveal=()=>{
      const anchor=target(location.hash.slice(1));
      if(!anchor||!host.contains(anchor))return;
      if(original.contains(anchor)||illustration?.contains(anchor))mode="original";
      if(body.contains(anchor)&&switches.some(b=>b.dataset.mode==="brief"))mode="brief";
      toggle();
      if(anchor.id.startsWith("p-")||anchor.id.endsWith("-use"))
        anchor.scrollIntoView({block:"start",behavior:"instant"});
    };
    if(active&&switches.some(b=>b.dataset.mode===params.get("view")))mode=params.get("view");
    if(active&&mode==="graph")chosen=nodes[Number(params.get("node"))-1]||null;
    if(address&&body.contains(address)&&switches.some(b=>b.dataset.mode==="brief"))mode="brief";
    if(address&&(original.contains(address)||illustration?.contains(address)))mode="original";
    toggle();panel.hidden=false;host.classList.add("b-interactive");
    if(active&&mode!=="original")lastProof=host;
    addEventListener("hashchange",reveal);
    // The visible side bar follows the actual paragraph or construction.
    let frame;
    const mark=()=>{
      if(frame)return;
      frame=requestAnimationFrame(()=>{
        frame=null;
        if(body.hidden||!host.open||mode==="graph")return;
        const active=nearest(chapters,landmark());
        for(const row of chapters)row.classList.toggle("a-active",row===active);
      });
    };
    addEventListener("scroll",mark,{passive:true});new ResizeObserver(mark).observe(body);mark();
  }
  const lab=one("#experiment",page);
  if(lab){
    const set=value=>{
      const scene=["ok","point","cover"].includes(value)?value:"ok";
      for(const b of all("[data-case]",lab))b.setAttribute("aria-pressed",String(b.dataset.case===scene));
      for(const block of all("[data-scene]",lab))block.hidden=block.dataset.scene!==scene;
    };
    const record=()=>{
      const url=new URL(location.href);
      if(lab.open)url.searchParams.set("test",one("[data-case][aria-pressed=true]",lab).dataset.case);
      else url.searchParams.delete("test");
      url.hash=lab.open?"experiment":"G7QF";history.replaceState(history.state,"",url);
    };
    set(params.get("test"));if(params.has("test"))lab.open=true;
    lab.addEventListener("click",e=>{const b=e.target.closest("[data-case]");if(b){set(b.dataset.case);record();}});
    lab.addEventListener("toggle",record);
    for(const a of all('a[href="#experiment"]',page))a.addEventListener("click",e=>{
      if(!isPlainClick(e))return;
      e.preventDefault();lab.open=true;lab.scrollIntoView({block:"start",behavior:"instant"});
    });
  }
  const grades=one(".a-grades",page);
  if(grades){
    const g=mountGrades(page,(zh,en)=>zh);g.read(params);
    grades.addEventListener("a-state",()=>{
      const url=new URL(location.href);url.searchParams.delete("degree");g.write(url);
      url.hash="G9RK";history.replaceState(history.state,"",url);
    });
  }
  if(one("figure[data-geometry]",page)){
    const geometry=mountGeometry(page,(zh,en)=>zh);
    const active=geometry.read(params,page);
    page.addEventListener("geo-state",e=>{
      const widget=e.target.closest("[data-owner],[data-extra]");
      if(!widget)return;
      const url=new URL(location.href);geometry.write(url,widget);
      const id=widget.dataset.owner||widget.dataset.extra;
      if(widget.dataset.owner){url.searchParams.set("proof",id);url.searchParams.delete("view");}
      url.hash=id;history.replaceState(history.state,"",url);
    });
    if(active)document.fonts.ready.then(()=>active.scrollIntoView({block:"center",behavior:"instant"}));
  }
}

if(page){
  initDialogs();paths();glossary();wheels();inlineProofs();
  readerPosition();citation();copyForAgent();referencePreview();
}else resumeLink();
handleLocation();
addEventListener("hashchange",handleLocation);
// Reading fonts, measured equations and diagrams can move a paragraph after
// the browser's first fragment jump. Let the reader's first action win.
if((location.hash||params.has("view"))&&performance.getEntriesByType("navigation")[0]?.type!=="back_forward"){
  const at=location.href,abort=new AbortController();
  for(const name of ["wheel","touchstart","pointerdown","keydown","pagehide"]){
    addEventListener(name,()=>abort.abort(),{passive:true,signal:abort.signal});
  }
  document.fonts.ready.then(()=>requestAnimationFrame(()=>requestAnimationFrame(()=>{
    if(!abort.signal.aborted&&location.href===at)handleLocation();
    abort.abort();
  })));
}
