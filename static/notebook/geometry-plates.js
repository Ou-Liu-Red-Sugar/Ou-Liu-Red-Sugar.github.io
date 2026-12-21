/* Mathematical plates with their own input surface. The controls occupy the
   positions of the objects they act on; the drawings remain legible in print. */
const at=(root,selector)=>root.querySelector(selector);
import {eqLabel as text, formula, uiLabel} from "./geometry-type.js";
const circ=(x,y,r,cls)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" class="'+cls+'"/>';
const line=(d,cls)=>'<path class="'+cls+'" d="'+d+'"/>';
const group=(body,style)=>'<g class="'+style+'">'+body+'</g>';
const rect=(x,y,w,h,r,cls)=>'<rect class="'+cls+'" x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'"/>';
const ink=(x,y,cls,filled=true)=>
  filled?circ(x,y,4.35,"ink "+cls):circ(x,y,7.9,"outline "+cls);
// Give an arrow its own tip rather than a document-wide marker ID.
// This lets a plate appear on a Wiki page or in a book with several diagrams.
function arrow(x,y,u,v,dx,dy,ex,ey,style){
  const a=Math.atan2(y-ey,x-ex)*180/Math.PI;
  return group('<path d="M'+u+' '+v+'C'+dx+' '+dy+' '+ex+' '+ey+' '+x+' '+y+'"/>'+
    '<path transform="translate('+x+' '+y+')rotate('+a+')" class="tip" d="M1 0L-7 -3.35L-5 0L-7 3.35Z"/>',style);
}
const picture=(name,h,body)=>
  '<svg role="img" aria-label="'+name+'" viewBox="0 0 360 '+h+'">'+body+'</svg>';
const desc=(name,zh,en,t)=>'<button type="button" class="plate-question" data-ask><img alt="" loading="lazy" src="/notebook/anima/'+name+'.png"><span>'+t(zh,en)+'</span></button>';

