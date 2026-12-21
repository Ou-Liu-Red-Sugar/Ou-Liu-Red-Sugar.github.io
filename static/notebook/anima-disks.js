import {eqLabel, formula, uiLabel} from "./geometry-type.js";

/* Two closed coordinate disks model the Riemann sphere. Radius is encoded by
   d = min(|t|, |s|); the sign of lat chooses the disk. This keeps infinity and
   zero in the same finite range without approximating either by a large number. */
const tau=2*Math.PI, sin=Math.sin, cos=Math.cos;
const clamp=(v,lo,hi)=>Math.max(lo,Math.min(hi,v));
const f=x=>Number(x.toFixed(3)).toString().replace("-","−");
const gcd=(a,b)=>b?gcd(b,a%b):a;
const quotient=(a,b)=>{
  if(!b)return "∞";
  const k=gcd(a,b);
  return b===k?String(a/k):a/k+"/"+b/k;
};
const absolute=lat=>!Number.isInteger(lat)?f(lat<0?1+lat/12:12/(12-lat)):lat<=0?quotient(12+lat,12):quotient(12,12-lat);
const ink="var(--ink)",muted="var(--muted)",paper="var(--paper)";
const blue="var(--blue)",green="var(--accent)",red="var(--red)";
const mix=(color,p)=>"color-mix(in srgb,"+color+" "+p+"%, "+paper+")";
const circle=(x,y,r,fill,stroke="none",sw=1,attr="")=>
  '<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="'+sw+'" '+attr+'/>';
const path=(d,color,sw=1,dash="",fill="none")=>
  '<path d="'+d+'" stroke="'+color+'" stroke-width="'+sw+'" fill="'+fill+'" stroke-dasharray="'+dash+'"/>';
const label=(x,y,s,color,size,anchor="middle")=>eqLabel(x,y,s,"",anchor,color,size);
const ratio=(value,lat,which)=>{
  const length=absolute(which==="t"?lat:-lat);
  const z=(which==="t"?value:360-value)%360;
  if(length==="∞")return "";
  if(length==="0")return "0";
  const sign=z===180||z===270?"−":"";
  if(z%90===0&&Number.isInteger(lat))return sign+(z%180?((length==="1"?"":length)+"i"):length);
  return null;
};
function info(theta,lat,tr){
  const t=ratio(theta,lat,"t"),s=ratio(theta,lat,"s");
  const a=theta*tau/360,d=1-Math.abs(lat)/12;
  const z=(lat>0?1:-1)*(1-d*d)/(1+d*d),rho=2*d/(1+d*d);
  const numeric=(left)=>{
    const scale=(left?lat:-lat)>0?1/d:d;
    const im=(left?1:-1)*sin(a)*scale;
    return f(scale*cos(a))+(im<0?" − ":" + ")+f(Math.abs(im))+"i";
  };
  const eq=t===""?"[1 : 0] = ∞":s===""?"[0 : 1]":
    t==null?"t ≈ "+numeric(true)+"，s ≈ "+numeric(false):"["+t+" : 1] = [1 : "+s+"]";
  const values=[t,s].map((v,i)=>{
    if(v==="")return tr("图外","Outside chart");
    if(v==null)return (i?"|s|":"|t|")+(Number.isInteger(lat)?" = ":" ≈ ")+absolute(i?-lat:lat);
    return (i?"s = ":"t = ")+v;
  });
  return {a,z,rho,eq,values};
}
// Look straight at the equator. A half turn about the polar axis exchanges
// the visible sides and reverses screen X, without changing either coordinate.
function sphere(r,x,y,data,fs,side){
  const X=side*data.rho*cos(data.a), Z=data.z, depth=side*data.rho*sin(data.a);
  let html='<g transform="translate('+x+' '+y+')">';
  html+=circle(0,0,r,mix(green,10));
  html+=path("M"+(-r)+" 0A"+r+" "+r+" 0 0 0 "+r+" 0Z","none",0,"",mix(blue,12));
  function meridian(scale,stroke,width,dash=""){
    if(Math.abs(scale)<1e-6)html+=path("M0 "+(-r)+"V"+r,stroke,width,dash);
    else html+=path("M0 "+(-r)+"A"+Math.abs(scale*r)+" "+r+" 0 0 "+(scale>0?1:0)+" 0 "+r,stroke,width,dash);
  }
  for(let k=1;k<8;k++)meridian(cos(k*tau/16),mix(ink,25),.7);
  for(const k of [-3,-2,-1,1,2,3]){
    const d=r*cos(k*tau/16);
    html+=path("M"+(-d)+" "+(r*sin(k*tau/16))+"H"+d,mix(k<0?green:blue,32),.75);
  }
  html+=path("M"+(-r)+" 0H"+r,ink,1.35);
  html+=circle(0,0,r,"none",muted,1.15);
  if(data.rho>0)meridian(side*cos(data.a),mix(red,84),1.55,depth<-.001?"3 3":"");
  html+=circle(0,-r,3.35,green,paper,1,'data-pole="north"')+circle(0,r,3.35,blue,paper,1,'data-pole="south"');
  html+=label(0,-r-8,"∞",green,fs+2)+label(0,r+19,"0",blue,fs+1);
  html+=circle(side*r,0,2.65,ink)+label(side*(r+13),5,"1",ink,fs);
  html+=circle(r*X,-r*Z,5.8,depth<-.001?paper:red,depth<-.001?red:paper,1.8,
    'data-on-sphere=""'+(depth<-.001?' stroke-dasharray="3 1.5"':""));
  html+='<circle class="movable" data-wheel="2" r="'+(r+6)+'" fill="transparent"/>';
  return {html:html+"</g>",depth};
}

