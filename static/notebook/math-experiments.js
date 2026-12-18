import {htmlMath} from "./math-labels.js";
import {actionPaths, swaps, fibres, cutAt, cutMatrices, matrixKey, coverage, shorten, overlap, lawvereCheck, s3Inv} from "./experiment-models.mjs";

const zh = document.body.dataset.lang === "zh";
const tr = (cn,en) => zh ? cn : en;
const ink="var(--fig-ink)", dim="var(--fig-dim)", line="var(--fig-line)";
const mint="var(--fig-mint)", gold="var(--fig-gold)", blue="var(--fig-blue)";
const sub = "₀₁₂₃₄₅₆₇₈₉";
const nums = n => String(n).replace(/\d/g, i => sub[i]);

// Diagrams contain only numbers and fixed labels. A live result describes
// every change in words, even when the SVG is not visible.
function svg(w,h,body) {
  return '<svg viewBox="0 0 '+w+' '+h+'" aria-hidden="true" focusable="false">'+body+'</svg>';
}
function path(d,color,width=2,extra="") {
  return '<path d="'+d+'" stroke="'+color+'" stroke-width="'+width+'" stroke-linecap="round" fill="none" '+extra+'/>';
}
function dot(x,y,r,color,fill="var(--paper)") {
  return '<circle cx="'+x+'" cy="'+y+'" r="'+r+'" stroke="'+color+'" stroke-width="2" fill="'+fill+'"/>';
}
function label(x,y,word,color=ink,cls="") {
  return '<text x="'+x+'" y="'+y+'" style="color:'+color+'" class="'+cls+'">'+word+'</text>';
}
function el(parent,tag,cls,content) {
  const node=document.createElement(tag);
  if (cls) node.className=cls;
  if (content!=null) node.textContent=content;
  parent.append(node);
  return node;
}
// Give indices a real baseline even in display fonts where Unicode
// subscripts are drawn as full-size, slanted digits.
function indexed(name,i) {
  const index=document.createElement("sub");
  index.textContent=i;
  return [name,index];
}
function button(parent,name,fn,cls) {
  const b=el(parent,"button",cls,name);
  b.type="button";
  b.addEventListener("click",fn);
  return b;
}
function choose(parent,name,choices,initial,change) {
  const group=el(parent,"div","mx-pick");
  group.setAttribute("role","group");
  group.setAttribute("aria-label",name);
  el(group,"span","",name);
  const buttons=choices.map((title,i)=>button(group,title,()=>{
    set(i);
    change(i);
  }));
  function set(k) {
    buttons.forEach((b,i)=>b.setAttribute("aria-pressed",String(k===i)));
  }
  set(initial);
  return set;
}
function slider(parent,title,min,max,value,change,format=String,step=1) {
  const row=el(parent,"label","mx-range");
  el(row,"span","",title);
  const input=el(row,"input");
  Object.assign(input,{type:"range",min,max,step,value});
  input.setAttribute("aria-label",title);
  const out=el(row,"output");
  out.setAttribute("aria-live","off");
  function set(v) {
    input.value=v;
    out.value=format(input.valueAsNumber);
    input.setAttribute("aria-valuetext",out.value);
  }
  set(value);
  input.addEventListener("input",()=>{set(input.valueAsNumber);change(input.valueAsNumber);});
  return set;
}
function result(root) {
  const node=el(root,"div","mx-result");
  node.setAttribute("role","status");
  node.setAttribute("aria-atomic","true");
  return node;
}

