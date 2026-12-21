/* Keep the six models on page 18 in view. The buttons and the accessible
   description use the very same MathML as the passage and the export. */
import {eqLabel} from "./geometry-type.js";

export function mountGrades(root,tr){
  const figure=root.querySelector(".a-grades");
  const chart=figure.querySelector(".a-lattice");
  const lines=chart.querySelector(".a-grid-lines");
  const points=[...chart.querySelectorAll("[data-degree]")];
  const models=[...figure.querySelectorAll("[data-model]")];
  const pointFor=d=>points.find(b=>b.dataset.degree===d);
  let selected="32";
  function choose(value){
    selected=pointFor(value)?value:"32";
    for(const b of points)b.setAttribute("aria-pressed",String(b.dataset.degree===selected));
    for(const m of models)m.hidden=m.dataset.model!==selected;
  }
  function draw(){
    const width=chart.clientWidth;
    if(!width)return;
    const margin=Math.min(50,Math.max(30,width*.09));
    const x=p=>margin+(width-2*margin)*p/4;
    const y=q=>221-81*q;
    const path=(d,c)=>'<path d="'+d+'" vector-effect="non-scaling-stroke" class="'+c+'"/>';
    const canvas=['<svg viewBox="0 0 '+width+' 278" focusable="false">'];
    canvas.push(path("M"+x(0)+" 228V14l-3 6m3-6 3 6M"+(x(0)-6)+" 221H"+(width-5)+"l-6-3m6 3-6 3","axis"));
    canvas.push(eqLabel(x(0)-11,17,"q"),eqLabel(width-8,209,"p"));
    for(let q=0;q<=2;q++){
      if(q)canvas.push(path("M"+x(0)+" "+y(q)+"H"+x(4),"guide"),eqLabel(x(0)-12,y(q)+5,q));
      for(let p=q;p<=4;p++){
        if(!pointFor(""+p+q))canvas.push('<circle cx="'+x(p)+'" cy="'+y(q)+'" r="1.8" fill="var(--muted)"/>');
      }
    }
    for(let p=2;p<=4;p++)canvas.push(eqLabel(x(p),y(0)+21,p));
    function arrow(p,q,up){
      const a=x(p),b=y(q),dx=x(p+1)-a,dy=y(q+up)-b;
      const angle=Math.atan2(dy,dx)*180/Math.PI;
      const color=up?"var(--accent)":"var(--blue)";
      canvas.push('<g transform="translate('+a+' '+b+') rotate('+angle+')" color="'+color+'">'+
        path("M0 0H"+Math.hypot(dx,dy),"step")+
        '<path d="M-5 -4L4 0 -5 4Z" fill="currentColor" transform="translate('+Math.hypot(dx,dy)*.58+' 0)"/></g>');
    }
    arrow(0,0,0);arrow(0,0,1);arrow(1,0,1);arrow(1,1,0);arrow(2,1,1);arrow(3,2,0);
    for(const b of points){
      const [p,q]=[...b.dataset.degree].map(Number);
      // Stay inside the chart between a viewport change and the next draw.
      b.style.left=(100*x(p)/width)+"%";
      b.style.top=y(q)+"px";
      b.classList.toggle("above",q===2||p===1&&q===1);
    }
    lines.innerHTML=canvas.join("")+"</svg>";
  }
  figure.addEventListener("click",e=>{
    const button=e.target.closest("[data-degree]");
    if(!button)return;
    choose(button.dataset.degree);
    figure.dispatchEvent(new CustomEvent("a-state",{bubbles:true}));
  });
  new ResizeObserver(()=>requestAnimationFrame(draw)).observe(chart);
  return {
    read(params){choose(params.get("degree"));draw()},
    write(url){if(selected!=="32")url.searchParams.set("degree",selected)},
    description(){
      const model=models.find(m=>m.dataset.model===selected);
      return [...model.querySelectorAll("annotation")].map(a=>a.textContent.trim()).join(" ");
    }
  };
}
