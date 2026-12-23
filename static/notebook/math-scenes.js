import { motionIcon } from "./math-motion.js";
import { drawMath, htmlMath } from "./math-labels.js";

for (const el of document.querySelectorAll(".mn-intro[data-field] .mn-formula, [data-field-choice], .mn-models [data-model=comm]")) htmlMath(el);
for (const el of document.querySelectorAll(".mn-models [data-model=delta]")) htmlMath(el,"Δᵒᵖ");
// Small interactive examples from the corresponding notes. Geometry lives
// in a shared 500 × 320 view, independent of pixel density and UI language.
const zh = document.body.dataset.lang === "zh";
const tau = 2 * Math.PI;
const {sin,cos} = Math;
const mint = "#83eed1", gold = "#ffc37c", blue = "#6cb8ff", ivory = "#fff6d7";
const labels = (cn,en) => zh ? cn : en;

const scenes = {
  "k-theory": {
    title: labels("K₀ 的群完备化","Group completion"),
    prompt: labels([
      "域 k 上的有限维向量空间由维数分类。用一对自然数 (m, n) 记录两个空间，准备做减法。",
      "给两个空间各添一个相同的直和项。两维数一起增加，金线上的点都代表同一个形式差。",
      "把每条对角线收成一个点。每个整数都出现一次，(2, 4) 就落在 −2 上。"
    ],[
      "Over a field k, dimension classifies finite-dimensional vector spaces. Record two dimensions (m, n) to form a difference.",
      "Add the same summand to both spaces. Both dimensions grow together, so all points on the gold diagonal give the same difference.",
      "Collapse each diagonal to one point. Each integer occurs once, and the pair (2, 4) lands on −2."
    ]),
    formula:["(m, n) ∈ ℕ²","(2, 4) ∼ (3, 5)","K₀(k) ≅ ℤ"],
    choices:labels(["配对","同加","取商"],["Pairs","Add","Quotient"]),initial:0,
    caption:labels("从直和到 Grothendieck 群","From direct sums to the Grothendieck group"),
    draw:completion
  },
  delta: {
    heading:labels("幺半范畴","Monoidal categories"),
    prompt:labels([
      "在 Δ 里选取顶点 0、2、3。反向看，前两条边合成一段，得到 A ⊗ B。最后一条边单独给出 C。",
      "把中间的切点移到 1。第一段只含 A，第二段把相邻的 B 和 C 做张量积。",
      "连续选两次顶点 0，第一段便是空的。空段给出单位对象 𝟙，第二段保留三个输入。"
    ],[
      "Select vertices 0, 2 and 3 in Δ. In the opposite direction the first two edges give A ⊗ B. The last edge gives C.",
      "Move the cut to 1. The first block contains A alone. The adjacent inputs B and C now form the second tensor product.",
      "Select vertex 0 twice. The empty block gives the unit object 𝟙. The second block takes all three inputs."
    ]),
    formula:Array(3).fill("[3] → [2]"),
    choices:["AB | C","A | BC","∅ | ABC"],initial:0,
    caption:labels("Δᵒᵖ 中的分段与张量积","Ordered blocks and tensor products in Δᵒᵖ"),
    draw:transport
  },
  comm: {
    heading:labels("对称幺半范畴","Symmetric monoidal categories"),
    prompt:labels([
      "把 A、B 送到第一个输出，C 送到第二个。保基点映射也能给出与 Δᵒᵖ 中分段相同的张量积。",
      "交换两个输出的位置。对称结构允许把 C 移到 A 和 B 的前面，A 与 B 仍在同一组里。",
      "让 A、C 都落到第一个输出，B 单独落到第二个。对称结构允许交换 B 与 C，于是 A 可以直接和 C 做张量积。"
    ],[
      "Send A and B to the first output and C to the second. A pointed map recovers the same two blocks as in Δᵒᵖ.",
      "Exchange the two outputs. Symmetry moves C past both A and B, keeping A and B together.",
      "Send A and C to the first output and B to the second. Symmetry lets C pass B so that A and C can be tensored together."
    ]),
    formula:Array(3).fill("⟨3⟩ → ⟨2⟩"),
    choices:["AB | C","C | AB","AC | B"],initial:2,
    caption:labels("Comm 中的保基点映射与置换","Pointed maps and permutations in Comm"),
    draw:transport
  },
  pentagon: {
    heading:labels("五边形公理","The pentagon axiom"),
    prompt:labels([
      "把 AB 当成一项，先从 ((AB)C)D 走到 (AB)(CD)。再把 CD 当成一项，得到 A(B(CD))。这里省略了张量积符号。",
      "先在前三项上用结合子，得到 (A(BC))D。接着把 BC 视为一项，最后再改动后三项的括号。",
      "在通常的幺半范畴里，五边形公理要求这两条路线给出同一个同构。图中的每一步都只移动一对括号。"
    ],[
      "Treat AB as a single factor to reach (AB)(CD). Now treat CD as one factor to reach A(B(CD)). Juxtaposition denotes the tensor product.",
      "Reassociate the first three factors to get (A(BC))D. Treat BC as one factor, then reassociate the last three factors.",
      "In an ordinary monoidal category the pentagon axiom says that the two composites are the same isomorphism. Each arrow uses one associator."
    ]),
    formula:["(AB)(CD)","A((BC)D)","A(B(CD))"],
    choices:labels(["两步","三步","比较"],["Two","Three","Both"]),initial:2,
    caption:labels("四项相乘的五种括号排法","Five ways to bracket four factors"),
    draw:pentagon
  },
  homotopy: {
    heading: labels("圆的纬悬","Suspending a circle"),
    prompt:labels([
      "把一个圆沿区间 I 拉开，得到圆柱面。上、下两个边界圆各有一种颜色。",
      "把上边界的所有点认作同一个点 N。圆柱面变成一个圆盘，另一端仍是圆。",
      "再把下边界收成另一个点 S。两个端点各自保留，中间的圆就成了球面的纬线。"
    ],[
      "Sweep a circle along an interval I to form a cylinder. The two boundary circles are highlighted in different colours.",
      "Identify all points on the upper boundary with a single point N. The surface is now a disc with one boundary circle.",
      "Collapse the lower boundary to a different point S. The two poles stay distinct, and the intermediate circles become lines of latitude."
    ]),
    formula:["S¹ × I","S¹ × I / (S¹ × {1})","S(S¹) ≅ S²"],
    choices:labels(["圆柱","收上端","收下端"],["Cylinder","Top","Bottom"]),initial:0,
    caption:labels("非约化纬悬 ·《谱的基本观念》第 13 页","Unreduced suspension · Chinese PDF, p. 13"),
    draw:suspension
  },
  probability: {
    prompt:labels("在单位时间里走 n 步，每一步等概率地向上或向下。步数增加时，路径会怎样变？",
      "Take n equally spaced steps, each going up or down with equal probability. How does the path change as n grows?"),
    formula:["±1/4","±1/8","±1/16","±1/32"],
    choices:["16","64","256","1024"],initial:2,
    caption:labels("步长取 1/√n，终点方差保持为 1","Steps of size 1/√n keep the final variance at 1"),
    draw:walk
  }
};