function action(root) {
  const controls=el(root,"div","mx-controls");
  let start=1;
  function permutation(name,initial) {
    const row=el(controls,"label","mx-pick");
    el(row,"i","",name+" =");
    const select=el(row,"select");
    select.setAttribute("aria-label",tr("对换 ","Transposition ")+name);
    for (const pair of swaps) select.add(new Option("("+pair[0]+" "+pair[1]+")",pair));
    select.value=initial;
    select.addEventListener("change",render);
    return select;
  }
  const g=permutation("g","12"), h=permutation("h","23");
  choose(controls,tr("跟踪","Track"),["e₁","e₂","e₃"],0,i=>{start=i+1;render();});
  const compare=el(root,"div","mx-pair mx-tracks");
  const views=[["g","h"],["h","g"]].map(([first,second])=>{
    const pane=el(compare,"div");
    const title=el(pane,"div","mx-order",tr("先 ",""));
    el(title,"i","",first);
    title.append(tr(" 后 "," then "));
    el(title,"i","",second);
    const product=el(title,"span","mx-composite");
    return {order:second+first,product,diagram:el(pane,"div")};
  });
  const outcome=result(root);
  function render() {
    const ends=[];
    for(const i of [0,1]) {
      const [a,b]=i?[h.value,g.value]:[g.value,h.value];
      const rows=actionPaths(a,b);
      const track=rows[start-1];
      ends.push(track);
      const c=i?gold:mint;
      const y=n=>45*n+4, x=j=>24+j*116;
      let marks="";
      for(const row of [...rows.filter(r=>r!==track),track]) {
        const lit=row===track;
        for(let j=0;j<2;j++) {
          marks+=path("M"+x(j)+" "+y(row[j])+"c55 0 61 "+(y(row[j+1])-y(row[j]))+" 116 "+(y(row[j+1])-y(row[j])),lit?c:line,lit?3.6:1.35);
        }
      }
      for(let j=0;j<3;j++)for(let k=1;k<=3;k++) {
        const lit=track[j]===k;
        marks+=dot(x(j),y(k),15,lit?c:line,lit?c:"var(--paper)");
        marks+=label(x(j),y(k)+5,"e"+sub[k],lit?"var(--paper)":dim);
      }
      marks+=label(82,21,(i?"h":"g")+" = ("+a.split("").join(" ")+")",dim);
      marks+=label(198,21,(i?"g":"h")+" = ("+b.split("").join(" ")+")",dim);
      const {order,product,diagram}=views[i];
      const formula="("+order+")e"+sub[start]+" = e"+sub[track[2]];
      if(!htmlMath(product,formula))product.textContent=formula;
      diagram.innerHTML=svg(280,162,marks);
    }
    const [[,u,v],[,w,z]]=ends;
    const e=i=>"e"+sub[i];
    function describe(a,b,mid,end) {
      if(start===mid)return tr(
        "先做 "+a+"，"+e(start)+" 不动，再做 "+b+" 到达 "+e(end)+"。",
        a+" fixes "+e(start)+", then "+b+" sends it to "+e(end)+".");
      return mid===end ? tr(
        "先做 "+a+"，"+e(start)+" 到达 "+e(mid)+"，再做 "+b+" 仍是 "+e(end)+"。",
        a+" sends "+e(start)+" to "+e(mid)+", which "+b+" fixes.") : tr(
        "先做 "+a+"，"+e(start)+" 到达 "+e(mid)+"，再做 "+b+" 到达 "+e(end)+"。",
        a+" sends "+e(start)+" to "+e(mid)+", then "+b+" sends it to "+e(end)+".");
    }
    if(v===z) {
      outcome.textContent=start===u ? tr(
        "这个对换不动 "+e(start)+"。改跟踪 "+e(Number(g.value[0]))+"，看看对换两次后它去了哪里。",
        "This swap fixes "+e(start)+". Track "+e(Number(g.value[0]))+" to see what happens after two swaps.") : tr(
        "同一个对换做两次，"+e(start)+" 先到 "+e(u)+"，再回到原位。三个基向量最终都回到原位，复合就是恒等映射。",
        "The same swap takes "+e(start)+" to "+e(u)+" and back. All three vectors return, so the composite is the identity.");
    } else {
      const space=zh?"":" ";
      outcome.textContent=describe("g","h",u,v)+space+describe("h","g",w,z)+space;
      const conclusion=el(outcome,"span","mx-conclusion",tr("所以 ","Thus "));
      el(conclusion,"i","mx-math","hg");
      conclusion.append(" ≠ ");
      el(conclusion,"i","mx-math","gh");
      conclusion.append(tr("。","."));
    }
  }
  render();
}

