// node tools/test_agent_reading.cjs <Hugo destination> [--webkit]
// All requests and clipboard writes stay in the existing local reader fixture.
const assert = require("node:assert/strict");
const path = require("node:path");
const {chromium, webkit} = require("playwright-core");
const {open, origin, chrome} = require("./anima/test_reader.cjs");

async function run(browser, width, height) {
  const errors = [], page = await open(browser, width, errors);
  page.setDefaultTimeout(12000);
  await page.setViewportSize({width, height});
  const $ = selector => page.locator(selector);
  const shot = async name => {
    const dir = process.env.AGENT_SHOTS;
    if (dir) await page.screenshot({path:path.join(dir, name+"-"+width+".png")});
  };
  const dialog = $("#teach-dialog"), copy = $("#copy-teaching"), scope = $("#teach-scope");
  const preview = $("#teach-copy-text");
  const start = async () => {
    await $("[data-teach]").first().click();
    await $("#teach-dialog[open]").waitFor();
    assert.equal(await preview.inputValue(), await $("#teaching-context").inputValue());
  };
  const checkLayout = async selector => {
    const result = await $(selector).evaluate(el => {
      const r=el.getBoundingClientRect();
      return {left:r.left,top:r.top,right:r.right,bottom:r.bottom,extra:el.scrollWidth-el.clientWidth};
    });
    assert(result.left>=-1 && result.top>=-1 && result.right<=width+1 && result.bottom<=height+1 &&
      result.extra<=1, JSON.stringify({width,height,selector,...result}));
  };
  const select = async id => {
    const path = await $('option[data-anchor="'+id+'"]').getAttribute("value");
    await scope.selectOption(path);
    await page.waitForFunction(() => !document.querySelector("#copy-teaching").disabled);
    return path;
  };
  const requests=[];
  page.on("request",r=>{ if(r.url().includes("/agent/")) requests.push(r.url()); });
  try {
    await page.goto(origin+"/zh/notebook/stocks-company-price/");
    await start();
    assert.equal(requests.length,0,"passages must load on demand");
    await copy.click();
    assert.equal(await page.evaluate(()=>window.packet),await preview.inputValue());
    await page.evaluate(()=>window.packet=null);
    await select("nb-s01-price");
    await $("#teach-question").fill("股数和股价是哪天的？");
    const passage=await preview.inputValue();
    assert(passage.startsWith("股数和股价是哪天的？\n\n# 股价、股数与市值"));
    for (const s of ["#nb-s01-price)","20,928","[^apple-price]:","[^apple-shares]:","2025 年 4 月 18 日"]) assert(passage.includes(s),s);
    assert(!/runtime_reading_log|<svg|<!--|^## 拆股/m.test(passage));
    assert.equal(await page.evaluate(()=>window.packet),null);
    await checkLayout("#teach-dialog");
    await checkLayout("#copy-teaching");
    if (height>=800) assert(await preview.evaluate(el=>el.clientHeight>=260),"preview does not show the passage");
    await shot("passage");
    await copy.click();
    assert.equal(await page.evaluate(()=>window.packet),passage);
    // Cancel a delayed request before it can overwrite the next preview.
    let release, entered;
    const gate=new Promise(r=>release=r), startSlow=new Promise(r=>entered=r);
    await page.route("**/nb-s01-splits.md",async route=>{
      entered(); await gate; await route.fulfill({body:"# Slow\n\n[Link](#nb-s01-splits)"}).catch(()=>{});
    });
    await scope.selectOption(await $('option[data-anchor="nb-s01-splits"]').getAttribute("value"));
    await startSlow;
    assert(await copy.isDisabled());
    await select("nb-s01-ownership");
    release();
    await page.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))));
    assert.match(await preview.inputValue(),/#nb-s01-ownership\)/);
    await page.route("**/nb-s01-price.md",r=>r.fulfill({status:404,body:"missing"}));
    const missing=await select("nb-s01-price");
    assert.equal(await preview.inputValue(),"股数和股价是哪天的？\n\n股价、股数与市值\n"+origin+missing);
    assert.match(await $("#copy-status").innerText(),/未能读取/);
    await page.evaluate(()=>window.refuse=true);
    await copy.click();
    await page.waitForFunction(()=>document.querySelector("#copy-status").textContent.includes("已选中"));
    assert(await preview.evaluate(el=>el.selectionStart===0 && el.selectionEnd===el.value.length));
    await scope.selectOption("");
    assert.equal(await preview.inputValue(),await $("#teaching-context").inputValue());
    await page.keyboard.press("Escape");
    await dialog.waitFor({state:"hidden"});
    await start();
    assert.equal(await $("#teach-question").inputValue(),"");
    await page.goto(origin+"/zh/notebook/customers-products-pricing/#nb-d01-software-story");
    await start();
    assert(await $('option[data-branch="consumer"]').isDisabled());
    await select("nb-d01-software-story");
    assert.match(await preview.inputValue(),/#nb-d01-software-story\)/);
    assert(!/nb-d01-consumer-story/.test(await preview.inputValue()));
    for (const lang of ["zh","en"]) {
      await page.goto(origin+"/"+lang+"/wiki/conditional-expectation/");
      await $(".m-title [data-copy]").click();
      const text = $(".m-manual textarea"), value=await text.inputValue();
      assert(value.includes(origin+"/agent/"+lang+"/wiki/conditional-expectation.md"));
      assert(value.includes(".svg)") && !value.includes("```latex") && value.includes("stochastic.pdf#page=63"));
      await checkLayout(".m-manual");
      await checkLayout("#copy-confirm");
      if(lang==="zh") await shot("wiki");
      await $("[data-include-tex]").check();
      assert.match(await text.inputValue(),/```latex/);
      await $("[data-include-tex]").uncheck();
      assert.equal(await text.inputValue(),value);
      await $("#copy-confirm").click();
      assert.equal(await page.evaluate(()=>window.packet),value);
    }
    assert.deepEqual(errors,[]);
    console.log(width+"x"+height+" OK");
  } finally {
    if(errors.length) console.error(errors.slice(0,4));
    await page.context().close();
  }
}

(async()=>{
  const browser=process.argv.includes('--webkit') ? await webkit.launch() : await chromium.launch({executablePath:chrome});
  try{
    for (const [w,h] of [[390,844],[320,568],[1440,900]]) await run(browser,w,h);
  } finally { await browser.close(); }
})().catch(e=>{console.error(e);process.exitCode=1;});
