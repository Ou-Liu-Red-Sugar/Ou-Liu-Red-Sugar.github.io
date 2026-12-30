/* 选择业务条件。纸本与不执行脚本的页面保留横向比较。 */
(() => {
  'use strict';
  const lookup = {
    mrp(s){
      const old1=({asplanned:30,late:0,twice:10})[s],old2=30-old1,carry1=10,need1=30,need2=20;
      const new1=Math.max(need1-carry1-old1,0),rest1=carry1+old1+new1-need1,carry2=rest1;
      const new2=Math.max(need2-carry2-old2,0),rest2=carry2+old2+new2-need2;
      const day=new1?10:12;
      return {old1,old2,carry1,carry2,need1,need2,new1,new2,rest1,rest2,piece:'补 '+(new1+new2)+' 张供 '+day+' 日领',by:'乙要在 '+(day-2)+' 日中午前接单。'};
    },
    reorder(s,el){
      const extra=Number(s),ready=4+extra,out={ready:ready+' 只',cash:(extra*50)+' 元'};
      el.querySelectorAll('[data-demand]').forEach((row,index)=>{
        const shortage=Number(row.dataset.demand)-ready;
        out['case'+(index+1)]=shortage>0?'少 '+shortage+' 只':'够';
      });
      return out;
    },
    remnant(s){return s==='cap'?{target:'盖板　500 × 350',y08:'能裁下',y09:'窄 50'}:{target:'长条　700 × 250',y08:'短 100',y09:'能裁下'};},
    count(s) {
      return s==='early'?{eq:'100 − 4 ＝ 96',why:'用九点印的数，减去后来发的 4 张。'}:{eq:'96 张',why:'已经扣过 L-93，按原数核对。'};
    },
    ledger(){return {};},
    shared(s) {
      const ok=s==='one';
      return {am:ok?'K356':'K207',left:ok?'K207':'K356',pm:ok?'K207':'缺 40 只',
         take:ok?'40 只':'领不到 K207',spare:ok?'两盒都发完了。':'仓里还剩一盒 K356。'};
    },
    item(s) {
      const [vendor,ref] = {a:['甲厂','J6'],b:['乙厂','L9'],c:['丙厂','L9']}[s];
      return {vendor,ref,code:s==='c'?'查不到':'K207',spec:s==='c'?'尚未核准':'侧板角码 · 孔距 32 毫米',
        why:s==='c'?'乙厂的 L9 有记录，丙厂的 L9 还没有。':'工程师已核准这种角码。这批来货还要验收。'};
    },
  };
  for(const el of document.querySelectorAll('[data-inventory]')){
    const key=el.dataset.inventory;
    const choices=Array.from(el.querySelectorAll('button[data-option]'));
    if(!lookup[key]||!choices.length)continue;
    const put=(v)=>{
      for(const [k,value] of Object.entries(v))
        for(const slot of el.querySelectorAll('[data-iv="'+k+'"]'))slot.textContent=value;
    };
    function handoff(btn){
      const s=btn.dataset.option;
      const view=lookup[key](s,el);
      put(view);
      el.dataset.state=s;
      for(const other of choices)other.setAttribute('aria-pressed',String(other===btn));
    }
    for(const btn of choices)btn.addEventListener('click',()=>handoff(btn));
    handoff(choices.find(btn=>btn.getAttribute('aria-pressed')==='true')||choices[0]);
    el.classList.add('active');
    document.documentElement.classList.add('has-calculation');
  }
})();
