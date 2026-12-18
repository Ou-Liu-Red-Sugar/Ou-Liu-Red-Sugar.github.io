import { svgMath, watchFigures } from "./math-labels.js";
import {commonFixed, diagonalQuotient, doubleCosets, fanoGroup, fanoPoints, firstTerm, market, pairing,
  s3Labels, tangent, truncatedTimesSquare} from "./proof-models.mjs";

const ns="http://www.w3.org/2000/svg";
const ok="var(--bp-good)", bad="var(--bp-break)", blue="var(--bp-cool)";
const rule="var(--bp-guide)",ink="var(--ink)";
const zh=document.body.dataset.lang==="zh";
const local=(cn,en)=>zh?cn:en;

function plot(root,height) {
  const svg=document.createElementNS(ns,"svg");
  svg.setAttribute("viewBox","0 0 400 "+height);
  root.replaceChildren(svg);
  const add=(name,attrs)=>{
    const node=document.createElementNS(ns,name);
    for (const [prop,value] of Object.entries(attrs)) node.setAttribute(prop,value);
    svg.append(node);
    return node;
  };
  const text=(x,y,value,fill=ink,size=15,anchor="middle")=>{
    const el=add("text",{x,y,fill,"font-size":size,"font-family":"var(--sans)","text-anchor":anchor});
    el.textContent=value;
    return el;
  };
  const circle=(cx,cy,r,fill,stroke="none")=>add("circle",{cx,cy,r,fill,stroke,"stroke-width":1.5});
  const line=(d,stroke=rule,width=1,trace=false)=>{
    const el=add("path",{d,stroke,fill:"none","stroke-width":width,"stroke-linecap":"round","stroke-linejoin":"round"});
    if(trace){el.setAttribute("pathLength","1");el.classList.add("bp-flow");}
    return el;
  };
  return {text,circle,line,add};
}

function prediction(root,index,output) {
  const theta=[.25,.5,1][index], drift=theta/4;
  const {text,line,circle}=plot(root,126);
  const signed=v=>(v>0?"+":"−")+Math.abs(v);
  // W_{i-1}=1, step = +/-1/2. Both products include the same drift.
  const top=39-drift*70, bottom=top+70, mean=(top+bottom)/2;
  line("M18 74H382").setAttribute("stroke-dasharray","3 5");
  line("M204 7V119");
  text(154,15,"HΔW",ink,16);
  text(38,62,local("上一步","Start"),ink,14);
  for(const [sign,end] of [[1,top],[-1,bottom]]){
    line("M38 74L204 "+end+"L349 "+mean,blue,2.3,true);
    circle(204,end,4,blue);
    text(112,sign===1?top+5:bottom+12,sign===1?"+½":"−½",blue);
    text(213,sign===1?end-5:end+14,signed(sign*.5+drift),blue,15,"start");
  }
  circle(38,74,4,ink);circle(349,74,3,rule);
  line("M349 74V"+mean,bad,3);
  circle(349,mean,5,bad);text(349,mean-12,"+"+drift,bad,16);
  text(349,99,local("均值","Mean"),bad,14);
  output.textContent=String(drift);
}

function shift(root,index) {
  const m=index+1,{text,line,add}=plot(root,181);
  const at=i=>67+52*i,last=6;
  text(24,39,"W",blue,18);text(24,123,"W",ink,18);text(24,173,"V",bad,18);
  // Follow a basis vector from the top row to its target. Start the
  // entering vectors below the free slots, with no crossing arrows.
  for(let i=0;i<last;i++){
    const x=at(i),target=at(i+m);
    const slot=(y,colour,fill)=>add("rect",{x:x-19,y,rx:5,width:38,height:36,fill,stroke:colour,"stroke-width":1.1});
    slot(15,blue,"var(--bp-wash)");
    slot(100,i<m?bad:blue,i<m?"var(--bp-shade)":"var(--bp-wash)");
    text(x,39,"e"+i,blue,17);
    text(x,123,"e"+i,i<m?bad:blue,17);
    if(i+m<last){
      line("M"+x+" 56C"+[x,76,target,76,target,94],blue,2,true);
      line("M"+target+" 94l-4 -6m4 6l4 -6",blue,1.8);
    } else {
      // The remaining images are off the right edge of the window.
      const end=92-9*(i+m-last);
      line("M"+x+" 56C"+[x,71,350,end-12,377,end],blue,1.4).setAttribute("stroke-dasharray","3 5");
    }
    if(i<m) {
      text(x,173,"v"+(i+1),bad,17);
      line("M"+x+" 155v-15m-4 6 4 -6 4 6",bad,1.9,true);
    }
  }
  for(const y of [39,123])text(374,y,"⋯",blue,18);
}

