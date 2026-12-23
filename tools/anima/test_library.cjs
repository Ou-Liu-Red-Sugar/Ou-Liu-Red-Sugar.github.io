// Run on a local Hugo build. The reader fixture intercepts network and clipboard operations.
// Default: all entries in both languages. Optionally pass --sample for a short smoke test.
const assert = require("node:assert/strict");
const {chromium} = require("playwright-core");
const {open, origin, chrome} = require("./test_reader.cjs");
const terms = require("../../data/anima/terms.json");
const navigation = require("../../data/anima/crosslinks.json");
const index = require("../../data/anima/index.json");
const tags = require("../../data/anima/tags.json");
const sample = process.argv.includes("--sample");
const errors = [];
const stats = {entries:0, copies:0, links:0, parts:0, diagrams:0, followups:0, formulas:0};
async function check(page,lang,slug,width) {
  const url = origin + "/" + lang + "/wiki/" + slug + "/";
  const entry = terms[slug];
  await page.goto(url);
  await page.locator(".m-library [data-copy]:visible").waitFor();
  const readings = (navigation.sources[slug] || []).map(path => /^\/(notes|fieldnotes)\//.test(path) ? "/" + lang + path : path);
  const run = await page.evaluate(async ({slug,lang,entry,url,readings,passages}) => {
    const all = s => Array.from(document.querySelectorAll(s));
    const q = s => document.querySelector(s);
    const bad = [];
    const check = (ok,label) => {if(!ok) bad.push(label);};
    const settle = async () => {
      await document.fonts.ready;
      await new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)));
    };
    const overflow = () => {
      check(document.documentElement.scrollWidth <= innerWidth+1, "outer overflow " + document.documentElement.scrollWidth);
      for (const elem of all(".w-part p, .w-part > div, .m-cite, .w-title, .m-alias, .w-reading aside, .m-uses p, .m-related a, .m-title nav, .w-part summary")) {
        if (elem.clientWidth && elem.scrollWidth - elem.clientWidth > 3) {
          bad.push("overflow +" + (elem.scrollWidth - elem.clientWidth) + " " + elem.nodeName + "." + elem.className + " " + elem.innerText.slice(0,25));
        }
      }
    };
    await settle();
    check(q("article[data-entry]")?.dataset.entry === slug,"slug");
    const heading = q("h1");
    check((heading.getAttribute("aria-label") || heading.textContent.trim()) === entry.title[lang],"title");
    if(slug==="a1-homotopy") {
      const sup=heading.querySelector("math msup");
      check(sup?.firstElementChild.textContent==="𝔸" && sup?.lastElementChild.textContent==="1","affine line exponent");
      check("𝔸¹"+heading.lastChild.textContent===entry.title[lang],"rendered homotopy title");
    }
    if(lang==="en" && entry.other.length) {
      check(q("h1").innerText.trim().replace(/\s+/g," ") === entry.title.en,"missing space before qualifier");
    }
    check(all("a[data-reference]").every(a=>!/^s\b/.test(a.nextSibling?.data||"") || lang!=="en"),"plural suffix outside link");
    const path = new URL(q("[data-translate]").href).pathname;
    check(path === "/" + (lang==="zh"?"en":"zh") + "/wiki/" + slug + "/", "paired language " + path);
    const parts = all(".m-text .w-part");
    const expectedParts = entry.stub ? "intro/definition" : "intro/definition/example/properties/connections";
    check(parts.map(p=>p.id).join("/") === expectedParts,"reading order");
    const codes = all(".w-part code");
    check(!/`[^`\n]+`/.test(q(".m-text").innerText),"unrendered inline code");
    check(codes.every(el=>!el.children.length && el.textContent.trim()),"nonliteral code span");
    for (const ticker of all(".w-part code.w-symbol")) {
      check(ticker.getClientRects().length===1,"split symbol "+ticker.textContent);
      const left=ticker.previousSibling, right=ticker.nextSibling;
      if (!/[(（]$/.test(left?.data) || !/^[)）]/.test(right?.data)) continue;
      const range=document.createRange();
      range.setStart(left,left.length-1);
      range.setEnd(right,1);
      check(range.getBoundingClientRect().height<parseFloat(getComputedStyle(ticker.parentElement).lineHeight)*1.25,
        "stranded symbol parentheses "+ticker.textContent);
    }
    if(slug==="operating-leverage") {
      const ticker = codes.find(el=>el.textContent==="V");
      check(ticker && ticker.closest("li")?.textContent.includes("Visa (V)") &&
        getComputedStyle(ticker).borderTopStyle==="solid","Visa ticker formatting");
    }
    check(parts.every(p=>p.querySelector("p,li")?.textContent.trim() && Array.from(p.querySelectorAll("p,li")).every(x=>x.textContent.trim()||x.querySelector("math"))),"empty paragraph");
    check(all(".m-loc a[href*='.pdf#page=']").length === entry.locs.length,"PDF citations");
    const hrefs = selector => all(selector).map(a=>a.getAttribute("href")).join(" ");
    check(hrefs(".m-sources .m-cite a") === readings.join(" "),"related reading targets");
    check(hrefs("[data-book-passage]") === passages.join(" "),"book passage targets");
    const linkSlugs = all("[data-next]").map(a=>a.pathname.split("/").at(-2));
    check([...entry.related,...entry.other].every(key=>linkSlugs.includes(key)),"related or other sense missing");
    check(new Set(linkSlugs).size === linkSlugs.length,"duplicate links");
    check(all(".m-text [data-reference]").every(a=>!!q("template[data-ref='"+a.dataset.reference+"']")),"missing in-place preview");
    const figures=all(".w-part figure");
    check(figures.length === Number(!!entry.diagram) && figures.every(f=>!f.hidden), "missing figure");
    const expectedDiagrams = Object.values(entry.diagrams || {}).reduce((n, arr) => n + arr.length, 0);
    const staticDiagrams = all(".w-part .w-diagram");
    check(staticDiagrams.length === expectedDiagrams && staticDiagrams.every(d => d.querySelector("img")?.getAttribute("src")?.endsWith(".svg")), "missing static diagram");
    const extra=all("details[id^=more-]");
    check(extra.length === entry.extra.length,"missing follow-up");
    check(q(".w-end a").href===q("[data-back]").href,"end link lost return address");
    for (const use of entry.uses) {
      const url=(use.step?"?step="+use.step:"")+"#"+use.tag;
      check(all(".m-uses a").some(a=>a.href.endsWith("read/"+url)),"wrong application "+url);
    }
    let folded="";
    if(extra.length){
      q(".w-end button").click();
      folded=q(".m-manual textarea").value;
      q(".m-manual").close();
      check(!window.packet,"copied on preview from end of article");
    }
    overflow();
    for(const el of all("details.m-aside")) el.querySelector("summary").click();
    if(extra.length || figures.length) {await settle(); overflow();}
    const formulas = all(".w-part p math, .w-part li math, .w-part .formula math, .w-part .w-caption math, .m-uses p math");
    check(formulas.every(m=>m.querySelector('annotation[encoding="application/x-tex"]')?.textContent),"missing formula annotations");
    q(".m-library [data-copy]").click();
    check(!window.packet,"copied before confirmation");
    const preview=q(".m-manual textarea").value;
    q("#copy-confirm").click();
    await Promise.resolve();
    const text=window.packet || "";
    check(text && preview===text, "copy differs from preview");
    check(codes.every(el=>text.includes(el.textContent.replace(/\s+/g," "))),"missing inline code in copy");
    if(slug==="operating-leverage")check(text.includes("Visa (V)"),"ticker punctuation in copy");
    if(folded&&!q(".w-try"))check(folded===text,"supplement missing from default copy");
    check(!/^#{2,3} [^\n]+\n\s*#/m.test(text),"empty Markdown section");
    if(q(".w-try[open]"))check(text.includes("#illustration") && text.includes(q(".geo").dataset.caption),"incomplete live example");
    const expectedTitle = "# "+entry.title[lang]+" · "+entry.title[lang==="zh"?"en":"zh"];
    check(text.split("\n")[0]===expectedTitle && text.includes(url),"wrong title or page link");
    // "undefined" also occurs in mathematical prose. Reject stray JS values introduced by serialization.
    const countUndefined = s => (s.match(/\bundefined\b/g)||[]).length;
    const diagramLabels = staticDiagrams.map(d=>d.querySelector("img").alt).join(" ");
    const authored = q(".m-text").innerText + " " + diagramLabels + " " + (q(".m-uses")?.innerText||"");
    check(countUndefined(text) === countUndefined(authored), "stray undefined");
    const includeTex = q("[data-include-tex]");
    check(!!includeTex === !!staticDiagrams.length, "diagram source option");
    if(includeTex){
      const code = staticDiagrams.map(d=>d.dataset.tex);
      const payload = q(".m-manual textarea");
      check(!includeTex.checked && code.every(t=>t && !text.includes(t)), "unexpected drawing code");
      check(staticDiagrams.every(d=>text.includes(d.querySelector("img").src)), "missing diagram link");
      includeTex.click();
      check(code.every(t=>payload.value.includes(t)), "missing drawing code");
      check(countUndefined(payload.value) === countUndefined(authored+" "+code.join(" ")), "stray undefined with drawing code");
      includeTex.click();
      check(payload.value===text && window.packet===text, "changed default copy after toggling diagram code");
    }
    check(!/\[object |127\.0\.0\.1|localhost|<(?:math|span|svg|annotation)\b/.test(text),"markup or local address");
    check((text.match(/\$/g)||[]).length%2===0,"unbalanced TeX in copy");
    check(formulas.every(m=>text.includes(m.querySelector("annotation")?.textContent?.replace(/\s+/g," "))),"lost TeX");
    check(entry.locs.every(loc=>text.includes(loc.pdf)),"missing PDF address");
    check([...readings,...passages].every(path=>text.includes(path)),"missing reading link");
    check(linkSlugs.every(key=>text.includes("/wiki/"+key+"/")),"missing related entry link");
    return {bad, counts:{entries:1,copies:1,links:linkSlugs.length,parts:parts.length,diagrams:figures.length,followups:extra.length,formulas:formulas.length}};
  },{slug,lang,entry,url,readings,passages:navigation.book[slug] || []});
  for (const err of run.bad) errors.push([lang,slug,width,err].join(" "));
  for (const [k,n] of Object.entries(run.counts)) stats[k]+=n;
}
async function indices(page,lang) {
  const checkKeys=async()=>{
    await page.keyboard.press("/");
    assert.ok(await page.locator(".m-filter input").evaluate(el=>el===document.activeElement),"focus this index");
    await page.keyboard.press("Control+k");
    await page.locator("#search-dialog[open] #search-query").waitFor();
    await page.keyboard.press("Escape");
    await page.locator("#search-dialog").waitFor({state:"hidden"});
  };
  const home=origin+"/"+lang+"/wiki/";
  await page.goto(home);
  await page.locator(".m-filter:visible").waitFor();
  await checkKeys();
  const count=()=>page.locator("[data-count]").innerText().then(Number);
  assert.equal(await count(),Object.keys(terms).length);
  for (const dom of (index.domains || [])) {
    await page.locator("[name=domain]").selectOption(dom.key);
    assert.equal(await count(),dom.count,dom.key);
  }
  await page.locator("[data-reset]").click();
  for (const field of index.fields) {
    await page.locator("[name=topic]").selectOption(field.key);
    assert.equal(await count(),field.items.length,field.key);
  }
  await page.locator("[data-reset]").click();
  const input = page.locator(".m-filter input");
  const measure = page.locator("#measure li");
  const ids = () => measure.evaluateAll(rows=>rows.map(el=>el.id));
  const order = await ids();
  for (const term of ["Lebesgue 积分","Lebesgue integral"]) {
    await input.fill(term);
    assert.equal(await page.locator("#measure li:visible").first().getAttribute("id"),"term-lebesgue-integral");
    await input.fill("");
    assert.deepEqual(await ids(),order);
  }
  await input.fill("smash product");
  assert.ok(await count()>0);
  await page.locator("#term-smash-product a").first().click();
  await page.locator(".m-title [data-back]").click();
  await page.waitForURL(url=>url.hash==="#term-smash-product");
  assert.equal(await page.locator(".m-filter input").inputValue(),"smash product");
  await page.goto(origin+"/"+lang+"/notes/anima-of-geometry/tags/");
  await page.locator(".m-filter:visible").waitFor();
  await checkKeys();
  assert.equal(await count(),Object.keys(tags).length);
  assert.equal(await page.locator(".m-row:visible").count(),48);
  await page.locator("[data-more]").click();
  assert.equal(await page.locator(".m-row:visible").count(),96);
  await page.locator("[name=kind]").selectOption("html");
  assert.equal(await count(),Object.values(tags).filter(t=>t.reader).length);
  const indexOnly = index.order.find(code=>!tags[code].reader);
  for (const [search,kind,dest] of [
    ["G7QF","all","notes/anima-of-geometry/read/#G7QF"],
    ["#g1pt","all","notes/anima-of-geometry/read/#G1PT"],
    ["Tag "+indexOnly,"all","notes/anima-of-geometry/tags/#"+indexOnly],
    ["ROIC","all","wiki/roic/"],
    ["DCF","all","wiki/discounted-cash-flow/"],
    ["MSFT","wiki","wiki/lease-accounting/"],
    ["G6PV","wiki","wiki/affine-scheme/"],
    ["smash product","wiki","wiki/smash-product/"],
    ["Nisnevich","all",lang==="zh"?"wiki/distinguished-square/":"wiki/nisnevich-cover/"],
    ["正则序列","all","wiki/regular-sequence/"],
    ["smash product","all","wiki/smash-product/"]
  ]) {
    const params = new URLSearchParams({q:search,lang,kind});
    await page.goto(origin+"/"+lang+"/search/?"+params);
    const hit = page.locator("[data-search-page] .search-result").first();
    assert.equal(await hit.evaluate(el=>el.href),origin+"/"+lang+"/"+dest,search);
    await hit.click();
    await page.waitForURL(origin+"/"+lang+"/"+dest);
    const code = dest.split("#")[1];
    if (code) await page.locator("#"+code).waitFor({state:"visible"});
  }
}
async function main() {
  const browser=await chromium.launch({executablePath:chrome});
  const list=Object.keys(terms).filter(k=>!sample||terms[k].extra.length||terms[k].other.length||terms[k].diagram||terms[k].exampleLink||terms[k].stub||(terms[k].sources&&terms[k].sources.length));
  try {
    for(const lang of ["zh","en"]) {
      const page=await open(browser,390,errors);
      try {await indices(page,lang);} catch(error) {errors.push("index "+lang+" "+error.stack);}
      await page.context().close();
    }
    const batches=[["zh",320],["zh",1150],["en",320],["en",1150]];
    await Promise.all(batches.map(async ([lang,width])=>{
      const page=await open(browser,width,errors);
      for(const [i,slug] of list.entries()){
        if (!process.argv.includes("--all-widths") && (i%2===0)!==(width===320)) continue;
        try {await check(page,lang,slug,width);}
        catch(error){errors.push(lang+" "+slug+" "+error.message);}
        if(errors.length>120)break;
      }
      await page.context().close();
    }));
  } finally {
    await browser.close();
    console.log(stats);
    const unique = [...new Set(errors)];
    if(unique.length) console.error(unique.length+" distinct issues\n"+unique.slice(0,90).join("\n"));
  }
  assert.equal(errors.length,0);
}
if(require.main===module)main().catch(err=>{console.error(err);process.exitCode=1;});
