(() => {
  "use strict";
  const $ = (s, box = document) => box.querySelector(s);
  const all = (s, box = document) => Array.from(box.querySelectorAll(s));
  const num = n => n.toLocaleString('en-US');
  const digits = v => v.trim().replace(/[０-９]/g,ch=>String.fromCharCode(ch.charCodeAt(0)-65248));
  function detail(button, open) {
    const detail=document.getElementById(button.getAttribute('aria-controls'));
    detail.hidden = !open;
    button.setAttribute('aria-expanded',String(open));
    const factory=button.dataset.ask;
    if(factory)all('[data-brief="'+factory+'"]').forEach(el=>el.hidden=open);
    button.textContent = open ? '收起' : (factory?'问'+factory+'厂':button.dataset.word);
    if(factory)button.setAttribute('aria-label',(open?'收起':'听听')+factory+'厂采购员的回话');
  }
  const inserts = all('.extra,[data-ask]'), toggle=$('[data-all]');
  function updateToggle(){
    if (!toggle) return;
    const enabled = inserts.length > 0 && inserts.every(btn=>btn.getAttribute('aria-expanded')==='true');
    toggle.textContent = enabled ? '读简版' : '读详版';
    toggle.setAttribute('aria-pressed',String(enabled));
  }
  inserts.forEach(btn=>{
    btn.hidden=false;
    detail(btn,false);
    btn.addEventListener('click',()=>{detail(btn,btn.getAttribute('aria-expanded')!=='true'); updateToggle();});
  });
  if(toggle){
    toggle.hidden = !inserts.length;
    toggle.addEventListener('click',()=>{
      const on=toggle.getAttribute('aria-pressed')!=='true';
      inserts.forEach(btn=>detail(btn,on));
      updateToggle();
    });
    updateToggle();
  }
  function showReference(){
    let id;
    try{id=decodeURIComponent(location.hash.slice(1));}catch(e){return;}
    const target=document.getElementById(id);
    if(!target)return;
    const parent=target.closest('.more[hidden]');
    if(parent){
      const control=inserts.find(b=>b.getAttribute('aria-controls')===parent.id);
      if(control){detail(control,true);updateToggle();target.scrollIntoView({block:'center'});}
    }
  }
  window.addEventListener('hashchange',showReference);
  showReference();
  all('[data-print]').forEach(b=>{b.hidden=false;b.addEventListener("click",()=>window.print());});
  all('details.mobile-list').forEach(menu=>{
    document.addEventListener('click',e=>{if(!menu.contains(e.target)||e.target.closest('a'))menu.open=false;});
    menu.addEventListener('keydown',e=>{if(e.key==='Escape'){menu.open=false;$('summary',menu).focus();}});
  });

  function bind(box){
    const one=sel=>$(sel,box);
    const elems=sel=>all(sel,box);
    const put=(key,v)=>elems('[data-out="'+key+'"]').forEach(s=>s.textContent=typeof v==='number'?num(v):v);
    const proportion=(el,part,total)=>{el.style.width=((total?part/total:0)*100)+'%';};
    const width=(key,n,base)=>proportion(one('[data-bar="'+key+'"]'),n,base);
    const pass=one('[data-pass]');
    function carry(n,label){
      if(!pass)return;
      if(pass.textContent!==label)pass.textContent = label;
      pass.href='../'+pass.dataset.pass+'/?need='+n+'#tool';
    }
    const controls=elems('input');
    const picks=elems('[data-set]');
    const buttonSet=el=>el.closest('[data-set]');
    const pick=(el,v)=>all('[data-pick]',el).forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.pick===v)));
    const picked=el=>$('[aria-pressed="true"]',el).dataset.pick;
    const initial=picks.map(picked);
    const fault=one('.fault');
    let lastGood = null;
    function read(){
      const values = {};
      let msg='';
      for (const input of controls){
        const d=digits(input.value);
        const n = Number(d);
        const min=Number(input.dataset.min),max=Number(input.dataset.max);
        if(!/^[0-9]+$/.test(d)||n<min||n>max||!Number.isSafeInteger(n)){
          input.setAttribute('aria-invalid','true');
          const label=input.getAttribute('aria-label').split('，')[0];
          msg=msg||'「'+label+'」请填 '+min+' 到 '+max+' 之间的整数。';
        } else {
          input.removeAttribute('aria-invalid');
          values[input.name]=n;
        }
      }
      picks.forEach(g=>values[g.dataset.set]=picked(g));
      if(!msg&&box.dataset.tool==='stock'&&values.cleared>values.held){
        msg='预计放行的张数超过了“库内待验”的 '+num(values.held)+' 张。';
        one('[name=cleared]').setAttribute('aria-invalid','true');
      }
      fault.hidden=!msg;
      fault.textContent=msg;
      elems('[data-result],.outbound').forEach(e=>e.hidden=!!msg);
      return msg?null:values;
    }
    function show(){
      const v=read();
      lastGood=v;
      const topic=box.dataset.tool;
      if(carried&&inputNeed&&(!v||Number(inputNeed.value)!==Number(receive)))carried.hidden=true;
      if(!v){
        if(topic==='rfq')box.dispatchEvent(new CustomEvent('draftinvalid',{bubbles:true}));
        return;
      }
      if(topic==='bom'){
        const c=shopMath.cart(v.units,v.method!=='buy');
        const offsite=v.method==='send';
        const lastFloor=c.floors-(c.a-1)*10, lastSide=c.sides?c.sides-(c.b-1)*20:0;
        put('role',c.purchased?'外厂包工包料，送来装好的侧挡。':offsite?'本厂把切好的侧板和角码送去，外厂只负责组装。':'本厂备料，自己组装侧挡。');
        put('bottom','底板末张切 '+lastFloor+' 块');
        elems('.boards .stockpiece:not(.sides) i').forEach((el,k)=>el.classList.toggle('rest',k>=lastFloor));
        elems('.boards .stockpiece.sides i').forEach((el,k)=>el.classList.toggle('rest',k>=lastSide));
        put('floors',c.floors);put('allSides',c.sides+c.purchased);
        put('sides',c.sides?num(c.sides)+' 块':'随件购入');put('corners',c.sides?num(c.corners)+' 只':'随件购入');
        box.classList.toggle('buy',!!c.purchased);
        put('cut',c.purchased?'只切底板':'底板用 '+num(c.a)+' 张，侧板用 '+num(c.b)+' 张');
        put('sheets',c.sheets);put('method',c.purchased?'侧板由外厂备料':'侧板末张切 '+lastSide+' 块');
        carry(c.sheets,'带 '+num(c.sheets)+' 张去查库存');
      }else if(topic==='stock'){
        const p=shopMath.store(v.need,v.state,v.held,v.incoming,v.cleared);
        for(const [tag,key] of [['a','heldA'],['b','heldB'],['q','quarantine'],['c','free']]){
          proportion(one('.shelf .'+tag),p[key],100);
          put(key,p[key]);
        }
        one('.shelf .issued').hidden=v.state!=='issued';
        one('.shelf .released').hidden=v.state!=='cancel';
        if(v.state==='cancel')proportion(one('.shelf .c'),p.free-30,100);
        put('physical',p.physical);
        put('math','明早预计可用 '+num(p.byDue)+' 张');
        put('lackLabel',p.lack?'还缺':(p.spare?'余下':'正好够用'));
        one('.diff-size').hidden=!(p.lack||p.spare);
        put('diff',p.lack||p.spare);
        carry(p.lack,p.lack?'带缺口 '+num(p.lack)+' 张去问起订量':'这批够用，试算零缺口');
      }else if(topic==='moq'){
        const o=shopMath.order(v.need,v.min,v.mult);
        put('need',num(o.need)+' 张');put('buy',num(o.buy)+' 张');put('over',o.over);
        width('need',o.need,o.buy);width('buy',o.need,o.buy);width('over',o.over,o.buy);
        put('lots',!o.need?'这次不用下单':o.multiple===1?'按张订货':num(o.buy/o.multiple)+' × '+num(o.multiple)+' 张');
        carry(o.need,o.need?'试填询价单':'没有缺口，看看两份回价');
      }else if(topic==='rfq'){
        const c=shopMath.compare(v.need);
        const high=Math.max(c.loose.total,c.bundle.total);
        for (const key of ['loose','bundle']){
          const p=c[key];
          put(key+'Total',p.total);
          width(key,p.total,high);
          put(key+'Detail',p.buy?num(p.buy)+' 张 × '+p.unitPrice+' 元 ＋ 运费 '+p.delivery+' 元':'无需下单或送货');
        }
        put('delta',!v.need?'没有缺口':(c.bundle.over?'乙多交 '+num(c.bundle.over)+' 张':'两家交货一样多'));
        put('diffLabel',c.delta>0?'选乙多付':c.delta<0?'选乙少付':'差额');
        put('difference',Math.abs(c.delta));
      }else if(topic==='po'){
        const first=v.plan==='initial',replaced=v.plan==='replace';
        elems('.new-trip').forEach(e=>e.hidden=first);
        elems('.old-trip').forEach(e=>e.classList.toggle('struck',replaced));
        put('orderMark',replaced?'原行已划去':'原定一趟');
        const a=first?0:20,b=(replaced?0:30)+(first?0:10);
        put('day15',a+' 张');put('day16',b+' 张');
        put('waiting',(a+b)+' 张');
        put('planResult',a+b>30?'两天合计 · 多记 30 张':'两天合计待收');
        elems('.full-count').forEach(e=>e.classList.toggle('twice',a+b>30));
      }else if(topic==='receive'){
        const n={looked:0,a:1,b:1,both:2}[v.look];
        put('finding',{looked:'A、B 板上都有白印，\n隔着膜看不清划在哪儿。',a:'A 只划了膜，板面完好。\nB 仍在待检架上。',b:'B 只划了膜，板面完好。\nA 仍在待检架上。',both:'A、B 都只划了膜。\n两张板都能用。'}[v.look]);
        put('pass',(18+n)+' 张');put('hold',(2-n)+' 张');
        elems('.stacks .stamp').forEach(e=>e.classList.toggle('wait',v.look!=='both'&&e.textContent.toLowerCase()!==v.look));
      }else if(topic==='putaway'){
        const posted=v.ledger==='posted',done=posted?18:0;
        put('row',posted?'K-31':'—');put('before',done+' 张');
        put('amount',(20-done)+' 张');
        one('.book-missed').hidden=posted;
        one('.posted-sheet').classList.toggle('blank-log',!posted);
      }else if(topic==='issue'){
        const known=v.prior!=='start',opening=v.prior==='two'?2:0,cut=opening+16-1-1;
        put('carry',known?opening+' 张':'待问');
        put('cut',known?cut+' 张':'还算不出');
        put('useNote',known?'每格一张，深色的裁过，空着的一格留在机边。':'去查上班时的交接记录，跟师傅核对。');
        const strip=one('.board-strip');
        strip.hidden=!known;
        strip.replaceChildren();
        if(known){
          for(let i=0;i<=cut;i++){
            const k=document.createElement('span');if(i===cut)k.className='kept';strip.appendChild(k);
          }
        }
      }else if(topic==='loss'){
        const t=shopMath.ticket(v.ending);
        const words={open:'上午十点，师傅还在柜台前。',return:'师傅回来买了，补上售货单号。',bring:'店员取来一只，卖给了师傅。',refer:'师傅在邻店买到了这一只。',pass:'师傅说先不买了。'};
        put('salesLabel',t.open?'本店已卖':'本店共卖出');
        put('sold',t.sold+' 只');put('outcome',words[v.ending]);
      }
      box.dispatchEvent(new CustomEvent('recalculated',{bubbles:true,detail:v}));
    }
    const receive = new URLSearchParams(location.search).get('need');
    const inputNeed=one('input[name=need]');
    const carried=one('.carried');
    if(inputNeed&&receive!==null&&/^[0-9]{1,4}$/.test(receive)){
      inputNeed.value=String(Number(receive));
      if(carried)carried.hidden = inputNeed.value===inputNeed.defaultValue;
    }
    controls.forEach(f=>{
      f.addEventListener('input',show);
      f.addEventListener('change',()=>{f.value=digits(f.value);});
    });
    elems('[data-pick]').forEach(b=>b.addEventListener('click',()=>{pick(buttonSet(b),b.dataset.pick);show();}));
    elems('[data-qty]').forEach(b=>b.addEventListener('click',()=>{
      b.dataset.qty.split('/').forEach((v,i)=>{controls[i].value=v;});
      show();
    }));
    one('.reset').addEventListener('click',()=>{
      controls.forEach(f=>f.value=f.defaultValue);
      picks.forEach((p,i)=>pick(p,initial[i]));
      if(carried)carried.hidden=true;
      if(receive!==null&&inputNeed){
        try{history.replaceState({},'',location.pathname+location.hash);}catch(e){/* 本地浏览器可能不允许重写 file 地址。 */}
      }
      show();
    });
    box.values = ()=>lastGood;
    show();
    elems('input:disabled,button:disabled').forEach(e=>e.disabled=false);
  }
  all('[data-tool]').forEach(bind);
  if($('[data-tool]'))document.documentElement.classList.add('has-calculation');
})();

(() => {
  const card=document.querySelector('.due-note');
  if(!card)return;
  const inspected=card.querySelector('[data-clock="inspected"]');
  const truck=card.querySelector('[data-clock="truck"]');
  const draw=()=>{
    const s=shopMath.store(50,'hold',5,truck.checked?20:0,inspected.checked?5:0);
    card.querySelector('[data-estimate]').textContent=s.byDue;
    card.querySelector('[data-shortage]').textContent=s.lack;
    card.classList.toggle('no-inspection',!inspected.checked);
    card.classList.toggle('no-truck',!truck.checked);
    const a=card.querySelector('[data-due-next]');
    a.href='../moq/?need='+s.lack+'#tool';
    a.textContent='带缺口 '+s.lack+' 张去问起订量';
  };
  for(const x of [inspected,truck]){x.disabled=false;x.addEventListener('change',draw)}
  draw();
})();