function mount(stage) {
  const canvas = stage.querySelector(".mn-diagram");
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  const toggle = stage.querySelector(".mn-rotate");
  motionIcon(toggle);
  const controls = stage.querySelector(".mn-fields");
  const caption = stage.querySelector(".mn-caption");
  const models = stage.querySelector(".mn-models");
  const variants = [...models.querySelectorAll("button")];
  const algebra = document.querySelector('[data-subject="algebra"]');
  for(const button of variants) button.addEventListener("click",()=>{
    algebra.dataset.model = button.dataset.model;
    stage.dispatchEvent(new CustomEvent("notes:model",{bubbles:true}));
  });
  const reduce = matchMedia("(prefers-reduced-motion: reduce)");
  let current = "", config, index, running = !reduce.matches, visible = true;
  let yaw = -.6, tilt = .44, clock = 0, last = 0, frame = 0, drag;
  let previous = 0, transit = 0, start = 0, advanceAt = Infinity;
  const progress = stage.querySelector(".mn-step-name");
  function resize() {
    const {width,height} = canvas.getBoundingClientRect();
    if (width < 2 || height < 2) return;
    const ratio = Math.min(window.devicePixelRatio || 1,2);
    canvas.width = Math.round(width * ratio);
    canvas.height = Math.round(height * ratio);
    const scale = Math.min(canvas.width/500,canvas.height/320);
    ctx.setTransform(scale,0,0,scale,canvas.width/2,canvas.height/2);
    draw();
  }
  function draw() {
    if (!config || stage.hidden) return;
    ctx.clearRect(-640,-320,1280,640);
    const angle = yaw + clock*.19;
    const project = ([x,y,z]) => {
      const a = x*cos(angle)-y*sin(angle), b = x*sin(angle)+y*cos(angle);
      return [a,z*-cos(tilt)+b*sin(tilt),z*sin(tilt)+b*cos(tilt)];
    };
    ctx.lineJoin = ctx.lineCap = "round";
    config.draw({ctx,index,project,t:clock,step:transit,model:current});
  }
  function tick(now) {
    frame = 0;
    if (!visible || document.hidden || stage.hidden) return;
    const change = Math.max(0,Math.min(1,(now-start)/680));
    if (running && now-last >= 32) {
      clock += Math.min(55,now-last)/1000;
      last = now;
      if (transit === index) draw();
    }
    if (running && now >= advanceAt && index < config.choices.length-1) {
      setStep(index+1,true,false);
      return;
    }
    if (transit!==index) {
      transit = change === 1 ? index : previous + (index-previous)*(1-(1-change)**3);
      draw();
    }
    if (running || transit!==index) frame = requestAnimationFrame(tick);
  }
  function sync() {
    cancelAnimationFrame(frame);
    toggle.dataset.running = String(running);
    toggle.title = running ? labels("暂停动画","Pause animation") : labels("播放动画","Play animation");
    toggle.setAttribute("aria-label",toggle.title);
    if (visible && !stage.hidden && !document.hidden && (running || transit!==index)) frame = requestAnimationFrame(tick);
  }
  function sceneText(node, text) {
    node.textContent = text;
    if (current !== "delta" && current !== "comm") return;
    const index = text.indexOf("Δ");
    if (index < 0) return;
    const symbol = document.createElement("span");
    symbol.className = "mn-simplex";
    symbol.textContent = "Δ";
    node.replaceChildren(text.slice(0, index), symbol, text.slice(index + 1));
  }
  function setStep(i, animate=false, manual=false) {
    index = i;
    start = performance.now();
    advanceAt = (config.title || current==="homotopy") && !manual && !reduce.matches ? start + 6100 : Infinity;
    previous = transit;
    if (!animate || reduce.matches || current==="probability") transit = i;
    const instruction=Array.isArray(config.prompt)?config.prompt[i]:config.prompt;
    sceneText(stage.querySelector(".mn-copy p"), instruction);
    progress.textContent = config.title ? config.title : "";
    progress.hidden = !config.title;
    const formula=stage.querySelector(".mn-formula");
    formula.replaceChildren();
    if (!htmlMath(formula,config.formula[i])) formula.textContent=config.formula[i];
    if (current==="probability") {
      formula.prepend("Δx = ");
      canvas.dataset.steps=config.choices[i];
    }
    const line = Array.isArray(config.caption) ? config.caption[i] : config.caption;
    sceneText(caption.querySelector("span"), line);
    canvas.setAttribute("aria-label",instruction+" "+(current==="probability" ? "n = "+config.choices[i]+", Δx = "+config.formula[i]+". " : "")+line);
    [...controls.children].forEach((b,j) => b.setAttribute("aria-pressed",String(i === j)));
    draw();
    sync();
  }
  const curve=document.querySelector(".mn-intro[data-field]");
  const overview=curve.querySelector("h1").innerHTML;
  const intro=curve.querySelector("p").textContent;
  let overviewField="complex";
  function show(button) {
    const group = button.dataset.subject;
    const model = group === "algebra" && (variants.find(b=>b.dataset.model===button.dataset.model) || variants[0]);
    const topic = model ? model.dataset.model : group;
    if (topic===current) return;
    current = topic;
    config = scenes[topic];
    stage.hidden = !config;
    curve.hidden = Boolean(config);
    // Geometry expands the field comparison on the cover.
    if (!config) {
      const geo=group==="geometry";
      const wasGeometry=curve.hasAttribute("data-geometry");
      if(geo && !wasGeometry && !curve.querySelector(".mn-fields").hidden)overviewField=curve.dataset.field;
      curve.toggleAttribute("data-geometry",geo);
      if (geo) {
        curve.querySelector("h1").textContent=button.textContent.trim();
        curve.querySelector('[data-field-choice="rational"]').click();
      } else {
        curve.querySelector("h1").innerHTML=overview;
        if(wasGeometry)curve.querySelector('[data-field-choice="'+overviewField+'"]').click();
      }
      curve.querySelector("p").textContent=geo
        ? labels("先看有理数 ℚ 上的三个点。切到实数 ℝ 和复数 ℂ，看这三个点分别落在哪条线上。",
          "Start with the three rational points in ℚ. Switch to ℝ and then ℂ. Which curve contains each point?")
        : intro;
    }
    if (!config) { sync(); return; }
    stage.dataset.scene = group;
    models.hidden = !model;
    variants.forEach(b=>b.setAttribute("aria-pressed",String(b===model)));
    stage.querySelector("h1").textContent = config.heading || button.textContent.trim();
    caption.href = (model || button).dataset.note;
    if (caption.pathname.endsWith(".pdf")) {
      caption.target="_blank";
      caption.rel="noopener";
    } else {
      caption.removeAttribute("target");
      caption.removeAttribute("rel");
    }
    controls.replaceChildren();
    config.choices.forEach((choice,i) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.setAttribute("aria-label",topic==="probability" ? "n = "+choice : choice);
      if (!htmlMath(btn,choice)) btn.textContent=choice;
      btn.addEventListener("click",()=>setStep(i,true,true));
      controls.append(btn);
    });
    canvas.tabIndex = topic==="homotopy" ? 0 : -1;
    yaw = topic === "algebra" ? -.28 : -.56;
    tilt = topic === "homotopy" ? .28 : .46;
    clock = 0;
    setStep(config.initial);
    resize();
  }
  document.addEventListener("notes:subject",event => show(event.detail));
  toggle.addEventListener("click", () => { running=!running; advanceAt=running && (config.title || current==="homotopy") ? performance.now()+6100 : Infinity; sync(); });
  canvas.addEventListener("pointerdown",e => {
    if (canvas.tabIndex < 0 || e.button || !e.isPrimary) return;
    canvas.setPointerCapture(e.pointerId);
    drag = {id:e.pointerId,x:e.clientX,y:e.clientY,a:yaw,b:tilt};
  });
  function turn(a,b) {
    yaw = a;
    tilt = Math.min(1.25,Math.max(-1.25,b));
    running=false;
    sync();
    draw();
  }
  canvas.addEventListener("pointermove", e => {
    if (drag && drag.id===e.pointerId) turn(drag.a+(e.clientX-drag.x)*.012,drag.b+(e.clientY-drag.y)*.01);
  });
  canvas.addEventListener("lostpointercapture",()=>{drag=null;});
  canvas.addEventListener("keydown", e => {
    if (!["ArrowLeft","ArrowRight","ArrowUp","ArrowDown"].includes(e.key)) return;
    e.preventDefault();
    turn(yaw+(e.key==="ArrowLeft"?-.16:e.key==="ArrowRight"?.16:0),tilt+(e.key==="ArrowDown"?.1:e.key==="ArrowUp"?-.1:0));
  });
  document.addEventListener("visibilitychange",sync);
  reduce.addEventListener("change",()=>{running=!reduce.matches;sync();});
  new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;sync();}).observe(stage);
  new ResizeObserver(resize).observe(canvas);
  const initial = document.querySelector(".mn-topics [aria-pressed=true]");
  if (initial) show(initial);
}

