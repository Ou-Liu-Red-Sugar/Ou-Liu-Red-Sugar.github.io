/* Blow up the origin of the real plane. Both plots have the same x scale
   and use u = y/x on the right. At x=0 continue the strict transform by
   its equation. Never divide by zero. */
import {eqLabel as eq,formula} from "./geometry-type.js";

const path=(d,c)=>'<path d="'+d+'" class="'+c+'"/>';
const circle=(x,y,r,c)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" class="'+c+'"/>';
const title=(x,y,s)=>'<text x="'+x+'" y="'+y+'" class="ex-label" text-anchor="middle">'+s+'</text>';
const neg=v=>String(v).replace("-","−");
const h=264,left=87,right=273,base=124,scale=55;
const point=(axis,x,y)=>[axis+x*scale,base-y*scale];
const line=(where,k,sign)=>{
  const p=(x,y)=>point(where,x,sign*y).join(" ");
  const lifted=where===right;
  if(k===0)return lifted?"M"+p(-1.1,1)+"L"+p(1.1,1):"M"+p(-1.1,-1.1)+"L"+p(1.1,1.1);
  if(k===1)return lifted?"M"+p(-1.1,-1.1)+"L"+p(1.1,1.1):"M"+p(-1.05,1.1025)+"Q"+p(0,-1.1025)+" "+p(1.05,1.1025);
  // (x,y)=(t²,±t³), hence (x,u)=(t²,±t). These Bezier curves
  // use the exact polynomial parametrizations, including the cusp.
  return lifted?"M"+p(0,0)+"Q"+p(0,.525)+" "+p(1.1025,1.05):
    "M"+p(0,0)+"C"+p(0,0)+" "+p(1.1025/3,0)+" "+p(1.1025,1.157625);
};
const options=(key,items)=>'<div class="'+(key==="pick"?"geo-quick":"geo-options")+'" role="group">'+
  items.map((s,i)=>'<button type="button" data-'+key+'="'+i+'">'+s+'</button>').join("")+'</div>';
