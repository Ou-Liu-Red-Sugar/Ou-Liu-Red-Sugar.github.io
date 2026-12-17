import { motionIcon } from "./math-motion.js";
import {complex, origin, pathFor, appendSegment, permutation, cycleStr, covers, orders} from "./monodromy-model.mjs";

const TAU = Math.PI*2;
const cap = (n,lo=0,hi=1) => Math.min(hi,Math.max(lo,n));
const mix = (a,b,t) => a+(b-a)*t;
const ease = t => t*t*(3-2*t);
const between = (a,b,t) => [mix(a[0],b[0],t),mix(a[1],b[1],t)];
const distance = (a,b) => Math.hypot(a[0]-b[0],a[1]-b[1]);
const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
const trans = {'id':'id','(1 2)':'swap','(2 3)':'t23','(1 3)':'t13','(1 2 3)':'r123','(1 3 2)':'r132'};

class Plot {
  constructor(figure) {
    this.fig = figure;
    this.canvas = figure.querySelector('canvas');
    this.pen = this.canvas.getContext('2d');
    this.labels = Object.fromEntries([...figure.querySelectorAll('[data-label]')].map(el=>[el.dataset.label,el]));
    this.readings = Object.fromEntries([...figure.querySelectorAll('[data-read]')].map(el=>[el.dataset.read,el]));
    this.initial = figure.querySelector('.ml-initial');
    this.result = figure.querySelector('.ml-result');
    this.interacted = false;
    this.roots = [...figure.querySelectorAll('[data-ml-roots] button')];
    this.leaves = figure.querySelector('[data-ml-leaves]');
    this.number = figure.querySelector('[data-number]');
    this.zh = figure.dataset.mlLang === 'zh';
    this.kind = figure.dataset.mlKind;
    this.cubic = this.kind==='cubic';
    this.surface = this.kind==='surface';
    this.galois = this.kind==='galois';
    this.inkMode();
  }
  inkMode() {
    const style = getComputedStyle(this.fig);
    for (const name of ['ink','dim','mint','blue','gold','line','violet','bg']) {
      this[name==="line"?"gridColor":name] = style.getPropertyValue('--ml-'+name).trim();
    }
    this.colors = [this.blue, this.mint, this.gold, this.violet, '#968125', '#ad5c83'];
    this.font = getComputedStyle(this.fig).fontFamily;
    this.mesh = null;
  }
  resize() {
    const r = this.canvas.getBoundingClientRect();
    if (!r.width || !r.height) return;
    const scale = cap(devicePixelRatio || 1, 1.5, 3);
    this.w=r.width; this.h=r.height;
    this.canvas.width=Math.round(this.w*scale);
    this.canvas.height=Math.round(this.h*scale);
    this.pen.setTransform(this.canvas.width/this.w,0,0,this.canvas.height/this.h,0,0);
    this.pen.lineCap='round'; this.pen.lineJoin='round';
    this.small=this.w<420;
    this.size=cap(this.w/40,11,14);
    this.rad=cap(this.w/48,8,12);
    this.mesh=null;
  }
  text(zh,en) { return this.zh ? zh : en; }
  say(value) {
    // Keep the invitation visible during the automatic first pass. A reader
    // who acts on it gets the result at the same spot, until reset.
    if (this.initial.hidden!==this.interacted) this.initial.hidden=this.interacted;
    const line = this.interacted ? value : '';
    if (this.result.textContent!==line) this.result.textContent=line;
  }
  reading(key, value) {
    if (this.read!==key) {
      for(const [k,el] of Object.entries(this.readings)) el.hidden=k!==key;
      this.read=key;
    }
    if (value!=null && this.number) this.number.textContent=value;
  }
  clear() {
    this.pen.clearRect(0,0,this.w,this.h);
    this.used=new Set();
  }
  label(key,x,y) {
    const el=this.labels[key];
    if(!el) return;
    this.used.add(key);
    if(el.hidden) el.hidden=false;
    const left=x.toFixed(1)+'px', top=y.toFixed(1)+'px';
    if(el.style.left!==left) el.style.left=left;
    if(el.style.top!==top) el.style.top=top;
  }
  // Keyboard targets sit over the stable ends of the strands and quotient
  // lines. The moving dots on the canvas select the same indices.
  target(button,x,y,selected){
    const left=x.toFixed(1)+'px', top=y.toFixed(1)+'px';
    if(button.style.left!==left)button.style.left=left;
    if(button.style.top!==top)button.style.top=top;
    if(button.getAttribute('aria-pressed')!==String(selected))button.setAttribute('aria-pressed',String(selected));
  }
  end() {
    for(const [key,el] of Object.entries(this.labels)) if(!this.used.has(key)&&!el.hidden)el.hidden=true;
  }
  line(pts, color, thickness=1, opacity=1, dash=[], fill=false) {
    if(pts.length<2 || opacity<=0)return;
    const p=this.pen;
    p.save(); p.globalAlpha*=opacity; p.beginPath(); p.moveTo(...pts[0]);
    for(let i=1;i<pts.length;i++)p.lineTo(...pts[i]);
    if(fill) {p.closePath();p.fillStyle=color;p.fill();}
    else {p.lineWidth=thickness;p.strokeStyle=color;p.setLineDash(dash);p.stroke();}
    p.restore();
  }
  dot([x,y],r,fill,stroke=null,lw=1,alpha=1) {
    const p=this.pen; p.save();p.globalAlpha*=alpha;
    p.beginPath();p.arc(x,y,r,0,TAU);
    if(fill){p.fillStyle=fill;p.fill();}
    if(stroke){p.lineWidth=lw;p.strokeStyle=stroke;p.stroke();}
    p.restore();
  }
  write(s,[x,y],color=this.dim,size=this.size,align="center",weight=500) {
    const p=this.pen;p.save();p.font=weight+' '+size+'px '+this.font;
    p.textAlign=align;p.textBaseline='middle';p.fillStyle=color;p.fillText(s,x,y);p.restore();
  }
  head(a,b,color,size=6,alpha=1) {
    const angle=Math.atan2(b[1]-a[1],b[0]-a[0]);
    const q=t=>[b[0]-Math.cos(angle+t)*size,b[1]-Math.sin(angle+t)*size];
    this.line([q(.53),b,q(-.53)],color,2,alpha);
  }
  mark(pt,id,color=this.colors[id],radius=this.rad,alpha=1) {
    const p=this.pen; p.save();p.globalAlpha*=alpha;
    this.dot(pt,radius+4,color,null,0,.1);
    this.dot(pt,radius,color,this.bg,1.6);
    this.write(String(id+1),[pt[0],pt[1]+.4],this.bg,Math.max(10,radius*1.1),'center',700);
    p.restore();
  }
  handle(pt) {
    this.dot(pt,this.rad+4,this.ink,null,0,.09);
    this.dot(pt,this.rad+2,null,this.ink,.8,.46);
    this.dot(pt,this.rad*.77,this.ink,this.bg,1.75);
  }
  branch(pt,value,color=this.ink) {
    this.dot(pt,6,this.bg,color,1.3);
    for(const s of [1,-1])this.line([[pt[0]-2.3,pt[1]-2.3*s],[pt[0]+2.3,pt[1]+2.3*s]],color,1.5);
    if(value!==null)this.write(value,[pt[0],pt[1]+17],color,this.size, 'center',600);
  }
}

