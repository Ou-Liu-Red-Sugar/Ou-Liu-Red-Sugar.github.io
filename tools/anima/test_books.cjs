/* Regression tests against the compiled site. No network or clipboard access. */
const assert=require("node:assert/strict");
const {open,origin,chrome}=require("./test_reader.cjs");
const {chromium,webkit}=require("playwright-core");
const book=require("../../data/anima/books.json");
const root="/zh/notes/anima-of-geometry/";
const wk=process.argv.includes("--webkit");

async function ready(p){
  await p.evaluate(()=>document.fonts.ready.then(()=>new Promise(resolve=>
    requestAnimationFrame(()=>requestAnimationFrame(resolve)))));
}
async function visit(p,tail){
  await p.goto(origin+(tail.startsWith("/")?tail:root+tail));
  await ready(p);
}
async function fit(p){
  const overflow=await p.evaluate(()=>document.documentElement.scrollWidth-document.documentElement.clientWidth);
  assert(overflow<=1,p.url()+" page overflow "+overflow);
}
async function bookmarks(p){
  const parts=[
    ["part-1","概形论基础","1","8","范畴论基础"],
    ["part-2","概形的几何","242","249","概形的性质"],
    ["appendices","附录","366","373","附录 A"]
  ];
  for(const width of [320,390,1280]){
    await p.setViewportSize({width,height:width===320?568:812});
    for(const [fragment,label,folio,page,chapter] of parts){
      await visit(p,"");
      const item=p.locator('.series-bookmarks a[href$="#'+fragment+'"]');
      assert.equal((await item.textContent()).trim(),label+" "+folio);
      await item.click();
      await p.waitForURL(origin+root+"i/#"+fragment);
      await ready(p);
      const heading=p.locator("#"+fragment);
      assert((await heading.innerText()).includes(label));
      assert.equal(await heading.locator("a").getAttribute("href"),book.volumes[0].pdf+"#page="+page);
      const result=await heading.evaluate(h=>({
        top:h.getBoundingClientRect().top,end:h.nextElementSibling.getBoundingClientRect().bottom,
        next:h.nextElementSibling.innerText,height:innerHeight
      }));
      assert(result.top>=0&&result.end<=result.height&&result.next.includes(chapter),JSON.stringify(result));
      await fit(p);
    }
  }
  await visit(p,"/en/notes/anima-of-geometry/");
  const pages=await p.locator(".series-bookmarks a").evaluateAll(links=>links.map(a=>a.hash));
  assert.deepEqual(pages,[6,8,249,373,423,429,432,437,4,7,29,60,70,156,162,165].map(n=>"#page="+n));
  console.log("Book parts and first chapters at three widths, plus all PDF targets");
}
async function chapters(p){
  await visit(p,"");
  const front=await p.locator("h2 a,.series-read").evaluateAll(aa=>aa.map(a=>a.getAttribute("href")));
  assert.deepEqual(front,book.volumes.flatMap(v=>[v.url,v.url]));
  assert(!/试读/.test(await p.locator("main").first().innerText()));
  let count=0,links=0,subs=0;
  for(const v of book.volumes){
    await visit(p,v.url);
    const ids=await p.locator(".b-contents-entry>a").evaluateAll(a=>a.map(n=>n.getAttribute("href")));
    for(const ch of v.chapters.filter(c=>c.sections.length)){
      assert(ids.includes(ch.url));
      for(const url of [ch.url,book.tags[ch.id].url]){
        await visit(p,url);
        const k=await p.locator("article .b-outline").evaluate(n=>[
          n.querySelectorAll(".b-entry").length,n.querySelectorAll("details a").length,
          !!n.previousElementSibling,n.nextElementSibling?.tagName]);
        assert.equal(k[0],ch.sections.length);
        assert(k[2],"Introduction missing "+url);
        assert(!k[3],"Chapter runs past the outline "+url);
        assert((await p.locator(".b-top .a-series").getAttribute("href")).startsWith(v.url));
        await fit(p);
        if(url===ch.url){count++;links+=k[0];subs+=k[1];}
      }
    }
  }
  console.log({count,links,subs});
  await p.goto(origin+root+"ii/1/#G47X");
  await p.waitForURL("**/ii/1/g47x/#G47X");
  await ready(p);
  assert((await p.locator(".b-top .a-series").getAttribute("href")).endsWith("/ii/1/#outline-G47X"));
  for(const route of book.routes){
    const stop=new URL(route.steps[0].url,origin);
    stop.searchParams.set("route",route.id);
    stop.searchParams.set("stop","0");
    await visit(p,stop.pathname+stop.search+stop.hash);
    const back=p.locator(".b-top .a-series");
    assert((await back.getAttribute("href")).endsWith("#route-"+route.id));
    const next=p.locator("[data-route] a").filter({hasText:"下一站"});
    assert((await next.getAttribute("href")).includes("stop=1"));
  }
  console.log(book.routes.length,"routes");
}
async function diagram(p){
  await visit(p,"ii/1/#map-unstable");
  const sel="#map-unstable a[data-jump]";
  for(const width of [320,375,540,695,1280]){
    await p.setViewportSize({width,height:755});
    await p.locator("#map-unstable").evaluate(async m=>{
      await Promise.all([...m.querySelectorAll("img")].map(img=>img.decode()));
      m.scrollIntoView({block:"start",behavior:"instant"});
    });
    await ready(p);
    const links=await p.locator(sel).evaluateAll(links=>links.map(a=>{
      const b=a.getBoundingClientRect(),hit=document.elementFromPoint(b.x+b.width/2,b.y+b.height/2);
      return [a.dataset.jump,a.contains(hit),b.width,b.height,a.href];
    }));
    assert.equal(links.length,16);
    for(const [key,hit,w,h,url] of links){
      assert(hit&&w>18&&h>20,JSON.stringify({width,key,hit,w,h}));
      assert(url.endsWith(book.tags[key].link.replace("#","?via=unstable#")));
    }
    await fit(p);
  }
  await p.locator(sel+'[data-jump="G7TH"]').click();
  await p.waitForURL("**/gehk/?via=unstable#G7TH");
  await p.locator(".b-top .a-series").click();
  await p.waitForURL("**/ii/1/#map-unstable");
  console.log("16 destinations in both TeX layouts, return to diagram");
}

