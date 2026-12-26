// Run against Hugo's compiled directory. Requests stay in the local fixture.
// Requires playwright-core and an installed Chromium (set CHROME_PATH if needed).
const fs = require("node:fs");
const path = require("node:path");
const assert = require("node:assert/strict");
const {chromium} = require("playwright-core");
const tags = require("./tags.json");
const folder = path.resolve(process.argv[2] || "public");
const config = fs.readFileSync(path.join(__dirname, "../../hugo.yaml"), "utf8");
const origin = new URL(config.match(/^baseURL: +(\S+)/m)[1]).origin;
const chrome = process.env.CHROME_PATH || [
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/usr/bin/chromium", "/usr/bin/google-chrome"
].find(f => fs.existsSync(f));

async function open(browser, width, errors) {
  const ctx = await browser.newContext({
    viewport: {width, height: 844}, hasTouch: width < 700,
    isMobile: width < 700, reducedMotion: "reduce", serviceWorkers: "block",
  });
  // WebKit also reports locally generated blob: requests to a catch-all
  // handler. They belong to the browser, not to Hugo's output directory.
  await ctx.route(/^https?:\/\//, async route => {
    const url = new URL(route.request().url());
    if (url.origin !== origin && !["localhost", "127.0.0.1"].includes(url.hostname)) return route.abort();
    let file = path.resolve(folder, "." + decodeURIComponent(url.pathname));
    if (url.pathname.endsWith("/")) file = path.join(file, "index.html");
    if (!file.startsWith(folder + path.sep) || !fs.existsSync(file) || !fs.statSync(file).isFile()) {
      errors.push("File missing for " + url.pathname);
      return route.fulfill({status:404,body:"Missing fixture"});
    }
    return route.fulfill({path:file});
  });
  await ctx.addInitScript(() => {
    // No clipboard permissions and no access to the system clipboard.
    Object.defineProperty(navigator, "clipboard", {value: {
      async writeText(text) {
        if (window.refuse) throw new DOMException("Test rejection", "NotAllowedError");
        window.packet = text;
      }
    }});
  });
  const page = await ctx.newPage();
  page.on("pageerror", error => errors.push(error.message));
  page.setDefaultTimeout(6000);
  return page;
}

