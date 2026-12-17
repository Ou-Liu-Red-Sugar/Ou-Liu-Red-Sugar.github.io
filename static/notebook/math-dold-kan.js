import {columns,cube} from "./dold-kan-model.mjs";
import {htmlMath,svgMath,watchFigures} from "./math-labels.js";

function setup(fig) {
  const zh=fig.dataset.dkLang==="zh";
  const tr=(cn,en)=>zh?cn:en;
  const live=fig.querySelector(".mx-live"), original=fig.querySelector(".mx-fallback");
  const drawing=live.querySelector(".dk-drawing"), answer=live.querySelector(".mx-result");
  let n=1, view="columns", goal="X";
  const sub="₀₁₂";
  function explain(){
    const inColumns=view==="columns", recover=goal==="X";
    const missing=goal+sub[n];
    let message;
    if(n===0) {
      message=recover?tr("已知 F₀，沿增广等价反向找回 X₀。","Given F₀, use the inverse of the augmentation to recover X₀.")
        :tr("已知 X₀，沿增广等价得到 F₀。","Given X₀, the augmentation identifies F₀ with X₀.");
    } else if(inColumns && recover) {
      message=n===1?tr("沿水平等价把 X₀ 移到右列。切到“缺角图”，看看怎样补上 X₁。",
        "Carry X₀ across to the right column. Choose “Missing corner” to recover X₁.")
        :tr("沿用左列的 X₀ 和 X₁。切到“缺角图”，看看各要用几份才能补上 X₂。",
          "Reuse X₀ and X₁. Choose “Missing corner” to count the copies needed for X₂.");
    } else if(inColumns) {
      message=tr("对第 "+n+" 列虚线框下方的图式取余极限，得到 "+missing+"。",
        "Take the colimit of the diagram below the dashed box in column "+n+" to get "+missing+".");
    } else if(n===1) {
      message=recover?tr("两份 X₀ 都映到 F₁，取拉回补上左上角。",
        "Pull back the two maps to F₁ to fill the upper left corner.")
        :tr("沿两条面映射把两份 X₀ 黏合，取推出补上右下角。",
          "Take the pushout along the two face maps to fill the lower right corner.");
    } else {
      message=recover?tr("从 X₂ 出发，每条箭头删去一个编号。对其余七个顶点组成的图取极限，就补回 X₂。",
        "Each arrow out of X₂ drops one index. Recover X₂ as the limit of the other seven vertices.")
        :tr("三份 X₀ 都映到空面。对七个非空面组成的图取余极限，得到 F₂。",
          "All three copies of X₀ map to the empty face. The colimit over the seven nonempty faces gives F₂.");
    }
    answer.replaceChildren();
    if(!inColumns && n===1){
      const eq=document.createElement("span");
      eq.className="dk-equation";
      eq.textContent=recover?"X₁ ≃ X₀ ×_{F₁} X₀":"F₁ ≃ X₀ ⊔_{X₁} X₀";
      htmlMath(eq);
      answer.append(eq);
    }
    answer.append(message);
  }
  function render() {
    for(const button of live.querySelectorAll("button")){
      const {view:v,column:j,goal:g}=button.dataset;
      const active=v===view||Number(j)===n||g===goal;
      button.setAttribute("aria-pressed",String(active));
      if(g)button.querySelector("sub").textContent=n;
    }
    const source=view==="source";
    original.hidden=!source;
    live.querySelector("[data-dk-columns]").hidden=source;
    live.querySelector("[data-dk-goals]").hidden=source;
    live.querySelector("[data-dk-body]").hidden=source;
    if(source)return;
    const isColumn=view==="columns";
    const model=isColumn?columns(n,goal):cube(n,goal);
    drawing.innerHTML=isColumn?columnPicture(model,n):cubePicture(model,n);
    explain();
    svgMath(drawing);
  }
  live.addEventListener("click",e=>{
    const button=e.target.closest("button");
    if(!button)return;
    const opts=button.dataset;
    if(opts.view)view=opts.view;
    if(opts.column!=null)n=Number(opts.column);
    if(opts.goal)goal=opts.goal;
    render();
  });
  live.hidden=false;
  // The link at the punctured-cube argument opens its three-dimensional
  // example directly. A visit to the whole figure still starts at column 1.
  const openCube=()=>{
    n=2;view="cube";goal="X";
    render();
  };
  for(const link of document.querySelectorAll('.post-content a[href$="#dk-cube"]')){
    link.addEventListener("click",e=>{
      if(!e.ctrlKey && !e.metaKey && !e.shiftKey && !e.altKey)openCube();
    });
  }
  window.addEventListener("hashchange",()=>{
    if(location.hash==="#dk-cube" && !(n===2 && view==="cube" && goal==="X"))openCube();
  });
  if(location.hash==="#dk-cube")openCube();
  else render();
  watchFigures("#dk-bridge");
}

