import { motionIcon } from "./math-motion.js";
import { svgMath, watchFigures } from "./math-labels.js";
// Each HTML radio group remains usable without JS. These guides trace the
// actual arrows in the figure's own SVG coordinates; no raster interpolation.
const zh = document.body.dataset.lang === "zh";
const language = (cn,en) => zh ? cn : en;
const reduced = matchMedia("(prefers-reduced-motion: reduce)");
const mint="var(--fig-mint)", blue="var(--fig-blue)", gold="var(--fig-gold)";
const delay=4100;
function node(parent,tag,attributes) {
  const el=document.createElementNS("http://www.w3.org/2000/svg",tag);
  for(const [k,v] of Object.entries(attributes)) el.setAttribute(k,v);
  parent.append(el);
  return el;
}

// Draw only in the overlay. The authored arrows remain legible throughout
// the transition and on printouts, including when animation is disabled.
function guide(layer) {
  const jobs=[];
  function during(start,end,render){
    jobs.push(t=>{
      const u=Math.max(0,Math.min(1,(t-start)/(end-start)));
      render(u,Math.min(1,9*u,9*(1-u)));
    });
  }
  function line(d,colour=mint,start=0,end=1){
    const path=node(layer,"path",{d,fill:"none",stroke:colour,"stroke-width":3.4,"stroke-linecap":"round"});
    const len=path.getTotalLength();
    path.setAttribute("stroke-dasharray",len+" "+len);
    const tip=node(layer,"circle",{r:3.3,fill:colour,stroke:"var(--paper)","stroke-width":.85,class:"mn-tip"});
    during(start,end,(u,opacity)=>{
      const p=path.getPointAtLength(u*len);
      path.setAttribute("stroke-dashoffset",len*(1-u));
      path.setAttribute("opacity",opacity*.64);
      tip.setAttribute("opacity",opacity);
      tip.setAttribute("cx",p.x);
      tip.setAttribute("cy",p.y);
    });
  }
  function ring(x,y,colour=mint,start=0,end=1,radius=11){
    const dot=node(layer,"circle",{cx:x,cy:y,stroke:colour,"stroke-width":2,fill:"none"});
    during(start,end,(u,opacity)=>{
      dot.setAttribute("r",radius*(.72+.53*u));
      dot.setAttribute("opacity",opacity*(1-.6*u));
    });
  }
  return {line,ring,update:t=>jobs.forEach(draw=>draw(t))};
}

const examples = {
  "sct-eg"({line,ring},i) {
    if(i===0) {
      line("M185 56V122",mint,0,.4);
      line("M199 132C268 86 268 181 199 142",gold,.31,.86);
      ring(185,41,gold,.52,1);
    } else if (i===1) {
      line("M132 41H238",mint,.05,.9);
      line("M199 132C268 86 268 181 199 142",blue,.05,.9);
      ring(253,41,mint,.69,1);
    } else {
      ring(117,41,mint,.05,.81,15);
      ring(253,41,blue,.2,.98,15);
    }
  },
};

function powers(fig,choose){
  const groups=[...fig.querySelectorAll(".eqn-range")];
  for(const group of groups){
    const n=Number(group.dataset.n);
    const columns=[...group.querySelectorAll(".eqn-col")].slice(1);
    const count=document.createElement("div");
    count.className="mn-overlap";
    count.textContent=language("公共幂 "+Math.max(n+1,0)+" 项   ·   遗漏 "+Math.max(-n-1,0)+" 项",
      "Shared powers "+Math.max(n+1,0)+"   ·   Missing powers "+Math.max(-n-1,0));
    group.querySelector(".eqn-grid").after(count);
    columns.forEach((col,j)=>{
      if(j===0||j===6)return;
      col.classList.add("mn-exponent");
      col.title=language("令 n = ","Set n = ")+(j-3);
      col.addEventListener("click",()=>choose(j-1));
    });
  }
  return i=>{
    if(reduced.matches)return;
    const cols=[...groups[i].querySelectorAll(".eqn-col")].slice(1);
    for(const [j,col] of cols.entries()){
      const cell=col.lastElementChild;
      if(!cell.classList.contains("eqn-mark"))continue;
      cell.animate([{opacity:.05, transform:"translateX(9px)"},{opacity:1,transform:"translateX(0)"}],
        {duration:310, delay:(i+1-j)*80, fill:"backwards", easing:"ease-out"});
    }
  };
}