function outputs(root) {
  const assigned=[1,2,1];
  const input=el(root,"div","mx-inputs");
  const row=el(input,"div","mx-row");
  const buttons=assigned.map((_,i)=>button(row,"",()=>{assigned[i]=3-assigned[i];render();}));
  const wires=el(input,"div","mx-wires");
  const groups=el(input,"div","mx-fibres");
  const legend=el(root,"div","mx-legend");
  const outcome=result(legend);
  const restore=button(legend,tr("恢复原分组","Reset groups"),()=>{assigned.splice(0,3,1,2,1);render();},"mx-reset");
  function render() {
    const sets=fibres(assigned);
    let marks="";
    const ops=tr(["零元运算","一元运算","二元运算","三元运算"],["Nullary","Unary","Binary","Ternary"]);
    buttons.forEach((button,i)=>{
      const y=assigned[i],c=y===1?mint:blue;
      const x=60+i*120, dest=y===1?90:270;
      const end=dest+20*(sets[y-1].indexOf(i+1)-(sets[y-1].length-1)/2);
      const d="M"+x+" 6C"+x+" 49 "+end+" 46 "+end+" 91";
      marks+=path(d,"var(--paper)",7)+path(d,c,2.3)+path("M"+(end-4)+" 85l4 7 4-7",c,2.3);
      button.dataset.to=y;
      button.replaceChildren(...indexed("x",i+1)," → ",...indexed("y",y));
      button.setAttribute("aria-label",button.textContent+tr("，改送到 ",". Route instead to ")+"y"+sub[3-y]);
    });
    wires.innerHTML=svg(360,98,marks);
    groups.replaceChildren();
    sets.forEach((s,j)=>{
      const dest=el(groups,"div");
      const op=el(dest,"b","","𝒪(");
      s.forEach((i,k)=>op.append(k?", ":"",...indexed("x",i)));
      op.append("; ",...indexed("y",j+1),")");
      el(dest,"span","",ops[s.length]);
    });
    const empty=sets.findIndex(s=>!s.length);
    outcome.textContent=empty>=0
      ? tr("y"+sub[empty+1]+" 收不到输入，仍要给它选一个常量。若没有零元运算，这个分组就没有对应的箭头。",
          "Nothing goes to y"+sub[empty+1]+". It still needs a constant. With no nullary operation of that colour, there is no arrow over this map.")
      : tr("点上方的输入就能换组。现在 y₁ 需要"+ops[sets[0].length]+"，y₂ 需要"+ops[sets[1].length]+"。",
          "Select an input to move it. Now y₁ needs a "+ops[sets[0].length].toLowerCase()+" operation and y₂ a "+ops[sets[1].length].toLowerCase()+" one.");
    const original=assigned.join("")==="121";
    if(original && restore===document.activeElement)buttons[0].focus({preventScroll:true});
    restore.disabled=original;
  }
  render();
}

