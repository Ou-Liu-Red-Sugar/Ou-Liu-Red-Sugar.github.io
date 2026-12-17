import {replicate, callAndTangent, dailyCarry, dealerGamma, smileVol,bsCall, bsGreeks, impliedVol, crrCall, mertonCall, minutesPerYear, treeSeries, butterfly} from "./option-models.mjs";
import { htmlMath, readoutMath, walkMath, watchFigures } from "./math-labels.js";
(function(){
  if (window.__bsgInit) return;
  window.__bsgInit = true;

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
  function syncRangePct(inp){
    var min = parseFloat(inp.min), max = parseFloat(inp.max), val = parseFloat(inp.value);
    var pct = max > min ? ((val - min) / (max - min) * 100) : 0;
    inp.style.setProperty('--bsg-pct', pct.toFixed(1) + '%');
  }
  function setActive(group, val, cls){
    var activeCls = cls || 'is-active';
    group.querySelectorAll('[data-val]').forEach(function(b){
      var on = b.dataset.val === String(val);
      b.classList.remove('is-active', 'is-active-gold');
      if (on) b.classList.add(activeCls);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
  }
  function makeDebouncedAnnouncer(statusEl){
    var timer = 0;
    return function(msg, immediate){
      if (!statusEl) return;
      if (timer) clearTimeout(timer);
      if (immediate){ statusEl.textContent = msg; return; }
      timer = setTimeout(function(){ statusEl.textContent = msg; timer = 0; }, 320);
    };
  }
  function svgPt(svg, e){
    if (svg.getScreenCTM && window.DOMPoint){
      var ctm = svg.getScreenCTM();
      if (ctm){
        var p = new DOMPoint(e.clientX, e.clientY).matrixTransform(ctm.inverse());
        return { x: p.x, y: p.y };
      }
    }
    var rect = svg.getBoundingClientRect();
    var vb = (svg.getAttribute('viewBox') || '0 0 520 256').split(/\s+/).map(Number);
    return {
      x: vb[0] + (e.clientX - rect.left) / (rect.width || 1) * vb[2],
      y: vb[1] + (e.clientY - rect.top) / (rect.height || 1) * vb[3]
    };
  }

  function initReplicate(fig) {
    const zh=fig.dataset.bsgLang==="zh", tr=(cn,en)=>zh?cn:en;
    const get=q=>fig.querySelector(q);
    const svg=get(".bsg-frame"), dyn=get('[data-bsg-layer="dynamic"]');
    const readout=get("[data-bsg-readout]"), caption=get("[data-bsg-caption]");
    const announce=makeDebouncedAnnouncer(get("[data-bsg-status]"));
    const modeCtrl=get('[data-bsg-ctrl="mode"]'), quoteCtrl=get('[data-bsg-ctrl="quote"]');
    const solve=get('[data-bsg-action="solve"]');
    const input=name=>get('[data-bsg-input="'+name+'"]');
    const shares=input("delta"), cash=input("cash"), probability=input("prob");
    let mode="invent", quote=12;
    function render() {
      const building=mode==="invent", p=probability.valueAsNumber;
      const {up,down,spread,cost,next}=replicate(shares.valueAsNumber,cash.valueAsNumber);
      for(const field of [shares,cash,probability]) {
        syncRangePct(field);
        const value=fmt(field.valueAsNumber,field===cash?0:2);
        get('[data-bsg-out="'+field.dataset.bsgInput+'"]').textContent=value;
      }
      const art=[mark(92,18,tr("股票与期权","Stock and call"),"c-ink t-title"),
        curve("M189 8V173","c-dim",1,"opacity:.3;stroke-dasharray:2 3"),
        mark(2,103,"S = 100","c-ink t-start")];
      for(const [y,stock,payoff,prob,value] of [[53,130,30,p,up],[137,80,0,1-p,down]]) {
        const c=stock===130?"c-blue":"c-dim";
        art.push(curve("M63 98L103 "+y,c,building?2:1+prob*4),
          spotDot(103,y,c,4),mark(114,y-4,"S = "+stock,c+" t-start"),
          mark(114,y+16,"C = "+payoff,"c-mint t-start"));
        if(building) {
          // At all slider extremes the signed differences lie in [-100,100].
          const gap=value-payoff, tone=Math.abs(gap)<.001?"c-mint":"c-gold", x=311+gap;
          art.push(mark(311,y-5,tr("组合 ","Value ")+fmt(value,1)+"   ("+fmtSigned(gap,1)+")",tone),
            curve("M211 "+(y+16)+"H411","c-dim",1,"opacity:.45"),
            curve("M311 "+(y+16)+"H"+x,tone,5),spotDot(x,y+16,tone,5));
        } else {
          art.push(mark(56,stock===130?55:147,fmt(prob,2),c));
        }
      }
      art.push(spotDot(63,98,"c-ink",4));
      if(building) {
        art.push(mark(311,18,tr("组合终值（与目标之差）","Portfolio (error)"),"c-ink t-title"),
          ...[69,153].map(y=>curve("M311 "+(y-13)+"v26","c-mint",2)));
        solve.textContent=next==="delta"?tr("填入股数","Set shares"):
          next==="cash"?tr("填入现金","Set cash"):tr("再试一次","Try again");
        readout.innerHTML='<span>'+tr("两个终值之差 ","Payoff spread ")+'<b class="'+(next==="delta"?"r-gold":"r-mint")+'">'+fmt(spread,1)+
          ' / 30</b></span><span>'+tr("建仓成本 ","Cost ")+'<b>$'+fmt(cost,2)+'</b></span>';
        if(next==="delta") caption.textContent=tr(
          "先调股数，让组合在涨跌两种情形下的终值相差 30 美元。",
          "Adjust the shares until the two payoffs differ by $30.");
        else if(next==="cash") caption.textContent=tr(
          "正好相差 30 美元。现在只调现金，让下跌时的组合终值变成 0。",
          "Now change only cash to bring the down-state value to zero.");
        else caption.textContent=tr(
          "两边都对上了。切到第 2 页，看看上涨概率会不会影响复制成本。",
          "Both match. In tab 2, does the up probability affect the cost?");
        svg.setAttribute("aria-label",tr("上涨时组合终值 "+fmt(up,1)+"，目标 30。下跌时 "+fmt(down,1)+"，目标 0。",
          "Up-state value "+fmt(up,1)+", target 30. Down-state value "+fmt(down,1)+", target 0."));
      } else {
        const expected=30*p, gap=quote-12;
        for(const [y,label,value,c] of [[27,tr("期望赔付","Expected payoff"),expected,"c-blue"],
            [84,tr("复制成本","Replication cost"),12,"c-mint"],[141,tr("市场报价","Market price"),quote,gap?"c-gold":"c-mint"]]) {
          art.push(mark(205,y,label,c+" t-start"),mark(417,y,"$"+fmt(value,2),c+" t-end"),
            curve("M205 "+(y+15)+"h210","c-dim",1,"opacity:.5"),curve("M205 "+(y+15)+"h"+7*value,c,6));
        }
        art.push(...[42,99,156].map(y=>curve("M289 "+(y-9)+"v18","c-mint",1.6)));
        readout.innerHTML='<span>'+tr("复制组合 ","Hedge ")+'<b>0.60 × 100 − 48 = $12</b></span>'+
          '<span>'+tr("报价 − 复制成本（美元） ","Price − cost (USD) ")+'<b class="'+(gap?"r-gold":"r-mint")+'">'+fmtSigned(gap,2)+'</b></span>';
        caption.textContent=gap===0 && p===0.40 ? tr(
          "期望赔付和复制成本都是 12 美元。把报价改成 16 美元，哪条线会动？",
          "At p = 0.40 the first two bars agree. Which bar moves when the quote changes to $16?") :
          gap===0?tr(
          "拖动上涨概率，比较期望赔付和复制成本。哪一项始终是 12 美元？",
          "Vary the up probability. Does the expected payoff or the cost stay at $12?") :
          gap>0?tr("以 16 美元卖出期权，花 12 美元复制，今天净收 4 美元，到期收支相抵。",
            "Sell at $16 and replicate for $12. You keep $4 today and the payoffs cancel.") :
          tr("以 8 美元买入期权，反向复制收回 12 美元，今天净收 4 美元，到期收支相抵。",
            "Buy at $8 and short the $12 portfolio. You keep $4 today and the payoffs cancel.");
        svg.setAttribute("aria-label",tr("上涨概率 ","Up probability ")+fmt(p,2)+tr("，期望赔付 ",", expected payoff ")+fmt(expected,2)+
          tr("，复制成本 12，市场报价 ",", replication cost 12, market price ")+quote);
      }
      shares.closest(".bsg-slider-field").classList.toggle("bsg-current",building && next==="delta");
      cash.closest(".bsg-slider-field").classList.toggle("bsg-current",building && next==="cash");
      modeCtrl.querySelector('[data-val="test"]').classList.toggle("bsg-current",building && next==="matched");
      dyn.innerHTML=art.join("");
    }
    function change() {
      render();
      announce(svg.getAttribute("aria-label")+" "+caption.textContent);
    }
    for(const field of [shares,cash,probability])field.addEventListener("input",change);
    modeCtrl.addEventListener("click",e=>{
      const button=e.target.closest("[data-val]");
      if(!button)return;
      mode=button.dataset.val;
      setActive(modeCtrl,mode);
      get('[data-bsg-panel="invent"]').hidden=mode!=="invent";
      get('[data-bsg-panel="test"]').hidden=mode!=="test";
      change();
    });
    quoteCtrl.addEventListener("click",e=>{
      const button=e.target.closest("[data-val]");
      if(!button)return;
      quote=Number(button.dataset.val);
      setActive(quoteCtrl,quote,quote===12?"is-active":"is-active-gold");
      change();
    });
    solve.addEventListener("click",()=>{
      const {next}=replicate(shares.valueAsNumber,cash.valueAsNumber);
      if(next==="delta")shares.value=.6;
      else if(next==="cash")cash.value=-48;
      else {shares.value=shares.defaultValue; cash.value=cash.defaultValue;}
      change();
    });
    render();
  }

  // Remain in the panel where the drag began. A vertical touch gesture
  // belongs to the page (pan-y) and shouldn't move the probe first.
  function chartProbe(svg, split, pick){
    let drag=null;
    function move(e) { const {x,y}=svgPt(svg,e); pick(x,drag.right,y); }
    svg.addEventListener('pointerdown',e=>{
      if (drag || !e.isPrimary || e.button!==0) return;
      drag={id:e.pointerId, right:svgPt(svg,e).x>(typeof split==='function'?split():split), x:e.clientX, pending:e.pointerType==='touch'};
      svg.setPointerCapture(e.pointerId);
      svg.classList.add('is-dragging');
      if(!drag.pending)move(e);
    });
    svg.addEventListener('pointermove',e=>{
      if(drag?.id!==e.pointerId) return;
      if(drag.pending && Math.abs(e.clientX-drag.x)<5)return;
      drag.pending=false;
      move(e);
    });
    function end(e) {
      if(drag?.id!==e.pointerId)return;
      if(drag.pending && e.type==='pointerup') move(e);
      svg.classList.remove('is-dragging');
      drag=null;
    }
    for(const name of ['pointerup','pointercancel','lostpointercapture'])svg.addEventListener(name,end);
  }

  const mark=(x,y,word,cls="c-dim")=>'<text x="'+x+'" y="'+y+'" class="'+cls+'">'+word+'</text>';
  const curve=(d,cls,w=2,style='')=>'<path class="bsg-stroke '+cls+'" style="stroke-width:'+w+';'+style+'" d="'+d+'"/>';
  const spotDot=(x,y,cls,r=4)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" class="'+cls+'" fill="currentColor" stroke="var(--bsg-bg)" stroke-width="1.5"/>';
  const polyline=(rows,x,y)=>rows.map((a,i)=>(i?'L':'M')+x(a).toFixed(2)+' '+y(a).toFixed(2)).join('');
  function initMelt(fig) {
    const zh=fig.dataset.bsgLang==='zh', tr=(cn,en)=>zh?cn:en;
    const find=q=>fig.querySelector(q), svg=find(".bsg-frame");
    const dyn=find('[data-bsg-layer="dynamic"]'), readout=find('[data-bsg-readout]');
    const caption=find('[data-bsg-caption]'), announce=makeDebouncedAnnouncer(find('[data-bsg-status]'));
    const alphaCtrl=find('[data-bsg-ctrl="alpha"]'), stepCtrl=find('[data-bsg-ctrl="steps"]');
    const time=find('[data-bsg-input="time"]'), spot=find('[data-bsg-input="spot"]');
    const treeTab=find('[data-bsg-action="tree"]'), pinTab=find('[data-bsg-action="pin"]');
    const jumps=[...fig.querySelectorAll('[data-bsg-spot]')];
    const tree={S:100,T:1,alpha:.5,steps:'4'}, pin={S:100,T:10/minutesPerYear};
    let state=tree;
    function scale(x,left,right){return left+(right-left)*(x-Number(spot.min))/(spot.max-spot.min);}
    const xL=s=>scale(s,34,260), xR=s=>scale(s,304,503);
    const rule=(x,y0,y1)=>curve('M'+x+' '+y0+'V'+y1,'c-dim',1,'stroke-dasharray:3 3;opacity:.63');
    const guide=(x,y)=>curve('M'+x+' 40V'+y+'h226','c-dim',1,'opacity:.6');
    const treeCaption=tr("拖动左图的点改变现价。点右图的横条，看树价离 BS 虚线有多远。",
      "Drag to set the stock price. Tap a bar to compare with BS.");
    const parameters=find('[data-bsg-parameters]'), settings=find('[data-bsg-action="parameters"]');
    settings.addEventListener('click',()=>{
      const open=settings.getAttribute('aria-expanded')!=='true';
      settings.setAttribute('aria-expanded',String(open));
      parameters.hidden=!open;
    });
    function renderTree(){
      const {S,T,steps,alpha}=tree;
      const bsOnly=steps==='inf';
      const bs=s=>bsCall(s,100,T,0,.25);
      const call=s=>bsOnly?bs(s):crrCall(s,100,T,.25,+steps,alpha);
      const price=call(S), ref=bs(S);
      const series=treeSeries(S,T,alpha);
      const c=alpha===.5?'c-mint':'c-gold';
      // Fixed $50 reference for ordinary trees, with headroom for wider
      // increments. The endpoint and all ticks use this very same scale.
      const ceiling=Math.max(50,10*Math.ceil(Math.max(crrCall(140,100,T,.25,64,alpha),call(140),bs(140))/10));
      const yC=v=>211-v*170/ceiling;
      const grid=Array.from({length:161},(_,i)=>60+.5*i);
      const parts=[
        ...(bsOnly?[]:[curve("M8 13H31",c,2.7),mark(37,18,tr("树价","Tree"),c+" t-start t-bold")]),
        curve("M100 13H124","c-blue",bsOnly?2.7:1.8,bsOnly?"":"stroke-dasharray:5 4"),
        mark(130,18,"BS","t-start c-blue t-bold"),
        curve("M180 13H201","c-dim",1.2),mark(207,18,tr("赔付","Payoff"),"t-start c-dim"),
        mark(403,17,tr("同一现价下的树价","Tree prices"),"t-title c-ink"),
        guide(34,211),curve('M282 13V238','c-dim',.85,'opacity:.38'),
      ];
      for (const s of [60,80,100,120,140]) parts.push(mark(xL(s),231,s,s===100?'c-ink':'c-dim'));
      for (const v of [0,ceiling/2,ceiling])parts.push(mark(26,yC(v)+4,v,'t-end c-dim'));
      parts.push(curve('M34 211H147L260 '+yC(40),'c-dim',1.2,'opacity:.65'));
      if(!bsOnly)parts.push(curve(polyline(grid,xL,s=>yC(call(s))),c,2.7));
      parts.push(curve(polyline(grid,xL,s=>yC(bs(s))),'c-blue',bsOnly?2.7:1.8,bsOnly?'':'stroke-dasharray:5 4'));
      const dotColor=bsOnly?'c-blue':c;
      parts.push(rule(xL(S),36,211),
        '<circle class="bsg-handle '+dotColor+'" cx="'+xL(S)+'" cy="'+yC(price)+'" r="8.5"/>',
        spotDot(xL(S),yC(price),dotColor,4.6));
      // All four bars use one monetary scale. The dashed rule stays put
      // as the selected step count changes. No BS Greeks masquerade as
      // discrete derivatives at a piecewise-linear kink.
      const extent=Math.max(.01,ref,...series.map(entry=>entry.value));
      const xPrice=v=>340+101*v/extent;
      parts.push(mark(319,42,'N'),mark(497,42,'$','t-end c-dim'));
      series.forEach(({n,value},i)=>{
        const y=62+39*i, selected=n===Number(steps);
        parts.push('<g class="bsg-steps'+(selected?' chosen':'')+'">',
          '<rect class="bsg-hit" x="285" y="'+(y-17)+'" width="232" height="34" rx="5"/>',
          '<circle cx="295" cy="'+y+'" r="6" class="'+(selected?c:'c-dim')+'" fill="none" stroke="currentColor" stroke-width="1.3"/>',
          selected?spotDot(295,y,c,3.5):'',
          mark(319,y+4,String(n),selected?c+' t-bold':'c-dim'));
        parts.push(curve('M340 '+y+'H'+xPrice(value),c,selected?8:4,selected?'':'opacity:.55'));
        parts.push(mark(512,y+4,fmt(value,2),'t-end '+(selected?c+' t-bold':'c-ink')),'</g>');
      });
      parts.push(curve('M'+xPrice(ref)+' 44V201','c-blue',1.6,'stroke-dasharray:4 3'));
      parts.push(mark(417,227,'BS  $'+fmt(ref,2),'c-blue t-bold'));
      dyn.innerHTML=parts.join('');
      readout.innerHTML=(bsOnly?'':'<span>'+tr("树价","Tree")+' <b>$'+fmt(price,2)+'</b></span>')+
        '<span>BS <b class="r-blue">$'+fmt(ref,2)+'</b></span>'+
        (bsOnly?'':'<span>'+tr('树价 − BS','Tree − BS')+' <b class="'+(alpha===.5?'r-mint':'r-gold')+'">'+fmtSigned(price-ref,3)+'</b></span>');
      caption.textContent=bsOnly
        ?tr("缩短剩余期限，看看 BS 价格和到期赔付在哪儿最后重合。","Shorten maturity. Where is the last gap between BS and payoff?")
        :treeCaption;
    }
    function renderPin() {
      const {S,T}=pin;
      const grid=Array.from({length:161},(_,i)=>{const s=98+i/40;return {s,...bsGreeks(s,100,T,0,.25)};});
      const yD=d=>211-160*d;
      const maxG=Math.max(1.6, Math.ceil(Math.max(...grid.map(g=>g.gamma))*10)/10);
      const yG=g=>211-160*g/maxG;
      const value=bsGreeks(S,100,T,0,.25);
      const parts=[
        mark(147,18,tr("BS Δ · 对冲股数","BS Δ · hedge shares"),"t-title c-blue"),
        mark(403,18,tr("BS Γ · Δ 的变化率","BS Γ · change in Δ"),"t-title c-gold"),
        guide(34,211),curve("M304 40V211H503",'c-dim',1,'opacity:.6'),
        mark(25,55,"1","t-end c-dim"),mark(25,216,"0","t-end c-dim"),
        mark(297,55,fmt(maxG,1),"t-end c-dim"),mark(297,216,"0","t-end c-dim"),
        curve("M34 211H147V51H260","c-dim",1.35,"stroke-dasharray:4 4"),
        curve(polyline(grid,a=>xL(a.s),a=>yD(a.delta)),'c-blue',2.7),
        curve(polyline(grid,a=>xR(a.s),a=>yG(a.gamma)),'c-gold',2.7),
        rule(xL(S),42,211),rule(xR(S),42,211),
        spotDot(xL(S),yD(value.delta),'c-blue',5),spotDot(xR(S),yG(value.gamma),'c-gold',5)
      ];
      for(const s of [98,99,100,101,102]){
        for(const x of [xL,xR])parts.push(mark(x(s),232,s));
      }
      dyn.innerHTML=parts.join('');
      const deltaAt=s=>bsGreeks(s,100,T,0,.25).delta;
      readout.innerHTML='<span>S = <b>'+fmt(S,2)+'</b></span><span>BS Δ = <b class="r-blue">'+fmt(value.delta,4)+'</b></span>'+
        '<span>BS Γ = <b class="r-gold">'+fmt(value.gamma,3)+'</b></span>'+
        '<span>'+tr('100.5 与 99.5 处的 Δ 之差','Δ at 100.5 minus Δ at 99.5')+' <b>'+fmt(deltaAt(100.5)-deltaAt(99.5),3)+'</b></span>';
      caption.textContent=tr("依次点 99.5 和 100.5，再延长期限。两处对冲股数 Δ 的差距怎么变？",
        "Compare Δ at 99.5 and 100.5. How does the gap change with more time to expiry?");
      for(const b of jumps) {
        const on=Number(b.dataset.bsgSpot)===S;
        b.classList.toggle('is-active',on);
        b.setAttribute('aria-pressed',String(on));
      }
    }
    function render() {
      const minutes=state===pin;
      syncRangePct(time);
      syncRangePct(spot);
      const t=minutes?Math.round(pin.T*minutesPerYear)+tr(" 分钟"," min"):fmt(tree.T,2)+tr(" 年"," y");
      time.setAttribute('aria-valuetext',t);
      find('[data-bsg-out="time"]').textContent=t;
      find('[data-bsg-out="spot"]').textContent=fmt(state.S,minutes?2:1);
      if(minutes)renderPin();
      else {
        find('[data-bsg-values]').textContent='S = '+fmt(state.S,1)+' · T = '+t;
        renderTree();
      }
      const msg=t+' · '+Array.from(readout.children,node=>node.textContent).join(' · ');
      svg.setAttribute('aria-label',msg);
      announce(msg);
    }
    function select(model){
      state=model;
      const minutes=state===pin;
      for(const b of [pinTab,treeTab]) {
        const on=(b===pinTab)===minutes;
        b.classList.toggle("is-active",on);
        b.setAttribute("aria-pressed",String(on));
      }
      find('[data-bsg-tree]').hidden=minutes;
      find('[data-bsg-pin]').hidden=!minutes;
      settings.hidden=minutes;
      parameters.hidden=!minutes && settings.getAttribute('aria-expanded')!=='true';
      Object.assign(time,minutes?{min:1,max:390,step:1,value:Math.round(pin.T*minutesPerYear)}:{min:.01,max:1.5,step:.01,value:tree.T});
      Object.assign(spot,minutes?{min:98,max:102,step:.05,value:pin.S}:{min:60,max:140,step:.5,value:tree.S});
      render();
    }
    pinTab.addEventListener('click',()=>{pin.S=100;pin.T=10/minutesPerYear;select(pin);});
    treeTab.addEventListener('click',()=>select(tree));
    jumps.forEach(b=>b.addEventListener('click',()=>{
      spot.value=b.dataset.bsgSpot;
      state.S=spot.valueAsNumber; render();
    }));
    function syncTree(){
      setActive(alphaCtrl,tree.alpha,tree.alpha===.5?'is-active':'is-active-gold');
      setActive(stepCtrl,tree.steps);
      render();
    }
    alphaCtrl.addEventListener('click',e=>{
      const b=e.target.closest('[data-val]');if(!b)return;
      tree.alpha=Number(b.dataset.val);
      if(tree.steps==='inf')tree.steps='64';
      syncTree();
    });
    stepCtrl.addEventListener('click',e=>{
      const b=e.target.closest('[data-val]');if(!b)return;
      tree.steps=b.dataset.val;
      if(tree.steps==='inf'){
        settings.setAttribute('aria-expanded','true');
        parameters.hidden=false;
      }
      syncTree();
    });
    time.addEventListener('input',()=>{state.T=time.valueAsNumber/(state===pin?minutesPerYear:1);render();});
    spot.addEventListener('input',()=>{state.S=spot.valueAsNumber;render();});
    chartProbe(svg,282,(x,right,y)=>{
      if(right && state===tree){
        const row=Math.round((y-62)/39);
        if(row<0 || row>3)return;
        const steps=String([1,4,16,64][row]);
        if(tree.steps!==steps){tree.steps=steps;syncTree();}
        return;
      }
      const f=right?(x-304)/199:(x-34)/226;
      spot.value=Number(spot.min)+f*(spot.max-spot.min);
      if(state.S!==spot.valueAsNumber){state.S=spot.valueAsNumber;render();}
    });
    select(tree);
  }

  function initCurvature(fig){
    const zh=fig.dataset.bsgLang==='zh', tr=(cn,en)=>zh?cn:en;
    const find=q=>fig.querySelector(q), svg=find(".bsg-frame");
    const layer=find('[data-bsg-layer="dynamic"]'), readout=find('[data-bsg-readout]');
    const caption=find('[data-bsg-caption]'), announce=makeDebouncedAnnouncer(find('[data-bsg-status]'));
    const modeCtrl=find('[data-bsg-ctrl="mode"]'), jumpCtrl=find('[data-bsg-ctrl="jump"]');
    const [shock,vol,spot]=["ds","sreal","fspot"].map(key=>find('[data-bsg-input="'+key+'"]'));
    const money=v=>fmtSigned(v,2).replace(/^([+−]?)/,'$1$');
    const calls=Array.from({length:41},(_,i)=>callAndTangent(i-20));
    const gammas=Array.from({length:81},(_,i)=>({s:80+i/2,g:dealerGamma(80+i/2)}));
    const gScale=81/Math.max(...gammas.map(d=>Math.abs(d.g)));
    let carry=true;

    function drawCarry(){
      const move=shock.valueAsNumber, realised=vol.valueAsNumber;
      const x=a=>147+5.85*a.move, y=v=>184-6.8*v;
      const point=calls[move+20], here=x(point), mid=calls[20];
      const {curvature,decay,net}=dailyCarry(realised/100);
      const parts=[
        curve('M283 30V240','c-dim',.8,'opacity:.4'),
        '<g data-chart="left">',
        mark(145,19,tr('一份期权的价格','Price per call'),'c-ink t-title'),
        curve('M25 37V222H267','c-dim',1,'opacity:.6'),
        curve('M147 37V222','c-dim',1,'opacity:.5;stroke-dasharray:3 3'),
        mark(30,243,'−20'),mark(147,243,'ΔS = 0'),mark(264,243,'+20')
      ];
      const interval=calls.slice(Math.min(20,20+move),Math.max(20,20+move)+1);
      if(move) parts.push('<path d="'+polyline(interval,x,a=>y(a.price))+'L'+here+' '+y(point.tangent)+'Z" fill="var(--bsg-wash)"/>');
      parts.push(
        curve(polyline(calls,x,d=>y(d.tangent)),'c-blue',1.8,'stroke-dasharray:5 4'),
        curve(polyline(calls,x,d=>y(d.price)),'c-mint',2.8),
        spotDot(147,y(mid.price),'c-blue',4),
        curve('M'+here+' 37V222','c-dim',1,'stroke-dasharray:3 4;opacity:.7'),
        curve('M'+here+' '+y(point.tangent)+'V'+y(point.price),'c-mint',3),
        spotDot(here,y(point.tangent),'c-blue',4),
        spotDot(here,y(point.price),'c-mint',5),
        mark(31,61,tr("实线 · 期权","Solid · price"),"t-start c-mint"),
        mark(31,86,tr("虚线 · 切线","Dash · tangent"),"t-start c-blue")
      );
      // Same zero line and scale for all three signed values, including zero.
      parts.push('</g><g data-chart="right">',
        mark(403,19,tr('每天 · 每 100 份','Day · 100 calls'),'c-ink t-title'),
        curve('M294 146H516','c-dim',1.1,'stroke-dasharray:4 3;opacity:.7'));
      const bars=[[330,curvature,tr('曲率','Gamma')],[405,decay,tr('衰减','Theta')],[480,net,tr('净额','Net')]];
      for(const [cx,v,name] of bars){
        const top=146-6*v;
        const c=v>0?'c-mint':v<0?'c-gold':'c-ink';
        if(v!==0)parts.push('<rect x="'+(cx-18)+'" y="'+Math.min(146,top)+'" width="36" height="'+(6*Math.abs(v))+
          '" class="'+c+'" fill="var(--bsg-'+(v>0?'wash':'rose')+')" stroke="currentColor" stroke-width="1.6"/>');
        parts.push(mark(cx,top+(v<0?20:-9),money(v),c+" t-bold t-sm"),mark(cx,222,name,c));
      }
      parts.push('</g>');
      layer.innerHTML=parts.join('');
      readout.innerHTML='<span>'+tr('每份价差','Gap per call')+' <b class="r-mint">'+money(point.gap)+'</b></span>'+
        '<span>'+tr('每百份日净损益','Daily net per 100')+' <b class="'+(net<0?'r-gold':'r-mint')+'">'+money(net)+'</b></span>';
      caption.textContent=realised===25
        ? tr("左图看单份价差。右图股价固定为 100 美元，波动率为 25% 时两项恰好抵消。",
          "The left shows one call. At $100 spot on the right, gamma offsets decay at 25% volatility.")
        : tr("左图调股价，右图股价固定为 100 美元。把右图的波动率调到 25% 试试。",
          "Change spot on the left. On the right, spot stays at $100. Try 25% realised volatility.");
      return tr('曲率收益 ','Gamma gain ')+money(curvature)+tr('，时间衰减 ','. Time decay ')+money(decay)+'. ';
    }

    function drawFlip(){
      const S=spot.valueAsNumber, gamma=dealerGamma(S);
      const sign=Math.abs(gamma)<1e-9?0:Math.sign(gamma);
      const shade=sign>0?'c-mint':sign<0?'c-gold':'c-ink';
      const x=d=>30+6.7*(d.s-80), y=d=>128-gScale*d.g;
      const point=gammas[(S-80)*2];
      const parts=[
        mark(161,19,tr('做市商净 Γ','Dealer net Γ'),'c-ink t-title'),
        mark(419,19,tr('对冲调整','Hedge trade'),'c-ink t-title'),
        curve('M319 30V240','c-dim',.8,'opacity:.4'),
        curve('M30 37V219H298','c-dim',1,'opacity:.6'),
        curve('M30 128H298M164 37V219','c-dim',1,'stroke-dasharray:4 3;opacity:.6'),
        mark(30,241,'80'),mark(164,241,'100','c-ink'),mark(298,241,'120'),
        '<path d="'+polyline(gammas.slice(0,41),x,y)+'L30 128Z" fill="var(--bsg-rose)"/>',
        '<path d="'+polyline(gammas.slice(40),x,y)+'L298 128Z" fill="var(--bsg-wash)"/>',
        curve(polyline(gammas,x,y),'c-ink',2.35),
        curve('M'+x(point)+' 37V219','c-dim',1,'stroke-dasharray:3 4'),
        spotDot(x(point),y(point),shade,5.8),
        curve('M110.4 68V128','c-gold',1.3,'stroke-dasharray:2 3'),
        curve('M217.6 128V183','c-mint',1.3,'stroke-dasharray:2 3'),
        spotDot(110.4,128,"c-gold",3),spotDot(217.6,128,"c-mint",3),
        mark(99,60,tr('卖出 K = 92','Short K = 92'),'c-gold t-bold'),
        mark(228,204,tr('买入 K = 108','Long K = 108'),'c-mint t-bold'),
        mark(67,107,tr("负 Γ","Γ < 0"),"c-gold"),
        mark(263,159,tr("正 Γ","Γ > 0"),"c-mint")
      ];
      const trade=d=>!sign?tr('一阶调整为零','Zero to first order'):
        d*sign>0?tr('卖出股票','Sell shares'):tr('买入股票','Buy shares');
      for(const [offset,d] of [[0,-1],[95,1]]){
        parts.push(mark(419,73+offset,d<0?tr('股价小幅下跌','Small fall'):tr('股价小幅上涨','Small rise')),
          mark(419,104+offset,trade(d),shade+' t-bold'));
      }
      parts.push(curve('M344 128H494','c-dim',1,'opacity:.4'));
      layer.innerHTML=parts.join('');
      setActive(jumpCtrl,S);
      const regime=sign>0?tr('逆向调整','Trade against the move'):sign<0?tr('同向调整','Trade with the move'):tr('翻转点','Flip point');
      readout.innerHTML='<span>S = <b>'+fmt(S,1)+'</b></span><span>'+tr('做市商净 Γ','Dealer Γ')+
        ' = <b>'+fmtSigned(gamma,4)+'</b></span><span>'+regime+'</span>';
      caption.textContent=tr(
        '净 Γ 在 100 处变号。分别选 90 和 108，股价略涨时该买还是卖？',
        'Net Γ changes sign at 100. Try 90 and 108. Should the dealer buy or sell on a small rise?');
      return tr('小幅下跌时 ','Small fall, ')+trade(-1)+tr('。小幅上涨时 ','. Small rise, ')+trade(1)+'. ';
    }
    function render(){
      for(const field of [shock,vol,spot])syncRangePct(field);
      find('[data-bsg-out="ds"]').textContent=fmtSigned(shock.valueAsNumber,0);
      find('[data-bsg-out="sreal"]').textContent=vol.value+'%';
      find('[data-bsg-out="fspot"]').textContent=fmt(spot.valueAsNumber,1);
      const description=carry?drawCarry():drawFlip();
      const msg=description+Array.from(readout.children,node=>node.textContent).join(' · ');
      svg.setAttribute("aria-label",msg);
      announce(msg);
    }
    chartProbe(svg,()=>carry?283:319,(x,right)=>{
      if(right)return;
      const target=carry?shock:spot, previous=target.value;
      target.value=carry?Math.max(-20,Math.min(20,(x-147)/5.85)):80+(x-30)/6.7;
      if(target.value!==previous)render();
    });
    modeCtrl.addEventListener('click',e=>{
      const button=e.target.closest('[data-val]');
      if(!button)return;
      carry=button.dataset.val==='carry';
      setActive(modeCtrl,button.dataset.val);
      find('[data-bsg-panel="carry"]').hidden=!carry;
      find('[data-bsg-panel="flip"]').hidden=carry;
      render();
    });
    jumpCtrl.addEventListener('click',e=>{
      const b=e.target.closest('[data-val]');
      if(b){spot.value=b.dataset.val;render();}
    });
    find('[data-bsg-action="eq"]').addEventListener('click',()=>{vol.value=25;render();});
    for(const field of [shock,vol,spot])field.addEventListener('input',render);
    render();
  }

  function initSmile(fig){
    var zh = fig.dataset.bsgLang === 'zh';
    var dyn = fig.querySelector('[data-bsg-layer="dynamic"]');
    var readout = fig.querySelector('[data-bsg-readout]');
    var announce = makeDebouncedAnnouncer(fig.querySelector('[data-bsg-status]'));
    var presetCtrl = fig.querySelector('[data-bsg-ctrl="preset"]');
    var inpSkew = fig.querySelector('[data-bsg-input="skew"]');
    var inpCurv = fig.querySelector('[data-bsg-input="curv"]');
    var outSkew = fig.querySelector('[data-bsg-out="skew"]');
    var outCurv = fig.querySelector('[data-bsg-out="curv"]');

    var S0 = 100, r = 0.03, T = 0.5, F = S0 * Math.exp(r * T), sig0 = 0.25;
    let mode='jump', skew=inpSkew.valueAsNumber, curv=inpCurv.valueAsNumber;

    const manualVol=(K,s,k)=>smileVol(K,F,T,sig0,s,k);
    function priceModel(K){
      if (mode === 'flat') return bsCall(S0, K, T, r, 0.25);
      if (mode === 'jump') return mertonCall(S0, K, T, r, 0.17, 0.40, -0.30, 0.12);
      if (mode === 'mix') return 0.75 * bsCall(S0, K, T, r, 0.16) + 0.25 * bsCall(S0, K, T, r, 0.42);
      var s = mode === 'arb' ? 0.0 : skew;
      var k = mode === 'arb' ? -0.18 : curv;
      return bsCall(S0, K, T, r, manualVol(K, s, k));
    }
    function ivModel(K){
      if (mode === 'flat') return 0.25;
      if (mode === 'arb') return manualVol(K, 0.0, -0.18);
      if (mode === 'manual') return manualVol(K, skew, curv);
      return impliedVol(priceModel(K), S0, K, T, r);
    }

    const strike=fig.querySelector('[data-bsg-input="strike"]');
    const selected=fig.querySelector('[data-bsg-out="strike"]');
    const caption=fig.querySelector('[data-bsg-caption]');
    const introduction=caption.textContent;
    const findMin=fig.querySelector('[data-bsg-action="worst"]');
    const manual=fig.querySelector('[data-bsg-manual]');
    const svg=fig.querySelector(".bsg-frame");
    const tr=(cn,en)=>zh?cn:en;
    const xL=k=>43+2.5*(k-60), xR=k=>299+2.6*(k-60);
    const h=.5;
    const bell=Array.from({length:81},(_,i)=>butterfly(k=>bsCall(S0,k,T,r,sig0),60+i,h,r,T));
    let rows,minimum,scaleQ,scaleIV;
    const pointer=document.createElementNS('http://www.w3.org/2000/svg','g');
    svg.append(pointer);

    function probe(k){
      strike.value=k;
      syncRangePct(strike);
      const point=rows[strike.valueAsNumber-60];
      const {K,iv,q,cost}=point, negative=cost < -1e-9;
      selected.textContent=K;
      const color=negative?'c-gold':'c-mint';
      pointer.innerHTML=[xL(K),xR(K)].map(x=>curve('M'+x+' 47V215','c-dim',1.3,'stroke-dasharray:3 4')).join('')+
        spotDot(xL(K),scaleIV(iv),'c-blue',4.8)+spotDot(xR(K),scaleQ(q),color,4.8);
      const digits=Math.min(10,Math.max(4,1-Math.floor(Math.log10(Math.max(Math.abs(cost),1e-10)))));
      const costLabel=fmtSigned(cost,digits);
      readout.innerHTML='<span>K = <b>'+K+'</b></span><span>σ = <b class="r-blue">'+fmt(iv*100,1)+'%</b></span>'+
        '<span>q ≈ <b class="'+(negative?'r-gold':'r-mint')+'">'+fmt(q,5)+'</b></span>'+
        '<span>'+tr('蝶式成本','Butterfly cost')+' <b class="'+(negative?'r-gold':'r-mint')+'">'+costLabel+tr(' 美元',' USD')+'</b></span>';
      const note=document.createElement('span');
      note.className='bsg-verdict '+(minimum.cost < -1e-9?'r-gold':'r-mint');
      const average=(point.left+point.right)/2;
      const compare=negative ? tr(
        '行权价 '+K+' 的报价 '+fmt(point.middle,digits)+' 高于两翼 '+(K-h)+' 和 '+(K+h)+' 的均价 '+fmt(average,digits)+'。',
        'At '+K+' the call costs '+fmt(point.middle,digits)+', above the average '+fmt(average,digits)+' at '+(K-h)+' and '+(K+h)+'.') : '';
      note.textContent=negative ? compare :
        minimum.cost < -1e-9 ? tr('此处成本非负。最低点在 K = '+minimum.K+'。','Nonnegative here. The minimum occurs at K = '+minimum.K+'.') :
          tr('所选 81 个行权价上，蝶式成本均未见负值。','No negative butterfly costs at the 81 sampled strikes.');
      readout.append(note);
      const msg=Array.from(readout.children,node=>node.textContent).join(' · ');
      svg.setAttribute('aria-label',msg);
      announce(msg);
    }
    function render(jumpToMinimum=false) {
      const fixed=mode!=='manual';
      manual.hidden=fixed;
      inpSkew.disabled=inpCurv.disabled=fixed;
      syncRangePct(inpSkew);syncRangePct(inpCurv);
      outSkew.textContent=fmtSigned(skew,2);
      outCurv.textContent=fmtSigned(curv,2);
      rows=bell.map(({K})=>({...butterfly(priceModel,K,h,r,T),iv:ivModel(K)}));
      minimum=rows.reduce((a,b)=>a.q<b.q?a:b);
      const negative=minimum.cost < -1e-9;
      findMin.hidden=!negative;
      if(mode==="arb")caption.textContent=tr(
        "先移到橙色区外，再点“找最低点”。蝶式成本在哪儿变成负数？",
        "Move off the orange segment, then try “Find minimum”.");
      else if(mode==="manual")caption.textContent=tr(
        "固定斜率，把曲率往下调。哪些行权价的蝶式成本会先变成负数？",
        "Lower the curvature. Which butterfly costs turn negative first?");
      else caption.textContent=introduction;
      const top=Math.max(.5,Math.ceil(Math.max(...rows.map(d=>d.iv))*10)/10);
      scaleIV=v=>214-165*v/top;
      // The baseline stays above the strike labels. Include both curves
      // when choosing the scale, even on the most asymmetric manual smile.
      const upper=Math.max(.038,...rows.map(d=>d.q),...bell.map(d=>d.q));
      const lower=Math.min(-.012,minimum.q);
      scaleQ=v=>214-(v-lower)*161/(upper-lower);
      const zero=scaleQ(0);
      const parts=[
        mark(143,16,'σimp(K) (T=0.5y)','t-title c-ink'),
        mark(zh?417:439,16,tr('隐含密度','Implied density'),'t-end t-title c-ink'),
        mark(zh?428:450,16,'q(K)','t-start t-title c-ink'),
        curve('M267 22V240','c-dim',.8,'opacity:.4'),
        curve('M43 45V214H243','c-dim',1,'opacity:.62'),
        curve('M43 '+scaleIV(.25)+'H243','c-dim',1,'stroke-dasharray:4 4'),
        curve('M299 46V214M299 '+zero+'H507','c-dim',1.1,'opacity:.72'),
        mark(292,zero+4,'0','t-end c-dim'),
        mark(143,36,tr('虚线 · 25%','Dashed · 25%'),'c-dim'),
        mark(345,36,'-- BS','c-dim'),mark(451,36,'— q(K)','c-mint')
      ];
      for(const v of [0,.25,top])parts.push(mark(36,scaleIV(v)+4,Math.round(100*v)+'%','t-end c-dim'));
      for (const k of [60,100,140]) {
        for(const x of [xL,xR])parts.push(mark(Math.min(502,x(k)),236,k));
      }
      const xs=d=>xR(d.K);
      const positive=polyline(rows,xs,d=>scaleQ(Math.max(0,d.q)));
      const below=polyline(rows,xs,d=>scaleQ(Math.min(0,d.q)));
      parts.push('<path d="'+positive+'L507 '+zero+'H299Z" fill="var(--bsg-wash)"/>');
      if(negative)parts.push('<path d="'+below+'L507 '+zero+'H299Z" fill="var(--bsg-rose)"/>');
      parts.push(curve(polyline(bell,xs,d=>scaleQ(d.q)),'c-dim',1.6,'stroke-dasharray:4 3'));
      parts.push(curve(polyline(rows,d=>xL(d.K),d=>scaleIV(d.iv)),'c-blue',2.3));
      parts.push(curve(polyline(rows,xs,d=>scaleQ(d.q)),'c-mint',2.3));
      // Interpolate the two sign crossings. Highlight exactly the same
      // strike interval in the smile and the second-difference plot.
      for(let i=1;i<rows.length;i++){
        let a=rows[i-1],b=rows[i];
        if(Math.min(a.cost,b.cost)>=-1e-9)continue;
        if(a.cost*b.cost<0) {
          const t=a.cost/(a.cost-b.cost);
          const mid={K:a.K+t,iv:a.iv+t*(b.iv-a.iv),q:0};
          if(a.cost<0)b=mid;else a=mid;
        }
        parts.push(curve(polyline([a,b],xs,d=>scaleQ(d.q)),'c-gold',2.8));
        parts.push(curve(polyline([a,b],d=>xL(d.K),d=>scaleIV(d.iv)),'c-gold',2.8));
      }
      dyn.innerHTML=parts.join('');
      probe(jumpToMinimum?minimum.K:strike.value);
    }
    presetCtrl.addEventListener('click',e=>{
      const b=e.target.closest('[data-val]');if(!b)return;
      mode=b.dataset.val;
      setActive(presetCtrl,mode,mode==='arb'?'is-active-gold':'is-active');
      render(mode==='arb');
    });
    function onManualSlider(){
      skew=inpSkew.valueAsNumber;
      curv=inpCurv.valueAsNumber;
      render();
    }
    // The browser may restore form values after the module has run.
    window.addEventListener('pageshow',()=>{
      if(skew!==inpSkew.valueAsNumber || curv!==inpCurv.valueAsNumber ||
          selected.value!==strike.value)onManualSlider();
    });
    inpSkew.addEventListener('input',onManualSlider);
    inpCurv.addEventListener('input',onManualSlider);
    strike.addEventListener('input',()=>probe(strike.value));
    findMin.addEventListener('click',()=>probe(minimum.K));
    chartProbe(svg,267,(x,right)=>probe(60+(right?(x-299)/2.6:(x-43)/2.5)));
    render();
  }

  function boot(){
    document.querySelectorAll('figure.bsg-fig[data-bsg-kind]:not([data-bsg-mounted])').forEach(function(fig){
      for(const formula of fig.querySelectorAll(".bsg-formula"))htmlMath(formula);
      var k = fig.dataset.bsgKind;
      if (k === 'replicate') initReplicate(fig);
      else if (k === 'melt') initMelt(fig);
      else if (k === 'curvature') initCurvature(fig);
      else if (k === 'smile') initSmile(fig);
      fig.dataset.bsgMounted = '1';
      const layer=fig.querySelector('[data-bsg-layer="dynamic"]');
      // Moving the strike replaces only the readout. Avoid measuring the
      // unchanged SVG paths on every pointer event.
      const redraw=new MutationObserver(changes=>{
        if(changes.some(change=>change.target===layer))walkMath(fig);
        else readoutMath(fig);
      });
      redraw.observe(layer,{childList:true});
      redraw.observe(fig.querySelector("[data-bsg-readout]"),{childList:true});
      walkMath(fig);
    });
    watchFigures("figure[data-bsg-kind]");
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot, { once: true });
  else boot();
})();
