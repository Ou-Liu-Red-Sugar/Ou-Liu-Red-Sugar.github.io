import { htmlMath, walkMath, watchFigures } from "./math-labels.js";
(function(){
  if (window.__bmInit) return;
  window.__bmInit = true;

  function mulberry32(a){
    return function(){
      a |= 0; a = a + 0x6D2B79F5 | 0;
      var t = Math.imul(a ^ a >>> 15, 1 | a);
      t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
      return ((t ^ t >>> 14) >>> 0) / 4294967296;
    };
  }
  function genSigns(len, seed){
    var rng = mulberry32(seed), out = new Int8Array(len);
    for (var i = 0; i < len; i++) out[i] = rng() < 0.5 ? -1 : 1;
    return out;
  }
  function binomRow(n){
    var p = new Float64Array(n + 1);
    var logFact = new Float64Array(n + 1);
    for (var i = 1; i <= n; i++) logFact[i] = logFact[i - 1] + Math.log(i);
    var ln2 = n * Math.LN2;
    for (var k = 0; k <= n; k++) p[k] = Math.exp(logFact[n] - logFact[k] - logFact[n - k] - ln2);
    return p;
  }
  function fmt(v, d){
    if (!Number.isFinite(v)) return '—';
    var s = v.toFixed(d);
    if (/^-0(\.0+)?$/.test(s)) s = s.slice(1);
    return s.replace('-', '−');
  }
  function fmtSigned(v, d){
    if (!Number.isFinite(v)) return '—';
    var s = Math.abs(v).toFixed(d);
    if (/^0(\.0+)?$/.test(s)) return s;
    return (v < 0 ? '−' : '+') + s;
  }
  function setActive(group, attr, val){
    group.querySelectorAll('[' + attr + ']').forEach(function(b){
      var on = b.getAttribute(attr) === String(val);
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
  }

  // Pointer and keyboard share the same underlying range input. Reuse
  // screenCTM, so scroll, browser zoom and narrow SVG viewports agree.
  function probe(fig, name, step, value, from, to, pick, {panels, keyStep} = {}) {
    const line = document.createElement('label');
    line.className = 'bm-scrub tex2jax_ignore';
    line.innerHTML = '<span>'+name+'</span><input class="bm-range" type="range" min="0" max="1"><output></output>';
    const slider = line.querySelector('input'), counter = line.querySelector('output');
    slider.setAttribute('aria-label',name);
    if(name.endsWith(" k"))line.querySelector("span").innerHTML=name.slice(0,-1)+'<i class="bm-label">k</i>';
    const chart = fig.querySelector('.bm-frame');
    slider.step = step;
    slider.value = value;
    chart.after(line);
    function update(v) {
      slider.value = Math.max(0,Math.min(1,v));
      pick(+slider.value);
    }
    slider.addEventListener('input',()=>pick(+slider.value));
    // The fixed-time probe can also land exactly on a peak such as 1/512.
    // Keep that resolution for the pointer without forcing 25,600 key presses.
    if (keyStep) slider.addEventListener('keydown',e=>{
      const count={ArrowRight:1, ArrowUp:1, ArrowLeft:-1, ArrowDown:-1, PageUp:10, PageDown:-10}[e.key];
      if(!count || e.altKey || e.ctrlKey || e.metaKey) return;
      e.preventDefault();
      update(+slider.value + count*(e.shiftKey?step:keyStep));
    });
    const xOf=e=>{
      const m=chart.getScreenCTM();
      return m ? new DOMPoint(e.clientX,e.clientY).matrixTransform(m.inverse()).x : NaN;
    };
    let drag;
    function move(e,end=false) {
      if(!drag || drag.id!==e.pointerId || line.hidden) return;
      if(!drag.active) {
        const dx=Math.abs(e.clientX-drag.x), dy=Math.abs(e.clientY-drag.y);
        if (dy>5 && dy>dx) {drag=null;return;}
        if(!end && dx<5) return;
        drag.active=true;
      }
      const x=xOf(e);
      if(!Number.isFinite(x))return;
      const fraction=(x-drag.left)/(drag.right-drag.left);
      update(Math.max(0,Math.min(1,fraction))*drag.duration);
    }
    chart.addEventListener('pointerdown',e=>{
      if(!e.isPrimary || e.button!==0 || line.hidden) return;
      const x=xOf(e);
      if(!Number.isFinite(x))return;
      // Choose one time scale on contact and keep it for the whole gesture.
      const [a,b]=panels?.()||[[from,to]];
      const [left,right,duration=1]=b && x>(a[1]+b[0])/2 ? b : a;
      drag={id:e.pointerId,x:e.clientX,y:e.clientY,left,right,duration,active:e.pointerType!=='touch'};
      chart.setPointerCapture(e.pointerId);
      move(e);
    });
    chart.addEventListener('pointermove',e=>move(e));
    chart.addEventListener('pointerup',e=>{if(drag?.id===e.pointerId){move(e,true);drag=null;}});
    chart.addEventListener('lostpointercapture',e=>{if(drag?.id===e.pointerId)drag=null;});
    return (v,str,interval=step,hidden=false)=>{
      line.hidden=hidden;
      chart.classList.toggle('bm-can-probe',!hidden);
      slider.step=interval;
      slider.value=v;
      counter.value=str;
      slider.setAttribute('aria-valuetext',str);
    };
  }

  // End-point probabilities use the binomial mass function, not a fitted
  // normal distribution. Both panels use the same vertical scale.
  function initScaling(fig) {
    const zh=fig.dataset.bmLang==='zh';
    const dyn=fig.querySelector('[data-bm-layer="dynamic"]');
    const cap=fig.querySelector('[data-bm-caption]'), readout=fig.querySelector('[data-bm-readout]');
    let alpha=.5, n=16, seed=20261242, signs=genSigns(256,seed), fraction=1;
    const scrub=probe(fig,zh?'步数 k':'Step k',1/n,fraction,44,300,v=>{fraction=v;render();});
    function render() {
      const dx=n**(-alpha), variance=n*dx*dx, sd=Math.sqrt(variance);
      const k=Math.round(fraction*n), time=k/n;
      scrub(time,k+' / '+n,1/n);
      const w=[0];
      for(const bit of signs.slice(0,n))w.push(w[w.length-1]+bit*dx);
      const range=Math.max(2,Math.ceil(2*sd),Math.ceil(Math.max(...w.map(Math.abs))));
      const sx=i=>44+256*i/n, sy=y=>92-y*56/range;
      const xy=(i,y)=>sx(i).toFixed(2)+' '+sy(y).toFixed(2);
      fig.querySelectorAll('text[x="37"]').forEach((el,i)=>{el.textContent=String((2-i)*range/2).replace('-','−');});
      const parts=[];
      const colour=alpha===.5?'bm-green':'bm-red';
      const sigma=alpha===1?'√(t/n)':alpha===.5?'√t':'n<tspan class="bm-sup" dy="-5">1/4</tspan><tspan dy="5">√t</tspan>';
      parts.push('<rect x="25" y="7" width="17" height="11" fill="var(--bm-wash)" stroke="var(--bm-green)" stroke-dasharray="4 2"/>');
      parts.push('<text x="49" y="18" class="bm-start bm-sm bm-green">±σ(t) = ±'+sigma+'</text>');
      parts.push('<text x="300" y="18" class="bm-end bm-sm bm-blue">W = '+fmtSigned(w[k],3)+'</text>');
      parts.push('<text x="370" y="18" class="bm-xs '+colour+'">'+(zh?'终点分布':'End point')+'</text>');
      const mid=sy(sd/2), low=sy(-sd/2);
      const band='M44 92Q44 '+mid+' 300 '+sy(sd)+'V'+sy(-sd)+'Q44 '+low+' 44 92';
      parts.push('<path fill="var(--bm-wash)" d="'+band+'"/>');
      if(n<=16){
        const lattice=[];
        for(let j=0;j<n;j++) for(let r=-j;r<=j;r+=2) for(const sign of [-1,1]){
          if(Math.max(Math.abs(r),Math.abs(r+sign))*dx<=range+1e-6)
            lattice.push('M'+xy(j,r*dx)+'L'+xy(j+1,(r+sign)*dx));
        }
        parts.push('<path class="bm-lattice" d="'+lattice.join('')+'"/>');
      }
      parts.push('<path class="bm-stroke bm-green" stroke-dasharray="4 4" style="stroke-width:1.25" d="M44 92Q44 '+mid+' 300 '+sy(sd)+'M44 92Q44 '+low+' 300 '+sy(-sd)+'"/>');
      if(alpha===.25){
        parts.push('<path class="bm-stroke bm-red" style="stroke-width:1.25" stroke-dasharray="7 3" d="M44 '+sy(2)+'H300M44 '+sy(-2)+'H300"/>');
      }
      const coordinates=w.map((y,i)=>xy(i,y));
      const active='M'+coordinates.slice(0,k+1).join('L');
      parts.push('<path class="bm-stroke bm-blue" opacity=".32" d="M'+coordinates.join('L')+'"/>');
      parts.push('<path class="bm-stroke bm-blue bm-trace" style="stroke-width:'+(n>64?1.45:2.1)+'" d="'+active+'"/>');
      const x=sx(k), y=sy(w[k]), outside=Math.abs(w[k])>Math.sqrt(k)*dx+1e-8;
      parts.push('<path class="bm-axis" stroke-dasharray="2 3" d="M'+x+' 33V152"/>');
      parts.push('<circle class="bm-mark '+(outside?'bm-red':'bm-blue')+'" cx="'+x+'" cy="'+y+'" r="4.2"/>');
      const probs=binomRow(n);
      const barHeight=Math.min(12,2*dx*56/range*.82);
      const factor=70*sd*Math.sqrt(2*Math.PI);
      for(let i=0;i<=n;i++){
        const v=(2*i-n)*dx, width=probs[i]*factor/(2*dx);
        if (Math.abs(v)>range||width<.35) continue;
        parts.push('<rect x="326" y="'+(sy(v)-barHeight/2)+'" width="'+width+'" height="'+barHeight+'" rx=".8" fill="var(--bm-blue)" opacity=".54"/>');
      }
      const gaussian=[];
      for(let j=-64;j<=64;j++){
        const v=j*Math.min(range,3.5*sd)/64;
        gaussian.push((326+70*Math.exp(-v*v/(2*variance))).toFixed(2)+' '+sy(v).toFixed(2));
      }
      parts.push('<path class="bm-stroke bm-green" d="M'+gaussian.join('L')+'"/>');
      if(alpha===.25){
        for(const j of [-2,2]) {
          parts.push('<path class="bm-stroke bm-red" style="stroke-width:1.25" stroke-dasharray="7 3" d="M326 '+sy(j)+'H402"/>',
            '<text class="bm-start bm-red bm-xs" x="406" y="'+(sy(j)+4)+'">'+(j>0?'+2':'−2')+'</text>');
        }
      }
      dyn.innerHTML=parts.join('');
      readout.innerHTML='<span>Δ<i>x</i> = <b>'+fmt(dx,3)+'</b></span><span>σ(<i>t</i>) = <b class="r-green">'+fmt(Math.sqrt(k)*dx,3)+'</b></span>'+
        '<span>Var(<i>W</i>₁) = <b class="'+(alpha===.5?'r-green':'r-red')+'">'+fmt(variance,variance<.05?4:2)+'</b></span>';
      if(alpha===.25){
        const inside=probs.reduce((sum,p,i)=>sum+(Math.abs((2*i-n)*dx)<=2+1e-9?p:0),0);
        readout.innerHTML+='<span>P(|W₁| ≤ 2) = <b class="r-red">'+fmt(inside*100,1)+'%</b></span>';
      }else if(alpha===.5){
        readout.innerHTML+='<span class="bm-reading '+(outside?'r-red':'r-blue')+'">'+
          (outside?(zh?'当前点在阴影外':'Outside band'):(zh?'当前点在阴影内':'In band'))+'</span>';
      }
      cap.textContent=alpha===.5
        ? (zh?'拖动步数，路径能越过一个标准差的阴影区吗？':'Drag the slider. Can the path leave the shaded band?')
        : alpha===1
        ? (zh?'增加步数，右图的终点分布会向哪里集中？':'Increase the step count. Where do the end points concentrate?')
        : (zh?'把步数从 16 增到 256，落在两条红虚线之间的概率会变大还是变小？':'As n grows, does more or less mass lie between the red lines?');
    }
    for(const key of ['alpha','n']) {
      const group=fig.querySelector('[data-bm-ctrl="'+key+'"]');
      group.addEventListener('click',e=>{
        const button=e.target.closest('[data-val]');
        if(!button)return;
        if(key==='alpha')alpha=Number(button.dataset.val);
        else n=Number(button.dataset.val);
        setActive(group,'data-val',button.dataset.val);
        render();
      });
    }
    fig.querySelector('[data-bm-action="reroll"]').addEventListener('click',()=>{
      seed=(seed+7919)>>>0;
      signs=genSigns(256,seed);
      render();
    });
    render();
  }
  /* -------- LAB 2: TIGHTNESS / TENT SPIKE -------- */
  function initTightness(fig){
    var zh = fig.dataset.bmLang === 'zh';
    var dyn = fig.querySelector('[data-bm-layer="dynamic"]');
    var readout = fig.querySelector('[data-bm-readout]');
    var cap = fig.querySelector('[data-bm-caption]');
    var rerollBtn = fig.querySelector('[data-bm-action="reroll"]');
    var mode = 'spike', n = 16, t0 = 0.04, seed = 918273;
    var signs = genSigns(256, seed);

    // Equal chart widths. The local view only spans the first 1/n of
    // the full interval, so its horizontal magnification is exactly n.
    const panels=()=>[[34,190,1],[248,404,1/n]];
    const frame=fig.querySelector('.bm-frame');
    let followPeak=false;
    const group=fig.querySelector('[data-bm-ctrl="probe"]');
    const scrub = probe(fig, zh?'观测时刻':'Probe time',1/25600,t0,46,396, t=>{
      followPeak=false;
      t0=t;
      render();
    },{keyStep:.01,panels});
    const peakBtn=fig.querySelector('[data-bm-peak]');
    peakBtn.addEventListener('click',()=>{
      followPeak=true;
      render();
    });
    function hVal(t, nv){
      var u = Math.abs(2 * nv * t - 1);
      return u < 1 ? 1 - u : 0;
    }
    function walkAt(t, nv){
      var k = Math.min(nv, Math.floor(nv * t));
      var frac = nv * t - k, s = 0;
      for (var i = 0; i < k; i++) s += signs[i];
      var extra = k < nv ? frac * signs[k] : 0;
      return (s + extra) / Math.sqrt(nv);
    }

    function render(){
      if(followPeak)t0=1/(2*n);
      const atPeak=Math.abs(t0-1/(2*n))<1e-8;
      for (const btn of group.querySelectorAll('[data-val]')) {
        const selected=!followPeak && Math.abs(t0-Number(btn.dataset.val))<1e-8;
        btn.classList.toggle('is-active',selected);
        btn.setAttribute('aria-pressed',String(selected));
      }
      peakBtn.classList.toggle('is-active',followPeak);
      peakBtn.setAttribute('aria-pressed',String(followPeak));
      const stamp=atPeak?'1/'+(2*n):t0.toFixed(8).replace(/0+$/,'').replace(/\.$/,'');
      scrub(t0,stamp);
      var parts = [];
      const text=(x,y,label,cls='bm-dim')=>'<text class="'+cls+' bm-sm" x="'+x+'" y="'+y+'">'+label+'</text>';
      const tr=(cn,en)=>zh?cn:en;
      if (mode === 'spike'){
        const hv=hVal(t0,n);
        for(const [i,[a,b,duration]] of panels().entries()){
          const x=t=>a+(b-a)*t/duration;
          const tip=x(1/(2*n)), end=x(1/n);
          const label=i?tr("首段放大 × ","First interval × ")+n:tr("完整区间","Full interval");
          parts.push(text((a+b)/2,21,label,"bm-ink"),
            '<path class="bm-axis" d="M'+a+' 39V143H'+b+'"/>',
            '<path class="bm-stroke bm-red" style="stroke-width:1.2" stroke-dasharray="4 3" d="M'+a+' 43H'+b+'"/>',
            text(a-12,48,1),text(a-12,147,0),text(a,165,0),
            text((a+b)/2,165,i?'1 / '+(2*n):'1/2'), text(b,165,i?'1 / '+n:1));
          const tent='M'+a+' 143L'+tip+' 43L'+end+' 143';
          if(i)parts.push('<g class="bm-tent">');
          parts.push('<path d="'+tent+'Z" fill="var(--bm-rose)"/>',
            '<path class="bm-bold bm-red" d="'+tent+'H'+b+'"/>');
          if(i)parts.push('<path class="bm-touch" d="'+tent+'"/>');
          if(t0<=duration) {
            const at=x(t0);
            parts.push('<path class="bm-stroke bm-blue" style="stroke-width:1.45" stroke-dasharray="4 3" d="M'+at+' 35V143"/>',
              '<circle class="bm-closed bm-blue bm-probe-dot" cx="'+at+'" cy="'+(143-100*hv)+'" r="'+(i?6:4.5)+'"/>');
          } else if(i) {
            parts.push('<circle class="bm-stroke bm-red" cx="'+tip+'" cy="43" r="5" style="fill:var(--bm-paper)"/>');
          }
          if(i)parts.push('</g>');
        }
        frame.setAttribute('aria-label',tr("左图是完整脉冲，右图把首段放大 ","Full pulse on the left. The first interval is magnified by ")+n+
          tr(" 倍。观测时刻为 "," on the right. Probe time ")+stamp+tr("，高度 ",", height ")+fmt(hv,3));
        readout.innerHTML =
          '<span><i>h</i><sub><i>n</i></sub>(<i>t</i><sub>0</sub>) = <span class="r-blue">' + fmt(hv, 3) + '</span></span>' +
          '<span>sup <i>h</i><sub><i>n</i></sub> = <span>1.000</span></span>' +
          '<span class="bm-reading">'+(atPeak?tr("正好在峰顶","At peak"):hv===0?tr("没有测到脉冲","No pulse detected"):tr("只测到斜边","On the slope"))+'</span>';
        if(followPeak)cap.textContent=tr(
          "蓝点跟着峰顶移动。切到固定时刻 0.04，再改变步数，读数还会是 1 吗？",
          "Fix the time at 0.04 instead. Is the height still 1 as n grows?");
        else if(t0>1/n)cap.textContent=tr(
          "蓝点已经落在横轴上。点右图的斜边，再试试“跟随峰顶”。",
          "Tap the slope on the right, then compare with “Track peak”.");
        else cap.textContent=tr(
          "点右图的斜边选定时刻，再增大 n。蓝点的高度和峰高一起变吗？",
          "Tap a slope on the right. As n grows, compare dot and peak heights.");
      } else {
        // Draw the first interval at the same magnification as in pulse mode.
        // Both views share an ordinate. At n=256 the peak would otherwise
        // be less than a pixel from the axis on a phone.
        const times=Array.from({length:n+1},(_,i)=>i/n);
        times.splice(1,0,1/(2*n));
        const walk=times.map(t=>walkAt(t,n)), perturbed=walk.slice();
        perturbed[1]+=3;
        const maxW=Math.max(...walk),maxX=Math.max(...perturbed);
        const bottom=Math.min(-1,Math.floor(Math.min(...walk)));
        const top=Math.max(4,Math.ceil(maxX));
        const y=v=>143-104*(v-bottom)/(top-bottom);
        const w0=walkAt(t0,n),x0=w0+3*hVal(t0,n);
        for(const [i,[a,b,duration]] of panels().entries()){
          const x=t=>a+(b-a)*t/duration;
          const path=values=>"M"+times.slice(0,i?3:times.length).map((t,j)=>x(t).toFixed(2)+" "+y(values[j]).toFixed(2)).join("L");
          parts.push(text((a+b)/2,21,i?tr("首段放大 × ","First interval × ")+n:tr("完整区间","Full interval"),"bm-ink"),
            '<path class="bm-axis" d="M'+a+' 36V143H'+b+'"/>',
            '<path class="bm-axis" stroke-dasharray="3 4" d="M'+a+' '+y(0)+'H'+b+'"/>',
            text(a-13,y(0)+5,0), text(a-13,y(2)+5,2),
            text(a,165,0),text((a+b)/2,165,i?'1 / '+(2*n):'1/2'),text(b,165,i?'1 / '+n:1),
            '<path class="bm-stroke bm-red" stroke-dasharray="4 4" style="stroke-width:1" d="M'+a+' '+y(2)+'H'+b+'"/>',
            '<path class="bm-bold bm-red" d="'+path(perturbed)+'"/>',
            '<path class="bm-stroke bm-blue" d="'+path(walk)+'"/>');
          if(i) {
            const cx=x(1/(2*n)),mu=y(walk[1]),hi=y(perturbed[1]);
            parts.push('<path class="bm-stroke bm-red" stroke-dasharray="3 3" d="M'+cx+' '+mu+'V'+hi+'"/>',
              text(cx+17,(hi+mu)/2+4,'+3','bm-red bm-halo'));
          }
          if(t0<=duration){
            const px=x(t0);
            parts.push('<path class="bm-axis" stroke-dasharray="3 3" d="M'+px+' 35V143"/>',
              '<circle class="bm-closed bm-blue bm-probe-dot" cx="'+px+'" cy="'+y(w0)+'" r="4.4"/>',
              '<circle class="bm-closed bm-red bm-probe-dot" cx="'+px+'" cy="'+y(x0)+'" r="4.4"/>');
          }
        }
        frame.setAttribute("aria-label",tr("蓝线为原游走，橙线叠加脉冲。首段放大 ","Blue walk, orange walk with pulse. First interval magnified by ")+n+
          tr(" 倍，峰顶相差 3。观测时刻为 ",". Peak gap 3. Probe time ")+stamp+tr("，两条路径相差 ",", gap ")+fmt(x0-w0,3));
        readout.innerHTML =
          '<span><i>X</i>(<i>t</i><sub>0</sub>) − <i>W</i>(<i>t</i><sub>0</sub>) = <span class="' + (Math.abs(x0 - w0) > 1e-6 ? 'r-red' : 'r-blue') + '">' + fmt(x0 - w0, 3) + '</span></span>' +
          '<span class="r-blue">'+tr('原游走峰值','Walk peak')+' <span>' + fmt(maxW, 2) + '</span></span>' +
          '<span class="r-red">'+tr('加脉冲后','With spike')+' <span>' + fmt(maxX, 2) + '</span></span>';
        cap.textContent=zh
          ? "在游走上叠加三倍脉冲。比较固定时刻和峰顶，两条路径在哪里仍相差 3？"
          : "Where is the gap still 3, at a fixed time or at the peak?";
      }
      dyn.innerHTML = parts.join('');
    }

    fig.querySelector('[data-bm-ctrl="mode"]').addEventListener('click', function(e){
      var b = e.target.closest('[data-val]'); if (!b) return;
      mode = b.dataset.val;
      setActive(this, 'data-val', mode);
      if (rerollBtn) rerollBtn.style.display = mode === 'walk' ? '' : 'none';
      render();
    });
    fig.querySelector('[data-bm-ctrl="n"]').addEventListener('click', function(e){
      var b = e.target.closest('[data-val]'); if (!b) return;
      n = parseInt(b.dataset.val, 10);
      setActive(this, 'data-val', n);
      render();
    });
    fig.querySelector('[data-bm-ctrl="probe"]').addEventListener('click', function(e){
      var b = e.target.closest('[data-val]'); if (!b) return;
      followPeak=false;
      t0 = parseFloat(b.dataset.val);
      render();
    });
    if (rerollBtn) rerollBtn.addEventListener('click', function(){
      seed = (seed + 7919) >>> 0;
      signs = genSigns(256, seed);
      render();
    });
    render();
  }

  /* -------- LAB 3: ROUGHNESS (QV LOCK + LINEAR VS DIFFUSIVE ZOOM) -------- */
  function initRoughness(fig){
    var zh = fig.dataset.bmLang === 'zh';
    var dyn = fig.querySelector('[data-bm-layer="dynamic"]');
    var readout = fig.querySelector('[data-bm-readout]');
    var cap = fig.querySelector('[data-bm-caption]');
    var scaleCtrl = fig.querySelector('[data-bm-ctrl="scale"]');
    var scaleLbl = fig.querySelector('[data-bm-scale-lbl]');
    var zmodeCtrl = fig.querySelector('[data-bm-ctrl="zmode"]');
    var tab = 'qv', scaleIdx = 1, zmode = 'linear', seed = 415926;
    let fraction=.5;
    const scrub=probe(fig,zh?'格点 k':'Grid point k',1/64,fraction,34,190,v=>{fraction=v;render();},{panels:()=>[[34,190],[254,404]]});
    var fineN = 4096;
    var fineSigns = genSigns(fineN, seed);
    var fineW = new Float64Array(fineN + 1);
    let zoomRange;
    function rebuildFine(){
      fineSigns = genSigns(fineN, seed);
      var s = 0, inv = 1 / Math.sqrt(fineN);
      fineW[0] = 0;
      for (var i = 1; i <= fineN; i++){ s += fineSigns[i - 1]; fineW[i] = s * inv; }
      // Keep all six zoom views on the same vertical scale for this sample.
      zoomRange=2;
      for(const factor of [1,4,16])for(let i=1;i<=fineN/factor;i++){
        zoomRange=Math.max(zoomRange,Math.ceil(factor*Math.abs(fineW[i])));
      }
    }
    rebuildFine();

    function syncControls(){
      var btns = scaleCtrl.querySelectorAll('[data-val]');
      if (tab === 'qv'){
        htmlMath(scaleLbl,"n =");
        var vals = ['16', '64', '256'];
        btns.forEach(function(b, i){ b.textContent = vals[i]; });
        zmodeCtrl.style.display = 'none';
      } else {
        htmlMath(scaleLbl,"c =");
        var zvals = ['1×', '4×', '16×'];
        btns.forEach(function(b, i){ b.textContent = zvals[i]; });
        zmodeCtrl.style.display = 'inline-flex';
      }
    }

    function render(){
      var parts = [];
      if (tab === 'qv'){
        var n = [16, 64, 256][scaleIdx];
        var dx = 1 / Math.sqrt(n);
        parts.push('<text x="112" y="20" class="bm-dim bm-xs"><tspan class="bm-it">W</tspan><tspan class="bm-sup" dy="-4">(n)</tspan><tspan dy="4"> (</tspan><tspan class="bm-it">n</tspan> = ' + n + ')</text>');
        parts.push('<text x="328" y="20" class="bm-xs"><tspan class="bm-green bm-it">Q</tspan><tspan class="bm-green bm-sub" dy="3">Π</tspan><tspan class="bm-green" dy="-3">(</tspan><tspan class="bm-green bm-it">t</tspan><tspan class="bm-green">) ≡ </tspan><tspan class="bm-green bm-it">t</tspan><tspan class="bm-dim">   vs   </tspan><tspan class="bm-red bm-it">V</tspan><tspan class="bm-red bm-sub" dy="3">1</tspan><tspan class="bm-red" dy="-3">(</tspan><tspan class="bm-red bm-it">t</tspan><tspan class="bm-red">) = √</tspan><tspan class="bm-red bm-it">n</tspan><tspan class="bm-red">·</tspan><tspan class="bm-red bm-it">t</tspan></text>');
        parts.push('<g class="bm-dim"><path class="bm-axis" d="M34 38V148H190M34 148V152M112 148V152M190 148V152"/><path class="bm-axis" stroke-dasharray="3 3" d="M34 93H190"/><text x="34" y="166" class="bm-xs">0</text><text x="112" y="166" class="bm-xs">1/2</text><text x="190" y="166" class="bm-xs">1</text></g>');
        var s = 0, wPts = ['M34 93'], maxAbs = 2.0;
        var vals = new Float64Array(n + 1);
        for (var i = 1; i <= n; i++){
          s += fineSigns[i - 1];
          vals[i] = s * dx;
          if (Math.abs(vals[i]) > maxAbs) maxAbs = Math.abs(vals[i]);
        }
        var scaleY = 48 / maxAbs;
        for (var j = 1; j <= n; j++){
          wPts.push('L' + (34 + 156 * j / n).toFixed(1) + ' ' + (93 - scaleY * vals[j]).toFixed(1));
        }
        parts.push('<path class="bm-stroke bm-blue" style="stroke-width:' + (n >= 256 ? '1.25' : '1.7') + '" d="' + wPts.join('') + '"/>');
        parts.push('<circle class="bm-closed" cx="34" cy="93" r="2.8"/>');
        parts.push('<circle class="bm-closed bm-blue" cx="190" cy="' + (93 - scaleY * vals[n]).toFixed(1) + '" r="3.2"/>');

        // A shared ordinate keeps both endpoints and the gap in view.
        const k=Math.round(n*fraction), t=k/n, v1End=Math.sqrt(n);
        scrub(t,k+' / '+n,1/n);
        const wX=34+156*t, tx=254+150*t;
        const vy=y=>148-y*106/v1End;
        parts.push('<path class="bm-axis" d="M254 36V148H404M254 148V152M329 148V152M404 148V152M250 42H254"/>');
        parts.push('<g class="bm-dim bm-xs"><text x="244" y="46" class="bm-end bm-xs">'+v1End+'</text><text x="254" y="168" class="bm-xs">0</text><text x="329" y="168" class="bm-xs">1/2</text><text x="404" y="168" class="bm-xs">1</text></g>');
        parts.push('<path fill="var(--bm-rose)" d="M254 148L'+tx+' '+vy(t*v1End)+'V'+vy(t)+'Z"/>');
        parts.push('<path class="bm-bold bm-red" d="M254 148L404 42"/><path class="bm-bold bm-green" d="M254 148L404 '+vy(1)+'"/>');
        parts.push('<path class="bm-stroke bm-dim" style="stroke-width:1.1" stroke-dasharray="3 3" d="M'+wX+' 36V148M'+tx+' 36V148"/>');
        parts.push('<circle class="bm-mark bm-blue" cx="'+wX+'" cy="'+(93-scaleY*vals[k])+'" r="4"/><circle class="bm-mark bm-red" cx="'+tx+'" cy="'+vy(t*v1End)+'" r="4"/><circle class="bm-mark bm-green" cx="'+tx+'" cy="'+vy(t)+'" r="4"/>');
        parts.push('<text class="bm-red bm-sm bm-halo" x="359" y="54">V₁</text><text class="bm-green bm-sm bm-halo" x="380" y="'+(vy(1)-11)+'">Q<tspan class="bm-sub" dy="3">Π</tspan></text>');
        readout.innerHTML='<span><i>t</i> = <b>'+fmt(t,3)+'</b></span><span>W = <b class="r-blue">'+fmtSigned(vals[k],3)+'</b></span>'+
          '<span>V₁ = <b class="r-red">'+fmt(v1End*t,3)+'</b></span><span>Q<sub>Π</sub> = <b class="r-green">'+fmt(t,3)+'</b></span>';
        cap.textContent=zh
          ? "拖到同一个格点，再换一条路径。右边的总变差和平方增量之和会变吗？"
          : "Fix a grid point. Does either sum change with a new walk?";
      } else {
        scrub(fraction,"",1/64,true);
        var c = [1, 4, 16][scaleIdx];
        var winEnd = c === 1 ? '1' : '1/' + c;
        parts.push('<path class="bm-axis" stroke-dasharray="3 4" d="M214 18V172"/>');
        parts.push('<text x="108" y="20" class="bm-dim bm-xs">c y(t/c) = t + t²/c</text>');
        var zCol = zmode === 'linear' ? 'bm-red' : 'bm-green';
        var zPrefix = zmode === 'linear' ? '<tspan class="bm-it">c</tspan>' : '√<tspan class="bm-it">c</tspan>';
        parts.push('<text x="326" y="20" class="' + zCol + ' bm-xs">' + zPrefix + '·<tspan class="bm-it">B</tspan><tspan class="bm-sub bm-it" dy="3">t/c</tspan><tspan dy="-3"> (' + c + '×)</tspan></text>');

        // Left panel: smooth curve under linear zoom c * y(t/c) = t + t^2 / c
        parts.push('<g class="bm-dim"><path class="bm-axis" d="M32 38V148H188M32 148V152M188 148V152"/><text x="32" y="166" class="bm-xs">0</text><text x="188" y="166" class="bm-xs">1</text></g>');
        parts.push('<path class="bm-stroke bm-green" style="stroke-width:1.25" stroke-dasharray="4 3" d="M32 148L188 98"/>');
        var sPts = [];
        for (var u = 0; u <= 40; u++){
          var tv = u / 40;
          var yv = tv + (tv * tv) / c;
          sPts.push((u === 0 ? 'M' : 'L') + (32 + 156 * tv).toFixed(1) + ' ' + (148 - 50 * yv).toFixed(1));
        }
        parts.push('<path class="bm-bold bm-blue" d="' + sPts.join('') + '"/>');
        parts.push('<text x="150" y="128" class="bm-green bm-xxs">' + (zh ? '切线' : 'tangent') + '</text>');

        // Right panel: Brownian zoom on [0, 1/c] with exact full-resolution peak scan
        parts.push('<g class="bm-dim"><path class="bm-axis" d="M242 38V148H404M242 148V152M404 148V152"/><path class="bm-axis" stroke-dasharray="3 3" d="M242 93H404"/><text x="242" y="166" class="bm-xs">0</text><text x="404" y="166" class="bm-xs">1</text></g>');
        var endIdx = fineN / c;
        var stride = 1;
        var mult = zmode === 'linear' ? c : Math.sqrt(c);
        var bPts = ['M242 93'], peak = 0;
        for (var kp = 1; kp <= endIdx; kp++){
          var ap = Math.abs(mult * fineW[kp]);
          if (ap > peak) peak = ap;
        }
        const range=zoomRange, scale=51/range;
        parts.push('<text class="bm-dim bm-xxs bm-end bm-zoom-limit" x="236" y="46">'+range+'</text>');
        parts.push('<text class="bm-dim bm-xxs bm-end bm-zoom-limit" x="236" y="148">−'+range+'</text>');
        parts.push('<path class="bm-axis" stroke-dasharray="4 3" d="M242 93Q242 '+(93-scale/2)+' 404 '+(93-scale)+'M242 93Q242 '+(93+scale/2)+' 404 '+(93+scale)+'"/>');
        for (var k2 = stride; k2 <= endIdx; k2 += stride){
          var tNorm = k2 / endIdx;
          var val = mult * fineW[k2];
          bPts.push('L' + (242 + 162 * tNorm).toFixed(1) + ' ' + (93 - scale * val).toFixed(1));
        }
        parts.push('<path class="bm-stroke ' + zCol + '" style="stroke-width:1.15" d="' + bPts.join('') + '"/>');
        parts.push('<circle class="bm-closed" cx="242" cy="93" r="2.8"/>');

        const endpointSD=mult/Math.sqrt(c);
        readout.innerHTML =
          '<span class="bm-reading">'+(zh?'原区间':'Window')+' <span class="bm-label">[0, '+winEnd+']</span></span>'+
          '<span class="bm-reading">'+(zh?'虚线终点 ±1':'Dashed curves end at ±1')+'</span>'+
          '<span class="bm-reading">'+(zh?'终点标准差':'End point SD')+' <b class="'+(zmode==='linear'?'r-red':'r-green')+'">'+endpointSD+'</b></span>'+
          '<span class="bm-reading">'+(zh?'本次最大绝对值':'Max. absolute value')+' <b>'+fmt(peak,2)+'</b></span>';
        cap.textContent=zmode==='linear'
          ? (zh?'横纵都放大 c 倍，左图越来越贴近切线。右图也会变平滑吗？'
               : 'Scale both axes by c. Does the walk smooth out like the curve?')
          : (zh?'右图纵向只放大 √c 倍，比较不同倍数下的路径和虚线。'
               : 'Scale height by √c. How does the walk compare with the band?');
      }
      dyn.innerHTML = parts.join('');
    }

    fig.querySelector('[data-bm-ctrl="tab"]').addEventListener('click', function(e){
      var b = e.target.closest('[data-val]'); if (!b) return;
      tab = b.dataset.val;
      setActive(this, 'data-val', tab);
      syncControls();
      render();
    });
    scaleCtrl.addEventListener('click', function(e){
      var b = e.target.closest('[data-val]'); if (!b) return;
      scaleIdx = parseInt(b.dataset.val, 10);
      setActive(this, 'data-val', scaleIdx);
      render();
    });
    zmodeCtrl.addEventListener('click', function(e){
      var b = e.target.closest('[data-val]'); if (!b) return;
      zmode = b.dataset.val;
      setActive(this, 'data-val', zmode);
      render();
    });
    fig.querySelector('[data-bm-action="reroll"]').addEventListener('click', function(){
      seed = (seed + 104729) >>> 0;
      rebuildFine();
      render();
    });
    syncControls();
    render();
  }

  /* -------- LAB 4: ITO THETA SLIDER & SQUARE EXPANSION -------- */
  function initIto(fig){
    var zh = fig.dataset.bmLang === 'zh';
    var dyn = fig.querySelector('[data-bm-layer="dynamic"]');
    var readout = fig.querySelector('[data-bm-readout]');
    var thetaWrap = fig.querySelector('[data-bm-ctrl="theta-wrap"]');
    var slider = fig.querySelector('[data-bm-slider="theta"]');
    var tVal = fig.querySelector('[data-bm-theta-val]');
    const frame=fig.querySelector(".bm-frame");
    const area=fig.querySelector('[data-bm-ctrl="area"]');
    const squareSVG=dyn.innerHTML, squareReadout=readout.innerHTML;
    const cap=fig.querySelector("[data-bm-caption]"), squareText=cap.textContent;
    let grid=16;
    // Both drawings start at height 1/2 (46 SVG units). Compare the
    // same time step on x(t)=t and on one upward branch of the walk.
    function drawAreas(){
      for(const side of ["line","tree"]){
        const tree=side==="tree";
        const denominator=tree?Math.sqrt(grid):grid;
        const size=92/denominator, total=tree?"1":"1/"+grid;
        const panel=dyn.querySelector('[data-bm-step="'+side+'"]');
        const tip=panel.querySelector(".bm-tip");
        tip.setAttribute("width",size);
        tip.setAttribute("height",size);
        panel.querySelector(".bm-band").setAttribute("d","M0 -46h"+size+"V0H0V"+size+"H-46V0H0Z");
        panel.querySelector("[data-bm-guide]").setAttribute("d","M"+(size+2)+" "+size/2+"L"+(tree?37:25)+" 14");
        if(tree)panel.querySelector("[data-bm-strip]").setAttribute("d","M"+(size+2)+" -23H37");
        dyn.querySelector('[data-bm-total="'+side+'"]').textContent=grid+" × (1/"+denominator+")² = "+total;
      }
      const totalLabel=zh ? grid+" 个角块的总面积，直线为 1/"+grid+"，二叉树为 1。"
        : "The "+grid+" corners sum to 1/"+grid+" on the line and 1 on the tree.";
      frame.setAttribute("aria-label",totalLabel);
      readout.querySelector("[data-bm-area-sum]").textContent=totalLabel;
      setActive(area,"data-steps",grid);
    }
    area.addEventListener("click",event=>{
      const choice=event.target.closest("[data-steps]");
      if(!choice)return;
      grid=Number(choice.dataset.steps);
      drawAreas();
      walkMath(fig);
    });
    var view = 'theta', theta = 0, n = 64, seed = 314159;
    var signs = genSigns(n, seed);

    function render(){
      area.hidden=view!=="square";
      frame.setAttribute("viewBox",view==="square"?"0 -28 436 198":"0 0 436 184");
      if (view === 'square'){
        dyn.innerHTML = squareSVG;
        cap.textContent = squareText;
        readout.innerHTML = squareReadout;
        drawAreas();
        return;
      }
      frame.setAttribute("aria-label",fig.getAttribute("aria-label"));
      cap.textContent = zh
        ? "拖动 θ，右图的积分和在哪个位置与虚线完全重合？"
        : "Drag θ. When does the sum follow the dashed curve exactly?";
      var dx = 1 / Math.sqrt(n);
      var W = new Float64Array(n + 1), halfW2 = new Float64Array(n + 1), Ith = new Float64Array(n + 1);
      var s = 0, sumI = 0, maxY = 1.4, minY = -0.65;
      for (var i = 1; i <= n; i++){
        var wPrev = s * dx;
        var dw = signs[i - 1] * dx;
        s += signs[i - 1];
        var wCur = s * dx;
        W[i] = wCur;
        halfW2[i] = 0.5 * wCur * wCur;
        sumI += ((1 - theta) * wPrev + theta * wCur) * dw;
        Ith[i] = sumI;
        if (halfW2[i] > maxY) maxY = halfW2[i];
        if (Ith[i] > maxY) maxY = Ith[i];
        if (Ith[i] < minY) minY = Ith[i];
      }
      var pad = 0.15;
      maxY += pad; minY -= pad;
      var sy = function(y){ return 148 - 108 * (y - minY) / (maxY - minY); };
      var y0 = sy(0);
      var diff = theta - 0.5;
      var iCol = diff > 1e-6 ? 'bm-red' : 'bm-green';
      var fillC = diff < -1e-6 ? 'var(--bm-wash)' : (diff > 1e-6 ? 'var(--bm-rose)' : 'none');

      var parts = [];
      parts.push('<text x="106" y="20" class="bm-blue bm-xs"><tspan class="bm-it">W</tspan><tspan class="bm-sup" dy="-4">(64)</tspan></text>');
      var tagSpan = Math.abs(theta) < 1e-6 ? '<tspan class="bm-dim">Itô</tspan>'
        : (Math.abs(theta - 0.5) < 1e-6 ? '<tspan class="bm-dim">Stratonovich</tspan>'
        : (Math.abs(theta - 1) < 1e-6 ? '<tspan class="bm-dim">' + (zh ? '右端点' : 'Right') + '</tspan>'
        : '<tspan class="bm-dim bm-it">θ</tspan><tspan class="bm-dim"> = ' + theta.toFixed(2) + '</tspan>'));
      parts.push('<path d="M219 16h13" class="bm-stroke '+iCol+'"/><text x="252" y="20" class="'+iCol+' bm-xs">Iθ(t)</text><path d="M275 16h13" class="bm-dim bm-stroke" stroke-dasharray="3 3"/><text x="307" y="20" class="bm-dim bm-xs">½Wt2</text><text x="368" y="20" class="bm-dim bm-xs">'+tagSpan+'</text>');

      // Left axis
      parts.push('<g class="bm-dim"><path class="bm-axis" d="M30 38V148H180M30 148V152M180 148V152"/><path class="bm-axis" stroke-dasharray="3 3" d="M30 93H180"/><text x="30" y="166" class="bm-xs">0</text><text x="180" y="166" class="bm-xs">1</text></g>');
      var maxW = 1.6;
      for (var k = 0; k <= n; k++) if (Math.abs(W[k]) > maxW) maxW = Math.abs(W[k]);
      var wPts = ['M30 93'];
      for (var k2 = 1; k2 <= n; k2++){
        wPts.push('L' + (30 + 150 * k2 / n).toFixed(1) + ' ' + (93 - 46 * W[k2] / maxW).toFixed(1));
      }
      parts.push('<path class="bm-stroke bm-blue" style="stroke-width:1.55" d="' + wPts.join('') + '"/>');
      parts.push('<circle class="bm-closed bm-blue" cx="180" cy="' + (93 - 46 * W[n] / maxW).toFixed(1) + '" r="3.2"/>');

      // Right axis: halfW2 (dashed dim) vs Ith (bold green/red) + shaded difference band
      parts.push('<g class="bm-dim"><path class="bm-axis" d="M222 38V148H390M222 148V152M306 148V152M390 148V152"/><path class="bm-axis" stroke-dasharray="3 3" d="M222 ' + y0.toFixed(1) + 'H390"/><text x="215" y="' + (y0 + 4).toFixed(1) + '" class="bm-end bm-xxs">0</text><text x="222" y="166" class="bm-xs">0</text><text x="306" y="166" class="bm-xs">1/2</text><text x="390" y="166" class="bm-xs">1</text></g>');

      var hPts = [], iPts = [], polyTop = [], polyBot = [];
      for (var j = 0; j <= n; j++){
        var px = (222 + 168 * j / n).toFixed(1);
        var yh = sy(halfW2[j]).toFixed(1);
        var yi = sy(Ith[j]).toFixed(1);
        hPts.push((j === 0 ? 'M' : 'L') + px + ' ' + yh);
        iPts.push((j === 0 ? 'M' : 'L') + px + ' ' + yi);
        polyTop.push((j === 0 ? 'M' : 'L') + px + ' ' + yh);
        polyBot.unshift('L' + px + ' ' + yi);
      }
      if (fillC !== 'none') parts.push('<path d="' + polyTop.join('') + polyBot.join('') + 'Z" fill="' + fillC + '" opacity=".8"/>');
      parts.push('<path class="bm-stroke bm-dim" style="stroke-width:1.4" stroke-dasharray="4 3" d="' + hPts.join('') + '"/>');
      parts.push('<path class="bm-bold ' + iCol + '" style="stroke-width:1.9" d="' + iPts.join('') + '"/>');
      // Vertical gap bracket at t=1
      var yh1 = sy(halfW2[n]), yi1 = sy(Ith[n]);
      if (Math.abs(yi1 - yh1) > 4){
        parts.push('<path class="bm-stroke ' + iCol + '" style="stroke-width:1.8" d="M394 ' + yh1.toFixed(1) + 'V' + yi1.toFixed(1) + '"/>');
        parts.push('<text x="398" y="' + ((yh1 + yi1) / 2 + 4).toFixed(1) + '" class="bm-start ' + iCol + ' bm-xxs">' + fmtSigned(diff, 2) + '</text>');
      }
      dyn.innerHTML = parts.join('');
      readout.innerHTML =
        '<span><i>I</i><sub><i>θ</i></sub>(1) = <span class="' + (diff > 1e-6 ? 'r-red' : 'r-green') + '">' + fmtSigned(Ith[n], 3) + '</span></span>' +
        '<span>½<i>W</i><sub>1</sub><sup>2</sup> = <b>' + fmtSigned(halfW2[n], 3) + '</b></span>' +
        '<span><i>I</i><sub><i>θ</i></sub>(1) − ½<i>W</i><sub>1</sub><sup>2</sup> = <span class="' + (diff > 1e-6 ? 'r-red' : 'r-green') + '">' + fmtSigned(Ith[n] - halfW2[n], 3) + '</span></span>';
    }

    var viewCtrl = fig.querySelector('[data-bm-ctrl="view"]');
    var rerollBtn = fig.querySelector('[data-bm-action="reroll"]');
    viewCtrl.addEventListener('click', function(e){
      var b = e.target.closest('[data-val]'); if (!b) return;
      view = b.dataset.val;
      setActive(this, 'data-val', view);
      thetaWrap.style.display = view === 'theta' ? 'inline-flex' : 'none';
      if (rerollBtn) rerollBtn.style.display = view === 'theta' ? '' : 'none';
      render();
    });
    slider.addEventListener('input', function(){
      theta = parseFloat(this.value);
      tVal.textContent = theta.toFixed(2);
      setActive(thetaWrap, 'data-snap', String(theta));
      render();
    });
    thetaWrap.addEventListener('click', function(e){
      var b = e.target.closest('[data-snap]'); if (!b) return;
      theta = parseFloat(b.dataset.snap);
      slider.value = String(theta);
      tVal.textContent = theta.toFixed(2);
      setActive(thetaWrap, 'data-snap', b.dataset.snap);
      render();
    });
    if (rerollBtn) rerollBtn.addEventListener('click', function(){
      seed = (seed + 524287) >>> 0;
      signs = genSigns(n, seed);
      render();
    });
    setActive(viewCtrl, 'data-val', view);
    thetaWrap.style.display = 'inline-flex';
    if (rerollBtn) rerollBtn.style.display = '';
    render();
  }

  function boot(){
    document.querySelectorAll('figure.bm-fig[data-bm-kind]').forEach(function(fig){
      if (fig.dataset.bmMounted) return;
      fig.dataset.bmMounted = '1';
      var k = fig.dataset.bmKind;
      if (k === 'scaling') initScaling(fig);
      else if (k === 'tightness') initTightness(fig);
      else if (k === 'roughness') initRoughness(fig);
      else if (k === 'ito') initIto(fig);
      const dynamic=fig.querySelector('[data-bm-layer="dynamic"]');
      new MutationObserver(()=>walkMath(fig)).observe(dynamic,{childList:true});
      walkMath(fig);
    });
    watchFigures("figure.bm-fig");
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
