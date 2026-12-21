/* Quotients of a square. Orthographic projection with an explicit depth buffer.
   The square and the surface share one (u,v) chart, including the collapse map.
   All rasterization happens on the client; no external renderer, network or GPU. */
const tau=2*Math.PI, {cos,sin,abs,min,max,round,ceil,floor}=Math;
const rad=d=>d*tau/360;
const clip=(x,a,b)=>min(b,max(a,x));
const degrees=a=>round(a*360/tau);
const turn=y=>(y+540)%360-180;
const pt=(e,q)=>e.querySelector(q);
const N=456,mid=N/2,unit=191;
const c=(v)=>round(clip(v,0,255));
const fraction=i=>{if(i===0||i===16)return String(i/16);let j=16;while(i%2===0){j/=2;i/=2;}return i+"/"+j;};

// x points right, y points toward the viewer, z points up.
// meridian and parallel are the angles prior to rotating the camera.
function angles(k,u,v){
  if(k!==2)return [tau*u,tau*v];
  const x=2*u-1,y=1-2*v;
  return [Math.atan2(x,y),Math.PI*max(abs(x),abs(y))];
}
function camera(k,yaw,pitch){
  const a=rad(yaw),h=rad(pitch),cp=cos(h),sp=sin(h);
  function project(t,s){
    const r=k===0?.76:k===1?.69+.31*cos(s):.91*sin(s);
    const z=k===0?(s/Math.PI-1)*.84:k===1?.31*sin(s):-.91*cos(s);
    const d=t+a,x=sin(d),y=cos(d);
    // Surface normal, expressed in screen coordinates, for smooth shading.
    const m=k===0?1:k===1?cos(s):sin(s);
    const n=k===0?0:k===1?sin(s):-cos(s);
    const nz=m*y*cp+n*sp;
    const back=nz<0, sign=back&&k===0?-1:1;
    const nx=x*m*sign,ny=(m*y*sp-n*cp)*sign;
    const diffuse=max(0,-.39*nx-.61*ny+.68*nz*sign);
    const rim=1-abs(nz);
    const occlusion=k===1?.12*(1-cos(s)):k===0&&back?.27+.08*cos(s/2):0;
    return [mid+unit*r*x,mid+unit*(r*y*sp-z*cp),unit*(r*y*cp+z*sp),
      .18+diffuse*.78-occlusion-.23*rim*rim*rim,nz];
  }
  const map=(u,v)=>project(...angles(k,u,v));
  return {map,project};
}

