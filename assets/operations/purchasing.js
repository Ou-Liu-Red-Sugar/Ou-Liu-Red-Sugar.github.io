/* 只处理本地示例数据。所有数量均为整数，报价用人民币元。 */
const shopMath = (() => {
  'use strict';
  const count = (x, min = 0, max = 1000000) => {
    if (typeof x !== 'number' || !Number.isSafeInteger(x) || x < min || x > max) throw new RangeError('请检查数量');
    return x;
  };
  function cart(units, make) {
    count(units, 1, 9999);
    if (typeof make !== 'boolean') throw new TypeError('请选择侧挡做法');
    const floors = units, pairs = 2 * units;
    const sides = make ? pairs : 0;
    const purchased = make ? 0 : pairs;
    // 两种零件分开下料，不拼版，工序损耗已含在每张出件数里。
    const a = Math.ceil(floors / 10), b = Math.ceil(sides / 20);
    return { units, floors, sides, purchased, corners: 2 * sides, a, b, sheets: a + b };
  }
  function store(newOrder, state = 'hold', quarantine = 0, incoming = 0, cleared = 0) {
    count(newOrder, 0, 9999);
    // 各状态都从两张旧单尚未领料时出发，待验限于尚未预留的板材。
    if (!['hold', 'issued', 'pending', 'cancel'].includes(state)) throw new RangeError('请选择甲单状态');
    count(quarantine, 0, 20);count(incoming, 0, 9999);count(cleared,0,quarantine);
    const physical = state === 'issued' ? 70 : 100;
    const heldA = (state === 'hold' || state === 'pending') ? 30 : 0;
    const heldB = 50;
    const free = physical - heldA - heldB - quarantine;
    // incoming 只填用料前能验收放行、又可给新单的来料，绝不加入当前仓内实物。
    const byDue = free + cleared + incoming;
    return { physical, heldA, heldB, quarantine, free, incoming, cleared, byDue, lack: Math.max(0, newOrder - byDue), spare: Math.max(0, byDue - newOrder) };
  }
  function order(need, minimum, multiple) {
    count(need);
    count(minimum, 1);
    count(multiple, 1);
    const buy = need === 0 ? 0 : Math.ceil(Math.max(minimum, need) / multiple) * multiple;
    return { need, minimum, multiple, buy, over: buy - need };
  }
  function offer(need, minimum, multiple, unitPrice, freight) {
    count(unitPrice, 0, 100000);
    count(freight, 0, 100000);
    const result = order(need, minimum, multiple);
    const goods = result.buy * unitPrice;
    const delivery = result.buy === 0 ? 0 : freight;
    return { ...result, unitPrice, goods, delivery, total: goods + delivery };
  }
  function compare(need) {
    count(need, 0, 9999);
    const loose = offer(need, 1, 1, 90, 150);
    const bundle = offer(need, 50, 10, 70, 100);
    return { loose, bundle, delta: bundle.total - loose.total };
  }
  function ticket(ending) {
    // 第二次来店仍指同一张缺货记录，不增加一位顾客。
    if (!['open', 'return', 'bring', 'refer', 'pass'].includes(ending)) throw new RangeError('请选择结局');
    const closedHere = ending === 'return' || ending === 'bring';
    return { asked: 2, short: 1, sold: 1 + Number(closedHere), open: Number(ending === 'open'), other: Number(ending === 'refer'), declined: Number(ending === 'pass') };
  }
  return Object.freeze({ cart, store, order, offer, compare, ticket });
})();
if (typeof module !== 'undefined' && module.exports) module.exports = shopMath;
(() => {
 'use strict';
 for(const area of document.querySelectorAll('.formcard')){
   const note=area.querySelector('[role=status]'),field=area.querySelector('textarea');
   const btn=area.querySelector('button[data-copy]'),file=area.querySelector('button[data-file]');
   btn.hidden=false;file.hidden=false;
   btn.addEventListener('click',async()=>{
     try{
       await navigator.clipboard.writeText(field.value);
       note.textContent='已复制，可粘贴后改写。';field.hidden=true;
     }catch(e){
       field.hidden=false;
       field.focus();field.select();field.setSelectionRange(0,field.value.length);
       note.textContent='浏览器未能自动复制。请复制选中的内容，或存为文本。';
     }
   });
   file.addEventListener('click',()=>{
     const blob=new Blob(['\ufeff'+field.value.replace(/\r?\n/g,'\r\n')],{type:'text/plain;charset=utf-8'});
     const link=document.createElement('a');
     link.download=file.dataset.file+'-空白.txt';link.href=URL.createObjectURL(blob);
     area.appendChild(link);link.click();link.remove();
     setTimeout(()=>URL.revokeObjectURL(link.href),15000);
   });
 }
})();

(() => {
 'use strict';
 const area=document.querySelector('.quick');
 const box=document.querySelector('[data-tool="rfq"]');
 if(!area||!box)return;
 const ask=area.querySelector('[data-draft]'),field=area.querySelector('[id=rfq-text]'),copy=area.querySelector('[data-short]'),note=area.parentElement.querySelector('[role=status]');
 area.hidden=false;
 let last=null;
 const sync=qty=>{
   if(qty===last)return;
   last=qty;
   const shown=!field.hidden&&qty>0;
   field.textContent=qty>0?'您好，这次询的是【品名、料号】，规格和验收要求见【附件号及版次】。我们需要 '+qty+' 张，能否在【日期、时间】前一次送齐到【地点】？\n希望到货付款。请报含税单价、运费和含税到厂总价。若不能按 '+qty+' 张卖，请报能按期送够的最少张数和总价。若多买总价反倒更低，也请列出数量和总价。改规格或付款条件请另报。\n请于【回价期限】前回复，注明报价有效期。要按期送到，最晚何时得下单？若需试样，先不用打样。样板最早哪天能到厂？要按期交货，您最迟什么时候得收到我们确认的新规格和订单？这次先询价，下单另行确认。':'';
   ask.textContent=qty>0?'按缺口写一条短信（'+qty+' 张）':'缺口为 0，无需询价';
   ask.disabled=!qty;
   field.hidden=copy.hidden=!shown;
   ask.setAttribute('aria-expanded',String(shown));
   note.textContent='';
 };
 document.addEventListener('recalculated',e=>{if(e.target===box)sync(e.detail.need)});
 box.addEventListener('draftinvalid',()=>{
      field.hidden=copy.hidden=true;field.textContent='';last=null;note.textContent='';
      ask.textContent='先填有效的缺口';ask.disabled=true;ask.setAttribute('aria-expanded','false');
 });
 ask.addEventListener('click',()=>{
    if(!last)return;
    field.hidden=copy.hidden=!field.hidden;
    ask.setAttribute('aria-expanded',String(!field.hidden));note.textContent='';
 });
 copy.addEventListener('click',async()=>{
    if(!last||!field.textContent)return;
    try {
      await navigator.clipboard.writeText(field.textContent);
      note.textContent='已复制。请替换括号中的内容，核准数量和附件。';
    } catch(e) {
      field.focus();const r=document.createRange();r.selectNodeContents(field);
      const s=window.getSelection();s.removeAllRanges();s.addRange(r);
      note.textContent='请手动复制选中的短信。';
    }
 });
})();
