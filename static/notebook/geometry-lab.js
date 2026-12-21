/* Linked mathematical views. Each panel renders the same coordinates and the
   same equivalence class on both sides. No image interpolation or remote API. */
import { projectivePlate } from "./geometry-projective.js";
import { descentPlate,coverPlate } from "./geometry-descent.js";
import { blowupPlate } from "./geometry-blowup.js";
import { surfacePlate } from "./geometry-surfaces.js";
import { tangentPlate } from "./geometry-affine.js";
import { parallelPlate, fiberPlate, chartPlate } from "./geometry-plates.js";
const tau = 2*Math.PI;
const cos = Math.cos, sin = Math.sin;
const clamp = (x,lo,hi) => Math.max(lo,Math.min(x,hi));
const fmt = n => Number(n.toFixed(2)).toString().replace("-","−");
const q = (el,s)=>el.querySelector(s);
const list = (el,s)=>Array.from(el.querySelectorAll(s));
const path = (d,c="")=>'<path class="'+c+'" d="'+d+'"/>';
import {eqLabel as label, formula, uiLabel, nameControls} from "./geometry-type.js";
const dot = (x,y,c="focus",r=4)=>'<circle class="'+c+'" cx="'+x+'" cy="'+y+'" r="'+r+'"/>';
const arrow = (x,y,width=26)=>path("M"+x+" "+y+"h"+width+"m-6-4 6 4-6 4","arrow");
const seq = (n,f)=>Array.from({length:n},(_,i)=>f(i)).join("");
const svg = (title,h,content)=>'<svg aria-label="'+title+'" role="img" viewBox="0 0 350 '+h+'">'+content+'</svg>';
const line = (pts,c)=>path("M"+pts.map(p=>p.slice(0,2).map(n=>n.toFixed(2)).join(",")).join("L"),c);
const controls = (choices,role)=>'<div class="geo-options" role="group" aria-label="'+role+'">'+
  choices.map((name,i)=>'<button type="button" data-geo-case="'+i+'">'+uiLabel(name)+'</button>').join("")+'</div>';
const slider = (id,title,lo,hi,step=1)=>'<label><span>'+uiLabel(title)+'</span><input type="range" data-axis="'+id+'" min="'+lo+'" max="'+hi+'" step="'+step+'"><output></output></label>';
const quick = choices => '<div class="geo-quick">'+choices.map((t,i)=>'<button type="button" data-pick="'+i+'">'+uiLabel(t)+'</button>').join("")+'</div>';
function dragRect(art,pick) {
  let pid = null,hit;
  function place(e){
    const root = q(art,"svg");
    const p = new DOMPoint(e.clientX,e.clientY).matrixTransform(root.getScreenCTM().inverse());
    pick(p.x,p.y,hit);
  }
  art.addEventListener("pointerdown",e=>{
    if(e.button || pid!==null || !e.target.closest("[data-hit]"))return;
    hit=e.target.closest('[data-hit]').dataset.hit;
    pid=e.pointerId;
    art.setPointerCapture(pid);
    place(e);
  });
  art.addEventListener("pointermove",e=>{if(e.pointerId===pid) place(e);});
  art.addEventListener("lostpointercapture",()=>{pid=null;});
}

/* The disk represents RP² by lines meeting the closed upper hemisphere.
   Its antipodal boundary points are identified. A fixed direction [a:b]
   on the line at infinity has affine fiber [a:b:c], c in the real line. */
