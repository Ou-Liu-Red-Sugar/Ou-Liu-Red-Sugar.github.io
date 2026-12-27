(() => {
 const root = document.querySelector('[data-edition]')
 if (!root) return
 const all = (sel,area=root)=>[...area.querySelectorAll(sel)]
 const get = id => document.getElementById(id)
 const keys = ['cn','hk','us','ifrs']
 const fromURL = () => new URL(location.href)
 const groups = all('.rc-article')
 const q = x => root.querySelector(x)
 const valid = x => keys.includes(x)
 let basis = 'cn',policy='fulfill'
 // Use the same figures in a layout with room for the labels on a phone.
 const chinese=document.documentElement.lang.startsWith('zh')
 const periods=chinese?['收款日','服务满一年','服务满两年']:['Dec 31','After year 1','After year 2']
 const node=(parent,tag,name,text)=>{
   const x=document.createElement(tag)
   x.className=name
   if(text!==undefined)x.textContent=text
   parent.append(x)
   return x
 }
 // Keep the date and the amount with their units where the opening and captions wrap.
 if(chinese)for(const line of all('#intro p, .w-caption')){
   if(line.childElementCount)continue
   const parts=line.textContent.split(/(\d{1,2} 月 \d{1,2} 日|[0-9][0-9,]* 美元)/g)
   if(parts.length===1)continue
   line.replaceChildren(...parts.map((value,i)=>{
     if(i%2===0)return value
     const span=document.createElement('span')
     span.style.whiteSpace='nowrap'
     span.textContent=value
     return span
   }))
 }
 function renderNarrowChart(){
   for(const section of all('#properties>[data-mode]')){
     const art=section.querySelector('.w-art')
     if(!art||art.querySelector('.rc-bars'))continue
     const fig=section.dataset.mode==='fulfill'?800:750
     const chart=node(art,'div','rc-bars')
     chart.setAttribute('aria-hidden','true')
     chart.setAttribute('data-note-skip','')
     const labels=node(chart,'div','rc-legend')
     node(labels,'span','rc-rev',chinese?'累计收入':'Revenue to date')
     node(labels,'span','rc-liab',chinese?'合同负债':'Contract liability')
     node(labels,'small','rc-unit',chinese?'美元':'USD')
     for(const [i,x] of [fig,900,1000].entries()){
       const row=node(chart,'div','rc-row')
       node(row,'span','rc-period',periods[i])
       node(row,'b','rc-rev',x===1000?'1,000':String(x))
       node(row,'b','rc-liab',String(1000-x))
       const track=node(chart,'div','rc-track')
       node(track,'span','rc-filled').style.width=(x/10)+'%'
     }
   }
 }
 renderNarrowChart()
 function languages(){
  const u=fromURL()
  for(const a of document.querySelectorAll('.masthead-language,[data-translate]')){
    const t=new URL(a.href)
    t.searchParams.set('basis',basis)
    if(basis==='us') t.searchParams.set('shipping',policy)
    else t.searchParams.delete('shipping')
    t.hash=u.hash.startsWith('#note-')?'':u.hash
    a.href=t.href
  }
 }
 function update(hash){
   const u=fromURL()
   u.searchParams.set('basis',basis)
   if(basis==='us')u.searchParams.set('shipping',policy)
   else u.searchParams.delete('shipping')
   if(hash!==undefined) u.hash=hash
   history.replaceState(history.state,'',u)
   languages()
 }
 function pressed(){
   for(const item of all('[data-ask]')) item.setAttribute('aria-expanded',String(get(item.getAttribute('aria-controls')).open))
 }
 function render(){
   const chosen=get('rc-version')
   chosen.value=basis
   const option=chosen.selectedOptions[0]
   document.querySelector('.rc-current').textContent=option.textContent
   document.querySelector('.rc-mini').textContent=option.dataset.short
   for(const input of all('input[name=shipping]'))input.checked=input.value===policy
   for(const el of all('[data-standard]'))el.hidden=el.dataset.standard!==basis
   for(const el of all('[data-hk]'))el.hidden=basis!=='hk'
   for(const el of all('[data-us]'))el.hidden=basis!=='us'
   if(basis!=='hk' && get('more-3').open)get('more-3').open=false
   const elected=basis==='us'&&policy==='fulfill'
   const mode=elected?'fulfill':'separate'
   for(const el of all('[data-mode]'))el.hidden=el.dataset.mode!==mode
   root.dataset.basis=basis
   root.dataset.treatment=mode
   q('[data-dec]').textContent=elected?'800':'750'
   q('[data-owed]').textContent=elected?'200':'250'
   const params=new URLSearchParams({basis})
   if (basis==='us') params.set('shipping',policy)
   root.dataset.edition=params.toString()
   root.dataset.amounts=all(".rc-amounts>div").map(group=>{
     const amount=group.querySelector("strong").textContent
     const items=group.querySelector("em:not([hidden])").textContent
     const statement=group.querySelector("span").textContent
     return statement+(chinese?' '+amount+' 美元（'+items+'）':' USD '+amount+' ('+items+')')
   }).join('\n\n')
   root.dataset.version=option.textContent+(basis==='us'?' · '+q('.rc-switch input:checked + span').textContent:'')
   pressed()
 }
 function show(n,open=true,scroll=true){
   let el=get(n===10?'on-arrival':'more-'+n)
   if(!el || !el.matches('details'))return
   if(n===3&&open&&basis!=='hk'){basis='hk';render()}
   const others=el.classList.contains('rc-local')?'.rc-local':'.rc-more'
   for(const x of all(others)) if(x!==el)x.open=false
   el.open=open
   pressed()
   if(scroll && open)requestAnimationFrame(()=>{
     const r=el.getBoundingClientRect()
     if(r.top<110 ||r.top>Math.max(210,innerHeight*.56)) el.scrollIntoView({block:'start',behavior:'instant'})
   })
 }
 function readUrl(){
   const u=fromURL()
   basis=valid(u.searchParams.get('basis'))?u.searchParams.get('basis'):'cn'
   policy=u.searchParams.get('shipping')==='separate'?'separate':'fulfill'
   const m=u.hash.match(/^#more-(\d+)$/)
   let n=m?+m[1]:0
   if(u.hash==='#on-arrival')n=10
   if(u.hash==='#more-10'){
     n=0;u.hash='';history.replaceState(history.state,'',u)
     requestAnimationFrame(()=>scrollTo({top:0,behavior:'instant'}))
   }
   if(n>=11&&n<=14) basis=keys[n-11]
   if(n===15){basis='us';policy='fulfill'}
   if(n===3)basis='hk'
   render()
   if(n>0&&n<=10)show(n,true,true)
   if(n>10&&n<=15)requestAnimationFrame(()=>get(n===15?'properties':'definition').scrollIntoView({block:'start',behavior:'instant'}))
   languages()
 }
 // A discussion locator can arrive without a query string. Reveal the
 // edition that contains the passage before the reader tries to scroll.
 root.addEventListener('wiki-note-reveal',event=>{
   const target=event.target
   if(!target.closest('[hidden]'))return
   const standard=target.closest('[data-standard]')?.dataset.standard
   const mode=target.closest('[data-mode]')?.dataset.mode
   if(valid(standard))basis=standard
   if(target.closest('[data-hk]'))basis='hk'
   if(mode==='fulfill')basis='us'
   if(basis==='us'&&mode)policy=mode
   render()
   update()
 })
 get('rc-version').addEventListener('change',e=>{
   if(!valid(e.target.value))return
   basis=e.target.value
   render()
   const hash=location.hash
   update(hash==='#more-3'&&basis!=='hk'||/^#more-1[1-5]$/.test(hash)?'':hash)
 })
 root.addEventListener('change',e=>{
   if(e.target.matches('[name=shipping]')){
     policy=e.target.value
     render()
     update(/^#more-1[1-5]$/.test(location.hash)?'':location.hash)
   }
 })
 for(const b of all('[data-ask]')) b.addEventListener('click',()=>{
   const n=Number(b.dataset.ask),el=get(n===10?'on-arrival':'more-'+n)
   show(n,!el.open,true)
   const active=el.open?el:groups.find(x=>x.open)
   update(active?'#'+active.id:'')
 })
 for(const part of groups) part.addEventListener('toggle',()=>{
   pressed()
   if(!part.open && location.hash==='#'+part.id){
     const remaining=groups.find(el=>el.open)
     update(remaining?'#'+remaining.id:'')
   }
 })
 // Include collapsed explanations for the selected edition when printing.
 let folded=[]
 addEventListener('beforeprint',()=>{
   folded=groups.filter(part=>!part.hidden&&!part.open)
   for(const part of folded)part.open=true
 })
 addEventListener('afterprint',()=>{
   for(const part of folded)part.open=false
   folded=[]
 })
 addEventListener('hashchange',readUrl)
 addEventListener('popstate',readUrl)
 addEventListener('pageshow',readUrl)

 readUrl()
})()