function cuts(root) {
  let k=2, last="c";
  const controls=el(root,"div","mx-controls");
  choose(controls,tr("分界点","Cut"),["0","1","2"],2,i=>{k=i;render();});
  choose(controls,tr("末项","Last input"),tr(["矩阵 c","向量 m"],["Matrix c","Vector m"]),0,i=>{last=i?"m":"c";render();});
  const panel=el(root,"div","mx-cuts");
  const drawing=el(panel,"div");
  const formula=el(panel,"div","mx-one");
  const values=el(panel,"div","mx-calculation");
  const factors=[el(values,"span"),el(values,"span")];
  el(values,"span","","=");
  factors.push(el(values,"span"));
  const explanation=result(root);
  function render() {
    const cut=cutAt(k,last);
    const {left,right,product}=cut;
    const x=i=>34+96*i;
    let marks=path("M34 51H"+x(k),blue,4)+path("M"+x(k)+" 51H322",gold,4);
    for(let j=0;j<4;j++) {
      marks+=label(x(j),24,j,k===j?mint:dim);
      marks+=dot(x(j),51,j===k?8:5,j===k?mint:dim,j===k?mint:"var(--paper)");
      if (j<3) marks+=label(x(j)+48,39,"ab".concat(last)[j],j<k?blue:gold,"mx-symbol");
    }
    function block(a,b,color,value) {
      return path("M"+a+" 67v7H"+b+"v-7",color)+label((a+b)/2,99,value,color,"mx-symbol");
    }
    marks+=block(k?34:20,k?x(k)-5:48,blue,left);
    marks+=block(x(k)+(k?5:23),322,gold,right);
    drawing.innerHTML=svg(356,108,marks);
    const title="(0, "+k+", 3) ↦ "+product;
    if(!htmlMath(formula,title))formula.textContent=title;
    cutMatrices(cut).forEach((rows,i)=>{
      const key=matrixKey(rows);
      if(!htmlMath(factors[i],key))factors[i].textContent=key;
    });
    explanation.textContent=tr([
      "顶点 0 选了两次，第一段没有边，空积给出单位矩阵。它作用在 "+right+" 上，结果不变。",
      last==="m"?"先用矩阵 b 作用在向量 m 上，得到的向量 bm 再交给 a。":"先算右边的 bc。换到分界点 2，比较等号两边各有什么变化。",
      last==="m"?"先把 a 和 b 乘成一个矩阵，再用 ab 作用在向量 m 上。":"先算左边的 ab。换到分界点 1，比较等号两边各有什么变化。"
    ],[
      "Vertex 0 occurs twice. The empty block gives the identity matrix, which leaves "+right+" unchanged.",
      last==="m"?"Apply b to m first. The vector bm becomes the input to a.":"Evaluate bc first. Move the cut to 2. Which side of the equation changes?",
      last==="m"?"Multiply a and b first. The matrix ab then acts on the vector m.":"Evaluate ab first. Move the cut to 1. Which side of the equation changes?"
    ])[k];
  }
  render();
}

function waybelow(root) {
  let n=4, d=4;
  const panel=el(root,"div","mx-gap");
  const draw=el(panel,"div");
  slider(panel,tr("阶段 n","Stage n"),3,15,n,x=>{n=x;render();});
  choose(panel,tr("闭区间 K","Closed interval K"),["[¼, ¾]","[⅛, ⅞]"],0,i=>{d=i?8:4;render();});
  const outcome=result(root);
  function render() {
    const {left,right,lo,hi,x,covers}=coverage(n,d);
    const at=t=>48+306*t;
    const c=covers?mint:gold;
    let a=label(23,30,"U",dim,"mx-symbol")+label(23,91,"U"+nums(n),mint,"mx-symbol")+label(23,148,"K",c,"mx-symbol");
    for(const [l,r,y,color,closed] of [[0,1,25,dim,false],[left,right,86,mint,false],[lo,hi,143,c,true]]) {
      a+=path("M"+at(l)+" "+y+"H"+at(r),color,3.2);
      for (const edge of [at(l),at(r)]) a+=dot(edge,y,5,color,closed?color:"var(--paper)");
    }
    for (const lim of [left,right]) a+=path("M"+at(lim)+" 93V155",line,1.5,'stroke-dasharray="3 4"');
    a+=label(at(0),14,"0",dim)+label(at(1),14,"1",dim);
    // The witness at 1/(2n) approaches the left endpoint as n grows.
    // Align the fraction with the open circle once the gap is narrow.
    a+=n>=8 ? label(at(left)-4,74,"1/"+n,mint,"mx-start") : label(at(left),74,"1/"+n,mint);
    a+=label(at(right),74,(n-1)+"/"+n,mint);
    a+=label(at(lo),168,"1/"+d,c)+label(at(hi),168,(d-1)+"/"+d,c);
    a+=path("M"+at(x)+" 25V86",gold,1.8,'stroke-dasharray="3 4"')+dot(at(x),25,4,gold,gold);
    a+=label(at(x)+46,51,"x = 1/"+(2*n),gold);
    a+=label(at(x)+115,51,tr("漏掉的点","missed"),gold);
    a+=label(at(.5),168,n===d?tr("差两个端点","Ends missing"):covers?tr("全部盖住","Covered"):tr("两端在外","Ends outside"),c);
    draw.innerHTML=svg(382,178,a);
    outcome.textContent=tr(n===d?"两端恰好重合。U"+nums(n)+" 不含端点，K 还差两个点。":covers?"从 n = "+(d+1)+" 起，整个 K 都落在 Uₙ 内。":"K 的两端还在 Uₙ 外。", n===d?"The endpoints coincide. U"+nums(n)+" is open, so it misses both endpoints of K.":covers?"From n = "+(d+1)+" on, all of K lies in Uₙ.":"Both ends of K still lie outside Uₙ.")+
      tr("但每次把 n 调大，仍能在 U 里找到被漏掉的点 x = 1/(2n)。"," Yet at every stage, x = 1/(2n) still witnesses a gap in U.");
  }
  render();
}