function radialLab(t){
  const choices=[t("起点","Start"),t("另一侧","Other side"),t("零截面","Zero section")];
  return {
    title:t("沿同一条直径投到无穷远处","Project along a diameter to infinity"),
    types:[t("挖去原点","Remove the origin"),t("试选原点","Try the origin")],
    range:[[0,1],[0,180],[-1,1],[0,20]],start:[0,38,1,7],height:261,
    inputs:slider(1,"θ",0,180)+slider(3,"s",0,20),
    buttons:quick(choices),
    pick(i,a){a[0]=0;if(i===1){a[2]=-(a[2]||1);a[3]=0;}else a[3]=i===0?0:20;},
    change(i,s){s[0]=i;if(!i&&s[3]===20)s[3]=0;},
    grab(art,paint,s){
      dragRect(art,(x,y,hit)=>{
        if(hit==="slice"){
          // The plane of the slice is already fixed. Only the signed height
          // changes. The largest allowed |c| is 2, at the start of the path.
          if(!s[0]&&Math.abs(x-265)>1)
            paint({2:x<265?-1:1,3:Math.round(20-10*Math.max(0,132-y)/Math.abs(x-265))});
          return;
        }
        const dx=x-85,dy=99-y,r=Math.hypot(dx,dy);
        if(r<5)return;
        let theta=(Math.round(Math.atan2(dy,dx)*360/tau)+360)%360;
        if(Math.min(Math.abs(dx),Math.abs(dy))<1.25)theta=(90*Math.round(theta/90))%360;
        const j=Math.round(20-10*Math.sqrt(Math.max(0,(67/r)**2-1)));
        paint(s[0]?{1:theta%180}:{1:theta%180,2:theta>=180?-1:1,3:j});
      });
    },
    update(art,[wrong,angle,h,j]){
      const r=67, a=cos(angle*tau/360), b=sin(angle*tau/360), c=(h||1)*2, s=j/20, z=c*(1-s);
      const along=Math.sign(c),phi=Math.atan(Math.abs(z)),psi=Math.atan(2);
      const xy=u=>[85+u*r*a,99-u*r*b],section=th=>[265+along*r*cos(th),132-r*sin(th)];
      const d=along*cos(phi);
      const at=xy(d),lift=section(phi),foot=[lift[0],132];
      const poly=(theta,theta2,cls)=>line(Array.from({length:51},(_,i)=>section(theta+(theta2-theta)*i/50)),cls);
      const signs=(x,y,w)=>label(x,y,w,"tiny");
      const hole=([x,y])=>dot(x,y,"gap",5.2)+path("M"+(x-3)+" "+(y-3)+"l6 6m0-6-6 6","red-link");
      const chevron=([x,y],[u,v])=>{
        const th=Math.atan2(v-y,u-x);
        return path("M"+(u+7*cos(th+2.58))+" "+(v+7*sin(th+2.58))+"L"+u+" "+v+"L"+(u+7*cos(th-2.58))+" "+(v+7*sin(th-2.58)),"edge-one");
      };
      let g="";
      g+=dot(85,99,"rim",r);
      for(let i=0;i<8;i++){
        const c=cos(i*tau/16),d=sin(i*tau/16);
        g+=line([[85-67*c,99-67*d],[85+67*c,99+67*d]],"grid");
      }
      for(const radius of [r*.4,r*.75])g+=dot(85,99,"grid",radius);
      g+=path("M198 132a67 67 0 0 1 134 0","rim");
      for(let i=0;i<6;i++){
        const w=(2*i+1)/12;
        g+=path("M"+(265-67*cos(w*tau/4))+" "+(132-67*sin(w*tau/4))+"h"+134*cos(w*tau/4),"grid");
      }
      g+=line([xy(-1),xy(1)],"edge-one trace")+line([[198,132],[332,132]],"edge-one trace");
      g+=line([[265,65],[265,132]],"mesh");
      g+=hole(xy(0))+label(85+16*b,104+16*a,"O","axis")+hole([265,65])+label(265,52,"O","axis");
      for(const e of [-1,1]){
        g+=dot(...xy(e),"destination",5.9)+dot(265+67*e,132,"destination",5.9);
        g+=signs(85+79*a*e,103-79*b*e,e>0?"+":"−")+signs(265+67*e,151,e>0?"+":"−");
      }
      if(!wrong){
        g+=line([xy(along/Math.sqrt(5)),at],"edge-one")+poly(psi,phi,"edge-one");
        if(j>6){
          const tip=phi+.105;
          g+=chevron(section(tip+.12),section(tip));
          if(Math.abs(d)>.72)g+=chevron(xy(d-along*.19),xy(d-along*.11));
        }
        if(j===20){
          for(const e of [-1,1])g+=dot(...xy(e),"outline",8.6)+dot(265+67*e,132,"outline",8.6);
        }else{
          g+=line([lift,foot],"red-link trace")+dot(...foot,"selected",3);
          g+=dot(...at,"focus",6)+dot(...lift,"focus",6);
        }
      } else {
        g+=line([xy(-1),xy(-.13)],"red-link trace")+line([xy(.13),xy(1)],"red-link trace");
      }
      // Text outside the drawing uses intrinsic HTML line boxes. Its baseline
      // is independent of the device's SVG font and compositing scale.
      if(!q(art,".radial-formula")){
        const plane=q(art,"svg");
        plane.setAttribute("viewBox","-9 1 368 191");
        plane.insertAdjacentHTML("beforebegin",'<div class="radial-views"><span>'+t("俯视上半球","From above")+'</span><span>'+t("沿直径竖切","Vertical section")+'</span></div>');
        plane.insertAdjacentHTML("afterend",'<div class="radial-views radial-detail"><span>'+t("两端是同一个点","One point on the rim")+'</span><span></span></div><div class="radial-formula"></div><div class="radial-parameters"></div>');
      }
      g+='<circle data-hit="top" cx="85" cy="99" r="78"/>';
      if(!wrong)g+='<path data-hit="slice" d="M186 142V132a79 79 0 0 1 158 0v10Z"/>';
      q(art,"svg").innerHTML=g;
      q(art,".radial-detail span:last-child").innerHTML=formula(wrong?"O = [0 : 0 : 1]":"c(s) = "+fmt(c)+" · (1 − s)");
      q(art,".radial-formula").innerHTML=formula(wrong?"[0 : 0 : 1] ↦ [0 : 0 : 0] ?":"[a : b : "+fmt(z)+"] ↦ [a : b : 0]");
      q(art,".radial-formula").classList.toggle("radial-error",!!wrong);
      q(art,".radial-parameters").innerHTML=wrong?t("齐次坐标不能全为零","All three coordinates would vanish"):
        formula("a = cos θ")+'<span>,</span> '+formula("b = sin θ")+'<span>,</span> '+formula("c(0) = "+fmt(c));
      for(const e of list(art.parentElement,"[data-axis]"))e.disabled=!!wrong&&e.dataset.axis!=="1";
      for(const e of list(art.parentElement,"[data-pick]")){
        e.disabled=!!wrong;
        e.setAttribute("aria-pressed",String(!wrong&&(j===20&&+e.dataset.pick===2||j===0&&+e.dataset.pick===0)));
      }
      const note=wrong?t("转动 θ，每一条直径都经过中心 O。若把 a = b = 0 代进投影，三个坐标都会消失，所以这个公式不能替 O 选一个方向。","Vary θ. Every diameter passes through O. Substituting a = b = 0 makes all three coordinates vanish. The formula cannot assign O a direction."):
        z===0?t("两幅图里，+ 和 − 都标在赤道上，互为相反向量。它们代表同一个射影点。改从另一侧出发，仍旧会投到这里。","The signs mark opposite vectors on the equator. They represent a single projective point. Starting from the other side gives the same image."):
        t("沿蓝色直径竖切就得到右图。拖动右图的红点，让它沿半圆走向赤道，看看左图的点怎样走到圆周上。在左图里拖动还能改变剖切的方向。","The section follows the blue diameter. Drag the point along the semicircle to the equator and follow its projection on the left. Drag in the top view to change the direction of the cut.");
      return {outputs:[angle+"°",fmt(s)],note,description:[wrong?"O = [0:0:1]":"a = cos θ, b = sin θ, c = "+fmt(z)]};
    }
  };
}
/* A real two-dimensional slice of the algebraic cover. The contraction in U
   keeps x fixed, that in V keeps y fixed. Neither is asserted to preserve W. */