// Coordinates are complex values up to the final projection. Keep equal scales
// on the two axes so that winding and angles are faithful, even on a phone.
function plane(plot,cx,cy,unit,halfW,halfH,grid) {
  const project=z=>[cx+z.re*unit,cy-z.im*unit];
  const inverse=([x,y])=>complex((x-cx)/unit,(cy-y)/unit);
  const p=plot.pen;
  p.save();
  const fade=p.createRadialGradient(cx,cy,0,cx,cy,Math.hypot(halfW,halfH));
  fade.addColorStop(0,plot.gridColor);fade.addColorStop(1,'transparent');
  for(let i=-Math.floor(halfW/grid);i<=halfW/grid;i++){
    for(let j=-Math.floor(halfH/grid);j<=halfH/grid;j++){
      if(i&&j)plot.dot([cx+i*grid,cy+j*grid],.95,fade,null,0,.62);
    }
  }
  plot.line([[cx-halfW,cy],[cx+halfW,cy]],plot.ink,.95,.21);
  plot.line([[cx,cy-halfH],[cx,cy+halfH]],plot.ink,.95,.21);
  p.restore();
  return {project,inverse,unit,cx,cy,halfW,halfH};
}
function curve(plot,points,idx,color,weight,dim=false) {
  if(points.length<2)return;
  const alpha=dim?.19:1;
  const current=points.slice(0,idx+1);
  plot.line(points,color,Math.max(1.1,weight*.65),.34*alpha,[3,4]);
  plot.line(current,color,weight+5,.07*alpha);
  plot.line(current,color,weight,alpha);
  for(const pct of [.30,.76]){
    const at=Math.floor((points.length-1)*pct);
    if(at>2 && at<=idx && distance(points[at],points[at-2])>.6)
      plot.head(points[at-2],points[at],color,plot.small?4:6,alpha);
  }
}
function arcPoints(center,r,a,b,n=60) {
  return Array.from({length:n+1},(_,i)=>{
    const t=mix(a,b,i/n);
    return [center[0]+r*Math.cos(t),center[1]-r*Math.sin(t)];
  });
}
function angleSector(q,plane,theta,color,name) {
  const a=theta%TAU, r=plane.unit*.50;
  if(Math.abs(a)<.04)return;
  const center=[plane.cx,plane.cy], pts=arcPoints(center,r,0,a);
  q.line([center,...pts],color,0,.08,[],true);
  q.line(pts,color,1.3,.6);
  if(Math.abs(theta)<TAU && Math.abs(a)>1 && Math.abs(a)<5.3 && plane.unit>49) {
    const d=r+12;
    q.label(name,plane.cx+d*Math.cos(a/2),plane.cy-d*Math.sin(a/2));
  }
}
function status(q,state,now) {
  const perm=permutation(now), at=state.at;
  const n=v=>Math.abs(v)<.005?'0':v.toFixed(2).replace('-','−');
  if(now.branch){
    q.reading(q.cubic?'collision':'zero');
    q.say(q.text('两枚根在分支点重合。再分开时，根的编号就不唯一了。','Two roots meet. Their labels can continue in either order.'));
    return;
  }
  if(q.surface && state.flat>=.95) {
    if(perm)q.reading(trans[cycleStr(perm)]);
    else q.reading("moving",n(now.theta/Math.PI));
    q.say(q.text("左下图的两枚根都投影到 c，落点就在两个色环的圆心。",
      "Both roots project to c, the common centre of the two rings."));
    return;
  }
  if(!perm){
    const c=now.c;
    q.reading('moving',q.cubic?n(c.re)+(Math.abs(c.im)<.005?'':(c.im<0?' − ':' + ')+n(Math.abs(c.im))+'i'):n(now.theta/Math.PI));
    if(q.cubic){
      const second=state.at>.5 && ['gmp','gpm'].includes(state.name);
      const minus=state.name==='gm'||(state.name==='gmp'&&!second)||(state.name==='gpm'&&second);
      q.say(state.name==='manual' ? q.text('让参数回到原点，就能读出这条环路给出的置换。','Bring c back to 0 to read off the permutation.') :
        minus ? q.text('绕 −2 时，交换的是中间和右边两个位置。','A loop around −2 exchanges the middle and right positions.') :
                q.text('绕 +2 时，交换的是左边和中间两个位置。','A loop around +2 exchanges the left and middle positions.'));
    } else if(q.surface) {
      q.say(Math.abs(now.roots[0].re)<.09 ? q.text('两点的高度相同，左下图却能看见它们的虚部一正一负。','The heights agree. The lower dial shows opposite imaginary parts.') :
        q.text('底面上的点决定两枚根。实线记录第一枚根走过的路。','The solid line follows the first of the two roots.'));
    } else {
      q.say(state.name==='miss' ? q.text('小圈没有围住 0。两枚根都留在各自的半平面内。','The circle leaves 0 outside. The roots stay in opposite half-planes.') :
        state.name==='collapse'? q.text('参数趋向 0 时，两枚根之间的距离也趋向 0。','The roots come closer as c approaches 0.') :
        q.text('参数每转过一个角度，根只转过它的一半。','Each root turns through half the angle swept out by the parameter.'));
    }
    return;
  }
  const key=trans[cycleStr(perm)];
  q.reading(key);
  if (at===0 || state.samples.length===1) {
    if(q.cubic && state.focus!==null){
      const id=state.focus+1;
      q.say(q.text('根 '+id+' 从第 '+id+' 个位置出发。改换绕行顺序，比较它的落点。',
        'Root '+id+' starts at '+id+'. Compare the two loop orders.'));
    } else q.say(q.text('选一条路径，或直接拖动左图的黑点。','Choose a path or drag the black dot on the left.'));
  } else if (q.cubic) {
    const first=state.at<.999 && ['gmp','gpm'].includes(state.name);
    if(state.focus!==null){
      const id=state.focus+1, place=perm[state.focus]+1;
      q.say(q.text((first?'绕完第一圈，':'')+'根 '+id+' 落在第 '+place+' 个位置。再点它就能看全部路径。',
        (first?'After one loop, root ':'Root ')+id+' is at '+place+'. Tap it again for all paths.'));
    } else q.say(q.text((first?'绕完第一圈，':'')+'根 1、2、3 分别到了第 '+perm.map(i=>i+1).join('、')+' 个位置。',(first?'After one loop, roots':'Roots')+' 1, 2, 3 land at '+perm.map(i=>i+1).join(', ')+', in that order.'));
  } else if (q.surface) {
    const turns=Math.round(now.theta/TAU);
    q.say(key==='id' ? q.text('绕数为 '+turns+'，底面上的路径和曲面上的提升都闭合了。','The winding number is '+turns+'. Both the base path and its lift close.') :
       q.text('绕数为 '+turns+'，参数回到起点，根 1 却落在另一叶上。','Winding number '+turns+'. Root 1 ends on the other sheet.'));
  } else if (state.name==='miss') {
    q.say(q.text('原点在圈外，两枚根都回到原位。','The circle leaves 0 outside. Both roots return to their starting points.'));
  } else q.say(key==='id'?q.text('两枚根都回到了自己的起点。','Both roots are back where they started.'):
     q.text('参数回到 1，两枚根恰好交换了位置。','The parameter is back at 1. The two roots have traded places.'));
}


