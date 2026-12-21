/* Affine examples. The two panels in each figure use the same mathematical
   parameters, but deliberately show different spaces. */
import {eqLabel as eq,formula,uiLabel} from "./geometry-type.js";
const stroke=(d,cls="grid")=>'<path d="'+d+'" class="'+cls+'"/>';
const dot=(x,y,cls="focus",r=5.7)=>'<circle cx="'+x+'" cy="'+y+'" class="'+cls+'" r="'+r+'"/>';
const svg=(title,h,body)=>'<svg viewBox="0 0 360 '+h+'" role="img" aria-label="'+title+'">'+body+'</svg>';
const tick=(x,y,v)=>eq(x,y,v,"axis");
const word=(x,y,v,c="")=>'<text class="ex-label '+c+'" x="'+x+'" y="'+y+'" text-anchor="middle">'+v+'</text>';
const frameTitle=s=>'<div class="plate-head"><span>'+s+'</span></div>';
const choice=(kind,items,aria)=>'<div class="'+(kind==="pick"?"geo-quick":"geo-options")+'" role="group" aria-label="'+aria+'">'+
  items.map((v,i)=>'<button type="button" data-'+kind+'="'+i+'">'+uiLabel(v)+'</button>').join("")+'</div>';
function active(art,k){
  for(const btn of art.parentElement.querySelectorAll("[data-pick]"))
    btn.setAttribute("aria-pressed",String(+btn.dataset.pick===k));
}
const axes=(x,y,r)=>stroke("M"+(x-r)+" "+y+"h"+(2*r)+"m-5 -3 5 3-5 3M"+x+" "+(y+r)+"v"+(-2*r)+"m-3 5 3-5 3 5","axes");
export function tangentPlate(t){
  const types=["y = x²","y² = x³","xy = 0"];
  const names=[t("水平","Horizontal"),t("斜向","Diagonal"),t("竖直","Vertical")];
  const title=t("这个方向能走到二阶吗？","Does this direction lift to order two?");
  return {
    title,types,range:[[0,2],[0,2],[0,1]],start:[1,2,0],
    frame(){
      return frameTitle(title)+choice("geo-case",types,t("曲线方程","Curve equation"))+
        '<div class="geo-art"></div>'+choice("pick",names,t("选择初始方向","Choose a velocity"))+
        '<div class="jet-result"></div><figcaption aria-live="polite"></figcaption>'+
        '<button class="plate-question" type="button" data-ask><img src="/notebook/anima/tail-ch01.png" loading="lazy" alt=""><span></span></button>';
    },
    ask(s){s[2]=1-s[2];},
    pick(i,s){s[1]=i;},
    update(art,[k,v,second]){
      const a=+(v!==2),b=+(v!==0),x1=87,x2=272,y=111;
      const allowed=k===0?b===0:!second|| (k===1?b===0:!a||!b);
      const area=k!==0&&!second;
      let g=word(x1,18,t("曲线与所选方向","Curve and velocity"))+
        word(x2,18,second?t("能提升的方向","Velocities that lift"):t("全部一阶方向","Tangent space"));
      g+=stroke("M180 10V213","hairline");
      if(area)g+='<rect x="207" y="46" width="130" height="130" class="allowed-plane"/>';
      for(const x of [x1,x2]){
        for(let j=-2;j<=2;j++)if(j)g+=stroke("M"+(x+j*32)+" 47v128M"+(x-64)+" "+(y+32*j)+"h128");
        g+=axes(x,y,76);
        g+=tick(x+73,y+17,x===x1?"x":"a")+tick(x-14,41,x===x1?"y":"b");
      }
      if(k===0)g+=stroke("M41.75 47Q87 175 132.25 47","parabola");
      if(k===1){
        // The polynomial parametrization t ↦ (t²,t³) on the two branches.
        for(const sign of [1,-1])g+=stroke("M87 111C87 111 104 111 138.2 "+(111+sign*64.763),"parabola");
      }
      if(k===2)g+=stroke("M23 111H151M87 47V175","parabola");
      if(!area)g+=stroke("M208 111H336"+(k===2?"M272 47V175":""),"allowed-line");
      for(const x of [x1,x2]){
        const end=[x+32*a,y-32*b];
        const theta=Math.atan2(-b,a);
        const tip=[end[0]-6*Math.cos(theta),end[1]-6*Math.sin(theta)];
        const tail=u=>[tip[0]-7*Math.cos(theta+u),tip[1]-7*Math.sin(theta+u)];
        g+=stroke("M"+x+" "+y+"L"+end.join(" ")+"M"+tail(.47).join(" ")+"L"+tip.join(" ")+"L"+tail(-.47).join(" "),"red-link");
        g+=dot(x,y,"base-dot",3.4)+dot(...end,"focus",5.8);
      }
      g+=eq(x1,205,"(a,b) = ("+a+","+b+")","statement");
      g+=word(x2,205,area?t("整个平面","Whole plane"):k===2?t("两条坐标轴","Both axes"):t("水平轴","Horizontal axis"),"ink");
      art.innerHTML=svg(t("左图显示原曲线和向量，右图在速度平面中检验该向量。","The curve and vector at left are tested in the velocity plane at right."),217,g);
      const test=k===0?second?"b = 0, v = a²":"b = 0":!second?"0 = 0":k===1?"b² = 0":"a·b = 0";
      const panel=art.parentElement;
      panel.querySelector(".jet-result").innerHTML='<span>'+formula(second?"(at + ut², bt + vt²)":"(at, bt)")+'</span>'+
        '<span>'+formula(test)+'</span><strong class="'+(allowed?"holds":"fails")+'">'+(allowed?t("✓ 成立","✓ Yes"):t("× 不成立","× No"))+'</strong>';
      panel.querySelector("[data-ask] span").textContent=second?t("只保留一阶，哪些方向会回来？","Drop the quadratic terms. What comes back?"):
        t("再留一个二次项，红点还能留下吗？","Keep the quadratic terms. Does the red point still work?");
      active(art,v);
      let note;
      if(k===0){
        note=second?t("把两坐标代入，右边只剩 a²t²。比较一次项要有 b = 0，二次项则可以选 v = a² 补上。","The right side reduces to a²t². Comparing linear terms forces b = 0. The quadratic term can be matched by choosing v = a²."):
          t("模掉 t²，右边 x² 自动消失。左边 bt 也得消失，故只能水平走。","Modulo t² the right side x² vanishes. The term bt on the left must vanish too, leaving horizontal velocities only.");
      }else if(!second){
        note=t("红点表示从原点出发的速度。方程没有一次项，模掉 t² 后任意速度都通过。右边涂满了整个平面。","The red dot is the velocity at the origin. There are no linear terms, so every velocity passes modulo t². The shading fills the entire plane.");
      }else if(k===1){
        note=t("现在只模掉 t³。左边留下 b²t²，右边全消失。怎么选 u 和 v 都无法消去这项，除非 b 本来就是零。","Work modulo t³. The left side retains b²t² and the right side vanishes. No choice of u or v can remove this coefficient unless b was zero.");
      }else{
        note=t("相乘并模掉 t³，只剩 abt²。能够提升到二阶，要求 a 和 b 至少有一个为零，斜向的速度就被排除了。","Multiplying modulo t³ leaves abt². A second-order lift requires a or b to vanish. Diagonal velocities are excluded.");
      }
      return {note,description:["(a,b) = ("+a+","+b+")",second?"mod t³":"mod t²",test]};
    }
  };
}