function bridgesLab(t){
  return {
    title:t("多添一个粘合点，会多出什么？","What does a second gluing point add?"),
    types:[t("集合","Sets"),t("生象 · 一点","Spaces · one"),t("生象 · 两点","Spaces · two")],
    height:206,start:[2,5],range:[[0,2],[0,20]],inputs:slider(1,t("行程","Trip"),0,20),
    update(art,[k,n]){
      const input=q(art.parentElement,"input");
      input.disabled=k===0;
      const a=k===1?Math.PI*n/20:Math.PI*n/10;
      let g=label(72,19,t("端点和指标","Ends and indices"),"tiny")+label(254,19,t("推出","Pushout"),"tiny");
      g+=label(72,45,"N","object")+label(72,186,"S","object");
      g+=dot(72,57,"destination",4.5)+dot(72,163,"destination",4.5);
      for(const [i,name] of (k===1?["a"]:["a","b"]).entries()){
        const x=k===1?72:43+i*58;
        // These are elements of a discrete indexing set, not paths yet.
        g+=dot(x,101,i?"edge-two":"edge-one",3.8)+label(x,124,name,"object");
      }
      g+=arrow(124,110,32);
      if(!k){
        g+=dot(254,110,"focus",6)+label(254,86,"N = S","object");
      } else {
        g+=path("M254 57a53 53 0 0 0 0 106","edge-one");
        if(k===2)g+=path("M254 57a53 53 0 0 1 0 106","edge-two");
        g+=label(254,45,"N","object")+label(254,186,"S","object");
        g+=label(184,115,"a","object");
        if(k===2)g+=label(324,115,"b","object");
        g+=dot(254,57,"destination",4.5)+dot(254,163,"destination",4.5);
        g+=line(Array.from({length:1+4*n},(_,i)=>[254-53*sin(a*i/(4*n||1)),110-53*cos(a*i/(4*n||1))]),"collapsed");
        g+=dot(254-53*sin(a),110-53*cos(a),"focus",6);
      }
      q(art,"svg").innerHTML=g;
      return {outputs:[k?n*5+"%":"—"],note:[
        t("a 和 b 两次提出同一个要求。认同两极之后，第二次认同不会再改变商集。","Both a and b impose the same equality. Imposing it a second time leaves the quotient set unchanged."),
        t("先只留 a。它给了一条从北极到南极的路。这条弧可以收缩到一点。","Keep only a. It contributes a single path from north to south. This arc contracts to a point."),
        n<10?t("红点正沿 a 从 N 走向 S。继续拖动滑杆，试试怎样不用原路返回。","The red point travels from N towards S along a. Move the slider on to find a different route home."):
        n===10?t("已到南极。两条弧在这里相会，从这里可以沿 b 反向返回。","At the south pole the two paths meet. We can now follow b backwards."):
        n<20?t("沿 b 倒着走，带着同一对端点的两条路合成了一个环。","Return along b. The two paths with common endpoints form a loop."):
        t("回到起点。两条路的端点相同，但中间没有一块圆盘把这个环填起来。","Back at N. The paths share endpoints, and there is no disk in this pushout filling the loop.")
      ][k]};
    }
  };
}