function stroke(ctx,points,colour,width=1,opacity=1,fill=null) {
  ctx.beginPath();
  for (const [i,p] of points.entries()) {
    if (i===0) ctx.moveTo(p[0],p[1]);
    else ctx.lineTo(p[0],p[1]);
  }
  ctx.globalAlpha = opacity;
  ctx.strokeStyle = colour;
  ctx.lineWidth = width;
  if (fill) { ctx.closePath();ctx.fillStyle=fill;ctx.fill(); }
  ctx.stroke();
  ctx.globalAlpha = 1;
}
function point(ctx,p,colour,radius=4,light=true) {
  const [x,y] = p;
  if (light) {
    const glow = ctx.createRadialGradient(x,y,0,x,y,4.4*radius);
    glow.addColorStop(0,colour+"96");
    glow.addColorStop(1,colour+"00");
    ctx.fillStyle=glow;
    ctx.fillRect(x-5*radius,y-5*radius,10*radius,10*radius);
  }
  ctx.beginPath(); ctx.arc(x,y,radius,0,tau);
  ctx.fillStyle=colour; ctx.fill();
  if (light) { ctx.strokeStyle="#fff6de";ctx.lineWidth=1.1;ctx.stroke(); }
}
function label(ctx,text,x,y,colour=ivory,size=19) {
  if(drawMath(ctx,text,x,y,colour,size))return;
  ctx.textAlign="center";
  ctx.textBaseline="middle";
  ctx.font="italic "+size+"px Georgia,serif";
  ctx.lineWidth=4;ctx.strokeStyle="#0a292a";ctx.strokeText(text,x,y);
  ctx.fillStyle=colour;ctx.fillText(text,x,y);
}
function samples(count,fn) { return Array.from({length:count+1},(_,i)=>fn(i/count,i)); }
function lerp(a,b,u) { return a.map((x,i)=>x+(b[i]-x)*u); }