// All SVG strings below come from the finite model, never user input.
const index="₀₁₂";
const label=(x,y,key,text=key,cls="")=>
  '<text x="'+x+'" y="'+y+'" class="'+cls+'" data-notation-key="'+key+'">'+text+'</text>';
const term=(x,y,name)=>label(x,y,name[0]+"_"+name[1],name[0]+index[name[1]],"dk-term");
const picture=(h,body)=>'<svg viewBox="0 0 400 '+h+'" aria-hidden="true" focusable="false">'+body+'</svg>';
function arrow(a,b,cls) {
  const dx=b.x-a.x,dy=b.y-a.y;
  const angle=Math.atan2(dy,dx)*180/Math.PI, length=Math.hypot(dx,dy);
  const line='M0 0H'+length,tip='M'+(length-6)+' -3.3L'+length+' 0l-6 3.3';
  return '<g class="dk-edge '+cls+'" transform="translate('+a.x+' '+a.y+') rotate('+angle+')">'+
    '<path class="dk-cut" d="'+line+'"/><path d="'+line+tip+'"/></g>';
}
function columnPicture({nodes,edges},n){
  const xy=new Map(nodes.map(p=>[p.id,{x:218+(p.j-n/2)*130,y:26+66*(p.m+1),column:p.j}]));
  let art="";
  for(let m=-1;m<=n;m++)art+=label(25+65*(2-n),32+66*(m+1),"["+m+"]",m<0?"[−1]":"["+m+"]","dk-axis");
  for(const {from,to,kind,count} of edges){
    const a=xy.get(from), b=xy.get(to);
    if(a.y===b.y){
      const copy=kind==="copy";
      const tone=copy && b.column===n ? "dk-copy" : "dk-context";
      art+=arrow({x:a.x+32,y:a.y},{x:b.x-32,y:b.y},tone);
      if(copy)art+='<g class="'+tone+'">'+label((a.x+b.x)/2,a.y-5,"≃")+'</g>';
    }else{
      // Parallel face maps point up, degeneracies point down.
      const sign=Math.sign(b.y-a.y);
      for(let i=0;i<count;i++){
        const x=a.x+(2*i-count+1)*8;
        art+=arrow({x,y:a.y+sign*20},{x,y:b.y-sign*20},a.column===n?"":"dk-context");
      }
    }
  }
  for(const p of nodes){
    const {x,y}=xy.get(p.id);
    const tone=p.j<n?"dk-previous":p.m>=0&&p.j>p.m?"dk-copy":"";
    art+='<g class="'+(p.missing?"dk-missing":tone)+'">';
    if(p.missing)art+='<rect x="'+(x-28)+'" y="'+(y-16)+'" width="56" height="32" rx="6"/>';
    art+=term(x,y+7,p.term)+'</g>';
  }
  if(n===0)art+=label(242,65,"≃");
  return picture(120+n*66,art);
}
function cubePicture({nodes,edges},n){
  // A cube projects to two offset squares. Subset labels distinguish
  // vertices with the same X_m. Only the puncture and its incident edges change.
  const [start,...axes]=[
    [[106,38],[188,0]],
    [[100,38],[200,0],[0,116]],
    [[44,34],[202,0],[0,152],[110,76]]
  ][n];
  const xy=new Map();
  for(const node of nodes) {
    let [x,y]=start;
    axes.forEach(([dx,dy],i)=>{if(!(node.id & (1<<i))){x+=dx;y+=dy;}});
    xy.set(node.id,{x,y,missing:node.missing});
  }
  const clip=(a,b)=>{
    const dx=b.x-a.x,dy=b.y-a.y;
    const scale=1/Math.max(Math.abs(dx)/37,Math.abs(dy)/30);
    return {x:a.x+scale*dx,y:a.y+scale*dy};
  };
  let art="";
  for(const {from,to,face} of edges){
    const a=xy.get(from),b=xy.get(to);
    art+=arrow(clip(a,b),clip(b,a),a.missing||b.missing?"dk-incident":n===2?"dk-context":"");
    if(n===1&&from===3)art+=label((a.x+b.x)/2-(face?24:0),(a.y+b.y)/2+(face?6:-9),"d_"+face,"d"+index[face],"dk-face");
  }
  for(const p of nodes){
    const {x,y}=xy.get(p.id);
    art+='<g class="'+(p.missing?"dk-missing":"")+'">';
    if(p.missing)art+='<rect x="'+(x-32)+'" y="'+(y-26)+'" width="64" height="52" rx="7"/>';
    art+=term(x,y-2,p.term);
    art+='<text x="'+x+'" y="'+(y+17)+'" class="dk-face-index">'+(p.subset.length?"{"+p.subset.join(",")+"}":"∅")+'</text></g>';
  }
  if(n===0)art+=label(200,29,"≃");
  return picture([80,194,296][n],art);
}

const figure=document.getElementById("dk-bridge");
if(figure) setup(figure);