function paths(root) {
  const wrap=el(root,"div","mx-loop");
  const art=el(wrap,"div","mx-circle");
  const tests=el(wrap,"div","mx-tests");
  el(tests,"strong","",tr("终点可动","Free endpoint"));
  const free=el(tests,"span","mx-good");
  el(tests,"strong","",tr("终点固定在 x","End fixed at x"));
  const fixed=el(tests,"span");
  const set=slider(root,tr("保留的路程 r","Path fraction r"),0,100,100,draw,v=>v+"%");
  const controls=el(root,"div","mx-pick mx-presets");
  controls.setAttribute("role","group");
  controls.setAttribute("aria-label",tr("选择保留的路程","Choose a path fraction"));
  const stops=[100,50,0];
  const buttons=[tr("一整圈","Full turn"),tr("半圈","Half turn"),tr("只留起点","Start only")].map((name,i)=>
    button(controls,name,()=>{set(stops[i]);draw(stops[i]);}));
  const info=result(root);
  function draw(value) {
    const r=value/100, {x,y,loop}=shorten(r);
    const px=110+72*x, py=96-72*y;
    let trace="";
    if(r>0) {
      const d=r===1?"M182 96A72 72 0 0 0 38 96A72 72 0 0 0 182 96":
        "M182 96A72 72 0 "+(r>.5?1:0)+" 0 "+px+" "+py;
      trace=path(d,mint,5);
      // One arrow marks the direction even when the endpoints coincide.
      if(r>.085) {
        const turn=-180*r;
        trace+=path("M175 104L182 94L189 104",mint,3,'transform="rotate('+turn+' 110 96)"');
      }
    }
    const moved=loop ? "" : dot(px,py,5,gold,gold)+label(110+49*x,102-49*y,"y",gold,"mx-symbol");
    art.innerHTML=svg(220,192,
      '<circle cx="110" cy="96" r="72" fill="none" stroke="'+line+'" stroke-width="2" stroke-dasharray="4 5"/>'+
      trace+dot(182,96,6,blue,blue)+label(201,102,"x",blue,"mx-symbol")+moved+
      label(110,101,value+"%",ink));
    free.textContent=tr("允许 y = p(r)","Allowed, y = p(r)");
    fixed.className=loop?"mx-good":"mx-miss";
    fixed.textContent=loop?tr("满足，y = x","Allowed, y = x"):tr("不满足，y ≠ x","Outside the loop space, y ≠ x");
    buttons.forEach((b,i)=>b.setAttribute("aria-pressed",String(stops[i]===value)));
    info.textContent=value===100 ?
      tr("绕一圈正好回到 x。把滑块往左拖，观察终点 y。","One turn ends at x. Drag left and watch the endpoint y.") :
      value===0 ?
      tr("只剩常值道路。它也是环路，但从整圈缩到这里，终点曾离开 x。","The constant path is a loop, but the endpoint left x on the way here.") :
      tr("这段路从 x 走到 y。终点一离开 x，截短后的道路就不再是环路。","The path goes from x to y. As soon as y leaves x, the shortened path ceases to be a loop.");
  }
  draw(100);
}

