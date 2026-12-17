import { motionIcon } from "./math-motion.js";
import { svgMath, watchFigures } from "./math-labels.js";

const zh = document.body.dataset.lang === "zh";
const choose = (cn, en) => zh ? cn : en;
const reduced = matchMedia("(prefers-reduced-motion: reduce)");
const clamp = x => Math.max(0,Math.min(1,x));

function pathControl(fig, stop) {
  const range = fig.querySelector(".kt-sweep input");
  const svg = fig.querySelector(".kt-frame");
  const part = name => svg.querySelector("[data-"+name+"]");
  const move = (name,x,y) => part(name).setAttribute("transform","translate("+x+" "+y+")");
  const arc = part("arc");
  const alpha = part("alpha-route");
  const trace = part("triangle-route");
  const wash = part("triangle-shade");
  const titles = zh ? ["把两个端点粘合","从两段绕行滑到底边","从环路到自身的同伦"] :
    ["Glue the two endpoints","Slide the two edges onto the base","Deform the loop back to itself"];
  const end = [choose("两个端点粘合","Endpoints glued"), "B", choose("终点 X","Final X")];
  const start = [choose("两个端点分开","Endpoints apart"), "A · C", choose("起点 X","Initial X")];
  let state=0;
  function render(t) {
    // Change the question only at the endpoint, without moving the slider.
    fig.toggleAttribute("data-finished", t===1);
    range.value = String(Math.round(t*100));
    range.setAttribute("aria-valuetext", t===0?start[state]:t===1?end[state]:range.value+"%");
    if (state === 0) {
      // At t=0 the collinear Bézier controls give a line. At t=1
      // the endpoints agree and the cubic makes a based loop.
      const x=88+112*t,y=142-145*t;
      const c=159-99*t;
      arc.setAttribute("d","M"+x+" 142C"+[c,y,400-c,y,400-x,142]);
      move("start",x,142);
      move("end",400-x,142);
      part("end").setAttribute("opacity",String(clamp((1-t)*8)));
      move("letter",200,124-106*t);
      move("arc-tip",200,142-108.75*t);
    } else if (state === 1) {
      // Every path lies in the filled triangle, with the same endpoints.
      const y=42+104*t;
      const d="M74 146L200 "+y+"L326 146";
      trace.setAttribute("d",d);
      trace.setAttribute("opacity",String(Math.min(1,t*7)));
      wash.setAttribute("d",d+"Z");
      move("handle",200,y);
    } else {
      const y=-15+218*t;
      alpha.setAttribute("d","M74 94Q200 "+y+" 326 94");
      move("alpha",200,(94+y)/2);
    }
  }
  range.addEventListener("input",()=>{stop();render(range.valueAsNumber/100);});
  let pointer=null;
  const scrub=event=>{
    const pt=new DOMPoint(event.clientX,event.clientY).matrixTransform(svg.getScreenCTM().inverse());
    const fraction=[(142-pt.y)/108.75,(pt.y-42)/104,(pt.y-39.5)/109][state];
    render(clamp(fraction));
  };
  svg.addEventListener("pointerdown",event=>{
    if (!event.isPrimary || event.button!==0) return;
    if (event.pointerType==="touch" && !event.target.closest("[data-handle],[data-alpha]")) return;
    stop();
    pointer=event.pointerId;
    svg.setPointerCapture(pointer);
    scrub(event);
  });
  svg.addEventListener("pointermove",event=>{if(event.pointerId===pointer)scrub(event);});
  svg.addEventListener("lostpointercapture",()=>{pointer=null;});
  range.parentElement.hidden=false;
  fig.dataset.live="";
  return {
    select(i) {
      state=i;
      range.setAttribute("aria-label",titles[i]);
      render(0);
    },
    render
  };
}

function mount(fig) {
  const radios=[...fig.querySelectorAll(".kt-switch input")];
  const current=()=>radios.findIndex(input=>input.checked);
  const play=document.createElement("button");
  play.type="button";
  play.className="mn-show";
  motionIcon(play);
  const label=document.createElement("span");
  play.append(label);
  fig.querySelector(".mn-playbar").append(play);
  let frame=0,playing=false;
  function stop(){
    cancelAnimationFrame(frame);
    playing=false;
    play.setAttribute("aria-pressed","false");
    label.textContent=choose("演示","Play");
    play.setAttribute("aria-label",choose("演示构造","Play construction"));
  }
  const sweep=pathControl(fig,stop);
  function select(i) {
    radios[i].checked=true;
    sweep.select(i);
    svgMath(fig);
  }
  for(const [i,input] of radios.entries())input.addEventListener("change",()=>{
    if(input.checked){stop();select(i);}
  });
  play.addEventListener("click",()=>{
    if(playing){stop();return;}
    playing=true;
    label.textContent=choose("暂停","Pause");
    play.setAttribute("aria-pressed","true");
    play.setAttribute("aria-label",choose("暂停演示","Pause demonstration"));
    const start=performance.now();
    const tick=now=>{
      const t=clamp((now-start-270)/3100);
      sweep.render(t*t*(3-2*t));
      if(t<1)frame=requestAnimationFrame(tick);
      else stop();
    };
    frame=requestAnimationFrame(tick);
  });
  stop();
  select(current());
  reduced.addEventListener("change",stop);
  document.addEventListener("visibilitychange",()=>{if(document.hidden)stop();});
  new IntersectionObserver(([entry])=>{if(!entry.isIntersecting)stop();}).observe(fig);
}

for(const fig of document.querySelectorAll(".kt-fig"))mount(fig);
watchFigures(".kt-fig");
