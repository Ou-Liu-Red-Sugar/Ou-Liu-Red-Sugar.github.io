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
const fs = require("node:fs");
const readerDir = require("node:path").join(__dirname, "../../content-zh/operations");
const readerTerms = fs.readdirSync(readerDir)
  .filter(name => name.endsWith(".html") && /^part = "entry"$/m.test(fs.readFileSync(readerDir+"/"+name,"utf8")))
  .map(name => "operations-"+name.slice(0,-5));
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
    // A related term can occur inside this article's own name. In particular
    // a browser must not turn 非零化轨迹 into 非[零化轨迹].
    const protectedPhrases = {
      "non-vanishing-locus": {zh:"非零化轨迹", en:"non-vanishing locus"},
      "cartesian-arrow": {zh:"拉回态射"},
      "full-subcategory": {zh:"满子范畴"},
      "higher-category": {zh:"高阶范畴", en:"higher category"}
    };
    const whole = entry.wholeTerms?.[lang] || [];
    check(JSON.stringify(JSON.parse(q(".m-text").dataset.wholeTerms || "[]")) === JSON.stringify(whole),
      "missing whole terms");
    const phrases = new Set(whole);
    if (protectedPhrases[slug]?.[lang]) phrases.add(protectedPhrases[slug][lang]);
    if (slug === "diagram") phrases.add(lang === "zh" ? "指标范畴" : "indexing category");
    if (slug === "full-subcategory") phrases.add(lang === "zh" ? "经典范畴" : "ordinary category");
    // Keep bold paragraph titles intact, even when the same related
    // term can be linked later in the body.
    for (const link of all(".m-text strong a[data-reference]")) {
      const label = link.closest("strong").textContent.trim();
      const plain = "<strong>" + label + "</strong>";
      check(!entry.body.some(part => part[lang]?.includes(plain)), "auto link in bold label " + label);
    }
    for (const phrase of phrases) for (const a of all(".m-text a[data-auto-link]")) {
      const label = a.textContent.toLowerCase();
      const start = phrase.indexOf(label);
      if (start < 0 || phrase===label) continue;
      const before = a.previousSibling?.textContent || "";
      const after = a.nextSibling?.textContent || "";
      check(!(before.toLowerCase().endsWith(phrase.slice(0,start)) &&
        after.toLowerCase().startsWith(phrase.slice(start+label.length))),"link inside "+phrase);
    }
    const path = new URL(q("[data-translate]").href).pathname;
    check(path === "/" + (lang==="zh"?"en":"zh") + "/wiki/" + slug + "/", "paired language " + path);
    check(q('link[rel="canonical"]')?.getAttribute("href") === url, "canonical URL " + q('link[rel="canonical"]')?.getAttribute("href"));
    const parts = all(".m-text .w-part");
    // Check for missing headings as well as the appearance of those
    // that were detected. The period can be inside the last math atom.
    for (const bold of all(".m-text p > strong:first-child")) {
      const remaining = bold.parentElement.textContent.trimStart().slice(bold.textContent.length).trim();
      check(!bold.textContent.endsWith(".") || !remaining, "unmarked paragraph heading " + bold.textContent);
    }
    for (const head of all(".m-text .w-subhead")) {
      check(head.matches('p > [role=heading]:first-child') && head.textContent.endsWith("."),
        "invalid paragraph heading");
      const style = getComputedStyle(head), paragraph = head.parentElement;
      const bodyStyle = getComputedStyle(paragraph), em = parseFloat(bodyStyle.fontSize);
      check(style.display === "block" && parseFloat(style.fontSize) > em,
        "paragraph heading should stand on its own line");
      const previous = paragraph.previousElementSibling;
      const gap = parseFloat(bodyStyle.marginBlockStart);
      if (previous?.matches("p,.formula,.w-diagrams,.w-list,.w-def")) {
        check(gap > em && gap > parseFloat(style.marginBlockEnd),
          "not enough space before " + head.textContent);
      } else if (!previous || previous.matches("summary")) {
        check(gap < em, "extra space before the first heading " + head.textContent);
      }
    }
    const revenue = slug === "revenue-recognition" && entry.extra.length === 15;
    const labels = entry.cat === "financial-accounting" && entry.body.slice(1).map(item=>item[lang].match(/^<p><strong>([^<>]+)[.]<\/strong><\/p>/)?.[1]);
    const business = labels && labels.length===4 && labels.every(Boolean);
    const inEdition = el => !el.closest("[data-edition] [hidden]");
    const selection = q("#rc-version");
    const hasIntro = !!entry.body[0][lang];
    check(hasIntro || (entry.domain === "math" && !entry.stub), "missing introduction");
    check(!!q("#intro") === hasIntro, "unexpected introduction layout");
    const expectedParts = revenue ? "intro/definition/properties/connections/further" : (hasIntro ? "intro/" : "") +
      "definition" + (entry.characterization ? "/characterization" : "") +
      (entry.stub ? "" : "/example/properties/connections");
    const custom = entry.sectionHeadings?.[lang] || {};
    const primary = revenue ? (lang==="zh" ? "年末收入" : "Year-end revenue") : custom[1] || entry.primaryHeading?.[lang] || (lang==="zh" ? "定义" : "Definition");
    if(business){
      check(q(".m-text>[data-statements]") && !q(".w-jumps"),"accounting sections");
      for(const [i,id] of ["definition","example","properties","connections"].entries()){
        const name=document.createElement("div");
        name.innerHTML=labels[i];
        check(q("#"+id+" > h2")?.textContent.trim()===name.textContent,"accounting heading "+id);
      }
      for(const control of all(".rc-prompts button")){
        const el = document.getElementById(control.getAttribute("aria-controls"));
        check(el?.matches("details") && el.parentElement===control.closest(".w-part"),"misplaced supplement control");
      }
    }else if(revenue){
      check(q("#definition [data-edition-title]")?.textContent.trim() === primary,"year-end heading");
      check(q(".w-nav-tools #rc-version")?.options.length===4 && !q(".w-jumps"),"jurisdiction toolbar");
      check(q("#example [data-dec]") && q("#example [data-owed]"),"year-end statements");
      check(all("[data-ask]").length===10 && all("[data-ask]").every(b=>document.getElementById(b.getAttribute("aria-controls"))?.matches("details")),"follow-up controls");
    }else{
      check(q('#definition > h2')?.textContent.trim() === primary, "primary section heading");
      check(q('.w-jumps a[href="#definition"]')?.textContent.trim() === primary, "primary section link");
    }
    const definitions = entry.definitions || [];
    const cards = all("#definition .w-named");
    const jumps = all("#definition .w-definition-links a");
    check(cards.length === definitions.length && jumps.length === cards.length, "definition count");
    for (const [i,d] of definitions.entries()) {
      check(cards[i]?.id === d.id && cards[i]?.querySelector(":scope > h3")?.textContent === d[lang] &&
        cards[i].querySelector(":scope > div")?.textContent.trim(), "definition block "+d.id);
      check(jumps[i]?.hash === "#"+d.id && jumps[i]?.textContent === d[lang] &&
        all("#"+d.id).length === 1, "definition jump "+d.id);
    }
    const examples = custom[2] || (lang==="zh" ? "例子" : "Examples");
    for(const [slot,label] of Object.entries(custom)){
      const id = ["intro","definition","example","properties","connections"][slot];
      check(q("#"+id+" > h2")?.textContent.trim() === label, "custom heading "+id);
      const link = q('.w-jumps a[href="#'+id+'"]');
      check(link?.textContent.trim() === label, "custom jump "+id);
      check(link && link.getBoundingClientRect().right <= innerWidth+1, "offscreen jump "+id);
    }
    if(!entry.stub&&!revenue&&!business){
      check(q("#example > h2")?.textContent.trim() === examples, "examples heading");
      check(q('.w-jumps a[href="#example"]')?.textContent.trim() === examples, "examples link");
    }
    check(!!q('.w-jumps a[href="#characterization"]') === !!entry.characterization, "characterization link");
    check(all("#characterization .w-diagram").length === (entry.diagrams?.characterization?.length || 0), "characterization diagrams");
    check(q((revenue||business)?".m-text > .w-accounting > :first-child":".m-text > :first-child")?.id === (hasIntro ? "intro" : "definition"), "first block");
    check(all("#intro .w-diagram").length === (entry.diagrams?.["0"]?.length || 0), "introduction diagrams");
    check(parts.map(p=>p.id).join("/") === expectedParts,"reading order");
    for (const [id,slot] of [["intro","0"],["definition","1"],["characterization","characterization"],["example","2"],["properties","3"],["connections","4"]]) {
      const section = slot==="characterization" ? entry.characterization : entry.body[Number(slot)];
      const segments = section?.[lang].split("<!--wiki-diagram-->") || [];
      if (segments.length<3) continue;
      const expected = entry.diagrams[slot].map(item=>item.svg[lang]);
      const groups = all("#"+id+" > div > .w-diagrams, #"+id+" > div > .w-named > div > .w-diagrams");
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
    // Expand each accessible version before measuring its typography. The
    // clipboard must contain only the version that is currently selected.
    if(revenue){
      const hiddenSymbols = new Set(all(".m-text code.w-symbol"));
      for(const basis of ["us","hk","ifrs","cn"]){
        selection.value=basis;
        selection.dispatchEvent(new Event("change",{bubbles:true}));
        for(const d of all("details.m-aside").filter(inEdition))d.open=true;
        const us=basis==="us";
        check(q("[data-dec]").textContent===(us?"800":"750") && q("[data-owed]").textContent===(us?"200":"250"),"year-end amounts "+basis);
        check(q(".rc-rule:not([hidden])")?.dataset.standard===basis,"policy "+basis);
        check(q("#properties [data-mode]:not([hidden]) img")?.alt.includes(us?"800":"750"),"chart "+basis);
        check(q("#more-3").hidden===(basis!=="hk"),"Hong Kong eligibility "+basis);
        for (const ticker of all(".m-text code.w-symbol").filter(inEdition)){
          check(ticker.getClientRects().length===1,"split symbol "+ticker.textContent);
          hiddenSymbols.delete(ticker);
        }
        overflow();
        if(us){
          q('input[value="separate"]').click();
          check(q("[data-dec]").textContent==="750" && q("[data-owed]").textContent==="250","separate service");
          check(q("#properties [data-mode]:not([hidden]) img")?.alt.includes("750"),"separate chart");
          q('input[value="fulfill"]').click();
        }
        for(const d of all("details.m-aside"))d.open=false;
      }
      check(!hiddenSymbols.size,"unreachable codes");
    }
    if(business){
      const basis=selection?.value;
      const seen=new Set();
      for(const value of selection?[...selection.options].map(o=>o.value):[""]){
        if(selection){
          selection.value=value;
          selection.dispatchEvent(new Event("change",{bubbles:true}));
          check(q(".rc-variant:not([hidden])")?.dataset.standard===value,"regional guidance "+value);
        }
        for(const d of all("details.m-aside").filter(inEdition))d.open=true;
        for(const c of all(".m-text code.w-symbol").filter(inEdition)){
          check(c.getClientRects().length===1,"split symbol "+c.textContent);
          seen.add(c);
        }
        overflow();
        for(const d of all("details.m-aside"))d.open=false;
      }
      check(seen.size===all(".m-text code.w-symbol").length,"inaccessible symbols");
      if(selection){
        selection.value=basis;
        selection.dispatchEvent(new Event("change",{bubbles:true}));
      }
    }
    const codes = all(".m-text code").filter(inEdition);
    check(!/`[^`\n]+`/.test(q(".m-text").innerText),"unrendered inline code");
    check(codes.every(el=>!el.children.length && el.textContent.trim()),"nonliteral code span");
    for (const ticker of all(".w-part code.w-symbol")) {
      if((revenue||business) && (!inEdition(ticker)||ticker.closest("details:not([open])")))continue;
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
    // Distinct fragments of the same note must be distinguishable before clicking.
    const noteLabels = new Map();
    for (const link of all('.m-sources .m-cite a[href*="/notes/"]')) {
      const href = link.getAttribute("href");
      if (!href.includes("#")) continue;
      const [base] = href.split("#");
      const label = link.textContent.trim().replace(/\s+/g, " ");
      check(!label.includes("$"), "unrendered math in note label "+href);
      const authored = (entry.sources || []).find(s=>s.url[lang]===href);
      if (authored) check(label===authored.label[lang], "wrong section label "+href);
      if (!noteLabels.has(base)) noteLabels.set(base,new Set());
      const labels = noteLabels.get(base);
      check(label && !labels.has(label), "missing or repeated note label "+href);
      labels.add(label);
    }
    check(hrefs("[data-book-passage]") === passages.join(" "),"book passage targets");
    const linkSlugs = all("[data-next]").map(a=>a.pathname.split("/").at(-2));
    check([...entry.related,...entry.other].every(key=>linkSlugs.includes(key)),"related or other sense missing");
    check(new Set(linkSlugs).size === linkSlugs.length,"duplicate links");
    for(const a of all(".m-text [data-reference]")){
      const matches=all("template[data-ref='"+a.dataset.reference+"']");
      check(matches.length===1,"expected one in-place preview for "+a.dataset.reference);
      if(matches.length && a.dataset.reference.startsWith("wiki-")){
        const preview=matches[0].content, label=a.textContent.trim().toLowerCase();
        const title=preview.querySelector("[data-reference-title]")?.textContent.trim().toLowerCase();
        const target=Array.from(preview.querySelectorAll("[data-definition]")).find(block=>
          block.querySelector("h3")?.textContent.trim().toLowerCase()===label);
        const expected=target && label!==title ? "#"+target.dataset.definition : "";
        check(a.hash===expected,"inline definition link "+label+" expected "+expected);
      }
    }
    const figures=all(".w-part figure");
    check(figures.length === Number(!!entry.diagram) && figures.every(f=>!f.hidden), "missing figure");
    const expectedDiagrams = Object.values(entry.diagrams || {}).reduce((n, arr) => n + arr.length, 0);
    const staticDiagrams = all(".w-part .w-diagram");
    const visibleDiagrams = staticDiagrams.filter(inEdition);
    check(staticDiagrams.length === expectedDiagrams && staticDiagrams.every(d => d.querySelector("img")?.getAttribute("src")?.endsWith(".svg")), "missing static diagram");
    const extra=all(revenue ? ".m-text [id^=more-]:not(#more-10),.m-text #on-arrival" : business ? ".m-text [id^=more-]" : "details[id^=more-]");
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
    for(const el of all("details.m-aside").filter(inEdition)) el.querySelector("summary").click();
    if(extra.length || figures.length) {await settle(); overflow();}
    const formulas = all(".m-text p math, .m-text li math, .m-text .formula math, .m-text .w-caption math, .m-use math").filter(inEdition);
    check(formulas.every(m=>m.querySelector('annotation[encoding="application/x-tex"]')?.textContent),"missing formula annotations");
    q(".m-library [data-copy]").click();
    check(!window.packet,"copied before confirmation");
    const preview=q(".m-manual textarea").value;
    q("#copy-confirm").click();
    await Promise.resolve();
    const text=window.packet || "";
    const notice = q("[data-agent-note]")?.dataset.agentNote;
    check(notice && text.split("\n")[2] === "> " + notice,"author note missing from copy");
    check(text && preview===text, "copy differs from preview");
    for(const label of Object.values(custom))check(text.split("\n").includes("## "+label),"custom heading in copy");
    if(business){
      for(const h of all(".m-text .w-part>h2"))check(text.includes("## "+h.textContent.trim()),"missing accounting section in copy");
      for(const el of all(".rc-variant")){
        const name=el.querySelector("h3").textContent;
        check(text.includes("### "+name)===inEdition(el),"incorrect regional copy "+name);
      }
    }else if(revenue){
      check(text.split("\n").includes("## "+primary+" · "+selection.selectedOptions[0].textContent),"jurisdiction in copy");
      check(text.includes("basis=cn") && !text.includes(entry.extra[2].title[lang]),"extraneous version");
    }else{
      check(text.split("\n").includes("## "+primary), "primary heading in copy");
      if(!entry.stub)check(text.split("\n").includes("## "+examples), "examples heading in copy");
    }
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
    for(const d of definitions)check(text.includes("### "+d[lang]) && text.includes(url+"#"+d.id),
      "definition missing in copy "+d.id);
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
      const code = visibleDiagrams.map(d=>d.dataset.tex);
      const payload = q(".m-manual textarea");
      check(!includeTex.checked && code.every(t=>t && !text.includes(t)), "unexpected drawing code");
      check(staticDiagrams.every(d=>text.includes(d.querySelector("img").src)===inEdition(d)), "wrong diagram link");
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
  const keys = [...Object.keys(terms),...readerTerms];
  assert.equal(await count(),keys.length);
  const listed = await page.locator(".m-terms li").evaluateAll(rows=>rows.map(li=>li.id).sort());
  assert.deepEqual(listed,keys.map(id=>"term-"+id).sort());
  const domains = new Map(index.domains.map(dom => [dom.key,dom.count]));
  domains.set("business",(domains.get("business")||0)+readerTerms.length);
  for (const [domain,expected] of domains) {
    await page.locator("[name=domain]").selectOption(domain);
    assert.equal(await count(),expected,domain);
  }
  await page.locator("[name=collection]").selectOption("operations");
  assert.equal(await count(),readerTerms.length,"operations reader");
  for (const [abbr,slug] of [["MRP","mrp"],["MOQ","moq"],["RFQ","rfq"],["BOM","bom"]]) {
    await page.locator(".m-filter input").fill(abbr);
    const link=page.locator("#term-operations-"+slug+" a");
    assert(await link.isVisible(),abbr);
    assert.equal(await link.getAttribute("href"),"/zh/operations/"+slug+"/" + (lang==="en"?"#def":""));
  }
  await page.locator("[data-reset]").click();
  for (const field of index.fields) {
    await page.locator("[name=topic]").selectOption(field.key);
    assert.equal(await count(),field.items.length,field.key);
  }
  await page.locator("[data-reset]").click();
  const input = page.locator(".m-filter input");
  if(terms.inventory?.cases?.some(([,code])=>code==="CAT")){
    for (const [query,slug,shown] of [
      ["CAT","inventory",true],["CAT","category",false],["cat","category",true],
      ["FAST","inventory",true],["FAST","working-capital",true],
      ["FAST","switching-cost",true],
      ["AMD","free-cash-flow",true],["COKE","net-debt",true],["COKE","cokernel",false]
    ]){
      if(!terms[slug]) continue;
      await input.fill(query);
      assert.equal(await page.locator("#term-"+slug).isVisible(),shown,query+" "+slug);
    }
    const target = page.locator("#term-inventory a");
    for(const query of ["FAST","Fastenal","Fast",""]){
      await input.fill(query);
      const fragment=(query==="FAST" || query==="Fastenal") ? "#more-1" : "";
      assert.equal(await target.getAttribute("href"),"/"+lang+"/wiki/inventory/"+fragment);
    }
  }
  const grant = terms["share-dilution"]?.cases?.find(([,code])=>code==="AMZN");
  if(grant){
    assert.equal(grant[0],"Amazon.com, Inc.");
    const link=page.locator("#term-share-dilution a");
    for(const q of ["Amazon.com",grant[0],"AMZN"]){
      await input.fill(q);
      assert(await link.isVisible());
      assert.equal(await link.getAttribute("href"),"/"+lang+"/wiki/share-dilution/#"+grant[2]);
    }
    await input.fill("");
  }
  const brewer = terms["operating-leverage"]?.cases?.find(([,code])=>code==="600132");
  if (brewer) {
    const link=page.locator("#term-operating-leverage a");
    for (const query of ["重庆啤酒","Chongqing Brewery","600132"]) {
      await input.fill(query);
      assert(await link.isVisible(),query);
      assert.equal(await link.getAttribute("href"),"/"+lang+"/wiki/operating-leverage/#"+brewer[2]);
    }
    await input.fill("");
  }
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
  const lease = terms["lease-accounting"]?.cases?.find(([,code])=>code==="MSFT");
  if (lease) {
    // Hold back full text to check the fast directory, then its replacement.
    const rows = page.locator("[data-search-page] .search-result");
    const links = () => rows.evaluateAll(list=>list.map(a=>new URL(a.href).pathname + new URL(a.href).hash));
    const expected = Object.entries(terms).flatMap(([slug,term])=>
      (term.cases||[]).filter(([,code])=>code==="MSFT").map(([,code,part])=>
        "/"+lang+"/wiki/"+slug+"/"+(part?"#"+part:"")));
    let release;
    const waiting = new Promise(resolve=>{release=resolve;});
    const pattern="**/notebook/search.json";
    const hold=async route=>{await waiting;await route.fallback();};
    await page.route(pattern,hold);
    let initial;
    try {
      const params = new URLSearchParams({q:"MSFT",lang,kind:"wiki"});
      await page.goto(origin+"/"+lang+"/search/?"+params,{waitUntil:"domcontentloaded"});
      await rows.first().waitFor();
      initial=await links();
      for (const link of expected) assert(initial.includes(link),"title search lost "+link);
    } finally {
      release();
    }
    await page.waitForFunction(()=>/找到|[0-9]+ results?/.test(document.querySelector("[data-search-status]")?.textContent));
    await page.unroute(pattern,hold);
    assert.deepEqual((await links()).sort(),initial.sort(),"company results changed on full index load");
  }
  const segalTarget = terms["segal-condition"] ? "wiki/segal-condition/" : "wiki/complete-segal-anima/#def-segal";
  for (const [search,kind,dest] of [
    ["G7QF","all","notes/anima-of-geometry/read/#G7QF"],
    ["#g1pt","all","notes/anima-of-geometry/read/#G1PT"],
    ["Tag "+indexOnly,"all","notes/anima-of-geometry/tags/#"+indexOnly],
    ["ROIC","all","wiki/roic/"],
    ["DCF","all","wiki/discounted-cash-flow/"],
    ["MSFT","wiki","wiki/lease-accounting/"+(lease?.[2]?"#"+lease[2]:"")],
    ...(brewer?["重庆啤酒","Chongqing Brewery","600132"].map(q=>
      [q,"wiki","wiki/operating-leverage/#"+brewer[2]]):[]),
    ["equalizer","wiki","wiki/equalizer/"],
    ["Abel 范畴","wiki","wiki/abelian-category/"],
    ["Abel 群-范畴","wiki","wiki/abelian-category/#def-preadditive"],
    ["additive category","wiki","wiki/abelian-category/#def-additive"],
    ["充实预范畴","wiki","wiki/enriched-category/#def-enriched-precategory"],
    ["Segal condition","wiki",segalTarget],
    ["Segal 条件","wiki",segalTarget],
    ["Rezk 完备条件","wiki","wiki/complete-segal-anima/#def-rezk"],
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
    ["局部鞅","wiki","wiki/martingale/#def-local-martingale"],
    ["local martingale","wiki","wiki/martingale/#def-local-martingale"],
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