// Render triangles once per viewpoint, interpolating depth and irradiance.
// Subdivision only controls the outline; neither lighting nor mesh depends on
// triangle boundaries. Points and curves below test against this same buffer.
function shell(k,cam,dark){
  const canvas=document.createElement("canvas");canvas.width=canvas.height=N;
  const ctx=canvas.getContext("2d");
  const frame=ctx.createImageData(N,N),p=frame.data;
  const z=new Float32Array(N*N).fill(-Infinity);
  const base=dark?[24,55,55]:[82,131,123],high=dark?[79,134,129]:[245,251,241];
  const palette=Array.from({length:256},(_,i)=>base.map((col,n)=>c(col+(high[n]-col)*(i/255))));
  function tri(a,b,d){
    if(k!==0&&a[4]<0&&b[4]<0&&d[4]<0)return;
    const x=b[0]-a[0],y=b[1]-a[1],s=d[0]-a[0],t=d[1]-a[1];
    const det=x*t-y*s;
    if(abs(det)<.000001)return;
    const top=max(0,ceil(min(a[1],b[1],d[1]))),bottom=min(N-1,floor(max(a[1],b[1],d[1])));
    const left=max(0,ceil(min(a[0],b[0],d[0]))),right=min(N-1,floor(max(a[0],b[0],d[0])));
    const ux=t/det,vx=-y/det,du=b[2]-a[2],dv=d[2]-a[2],lu=b[3]-a[3],lv=d[3]-a[3];
    for(let j=top;j<=bottom;j++){
      let u=((left-a[0])*t-(j-a[1])*s)/det,v=((j-a[1])*x-(left-a[0])*y)/det;
      for(let i=left;i<=right;i++,u+=ux,v+=vx){
        if(u<-.0001||v<-.0001||u+v>1.0001)continue;
        const value=a[2]+u*du+v*dv,idx=j*N+i;
        if(value<=z[idx])continue;
        z[idx]=value;
        const shade=palette[c((a[3]+u*lu+v*lv)*255)];
        const m=idx*4;
        p[m]=shade[0];p[m+1]=shade[1];p[m+2]=shade[2];p[m+3]=255;
      }
    }
  }
  const M=96,K=k===0?6:52,limit=k===2?Math.PI:tau;
  let prev;
  for(let i=0;i<=M;i++){
    const curr=Array.from({length:K+1},(_,j)=>cam.project(tau*i/M,limit*j/K));
    if(prev)for(let j=0;j<K;j++){
      tri(prev[j],curr[j],curr[j+1]);
      tri(prev[j],curr[j+1],prev[j+1]);
    }
    prev=curr;
  }
  // A narrow silhouette follows both the outside and the rim of the hole.
  for(let i=N;i<z.length-N;i++)if(z[i]>-Infinity&&
      (z[i]-z[i-1]>35||z[i]-z[i+1]>35||z[i]-z[i-N]>35||z[i]-z[i+N]>35)){
    const j=4*i;p[j]=dark?178:26;p[j+1]=dark?209:73;p[j+2]=dark?202:71;
  }
  ctx.putImageData(frame,0,0);
  const visible=v=>{
    const x=round(v[0]),y=round(v[1]),index=N*y+x;
    return z[index]<=v[2]+3.2;
  };
  const color=dark?["#abd5ff","#f7cf78","#ffb3a4"]:["#123f7c","#885104","#aa2917"];
  function draw(ctx,sample,stroke,width,behind=false,n=256){
    ctx.beginPath();ctx.strokeStyle=stroke;ctx.lineWidth=width;ctx.lineCap="round";ctx.lineJoin="round";
    let drawing=false;
    for(let i=0;i<=n;i++){
      const point=sample(i/n),on=visible(point);
      if((!behind&&!on)||(behind&&(on||i%11<6))){drawing=false;continue;}
      if(drawing)ctx.lineTo(point[0],point[1]);else ctx.moveTo(point[0],point[1]);
      drawing=true;
    }
    ctx.stroke();
  }
  const grid=dark?"rgba(201,239,228,.33)":"rgba(17,75,70,.34)";
  if(k===2){
    // Transport the *square's* grid to the quotient. In particular, all
    // fourteen grid lines really end at the same pole.
    for(let i=1;i<8;i++){
      draw(ctx,s=>cam.map(i/8,s),grid,1.25);
      draw(ctx,s=>cam.map(s,i/8),grid,1.25);
    }
  }else{
    for(let i=1;i<8;i++){
      draw(ctx,s=>cam.map(i/8,s),grid,1.35);
      draw(ctx,s=>cam.map(s,i/8),grid,1.35);
    }
    const a=t=>cam.map(0,t),b=t=>cam.map(t,0),d=t=>cam.map(t,1);
    for(const [f,col] of [[a,color[0]],[b,color[1]],...(k?[]:[[d,color[1]]])]){
      ctx.globalAlpha=.58;draw(ctx,f,col,2.85,true);ctx.globalAlpha=1;
      draw(ctx,f,col,5.65);
    }
  }
  return {canvas,visible,draw,color};
}

function putDot(ctx,q,color,fill=true,r=12){
  ctx.beginPath();ctx.arc(q[0],q[1],r,0,tau);
  ctx.fillStyle=fill?color:"#f9f6f0";ctx.fill();ctx.lineWidth=4;
  ctx.strokeStyle=fill?"#fffcf5":color;
  if(!fill)ctx.setLineDash([6,5]);ctx.stroke();ctx.setLineDash([]);
}