// Project each lift onto its real coordinate, with t running to the right.
// At a crossing the strand with greater imaginary coordinate passes in front.
function braid(q,s,top,idx) {
  const {w,h,small}=q, arr=s.samples, count=arr[0].roots.length;
  const inset=small?20:27, left=inset, right=w-inset;
  const y0=top+17, y1=h-16, amp=(y1-y0)/2;
  const max=Math.max(q.cubic?2.03:1,...arr.flatMap(f=>f.roots.map(z=>Math.abs(z.re))));
  const y=z=>(y1+y0)/2+z.re*(q.cubic?1:-1)*amp/max;
  const x=i=>mix(left+12,right-12,i/Math.max(1,arr.length-1));
  q.braid={top:top+1,min:x(0),max:right-12};
  q.line([[left+22,top],[right-22,top]],q.ink,1,.17);
  q.write(q.text("起点","Start"),[left,top],q.dim,small?11:12);
  if(permutation(arr.at(-1)))q.write(q.text("终点","End"),[right,top],q.dim,small?11:12);
  const two = ['gmp','gpm','loop2'].includes(s.name);
  if(two) q.line([[w/2,top+3],[w/2,y1+11]],q.ink,1,.24,[2,4]);
  const items=arr[0].roots.map((z,id)=>({
    id,points:arr.map((f,i)=>[x(i),y(f.roots[id])]),
    color:q.colors[id], muted:s.focus!==null&&s.focus!==id
  }));
  for(const item of items){
    const {points,id,color,muted}=item;
    q.line([[left,y(arr[0].roots[id])],[right,y(arr[0].roots[id])]],q.ink,1,.16,[2,5]);
    q.line(points,color,1.6,muted?.1:.33,[4,4]);
    q.line(points.slice(0,idx+1),color,small?3.2:4.5,muted?.14:.93);
  }
  // Paint a short separated bridge at each crossing. The actual root distance
  // is visible directly above in the second complex plane.
  const cross=s.crossings || (s.crossings=[]);
  if(!cross.length && arr.length>1){
    for(let i=1;i<arr.length;i++){
      for(let a=0;a<count;a++)for(let b=a+1;b<count;b++){
        const here=arr[i].roots, prev=arr[i-1].roots;
        const d0=prev[a].re-prev[b].re, d1=here[a].re-here[b].re;
        if((d0>0)===(d1>0)||Math.abs(here[a].im-here[b].im)<.0001)continue;
        cross.push([i,here[a].im>here[b].im?a:b]);
      }
    }
  }
  for(const [i,id] of cross){
    if(i>idx || items[id].muted)continue;
    const len=Math.ceil(12*arr.length/(right-left));
    const segment=items[id].points.slice(Math.max(0,i-len),Math.min(i+len,idx)+1);
    q.line(segment,q.bg,small?7.5:10);
    q.line(segment,items[id].color,small?3.2:4.5);
  }
  if(idx>0&&idx<arr.length-1){
    q.line([[x(idx),top+4],[x(idx),h-5]],q.ink,1.3,.35);
    q.dot([x(idx),top+5],2.3,q.ink);
  }
  for(const item of items){
    const {points,id,color,muted}=item;
    q.mark([left,points[0][1]],id,color,small?8:10,muted?.34:1);
    if(q.cubic) q.target(q.roots[id],left,points[0][1],s.focus===id);
    const end=points.at(-1);
    if(permutation(arr.at(-1))) {
      q.mark([right,end[1]],id,color,small?8:10,muted?.25:idx===arr.length-1?1:.54);
    }
    if(idx>0&&idx<arr.length-1&&!muted)q.dot(points[idx],small?4.5:5.8,color,q.bg,1.7);
  }
  q.braid.rows=items;
}
function renderPlanes(q,s,idx) {
  const {w,h,small,cubic}=q, arr=s.samples, current=arr[idx], z=current.roots;
  const planeHeight=h-(cubic?cap(h*.38,105,140):cap(h*.29,86,111));
  const hw=w*(cubic?.23:.209), hh=(planeHeight-35)/2, cy=hh+22;
  const lc=w*(cubic?.24:.244), rc=w*(cubic?.76:.756);
  const sc=cubic?Math.min((hw-7)/3.17,(hh-6)/1.5):Math.min(hw,hh)*.78;
  const sz=cubic?(hw-8)/2.28:Math.min(hw,hh)*.78;
  q.label('param',lc,12);q.label('roots',rc,12);
  const cPlane=plane(q,lc,cy,sc,hw,hh,small?12:17);
  const zPlane=plane(q,rc,cy,sz,hw,hh,small?12:17);
  q.base=cPlane;
  const a=cPlane.project,b=zPlane.project;
  q.line([[w*.5-7,cy],[w*.5+6,cy]],q.dim,1.3,.7);
  q.head([w*.5-6,cy],[w*.5+6,cy],q.dim,4.2,.8);
  const ct=arr.map(f=>a(f.c));
  const zt=z.map((_,j)=>arr.map(f=>b(f.roots[j])));
  if(cubic) {
    const span=(arr.length-1)/2;
    for(const [sign,key,color] of [[-1,'minus',q.gold],[1,'plus',q.blue]]){
      const p=a(complex(sign*2));
      const guide=arcPoints([lc+sign*1.45*sc,cy],1.45*sc,0,TAU).map(v=>[v[0],cy+(v[1]-cy)*1.34/1.45]);
      q.line(guide,color,0,.037,[],true);
      q.line(guide,color,1,.34,[2,4]);
      q.branch(p,(sign===1?'+':'−')+'2',color);
      if(!small)q.label(key,p[0],cy-19);
      const critical=b(complex(-sign));
      q.dot(critical,2.5,color,null,0,.56);
    }
    if(['gmp','gpm','gm','gp'].includes(s.name)){
      const first=s.name==='gmp'||s.name==='gm'?q.gold:q.blue;
      if(s.name.length===3){
        curve(q,ct.slice(0,span+1),Math.min(idx,span),first,2.5);
        curve(q,ct.slice(span),Math.max(0,idx-span),first===q.gold?q.blue:q.gold,2.5);
      }else curve(q,ct,idx,first,2.4);
    }else curve(q,ct,idx,q.ink,2);
    q.label('left',zt[0][0][0],cy+Math.min(hh-5,sz*.70+16));
    q.label('right',zt[2][0][0],cy+Math.min(hh-5,sz*.70+16));
  } else {
    q.dot([lc,cy],sc,null,q.gridColor,1,.65);
    q.dot([rc,cy],sz,null,q.gridColor,1,.65);
    if(!current.branch){
      q.line([[lc,cy],ct[idx]],q.ink,1.6,.62);
      q.line([zt[1][idx],zt[0][idx]],q.mint,1.4,.44,[4,3]);
      if(s.name!=='miss'){
        angleSector(q,cPlane,current.theta,q.gold,'cangle');
        angleSector(q,zPlane,current.theta/2,q.blue,'rootangle');
      }
    }
    q.branch([lc,cy],'0');
    curve(q,ct,idx,q.gold,2.9);
  }
  q.dot(ct[0],5.5,q.bg,q.ink,1,.7);
  if(!cubic&&!small)q.write('1',[ct[0][0]+13,ct[0][1]-14]);
  for(const p of zt)q.dot(p[0],4.5,q.bg,q.gridColor,1.2);
  // Both second half-arcs run along the *same* circle as the first two.
  // A dashed return stroke keeps both colours visible without changing |z|.
  if(s.name==='loop2') {
    const mid=(arr.length-1)/2;
    zt.forEach((points,j)=>curve(q,points.slice(0,mid+1),Math.min(mid,idx),q.colors[j],3,s.focus!==null&&s.focus!==j));
    if(idx>mid)zt.forEach((points,j)=>{
      const muted=s.focus!==null&&s.focus!==j;
      q.line(points.slice(mid,idx+1),q.colors[j],3.1,muted?.12:1,[5,7]);
    });
  } else for(let j=0;j<z.length;j++) {
    const muted=s.focus!==null&&s.focus!==j;
    curve(q,zt[j],idx,q.colors[j],cubic?2.5:3.2,muted);
  }
  q.handle(ct[idx]);
  const live=z.map(b);
  q.rootHits=live;
  const together=live.map((p,i)=>live.some((other,j)=>i!==j&&distance(p,other)<q.rad*2));
  for(const [j,p] of live.entries()){
    if(together[j] && current.branch){
      if(!live.slice(0,j).some(other=>distance(p,other)<.1)){
        q.dot(p,q.rad+6,q.gold,null,0,.15);q.branch(p,null,q.gold);
      }
    }else if(together[j])q.dot(p,3.4,q.colors[j],q.bg,1);
    else q.mark(p,j,q.colors[j],q.rad,s.focus===null||s.focus===j?1:.38);
  }
  braid(q,s,planeHeight,idx);
  status(q,s,current);
}