async function checkReader(page, lang, errors) {
  const book = origin + "/" + lang + "/notes/anima-of-geometry/";
  await page.goto(book + "read/#G7QF");
  await page.waitForSelector(".anima[data-ready]");
  const terms = require("../../data/anima/terms.json");
  const checks = Object.entries(terms).flatMap(([slug,entry]) => entry.uses.map(use => ({
    id: "term-"+use.tag+"-"+slug,
    label: lang==="zh" ? "定义和例子" : "Definition and examples",
    note: use.note[lang],
    figures: [1,2].flatMap(slot => entry.body[slot][lang].includes("<!--wiki-diagram-->")
      ? entry.diagrams[slot].map(fig=>fig.svg[lang]) : [])
  })));
  const problems = await page.evaluate(checks => {
    const issues = [];
    const plain = node => node.textContent.replace(/\s+/g,"");
    for (const {id,note,label,figures} of checks) {
      const tpl=document.querySelector('template[data-ref="'+id+'"]');
      const excerpt=tpl?.content.querySelector(".a-ref")?.cloneNode(true);
      if (!excerpt) {issues.push("missing application "+id); continue;}
      if (excerpt.querySelector(".a-cited > summary")?.textContent.trim()!==label)
        issues.push("wrong examples label in "+id);
      const actual=Array.from(excerpt.querySelectorAll(".a-cited img"), img=>img.getAttribute("src"));
      if (actual.join()!==figures.join()) issues.push("different diagrams in "+id);
      if (excerpt.querySelector("a[data-reference]")) issues.push("nested dialog in "+id);
      excerpt.querySelector(".a-cited")?.remove();
      const expected=document.createElement("template");
      expected.innerHTML=note;
      if (plain(excerpt)!==plain(expected.content) || excerpt.querySelector("p:empty") ||
          excerpt.querySelectorAll(".formula").length!==expected.content.querySelectorAll(".formula").length)
        issues.push("different book and Wiki application "+id);
    }
    return issues;
  }, checks);
  errors.push(...problems);
  const result = await page.evaluate(async (tags) => {
    const bad = [], count = {full:0,step:0};
    const q = (s,root=document) => root.querySelector(s);
    const all = (s,root=document) => Array.from(root.querySelectorAll(s));
    const content = node => {
      const c = node.cloneNode(true);
      for (const m of all("math",c)) m.replaceWith(q("annotation",m)?.textContent||"");
      return c.textContent;
    };
    const clean = str => str.replace(/[\s$]+|\[G[A-Z0-9]{3}\]/g,"");
    async function test(scope, id, article, mode, step) {
      const spot = [id, mode, scope, step].join("/");
      window.packet = null;
      q(".a-copy").click();
      const box = q("dialog.a-agent");
      const select = q("[data-scope=" + scope + "]",box);
      if (select.hidden) bad.push(spot+" missing scope");
      select.click();
      const preview = q("textarea",box).value;
      q("#copy-confirm",box).click();
      await Promise.resolve();
      const body = window.packet || "";
      count[scope]++;
      box.close();
      if (!body || body !== preview) bad.push(spot+" copy disagrees with preview");
      const headings=body.split("\n").filter(s=>s.startsWith("### "));
      if(new Set(headings).size!==headings.length)bad.push(spot+" repeated entries");
      if(mode==="graph" && step!==undefined && scope==="step" &&
        !/〔当前节点〕|\[selected\]/.test(body))bad.push(spot+" lost graph focus");
      if(id==="GQ3H"&&!body.includes("Z(\\mathbb P^1)"))bad.push(spot+" wrong use of Brown–Gersten");
      if(id==="G2RX"&&scope==="full"&&!body.includes(
        document.documentElement.lang.startsWith("zh")&&mode==="intuition"?"其中推出取在预层范畴中":"\\operatorname{Map}(P,\\mathcal F)"))
        bad.push(spot+" missing pushout criterion");
      if(/\[G[A-Z1-9]{3}\][\u3400-\u9fff]/u.test(body))bad.push(spot+" missing space after Tag");
      if (!body.includes("Tag "+id) || !body.includes("#page="+tags[id][5]) ||
          !body.includes("/read/") || !body.split("\n").some(s => s.endsWith("#"+id))) bad.push(spot+" wrong source");
      if (/\[object |undefined|\\(?:Cref|TermAnchor|zhtermindex|index\{|cite)|\{\{(?:head|modes)|→Nisnevich|→The /.test(body))
        bad.push(spot+" markup or control text");
      if (article.hasAttribute("data-proof-page")) {
        const paragraphs = all("[data-step] p[data-v="+(mode==="graph"?"brief":mode)+"]",article);
        for (const p of paragraphs) {
          if (scope==="step" && Number(p.closest("[data-step]").dataset.step)!==step) continue;
          const test = clean(content(p)).slice(0,34);
          if (test.length>=5 && !clean(body).includes(test)) {
            bad.push(spot+" lost passage "+test);
            break;
          }
        }
      }
    }
    for (const id of Object.keys(tags)) {
      const article = document.getElementById(id);
      if (!article) { bad.push("Tag missing "+id); continue; }
      const proof = article.hasAttribute("data-proof-page");
      for (const mode of proof ? ["intuition", "brief", "graph"] : ["intuition"]) {
        history.replaceState({}, "", "?view="+mode+"#"+id);
        dispatchEvent(new PopStateEvent("popstate"));
        if (!article.getBoundingClientRect().height) bad.push(id+" invisible");
        // A proof, a figure and a remark can be in the viewport together.
        for (const a of all("a[data-wiki]",article.closest("[data-page]"))) {
          const parent = a.dataset.reference.split("-")[1];
          const params = new URL(a.href).searchParams;
          if(params.get("read")!==parent)bad.push(id+" wrong return for "+a.dataset.reference);
          if (parent!==id && !document.getElementById(parent).hasAttribute("data-proof-page")
            && (params.has("step") || params.has("view")))bad.push(id+" proof state leaked to "+parent);
        }
        await test("full",id,article,mode,0);
        if (proof) {
          const buttons = all(mode==="graph" ? "[data-node]" : ".a-step-mark",article);
          for (const btn of buttons) {
            btn.click();
            const n = Number(btn.dataset.node ?? btn.closest("[data-step]").dataset.step);
            if(mode==="graph"){
              const before=location.href;
              btn.click();
              if(before!==location.href||btn.getAttribute("aria-pressed")!=="true")bad.push(id+" lost node on repeated click");
            }
            await test("step",id,article,mode,n);
          }
          if(mode==="graph"){
            q("[data-collapse-step]",article).click();
            if(/step=|node=/.test(location.search)||q('[data-node][aria-pressed=true]',article))bad.push(id+" stale graph selection");
          }
        }
      }
    }
    return {bad,count};
  },tags);
  errors.push(...result.bad.map(e=>lang+" "+e));
  console.log(lang, result.count);
  await page.goto(book+"read/?step=2&test=point#G7QF");
  await page.waitForSelector(".anima[data-ready]");
  await page.locator(".a-copy").click();
  await page.locator("#copy-confirm").click();
  const body = await page.evaluate(()=>window.packet);
  assert.ok(body.includes("G2RX") && body.includes("test=point") && body.includes("step=2"), "application / hypothesis");
  await page.evaluate(()=>window.refuse=true);
  await page.locator("#copy-confirm").click();
  assert.ok(await page.locator("dialog.a-agent textarea").evaluate(t =>
    document.activeElement===t && !t.selectionStart && t.selectionEnd===t.value.length), "manual selection");
  await page.keyboard.press("Escape");
  await page.evaluate(()=>window.refuse=false);
  const read = async id => {
    await page.goto(book+"read/"+id);
    await page.waitForSelector(".anima[data-ready]");
    await page.evaluate(()=>document.fonts.ready);
  };
  const copy = async (scope) => {
    await page.locator(".a-copy").click();
    if(scope)await page.locator("[data-scope="+scope+"]").click();
    const body=await page.locator(".a-agent textarea").inputValue();
    await page.locator("#copy-confirm").click();
    assert.equal(await page.evaluate(()=>window.packet),body);
    await page.keyboard.press("Escape");
    return body;
  };
  for(const [id,secret] of [["G8V6",/2d|偶数|\\mathbb R\(t\)|generic point|泛点/],["G9JJ",/幂零|nilpotent|\\sum_/]]){
    await read("#"+id);
    for(const hid of [true,false]) {
      if(!hid)await page.locator("#"+id+" [data-hint] summary").click();
      const prompt = await copy();
      assert.match(prompt,/请只问我|Ask me one question/);
      assert.equal(prompt.includes("hint=1"),!hid);
      if(hid)assert.doesNotMatch(prompt,secret);
      assert.doesNotMatch(prompt,/2d|零点偶|幂零元|nilpotent|## 展开解答|## Solution|solution=|### Wiki/);
    }
    await page.locator("#"+id+" [data-solution] > summary").click();
    const answer=await copy();
    assert.match(answer,secret);
    assert.match(answer,/solution=1/);
    assert.doesNotMatch(answer,/请只问我|Ask me one question/);
    const next=await copy("next");
    assert.doesNotMatch(next,/2d|幂零元|nilpotent|## 展开解答|## Solution|solution=|### Wiki/);
  }
  await read("#G9RK");
  const points=page.locator("#G9RK [data-degree]:visible");
  assert.equal(await points.count(),6);
  for(const degree of ["00","10","11","21","32","42"]){
    const point=page.locator("[data-degree='"+degree+"']");
    await point.focus();
    await page.keyboard.press("Space");
    assert.equal(await point.getAttribute("aria-pressed"),"true");
    const body=await copy();
    assert.ok(body.includes("S^{"+degree[0]+","+degree[1]+"}"),degree);
    if(degree==="42")assert.ok(body.includes("degree=42")&&body.includes("\\mathbb P^2/\\mathbb P^1"));
  }
  await read("#G7QF");
  const cite=page.locator("#G7QF [data-step='1'] a[data-reference=line]:visible").first();
  await cite.evaluate(el=>el.scrollIntoView({block:"center",behavior:"instant"}));
  const before=await cite.evaluate(el=>el.getBoundingClientRect().top);
  const mobile=page.viewportSize().width<700;
  if(!mobile){
    await cite.hover();
    await page.locator("#reference-panel").waitFor();
    await cite.click();
  }else await cite.tap();
  assert.ok(page.url().endsWith("step=2#G7QF"), "preview here before leaving");
  await page.locator("#reference-panel .reference-open").click();
  await page.waitForURL(/#G2RX$/);
  await page.locator(".a-return").click();
  await page.waitForURL(/step=2#G7QF$/);
  await page.waitForTimeout(300);
  assert.ok(Math.abs(before-await cite.evaluate(el=>el.getBoundingClientRect().top))<5,"same line after return");
  assert.ok(await cite.evaluate(el=>document.activeElement===el),"focus restored to citation");
  await page.keyboard.press("]");
  await page.keyboard.press("2");
  await page.keyboard.press("c");
  assert.match(await page.locator(".a-agent[open] textarea").inputValue(),/view=brief&step=3#G7QF/);
  await page.keyboard.press("Escape");
  await page.keyboard.press("?");
  assert.match(await page.locator("#shortcuts-dialog[open]").innerText(),/Copy for Agent/);
  await page.keyboard.press("Escape");
  await page.locator(".a-top .type-picker>button").click();
  await page.locator(lang==="zh"?"button[data-font=kai]":"button[data-font=sans]").click();
  assert.equal(await page.locator("html").getAttribute("data-face"),lang==="zh"?"kai":"sans");
  await page.locator("#G7QF > .heading .meta .tag").click();
  assert.equal(await page.evaluate(()=>window.packet),book+"read/#G7QF");
  await page.evaluate(()=>window.refuse=true);
  await page.locator("#G7QF > .heading .meta .tag").click();
  assert.equal(await page.locator(".a-share[open] textarea").inputValue(),book+"read/#G7QF");
  await page.keyboard.press("Escape");
  for (const [start, owner, term,expected] of [
    ["#GRNN","GRNN","residue-field","#GRNN"],
    ["?view=graph&step=3&node=4#G7TH","G7TH","cofiber","?view=graph&step=3&node=4#G7TH"],
    ["?step=2#G7QF","G7QF","compatible-basepoints","?step=2#G7QF"],
    ["?step=3#G7TH","G9RK","thom-space","#G9RK"],
    ["#G7QF","G2BE","betti-realization","#G2BE"],
    ["#G3AJ","G8MN","smash-product","#G8MN"],
    ["#G3BN","G9TA","tate-object","#G9TA"],
    ["?view=graph&step=3&node=4#G7TH","G7TH","tautological-line-bundle","?view=graph&step=3&node=4#G7TH"]
  ]) {
    await read(start);
    const chip = page.locator('[data-terms="'+owner+'"] a[data-wiki="'+term+'"]');
    if (!terms[term]) {
      assert.equal(await chip.count(),0,"unreviewed Wiki menu item "+term);
      assert.equal(await page.locator('template[data-ref="term-'+owner+'-'+term+'"]').count(),0);
      continue;
    }
    const pick = async target => mobile?target.tap():target.click();
    if(!mobile)await chip.hover();
    await pick(chip);
    const go=page.locator("#reference-panel .reference-open");
    const dest=await go.evaluate(a=>a.href);
    assert.ok(dest.includes("/wiki/"+term+"/") && dest.includes("read="+owner),dest);
    await pick(go);
    await page.locator(".m-return:visible").waitFor();
    assert.equal(page.url(),origin+"/"+lang+"/wiki/"+term+"/");
    const back=page.locator(".m-return");
    assert.equal(await back.evaluate(a=>a.href),book+"read/"+expected);
    const end = page.locator(".w-end a");
    assert.equal(await end.evaluate(a=>a.href),book+"read/"+expected);
    await pick(mobile?end:back);
    await page.waitForURL(book+"read/"+expected);
    await page.locator(".anima[data-ready]").waitFor();
    assert.equal(page.url(),book+"read/"+expected);
    assert.equal(await page.evaluate(()=>sessionStorage.getItem("wiki.return")),null);
    if (["G2BE","G9RK"].includes(owner)) {
      const sticky = page.locator("[data-page]:visible .a-switch");
      assert.equal(await sticky.evaluate(e=>getComputedStyle(e).position),"static");
    }
  }
  const [subject,tag,formula]=terms["tate-object"] ? ["tate-object","G7QF","\\infty"] : ["residue-field","GRNN","\\kappa"];
  await page.goto(origin+"/"+lang+"/wiki/"+subject+"/");
  await page.locator(".m-library [data-copy]").click();
  assert.ok(await page.evaluate(()=>!window.packet),"preview before copying");
  await page.locator("#copy-confirm").click();
  const wiki = await page.evaluate(()=>window.packet);
  assert.ok(wiki.includes("/wiki/"+subject+"/") && wiki.includes(tag) && wiki.includes(formula), "wiki content");
  assert.doesNotMatch(wiki,/\)\[|localhost|127\.0\./);
  await page.evaluate(()=>window.refuse=true);
  await page.locator("#copy-confirm").click();
  assert.ok(await page.locator(".m-manual textarea").evaluate(t =>
    document.activeElement===t && !t.selectionStart && t.selectionEnd===t.value.length), "manual wiki selection");
  await page.keyboard.press("Escape");
  const solutions = !!terms["affine-scheme"];
  await page.goto(origin+"/"+lang+"/wiki/"+(solutions?"affine-scheme":"faithfully-flat")+"/");
  await page.locator(".w-try > summary").click();
  await page.locator(".geo [data-geo-case='1']").first().click();
  await page.locator(".m-library [data-copy]").click();
  const example=await page.locator(".m-manual textarea").inputValue();
  if (solutions) {
    assert.match(example,/diagram=solutions\.1\..*#illustration/);
    assert.match(example,/r²/);
  } else {
    assert.match(example,/diagram=residues\.1\..*#illustration/);
  }
  await page.goto(book+"tags/#G7QF");
  const a = page.locator('a.m-id[href="#G7QF"]');
  await a.click();
  const canonical=lang==="zh"?"tag/G7QF/":"read/#G7QF";
  assert.equal(await page.evaluate(()=>window.packet),book+canonical, "tag link");
  await page.evaluate(()=>window.refuse=true);
  const top=await page.evaluate(()=>scrollY);
  await a.click();
  const manual=page.locator("dialog.m-manual[open]");
  await manual.waitFor();
  assert.ok(await manual.locator("textarea").evaluate(t =>
    document.activeElement===t && t.value.endsWith(document.documentElement.lang.startsWith("zh")?"/tag/G7QF/":"/read/#G7QF") && !t.selectionStart &&
    t.selectionEnd===t.value.length && t.getBoundingClientRect().top>0 &&
    t.getBoundingClientRect().bottom<=innerHeight),"copy link manually");
  await page.keyboard.press("Escape");
  assert.ok(Math.abs(top-await page.evaluate(()=>scrollY))<3,"tag list kept its scroll position");
}

async function main(){
  const browser = await chromium.launch({executablePath:chrome});
  const errors = [];
  try {
    for(const [lang,width] of [["zh",390],["en",1360]]) {
      const page = await open(browser, width, errors);
      await checkReader(page,lang,errors);
      await page.context().close();
    }
  } finally {
    await browser.close();
    const unique = [...new Set(errors)];
    if(unique.length)console.error(unique.length+" distinct issues",unique.slice(0,35));
  }
  assert.equal(errors.length,0);
}
if(require.main===module) main().catch(e=>{console.error(e);process.exitCode=1;});
module.exports = {open, origin, chrome, folder};