function showSurface(el,[k,i,j,a,b],t,cache){
  const dark=document.documentElement.dataset.theme==="dark";
  const id=[k,a,b,dark].join("-");
  if(cache.key!==id){
    cache.key=id;
    cache.cam=camera(k,a,b);
    cache.view=shell(k,cache.cam,dark);
  }
  const {cam,view}=cache,ctx=el.getContext("2d");
  const u=i/16,v=j/16;
  const pick=cam.map(u,v),see=view.visible(pick);
  ctx.clearRect(0,0,N,N);ctx.drawImage(view.canvas,0,0);
  if(k===2)putDot(ctx,cam.map(0,0),view.color[2],view.visible(cam.map(0,0)),6.8);
  if(i>0&&i<16&&j>0&&j<16){
    view.draw(ctx,w=>cam.map(u,w),view.color[0],2.65);
    view.draw(ctx,w=>cam.map(w,v),view.color[1],2.65);
  }
  putDot(ctx,pick,view.color[2],see,14.2);
  const position=t(see?"正面":"背面",see?"near":"far");
  const name=[t("圆柱面","Cylinder"),t("环面","Torus"),t("球面","Sphere")][k];
  el.setAttribute("aria-label",name+" · "+position+" · "+t("拖动旋转。键盘用方向键，回车转向选中点。","Drag to rotate or use arrow keys. Enter faces the chosen point."));
  return see;
}

function sheet([k,i,j],t){
  const wall=i===0||j===0||i===16||j===16;
  const px=x=>23+8.25*x,py=y=>152-8.25*y;
  const cir=(x,y,style)=>'<circle class="'+style+'" r="5.8" cx="'+px(x)+'" cy="'+py(y)+'"/>';
  const stroke=(d,cls)=>'<path d="'+d+'" class="'+cls+'"/>';
  let g='<rect x="23" y="20" width="132" height="132" class="surface-domain"/>';
  for(let n=2;n<16;n+=2)g+=stroke("M"+px(n)+" 20v132M23 "+py(n)+"h132","grid");
  if(!wall)g+=stroke("M"+px(i)+" 20v132","seam-a narrow")+stroke("M23 "+py(j)+"h132","seam-b narrow");
  if(k===2)g+=stroke("M23 20H155V152H23Z","collapse-rim");
  else {
    const ay=j>8?120:56,ax=i<8?119:54;
    g+=stroke("M23 20V152M155 20V152M19 "+ay+"l4-7 4 7M151 "+ay+"l4-7 4 7","seam-a");
    g+=stroke("M23 20H155M23 152H155","seam-b"+(k===0?" waiting":""));
    if(k===1)g+=stroke("M"+ax+" 16l7 4-7 4M"+ax+" 148l7 4-7 4","seam-b");
  }
  const xs=(i===0||i===16)&&k!==2?[0,16]:[i],ys=(j===0||j===16)&&k===1?[0,16]:[j];
  for(const u of xs)for(const v of ys)if(i!==u||j!==v)g+=cir(u,v,"mate");
  if((i===0||i===16)&&k<2)g+=stroke("M30 "+py(j)+"H148","fold-guide");
  if((j===0||j===16)&&k===1)g+=stroke("M"+px(i)+" 27V145","fold-guide");
  g+=cir(i,j,"focus");
  g+=eqLabel(166,156,"u","axis")+eqLabel(18,12,"v","axis");
  return '<svg viewBox="0 0 176 176" role="img" aria-label="'+t("正方形","Square")+
    ' · u = '+fraction(i)+', v = '+fraction(j)+'">'+g+'</svg>';
}