// One common summand moves a pair along its diagonal. The quotient
// projects all pairs onto the integer m−n, not just the marked example.
function completion({ctx,step,t}) {
  const shift = Math.min(1,step), flat = Math.max(0,step-1);
  const colours = ["#eab0ff","#b2bcff",blue,"#8fd7ff",gold,"#9debd9",ivory,mint,"#70d9c6","#9de5b5","#b2f28e","#e6ef9b","#ffdd91"];
  const initial = (m,n) => [(m-3)*43,(3-n)*38];
  function at(m,n) {
    const a = initial(m,n), b = [29*(m-n),21*(6-m-n)];
    return lerp(lerp(a,b,shift),[(m-n)*33,0],flat);
  }
  const diagonal = d => [at(Math.max(d,0),Math.max(-d,0)), at(6+Math.min(0,d),6-Math.max(0,d))];
  if (flat < 1) {
    for (let i=0;i<=6;i++) {
      stroke(ctx,[at(i,0),at(i,6)],mint,.78,.27*(1-flat));
      stroke(ctx,[at(0,i),at(6,i)],blue,.78,.27*(1-flat));
    }
    for (let d=-6;d<=6;d++) {
      const focus = d===-2;
      stroke(ctx,diagonal(d),colours[d+6],focus ? 3:1.45,(1-flat)*shift*(focus?.96:.6));
    }
    for (let m=0;m<=6;m++) for (let n=0;n<=6;n++) {
      const c=m-n, pos=at(m,n);
      const lit = c===-2 && (shift>.3 || m===2);
      point(ctx,pos,lit?gold:shift>.4?colours[c+6]:mint,lit?5.4:3.1,lit);
    }
    if (step<.5) {
      for(let i=0;i<=6;i++) {
        const [x,y]=at(i,0), [a,b]=at(0,i);
        label(ctx,String(i),x,y+19,ivory,15);
        if(i) label(ctx,String(i),a-20,b,ivory,15);
      }
      label(ctx,"m",at(6,0)[0]+25,at(6,0)[1]);
      label(ctx,"n",at(0,6)[0]-22,at(0,6)[1]-21);
      const c=at(2,4);
      ctx.setLineDash([4,4]);
      stroke(ctx,[at(0,4),c,at(2,0)],gold,1.8);
      ctx.setLineDash([]);
      label(ctx,"(2, 4)",c[0]+28,c[1]-15,gold);
    } else if (flat<.72) {
      const k=2+(t*.52)%1;
      point(ctx,at(k,k+2),ivory,4);
      for (const i of [2,3]) {
        const [x,y]=at(i,i+2);
        const tip = [x-101, y+(i===2?35:-35)];
        stroke(ctx,[[x-6,y],[x-24,y],tip],gold,1.3,.85);
        label(ctx,"("+i+", "+(i+2)+")",tip[0]-29,tip[1],gold,18);
      }
      label(ctx,"m − n = −2",134,-99,gold,20);
    }
  }
  if (flat>.03) {
    stroke(ctx,[[-225,0],[225,0]],ivory,1.1,.8*flat);
    for(let i=-6;i<=6;i++){
      const x=i*33;
      point(ctx,[x,0],colours[i+6],i===-2?6:3.5,i===-2);
      label(ctx,i.toString().replace("-","−"),x,24,i===-2?gold:ivory,16);
    }
    if(flat>.72) {
      label(ctx,"(0, 2)  ∼  (1, 3)  ∼  (2, 4)  ∼  (3, 5)  ∼  ···",0,-105,ivory,18);
      const path=samples(42,u=>[-66+70*(1-u)**2,-84+70*u]);
      stroke(ctx,path,gold,1.7,.9);
      stroke(ctx,[[-72,-22],[-66,-13],[-59,-22]],gold,1.7);
      point(ctx,path[Math.floor((t*.4)%1*42)],gold,3);
      label(ctx,"[k²] − [k⁴]  ↦  2 − 4  =  −2",0,99,gold,23);
    }
  }
}

