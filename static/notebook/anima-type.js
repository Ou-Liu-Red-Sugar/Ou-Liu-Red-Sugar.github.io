/* Page typography is shared by both books and the dictionary. Keep measurements
   out of the animation loop and allow a long formula its own horizontal scroll. */
const menu=document.querySelector(".type-picker");
if(menu){
  const trigger=menu.querySelector("button"),panel=menu.querySelector("#anima-type");
  const options=[...panel.querySelectorAll("button")];
  const key=document.documentElement.lang.startsWith("zh")?"anima.face":"anima.en.face";
  // The reader has its own sticky toolbar. Keep the picker within reach
  // without pinning the site-wide masthead over the text.
  document.querySelector(".a-top .a-lang")?.before(menu);
  const update=()=>{
    const value=document.documentElement.dataset.face||"auto";
    for(const btn of options)btn.setAttribute("aria-pressed",String(btn.dataset.font===value));
  };
  function show(on){
    panel.hidden=!on;
    trigger.setAttribute("aria-expanded",String(on));
  }
  menu.hidden=false;
  update();
  trigger.addEventListener("click",()=>show(panel.hidden));
  for(const btn of options)btn.addEventListener("click",()=>{
    const id=btn.dataset.font;
    if(id==="auto")delete document.documentElement.dataset.face;
    else document.documentElement.dataset.face=id;
    try{localStorage.setItem(key,id);}catch{}
    update();
    trigger.focus({preventScroll:true});
    show(false);
  });
  menu.addEventListener("keydown",e=>{
    if(e.key==="Escape"&&!panel.hidden){
      e.stopPropagation();
      trigger.focus();
      show(false);
    }
  });
  document.addEventListener("pointerdown",e=>{if(!menu.contains(e.target))show(false);});
  menu.addEventListener("focusout",e=>{if(e.relatedTarget&&!menu.contains(e.relatedTarget))show(false)});
  window.addEventListener("storage",e=>{
    if(e.key!==key)return;
    if(options.some(o=>o.dataset.font===e.newValue&&e.newValue!=="auto"))document.documentElement.dataset.face=e.newValue;
    else delete document.documentElement.dataset.face;
    update();
  });
}

const running=new Set();
let handle;
function resize(){
  handle=null;
  const decisions=[];
  for(const box of running){
    if(!box.isConnected||!box.clientWidth)continue;
    if(box.classList.contains("formula")){
      decisions.push([box,box.scrollWidth>box.clientWidth+1]);
      continue;
    }
    for(const m of box.querySelectorAll('math:not([display=block])')){
      if(m.closest("figure,svg"))continue;
      const el=m.closest(".m-atom,.a-atom,.line-math")||m;
      const width=m.getBoundingClientRect().width+Math.max(3,el===m?0:(el.textContent.at(-1)?.match(/[，。？、！；：]/)?19:6));
      decisions.push([el,width>box.clientWidth-.5]);
    }
  }
  for(let [el,wide] of decisions){
    if(wide&&el.localName==="math"){
      const outer=document.createElement("span");
      outer.className="line-math";
      el.replaceWith(outer);
      outer.append(el);
      el=outer;
    }
    el.classList.toggle("w-wide",wide);
    if(wide){
      el.tabIndex=0;
      if(!el.hasAttribute("role")){
        el.setAttribute("role","group");
        el.dataset.scrollGroup="";
      }
      el.setAttribute("aria-label",document.documentElement.lang.startsWith("zh")?"长公式，可左右滚动":"Scrollable formula");
    } else {
      if(el.hasAttribute("data-scroll-group")){
        el.removeAttribute("role");
        delete el.dataset.scrollGroup;
      }
      el.removeAttribute("tabindex");el.removeAttribute("aria-label");
    }
  }
}
function schedule(){if(!handle)handle=requestAnimationFrame(resize);}
const ro=new ResizeObserver(schedule);
function watch(scope){
  for(const box of scope.querySelectorAll("p,li,summary,.formula")){
    if(box.closest("figure,svg")||running.has(box)||!box.querySelector("math"))continue;
    running.add(box);
    ro.observe(box);
  }
}
watch(document.querySelector(".anima,.m-library,.math-series")||document);
const reference=document.getElementById("reference-panel");
if(reference){
  new MutationObserver(()=>{
    for(const box of running)if(!box.isConnected){ro.unobserve(box);running.delete(box);}
    watch(reference);
  }).observe(reference,{childList:true,subtree:true});
}
document.fonts.ready.then(schedule);
document.fonts.addEventListener("loadingdone",schedule);