async function variants(p){
  const keys=["G7TH","G7QF","G4NW","G2RX","GP5X","GKZY","GMYE","GHSV","GEGL","GD3V"];
  let nodes=0;
  for(const key of keys){
    await visit(p,"tag/"+key+"/");
    const proof=p.locator("#proof-"+key);
    const measure=()=>proof.evaluate(n=>{
      const el=n.querySelector(".b-argument:not([hidden]),.a-reading:not([hidden])"),copy=el.cloneNode(true);
      for(const s of copy.querySelectorAll("annotation,figure,template,details,.b-illustration"))s.remove();
      return copy.textContent.replace(/\s/g,"").length;
    });
    const title=proof.locator(":scope>summary");
    assert(await title.isVisible());
    assert((await title.boundingBox()).height<=51,key+" proof title");
    assert(await proof.locator(".b-argument").isVisible());
    const n=await measure();
    await proof.locator("[data-mode=brief]").click();
    const short=await measure();
    assert(short>0&&short<n,key+" brief "+short+" / "+n);
    await fit(p);
    await proof.locator("[data-mode=graph]").click();
    for(const node of await proof.locator("[data-node]").all()){
      await node.click();
      const index=await node.getAttribute("data-node");
      assert.equal(await proof.locator("[data-step]:visible").count(),1);
      assert(await proof.locator('[data-step="'+index+'"]').isVisible(),key+" step "+index);
      assert.equal(await node.getAttribute("aria-pressed"),"true");
      await fit(p);
      nodes++;
    }
    await proof.locator("[data-collapse-step]").click();
    assert.equal(await proof.locator("[data-step]:visible").count(),0);
    await proof.locator("[data-mode=original]").click();
    assert.equal(await measure(),n);
  }
  console.log(keys.length,"proofs,",nodes,"nodes");
}

