// Run on a local Hugo build. The reader fixture intercepts network and clipboard operations.
// Default: all entries in both languages. Use --sample for a smoke test or
// --slug=thom-space for one article in both languages at both widths.
const assert = require("node:assert/strict");
const {chromium} = require("playwright-core");
const {open, origin, chrome} = require("./test_reader.cjs");
const terms = require("../../data/anima/terms.json");
const navigation = require("../../data/anima/crosslinks.json");
const index = require("../../data/anima/index.json");
const tags = require("../../data/anima/tags.json");
const sample = process.argv.includes("--sample");
const errors = [];
const stats = {entries:0, copies:0, links:0, parts:0, diagrams:0, staticFigures:0, followups:0, formulas:0};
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
      for (const elem of all(".w-part p, .w-part > div, .m-cite, .w-title, .m-alias, .w-reading aside, .m-use, .m-use p, .m-related a, .m-title nav, .w-part summary")) {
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
    check(q('link[rel="canonical"]')?.getAttribute("href") === url, "canonical URL " + q('link[rel="canonical"]')?.getAttribute("href"));
    const parts = all(".m-text .w-part");
    const hasIntro = !!entry.body[0][lang];
    check(hasIntro || (entry.domain === "math" && !entry.stub), "missing introduction");
    check(!!q("#intro") === hasIntro, "unexpected introduction layout");
    const expectedParts = (hasIntro ? "intro/" : "") +
      "definition" + (entry.characterization ? "/characterization" : "") +
      (entry.stub ? "" : "/example/properties/connections");
    const primary = entry.primaryHeading?.[lang] || (lang==="zh" ? "定义" : "Definition");
    check(q('#definition > h2')?.textContent.trim() === primary, "primary section heading");
    check(q('.w-jumps a[href="#definition"]')?.textContent.trim() === primary, "primary section link");
    const examples = lang==="zh" ? "例子" : "Examples";
    if(!entry.stub){
      check(q("#example > h2")?.textContent.trim() === examples, "examples heading");
      check(q('.w-jumps a[href="#example"]')?.textContent.trim() === examples, "examples link");
    }
    check(!!q('.w-jumps a[href="#characterization"]') === !!entry.characterization, "characterization link");
    check(all("#characterization .w-diagram").length === (entry.diagrams?.characterization?.length || 0), "characterization diagrams");
    check(q(".m-text > :first-child")?.id === (hasIntro ? "intro" : "definition"), "first block");
    check(all("#intro .w-diagram").length === (entry.diagrams?.["0"]?.length || 0), "introduction diagrams");
    check(parts.map(p=>p.id).join("/") === expectedParts,"reading order");
    for (const [id,slot] of [["intro","0"],["definition","1"],["characterization","characterization"],["example","2"],["properties","3"],["connections","4"]]) {
      const section = slot==="characterization" ? entry.characterization : entry.body[Number(slot)];
      const segments = section?.[lang].split("<!--wiki-diagram-->") || [];
      if (segments.length<3) continue;
      const expected = entry.diagrams[slot].map(item=>item.svg[lang]);
      const groups = all("#"+id+" > div > .w-diagrams");
      check(groups.length===expected.length && groups.every((g,i)=>g.querySelectorAll("img").length===1 &&
        new URL(g.querySelector("img").src).pathname===expected[i]),"diagram placement in "+id);
      for (let i=1;i<groups.length;i++) {
        if (!segments[i].trim()) continue;
        const between = document.createRange();
        between.setStartAfter(groups[i-1]);
        between.setEndBefore(groups[i]);
        check(!!between.toString().trim(),"missing text between figures in "+id);
      }
    }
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
    const visa = lang==="zh" ? "Visa（V）" : "Visa (V)";
    if(slug==="network-effect") {
      const ticker = codes.find(el=>el.textContent==="V");
      check(ticker && ticker.closest("li")?.textContent.includes(visa) &&
        getComputedStyle(ticker).borderTopStyle==="solid","Visa ticker formatting");
    }
    check(parts.every(p=>p.querySelector("p,li")?.textContent.trim() && Array.from(p.querySelectorAll("p,li")).every(x=>x.textContent.trim()||x.querySelector("math"))),"empty paragraph");
    check(all(".m-loc a[href*='.pdf#page=']").length === entry.locs.length,"PDF citations");
    if (slug==="equalizer" || slug==="coequalizer") {
      const rows = all('.m-text mtable[columnlines^="solid"][rowlines^="solid"] > mtr');
      check(rows.length===3 && rows.every(row=>row.children.length===4), "function value table");
      for (const [i,row] of rows.entries()) {
        for (const [j,cell] of Array.from(row.children).entries()) {
          const css = getComputedStyle(cell);
          check((parseFloat(css.borderBottomWidth)>0)===(i===0), "horizontal rule at "+i+","+j);
          check((parseFloat(css.borderRightWidth)>0)===(j===0), "vertical rule at "+i+","+j);
          const rect = cell.getBoundingClientRect();
          if (i===0 && j>0) check(Math.abs(rect.left-cell.previousElementSibling.getBoundingClientRect().right)<1, "broken horizontal rule");
          if (j===0 && i>0) check(Math.abs(rect.top-rows[i-1].firstElementChild.getBoundingClientRect().bottom)<1, "broken vertical rule");
        }
      }
    }
    if (slug==="category" && entry.formerSlugs?.includes("infinity-one-category")) {
      for (const name of ["(∞,1)-范畴","(∞,1)-category","无穷范畴","∞-范畴","∞-category"]) {
        check(q(".m-alias")?.textContent.includes(name),"missing alias "+name);
      }
    }
    if (slug==="levy-process" || slug==="quadratic-variation") {
      check(!/带跳随机过程|bracket process/.test(q(".m-alias")?.textContent || ""),"related keyword shown as an alias");
    }
    const refs = (entry.references || []).flatMap(ref => ref.locators.map(loc =>
      ref.url + (loc.page ? "#page=" + loc.page : "")));
    const hrefs = selector => all(selector).map(a=>a.getAttribute("href")).join(" ");
    check(hrefs(".w-references .w-cite-tools a") === refs.join(" "), "article reference locators");
    // Compare against the authored labels as well as the generated navigation.
    // A second page of the same PDF may otherwise disappear from both lists.
    const sourcePages = (entry.sources || []).map(src=>src.url[lang]).filter(url=>url.includes(".pdf#page="));
    const relatedURLs = all(".m-sources .m-cite a").map(a=>a.getAttribute("href"));
    for (const url of sourcePages) {
      check(relatedURLs.filter(href=>href===url).length===1, "missing or duplicate PDF page "+url);
    }
    check(hrefs(".m-sources .m-cite a") === readings.join(" "),"related reading targets");
    check(hrefs("[data-book-passage]") === passages.join(" "),"book passage targets");
    const linkSlugs = all("[data-next]").map(a=>a.pathname.split("/").at(-2));
    check([...entry.related,...entry.other].every(key=>linkSlugs.includes(key)),"related or other sense missing");
    check(new Set(linkSlugs).size === linkSlugs.length,"duplicate links");
    for(const a of all(".m-text [data-reference]")){
      check(all("template[data-ref='"+a.dataset.reference+"']").length===1,
            "expected one in-place preview for "+a.dataset.reference);
    }
    const figures=all(".w-part figure");
    check(figures.length === Number(!!entry.diagram) && figures.every(f=>!f.hidden), "missing figure");
    const expectedDiagrams = Object.values(entry.diagrams || {}).reduce((n, arr) => n + arr.length, 0);
    const staticDiagrams = all(".w-part .w-diagram");
    check(staticDiagrams.length === expectedDiagrams && staticDiagrams.every(d => d.querySelector("img")?.getAttribute("src")?.endsWith(".svg")), "missing static diagram");
    const extra=all("details[id^=more-]");
    check(extra.length === entry.extra.length,"missing follow-up");
    check(q(".w-end a").href===q("[data-back]").href,"end link lost return address");
    const uses=all(".m-uses > .m-use");
    check(uses.length===entry.uses.length, "expected one card per application");
    check(!q(".m-uses > :not(h2,.m-use),.m-use p:empty"),"detached or empty application block");
    for (const [i,use] of entry.uses.entries()) {
      const url=(use.step?"?step="+use.step:"")+"#"+use.tag;
      const card=uses[i];
      check(card?.querySelector("p a")?.href.endsWith("read/"+url),"wrong application "+url);
      const expected=document.createElement("template");
      expected.innerHTML=use.note[lang];
      check(card?.querySelectorAll(".formula").length===expected.content.querySelectorAll(".formula").length,
        "detached application formula "+url);
      if (card && expected.content.querySelector(".formula")) {
        check(card.lastElementChild.textContent.trim()===expected.content.lastElementChild.textContent.trim(),
          "missing text after application formula "+url);
      }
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
    const formulas = all(".w-part p math, .w-part li math, .w-part .formula math, .w-part .w-caption math, .m-use math");
    check(formulas.every(m=>m.querySelector('annotation[encoding="application/x-tex"]')?.textContent),"missing formula annotations");
    q(".m-library [data-copy]").click();
    check(!window.packet,"copied before confirmation");
    const preview=q(".m-manual textarea").value;
    q("#copy-confirm").click();
    await Promise.resolve();
    const text=window.packet || "";
    check(text && preview===text, "copy differs from preview");
    check(text.split("\n").includes("## "+primary), "primary heading in copy");
    if(!entry.stub)check(text.split("\n").includes("## "+examples), "examples heading in copy");
    for (const display of all(".m-use .formula")) {
      const tex=display.querySelector("annotation").textContent.trim().replace(/\s+/g," ");
      const block="$$"+tex+"$$";
      const start=text.indexOf(block,text.indexOf(lang==="zh"?"## 正文里的用法":"## In the text"));
      check(start>=0, "missing application display in copy");
      const next=display.nextElementSibling;
      if (next?.matches("p") && next.firstChild?.nodeType===Node.TEXT_NODE) {
        const lead=next.firstChild.textContent.trim();
        check(text.slice(start+block.length).trimStart().startsWith(lead), "missing conclusion after display in copy");
      }
    }
    for (const ref of all(".w-references a")) {
      check(text.includes(ref.href), "reference missing from copy " + ref.href);
    }
    check(codes.every(el=>text.includes(el.textContent.replace(/\s+/g," "))),"missing inline code in copy");
    if(slug==="network-effect")check(text.includes(visa),"ticker punctuation in copy");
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
    // A citation can contain a literal dollar amount (e.g. the SEC's $180 Million).
    // Check each formula, including repetitions, with its own delimiters in reading order.
    let formulaCursor=0;
    for(const m of formulas){
      const tex=m.querySelector("annotation")?.textContent.trim().replace(/\s+/g," ");
      const delim=m.getAttribute("display")==="block"?"$$":"$";
      const expected=delim+tex+delim;
      const start=text.indexOf(expected,formulaCursor);
      if(start<0){
        check(false,"missing or misdelimited TeX in copy: "+expected.slice(0,100));
        break;
      }
      formulaCursor=start+expected.length;
    }
    check(entry.locs.every(loc=>text.includes(loc.pdf)),"missing PDF address");
    for (const url of sourcePages) check(text.includes(url+")"), "missing PDF page in copy "+url);
    check([...readings,...passages,...refs].every(path=>text.includes(path)),"missing reading link or reference");
    check(linkSlugs.every(key=>text.includes("/wiki/"+key+"/")),"missing related entry link");
    return {bad, counts:{entries:1,copies:1,links:linkSlugs.length,parts:parts.length,diagrams:figures.length,staticFigures:staticDiagrams.length,followups:extra.length,formulas:formulas.length}};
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
  for (const [slug,entry] of Object.entries(terms)) {
    for (const old of entry.formerSlugs || []) {
      assert.equal(await page.locator("#term-"+old).count(),0,"former slug listed "+old);
      assert.equal(await page.locator("#term-"+slug).count(),1,"merged article missing "+slug);
      // The reader consumes `read` to create its return link, leaving unrelated
      // parameters and the section fragment in the address bar.
      await page.goto(home+old+"/?read=GW3H&bookmark=1#definition");
      await page.waitForURL(home+slug+"/?bookmark=1#definition");
      await page.locator('article[data-entry="'+slug+'"] #definition').waitFor();
      const back = await page.locator(".m-return:visible").getAttribute("href");
      assert.equal(new URL(back,home).hash,"#GW3H","lost link to reading position");
      await page.goto(home);
      await page.locator(".m-filter:visible").waitFor();
    }
  }
  await checkKeys();
  const count=()=>page.locator("[data-count]").innerText().then(Number);
  assert.equal(await count(),Object.keys(terms).length);
  const listed = await page.locator(".m-terms li").evaluateAll(rows=>rows.map(li=>li.id).sort());
  assert.deepEqual(listed,Object.keys(terms).map(id=>"term-"+id).sort());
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
  const lookup = terms["smash-product"] ? "smash-product" : "equalizer";
  const query = terms[lookup].title.en;
  await input.fill(query);
  assert.ok(await count()>0);
  await page.locator("#term-"+lookup+" a").first().click();
  await page.locator(".m-title [data-back]").click();
  await page.waitForURL(url=>url.hash==="#term-"+lookup);
  assert.equal(await page.locator(".m-filter input").inputValue(),query);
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
    ["equalizer","wiki","wiki/equalizer/"],
    ["剩余域","wiki","wiki/residue-field/"],
    ["G6PV","wiki","wiki/affine-scheme/"],
    ["smash product","wiki","wiki/smash-product/"],
    ["Nisnevich","all",lang==="zh"?"wiki/distinguished-square/":"wiki/nisnevich-cover/"],
    ["正则序列","all","wiki/regular-sequence/"],
    ["geometric realization (algebraic functors)","wiki","wiki/geometric-realization-functors/"],
    ["几何实现（单纯对象）","wiki","wiki/geometric-realization-simplicial/"],
    ["杠构造","wiki","wiki/geometric-realization-simplicial/"],
    ["bar construction","wiki","wiki/geometric-realization-simplicial/"],
    ["例外前推","wiki","wiki/exceptional-pushforward/"],
    ["例外拉回","wiki","wiki/exceptional-pullback/"],
    ["筛余极限","wiki","wiki/sifted-colimit/"],
    ["模型结构","wiki","wiki/model-category/"],
    ["无穷范畴","wiki","wiki/category/"],
    ["∞-范畴","wiki","wiki/category/"],
    ["∞-category","wiki","wiki/category/"],
    ["(∞,1)-范畴","wiki","wiki/category/"],
    ["(∞,1)-category","wiki","wiki/category/"],
    ["代数模式","wiki","wiki/algebraic-pattern/"],
    ["Itô 公式","wiki","wiki/ito-lemma/"],
    ["带跳随机过程","wiki","wiki/levy-process/"],
    ["bracket process","wiki","wiki/quadratic-variation/"],
    ["smash product","all","wiki/smash-product/"]
  ]) {
    const params = new URLSearchParams({q:search,lang,kind});
    await page.goto(origin+"/"+lang+"/search/?"+params);
    if (dest.startsWith("wiki/") && !terms[dest.split("/")[1]]) {
      await page.locator("[data-search-page] :is(.search-result,.search-empty)").first().waitFor();
      assert.equal(await page.locator('[data-search-page] a[href*="/'+dest+'"]').count(),0,search);
      continue;
    }
    const hit = page.locator("[data-search-page] .search-result").first();
    assert.equal(await hit.evaluate(el=>el.href),origin+"/"+lang+"/"+dest,search);
    await hit.click();
    await page.waitForURL(origin+"/"+lang+"/"+dest);
    const code = dest.split("#")[1];
    if (code) await page.locator("#"+code).waitFor({state:"visible"});
  }
}
async function main() {
  const selected=[...new Set(process.argv.slice(3).filter(arg=>arg.startsWith("--slug=")).map(arg=>arg.slice(7)))];
  assert(!process.argv.includes("--slug"), "Use --slug=<article-slug>");
  for(const slug of selected) assert(Object.hasOwn(terms,slug), "Unknown Wiki entry: "+slug);
  const allWidths=selected.length>0 || process.argv.includes("--all-widths");
  const list=selected.length ? selected : Object.keys(terms).filter(k=>!sample||terms[k].extra.length||terms[k].other.length||terms[k].diagram||terms[k].exampleLink||terms[k].stub||(terms[k].sources&&terms[k].sources.length));
  const browser=await chromium.launch({executablePath:chrome});
  try {
    // The directory suite is independent of article checks. A focused run
    // validates only the requested manuscripts, including diagrams and export.
    if(!selected.length) for(const lang of ["zh","en"]) {
      const page=await open(browser,390,errors);
      try {await indices(page,lang);} catch(error) {errors.push("index "+lang+" "+error.stack);}
      await page.context().close();
    }
    const batches=[["zh",320],["zh",1150],["en",320],["en",1150]];
    await Promise.all(batches.map(async ([lang,width])=>{
      const page=await open(browser,width,errors);
      for(const [i,slug] of list.entries()){
        if (!allWidths && (i%2===0)!==(width===320)) continue;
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