// A single sphere, with a second view looking straight at the same
// tangent plane. The camera moves neither the pole nor the equator.
// On p=(sin t,0,cos t), u has length cos t and v stays fixed.
function makeTangentView(root) {
  const {text,circle,line,add}=plot(root,200);
  const radius=64,cx=96,cy=101;
  const front=[.64,.56,Math.sqrt(1-.64**2-.56**2)];
  const inclination=Math.hypot(front[0],front[1]);
  const right=[front[1]/inclination,-front[0]/inclination,0];
  const down=[-right[1]*front[2],right[0]*front[2],-inclination];
  const dot=(p,q)=>p[0]*q[0]+p[1]*q[1]+p[2]*q[2];
  const project=p=>[cx+radius*dot(p,right),cy+radius*dot(p,down)];
  const sum=(a,b,k=1)=>a.map((v,i)=>v+k*b[i]);
  const meridian=t=>[Math.sin(t),0,Math.cos(t)];
  function curve(fn,color=rule,width=.83) {
    let d="",draw=false;
    for(let i=0;i<=96;i++){
      const p=fn(i/96);
      if(dot(p,front)<-.001){draw=false;continue;}
      d+=(draw?"L":"M")+project(p);draw=true;
    }
    return line(d,color,width);
  }
  text(cx,15,local("球面上的投影","On the sphere"),ink,16);
  text(303,15,local("正对切平面看","Tangent plane"),ink,16);
  line("M204 26V175",rule).setAttribute("stroke-dasharray","3 5");
  circle(cx,cy,radius,"var(--bp-wash)",rule);
  const polar=(a,b)=>[Math.sin(a)*Math.cos(b),Math.sin(a)*Math.sin(b),Math.cos(a)];
  for(let j=1;j<8;j++)curve(t=>polar(j*Math.PI/8,t*Math.PI*2),rule,j===4?1.5:.7);
  for(let j=0;j<12;j++)curve(t=>polar(t*Math.PI,j*Math.PI/6));
  curve(t=>meridian(t*Math.PI/2),ink,1.4).setAttribute("stroke-dasharray","2 4");
  for(const t of [0,Math.PI/2])circle(...project(meridian(t)),3,"var(--paper)",ink);
  const plane=line("",ok,1.1);
  plane.setAttribute("fill","var(--paper)");plane.setAttribute("fill-opacity",".84");
  const patch=line("",ok,1);
  patch.setAttribute("fill","var(--bp-good)");patch.setAttribute("fill-opacity",".10");
  // The right square is the original unit square. Its changing area is
  // the absolute determinant of the two projected fields with p.
  const a=265,b=133,w=78;
  line("M"+[a,b]+"v-"+w+"h"+w+"v"+w+"Z",rule,1.5).setAttribute("stroke-dasharray","4 4");
  const area=add("rect",{x:a,y:b-w,height:w,fill:"var(--bp-wash)",stroke:rule});
  function arrow(color,width){
    const path=line("",color,width);
    return (x,y,X,Y)=>{
      const d=Math.hypot(X-x,Y-y),h=Math.min(6,d*.48);
      if(d<.6){path.setAttribute("d","");return;}
      const u=(X-x)*h/d,v=(Y-y)*h/d;
      path.setAttribute("d","M"+[x,y]+"L"+[X,Y]+"l"+[-u-v*.59,-v+u*.59]+"M"+[X,Y]+"l"+[-u+v*.59,-v-u*.59]);
    };
  }
  const blueArrow=arrow(blue,2.8),greenArrow=arrow(ok,2.8),faceArrow=arrow(blue,3.1);
  arrow(ok,3.1)(a,b,a,b-w);
  text(a-15,b-w/2+4,"v",ok,18);
  const uLabel=add("g",{}),collapse=add("g",{opacity:0});
  uLabel.append(text(a+w/2,b+22,"u",blue,18));
  collapse.append(text(a+w/2,b+22,"u = 0",bad,17));
  const point=circle(cx,cy,4,ink,"var(--paper)");
  circle(a,b,4,ink,"var(--paper)");
  const pin=add("circle",{r:8,fill:"none",stroke:bad,"stroke-width":2});
  let frame=0,angle=0;
  function render(t) {
    angle=t;
    const p=meridian(t),x=[p[2],0,-p[0]],y=[0,1,0];
    const corner=(i,j)=>project(sum(sum(p,x,i),y,j));
    const path=(a,b)=>"M"+[corner(a,a),corner(b,a),corner(b,b),corner(a,b)].join("L")+"Z";
    plane.setAttribute("d",path(-.29,.77));patch.setAttribute("d",path(-.29,.77));
    const P=project(p);
    blueArrow(...P,...project(sum(p,tangent(p,0),.63)));
    greenArrow(...P,...project(sum(p,tangent(p,1),.63)));
    for(const dot of [point,pin]) {
      dot.setAttribute("cx",P[0]);dot.setAttribute("cy",P[1]);
    }
    const len=Math.max(0,w*Math.cos(t));
    area.setAttribute("width",len);
    faceArrow(a,b,a+len,b);
    const vanished=len<.65;
    uLabel.setAttribute("opacity",vanished?"0":"1");
    for(const node of [pin,collapse])node.setAttribute("opacity",vanished?"1":"0");
  }
  return (index,animate=true)=>{
    const start=angle,end=[0,Math.PI/3,Math.PI/2][index];
    cancelAnimationFrame(frame);
    if (!animate || matchMedia("(prefers-reduced-motion: reduce)").matches || start===end) {
      render(end);
      return;
    }
    const then=performance.now();
    function tick(now) {
      const u=Math.max(0,Math.min(1,(now-then)/1050));
      render(start+(end-start)*u*u*(3-2*u));
      if(u<1)frame=requestAnimationFrame(tick);
    }
    frame=requestAnimationFrame(tick);
  };
}