async function proofLinks(p){
  const panel=id=>p.locator('[data-variants="'+id+'"]');
  const show=()=>p.locator("[data-agent]").evaluate(e=>e.click());
  const words=()=>p.locator(".b-agent textarea").inputValue();
  const scope=async name=>{
    await p.getByRole("button",{name,exact:true}).click();
    return words();
  };
  const restore=async packet=>{
    const u=new URL(packet.match(/原文\s+(\S+)/)[1]);
    await visit(p,u.pathname+u.search+u.hash);
    await ready(p);
  };
  await visit(p,"tag/GBNE/?view=brief");
  assert.deepEqual(await p.locator(".b-proof [data-mode]").allTextContents(),["原书","有向图"]);
  assert(await p.locator(".b-proof>.b-argument").isVisible());
  await show();
  assert(!(await words()).includes("view="));

  for(const [host,id] of [["GJD4","GJD4-2"],["GJAX","GBK9"],["GL7W","GXPW"],["GXDV","GXDV"],["G79M","G79M"]]){
    const owner=id.split("-")[0];
    await visit(p,"tag/"+host+"/");
    const proof=panel(id).locator("..");
    await proof.locator(":scope>.a-switch [data-mode=graph]").click();
    await panel(id).locator("[data-node]").last().click();
    if(host!==id)assert.equal(await panel(host).getAttribute("data-view"),"original");
    await show();
    const complete=await words();
    assert(complete.includes("Tag "+owner+"  "));
    if(id==="GJD4-2"){
      const current=await scope("当前证明");
      assert(complete.includes("经典范畴中的逐点公式"));
      assert(current.includes("全忠实时为何能取回原值")&&!current.includes("经典范畴中的逐点公式"));
      assert(current.includes("#proof-2"));
    }
    if(id==="GXDV")assert(complete.includes("（由 4、5 得到）"));
    const node=await scope("当前节点");
    assert(node.includes("〔当前节点〕"));
    assert(node.includes("proof="+id+"&view=graph&node="));
    await restore(node);
    const selected=panel(id).locator("[data-node]").last();
    assert.equal(await selected.getAttribute("aria-pressed"),"true");
    const visible=await selected.evaluate(n=>{
      const r=n.getBoundingClientRect();
      return r.bottom<=innerHeight&&n.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2));
    });
    assert(visible,id+" deep link lands on selected node");
    await show();
    const roundTrip=await scope("当前节点");
    assert.equal(roundTrip,node);
    await fit(p);
  }
  for(const [id,expected] of [["G5CV","给两个生象值预层"],["G8ZB","完备 Segal 生象"]]){
    await visit(p,"tag/"+id+"/?view=brief");
    assert.equal(await panel(id).getAttribute("data-view"),"brief");
    await show();
    const short=await words();
    assert(short.includes("view=brief")&&short.includes("简洁版"));
    const statement=await scope("只复制陈述");
    assert(statement.includes(expected)&&!statement.includes("简洁版")&&!statement.includes("view="));
    await restore(short);
    assert.equal(await panel(id).getAttribute("data-view"),"brief");
  }
  console.log("Proof view links, independent and nested proofs, joins, headings and fallback");
}