function operation(ctx,p,text,colour,r=19) {
  const [x,y]=p;
  const aura=ctx.createRadialGradient(x,y,0,x,y,r*1.8);
  aura.addColorStop(0,colour+"80");aura.addColorStop(1,colour+"00");
  ctx.fillStyle=aura;ctx.fillRect(x-r*2,y-r*2,4*r,4*r);
  ctx.beginPath();ctx.arc(x,y,r,0,tau);ctx.fillStyle="#0c3133";ctx.fill();
  ctx.strokeStyle=colour;ctx.lineWidth=1.8;ctx.stroke();
  label(ctx,text,x,y,colour,r+3);
}

// Transport along an active arrow in Δᵒᵖ or Fin_*. Each strand represents
// one input. At a crossing one bundle passes over the other without merging.
function transport({ctx,model,index,step,t}) {
  const ordered = model==="delta";
  const fibres = ordered ? [[0,0,1],[0,1,1],[1,1,1]] : [[0,0,1],[1,1,0],[0,1,0]];
  const letters = ["A","B","C"], colours = [mint,blue,gold];
  const incoming = [-149,0,149], outgoing = [-107,107];
  const grouped = (k,j)=>letters.filter((_,i)=>fibres[k][i]===j);
  const from=Math.floor(step), to=Math.ceil(step), mix=step-from;
  const target = (k,i) => {
    const j = fibres[k][i], g = grouped(k,j);
    return outgoing[j]+(g.indexOf(letters[i])-(g.length-1)/2)*26;
  };
  const terminals=incoming.map((x,i)=>target(from,i)*(1-mix)+target(to,i)*mix);
  const tick = (t*.33+.32)%1;
  // A repeated cut gives a nullary tensor, not an omitted output.
  if (ordered) {
    const cut = 2-step;
    for (let j=0;j<3;j++) {
      stroke(ctx,[[incoming[j]-70,-94],[incoming[j]+70,-94]],colours[j],2.1,.85);
    }
    for (let j=0;j<=3;j++) point(ctx,[(j-1.5)*149,-94],ivory,3,false);
    const x=(cut-1.5)*149;
    stroke(ctx,[[x,-121],[x,-77]],gold,2.1);
    point(ctx,[x,-94],gold,5);
  }
  for(let i=0;i<3;i++){
    const x=incoming[i], end=terminals[i], ink=colours[i];
    const path=(u,d=0)=>{
      const ease=u*u*(3-2*u);
      const w=sin(Math.PI*u);
      return [x+(end-x)*ease + d*(3.5+6*w)+3.4*w*sin(7*u+t*1.45+d),-91+135*u];
    };
    const centre = samples(68,u=>path(u));
    stroke(ctx,centre,"#092428",26,.96);
    stroke(ctx,centre,ink,22,.08);
    for(let f=-4;f<=4;f++) stroke(ctx,samples(54,u=>path(u,f/4)),ink,f===0?2:1,f===0?.92:.48);
    if (tick<.74) point(ctx,path(tick/.74),ink,4.3);
    if (!ordered) point(ctx,[x,-94],ink,4.4);
    label(ctx,letters[i],x,-127,ink,26);
  }
  for (let j=0;j<2;j++){
    const x=outgoing[j], group=grouped(index,j);
    const ink = group.length===1 ? colours[letters.indexOf(group[0])] : ivory;
    for(let i=0;i<3;i++) {
      if(fibres[index][i]!==j)continue;
      const left=terminals[i];
      const path=samples(24,u=>[left+(x-left)*u*u,44+30*u]);
      stroke(ctx,path,colours[i],2.5,1-Math.min(1,Math.abs(step-index)));
    }
    stroke(ctx,[[x,74],[x,112]],ink,2.2);
    if(group.length!==1)operation(ctx,[x,74],group.length?"⊗":"𝟙",ink,16);
    if(tick>=.74)point(ctx,[x,76+35*(tick-.74)/.26],ink,4);
    stroke(ctx,[[x-6,104],[x,111],[x+6,104]],ink,1.8);
    label(ctx,group.join(" ⊗ ")||"𝟙",x,134,ink,24);
  }
}