function point(root,index) {
  const {text,line,circle,add}=plot(root,145);
  const L=index?173:61, R=226, name=index?"J":"I";
  // Keep both supports fixed. The same open subinterval selects sections in both rows.
  add("rect",{x:L,y:24,width:R-L,height:103,rx:3,fill:"var(--bp-wash)"});
  for(const x of [L,R])line("M"+x+" 26V127",ok,1.3).setAttribute("stroke-dasharray","4 3");
  text((L+R)/2,17,name,ok,17);
  for(const y of [52,109])line("M14 "+y+"H270",rule,1.4);
  line("M33 52H255",blue,4.4);
  for(const x of [33,144,255])circle(x,52,4.6,blue,"var(--paper)");
  for(const [x,s] of [[33,"−1/n"],[144,"0"],[255,"1/n"]])text(x,39,s,ink,15);
  circle(144,109,5,bad);
  text(144,136,"0",bad,15);
  text(332,58,"Fₙ("+name+") = 𝕊",blue,19);
  text(332,115,index?"δ(J) = 0":"δ(I) = 𝕊",bad,19);
}

// The Fano plane. The three side midpoints form the seventh line,
// drawn as a circle. Points are masks and lines are dual masks.
const orders=[1,2,3,4,7];
let group;
function fano(root,index,value,element) {
  group??=fanoGroup();
  const joint=index===orders.length;
  const which=joint?null:element??group.findIndex(g=>g.order===orders[index]);
  const elements=joint?group.filter(g=>g.image[1]===1):[group[which]];
  const fixed=commonFixed(elements);
  const {text,line,circle}=plot(root,173);
  const triangle=(x,side)=>{
    const d=71,top=10,bottom=top+d*Math.sqrt(3),half=(top+bottom)/2;
    const v=[null,[x,top],[x-d,bottom],[x-d/2,half],[x+d,bottom],[x+d/2,half],[x,bottom],[x,(top+bottom*2)/3]];
    const draw=(form,highlight)=>{
      const stroke=highlight?bad:rule, width=highlight?3.3:1.55;
      if (form===7) {
        const ring=circle(...v[7],bottom-v[7][1],"none",stroke);
        ring.setAttribute("stroke-width",width);
        return;
      }
      const indices=fanoPoints.filter(p=>!pairing(form,p));
      // Each straight line has a vertex as its first endpoint. Pick
      // the two furthest incidences so the middle dot stays collinear.
      const longest=indices.flatMap(a=>indices.map(b=>[a,b,Math.hypot(v[a][0]-v[b][0],v[a][1]-v[b][1])])).sort((a,b)=>b[2]-a[2])[0];
      line("M"+v[longest[0]]+"L"+v[longest[1]],stroke,width,highlight);
    };
    for(const a of fanoPoints)draw(a,false);
    if(side==="lines")for(const a of fixed.lines)draw(a,true);
    for(const i of fanoPoints) {
      const selected=side==="points"&&fixed.points.includes(i);
      circle(...v[i],selected?7.6:3.6,selected?ok:side==="lines"?ink:blue,"var(--paper)");
      if(selected)circle(...v[i],2.25,"var(--paper)");
    }
    const label=side==="points" ? (joint?local("共同不动点","Common fixed points"):local("不动点","Fixed points")) :
      (joint?local("共同不变直线","Common fixed lines"):local("不变直线","Fixed lines"));
    text(x,161,label+" · "+fixed[side].length,side==="points"?ok:bad,15);
  };
  triangle(98,"points");
  triangle(302,"lines");
  line("M200 10V158").setAttribute("stroke-dasharray","3 5");
  const selector=root.parentNode.querySelector(".bp-enumerate");
  const slider=selector.querySelector("input");
  if(!joint)slider.value=String(which+1);
  slider.disabled=joint;
  selector.querySelector("output").textContent=joint?local(elements.length+" 个元素",elements.length+" elements"):(which+1)+" / "+group.length;
  slider.setAttribute("aria-valuetext",joint
    ? local("固定 e₁ 的 "+elements.length+" 个群元素","All "+elements.length+" elements fixing e₁")
    : local("第 "+(which+1)+" 个，阶为 "+group[which].order,"Element "+(which+1)+", order "+group[which].order));
}