// Orthographic view of (Re c, Im c, Re z). The omitted fourth coordinate,
// Im z, distinguishes the two sheets along their apparent intersection.
function surfaceView(q,s) {
  const {w,h}=q, cx=w*.656, cy=h*.392;
  const R=1.55;
  const radius=Math.min(w*.324,h*.565);
  const vertical=Math.min(radius*Math.sin(s.pitch),h*.222);
  // Move the camera above the projected disk, keeping the inverse used
  // for drawing paths in sync with the exact map seen on screen.
  const rx=mix(radius,Math.min(radius,h*.43),s.flat);
  const ry=mix(vertical,rx,s.flat);
  const floor=mix(h-vertical-11,h*.53,s.flat);
  const k=rx/R, ky=ry/R;
  let rise=(h*.355-Math.min(vertical*.46,h*.13))*Math.cos(s.pitch)/Math.sqrt(R);
  // The height is harmonic in z; extrema on the closed disk occur on
  // the rim. Bound both lobes as the view rotates.
  for(let i=0;i<80;i++) {
    const a=i*TAU/80;
    const room=cy-10-vertical*Math.sin(a+s.yaw);
    rise=Math.min(rise,room/(Math.sqrt(R)*Math.max(.01,Math.abs(Math.cos(a/2)))));
  }
  const u=Math.cos(s.yaw),v=Math.sin(s.yaw);
  const project=(c,z,flatten=s.flat)=>{
    const X=u*c.re-v*c.im, Y=v*c.re+u*c.im;
    return [cx+X*k, mix(cy,floor,flatten)-ky*Y-(1-flatten)*rise*z];
  };
  const invert=([x,y])=>{
    const X=(x-cx)/k,Y=(floor-y)/ky;
    return complex(X*u+Y*v,Y*u-X*v);
  };
  const place=(r,a)=>project(complex(r*Math.cos(a),r*Math.sin(a)),Math.sqrt(r)*Math.cos(a/2));
  return {project,invert,place,rx,cx,cy,k,ky,R,floor,rise};
}
function surfaceMesh(q,s,view) {
  const {R,place,project}=view;
  const p=q.pen;
  const layer=document.createElement('canvas');
  layer.width=q.canvas.width;layer.height=q.canvas.height;
  const g=layer.getContext('2d');
  g.setTransform(p.getTransform());
  g.lineJoin='round';g.lineCap='round';
  q.pen=g;
  const N=q.small?88:124, M=q.small?12:18;
  const rings=Array.from({length:M+1},(_,i)=>R*(.022+.978*(i/M)**1.4));
  for(const r of [R,1]) {
    const orbit=Array.from({length:90},(_,i)=>{
      const a=TAU*i/89;
      return project(complex(Math.cos(a)*r,Math.sin(a)*r),0,1);
    });
    if(r===R)q.line(orbit,q.blue,0,.048,[],true);
    q.line(orbit,q.dim,1,.45,r===1?[3,4]:[]);
  }
  for(const r of [0,Math.PI/2])q.line([project(complex(R*Math.sin(r),R*Math.cos(r)),0,1),project(complex(-R*Math.sin(r),-R*Math.cos(r)),0,1)],q.dim,1,.25);
  const pts=Array.from({length:N+1},(_,i)=>rings.map(r=>place(r,i/N*2*TAU)));
  const faces=[];
  for(let i=0;i<N;i++){
    const mid=(i+.5)*2*TAU/N, sign=mid<TAU, color=sign?q.blue:q.mint;
    for(let j=0;j<M;j++){
      const r=(rings[j]+rings[j+1])*.5;
      const z=Math.sqrt(r)*Math.cos(mid/2);
      const depth=-r*Math.sin(mid+s.yaw)*Math.cos(s.pitch)+z*Math.sin(s.pitch);
      const light=.5+.5*Math.cos(mid+s.yaw+.4);
      faces.push({poly:[pts[i][j],pts[i+1][j],pts[i+1][j+1],pts[i][j+1]],color,depth,light,j,i});
    }
  }
  faces.sort((a,b)=>a.depth-b.depth);
  g.globalAlpha=1-.85*s.flat;
  for(const {poly,color,light,j,i} of faces){
    q.line(poly,q.bg,0,.45,[],true);
    q.line(poly,color,0,.07+.14*light,[],true);
    q.line([poly[0],poly[1]],color,.76,.24+.13*light);
    if(i%2===0)q.line([poly[0],poly[3]],color,.8,.26+.13*light);
    if(j===M-1)q.line([poly[3],poly[2]],color,1.48,.82);
  }
  g.globalAlpha=1;
  q.pen=p;
  return layer;
}
function renderSurface(q,s,idx) {
  const {w,h,small}=q,view=surfaceView(q,s);
  const {cx,cy,k,ky,project,floor}=view;
  const arr=s.samples, now=arr[idx];
  q.view=view;
  const cx0=w*.151,radius=Math.min(w*.122,h*.184);
  const a=plane(q,cx0,h*.293,radius*.82,radius*1.1,radius*1.08,14);
  const b=plane(q,cx0,h*.773,radius*.82,radius*1.1,radius*1.08,14);
  q.base=a;
  q.label('param',cx0,h*.293-radius*1.16-11);
  q.label('roots',cx0,h*.773-radius*1.16-11);
  q.label('surface',w*.41,13);
  for(const v of [a,b])q.dot([v.cx,v.cy],v.unit,null,q.gridColor,1,.65);
  const base=arr.map(f=>a.project(f.c));
  curve(q,base,idx,q.ink,1.8);
  q.branch([a.cx,a.cy],null);
  q.handle(base[idx]);
  const probes=now.roots.map(b.project);
  q.line(probes,q.dim,1,.55,[2,3]);
  for(const j of [1,0]){
    const color=j===0?q.gold:q.violet;
    const pts=arr.map(f=>b.project(f.roots[j]));
    if(!j||s.both)curve(q,pts,idx,color,2.3);
  }
  for(const j of [1,0])q.mark(probes[j],j,j===0?q.gold:q.violet,Math.min(10,.17*radius+2.6),j&&!s.both?mix(.38,1,s.flat):1);
  if(!q.mesh)q.mesh=surfaceMesh(q,s,view);
  q.pen.drawImage(q.mesh,0,0,w,h);
  const shadow=arr.map(f=>project(f.c,0,1));
  curve(q,shadow,idx,q.ink,1.8);
  q.dot([cx,floor],3.3,q.bg,q.dim,1.3);
  const floorDot=shadow[idx];
  const focus=now.roots.map(z=>project(now.c,z.re));
  q.line([floorDot,...focus],q.ink,1.3,.54,[2.5,3.5]);
  q.handle(floorDot);
  for(const j of [1,0]){
    if(j===1&&!s.both)continue;
    const path=arr.map(f=>project(f.c,f.roots[j].re));
    const color=j===0?q.gold:q.violet;
    if(!s.flat)q.dot(path[0],5,q.bg,color,1.8);
    q.line(path.slice(0,idx+1),q.bg,5.4,.85);
    curve(q,path,idx,color,j?2.05:2.9);
  }
  // Draw both numbered endpoints last. After one turn each endpoint is
  // the start of the other lift, so its stroke must stay below the number.
  if(s.flat<.95)for(const j of [1,0]){
    if(j===1&&!s.both)continue;
    const color=j===0?q.gold:q.violet;
    if(j===0||distance(...focus)>q.rad*1.9)q.mark(focus[j],j,color,q.rad+1,1-s.flat);
    else q.dot(focus[j],q.rad+3,null,color,2);
  }
  // Keep the two lift colours at their common image without covering
  // the draggable point. At c = 0 the roots themselves coincide.
  if(s.flat>=.95) {
    q.handle(floorDot);
    if(!now.branch) {
      q.dot(floorDot,q.rad+1,null,q.gold,2.4);
      q.dot(floorDot,q.rad+5,null,q.violet,2.4);
    }
  }
  status(q,s,now);
}