async function citations(p){
  await visit(p,"tag/G7TH/#cite");
  assert(await p.locator("#cite[open]").count());
  for(const btn of await p.locator("#cite [data-bcopy]").all()){
    const expected=await btn.evaluate(b=>b.previousElementSibling.textContent);
    await btn.click();
    assert.equal(await p.evaluate(()=>window.packet),expected);
  }
  const a=p.locator(".b-argument [data-ref=G2RX]");
  await a.click();
  const line=p.locator(".b-preview-body .b-current-use + p");
  await line.waitFor();
  assert.match(await line.innerText(),/1\.4\.9[\s\S]*交叠/);
  assert((await p.locator(".b-preview [data-original]").getAttribute("href")).endsWith("#G2RX"));
  await p.locator(".b-preview [data-close]").click();
  await visit(p,"tag/G6YX/");
  const labels=await p.locator("a[data-use]").allTextContents();
  assert.equal(labels.length,new Set(labels).size);
  console.log("citations and contextual lemma preview");
}
async function agent(p){
  const show=()=>p.locator("[data-agent]").evaluate(e=>e.click());
  const words=()=>p.locator(".b-agent textarea").inputValue();
  const scope=async name=>{
    await p.getByRole("button",{name,exact:true}).click();
    return words();
  };
  await visit(p,"tag/G7TH/");
  await p.locator("[data-mode=graph]").click();
  await p.locator('[data-node="2"]').first().click();
  await show();
  const graph=await words();
  assert.match(graph,/Tag G7TH.*\/tag\/G7TH\//);
  assert.match(graph,/有向图[\s\S]*当前节点/);
  assert.match(graph,/view=graph&node=\d+/);
  const statement=await scope("只复制陈述");
  assert(!statement.includes("当前节点")&&!statement.includes("Zariski"));
  const original=await scope("原书证明");
  assert(original.includes("Zariski")&&original.includes("G2RX")&&!original.includes("当前节点"));
  assert(!original.includes("view=graph")&&!statement.includes("view=graph"));
  const node=await scope("当前节点");
  assert.match(node,/当前节点[\s\S]*径向投影/);
  assert(!node.includes("Zariski"));
  await p.locator("[data-write]").click();
  assert.equal(await p.evaluate(()=>window.packet),node);
  await p.evaluate(()=>window.refuse=true);
  await p.locator("[data-write]").click();
  await p.locator(".b-agent [role=status]").filter({hasText:"已选中"}).waitFor();
  assert(await p.locator(".b-agent textarea").evaluate(x=>x.selectionEnd-x.selectionStart===x.value.length));
  await p.evaluate(()=>window.refuse=false);
  await visit(p,"tag/G7QF/#experiment");
  await p.locator('#experiment [data-case="cover"]').click();
  await p.locator("#experiment [data-copy]").click();
  const example=await words();
  assert(example.includes("G7QF")&&example.includes("test=cover#experiment")&&example.includes("\\infty"));
  const link=new URL(example.match(/原文\s+(\S+)/)[1]);
  await visit(p,link.pathname+link.search+link.hash);
  assert(await p.locator('#experiment[open] [data-scene=cover]').isVisible());
  assert(!await p.locator('#experiment [data-scene=point]').isVisible());
  await visit(p,"tag/G5CZ/?theta=33&lat=-6");
  await show();
  const disk=await words();
  assert.match(disk,/交互图[\s\S]*33/);
  assert.match(await scope("原书插图"),/figures\/.*\.svg/);
  console.log("Copy for Agent, clipboard denial and coordinate state");
}
async function maths(p){
  await visit(p,"i/4/gggn/#GQHM");
  for(const width of [320,375,393,695,1280]){
    await p.setViewportSize({width,height:820});await ready(p);await ready(p);
    const result=await p.locator("#GQHM>.formula").evaluate(n=>({
      width:n.clientWidth,height:n.clientHeight,over:n.scrollWidth-n.clientWidth,
      visible:[...n.querySelectorAll("math")].filter(m=>m.getBoundingClientRect().width>10).length
    }));
    assert(result.width>200&&result.height>14&&result.visible>0&&result.over<=2,JSON.stringify({width,result}));
  }
  await visit(p,"i/4/gbaz/#GMYE");
  const scripts=await p.locator("#GMYE msubsup").first().evaluate(m=>[m.childElementCount,
    m.children[1].getBoundingClientRect().top-m.children[2].getBoundingClientRect().top]);
  assert(scripts[0]===3&&scripts[1]>3,JSON.stringify(scripts));
  console.log("multiline descent formula and paired scripts");
}
(async()=>{
  const browser=wk?await webkit.launch():await chromium.launch({executablePath:chrome});
  const errors=[];
  try{
    const p=await open(browser,695,errors);
    for(const test of [bookmarks,chapters,diagram,citations,agent,maths,variants,proofLinks]){
      if(process.env.ONLY&&!process.env.ONLY.split(",").includes(test.name))continue;
      await p.setViewportSize({width:wk?375:695,height:812});
      try{await test(p)}catch(e){console.error(test.name,p.url(),e);process.exitCode=1}
    }
    assert.deepEqual(errors,[]);
  }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