function flat(root,index) {
  const n=[1,2,3,5][index],images=truncatedTimesSquare(n),{line,text,circle}=plot(root,133);
  const x=i=>170+(i-(n-1)/2)*68,zero=361;
  const basis=i=>i===0?"1":i===1?"t":"t^"+i;
  line("M327 13V119").setAttribute("stroke-dasharray","3 5");
  text(zero,23,local("零向量","Zero"),bad,15);
  for (const [i,target] of images.entries()) {
    const lost=target===null;
    const to=lost?zero:x(target),color=lost?bad:blue;
    line("M"+x(i)+" 39C"+[x(i),64,to,60,to,87],color,2.2,true);
    line("M"+to+" 87l-3 -5m3 5l3 -5",color,1.8);
    text(x(i),24,basis(i),color,17);
    circle(x(i),36,4.1,color);
    circle(x(i),95,4.1,i<2?"var(--paper)":blue,i<2?rule:blue);
    text(x(i),120,basis(i),i<2?ink:blue,17);
  }
  circle(zero,95,5,bad);
  text(zero,120,"0",bad,17);
}

function cech(root,index) {
  const m=index+1,{line,circle,text}=plot(root,128);
  const step=36,x=i=>200+(i+m)*step;
  line("M12 65H388");
  line("M12 65H"+x(-2*m),blue,4,true);
  line("M388 65H"+x(0),ok,4,true);
  line("M"+(x(-2*m)+step/2)+" 44V35H"+(x(0)-step/2)+"V44",rule,1.6);
  text(14,22,local("V 能改","From V"),blue,15,"start");
  text(386,22,local("U 能改","From U"),ok,15,"end");
  text(200,22,"t^"+(-m),bad,17);
  line("M200 31V55",bad,1.7,true);
  for(let i=-m-5;i<=-m+5;i++) {
    const color=i===-m?bad:i<=-2*m?blue:i>=0?ok:rule;
    circle(x(i),65,i===-m?6.2:4.4,color,"var(--paper)");
    text(x(i),89,String(i).replace("-","−"),i===-m?bad:ink,14);
  }
  text(15,117,"t^-2mk[t^-1]",blue,16,"start");
  text(385,117,"k[t]",ok,16,"end");
  text(200,117,local((2*m-1)+" 项消不掉",(2*m-1)+(m===1?" survives":" survive")),bad,14);
}