function gluing(root) {
  let c=1, v=0, u=0;
  const controls=el(root,"div","mx-controls");
  const set=choose(controls,tr("中间项的系数","Middle coefficient"),["c = 0","c = 1"],c,i=>{c=i;draw();});
  const reset=button(controls,tr("重置","Reset"),()=>{c=1;v=u=0;set(c);draw();},"mx-reset");
  const grid=el(root,"div","mx-terms");
  const [left,centre,right]=[0,1,2].map(()=>el(grid,"div"));
  const names=[tr("来自 V","From V"),"cω",tr("来自 U","From U")];
  const exponents=["≤ −2","−1","≥ 0"];
  const terms=[left,centre,right].map((parent,i)=>{
    const source=el(parent,"div","mx-source",names[i]);
    if(i===1)htmlMath(source);
    el(parent,"div","mx-power",tr("幂次 ","Exponent ")+exponents[i]);
    return el(parent,"div","mx-term");
  });
  const vBtn=button(left,"",()=>{v=1-v;draw();});
  const rem=el(centre,"span","mx-remains");
  const uBtn=button(right,"",()=>{u=1-u;draw();});
  const compare=el(root,"div","mx-compare");
  el(compare,"span","",tr("在 U 和 V 上","On U and V"));
  htmlMath(el(compare,"b","","(0, 0)"));
  el(compare,"span","",tr("黏合后","After gluing"));
  const global=el(compare,"b");
  const info=result(root);
  function draw() {
    const {coefficients,representativeZero,globalZero}=overlap(c,v,u);
    const original=c===1&&!v&&!u;
    if(original && reset===document.activeElement)
      controls.querySelector('[aria-pressed="true"]').focus({preventScroll:true});
    reset.disabled=original;
    rem.textContent=!c?tr("系数为零","Zero"):v&&u?tr("消不掉","Survives"):"";
    for(const [b,removed,chart,term] of [[vBtn,v,"V","η₁"],[uBtn,u,"U","η₀"]]) {
      b.textContent=removed?tr("还原","Undo"):tr("减去 ","Subtract ");
      if(!removed)htmlMath(el(b,"span","",term));
      b.setAttribute("aria-label",removed?tr("还原来自 "+chart+" 的项","Restore the term from "+chart):
        tr("减去来自 "+chart+" 的 "+term,"Subtract "+term+" from "+chart));
    }
    terms.forEach((node,i)=>{
      const value=coefficients[i]?["t⁻²η₀","t⁻¹η₀","η₀"][i]:"0";
      if(!htmlMath(node,value))node.textContent=value;
      node.dataset.zero=String(!coefficients[i]);
    });
    global.classList.toggle("mx-good",globalZero);
    htmlMath(global,globalZero?"0":"α");
    if(!v&&!u){
      info.textContent=tr("试着减去左右两项。交集上的式子变了，黏合后的态射也会变吗？",
        "Subtract the two outer terms. The expression on the overlap changes. Does the global map change too?");
    }else if(!v||!u){
      const effect=v?tr("减去 V 上的 η₁，−2 次项消失了。","Subtracting η₁ from V removes the term of degree −2. "):
        tr("减去 U 上的 η₀，常数项消失了。","Subtracting η₀ from U removes the constant term. ");
      info.textContent=effect+tr("黏合后仍是 ","The global map is still ")+(globalZero?"0":"α")+(zh?"。":".");
    }else{
      info.textContent=representativeZero?
        tr("三项都消掉了，黏合后得到零态射。把 c 改成 1，看看哪一项又出现了。",
          "All three terms vanish and the global map is zero. Set c to 1. Which term reappears?"):
        tr("两边都改不了 −1 次项。剩下的 ω 给出整体态射 α。把 c 改成 0 再比较。",
          "Neither chart can change the term of degree −1. The remaining ω gives the global map α. Compare with c = 0.");
    }
  }
  draw();
}

