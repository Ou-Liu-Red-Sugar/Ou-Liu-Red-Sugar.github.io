// Run on the compiled books, Tags and dictionary. The clipboard is mocked.
const assert=require("node:assert/strict");
const {open,origin,chrome}=require("./test_reader.cjs");
const {chromium,webkit}=require("playwright-core");
const wk=process.argv.includes("--webkit"),errors=[];
const base=origin+"/zh/notes/anima-of-geometry/";
const widths=[320,375,390,695,1280,390];

async function settle(page){
  await page.evaluate(async()=>{
    await document.fonts.ready;
    for(let i=0;i<4;i++)await new Promise(done=>requestAnimationFrame(done));
  });
}
async function visit(page,path){
  await page.goto(new URL(path,base).href);
  await settle(page);
}
async function checkGlyph(page,selector,tex){
  const mark=page.locator(selector).first();
  await mark.scrollIntoViewIfNeeded();
  await settle(page);
  // Hugo minifies the Wiki stylesheet and can lowercase family names.
  const result=await mark.evaluate(el=>({
    content:el.closest("math").querySelector("annotation").textContent,
    face:getComputedStyle(el).fontFamily,
    loaded:[...document.fonts].some(f=>/anima blackboard/i.test(f.family)&&f.status==="loaded"),
    width:el.getBoundingClientRect().width
  }));
  assert(result.loaded&&/anima blackboard/i.test(result.face)&&result.width>3&&result.content.includes(tex),
    JSON.stringify(result));
}
async function copyText(page){
  await page.locator("[data-agent]").click();
  const dialog=page.locator(".b-agent");
  const text=await dialog.locator("textarea").inputValue();
  await dialog.locator("[data-write]").click();
  await page.waitForFunction(value=>window.packet===value,text);
  await dialog.evaluate(n=>n.close());
  return text;
}
async function glyphs(page){
  for(const id of [7,8,9]){
    await visit(page,"ii/a/gnqa/#p-"+id);
    const packet=await copyText(page);
    if(id===9)assert(packet.includes("\\mathbb{\\Delta}^{\\mathrm{op}}")&&!packet.includes("\\operatorname{colim}"));
    else assert(packet.includes("\\Delta")&&packet.includes("\\operatorname{colim}"));
  }
  await checkGlyph(page,"#p-9 mi.a-blackboard","\\mathbb{\\Delta}");
  assert.equal(await page.locator("#p-7 mi.a-blackboard").count(),0);
  assert.equal(await page.locator("#p-7 mi:not(.a-blackboard)").filter({hasText:"Δ"}).count(),1);
  await visit(page,"tag/GUPG/");
  await checkGlyph(page,"article mn.a-blackboard","\\mathbb{1}");
  assert((await copyText(page)).includes("\\mathbb{1}_Y"));
  for(const lang of ["zh","en"]){
    await visit(page,"/"+lang+"/wiki/sifted-category/");
    await checkGlyph(page,".m-library mi.a-blackboard","\\mathbb{\\Delta}");
    await visit(page,"/"+lang+"/wiki/dualizable-object/");
    await checkGlyph(page,".m-library mn.a-blackboard","\\mathbb{1}");
  }
}
async function comparison(page){
  await visit(page,"i/a/gvus/#GNS6");
  const formula=page.locator("#p-4 + .formula");
  const tex=await formula.locator("annotation").textContent();
  assert(tex.includes("\\qquad\\text{与}\\qquad")&&tex.includes(":="));
  assert(!(await page.locator("#p-5").innerText()).includes("左边"));
  for(const width of [1280,390,320,695,1920]){
    await page.setViewportSize({width,height:844});
    await settle(page);
    const r=await formula.evaluate(n=>{
      const table=n.querySelector("mtable"),mark=n.querySelector("mo");
      const sign=[...n.querySelectorAll("mo")].find(m=>m.textContent==="≔");
      const row=n.querySelector("semantics>mrow");
      return {lines:table?.children.length||1,
        fit:n.scrollWidth<=n.clientWidth+1,defines:!!sign&&mark!==sign,
        scale:n.style.getPropertyValue("--fit"),gaps:row?[...row.querySelectorAll("mspace")].map(t=>t.getAttribute("width")):[]};
    });
    const msg=width+"px "+JSON.stringify(r);
    assert(r.defines&&r.fit,msg);
    if(width>=695)assert(r.lines===1&&!r.scale&&r.gaps.length===2,msg);
    if(width===390)assert.equal(r.lines,2,msg);
    assert.equal(await formula.locator("annotation").textContent(),tex);
  }
}
async function aligned(page){
  await visit(page,"i/a/g6un/#G8JX");
  const box=page.locator("#G8JX .formula").first();
  const tex=await box.locator("annotation").textContent();
  assert(tex.includes("\\check C^p")&&tex.includes("\\widehat{i_j}")&&tex.includes("&="));
  for(const width of widths){
    await page.setViewportSize({width,height:844});
    await settle(page);
    const result=await box.evaluate(n=>{
      const rect=e=>e.getBoundingClientRect();
      const table=n.querySelector("mtable");
      // Count the two outer equalities, never the j=0 under the sum.
      const signs=[...table.querySelectorAll("mo")].filter(e=>e.textContent==="="&&!e.closest("munder,munderover"));
      const end=[...table.querySelectorAll(":scope>mtr>mtd:first-child")].filter(t=>t.nextElementSibling)
        .map(t=>Math.abs(rect(t).right-rect(t.firstElementChild).right));
      const accent=table.querySelector("mover>.a-accent>mo");
      const base=accent.closest("mover").firstElementChild;
      const hat=table.querySelector("mover>.a-hat-base+mo");
      return {
        end,positions:signs.map(e=>rect(e).x+rect(e).width/2),
        caron:accent.textContent==="ˇ"&&accent.getAttribute("stretchy")==="false"&&
          rect(accent).width<rect(base).width*.8&&rect(accent).width>0,
        hat:hat?.getAttribute("stretchy")==="true",
        fits:n.scrollWidth<=n.clientWidth+2&&rect(table).width<=n.clientWidth+3,
        annotations:n.querySelectorAll("annotation").length
      };
    });
    const msg=width+"px "+JSON.stringify(result);
    assert(result.caron&&result.hat&&result.fits&&result.annotations===1,msg);
    assert(result.end.every(d=>d<1.6),msg);
    assert(result.positions.length===2&&Math.abs(result.positions[0]-result.positions[1])<1.25,msg);
    assert.equal(await box.locator("annotation").textContent(),tex);
  }
  await visit(page,"i/2/gg4j/");
  // A line of independent equations and a two-pair aligned environment.
  const auto=page.locator("article .formula").filter({hasText:/\\Sigma_1=\(x\^2\+1\)/}).first();
  const pairs=page.locator("article .formula").filter({hasText:/\\begin\{aligned\}.*\\operatorname\{Sol\}/}).first();
  const positions=expr=>expr.evaluate(n=>[...n.querySelectorAll("mo")].filter(m=>m.textContent==="=")
    .map(e=>e.getBoundingClientRect().x));
  for(const width of [320,695,320]){
    await page.setViewportSize({width,height:844});
    await settle(page);
    const a=await positions(auto),b=await positions(pairs);
    assert.equal(a.length,4);
    if(width===320)assert(Math.max(...a)-Math.min(...a)<1.25,JSON.stringify(a));
    else{
      const ys=await auto.evaluate(n=>[...n.querySelectorAll("mo")].filter(m=>m.textContent==="=").map(e=>e.getBoundingClientRect().y));
      assert(Math.max(...ys)-Math.min(...ys)<1.25,JSON.stringify(ys));
    }
    assert(b.length===4&&Math.abs(b[0]-b[2])<1.25&&Math.abs(b[1]-b[3])<1.25,JSON.stringify(b));
    // Four aligned rows on a small phone, the original two pairs on a wide page.
    assert(width===320?Math.abs(b[0]-b[1])<1.25:b[1]>b[0]+40,JSON.stringify(b));
  }
}
(async()=>{
  const b=wk?await webkit.launch():await chromium.launch({executablePath:chrome});
  try{
    const p=await open(b,390,errors);
    p.setDefaultTimeout(14000);
    await glyphs(p);
    await aligned(p);
    await comparison(p);
    assert.deepEqual(errors,[]);
    console.log(wk?"WebKit":"Chromium","blackboard, nearby plain symbols, paragraph copy, accents and TeX alignment",widths);
  }finally{await b.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