export function mountDisks(root,tr){
  const full=root.querySelector('[data-disks="full"]'),one=sel=>full.querySelector(sel);
  const angle=one("[data-angle]"),radius=one("[data-radius]"),flip=one("[data-flip]");
  const area=one(".a-art"),result=one(".a-equator");
  const reduced=matchMedia("(prefers-reduced-motion:reduce)");
  let theta=90,lat=0,flipped=false,reverse=false,drag=null;
  const turn=document.createElement("button"),guide=document.createElement("div");
  turn.type="button";turn.dataset.reverse="";
  flip.insertAdjacentElement("afterend",turn);
  guide.className="a-drag-hint";
  area.after(guide);
  turn.addEventListener("click",()=>{reverse=!reverse;input();});
  function render(frame){
    const art=frame.querySelector(".a-art"),w=Math.floor(art.clientWidth);
    if(w<100)return;
    const narrow=w<560;
    const pos=lat,theta0=theta,data=info(theta0,pos,tr);
    const r=Math.min(narrow?67:80,w*(narrow?.168:.113)),R=narrow?r*1.21:r*1.23;
    const lx=w*(narrow?.235:.15),rx=w*(narrow?.765:.479),sx=narrow?w/2:w*.816;
    const cy=narrow?r+31:Math.max(r+31,R+32),sy=narrow?cy+r+R+56:cy;
    const height=sy+R+(narrow?26:40),fs=Math.min(18,Math.max(14,w/(narrow?23:34)));
    const wheels=[];
    function disk(x,side){
      const isT=side===0;
      const active=pos===0||isT===(pos<0),color=isT?blue:green;
      const direction=isT&&flipped?-1:1,sign=isT?-direction:1;
      const magnitude=1-Math.abs(pos)/12;
      const px=r*magnitude*cos(data.a),py=r*magnitude*sin(data.a)*(isT?-1:1);
      wheels.push({x,y:cy,r,sign});
      let h='<g transform="translate('+x+' '+cy+')">';
      h+='<g transform="scale(1 '+direction+')"><g '+(isT?'data-turn-group=""':'')+' opacity="'+(active?1:.4)+'">';
      h+=circle(0,0,r,mix(color,7),color,1.55);
      {
        for(const d of [.25,.5,.75])h+=circle(0,0,d*r,"none",mix(color,29),.72);
        for(let k=0;k<6;k++){
          const a=k*tau/12,u=cos(a)*r,v=sin(a)*r;
          h+=path("M"+u+" "+v+"L"+(-u)+" "+(-v),mix(color,30),.64);
        }
      }
      h+=path("M"+(-r)+" 0H"+r,color,.85,"3 3")+path("M0 "+(-r)+"V"+r,mix(color,45),.8);
      h+=circle(0,0,2.65,color)+circle(r,0,2.7,ink);
      if(active){
        h+=path("M0 0L"+px+" "+py,red,1.55);
        h+=circle(px,py,5.8,red,paper,1.8);
      }
      h+="</g></g>";
      const vy=py*direction;
      if(!active||Math.hypot(px-.8*r,vy+8)>17)h+=label(.8*r,-6,"1",ink,fs-1);
      if(!active||magnitude>.4&&Math.hypot(px+10,vy-11)>16)h+=label(-10,16,"0",color,fs-1);
      const val=data.values[side];
      // A coordinate label follows its point to the appropriate side of
      // the disk. Keep it horizontal, including when the t disk is flipped.
      const above=active&&vy<-.1;
      const sideY=above?-r-11:r+22,sideX=active?px*.32:0;
      if(active&&Math.abs(vy)>.25*r){
        const endY=above?-r-6:r+6;
        const length=Math.hypot(px-sideX,vy-endY);
        if(length>10){
          const s=8/length;
          h+=path("M"+(px+s*(sideX-px))+" "+(vy+s*(endY-vy))+"L"+sideX+" "+endY,mix(red,78),1,"2 2");
        }
      }
      h+=label(sideX,sideY,val,active?red:muted,fs);
      h+='<circle class="movable" data-wheel="'+side+'" r="'+(r+5)+'" fill="transparent"/>';
      return h+"</g>";
    }
    const globe=sphere(R,sx,sy,data,fs,reverse?-1:1);
    const mid=(lx+rx)/2;
    let html=disk(lx,0)+disk(rx,1)+globe.html;
    html+=label(mid,cy-5,"s = 1/t",ink,Math.min(fs,(rx-lx-2*r-3)/3.3));
    const a=mid-(rx-lx-2*r)*.33,b=mid+(rx-lx-2*r)*.33;
    html+=path("M"+a+" "+(cy+7)+"H"+b+"m-5 -3 5 3-5 3M"+a+" "+(cy+7)+"l5 -3m-5 3 5 3",muted,1);
    if(narrow){
      for(const [x,side] of [[lx,-1],[rx,1]]){
        const start=cy+r+32,finish=sy-R*.74;
        const tip=w*.5+side*R*.84;
        html+=path("M"+x+" "+start+"m-3 5 3-5 3 5m-3-5V"+finish+"H"+tip+"m"+side*5+" -3 "+(-side*5)+" 3 "+side*5+" 3",side<0?blue:green,1);
      }
    }else{
      const join=cy+R+32,edge=sx-R*.68,target=sy+R*.8;
      for(const [i,x] of [lx,rx].entries()){
        const color=i===0?blue:green;
        html+=path("M"+x+" "+(cy+r+28)+"m-3 5 3-5 3 5m-3-5V"+join+"H"+(i===0?rx:edge),color,1.25);
        html+=circle(x,join,2.55,color);
      }
      html+=path("M"+edge+" "+join+"V"+target+"m-4 6 4-6 4 6",ink,1.3);
    }
    const title=tr("两张单位圆盘按倒数关系拼成球面。","The disks glue by inversion to form a sphere. ")+data.eq;
    art.innerHTML='<svg role="img" aria-label="'+title+'" viewBox="0 0 '+w+' '+height+'" width="'+w+'" height="'+height+'">'+html+'</svg>';
    wheels.push({x:sx,y:sy,r:R});art.wheels=wheels;
    const side=globe.depth<-.001?tr("背面","Far side"):Math.abs(globe.depth)<.001?tr("轮廓","Silhouette"):tr("正面","Near side");
    guide.textContent=tr("在任一张盘或球面上拖动。","Drag on either disk or the sphere. ")+
      (globe.depth<-.001?tr("虚圈标出背面的点。","The dashed ring is on the far side."):
       Math.abs(globe.depth)<.001?tr("红点在球的轮廓上。","The point is on the outline."):
       tr("红点在球的正面。","The point is on the near side."));
    result.innerHTML=data.eq.split("，").map(formula).join("　")+' <small hidden>'+side+'</small>';
  }
  function draw(){
    render(full);
    turn.textContent=reverse?tr("转回正面","View front"):tr("转到背面","View back");
    turn.setAttribute("aria-pressed",String(reverse));
    angle.value=theta;radius.value=lat;
    angle.disabled=Math.abs(lat)===12;
    angle.setAttribute("aria-valuetext",theta+"°");
    radius.setAttribute("aria-valuetext",(Number.isInteger(lat)?"|t| = ":"|t| ≈ ")+absolute(lat));
    one("[data-theta]").innerHTML=angle.disabled?"—":formula(theta+"°");
    one("[data-abs]").innerHTML=formula(absolute(lat));
    flip.innerHTML=flipped?tr("翻回 "+formula("t")+" 盘","Turn back"):tr("翻转 "+formula("t")+" 盘","Flip the "+formula("t")+"-disk");
    flip.setAttribute("aria-pressed",String(flipped));
    for(const el of full.querySelectorAll("[data-lat]"))el.setAttribute("aria-pressed",String(+el.dataset.lat===lat));
    const msg=lat===0?(flipped?
      tr("两个红点现在对齐了。沿圆周拖动，看看球面上的点如何绕赤道走一圈。","The red marks line up. Drag around either rim to follow the same projective point."):
      tr("两边的 1 都在右端。沿实轴翻转左盘，看看红点能不能对齐。","Both disks have 1 at the right. Flip the left disk about the real axis.")):
      lat===-12?tr("左盘圆心是南极。这里 t 为零，不能取倒数，右边整张仿射坐标卡都看不见它。","The center of the left disk is the south pole. At t = 0 the reciprocal is undefined, so this point lies outside the entire right chart."):
      lat===12?tr("右盘圆心是北极。此处 s 为零，恰好补上左边仿射坐标卡所缺的无穷远点。","The center of the right disk is the north pole. Here s = 0 gives the point at infinity missing from the left affine chart."):
      lat<0?tr("红点进了左盘。右边的坐标依旧存在，只是模大于 1，落在所画的单位圆盘之外。","The mark is inside the left disk. Its coordinate in the other chart still exists, but its modulus exceeds 1."):
      tr("红点进了右盘。左边的坐标仍然存在，只有到北极时才会离开左边的仿射坐标卡。","The mark is inside the right disk. Its left coordinate still exists. Only the north pole lies outside the left affine chart.");
    const caption=one("[data-disk-caption]");
    if(caption.dataset.value!==msg){caption.dataset.value=msg;caption.innerHTML=uiLabel(msg);}
  }
  const notify=()=>full.dispatchEvent(new Event("a-state",{bubbles:true}));
  function input(){draw();notify();}
  angle.addEventListener("input",()=>{theta=angle.valueAsNumber;input()});
  radius.addEventListener("input",()=>{lat=radius.valueAsNumber;input()});
  for(const button of full.querySelectorAll("[data-lat]"))button.addEventListener("click",()=>{lat=+button.dataset.lat;input()});
  function locate(e){
    if(!drag||drag.id!==e.pointerId)return;
    const svg=area.querySelector("svg"),d=area.wheels[drag.wheel];
    const p=new DOMPoint(e.clientX,e.clientY).matrixTransform(svg.getScreenCTM().inverse());
    let x=p.x-d.x,y=p.y-d.y,a;
    if(drag.wheel===2){
      // Lift a screen point to the chosen half of X²+Y²+Z²=1.  The sign of
      // Z chooses the chart. d²=(1-|Z|)/(1+|Z|) remains finite at both poles.
      const k=Math.max(d.r,Math.hypot(x,y));
      let z=clamp(-y/k,-1,1);
      if(Math.abs(z)<2/d.r)z=0;
      if(Math.hypot(x,Math.abs(y)-d.r)<5)z=Math.sign(z);
      const u=clamp(x/k,-Math.sqrt(1-z*z),Math.sqrt(1-z*z));
      const depth=Math.sqrt(Math.max(0,1-u*u-z*z)),sgn=reverse?-1:1;
      if(Math.abs(z)<1)a=Math.atan2(sgn*depth,sgn*u);
      lat=Math.sign(z)*12*(1-Math.sqrt((1-Math.abs(z))/(1+Math.abs(z))));
    }else{
      const length=Math.hypot(x,y);
      if(length>=3)a=Math.atan2(y*d.sign,x);
      const k=length<3?0:length>=d.r-2?1:length/d.r;
      lat=(drag.wheel===0?-1:1)*12*(1-k);
    }
    if(a!=null)theta=(Math.round(a*360/tau)+360)%360;
    lat=Math.round(lat*100)/100;
    if(Math.abs(lat-Math.round(lat))<.07)lat=Math.round(lat);
    draw();
  }
  area.addEventListener("pointerdown",e=>{
    if(e.button||drag||e.target.dataset.wheel==null)return;
    drag={id:e.pointerId,wheel:+e.target.dataset.wheel};
    area.setPointerCapture(e.pointerId);locate(e);
  });
  area.addEventListener("pointermove",locate);
  for(const event of ["pointerup","pointercancel","lostpointercapture"])area.addEventListener(event,e=>{
    if(drag?.id===e.pointerId){drag=null;notify();}
  });
  flip.addEventListener("click",e=>{
    flipped=!flipped;input();
    const layer=one("[data-turn-group]");
    layer?.getAnimations().forEach(animation=>animation.cancel());
    if(layer&&!reduced.matches&&e.detail)layer.animate([{transform:"scaleY(-1)"},{transform:"scaleY(1)"}],{duration:260,easing:"cubic-bezier(.37,.02,.3,1)"});
  });
  const observer=new ResizeObserver(list=>{
    requestAnimationFrame(()=>{for(const r of list)if(r.target.isConnected)render(r.target);});
  });
  observer.observe(full);
  return {
    draw, read(params){
      const read=(name,lo,hi,d)=>/^-?\d{1,3}$/.test(params.get(name)||"")?clamp(+params.get(name),lo,hi):d;
      theta=read("theta",0,360,90);lat=read("lat",-12,12,0);
      reverse=params.get("hemi")==="back";
      if(/^-?\d{1,2}\.\d{1,2}$/.test(params.get("lat")||""))lat=clamp(+params.get("lat"),-12,12);
      flipped=params.get("flip")==="1";draw();
    },
    write(url){
      if(reverse)url.searchParams.set("hemi","back");
      if(theta!==90)url.searchParams.set("theta",theta);
      if(lat)url.searchParams.set("lat",lat);
      if(flipped)url.searchParams.set("flip","1");
    }
  };
}