// Right multiplication moves a sheet along a coloured edge. A deck map
// acts on the left and hence must commute with both edge colours.
function coverGraph(q,s,running){
  const {w,h,small}=q, model=covers[s.group];
  // Leave room for both middle buttons, including the typeset stabiliser.
  const a=s.buttons.A3.offsetWidth, b=s.buttons.H1.offsetWidth;
  // Before MathJax lays out the button labels their raw TeX can be wider
  // than the panel. Reserve space for the graph even during that first draw.
  const divider=Math.min(w*.48,Math.max(w*.375,a+b+20));
  const xA=Math.max(4+a/2,divider*.19);
  const xH=Math.min(divider-8-b/2,divider*.745);
  const y=h*.332, cx=(divider+w)/2, half=Math.min(h*.208,(w-divider)*.35);
  const width=Math.min((w-divider)*.404,h*.36);
  const lattice=[[divider*.48,h*.108],[xA,y],[xH,y],[divider*.48,h*.555]];
  const keys=['S3','A3','H1','id'];
  for(const [i,k] of keys.entries()){
    const el=s.buttons[k], [x,y]=lattice[i];
    el.style.left=x+'px';el.style.top=y+'px';
    el.setAttribute('aria-pressed',String(k===s.group));
  }
  for (const [i,j] of [[0,1],[0,2],[1,3],[2,3]]){
    const on=keys[i]===s.group||keys[j]===s.group;
    q.line([lattice[i],lattice[j]],on?q.mint:q.dim,on?1.8:1.15,on?.8:.4);
  }
  q.line([[divider,h*.035],[divider,h*.614]],q.dim,1,.23);
  const radius=Math.min(width*.78,half);
  const hex=Array.from({length:6},(_,i)=>{
    const a=(i-1)*TAU/6;
    return [cx+radius*1.11*Math.cos(a), y+radius*Math.sin(a)];
  });
  const nodes=model.n===6?hex:model.n===3?[[cx-width*.82,y],[cx,y],[cx+width*.82,y]]:
     model.n===2?[[cx-width*.48,y],[cx+width*.48,y]]:[[cx,y]];
  function pos(i,act,t){
    const j=model[act][i],from=nodes[i],to=nodes[j];
    const sign=act==='gp'?1:-1;
    if(i===j) {
      const r=half*.38;
      return [from[0]+r*.72*Math.sin(TAU*t),from[1]+sign*r*(1-Math.cos(TAU*t))];
    }
    const curve=model.n===2?sign*half*.55:0;
    const a=between(from,to,t);
    return [a[0],a[1]+curve*Math.sin(Math.PI*t)];
  }
  const path=(i,act,until=1)=>Array.from({length:45},(_,k)=>pos(i,act,k/44*until));
  const step=s.name==='gmp'&&s.at>=.5?1:0;
  const active=s.name==='gmp'?(step?'gp':'gm'):s.name;
  const phase=s.name==='gmp'?s.at*2-step:s.at;
  const t=ease(phase);
  const deck=active==='deck', failed=deck&&!model.symmetry, test=deck&&t>.02;
  const old=s.from.map(i=>step?model.gm[i]:i);
  const picking=s.sheet!==null;
  const moving=!picking && (running || s.at>0);
  const inspectEdge=act=>!picking && (act===active || (deck && (!failed || act==='gm')));
  for(const [key,act] of [['minus','gm'],['m2','gm'],['plus','gp'],['p2','gp']]){
    q.labels[key].style.opacity=picking || (moving&&!inspectEdge(act))?'.24':'1';
  }
  if(model.n===6) q.line(nodes,q.mint,0,.046,[],true);
  for(const act of ['gm','gp']){
    for(let i=0;i<model.n;i++){
      const j=model[act][i];
      if(j<i)continue;
      const isActive=act===active;
      const line=path(i,act);
      const color=act==='gm'?q.gold:q.blue;
      const accent=failed&&act==='gm'&&i===0;
      const strong=inspectEdge(act) && (!failed||accent);
      if(strong)q.line(line,color,8,.09);
      const opacity=picking?.12:strong?.96:moving?.16:.65;
      q.line(line,color,strong?3.2:1.8,opacity);
      if(!strong) continue;
      const at=i===j?13:26;
      q.head(line[at-2],line[at],color,5);
      if(isActive && t>0 && t<1){
        q.line(path(i,act,t),color,3.8);
        if(j>i)q.line(path(j,act,t),color,3.8);
      }
    }
  }
  if(model.n===3){
    q.label('plus',cx-width*.41,y-18);
    q.label('minus',cx+width*.41,y-18);
    q.label('m2',nodes[0][0],y-half*.76-12);
    q.label('p2',nodes[2][0],y+half*.76+12);
  } else if(model.n===6){
    q.label('plus',cx+radius*1.11,y-radius*.6);
    q.label('minus',cx+radius*1.11,y+radius*.6);
  } else {
    q.label('plus',cx+(model.n===1?half*.57:0),y+half*.82);
    q.label('minus',cx-(model.n===1?half*.57:0),y-half*.82);
  }
  if(!picking && test && failed){
    const from=nodes[0],to=nodes[1];
    const middle=between(from,to,.5);
    const p=[middle[0],middle[1]+half*.62];
    q.line([from,p,to],q.gold,1.65,1,[3,4]);
    for(const d of [-1,1])q.line([[p[0]-5,p[1]-d*5],[p[0]+5,p[1]+d*5]],q.gold,2.8);
  }
  if(!picking&&test&&model.n===6){
    const points=arcPoints([cx,y],half*.5,1.9,1.9-TAU/3*t);
    q.line(points,q.mint,2);q.head(points.at(-2),points.at(-1),q.mint,6);
  }
  const rad=cap(w/32,9.4,15);
  for(const node of nodes)q.dot(node,rad+1,q.bg,q.gridColor,1.2);
  q.sheetHits=[];
  let moved=old.map((i,j)=>{
    if(deck){
      if(!model.symmetry)return nodes[i];
      if(model.n===6){
        const angle=(i-1)*TAU/6+TAU*t/3;
        return [cx+radius*1.11*Math.cos(angle),y+radius*Math.sin(angle)];
      }
      return between(nodes[i],nodes[model.symmetry[i]],t);
    }
    return pos(i,active,t);
  });
  for(let i=0;i<model.n;i++){
    const p=moved[i].slice();
    if(model.n!==1&&!failed){
      const other=deck?model.symmetry[old[i]]:model[active][old[i]];
      if(other!==old[i] && !(deck&&model.n===6)){
        const [x,y]=nodes[old[i]], [dx,dy]=nodes[other];
        const length=Math.hypot(dx-x,dy-y);
        const dist=Math.sin(t*Math.PI)*rad*1.1;
        p[0]-=(dy-y)/length*dist;p[1]+=(dx-x)/length*dist;
      }
    }
    q.sheetHits.push(p);
    q.mark(p,i,q.colors[i],rad,picking && s.sheet!==i?.22:1);
  }

  // The quotient H\\S3, shown as a six-to-n map. Digit 1 is the distinguished
  // label for H=Stab(1). The bottom colours coincide with the initial sheets.
  const top=h*.748, bottom=h-17;
  const width6=w/6;
  const groups=model.groups;
  const caption=q.text('三个位置上的根，按从左到右的顺序排列','Roots from left to right');
  const bar=top-23, span=Math.min(w*.47,(small?6.3:7)*(q.zh?19:13));
  q.line([[3,bar],[w/2-span,bar]],q.ink,1,.15);
  q.line([[w/2+span,bar],[w-3,bar]],q.ink,1,.15);
  q.pen.save();
  if(moving)q.pen.globalAlpha=.32;
  q.write(caption,[w/2,bar],q.dim,small?12:13);
  if(q.leaves.dataset.group!==s.group){
    q.leaves.dataset.group=s.group;
    q.leaves.replaceChildren(...nodes.map((_,i)=>{
      const button=document.createElement('button');
      button.type='button';
      const words=orders.filter((_,j)=>groups[j]===i);
      button.setAttribute('aria-label',q.text('第 '+(i+1)+' 叶，','Sheet '+(i+1)+', ')+words.join(', '));
      return button;
    }));
  }
  q.leaves.style.opacity=moving?'.32':'1';
  for(const [j,word] of orders.entries()){
    const start=(j+.5)*width6, end=(groups[j]+.5)*w/model.n;
    const match=s.sheet===groups[j], muted=picking && !match;
    const color=muted?q.dim:q.colors[groups[j]];
    const pts=Array.from({length:47},(_,i)=>[mix(start,end,ease(i/46)),mix(top+13,bottom-7,i/46)]);
    if(!muted)q.line(pts,color,small?4:7,.15);
    q.line(pts,color,match?3:small?1.6:2.1,muted?.18:.9);
    q.write(word,[start,top+2],color,small?13:15,'center',muted?400:680);
    if(match)q.line([[start-13,top+11],[start+13,top+11]],color,1.7);
  }
  for(let j=0;j<model.n;j++){
    const x=(j+.5)*w/model.n, selected=s.sheet===j, muted=picking&&!selected;
    q.mark([x,bottom],j,muted?q.dim:q.colors[j],small?9:10.5,muted?.46:1);
    q.target(q.leaves.children[j],x,bottom,selected);
  }
  q.pen.restore();
  q.reading(s.group);
  const summary={
    H1:q.text('点下方的一叶。合在一起的两种排列里，数字 1 在哪里？','Tap a sheet. Where is 1 in both orderings?'),
    A3:q.text('点下方的两叶，分别看三个偶排列和三个奇排列。','Tap each sheet to see the even or the odd orderings.'),
    id:q.text('六种排列各占一叶。两种颜色的边交替连成六边形。','One ordering per sheet. Edge colours alternate around the hexagon.'),
    S3:q.text('六种排列合为一叶。两条环路都回到原位。','All six orderings form one sheet. Both loops return to it.')
  };
  let msg=summary[s.group];
  if(picking){
    const words=orders.filter((_,j)=>groups[j]===s.sheet);
    const number=s.sheet+1;
    msg=q.text('第 '+number+' 叶包含 '+words.join('、')+'。','Sheet '+number+' contains '+words.join(', ')+'.');
    if(s.group==='H1')msg+=q.text('数字 1 都在第 '+number+' 个位置。',' Both have 1 in position '+number+'.');
    if(s.group==='S3')msg=summary.S3;
    if(s.group==='A3') msg+=s.sheet===0?q.text('它们都是偶排列。',' These are even permutations.'):q.text('它们都是奇排列。',' These are odd permutations.');
  } else if(test)msg={
    H1:q.text('γ₋ 只在第 1 叶形成自环。交换 1 和 2 就保不住这条自环。','γ₋ loops only at 1. Swapping 1 and 2 breaks that loop.'),
    A3:q.text('交换两叶后，γ₋ 和 γ₊ 仍然各自连接这两叶。','Swapping the sheets preserves both coloured edges.'),
    id:q.text('旋转 120°，每条边仍然对应原来的环路。','A 120° rotation preserves every edge colour.'),
    S3:q.text('这里只有一叶，覆叠变换只有恒等映射。','With one sheet the only deck map is the identity.')
  }[s.group];
  else if(s.name==='gmp' && s.at===1 && s.group==='H1'){
    const result=old.map(i=>model.gp[i]);
    const dots=nodes.map((_,i)=>result.indexOf(i)+1);
    msg=q.text('两圈走完，三个点都换了位置。从左到右是 '+dots.join('、')+'。',
      'After both loops all three dots have moved. From left to right we get '+dots.join(', ')+'.');
  } else if(phase>0 && s.group==='H1'){
    // Positions stay fixed on the canvas. Numbered dots keep their identity
    // when several loops are composed, so the fixed dot need not match its slot.
    const plus=active==='gp', i=plus?2:0;
    const dot=old.indexOf(i)+1;
    msg=plus?q.text('γ₊ 交换左边两个点。'+dot+' 号点沿右边的自环返回。',
      'γ₊ swaps the two dots on the left. Dot '+dot+' returns on the right loop.'):
      q.text('γ₋ 交换右边两个点。'+dot+' 号点沿左边的自环返回。',
      'γ₋ swaps the two dots on the right. Dot '+dot+' returns on the left loop.');
  } else if(s.group==='id'&&phase>0)msg=active==='gp'?
    q.text('沿蓝边两两互换。六个点都换了位置。','Dots swap in pairs along the blue edges. All six move.'):
    q.text('沿橙边两两互换。六个点都换了位置。','Dots swap in pairs along the orange edges. All six move.');
  else if(s.group==='A3'&&phase>0) msg=s.name==='gmp'&&step ?
    q.text('两次换叶，两枚点各自回到出发时的那一叶。','Two swaps bring both dots back home.'):
    q.text('绕一个分支点，排列的奇偶性改变，两叶互换。','One loop changes parity and swaps the sheets.');
  q.say(msg);
}