// The five binary trees for four factors. The same associator is applied
// to different triples along the two oriented paths through the pentagon.
function pentagon({ctx,index,t}) {
  const centres=[[-176,-26],[0,-96],[176,-26],[-96,92],[96,92]];
  const names=["((AB)C)D","(AB)(CD)","A(B(CD))","(A(BC))D","A((BC)D)"];
  const trees=[[[[0,1],2],3],[[0,1],[2,3]],[0,[1,[2,3]]],[[0,[1,2]],3],[0,[[1,2],3]]];
  const active=[index!==1,index!==0], time=(t*.22+.07)%1;
  const routes=[[0,1,2],[0,3,4,2]];
  for(const [i,path] of routes.entries()){
    const colour=i===0?mint:gold;
    const run=Math.min(1,time/.9)*(path.length-1);
    ctx.save();
    for(let j=0;j<path.length-1;j++){
      const a=centres[path[j]],b=centres[path[j+1]];
      const start=lerp(a,b,.26),end=lerp(a,b,.74);
      const live=active[i];
      stroke(ctx,[start,end],colour,10,live?.09:.02);
      stroke(ctx,[start,end],colour,live?2.25:1.4,live?.98:.32);
      ctx.save();ctx.translate(...end);ctx.rotate(Math.atan2(b[1]-a[1],b[0]-a[0]));
      stroke(ctx,[[-9,-5],[0,0],[-9,5]],colour,2.25,live?1:.36);ctx.restore();
      if(live && j<=run && j+1>run) point(ctx,lerp(start,end,run-j),colour,4.6);
    }
    ctx.restore();
  }
  for(const [i,[x,y]] of centres.entries()){
    const ink=i===1?mint:i>=3?gold:ivory;
    const on=i===1?active[0]:i>=3?active[1]:true;
    function tree(node) {
      if(typeof node==="number") return [x+(node-1.5)*20,y-23];
      const a=tree(node[0]),b=tree(node[1]);
      const p=[(a[0]+b[0])/2,Math.max(a[1],b[1])+15];
      stroke(ctx,[a,p,b],ink,2,on?1:.44);
      point(ctx,p,ink,2.8,false);
      return p;
    }
    const root=tree(trees[i]);
    stroke(ctx,[root,[root[0],root[1]+7]],ink,2,on?1:.4);
    for(let j=0;j<4;j++) point(ctx,[x+(j-1.5)*20,y-23],ink,3.1,on);
    label(ctx,names[i],x,y+(i>=3?44:-45),on?ink:"#a1bab9",21);
  }
  if(index===2) {
    stroke(ctx,[[-16,-6],[16,-6]],mint,2.8);
    stroke(ctx,[[-16,6],[16,6]],gold,2.8);
  } else label(ctx,"α",0,0,index===0?mint:gold,33);
}