function lawvere(root) {
  const laws=["cancel","inverse","assoc"];
  const elems=["(1 2)","(2 3)","(1 3)","(1 2 3)"];
  let idx=1, g="(1 2)", h="(2 3)";
  const controls=el(root,"div","mx-controls");
  choose(controls,tr("公理","Law"),
    tr(["右逆消去","反序求逆","结合律"],["Right inverse","Product inverse","Associativity"]),
    idx,i=>{idx=i;render();});
  function pickElem(name,initial,onChange) {
    const row=el(controls,"label","mx-pick");
    el(row,"i","",name+" =");
    const select=el(row,"select");
    select.setAttribute("aria-label",tr("群元素 ","Element ")+name);
    for (const item of elems) select.add(new Option(item,item));
    select.value=initial;
    select.addEventListener("change",()=>onChange(select.value));
    return row;
  }
  pickElem("g",g,v=>{g=v;render();});
  const hRow=pickElem("h",h,v=>{h=v;render();});
  const info=result(root);
  const frame=el(root,"div","mx-frame mx-lawvere");
  function box(x,y,w,title,subText,color) {
    return '<rect x="'+(x-w/2)+'" y="'+(y-22)+'" width="'+w+'" height="44" rx="7" fill="var(--paper)" stroke="'+color+'" stroke-width="1.6"/>'+
      label(x,y-3,title,color)+label(x,y+14,subText,dim,"mx-sub");
  }
  function arrow(x1,x2,y,color,caption,dir) {
    const tip=dir>0?(x2-6)+" "+(y-4)+"L"+x2+" "+y+"L"+(x2-6)+" "+(y+4):(x2+6)+" "+(y-4)+"L"+x2+" "+y+"L"+(x2+6)+" "+(y+4);
    return path("M"+x1+" "+y+"H"+x2,color,2)+path("M"+tip,color,2)+label((x1+x2)/2,y-8,caption,color,"mx-sub");
  }
  function render() {
    const mode=laws[idx];
    hRow.hidden=mode==="cancel";
    const state=lawvereCheck(mode,g,h);
    let art=label(18,20,tr("自由群范畴 FinFree（同态向右）","Free groups FinFree (homomorphisms →)"),blue,"mx-start mx-tier")+
      path("M14 96H374",line,1,'stroke-dasharray="3 4"')+
      label(18,116,tr("乘积预层 G̲(Fₙ) = S₃ⁿ（诱导运算向左）","Product presheaf G̲(Fₙ) = S₃ⁿ (induced maps ←)"),mint,"mx-start mx-tier");
    if (mode==="cancel") {
      const inv=s3Inv(g);
      art+=box(58,56,74,"F₁","t",blue)+arrow(98,150,56,blue,"t ↦ ab",1)+
        box(194,56,78,"F₂","a, b",blue)+arrow(236,288,56,blue,"(t, t⁻¹)",1)+
        box(332,56,74,"F₁","tt⁻¹ = 1",blue);
      art+=box(58,154,74,"S₃",state.lhs,mint)+arrow(150,98,154,mint,"m",-1)+
        box(194,154,90,"S₃ × S₃",g+", "+inv,mint)+arrow(288,236,154,mint,"(id, ι)",-1)+
        box(332,154,74,"S₃",g,mint);
      info.textContent=tr(
        "在 F₁ 里，字 tt⁻¹ 直接约化为单位元 1，整条同态复合等于经过 F₀ = {1} 的平凡同态；G̲ 翻转箭头后，把 "+g+" 配上逆元 "+inv+" 相乘就必然落回单位元 1。",
        "In F₁ the word tt⁻¹ freely reduces to 1, so the top composite equals the trivial homomorphism through F₀ = {1}; reversing arrows via G̲ forces "+g+" · "+inv+" = 1."
      );
    } else if (mode==="inverse") {
      art+=box(66,56,86,"F₁","t",blue)+arrow(112,248,56,blue,"t ↦ (ab)⁻¹ = b⁻¹a⁻¹",1)+
        box(308,56,104,"F₂","b⁻¹a⁻¹ ≠ a⁻¹b⁻¹",blue);
      art+=box(66,154,86,"S₃",state.lhs,mint)+arrow(248,112,154,mint,"(gh)⁻¹ = h⁻¹g⁻¹",-1)+
        box(308,154,108,"S₃ × S₃",g+", "+h,mint);
      info.textContent=state.commutes
        ? tr("当前 g 与 h 可交换，h⁻¹g⁻¹ 与 g⁻¹h⁻¹ 恰好都等于 "+state.lhs+"。把 g 和 h 换成两个不同的对换，看看为什么自由群里必须掉头。",
             "Here g and h commute, so both h⁻¹g⁻¹ and g⁻¹h⁻¹ give "+state.lhs+". Pick two distinct transpositions to see why factor order must reverse.")
        : tr("在自由群 F₂ 中 (ab)⁻¹ = b⁻¹a⁻¹，诱导映射把 ("+g+", "+h+") 送到 (gh)⁻¹ = h⁻¹g⁻¹ = "+state.lhs+"；若不掉头算 g⁻¹h⁻¹ 则得到 "+state.naive+" ≠ "+state.lhs+"。",
             "In F₂ we have (ab)⁻¹ = b⁻¹a⁻¹, so the induced map sends ("+g+", "+h+") to (gh)⁻¹ = h⁻¹g⁻¹ = "+state.lhs+", whereas the unreversed product g⁻¹h⁻¹ gives "+state.naive+" ≠ "+state.lhs+".");
    } else {
      art+=box(56,56,72,"F₁","t",blue)+arrow(95,147,56,blue,"t ↦ uv",1)+
        box(190,56,76,"F₂","u, v",blue)+arrow(231,283,56,blue,"(ab)c = a(bc)",1)+
        box(332,56,82,"F₃","abc",blue);
      art+=box(56,154,72,"S₃",state.lhs,mint)+arrow(147,95,154,mint,"m",-1)+
        box(190,154,86,"S₃ × S₃",state.ab+", (1 3)",mint)+arrow(283,231,154,mint,"m × id",-1)+
        box(332,154,96,"S₃³",g+", "+h+", (1 3)",mint);
      info.textContent=tr(
        "在自由群 F₃ 中，先展开前两项还是后两项给出同一个字 abc；G̲ 翻转方向后，("+g+" · "+h+") · (1 3) 与 "+g+" · ("+h+" · (1 3)) 都等于 "+state.lhs+"。",
        "In F₃ both bracketings expand to the same reduced word abc; reversing via G̲ forces ("+g+" · "+h+") · (1 3) = "+g+" · ("+h+" · (1 3)) = "+state.lhs+"."
      );
    }
    frame.innerHTML=svg(388,188,art);
  }
  render();
}

const experiments = { action, outputs, cuts, waybelow, paths, gluing, lawvere };
for (const figure of document.querySelectorAll("figure[data-mx]")) {
  const build=experiments[figure.dataset.mx];
  if (!build) continue;
  const root=document.createElement("div");
  root.className="mx-live tex2jax_ignore";
  build(root);
  figure.querySelector(".mx-fallback").hidden=true;
  figure.append(root);
}