function junction(t,sel,cut){
  const xx=[66,181,285],yy=[66,138,224,308];
  let g=text(14,24,"X","symbol set")+text(14,105,"Y","symbol set");
  const names="abc";
  const fx=[0,1,2],gx=[0,2,3];
  for(let i=0;i<3;i++){
    const x=xx[i],i1=yy[fx[i]],i2=yy[gx[i]],live=sel===i;
    const gone=cut&&i===2;
    const f=arrow(i===2?i1+6:i1-3,82,x-7,37,x-(i?13:27),50,i1-(i?-6:26),61,"f edge");
    const h=arrow(i===1?i2-6:i2+3,82,x+7,37,x+(i?13:27),50,i2+(i?-6:26),61,"g edge");
    let b=f+h;
    if(live){
      b+=text([30,138,233][i],59,"f","symbol f");
      b+=text([102,226,316][i],59,"g","symbol g");
    }
    g+=group(b,gone?"removed":live?"active":"rest");
  }
  for(let j=0;j<4;j++){
    const x=yy[j],f=fx[sel]===j,h=gx[sel]===j;
    if(f||h)g+=circ(x,100,14,"token"+(f&&h?" good":f?" f":" g"));
    if(h&&f)g+=circ(x,100,17,"token g");
    g+=text(x,106,j,"math-num"+(f||h?" hit":""));
  }
  const word=names[sel];
  g+=ink(37,130,"f")+ink(210,130,"g",false);
  g+=text(92,136,"f("+word+") = "+fx[sel],"symbol f");
  g+=text(268,136,"g("+word+") = "+gx[sel],"symbol g");
  g+=text(180,136,sel?"≠":"=","math-num");
  g+=line("M9 150H350M180 160V328","hairline");
  g+=text(83,176,t("取交","Intersection"),"head");
  g+=text(270,176,t("粘合","Identification"),"head");
  const col=i=>48+i*43, row=j=>280-j*23;
  g+=rect(col(sel)-15,189,30,121,13,"wash");
  for(let j=0;j<=3;j++){
    g+=text(16,row(j)+5,j,"axis");
    g+=line("M35 "+row(j)+"h112","guide");
  }
  for(let i=0;i<3;i++){
    const x=col(i),gone=i===2&&cut;
    let colBody=text(x,305,names[i],"symbol");
    for(let j=0;j<4;j++){
      colBody+=circ(x,row(j),2.05,"dust");
      if(!gone){
        if(fx[i]===j)colBody+=ink(x,row(j),"f");
        if(gx[i]===j)colBody+=ink(x,row(j),"g",false);
      }
    }
    g+=group(colBody,gone?"removed":"");
  }
  g+=text(88,332,t("只留下 a","Only a remains"),"result");
  // Quotient of Y. The letters on the two ties specify exactly which
  // generator of the equivalence relation identifies the two endpoints.
  const u=[207,249,292,335];
  const markClass=(i,j,active)=>{
    const l=u[i],r=u[j],y=245;
    let s=rect(l-15,226,r-l+30,38,16,active?"hull chosen":"hull");
    for(let p=i;p<=j;p++)s+=text(u[p],y+6,p,"math-num");
    for(let p=i;p<j;p++){
      const l=u[p],r=u[p+1],m=(l+r)/2;
      s+=group(line("M"+(l+2)+" 235Q"+m+" 192 "+(r-2)+" 235","tie")+
        text(m,207,names[p],"symbol"),sel===p?"selected-tie":"other-tie");
    }
    return s;
  };
  g+=markClass(0,0,sel===0)+markClass(1,cut?2:3,sel!==0);
  if(cut)g+=markClass(3,3,false);
  // A loop, unlike the other two generators, imposes no new identification.
  g+=group(line("M202 235C178 203 236 203 212 235","tie")+text(207,205,"a","symbol"),sel===0?"selected-tie":"other-tie");
  g+=text(269,301,cut?"{0}   {1, 2}   {3}":"{0}   {1, 2, 3}","statement classes");
  g+=text(269,332,cut?t("留下 3 类","3 classes"):t("留下 2 类","2 classes"),"result");
  return picture(
    t("从 "+word+" 出发，实点标记 f，空圈标记 g，左图取交，右图按共同来源粘合。",
      "Start at "+word+". Solid dots denote f and rings denote g. Intersect on the left, identify values with a common source on the right."),343,g);
}

export function parallelPlate(t){
  return {
    title:t("选一个输入，沿两条箭头走","Choose an input and follow both arrows"),
    types:["a","b","c"],range:[[0,2],[0,1]],start:[1,0],
    frame(){
      return '<div class="plate-head"><span>'+this.title+'</span></div>'+
        '<div class="plate-board"><div class="geo-art"></div><div class="plate-select" role="group" aria-label="'+this.title+'">'+
        this.types.map((name,i)=>'<button type="button" data-geo-case="'+i+'"><i>'+formula(name)+'</i></button>').join("")+'</div></div>'+
        '<figcaption aria-live="polite"></figcaption>'+
        desc("tail-ch01","去掉 c，1 和 3 还会粘在一起吗？","Remove c. Are 1 and 3 still identified?",t);
    },
    change(i,s){s[0]=i;if(i===2)s[1]=0;},
    ask(s){s[0]=s[1]?2:1;s[1]=1-s[1];},
    update(art,s){
      if(s[0]===2)s[1]=0;
      const [i,cut]=s;
      const f=art.closest("figure");
      f.classList.toggle("without-c",!!cut);
      at(f,"[data-ask] span").textContent=cut?t("放回 c，再看 2 和 3","Put c back and compare 2 and 3"):
        i===0?t("去掉 c，0 还是单独一类吗？","Remove c. Does 0 still stand alone?"):
        t("去掉 c，1 和 3 还会粘在一起吗？","Remove c. Are 1 and 3 still identified?");
      at(f,"[data-geo-case='2']").setAttribute("aria-label",cut?t("放回 c","Restore c"):"c");
      art.innerHTML=junction(t,i,cut);
      return {note:cut?t("现在只从 a 和 b 出发。0 仍然单独成一类。b 还把 1 和 2 连在一起，可是通往 3 的路断了，3 也单独成了一类。",
        "Only a and b remain. The class of 0 is unchanged. Input b still joins 1 and 2, but the tie to 3 is gone. Now 3 stands alone too."):
        [t("实点和空圈在 (a, 0) 处重合。取交时 a 留了下来，粘合时 0 只和自己相认。",
          "The dot and ring coincide at (a, 0). The input a survives the intersection, and 0 is identified only with itself."),
        t("在 b 这一列，实点和空圈错开了。要找共同的值，b 就得删去。要让两个值相等，就得把 1 和 2 粘起来。",
          "The dot and ring miss in column b. Looking for a common value discards b. Making the values agree identifies 1 with 2."),
        t("c 把 2 和 3 粘起来。可 2 已经沿 b 和 1 粘在一起了。于是从未同时出现在一列里的 1 和 3 也成了同一类。",
          "Input c joins 2 to 3. Since b already joins 1 to 2, even 1 and 3 end up in the same class without ever sharing a column.")][i]};
    }
  };
}