// Over R, conjugate geometric roots can represent a single scheme point.
function solutionsLab(t){
  return {
    title:t("换一个环，原点会多出几个解？","How many solutions lie over zero?"),
    types:["𝔽₅","𝔽₅[ε] / (ε²)"],height:225,
    start:[1,0,2,0],range:[[0,1],[0,4],[0,4],[0,1]],
    inputs:slider(1,"a",0,4)+slider(2,"b",0,4),
    buttons:'<button type="button" class="plate-question" data-ask><img loading="lazy" src="/notebook/anima/tail-ch02.png" alt=""><span></span></button>',
    ask(s){if(!s[0]){s.splice(0,4,1,0,2,0);return;}s[3]=1-s[3];},
    change(i,s){s[0]=i;s[3]=0;},
    grab(art,paint){
      dragRect(art,(x,y)=>paint({1:Math.round((x-37)/30),2:Math.round((164-y)/30)}));
    },
    update(art,[k,a,b,strict]){
      const y=k?b:0,eq=strict?"r = 0":"r² = 0";
      const f=art.parentElement;
      q(f,"[data-axis='2']").parentElement.hidden=!k;
      q(f,"[data-ask] span").textContent=strict?t("再看 r² = 0，哪几个解回来了？","Switch back to r² = 0. Which solutions return?"):
        k?t("把方程改成 r = 0，谁还留下？","Try r = 0. Which solutions survive?"):
        t("让 ε² = 0，再试试 r = 2ε","Adjoin ε with ε² = 0 and try r = 2ε");
      const px=a=>37+30*a,py=b=>164-30*b;
      const poly=(x,y)=>(x||!y?String(x):"")+(x&&y?" + ":"")+(y?(y===1?"":String(y))+"ε":"");
      const sol=(i,j)=>!i&&(!strict||!j),ok=sol(a,y);
      let g=label(97,k?17:38,k?"r = a + bε":"r = a","object");
      g+=path("M25 164H174m-5-4 5 4-5 4","arrow");
      if(k)g+=path("M37 176V28m-4 5 4-5 4 5","arrow")+label(13,29,"b","axis");
      g+=label(178,184,"a","axis");
      if(k){
        for(let i=0;i<5;i++){
          g+=line([[px(i),44],[px(i),164]],"grid");
          g+=line([[37,py(i)],[157,py(i)]],"grid");
        }
        if(!strict)g+=path("M37 44V164","edge-two");
        if(y)g+=line([[px(a),py(y)],[px(a),164]],"red-link trace");
      } else {
        g+=label(95,80,"a² ≡ 0  (mod 5)","object")+label(95,112,"a = 0","yes");
      }
      for(let i=0;i<5;i++){
        g+=label(px(i),187,i,y&&i===a?"tick no":"tick");
        if(k)g+=label(15,py(i)+4,i,"tick");
        for(let j=0;j<=(k?4:0);j++){
          const yes=sol(i,j);
          g+=dot(px(i),py(j),yes?"destination":"neutral",yes?5.8:3.5);
        }
      }
      if(y)g+=path("M"+(px(a)-4)+" 151l4 5 4-5","red-link");
      g+=dot(px(a),py(y),"outline",9);
      g+=dot(33,211,"destination",5.3)+label(63,215,eq,"tiny")+label(130,215,k&&!strict?t("5 个解","5 roots"):t("1 个解","1 root"),"tiny");
      g+=path("M192 9V218","grid");
      g+=label(271,21,eq+" ?","object")+label(271,52,"r = "+poly(a,y),"object");
      if(strict){
        g+=label(271,84,"a = "+a,"object");
        g+=label(271,111,"b = "+y,"object");
      }else if(k&&!a&&y){
        g+=label(271,86,"r² = "+(y===1?"":y*y)+"ε²","object")+label(271,111,"= 0","yes");
      }else{
        g+=label(271,86,"r² = "+poly(a*a%5,2*a*y%5),"object");
        if(k&&a)g+=label(271,112,"a² ≡ "+a*a%5+"  (mod 5)","tiny");
      }
      g+=label(271,143,ok?t("满足方程","Solution"):t("不满足方程","Fails"),ok?"yes":"no");
      g+=path("M211 159H333","grid");
      g+=label(271,185,k?"r mod ε = "+a:"r² = 0 ⇔ r = 0","object");
      g+=label(271,211,k?t("回到 𝔽₅","Back in 𝔽₅"):t("在域中","Over the field"),"tiny");
      g+='<rect x="25" y="33" width="145" height="143" data-hit="true"/>';
      q(art,"svg").innerHTML=g;
      return {outputs:[a,y],description:[eq,"r = "+poly(a,y),strict?"(a,b) = ("+a+","+y+")":"r² = "+poly(a*a%5,2*a*y%5)],note:!k?
        t("域里只有 0 的平方是零。加入 ε 后，原点上方会多出一整列候选值。","Only zero squares to zero in the field. Adjoining ε adds a whole column of candidates over the origin."):
        strict?(ok?t("常数项和一次项都为零。这是左下角唯一留下的解。","Both coefficients vanish. This is the sole surviving solution at the lower left."):
          a?t("要使 r = 0，两个系数都得为零。这里常数项已经不为零。","For r = 0 both coefficients must vanish. The constant term already fails this test."):
          t("常数项为零，一次项的系数却是 "+y+"。这个数的平方为零，数本身仍然不为零。","The constant term vanishes but the coefficient of ε is "+y+". This element squares to zero without being zero.")):
        a?t("常数项 a² 非零，改动 b 也不会使它消失。把红圈移到最左一列，看看哪一项还在。","A nonzero constant term a² survives every choice of b. Move the ring to the leftmost column and see which term remains."):
        y?t("绿点满足 r² = 0。红圈选中了其中一个非零的解。沿这一列向下看，五个解模掉 ε 都回到同一个原点。","The green dots solve r² = 0. The ring marks a nonzero solution. Follow the column down. All five reduce to the same origin modulo ε."):
        t("在原点，两个方程都成立。让 b 从 0 变成 1，看看哪条等式先失效。","Both equations hold at the origin. Move b from 0 to 1 and see which equality fails.")};
    }
  };
}
const powerText=(name,n)=>n===0?"1":name+(n===1?"":(n<0?"⁻":"")+"⁰¹²³⁴⁵⁶⁷⁸⁹"[Math.abs(n)]);
function powersLab(t){
  const title=t("能拼出几个线性无关的截面？","How many independent sections glue?");
  const types=["𝒪(−1)","𝒪","𝒪(1)","𝒪(2)"];
  const start=[2,1];
  return {
    title,types,start,range:[[0,types.length-1],[-3,3]],
    frame(){
      return '<div class="plate-head"><span>'+title+'</span></div>'+controls(types,title)+
        '<div class="geo-art"></div><div class="geo-sliders">'+slider(1,"n",-3,3)+'</div>'+
        '<div class="jet-result"></div><figcaption aria-live="polite"></figcaption>';
    },
    grab(art,paint){
      art.addEventListener("click",e=>{
        const target=e.target.closest("[data-power]");
        if(target)paint({1:Number(target.dataset.power)});
      });
    },
    update(art,[k,n]){
      const d=k-1;
      const second=i=>d-i;
      const m=second(n),col=i=>88+(i+3)*42;
      const same=n>=0&&m>=0,css=same?"f":"g";
      const dim=String(Math.max(0,d+1));
      const trans="s = 1/t";
      const rule=d===0?"g = f":d===-1?"g = t f":"g = f/"+powerText("t",d);
      const result="dim = "+dim;
      let g=label(100,27,trans,"object")+label(245,27,rule,"object")+path("M10 45H362","guide");
      for(let i=-3;i<=3;i++){
        const x=col(i),good=i>=0&&second(i)>=0;
        if(good)g+='<rect x="'+(x-17)+'" y="53" width="34" height="139" rx="8" class="power-common"/>';
        if(i===n)g+='<rect x="'+(x-19)+'" y="52" width="38" height="141" rx="9" class="power-pick '+css+'"/>';
        g+=path("M"+x+" 103V142",good?"power-join":i===n?"power-miss":"hairline");
        for (const [j,y] of [99,146].entries()){
          const r=j?second(i):i;
          g+=dot(x,y,r>=0?"real-lift":"power-hole",r>=0?4.6:3.2)+
             label(x,j?178:81,powerText(j?"s":"t",r),r>=0?"object":"tick");
        }
        g+='<rect x="'+(x-20)+'" y="48" width="40" height="149" data-power="'+i+'" style="cursor:pointer;stroke:none;fill:transparent"/>';
      }
      const w=(x,y,v)=>'<text text-anchor="middle" class="ex-label" x="'+x+'" y="'+y+'">'+v+'</text>';
      g+=label(34,81,"k[t]","object")+label(34,178,"k[s]","object")+
        path("M10 203H362","guide")+w(79,229,t("整体截面","Global sections"))+
        label(248,230,result,"f");
      const first="f = "+powerText("t",n),last="g = "+powerText("s",m);
      art.innerHTML='<svg aria-label="'+[trans,rule,first,last,result].join(", ")+'" role="img" viewBox="0 0 372 244">'+g+'</svg>';
      art.parentElement.querySelector(".jet-result").innerHTML=formula(first)+formula(last)+
        '<strong class="'+(same?"holds":"fails")+'">'+(same?t("能粘合","Glues"):n<0?t("第一片有极点","Pole on chart 1"):t("第二片有极点","Pole on chart 2"))+'</strong>';
      const note=[
        t("换基后指数是 −1 − n。若上排能延伸到原点，下排就一定有极点。每列至少有一个空圈，因而只有零截面。","The lower exponent is −1 − n. A regular term on the first chart has a pole on the second. Every column has an open circle, so only the zero section remains."),
        t("交叠上只要换坐标就够了。两排的指数互为相反数，只有常数那一列是两个实心点。","On the overlap only the coordinate changes. The exponents are opposites, so just the constant column has two solid dots."),
        t("换基先除以 t，再用 s 写出来。上排的 1 和 t 在下排分别变成 s 和 1。这两列给出两个线性无关的整体截面。","Divide by t before rewriting in s. The top entries 1 and t become s and 1 on the second chart. These two columns give independent global sections."),
        t("换基要除以 t²。两排的指数相加为 2，同时非负的列有三条，恰好对应齐次二次式的三个系数。","Divide by t² when changing basis. The exponents sum to 2. Three columns are nonnegative in both rows, one for each coefficient of a homogeneous quadratic.")
      ][k];
      return {outputs:[fmt(n)],description:[trans,rule,first,last,result],note};
    }
  };
}
/** Save just the state of the visible example, never hidden exercises on another page. */
export function mountGeometry(root,t) {
  const factories={projective:projectivePlate,residues:coverPlate,descent:descentPlate,blowup:blowupPlate,square:surfacePlate,radial:radialLab,fiber:fiberPlate,parallel:parallelPlate,bridges:bridgesLab,contract:chartPlate,solutions:solutionsLab,twists:powersLab,tangents:tangentPlate};
  const labs=[];
  for (const figure of list(root,"figure[data-geometry]")){
    const id=figure.dataset.geometry;
    try{
    const model=factories[id](t,figure);
    const s=[...model.start];
    figure.classList.toggle("plate",Boolean(model.frame));
    const markup=model.frame?.() ?? '<div class="geo-title">'+model.title+'</div>'+
      controls(model.types,model.title)+'<div class="geo-art">'+svg(model.title,model.height,"")+'</div>'+
      '<div class="geo-sliders">'+(model.inputs||"")+'</div>'+(model.buttons||"")+
      '<figcaption aria-live="polite"></figcaption>';
    figure.innerHTML=markup;
    const art=q(figure,".geo-art"),caption=q(figure,"figcaption");
    const sliders=list(figure,"input"),options=list(figure,"[data-geo-case]");
    let touched=false;
    function paint(state={},notify=true) {
      model.range.forEach(([lo,hi],i)=>{
        const value=state[i]??s[i];
        s[i]=Number.isInteger(value)?clamp(value,lo,hi):model.start[i];
      });
      const {outputs=[],note,description=[]}=model.update(art,s);
      for(const [i,slider] of sliders.entries()){
        slider.value=s[Number(slider.dataset.axis)];
        const output=q(slider.parentElement,"output");
        output.innerHTML=uiLabel(id==="contract"?"u = "+outputs[i]:outputs[i]);
        slider.setAttribute("aria-valuetext",outputs[i]);
      }
      for(const [i,b] of options.entries())b.setAttribute("aria-pressed",String(i===s[0]));
      if(caption.dataset.note!==note){
        caption.dataset.note=note;
        caption.innerHTML=uiLabel(note);
      }
      const teaser=q(figure,"[data-ask] span");
      if(teaser)teaser.innerHTML=uiLabel(teaser.textContent);
      const params=sliders.map((el,i)=>el.disabled||el.parentElement.hidden?"":q(el.parentElement,"span").textContent+" = "+outputs[i]);
      figure.dataset.caption=[model.title,model.types[s[0]],params.concat(description).filter(Boolean).join(", ")].filter(Boolean).join(" · ")+"\n"+note;
      if (notify) {
        touched=true;
        figure.dispatchEvent(new CustomEvent("geo-state",{bubbles:true}));
      }
    }
    figure.addEventListener("click",e=>{
      const btn=e.target.closest("button");
      if(!btn)return;
      if(btn.dataset.geoCase!=null){
        if(model.change){model.change(Number(btn.dataset.geoCase),s);paint();}
        else paint({0:Number(btn.dataset.geoCase)});
      }
      if(btn.hasAttribute("data-ask")){model.ask(s);paint();}
      if(btn.dataset.pick!=null){model.pick(Number(btn.dataset.pick),s);paint();}
    });
    for(const slider of sliders)slider.addEventListener("input",()=>paint({[slider.dataset.axis]:slider.valueAsNumber}));
    model.grab?.(art,paint,s,dragRect);
    if(q(art,"canvas")){
      new MutationObserver(()=>paint({},false)).observe(document.documentElement,
        {attributes:true,attributeFilter:["data-theme"]});
    }
    paint(model.start,false);
    nameControls(figure);
    figure.hidden=false;
    labs.push({
      figure,
      read(p) {
        const [name,...coords]=(p.get("diagram")||"").split(".");
        touched=name===id&&coords.length===s.length&&coords.every(v=>/^-?\d{1,4}$/.test(v));
        paint(touched?coords.map(Number):model.start,false);
        return touched && !figure.closest("[hidden]");
      },
      write(url) {
        if (touched&&!figure.closest("[hidden],details:not([open])"))url.searchParams.set("diagram",[id,...s].join("."));
      }
    });
    }catch(error){
      figure.hidden=true;
      console.error("Could not mount mathematical figure",id,error);
    }
  }
  return {
    read(params,scope=root){
      let active;
      for(const lab of labs)if(scope.contains(lab.figure)&&lab.read(params))active=lab.figure;
      return active;
    },
    write(url,scope=root){
      url.searchParams.delete("diagram");
      for(const lab of labs)if(scope.contains(lab.figure))lab.write(url);
    }
  };
}