function axes(axis,name){
  let s="";
  for(const d of [-1,1]){
    s+=path("M"+(axis+scale*d)+" 59v130M"+(axis-65)+" "+(base+scale*d)+"h130","grid");
  }
  s+=path("M"+(axis-74)+" "+base+"h148m-5-3 5 3-5 3M"+axis+" 193V48m-3 5 3-5 3 5","axes");
  s+=eq(axis+74,base+18,"x","axis")+eq(axis-12,49,name,"axis");
  return s;
}
export function blowupPlate(t,figure){
  const slug=figure.closest("[data-entry]")?.dataset.entry;
  const types=["y = ±x","y = ±x²","y² = x³"];
  const titleText=t("原点上方留下了哪些方向？","Which directions survive above the origin?");
  const initial=slug==="total-transform"?[2,0,1]:[slug==="strict-transform"?1:0,0,0];
  return {
    types,title:titleText,range:[[0,2],[-10,10],[0,1]],start:initial,
    frame(){
      return '<div class="plate-head"><span>'+titleText+'</span></div>'+
        options("geo-case",types.map(formula))+'<div class="geo-art"></div>'+
        '<div class="geo-sliders"><label><span>'+formula("x")+'</span><input data-axis="1" type="range" min="-10" max="10"><output></output></label></div>'+
        options("pick",[formula("x = −1"),formula("x = 0"),formula("x = 1")])+
        '<figcaption aria-live="polite"></figcaption>'+
        '<button type="button" data-ask class="plate-question"><img width="69" height="55" alt="" src="/notebook/anima/tail-ch05.png" loading="lazy"><span></span></button>';
    },
    change(i,s){s[0]=i;s[1]=0;},
    pick(i,s){s[1]=10*(i-1);},
    ask(s){s[2]=1-s[2];s[1]=0;},
    grab(art,paint){
      let held=null;
      function position(e){
        const svg=art.querySelector("svg");
        const p=new DOMPoint(e.clientX,e.clientY).matrixTransform(svg.getScreenCTM().inverse());
        if(held==null||!p)return;
        paint({1:Math.round(10*(p.x-held)/scale)});
      }
      art.addEventListener("pointerdown",e=>{
        if(e.button||!e.target.dataset.hit||held!=null)return;
        held=+e.target.dataset.hit;
        art.setPointerCapture(e.pointerId);position(e);
      });
      art.addEventListener("pointermove",e=>{if(held!=null&&art.hasPointerCapture(e.pointerId))position(e)});
      art.addEventListener("lostpointercapture",()=>held=null);
    },
    update(art,[k,j,whole]){
      const x=j/10,real=k!==2||x>=0;
      const strict=["u² − 1","u² − x²","u² − x"][k];
      const orig=["y² = x²","y² = x⁴","y² = x³"][k];
      const final=(whole?"x²("+strict+")":strict)+" = 0";
      const caption=whole?t("全变换","Total transform"):t("严格变换","Strict transform");
      const header=t("原平面","Original plane");
      const a=left+scale*x,b=right+scale*x;
      let g=title(left,20,header)+title(right,20,caption);
      g+=axes(left,"y")+axes(right,"u");
      g+=path("M180 5V206","hairline");
      // x=0 is the exceptional divisor in this chart. Highlight it only
      // for the total transform. Its multiplicity is in the equation.
      if(whole)g+=path("M273 52V193","exceptional-wash");
      g+=path("M273 52V193",whole?"exceptional":"exceptional-guide");
      g+=eq(286,49,"E","mark-e");
      if(j!==0)g+=path("M"+a+" 57V193M"+b+" 57V193","probe-x");
      for(const dir of [1,-1]){
        for(const axis of [left,right])g+=path(line(axis,k,dir),dir>0?"branch-a":"branch-b");
      }
      g+=eq(left,222,orig,"statement")+eq(right,222,final,"statement");
      g+=eq(180,255,"y = xu","change-coords");
      g+=path("M86 250H139M221 250H274m-5 -3 5 3-5 3","axes");
      if(real){
        const u=k===0?1:k===1?x:Math.sqrt(x);
        for(const [axis,val] of [[left,x*u],[right,u]]){
          if(Math.abs(val)<1e-12){
            g+=circle(axis+x*scale,base,7.3,"both-outer")+circle(axis+x*scale,base,3.8,"both-inner");
          }else{
            g+=circle(...point(axis,x,-val),5.3,"negative-pt")+circle(...point(axis,x,val),5.3,"positive-pt");
          }
        }
      }
      for(const mid of [left,right])g+='<rect data-hit="'+mid+'" x="'+(mid-67)+'" y="51" width="134" height="148"/>';
      art.innerHTML='<svg role="img" viewBox="0 0 360 '+h+'" aria-label="'+orig+', '+caption+', '+final+'">'+g+'</svg>';
      for(const e of art.parentElement.querySelectorAll("[data-pick]"))e.setAttribute("aria-pressed",String(+e.dataset.pick===j/10+1));
      const ask=art.parentElement.querySelector("[data-ask] span");
      ask.textContent=whole?t("取严格变换，哪些点留下？","Which directions come from outside the center?"):
        t("若留下 x²，会多出什么？","What if we keep the factor x²?");
      const note=!real?t("实数的平方不能是负数。两边的竖线都碰不到曲线。","A real square cannot be negative. Neither vertical slice meets its curve."):
        j!==0?t("两边取相同的横坐标。右图的纵坐标用左图的纵坐标除以 x。把竖线拖到中间，看两种颜色落在例外直线 E 的哪里。","Divide the left height by x to find the right height. Drag to the center to see where the two colors meet E."):
        whole?t("代入以后，因子 x² 使整条橙色直线 E 都落在全变换里，重数为 2。蓝、绿两色只标出从中心外延伸来的部分。","The factor x² puts the entire orange line E into the total transform with multiplicity two. The blue and green curves track just the part extended from outside the center."):
        [t("左图两条线经过同一原点。右图的虚线 E 记录斜率，两支分别落在 1 和 −1，已经分开了。","The lines share the origin on the left. The dashed line E records slope. The branches meet it at 1 and −1 and are now separate."),
         t("两支原来都沿水平方向过原点，因而都落在 E 的零点。它们现在的斜率是 1 和 −1，再爆破一次就能分开。","Both parabolas are horizontal at zero and reach the same point of E. Their new slopes are 1 and −1. Blowing up their intersection once more gives the first case."),
         t("代入并去掉因子 x²，留下 u² = x。右图成了一条光滑的抛物线，但在原点仍与 E 相切。","Substitute and remove the factor x². The equation u² = x gives a smooth parabola on the right, still tangent to E at the origin.")][k];
      return {outputs:[neg(x)],note,description:[orig,"y = xu",caption+" "+final]};
    }
  };
}