function braid(root,index) {
  const {line,circle,text}=plot(root,151);
  const colors=[blue,ok],factor=["2","i","−1"][index],total=["4","−1","1"][index];
  const y=[15,83];
  for (let i=0;i<3;i++) {
    const x=32+168*i;
    line("M"+x+" 7V97",rule).setAttribute("stroke-dasharray","2 5");
    text(x,117,["1",factor,total][i],i===2?(index===2?ok:bad):ink,18);
  }
  for(let i=0;i<2;i++) {
    const start=32+i*168, end=start+168;
    const path=j=>"M"+[start,y[j]]+"C"+[start+95,y[j],end-95,y[1-j],end,y[1-j]];
    // Both crossings are positive, so the upper incoming strand
    // passes over the other one each time, alternating colors.
    line(path(1),colors[1-i],4.2,true);
    line(path(0),"var(--paper)",12);
    line(path(0),colors[i],4.2,true);
    text(start+84,113,"× "+factor,ink,15);
    line("M"+(start+22)+" 123h124l-6 -3m6 3l-6 3",rule,1.5);
  }
  for(let i=0;i<3;i++)for(let j=0;j<2;j++)circle(32+168*i,y[j],5.5,colors[(i+j)%2]);
  const verdict=index===2?local("次序和系数都复原","Order and coefficient restored"):
    local("次序复原，系数变成 "+total,"Order restored, coefficient "+total);
  text(200,146,verdict,index===2?ok:bad,15);
}

function tower(root,index) {
  const all=index===4, m=Math.min(4,index+1), {line,text,add}=plot(root,143);
  const {x,bits,modulus}=firstTerm(m);
  const X=i=>364-43*i;
  text(24,41,"…",ink,19);
  for(let i=0;i<8;i++){
    const known=i<bits.length,color=known?(!all && i>=bits.length-2?bad:blue):rule;
    const rect=add("rect",{x:X(i)-17,y:14,rx:5,width:34,height:37,stroke:color,fill:known?"var(--bp-wash)":"transparent","stroke-width":1.3});
    if(!known)rect.setAttribute("stroke-dasharray","3 4");
    text(X(i),39,known?bits.at(-i-1):"·",known?color:ink,19);
  }
  line("M"+(all?11:X(bits.length-1)-16)+" 58v6H380v-6",all?blue:bad,1.9,true);
  if(all){
    text(200,91,"4^m | 3x0 + 1 for all m",blue,18);
    text(200,128,"3x0 + 1 = 0 ⇒ x0 = −1/3 ∉ ℤ",bad,19);
  } else {
    text(200,91,"x0 = "+x+" + "+modulus+" x"+2*m,ink,19);
    text(200,127,modulus+" | 3x0 + 1",blue,19);
  }
}

function pullback(root,index) {
  const components=doubleCosets(index);
  const {line,circle,text,add}=plot(root,139);
  const x=j=>45+j*62;
  let k=0;
  components.forEach((orbit,i)=>{
    const color=i===0?ok:bad;
    const a=x(k)-28,width=orbit.length*62-6;
    const rect=add("rect",{x:a,y:13,rx:9,width,height:67,stroke:color,fill:i?"var(--bp-shade)":"var(--bp-wash)","stroke-width":1.35});
    if (i) rect.setAttribute("stroke-dasharray","4 3");
    orbit.forEach((s,j)=>{
      if(j)line("M"+x(k-1)+" 34H"+x(k),color,1.7,true);
      circle(x(k),34,s===0?7:5,s===0?color:"var(--paper)",color).setAttribute("stroke-width",2);
      text(x(k),65,s3Labels[s],color,16);
      k++;
    });
    const mid=a+width/2;
    line("M"+mid+" 81v15",color,1.2);
    text(mid,117,i===0?local("含 1 的分支","Contains 1"):local("漏掉","Missed"),color,14.5);
  });
}