function targets(svg,key,choose,current,labels){
  function tap(index,d,tip){
    const shape=node(svg,"path",{d,class:"mn-tap","aria-hidden":true});
    node(shape,"title",{}).textContent=tip || labels[index];
    shape.addEventListener("click",()=>choose(typeof index==="function"?index():index));
  }
  if(key==="sct-eg"){
    tap(1,"M194 100H268V171H194Z");
    tap(2,"M88 6H280V74H88Z");

  }
}

function mount(fig,key){
  const controls=fig.querySelector('[role="radiogroup"]');
  const radios=[...controls.querySelectorAll('input[type="radio"]')];
  const labels=radios.map(input=>(input.parentElement.querySelector("mjx-container")?.getAttribute("aria-label") || input.parentElement.textContent.trim()).replace(/\\[()]/g,"").replaceAll("\\sigma","σ").replaceAll("\\ast","∗"));
  const current=()=>radios.findIndex(input=>input.checked);
  const svg=fig.querySelector("svg.sct-frame");
  const layer=svg && node(svg,"g",{class:"mn-route","aria-hidden":true});
  const play=document.createElement("button");
  play.type="button";
  play.className="mn-show";
  motionIcon(play);
  play.append(document.createElement("span"));
  controls.after(play);
  // Keep the button outside the radio group for assistive technology.
  const bar=document.createElement("div");
  bar.className="mn-playbar";
  controls.before(bar);
  bar.append(controls,play);
  let seen=false, active=false, frame=0, timer=0;
  function stop(){
    active=false;
    clearTimeout(timer);
    cancelAnimationFrame(frame);
    layer?.replaceChildren();
    play.setAttribute("aria-pressed","false");
    play.querySelector("span").textContent=language("演示","Play");
    play.setAttribute("aria-label",language("逐步演示","Play all steps"));
  }
  function show(i,manual=false) {
    cancelAnimationFrame(frame);
    layer?.replaceChildren();
    update?.(i);
    if(svg)svgMath(fig);
    if(!svg || (reduced.matches&&!manual))return;
    const trace=guide(layer);
    examples[key](trace,i,fig);
    const start=performance.now();
    function draw(now){
      const u=Math.max(0,Math.min(1,(now-start)/2400));
      trace.update(u);
      if(u<1) frame=requestAnimationFrame(draw);
      else layer.replaceChildren();
    }
    draw(start);
  }
  function choose(i){
    stop();
    if(i===current())show(i);
    else radios[i].click();
  }
  const update=key==="eqn-powers" ? powers(fig,choose) : null;
  if(svg)targets(svg,key,choose,current,labels);
  for(const [i,input] of radios.entries())input.addEventListener("change",()=>{
    if(input.checked){seen=true;stop();show(i);}
  });
  function next(i){
    if(i===radios.length){stop();return;}
    radios[i].checked=true;
    show(i,true);
    timer=setTimeout(()=>next(i+1),delay);
  }
  play.addEventListener("click",()=>{
    if(active) {stop();return;}
    seen=true;
    active=true;
    play.setAttribute("aria-pressed","true");
    play.querySelector("span").textContent=language("停止","Stop");
    play.setAttribute("aria-label",language("停止演示","Stop demonstration"));
    next(0);
  });
  stop();
  reduced.addEventListener("change",stop);
  document.addEventListener("visibilitychange",()=>{if(document.hidden)stop();});
  new IntersectionObserver(([entry])=>{
    if(!entry.isIntersecting){stop();return;}
    if(!seen){seen=true;show(current());}
  },{threshold:.18}).observe(fig);
}

for(const key of [...Object.keys(examples),"eqn-powers"]){
  for(const fig of document.querySelectorAll("figure."+key)) mount(fig,key);
}
watchFigures("figure:is(.sct-fig,.eqn-fig)");