// Each boundary collapses to its own pole. All points on a boundary
// coalesce; interior level circles remain disjoint.
function suspension({ctx,project,step,t}) {
  const top=Math.min(1,step),bottom=Math.max(0,step-1);
  const pos=(u,v) => {
    const pinch=v>0?top:bottom;
    const r=112*(1-pinch+pinch*cos(v*Math.PI/2));
    return project([r*cos(u),r*sin(u),109*(v*(1-pinch)+pinch*sin(v*Math.PI/2))]);
  };
  for (let j=0;j<68;j++) {
    const a=tau*j/68;
    const pts=samples(44,f=>pos(a,2*f-1));
    stroke(ctx,pts,mint,.85,.13+.52*(pts[22][2]+112)/224);
  }
  for(let k=-17;k<=17;k++){
    const v=k/18;
    stroke(ctx,samples(90,u=>pos(tau*u,v)),v>0?blue:mint,k===0?1.95:.82,k===0?.92:.55);
  }
  for(const v of [-1,1]) {
    const edge = samples(92,u=>pos(tau*u,v));
    const pinch=v>0?top:bottom;
    const colour=v===1?gold:"#9bcaff";
    stroke(ctx,edge,colour,2.2);
    if(pinch<.98) {
      for(let k=0;k<10;k++) point(ctx,pos(t*.2+k*tau/10,v),colour,3.3);
      const anchor=pos(t*.2,v);
      point(ctx,anchor,ivory,4);
      label(ctx,v===1?"t = 1":"t = 0",v===1?-167:167,edge[23][1]*.78,colour,20);
    } else {
      point(ctx,edge[0],colour,5.7);
      label(ctx,v===1?"N":"S",edge[0][0]+18,edge[0][1]+(v===1?-8:9),colour);
    }
  }
  point(ctx,pos(t*.2,0),ivory,3.4);
}