import {eqLabel, formula} from "./geometry-type.js";
export function surfacePlate(t){
  const presets=[[0,8],[16,8],[8,0],[8,8],[16,16]];
  const types=[t("粘左右边","Join sides"),t("再粘上下边","Join rims"),t("压掉两圈","Collapse loops")];
  const cache={};
  const range=(n,x)=>'<label><span>'+formula(x)+'</span><input type="range" data-axis="'+n+'" min="0" max="16"><output></output></label>';
  const button=(x,i,kind)=>'<button type="button" data-'+kind+'="'+i+'">'+x+'</button>';
  const face=([k,i,j])=>{
    const [x,y]=angles(k,i/16,j/16);
    if(k===0)return {3:turn(-degrees(x)+22),4:18};
    // At the inside equator the torus occludes a head-on view. Look into
    // the hole obliquely from above or below for a clear line of sight.
    if(k===1)return {3:turn(-degrees(x)+(cos(y)<0?180:0)+10),4:cos(y)<-.4?(sin(y)<-.12?-63:63):sin(y)<-.15?-42:42};
    return {3:turn(-degrees(x)+15),4:clip(degrees(y)-90,-67,67)};
  };
  return {
    title:t("从正方形上选一点","Choose a point on the square"),
    types,range:[[0,2],[0,16],[0,16],[-180,180],[-78,78]],start:[2,0,8,-42,20],
    frame(){
      const presets=[t("左边","Left"),t("右边","Right"),t("底边","Bottom"),t("中心","Center"),t("角点","Corner")];
      return '<div class="plate-head"><span>'+this.title+'</span></div>'+
        '<div class="geo-options surface-modes" role="group" aria-label="'+t("粘合步骤","Gluing step")+'">'+types.map((x,i)=>button(x,i,"geo-case")).join("")+'</div>'+
        '<div class="geo-art surface-pair">'+
          '<div class="sheet"></div><span class="apply-map" aria-hidden="true">⟶</span>'+
          '<canvas role="img" width="'+N+'" height="'+N+'" tabindex="0"></canvas>'+
          '<span data-coordinates></span><span data-surface></span></div>'+
        '<div class="geo-sliders">'+range(1,"u")+range(2,"v")+'</div>'+
        '<div class="geo-quick">'+presets.map((x,i)=>button(x,i,"pick")).join("")+'</div>'+
        '<div class="surface-focus"><span data-where></span> <button type="button" data-face></button></div>'+
        '<figcaption aria-live="polite"></figcaption>';
    },
    change(k,s){s[0]=k;s[3]=[-42,136,18][k];s[4]=[18,38,28][k];},
    pick(i,s){s[1]=presets[i][0];s[2]=presets[i][1];},
    grab(art,set,s){
      const container=art.parentElement;
      const el=pt(art,"canvas"),sheet=pt(art,".sheet");
      const view=pt(container,"[data-face]");
      const look=()=>set(face(s));
      view.addEventListener("click",()=>{
        if(container.classList.contains("occluded"))look();
        else set({3:turn(s[3]+180),4:-s[4]});
      });
      function touch(obj,position){
        let anchor=null;
        obj.addEventListener("pointerdown",e=>{
          if(e.button||anchor!==null)return;
          anchor={id:e.pointerId,x:e.clientX,y:e.clientY,a:s[3],b:s[4]};
          obj.setPointerCapture(e.pointerId);
          position(e,anchor);
        });
        obj.addEventListener("pointermove",e=>{
          if(e.pointerId===anchor?.id)position(e,anchor);
        });
        obj.addEventListener("lostpointercapture",()=>{anchor=null;});
      }
      touch(sheet,e=>{
        const b=sheet.getBoundingClientRect();
        set({1:round((176*(e.clientX-b.left)/b.width-23)/8.25),2:round((152-176*(e.clientY-b.top)/b.height)/8.25)});
      });
      touch(el,(e,o)=>set({3:turn(o.a+round((e.clientX-o.x)*260/el.clientWidth)),4:o.b+round((e.clientY-o.y)*184/el.clientWidth)}));
      const delta={ArrowLeft:[-12,0],ArrowRight:[12,0],ArrowUp:[0,-12],ArrowDown:[0,12]};
      el.addEventListener("keydown",e=>{
        if(e.key==="Enter"){e.preventDefault();look();return;}
        if(!(e.key in delta))return;
        e.preventDefault();const [a,b]=delta[e.key];
        set({3:turn(s[3]+a),4:s[4]+b});
      });
    },
    update(art,state){
      const [k,i,j,yaw,pitch]=state,box=art.parentElement;
      const vx=i===0||i===16,vy=j===0||j===16;
      pt(art,".sheet").innerHTML=sheet(state,t);
      const see=showSurface(pt(art,"canvas"),state,t,cache);
      const u=fraction(i),v=fraction(j);
      pt(art,"[data-coordinates]").innerHTML=formula("("+u+", "+v+")");
      pt(art,"[data-surface]").innerHTML=[t("圆柱面","Cylinder"),t("环面","Torus")+"　"+formula("S¹ × S¹"),t("球面","Sphere")+"　"+formula("S¹ ∧ S¹")][k];
      box.classList.toggle("occluded",!see);
      pt(box,"[data-where]").textContent=see?t("实心点在可见面。拖动曲面旋转。","Solid dot in view. Drag to rotate."):t("虚圈标出被挡住的点。","The dashed ring is hidden from view.");
      pt(box,"[data-face]").textContent=see?t("看另一面","Other side"):t("转到正面","Show point");
      for(const b of box.querySelectorAll("[data-pick]")){
        const p=presets[+b.dataset.pick];
        b.setAttribute("aria-pressed",String(p[0]===i&&p[1]===j));
      }
      let note;
      if(!k)note=vx?t("左右两边上高度相同的两个点在蓝色接缝处重合。沿接缝上下走，还能分清圆柱的两条金色边。","Points at the same height on opposite sides meet at the blue seam. Walk up or down it. Its ends still lie on two distinct gold rims."):
        vy?t("上、下两边各自围成一个圆周。它们在圆柱上还是分开的，下一步再把它们粘起来。","The top and bottom edges each form a rim. The rims are still distinct on the cylinder. Identify them in the next step."):
        t("这个点不在蓝色接缝上。沿金色细线移动，走到一头就能从另一头回来。","The point lies off the blue seam. Follow the thin gold line until you can return from the opposite side.");
      else if(k===1)note=vx&&vy?t("四个角都落在两条圈的交点。蓝圈绕过管身，金圈绕着中间的孔。两圈合起来是楔和。","All four corners meet where the blue meridian crosses the gold longitude. The two circles together form the wedge."):
        vx?t("蓝色接缝的两端刚刚相遇，接缝也成了一圈。改变 v 走一圈，再取角点，找出蓝圈和金圈的交点。","Joining the rims closed the blue seam into a loop. Vary v to follow it, then choose a corner to find its meeting with the gold loop."):
        vy?t("两条金色边沿同一方向粘成一圈。改变 u，红点便沿着围住中间孔洞的那条圈移动。","The two gold rims meet in a single loop. Vary u to travel along it around the hole."):
        t("正方形内部的点彼此分开。选择角点，看两圈在何处相交。再试试压掉两圈。","Interior points remain distinct. Select a corner to find the intersection of the two loops before collapsing them.");
      else note=vx||vy?t("整条红色边界都到了北极。沿任意一条边拖动，右边的点保持不动。移到内部，它就会离开北极。","Every boundary point maps to the north pole. Drag along any edge and the image stays still. Move inside and the point leaves the pole."):
        i===8&&j===8?t("中心映到南极。顺着任意一条半径朝边界走，最终都会来到同一个北极。","The center maps to the south pole. Follow any ray toward the boundary. They all end at the same north pole."):
        t("正方形里的每条网格线在两头都碰到边界。所以在球面上，这些线都从北极出发，又在那里合拢。","Each grid line in the square meets the boundary at both ends. Its image on the sphere starts and ends at the north pole.");
      return {outputs:[u,v],note,description:[t("转角","Rotation")+" "+yaw+"°",t("仰角","Tilt")+" "+pitch+"°",see?t("点可见","point visible"):t("点在背面","point occluded")]};
    }
  };
}