function spike(root,index) {
  const n=[4,16,64,256][index],{line,circle,text}=plot(root,179);
  // Three illustrative locations on the left. The values on the right
  // integrate over all U, not just these three samples.
  const start=10,w=176,at=start+w/2;
  text(at,17,local("固定在 1/2","Fix time at 1/2"),blue,15);
  line("M"+at+" 25V164",blue,1.5).setAttribute("stroke-dasharray","3 4");
  for(const [i,u] of [.32,.53,.68].entries()){
    const y=63+i*49,x=start+u*w;
    line("M"+start+" "+y+"h"+w,rule,1);
    line("M"+start+" "+y+"H"+(x-w/n)+"L"+[x,y-33]+"L"+[x+w/n,y]+"H"+(start+w),ink,1.7,true);
    circle(x,y-33,4.5,bad);
    circle(at,y-33*Math.max(0,1-n*Math.abs(.5-u)),4.6,blue,"var(--paper)");
  }
  line("M201 6V174").setAttribute("stroke-dasharray","2 5");
  for(const [row,label,v,display,color] of [[0,"sup E|Zn(t)|²",12/n,["3","3/4","3/16","3/64"][index],blue],[1,"E sup|Zn(t)|²",9,"9",bad]]) {
    const y=71+row*86;
    text(218,y-51,row?local("逐条找峰顶","Peak of each path"):local("先固定时刻","Same time for all"),color,15,"start");
    text(218,y-16,label,color,16,"start");
    text(390,y-16,display,color,17,"end");
    line("M219 "+y+"H388",rule,6);
    line("M219 "+y+"h"+169*v/9,color,6,true);
  }
}

function third(root,index) {
  const {prices,weights,call,line:hedge,value}=market((index+1)/4);
  const {line,text,circle}=plot(root,183);
  const X=s=>34+6.6*(s-80),y=v=>100-2.6*v;
  line("M22 100H380");
  // Abscissae preserve 80 : 100 : 130 spacing. Weights are shown under
  // the terminal stock values, with the middle-state shortfall in red.
  const points=prices.map((p,i)=>[X(p),y(call[i])]);
  line("M"+points.join("L"),ok,3.2,true);
  line("M"+points[0]+"L"+points[2],blue,2.2).setAttribute("stroke-dasharray","5 4");
  line("M"+X(100)+" 100V"+y(hedge[1]),bad,2.4,true);
  circle(X(100),y(hedge[1]),4,blue);
  text(X(100)-7,94,"12",bad,15,"end");
  prices.forEach((s,i)=>{
    circle(...points[i],4.8,ok,"var(--paper)");
    text(X(s),122,String(s),ink,15);
    text(X(s),146,Math.round(100*weights[i])+"%",blue,15);
  });
  const weight=Math.round(100*weights[2]);
  line("M22 15H49",blue,2.2).setAttribute("stroke-dasharray","5 4");
  text(56,20,local("组合","Portfolio"),blue,15,"start");
  line("M139 15H166",ok,3);
  text(173,20,local("期权","Call"),ok,15,"start");
  text(367,13,"30",ok,15);
  text(200,174,"V0 = 30 × "+weight+"% = "+Math.round(value),ok,19);
}

function reflexive(root,index) {
  const n=[2,3,4][index], chains=diagonalQuotient(n);
  const {line,circle,text,add}=plot(root,166);
  const span=102, step=span/(n-1);
  const gx=i=>44+i*step, gy=j=>36+j*step;
  text(95,16,local("乘积图式 B × B","Product grid B × B"),ink,14.5);
  for (let i=0;i<n;i++) {
    text(gx(i),158,String(i),ink,13.5);
    text(22,gy(i)+5,String(i),ink,13.5);
  }
  for (const {diff,chain} of chains) {
    const main=diff===0, color=main?ok:bad;
    for (let k=0;k<chain.length-1;k++) {
      const [x1,y1]=chain[k], [x2,y2]=chain[k+1];
      const sx=gx(x1)+4, sy=gy(y1)+4, ex=gx(x2)-5, ey=gy(y2)-5;
      line("M"+[sx,sy]+"L"+[ex,ey],color,2.1,true);
      line("M"+(ex-5)+" "+ey+"L"+ex+" "+ey+"L"+ex+" "+(ey-5),color,1.7);
    }
    for (const [b1,b2] of chain) {
      if (chain.length===1) {
        add("circle",{cx:gx(b1),cy:gy(b2),r:9,fill:"none",stroke:bad,"stroke-width":1.2,"stroke-dasharray":"3 2"});
      }
      circle(gx(b1),gy(b2),4.6,main?ok:"var(--paper)",color).setAttribute("stroke-width",2);
    }
  }
  line("M188 12V156").setAttribute("stroke-dasharray","2 5");
  const total=2*n-1;
  const rows=[
    [0,local("无共同截面","No common section"),total+local(" 条斜线"," diagonals"),total,bad],
    [1,local("补上截面 (Q × Q)","With section (Q × Q)"),local("1 个点","1 point"),1,ok]
  ];
  for (const [row,heading,readout,count,color] of rows) {
    const y=64+row*68;
    text(204,y-26,heading,color,14.5,"start");
    text(390,y-26,readout,color,15,"end");
    line("M204 "+(y-10)+"H388",rule,6);
    line("M204 "+(y-10)+"h"+(184*count/7),color,6,true);
  }
}

