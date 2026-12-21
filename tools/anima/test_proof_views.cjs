/* Check all authored readings in the compiled chapter files. Run on the tag
   routes as well with --tags. Clipboard writes are intercepted by open(). */
const fs = require("node:fs");
const path = require("node:path");
const assert = require("node:assert/strict");
const {open, origin, chrome, folder}=require("./test_reader.cjs");
const {chromium, webkit}=require("playwright-core");
const book=require("../../data/anima/books.json");
const wk=process.argv.includes("--webkit");
const tags=process.argv.includes("--tags");
const widths=(process.env.WIDTHS||"375,695").split(",").map(Number);
const filters=(process.env.BOOK_KEYS||"").split(",").filter(Boolean);
const routes=[];
for(const [file,meta] of Object.entries(book.pages)){
  if(filters.length&&!filters.some(k=>file===k||file.startsWith(k+"-")))continue;
  const raw=fs.readFileSync(path.join(folder,meta.url,"index.html"),"utf8");
  const entries=[...raw.matchAll(/\bdata-variants=["']?(G[A-Z0-9]{3}(?:-\d+)?)/g)].map(m=>m[1]);
  assert.equal(entries.length,[...raw.matchAll(/<details\b[^>]*\bdata-owner=/g)].length,file+" missing proof views");
  if(!entries.length)continue;
  if(tags){
    for(const tag of new Set(entries.map(e=>e.split("-")[0]))){
      routes.push({url:book.tags[tag].url,ids:entries.filter(k=>k.startsWith(tag))});
    }
  }else routes.push({url:meta.url,ids:entries});
}

async function inspect(p,width,ids){
  await p.setViewportSize({width,height:844});
  return p.evaluate(async({width,ids,tags})=>{
    await document.fonts.ready;
    const ready=()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));
    await ready();
    const rows=[];
    const find=(n,sel)=>n.querySelector(sel),all=(n,sel)=>[...n.querySelectorAll(sel)];
    const length=n=>{
      const copy=n.cloneNode(true);
      for(const e of all(copy,'annotation,template,.a-proof,.a-switch,.b-loc,button,figure,.b-companion,details'))e.remove();
      return copy.textContent.replace(/\s/g,'').length;
    };
    const height=n=>Math.round(n.getBoundingClientRect().height);
    const check=(value,info)=>{if(!value)throw Error(keys+" "+info)};
    let keys;
    for(const id of ids){
      keys=width+" "+id;
      const panel=document.querySelector('[data-variants="'+id+'"]');
      const host=panel.parentElement;
      const original=find(host,":scope>.b-argument"),nav=find(host,":scope>.a-switch");
      const btn=m=>find(nav,"[data-mode="+m+"]");
      check(host.classList.contains("b-interactive")&&host.open&&height(original)>0,"missing original");
      const demo=find(host,":scope>.b-illustration");
      if(["G7TH","G7QF"].includes(id)){
        check(demo&&height(demo)>0&&find(demo,"figure[data-geometry]"),"missing demonstration");
        check(!find(original,".b-illustration")&&demo.previousElementSibling===original,"demonstration in manuscript");
      }
      const brief=!!btn("brief"), body=find(panel,".a-reading"), map=find(panel,"[data-graph]");
      const warnings=[];
      const row={id,width,brief,warnings,full:length(original),sourceHeight:height(original)};
      const overlaps=()=>{
        const l=find(host,":scope>summary").getBoundingClientRect();
        const r=find(nav,".a-options").getBoundingClientRect();
        return r.left<l.right-1&&l.top<r.bottom-1&&r.top<l.bottom-1;
      };
      if(overlaps())warnings.push("controls");
      check(height(map)===0&&height(body)===0,"not originally hidden");
      check(nav.scrollWidth<=nav.clientWidth+1,"controls scroll");
      if(brief){
        btn('brief').click();await ready();
        check(height(original)===0&&height(body)>0&&height(map)===0,"brief");
        if(demo)check(!height(demo),"demonstration in brief");
        row.short=length(body);row.shortHeight=height(body);
        if(row.short>=row.full||!row.short)warnings.push("length");
        if(row.shortHeight>=row.sourceHeight)warnings.push("height");
        if(document.documentElement.scrollWidth>width+1)warnings.push("page-wide");
      }
      btn('graph').click();await ready();
      check(height(original)===0&&height(map)>0,"graph");
      if(demo)check(!height(demo),"demonstration in graph");
      row.graphHeight=height(map);
      if(height(map)>innerHeight-height(nav)-100)warnings.push("tall");
      if(document.documentElement.scrollWidth>width+1)warnings.push("page-wide");
      const nodes=all(map,'[data-node]'),sections=all(body,"[data-step]");
      check(nodes.length>0&&sections.length>0,"no explanation");
      row.nodes=nodes.length;
      const seen=new Set();
      for(const node of nodes){
        const box=node.getBoundingClientRect();
        if(box.height<36||box.right>width+1||box.left<0)warnings.push("target");
        for(const math of all(node,"math")){
          const bounds=math.getBoundingClientRect(),wrap=math.closest(".b-rules button>span")||node;
          const allocated=wrap.getBoundingClientRect();
          if(bounds.left<allocated.left-2||bounds.right>allocated.right+2)
            warnings.push("label "+node.dataset.node+" "+math.querySelector("annotation")?.textContent.slice(0,60));
        }
        node.click();
        const j=node.dataset.node;
        check(node.ariaPressed==="true"&&sections[j]?.getBoundingClientRect().height>0&&
          sections.every((s,i)=>i===+j||s.hidden),"select "+j);
        check(sections[j].textContent.trim()||find(sections[j],"img"),"empty "+j);
        for(const math of all(sections[j],"math")){
          if(math.getBoundingClientRect().width>body.clientWidth+2){
            const note="wide formula "+j+" "+math.querySelector("annotation")?.textContent.slice(0,85);
            if(!warnings.includes(note))warnings.push(note);
          }
        }
        seen.add(+j);
      }
      check(seen.size===sections.length,"inaccessible step");
      if(tags){
        nodes.at(-1).scrollIntoView({block:"center",behavior:"instant"});
        find(document,"[data-agent]").click();
        const dialog=find(document,".b-agent");
        const scope=which=>all(dialog,"[data-scopes] button").find(b=>b.textContent===which);
        const packet=()=>find(dialog,"textarea").value;
        check(scope("当前节点"),"missing node copy");
        for(const label of ["陈述与证明","当前节点"]){
          scope(label).click();
          const content=packet();
          check(content.includes("Tag "+id.split("-")[0]+"  "),"incorrect owner");
          check(content.includes("〔当前节点〕"),"missing selection");
          const link=new URL(content.match(/原文\s+(\S+)/)[1]);
          check(link.searchParams.get("proof")===id&&link.searchParams.get("view")==="graph"&&
            +link.searchParams.get("node")===nodes.length,"wrong node URL");
        }
        scope("原书证明").click();
        check(!packet().includes("view=graph")&&!packet().includes("〔当前节点〕"),"retained graph");
        if(demo)check(!packet().includes("交互演示"),"demonstration copied as source");
        dialog.close();
      }
      find(panel,"[data-collapse-step]").click();
      check(sections.every(s=>s.hidden),"collapse");
      btn("original").click();
      check(height(original)>0&&height(map)===0&&length(original)===row.full,"source changed");
      if(demo)check(height(demo)>0,"demonstration not restored");
      rows.push(row);
    }
    return rows;
  },{width,ids,tags});
}

async function main(){
  const b=wk?await webkit.launch():await chromium.launch({executablePath:chrome});
  const rows=[],errors=[],queue=routes.slice();
  try{
    await Promise.all(Array.from({length:wk?2:3},async()=>{
      const p=await open(b,widths[0],errors);
      while(queue.length){
        const {url,ids}=queue.shift();
        try{
          await p.goto(origin+url);
          for(const width of widths)rows.push(...await inspect(p,width,ids));
        }catch(e){errors.push([url,e.message.slice(0,300)]);}
      }
      await p.context().close();
    }));
    if(process.env.PROOF_LOG)fs.writeFileSync(process.env.PROOF_LOG,JSON.stringify({rows,errors}));
    for(const width of widths){
      const entries=rows.filter(r=>r.width===width);
      const bad=entries.filter(r=>r.warnings.length);
      console.log(wk?"WebKit":"Chromium",width,entries.length,"proofs,",entries.filter(r=>r.brief).length,"brief,",
        entries.reduce((n,r)=>n+r.nodes,0),"nodes,",bad.length,"warnings",bad.slice(0,4).map(r=>[r.id,r.warnings]));
      assert.equal(entries.length,routes.reduce((n,r)=>n+r.ids.length,0),JSON.stringify(errors.slice(0,5)));
    }
    console.log("errors",errors.length,errors.slice(0,5));
    assert.equal(errors.length,0);
    assert.equal(rows.filter(r=>r.warnings.length).length,0);
  }finally{await b.close()}
}
main().catch(e=>{console.error(e.message);process.exitCode=1});