// Fixed seeds keep a finite example stable across languages and re-renders.
// Every vertical increment is ±1/√n. The paths show different sample walks.
const paths = new Map();
function walks(n) {
  if (paths.has(n)) return paths.get(n);
  let seed=521701;
  const series = Array.from({length:44},()=>{
    let y=0;
    return samples(n,(s,i)=>{
      if (i) {
        seed=(Math.imul(1664525,seed)+1013904223)>>>0;
        y += (seed>=2147483648?1:-1)/Math.sqrt(n);
      }
      return [-215+s*418,-y*43];
    });
  });
  paths.set(n,series);
  return series;
}
function walk({ctx,index,t}) {
  const n=16*4**index, series=walks(n);
  for (let i=-3;i<=3;i++) stroke(ctx,[[-215,43*i],[203,43*i]],mint,1,i===0?.45:.13);
  for (let i=0;i<=4;i++) stroke(ctx,[[-215+i*104.5,-129],[-215+i*104.5,129]],mint,.85,.19);
  for(const [i,p] of series.entries()) stroke(ctx,p,i%2===0?mint:blue,.85,.18);
  const p=series[0];
  stroke(ctx,p,gold,2.1);
  if (n<=64) for (const xy of p) point(ctx,xy,ivory,1.8,false);
  const k=Math.min(n,Math.floor((t*.19+.75)%1*(n+1)));
  point(ctx,p[k],gold,4.6);
  point(ctx,p[0],ivory,3);
  label(ctx,"0",-229,0,ivory,16);
  label(ctx,"1",203,142,ivory,16);
}
const demo = document.querySelector(".mn-demo");
if (demo) mount(demo);