/* Compare contractions by drawing the two actual representatives of a point
   of the real projective line. Collinearity with the origin is the gluing test. */
export function chartPlate(t){
  const types=["t = −1","t = 4",t("基点 t = 1","Basepoint t = 1")];
  return {
    title:t("两个向量还代表同一个射影点吗？","Do the vectors still give the same projective point?"),
    types,range:[[0,2],[0,20]],start:[0,20],
    frame(){
      return '<div class="plate-head"><span>'+this.title+'</span></div><div class="geo-options" role="group" aria-label="'+
        t("起始坐标","Starting coordinate")+'">'+types.map((x,i)=>'<button type="button" data-geo-case="'+i+'">'+uiLabel(x)+'</button>').join("")+'</div>'+
        '<div class="geo-art chart-comparison"></div>'+
        '<div class="geo-sliders"><label><span>'+formula("u")+'</span><b>1</b><input dir="rtl" type="range" aria-label="u" data-axis="1" min="0" max="20"><b>0</b><output></output></label></div>'+
        '<div class="geo-quick">'+[t("开始","Start"),t("一半","Halfway"),t("回到基点 1","Return to 1")].map((x,i)=>'<button type="button" data-pick="'+i+'">'+uiLabel(x)+'</button>').join("")+'</div>'+
        '<figcaption aria-live="polite"></figcaption>';
    },
    pick(n,z){z[1]=20-10*n;},
    grab(art,paint,s,drag){
      drag(art,(x,y,hit)=>{
        const k=s[0];
        if(k===2)return;
        const [ox,oy,unit]=k===1?[43,154,42]:[92,122,57];
        const a=(x-ox)/unit-1,b=(oy-y)/unit-1,u=k===1?4:-1;
        // At the common endpoint either handle can be grabbed. Use the
        // dominant motion while the two hit regions still intersect.
        const horizontal=hit==="joint"?Math.abs(a)>=Math.abs(b):hit==="t";
        paint({1:Math.round(20*(horizontal?a/(u-1):b/(1/u-1)))});
      });
    },
    update(art,[k,n]){
      const x=[-1,4,1][k],u=n/20;
      const t1=1+u*(x-1),s1=1+u*(1/x-1),equal=x===1||n===0||n===20;
      const num=x=>String(+x.toFixed(6)).replace("-","−");
      // On the positive chart use a larger initial ratio. The two lifts may
      // approach arbitrarily closely, so the numeric test remains independent
      // of the stroke width. Never move a representative off its exact line.
      const [ox,oy,unit]=k===1?[43,154,42]:[92,122,57];
      const X=a=>ox+a*unit,Y=b=>oy-b*unit;
      const pos=(x,y)=>[X(x),Y(y)];
      const a=pos(t1,1),b=pos(1,s1),o=pos(0,0);
      const through=(p,q,style)=>{
        const bound=(dx,dy)=>Math.min(dx?(dx>0?220-ox:ox-12)/Math.abs(dx):1e4,
          dy?(dy>0?oy-26:196-oy)/Math.abs(dy):1e4);
        const low=-bound(-p,-q)/unit,hi=bound(p,q)/unit;
        return line("M"+pos(p*low,q*low).join(" ")+"L"+pos(p*hi,q*hi).join(" "),style);
      };
      let g=line("M12 "+oy+"H223m-5-4 5 4-5 4M"+ox+" 198V20m-4 6 4-6 4 6","axes");
      g+=text(235,oy+5,"x","axis")+text(ox,10,"y","axis");
      g+=line("M13 "+Y(1)+"H219","chart-one");
      g+=line("M"+X(1)+" 15V199","chart-two");
      if(equal)g+=through(t1,1,"shared-ray");
      else g+=through(t1,1,"ray-a")+through(1,s1,"ray-b");
      g+=circ(...o,3.1,"center-dot");
      g+=text(ox+(t1<0?-15:15),oy+20,"O","axis");
      const clear=(p,q)=>Math.hypot(p[0]-q[0],p[1]-q[1]);
      const near=clear(a,b)<17&&!equal;
      g+=circ(...a,near?3.7:5.7,"real-lift")+circ(...b,near?5.5:8,"open-dot no-fill");
      if(k!==2){
        const dx=Math.min(X(x),X(1)),dy=Math.min(Y(1/x),Y(1));
        g+='<rect data-hit="t" x="'+(dx-13)+'" y="'+(Y(1)-13)+'" width="'+(26+Math.abs(X(x)-X(1)))+'" height="26"/>';
        g+='<rect data-hit="s" x="'+(X(1)-13)+'" y="'+(dy-13)+'" width="26" height="'+(26+Math.abs(Y(1/x)-Y(1)))+'"/>';
        g+='<rect data-hit="joint" x="'+(X(1)-13)+'" y="'+(Y(1)-13)+'" width="26" height="26"/>';
      }
      // HTML keeps the two readouts in normal flow at every viewport and
      // text size. Only the geometry uses the SVG coordinate system.
      const vector=(side,label,guide,value)=>
        '<div class="chart-item '+side+'"><div class="chart-key"><i aria-hidden="true"></i>'+
        uiLabel(label)+'</div><div class="chart-coord">'+formula(value)+'</div>'+
        '<div class="chart-guide">'+formula(guide)+'</div></div>';
      const product=num(t1*s1);
      const statement=equal?t("同一个射影点","Same point"):t("两个射影点","Distinct points");
      const alt=t("连接实心点、空圈与原点 O。","Lines joining the dot and the ring to the origin.");
      art.innerHTML='<svg viewBox="0 -6 248 215" role="img" aria-label="'+alt+'">'+g+'</svg>'+
        '<div class="chart-keyset">'+vector("first",t("t 坐标卡","t-chart"),"y = 1","["+num(t1)+" : 1]")+
        vector("second",t("s 坐标卡","s-chart"),"x = 1","[1 : "+num(s1)+"]")+'</div>'+
        '<div class="chart-test '+(equal?'agrees':'differs')+'">'+formula("ts = "+product+(equal?"":" ≠ 1"))+
        '<strong>'+statement+'</strong></div>';
      for(const el of art.parentElement.querySelectorAll("[data-pick]"))el.setAttribute("aria-pressed",String(20-10*Number(el.dataset.pick)===n));
      const note=k===2?t("两条坐标线相交于 (1, 1)，它代表基点 [1:1]。改变 u，这个点始终不动。","The basepoint [1:1] is where the two coordinate lines meet. It remains fixed as u varies."):
        n===20?t("实心点给出 (t, 1)，空圈给出 (1, s)。它们在同一条过 O 的直线上，所以代表同一个射影点。沿虚线拖动实心点或空圈，看两条直线如何分开。","The dot represents (t, 1), the ring represents (1, s). They lie on a line through O and give the same projective point. Drag either mark along its dashed line and watch the two lines separate."):
        n===0?t("两种收缩都回到了 [1:1]。两端相合还不够。要粘成同一条路，中间每一刻也得相合。","Both contractions end at [1:1]. To glue them into one path we would need agreement throughout, not just at the endpoints."):
        k===0&&n===10?t("两个坐标同时变成 0。实心点在纵轴上，空圈在横轴上。两条轴代表不同的射影点 0 和 ∞。","Both coordinates reach zero. The dot is on the vertical axis, the ring on the horizontal axis. These axes represent distinct projective points, 0 and ∞."):
        k===1?t("两个坐标都保持正值，乘积却大于 1。因此两条过原点的直线分开了，两个向量也就代表不同的射影点。","Both coordinates remain positive but their product exceeds 1. The lines through the origin separate and the vectors represent distinct projective points."):
        t("实心点沿 y = 1 走，空圈沿 x = 1 走。把它们分别和原点 O 连起来，得到了两条直线。此刻两张坐标卡给出了不同的射影点。","One point moves along y = 1 and the other along x = 1. Join each to O. The lines differ, so the charts no longer agree.");
      return {outputs:[num(u)],note,description:["["+num(t1)+":1] "+(equal?"=":"≠")+" [1:"+num(s1)+"]"]};
    }
  };
}

