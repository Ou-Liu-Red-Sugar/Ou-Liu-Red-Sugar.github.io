// Browser checks starting at a Wiki article, the reader's search dialog and the endpapers.
const assert = require("node:assert/strict");
const {chromium} = require("playwright-core");
const terms = require("../../data/anima/terms.json");
const {open, origin, chrome} = require("./test_reader.cjs");

async function visitUses(page,lang) {
  const site=origin+"/"+lang+"/";
  let n=0;
  for(const [slug,entry] of Object.entries(terms)) {
    for(const use of entry.uses) {
      if(!use.step)continue;
      await page.goto(site+"wiki/"+slug+"/");
      const href=site+"notes/anima-of-geometry/read/?step="+use.step+"#"+use.tag;
      const a=page.locator('.m-uses a[href$="#'+use.tag+'"]');
      assert.equal(await a.evaluate(a=>a.href),href,slug);
      await a.click();
      await page.waitForURL(href);
      await page.locator(".anima[data-ready]").waitFor();
      await page.evaluate(async()=>{await document.fonts.ready;await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));});
      const active=page.locator('#'+use.tag+' [data-step].a-active');
      assert.equal(await active.getAttribute("data-step"),String(use.step-1),href);
      const visible=await active.evaluate(el=>{
        const r=el.getBoundingClientRect();
        return r.top<innerHeight-45&&r.bottom>document.querySelector(".a-top").getBoundingClientRect().bottom+20;
      });
      assert.ok(visible,href+" step out of view");
      assert.equal(page.url(),href);
      n++;
    }
  }
  return n;
}
async function search(page,lang) {
  const path="/"+lang+"/notes/anima-of-geometry/read/";
  await page.goto(origin+path+"#G7QF");
  await page.waitForSelector(".anima[data-ready]");
  await page.keyboard.press("Control+k");
  const input=page.locator("#search-query");
  const hit=page.locator("#search-dialog .search-result");
  const tests=[
    [terms["nisnevich-cover"] && terms["distinguished-square"] ? "Nisnevich" : "ROIC", "/"+lang+"/wiki/"],
    ["G7QF",path+"#G7QF"],
    ["Brown–Gersten",path+"#GB2H"],
    ["1.4.6",path+"#G7QF"],
    ["Brown-Gersten",path+"#GB2H"],
    ["1.4.8",path+"#G4NW"],
    ["Brown—Gersten",path+"#GB2H"]
  ];
  for(const [query,expect] of tests){
    await input.fill(query);
    await page.waitForFunction(target=>{
      const row=document.querySelector("#search-dialog .search-result");
      return row && (row.pathname+row.hash).startsWith(target);
    },expect);
  }
  await input.fill(lang==="zh"?"挖点仿射空间":"Punctured affine spaces");
  await page.locator('#search-dialog .search-result[href*="/read/#G4NW"]').first().waitFor();
  await input.fill("xyzxyzxyzxyz");
  await page.locator("#search-dialog .search-empty").waitFor();
  assert.match(await page.locator("#search-dialog .search-empty").innerText(),/G7QF/);
  await input.fill("G2RX");
  await hit.first().waitFor();
  await page.keyboard.press("Enter");
  await page.waitForURL(origin+path+"#G2RX");
  assert.ok(await page.locator("#G2RX").isVisible());
}
async function scrollNotes(page,lang) {
  const base=origin+"/"+lang+"/notes/anima-of-geometry/read/";
  const moved=(hash)=>page.waitForFunction(id=>location.hash==="#"+id,hash,{timeout:4000});
  for(const [proof,note] of [["G7TH","G9RK"],["G7QF","G2BE"]]){
    await page.goto(base+"#"+proof);
    await page.locator(".anima[data-ready]").waitFor();
    await page.evaluate(()=>document.fonts.ready);
    // Start above the desktop index. The actual scroll can reach the main column.
    await page.mouse.move(60,155);
    await page.mouse.wheel(0,6500);
    await moved(note);
    // Playwright's locator.click may scroll a sticky element to the
    // viewport center, changing the passage before the pointer arrives.
    const [x,y]=await page.locator(".a-copy").evaluate(btn=>{
      const r=btn.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2;
      if(!btn.contains(document.elementFromPoint(x,y)))throw Error("Copy control obscured");
      return [x,y];
    });
    if(page.viewportSize().width<700)await page.touchscreen.tap(x,y);
    else await page.mouse.click(x,y);
    const copy=await page.locator(".a-agent textarea").inputValue();
    assert.ok(copy.includes("Tag "+note+" "),copy.slice(0,160));
    await page.keyboard.press("Escape");
    await page.mouse.move(60,155);
    await page.mouse.wheel(0,-6500);
    await moved(proof);
  }
}
async function album(page,lang) {
  const base=origin+"/"+lang+"/notes/anima-of-geometry/read/";
  async function go(hash) {
    await page.goto(base+"#"+hash);
    await page.locator(".anima[data-ready]").waitFor();
  }
  const q=s=>page.locator(s);
  const click=s=>q(s).click();
  const src=async selector=>q(selector).evaluate(async img=>{await img.decode();return img.getAttribute("src");});
  await go("album");
  assert.ok(!await q(".a-copy").isVisible());
  const seats=[[9,282,193,38,6],[20,39,77,23,66]];
  const scenes=[[7,61,105,145,168,191,221,244,279,314,347,368,393,418],[6,28,59,69,149]];
  const pictures=new Set();
  for(const [v,pages] of scenes.entries()){
    await click('[data-album="'+v+'"]');
    const pdf="/papers/notes/"+["AG-zh","Motivic-zh"][v]+".pdf#page=";
    assert.ok((await src("#photo-img")).endsWith(v?"two.png":"one.png"));
    const cells=q("#seats a");
    assert.equal(await cells.count(),5);
    for(const [i,number] of seats[v].entries()){
      const cell=cells.nth(i);
      assert.equal(await cell.getAttribute("href"),pdf+number);
      assert.ok(await cell.getAttribute("aria-label"));
      await cell.click({trial:true});
    }
    for(const [i,num] of pages.entries()){
      const current=await src("#album .a-frame img");
      assert.ok(!pictures.has(current),current);
      pictures.add(current);
      assert.equal(await q("#album [data-original]").getAttribute("href"),pdf+num);
      assert.equal(await q("#album [data-count]").textContent(),(i+1)+" / "+pages.length);
      const url=new URL(page.url());
      assert.equal(Number(url.searchParams.get("scene")),i);
      assert.equal(Number(url.searchParams.get("album")),v);
      if(i===1)await page.reload();
      await click("#album .a-frame");
    }
    assert.equal(await q("#album [data-original]").getAttribute("href"),pdf+pages[0]);
    await q("#album .a-frame").press("ArrowLeft");
    assert.equal(await q("#album [data-original]").getAttribute("href"),pdf+pages.at(-1));
    await click("#credit");
    assert.ok(await q("#seats a:last-child.a-found").isVisible());
  }
  await go("G4NW");
  await click('[data-friend="xi"]');
  assert.ok((await src("#swap img")).endsWith("xi.png"));
  await click("#swap");
  assert.ok((await src("#swap img")).endsWith("nian.png"));
  assert.ok(page.url().endsWith("egg=nian#G4NW"));
  assert.match(await q("[data-source-page]").getAttribute("href"),/#page=77$/);
  await page.reload();
  await q("#flip-folio").press("Enter");
  assert.match(await q("[data-source-page]").getAttribute("href"),/#page=23$/);
  await click("#mirror [data-open-album]");
  assert.ok(await q("#album").isVisible());
  assert.equal(await q('[data-album="1"]').getAttribute("aria-pressed"),"true");
  await go("G3AJ");
  await click('[data-friend="rice"]');
  assert.match(await src("#rice img"),/tail-ch02\.png$/);
  await click("#rice .a-frame");
  assert.match(await src("#rice img"),/tail-ch03\.png$/);
  await page.keyboard.press("Escape");
  await page.waitForFunction(()=>!location.search.includes("egg"));
  return pictures.size;
}

async function main(){
  const errors=[];
  const b=await chromium.launch({executablePath:chrome});
  try {
    await Promise.all([["zh",390],["en",1440]].map(async ([lang,width])=>{
      const page=await open(b,width,errors);
      for(const test of [search,visitUses,scrollNotes,album]){
        try{const count=await test(page,lang);console.log(lang,test.name,count??"OK");}
        catch(e){errors.push(lang+" "+test.name+" "+e.stack);}
      }
      await page.context().close();
    }));
  } finally{await b.close();}
  if(errors.length)throw Error([...new Set(errors)].slice(0,10).join("\n"));
}
main().catch(e=>{console.error(e);process.exitCode=1;});