function mount(fig) {
  if(fig.hasAttribute('data-ml-mounted')||!fig.querySelector('canvas'))return;
  const q=new Plot(fig);
  if(!q.pen)return;
  const range=fig.querySelector('input[type=range]');
  const play=fig.querySelector('[data-ml-action="play"]');
  const playText=play.querySelector('span');
  motionIcon(play);
  const track=fig.querySelector('.ml-track');
  const both=fig.querySelector('[data-ml-toggle="both"]');
  const flat=fig.querySelector('[data-ml-toggle="flat"]');
  const def=q.galois?'gm':q.cubic?'gmp':'loop1';
  const presets=[...fig.querySelectorAll('[data-ml-preset],[data-ml-act]:not([data-ml-act=reset])')];
  const s={
    name:def, samples:q.galois?[]:pathFor(def), at:q.galois?0:1, focus:null,
    both:false, yaw:-.31, pitch:.405, flat:0, group:'H1', sheet:null, from:[0,1,2],
    buttons:Object.fromEntries([...fig.querySelectorAll('[data-val]')].map(el=>[el.dataset.val,el]))
  };
  let running=false, frameId=0, flattenId=0, drag=null, last=null, firstView=true;
  let pending=0;
  function interact() {
    firstView=false;
    q.interacted=true;
  }
  function draw() {
    if(!q.w)return;
    q.clear();
    const idx=Math.round((s.samples.length-1)*s.at);
    if(q.galois)coverGraph(q,s,running);
    else if(q.surface)renderSurface(q,s,idx);
    else renderPlanes(q,s,idx);
    q.end();
    const value=Math.round(s.at*1000);
    if(range.valueAsNumber!==value)range.value=value;
    range.setAttribute('aria-valuetext',Math.round(s.at*100)+'%');
    fig.dataset.mlState=s.name;
    for(const b of presets)b.setAttribute('aria-pressed',String((b.dataset.mlPreset||b.dataset.mlAct)===s.name));
    const playable=q.galois||s.samples.length>1;
    range.disabled=!playable;
    play.disabled=!playable;
    play.dataset.playing=String(running);
    const word=running?q.text('暂停','Pause'):s.at>=1&&!firstView?q.text('重走','Replay'):s.at>0&&s.at<1?q.text('继续','Resume'):q.text('演示','Trace');
    if(playText.textContent!==word||play.getAttribute('aria-label')!==word){
      play.setAttribute('aria-label',word);
      playText.textContent=word;
    }
    track.style.setProperty('--progress',(value/10)+'%');
    if(track.dataset.path!==s.name){
      track.dataset.path=s.name;
      track.replaceChildren();
      const laps=['gmp','gpm','loop2'].includes(s.name)?2:1;
      const ticks=q.galois?2:4;
      for(let i=1;i<ticks*laps;i++){
        const tick=document.createElement('i');
        tick.style.left=100*i/(ticks*laps)+'%';
        if(i===ticks)tick.dataset.junction='';
        track.appendChild(tick);
      }
    }
  }
  function requestDraw(){
    if(!pending)pending=requestAnimationFrame(()=>{pending=0;draw();});
  }
  function stop() {
    running=false;
    cancelAnimationFrame(frameId);
  }
  function move(now){
    if(!running)return;
    const two=['gmp','gpm','loop2'].includes(s.name);
    const duration=(q.galois?2200:q.surface?4850:4060)*(two?1.74:1);
    // A frame timestamp can predate the click that started this route.
    // Advance from the first frame, never from an earlier path sample.
    const elapsed=last===null?0:cap(now-last,0,64);
    s.at=cap(s.at+elapsed/duration);
    last=now;
    if(s.at>=1)stop();
    draw();
    if(running)frameId=requestAnimationFrame(move);
  }
  function start(instant=false){
    stop();s.sheet=null;
    if(s.at>=1)s.at=0;
    if(instant){s.at=1;draw();return;}
    last=null;
    running=true;
    draw();
    frameId=requestAnimationFrame(move);
  }
  function progress(at) {
    interact();stop();s.sheet=null;s.at=cap(at);draw();
  }
  function initialGroup(key) {
    stop();s.group=key;s.sheet=null;s.name='gm';s.at=0;
    s.from=Array.from({length:covers[key].n},(_,i)=>i);
    draw();
  }
  function doneTokens() {
    const m=covers[s.group];
    const word=s.name==='gmp'?['gm','gp']:[s.name];
    return word.reduce((tokens,act)=>{
      const step=act==='deck'?m.symmetry:m[act];
      return step?tokens.map(i=>step[i]):tokens;
    },s.from);
  }
  function choose(name) {
    interact();stop();
    if(q.galois){
      // Test a deck map on the original numbering, apart from path composition.
      if(name==='deck' || s.name==='deck')s.from=Array.from({length:covers[s.group].n},(_,i)=>i);
      else if(s.at===1)s.from=doneTokens();
    }else{
      s.samples=pathFor(name);
      s.crossings=null;
    }
    s.name=name;
    s.at=0;
    start(reduce.matches);
  }
  function reset(){
    stop();firstView=false;q.interacted=false;
    if(q.galois){initialGroup(s.group);return;}
    if(q.surface){
      cancelAnimationFrame(flattenId);
      Object.assign(s,{both:false,yaw:-.31,pitch:.405,flat:0});
      both.setAttribute('aria-pressed','false');flat.setAttribute('aria-pressed','false');
      q.mesh=null;
    }
    s.name=def;s.at=0;s.samples=pathFor(def);s.focus=null;s.crossings=null;
    draw();
  }
  function followRoot(i){
    interact();
    s.focus=i<0 || s.focus===i?null:i;
    draw();
  }
  function pickSheet(i){
    if(i<0)return;
    interact();stop();
    s.sheet=s.sheet===i?null:i;
    draw();
  }
  q.roots.forEach((button,i)=>button.addEventListener('click',()=>followRoot(i)));
  q.leaves?.addEventListener('click',e=>pickSheet([...q.leaves.children].indexOf(e.target)));
  for(const btn of presets)btn.addEventListener('click',()=>choose(btn.dataset.mlPreset||btn.dataset.mlAct));
  for(const [k,el] of Object.entries(s.buttons))el.addEventListener('click',()=>{interact();initialGroup(k);});
  fig.querySelector('[data-ml-action="reset"]').addEventListener('click',reset);
  play.addEventListener('click',()=>{
    interact();
    if(running){stop();draw();}else start();
  });
  range.addEventListener('input',()=>progress(range.valueAsNumber/1000));
  range.addEventListener('keydown',e=>{
    if(['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(e.key)){
      e.preventDefault();
      progress(s.at+(['ArrowLeft','ArrowDown'].includes(e.key)?-1:1)*(e.shiftKey?.005:.025));
    }
  });
  both?.addEventListener('click',()=>{
    interact();s.both=!s.both;both.setAttribute('aria-pressed',String(s.both));draw();
  });
  flat?.addEventListener('click',()=>{
    interact();
    cancelAnimationFrame(flattenId);
    const from=s.flat,target=flat.getAttribute('aria-pressed')==='true'?0:1;
    flat.setAttribute('aria-pressed',String(!!target));
    const then=performance.now();
    function project(now){
      const f=reduce.matches?1:cap((now-then)/580);
      s.flat=mix(from,target,ease(f));q.mesh=null;draw();
      if(f<1)flattenId=requestAnimationFrame(project);
    }
    project(then);
  });

  function point(e){
    const r=q.canvas.getBoundingClientRect();
    return [e.clientX-r.left,e.clientY-r.top];
  }
  function manual() {
    interact();stop();
    if(s.name!=='manual' && s.at===1 && !s.samples.at(-1).branch) {
      s.samples=[origin(q.cubic)];
    } else {
      s.samples=s.samples.slice(0,Math.round(s.at*(s.samples.length-1))+1);
      if(s.samples.at(-1).branch)s.samples=[origin(q.cubic)];
    }
    s.at=1;s.name='manual';s.crossings=null;s.focus=null;
  }
  function add(c,snap=false){
    const a=q.base, ref=origin(q.cubic).c;
    if(snap && Math.hypot(c.re-ref.re,c.im)<Math.min(.42,10/a.unit)) c=ref;
    if(q.cubic){
      c=complex(cap(c.re,-3.16,3.16),cap(c.im,-1.49,1.49));
    }else{
      const limit=q.surface?1.35:1.21;
      const scale=Math.max(1,Math.hypot(c.re,c.im)/limit);
      c=complex(c.re/scale,c.im/scale);
    }
    appendSegment(s.samples,c,Math.min(.14,3.5/a.unit));
    s.crossings=null;s.at=1;
    requestDraw();
  }
  function inspect(pt) {
    if(q.galois)return q.sheetHits?.some(p=>distance(p,pt)<q.rad+8)?'sheet':'';
    if(q.braid && pt[1]>q.braid.top)return 'seek';
    if(q.surface){
      if(pt[0]<q.w*.31)return pt[1]<q.h*.56?'input':'both';
      const v=q.view, z=v.invert(pt);
      return Math.hypot(z.re,z.im)<=v.R*1.1?'floor':'turn';
    }
    if(pt[0]<q.w*.5)return 'input';
    return 'root';
  }
  function handle(pt){
    const kind=drag.kind;
    if(kind==='input')add(q.base.inverse(pt));
    if(kind==='floor')add(q.view.invert(pt));
    if(kind==='seek')progress((pt[0]-q.braid.min)/(q.braid.max-q.braid.min));
    if(kind==='turn'){
      s.yaw=drag.yaw+(pt[0]-drag.x)*.012;
      s.pitch=cap(drag.pitch+(pt[1]-drag.y)*.006,.16,.70);
      q.mesh=null;requestDraw();
    }
  }
  q.canvas.addEventListener('pointerdown',e=>{
    if(!e.isPrimary||e.button!==0||drag)return;
    if(q.galois){
      const pt=point(e);
      pickSheet(q.sheetHits.findIndex(p=>distance(p,pt)<q.rad+8));
      return;
    }
    firstView=false;
    const pt=point(e),kind=inspect(pt);
    if(kind==='root'){
      const idx=q.rootHits.findIndex(p=>distance(p,pt)<q.rad+11);
      followRoot(idx);return;
    }
    if(kind==='both'){both.click();return;}
    drag={kind,id:e.pointerId,x:pt[0],y:pt[1],yaw:s.yaw,pitch:s.pitch};
    if(kind==='input'||kind==='floor')manual();
    q.canvas.setPointerCapture(e.pointerId);
    handle(pt);
  });
  q.canvas.addEventListener('pointermove',e=>{
    if(drag && drag.id===e.pointerId)handle(point(e));
    else if(!drag)q.canvas.style.cursor=({turn:'grab',seek:'ew-resize',root:'pointer',sheet:'pointer',input:'crosshair',floor:'grab',both:'pointer'})[inspect(point(e))]||'default';
  });
  function release(e){
    if(!drag||drag.id!==e.pointerId)return;
    if(['input','floor'].includes(drag.kind))add(s.samples.at(-1).c,true);
    drag=null;
    requestDraw();
  }
  for(const event of ['pointerup','pointercancel','lostpointercapture'])q.canvas.addEventListener(event,release);
  q.canvas.addEventListener('keydown',e=>{
    if(e.key==='Home'||e.key==='Escape'){e.preventDefault();reset();return;}
    if(e.key===' '){e.preventDefault();play.click();return;}
    const d={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,1],ArrowDown:[0,-1]}[e.key];
    if(!d)return;
    e.preventDefault();
    if(q.surface&&e.altKey){s.yaw+=d[0]*.12;s.pitch=cap(s.pitch-d[1]*.05,.16,.70);q.mesh=null;draw();return;}
    manual();
    const c=s.samples.at(-1).c, scale=e.shiftKey?.04:.16;
    add(complex(c.re+scale*d[0],c.im+scale*d[1]));
  });

  fig.dataset.mlMounted='1';
  q.resize();draw();
  new ResizeObserver(()=>{q.resize();draw();}).observe(q.canvas);
  if(q.galois) {
    const labels=new ResizeObserver(requestDraw);
    for(const b of Object.values(s.buttons))labels.observe(b);
  }
  new MutationObserver(()=>{q.inkMode();draw();}).observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});
  const hold=()=>{if(running){stop();draw();}};
  document.addEventListener('visibilitychange',()=>{if(document.hidden)hold();});
  reduce.addEventListener('change',hold);
  new IntersectionObserver(([entry])=>{
    if(!entry.isIntersecting)hold();
    else if(firstView && entry.intersectionRatio>=.66){
      firstView=false;
      if(!reduce.matches&&!q.galois){s.at=0;start();}
    }
  },{threshold:[0,.66]}).observe(fig);
}
for (const fig of document.querySelectorAll('figure[data-ml-kind]'))mount(fig);