/* A map of schemes visualized on its real locus. The vertical coordinate
   in the first plot is the input y, so a slice x = a really is the fiber. */
export function fiberPlate(t){
  const labels=[t("只留 +1","Only +1"),t("保留两根","Both roots"),t("两根都删","Neither")];
  const probes=["1/4","1","9/4"];
  return {
    title:t("开集漏掉的 1 能怎样补上？","How can we fill the gap at 1?"),
    types:labels,range:[[0,2],[0,2]],start:[1,1],
    frame(){
      return '<div class="plate-head"><span>'+this.title+'</span></div>'+
        '<div class="geo-options" role="group" aria-label="'+t("调整 V 的定义域","Change the domain of V")+'">'+
        labels.map((x,i)=>'<button type="button" data-geo-case="'+i+'">'+uiLabel(x)+'</button>').join("")+'</div>'+
        '<div class="geo-art fiber-art"></div>'+
        '<div class="geo-quick" role="group" aria-label="'+t("选取纤维","Select a fiber")+'">'+
        probes.map((x,i)=>'<button type="button" data-pick="'+i+'">'+formula("x = "+x)+'</button>').join("")+'</div>'+
        '<div class="fiber-test"></div><figcaption aria-live="polite"></figcaption>';
    },
    pick(i,s){s[1]=i;},
    change(i,s){s[0]=i;s[1]=1;},
    update(art,[k,path]){
      const figure=art.parentElement;
      const b=path===1,px=r=>78+96*r*r,py=r=>103-52*r;
      const r=[.5,1,1.5][path],x=px(r);
      let g=text(30,33,"V(ℝ)","symbol set")+text(236,96,"x = y²","symbol");
      g+=line("M30 103H326M78 193V17m-4 6 4-6 4 6","guide axes");
      g+=text(62,20,"y","symbol")+text(65,121,"0","axis");
      // A quadratic Bézier is the exact parabola through y = ±13/8.
      g+=line("M331.5 18.5Q-175.5 103 331.5 187.5","parabola");
      g+=circ(78,103,5,"open-dot")+line("M75 100l6 6m-6 0 6-6","crossed");
      for(const d of [-1,1]){
        const y=py(d);
        g+=line("M78 "+y+"H165","hairline")+text(61,y+5,d>0?"+1":"−1","axis");
      }
      for(const p of [0,1,2]){
        const z=px((p+1)/2);
        g+=line("M"+z+" 17V301",p===path?"slice":"hairline");
      }
      const present=d=>k===1||k===0&&d>0;
      for(const d of [-1,1]){
        const y=py(d);
        g+=circ(px(1),y,5.7,present(d)?"real-lift":"open-dot");
        if(!b)g+=circ(x,py(d*r),5.25,"real-lift");
        if(!b||present(d))g+=circ(x,py(d*r),8.5,"probe-ring");
        const word=(d>0?"+":"−")+["½","1","3/2"][path];
        if(path===2)g+=text(x-16,py(d*r)+(d>0?-4:14),word,"projection-label","end");
        else if(b)g+=text(x+18,y+(d>0?11:-3),present(d)?word:t("删去 ","omit ")+word,present(d)?"projection-label":"omitted","start");
        else g+=text(x+12,py(d*r)+5,word,"projection-label","start");
      }
      g+=line("M18 202H342","hairline");
      for(const [name,y] of [["U",222],["X",303]]){
        g+=text(29,y+6,name,"symbol set");
        g+=line("M49 "+y+"H337m-5-3 5 3-5 3",name==="X"?"base-axis":"open-axis");
        if(name==="U")g+=circ(174,y,5.8,"open-dot");
        if(!b||name==="X")g+=circ(x,y,5.8,name==="X"?"base-dot":"real-lift");
      }
      // Point-set quotient on real points. At x=1 the two points in V
      // have no common image in U. Split the two markers vertically only
      // at that abscissa. Nearby fibers already glue to a singleton.
      g+=text(23,268,t("粘合","Glued"),"tiny");
      g+=line(k===1?"M49 262H167M181 262H337":"M49 262H337","base-axis");
      if(k===1){
        for(const d of [-1,1]){
          const y=262-d*13;
          g+=circ(174,y,5.4,"real-lift")+text(186,y+5,d===1?"+1":"−1","projection-label","start");
        }
      }else if(k===2)g+=circ(174,262,5.8,"open-dot");
      if(!b||k===0)g+=circ(x,262,5.8,"real-lift");
      g+=line("M"+(x-3)+" 284l3 5 3-5","probe-chevron");
      g+=text(77,326,"0","axis");
      for(const [j,name] of probes.entries()){
        g+=text(px((j+1)/2),326,name,j===path?"projection-label":"axis");
      }
      g+=text(338,323,"x","symbol");
      art.innerHTML=picture(t("从实点的抛物线向下看，依次是开集、粘合所得的点和目标直线。","Read down from the real parabola to the open set, the glued points and the target line."),335,g);
      for(const el of figure.querySelectorAll("[data-pick]"))el.setAttribute("aria-pressed",String(+el.dataset.pick===path));
      const mark=(ok,name)=>'<span class="'+(ok?"holds":"fails")+'">'+(ok?"✓ ":"× ")+name+'</span>';
      const status=at(figure,".fiber-test");
      status.innerHTML=mark(k!==2,t("Nisnevich 覆盖","Nisnevich cover"))+mark(k===0,t("区分方块","Distinguished square"));
      const explanation=[
        t("删去 −1 后，V 中的 +1 恰好补上 U 的缺口。粘合所得的点与 X 上的点一一对应。","Removing −1 leaves +1 to fill the gap in U. The glued points now correspond one to one with the points of X."),
        t("在 1 上方，U 没有点能把两个根认在一起。沿交叠粘合后，两个绿点都留下了，X 上却只有一个红点。","Over 1 there is no point in U to identify the two roots. Both green points survive gluing, but X has just one red point."),
        t("两个根都删去以后，U 的缺口原样留下。两个态射仍然平展，合起来却漏掉了 1。","With both roots removed the gap in U survives. The maps are still étale but together they miss 1.")
      ][k];
      return {
        note:b?explanation:t("这里 U 已经有一个点。V 中的两个原像都与它粘在一起，只剩一个绿点。对照 x = 1 处的缺口。","There is a point in U here. Both lifts in V glue to that point, leaving a single green dot. Compare the gap at x = 1."),
        description:["x = "+probes[path],status.textContent]
      };
    }
  };
}