const illustrations={predictable:prediction,finite:shift,
  point,fano,flat,cech,braid,tower,pullback,spike,third,reflexive};
const openProof = new URLSearchParams(location.search).get("break")==="1";
for (const figure of document.querySelectorAll("figure[data-proof]")) {
  const key=figure.dataset.proof;
  const button=figure.querySelector(".bp-toggle");
  const examples=[...figure.querySelectorAll("[data-bp-index]")];
  const gap=figure.querySelector(".bp-gap");
  const last=figure.querySelector(".bp-final");
  const root=figure.querySelector(".bp-plot");
  const value=figure.querySelector("[data-bp-value]");
  const status=figure.querySelector(".bp-message");
  const view=key==="sphere"&&root.hasAttribute("data-bp-pole")?makeTangentView(root):null;
  const travel=figure.querySelector("[data-bp-travel]");
  if(view) {view(0,false);svgMath(root);}
  let current=Number(figure.dataset.initial||0), selected;
  function show(index,element) {
    selected=element;
    current=index;
    for(const [i,choice] of examples.entries())choice.setAttribute("aria-pressed",String(i===index));
    for(const el of gap.querySelectorAll("[data-bp-case]"))el.hidden=Number(el.dataset.bpCase)!==index;
    if(view) view(index);
    else illustrations[key](root,index,value,element);
    svgMath(root);
  }
  for(const [i,choice] of examples.entries())choice.addEventListener("click",()=>show(i));
  const slider=figure.querySelector(".bp-enumerate input");
  if(slider)slider.addEventListener("input",()=>{
    const which=slider.valueAsNumber-1;
    show(orders.indexOf(group[which].order),which);
  });
  const action=figure.querySelector(".bp-action");
  const failure=figure.querySelector(".bp-inference strong");
  function setAction(broken) {
    if(!action)return;
    action.textContent=broken?local("恢复假设","Restore"):local("看反例","See example");
    action.setAttribute("aria-label",broken?local("恢复假设","Restore the assumption"):
      local("撤去假设，看反例","See example without this assumption"));
    action.setAttribute("aria-expanded",String(broken));
  }
  if (action) {
    setAction(false);
    action.hidden=false;
    action.addEventListener("click",()=>button.click());
  }
  button.disabled=false;
  button.title=local("拨动开关，撤去或恢复这个假设","Switch the hypothesis off or on");
  button.addEventListener("click",()=>{
    const broken=gap.hidden;
    button.setAttribute("aria-checked",String(!broken));
    figure.dataset.broken=String(broken);
    setAction(broken);
    if (failure) failure.hidden=!broken;
    last.hidden=broken;
    gap.hidden=!broken;
    if(view) {
      if(broken) travel.append(root);
      else {
        last.before(root);
        view(0,false);
        current=Number(figure.dataset.initial);
        svgMath(root);
      }
    }
    if(broken)show(current,selected);
    status.textContent=broken?local("第二步失效，反例已展开。","Step two fails. The counterexample is open."):local("假设已恢复，三步推导都成立。","Hypothesis restored. All three steps hold.");
  });
  // A direct link from the counterexample index opens only its target.
  // Reading the same note normally starts with every hypothesis in place.
  if (openProof && location.hash === "#"+figure.id) button.click();
}
watchFigures("figure[data-proof]");
