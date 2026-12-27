// node tools/anima/test_wiki_formulas.cjs <Hugo output> [--webkit]
const assert=require("node:assert/strict");
const {open,origin,chrome}=require("./test_reader.cjs");
const {chromium,webkit}=require("playwright-core");
const terms=require("../../data/anima/terms.json");
const wk=process.argv.includes("--webkit"),errors=[];
const focus=["filtration-and-stopping-time","credit-spread-and-repo-funding","invested-capital","free-cash-flow",
  "enterprise-value-bridge","three-statement-linkage","working-capital",
  "valuation-multiples-and-implied-expectations","double-entry-bookkeeping","unit-economics"].filter(slug=>Object.hasOwn(terms,slug));
const cases=process.argv.includes("--all-finance")?
  [...new Set([...focus,...Object.keys(terms).filter(k=>terms[k].domain!=="math"&&!terms[k].stub)])]:focus;

async function settle(page){
  await page.evaluate(async()=>{
    await document.fonts.ready;
    for(let i=0;i<4;i++)await new Promise(resolve=>requestAnimationFrame(resolve));
  });
}
async function check(page,slug,lang){
  await page.goto(origin+"/"+lang+"/wiki/"+slug+"/");
  const {body,characterization,extra}=terms[slug];
  const sections=body.slice();
  if(characterization)sections.splice(2,0,characterization);
  const html=parts=>parts.map(b=>b[lang]).join("");
  // Regional accounting examples are rendered in place. Check them against
  // the corresponding supplements, separately from the main article.
  const expected=await page.evaluate(({main,variants})=>{
    const parse=source=>{
      const fragment=document.createElement("template");
      fragment.innerHTML=source;
      return [...fragment.content.querySelectorAll("math")].map(m=>[
        m.querySelector("annotation").textContent,
        m.querySelector("semantics").firstElementChild.textContent.replace(/\s/g,""),
        !!m.querySelector("mtable")
      ]);
    };
    const groups={"":parse(main)};
    for(const node of document.querySelectorAll('.w-part .rc-variant[id^="more-"]')){
      groups[node.id]=parse(variants[Number(node.id.slice(5))-1]);
    }
    return groups;
  },{main:html(sections),variants:extra.map(part=>html(part.body))});
  for(const width of [1150,320,390,1150]){
    await page.setViewportSize({width,height:844});
    await settle(page);
    const problems=await page.evaluate(({expected,slug})=>{
      const problems=[];
      const root=document.querySelector(".m-text");
      if(document.documentElement.scrollWidth>innerWidth+1)problems.push("page overflows");
      const scope=slug==="filtration-and-stopping-time"?root.querySelector("#definition"):root;
      for(const el of scope.querySelectorAll(".formula,.line-math,.m-atom")){
        if(el.matches(".w-wide")||el.clientWidth&&el.scrollWidth>el.clientWidth+1)
          problems.push("line overflows: "+el.querySelector("annotation")?.textContent);
      }
      const nodes=[...root.querySelectorAll(".w-part math")].filter(m=>!m.closest("figure,.w-caption,details"));
      const seen=new Map(Object.keys(expected).map(key=>[key,0]));
      for(const m of nodes){
        const id=m.closest('.rc-variant[id^="more-"]')?.id || "";
        const i=seen.get(id),original=expected[id]?.[i];
        seen.set(id,i+1);
        if(m.querySelectorAll("annotation").length!==1||
            m.querySelector("annotation")?.textContent!==original?.[0]||
            m.querySelector("semantics")?.firstElementChild.textContent.replace(/\s/g,"")!==original?.[1])
          problems.push("math or TeX changed: "+id+" "+i);
        if(slug==="free-cash-flow"&&innerWidth===1150&&!!m.querySelector("mtable")!==original?.[2])
          problems.push("did not restore original layout: "+i);
      }
      for(const [id,total] of seen)if(total!==expected[id]?.length)problems.push("formula count "+id);
      if(slug==="credit-spread-and-repo-funding"){
        const formula=nodes.find(m=>m.querySelector("annotation").textContent==="0<h<1");
        const span=formula?.closest(".m-atom");
        if(!span||!/[（(]$/.test(span.firstChild.textContent)||!/^([）)])/.test(span.lastChild.textContent)
            ||span.getClientRects().length!==1)problems.push("stranded parentheses");
      }
      if(slug==="working-capital"&&innerWidth===390){
        const nwc=root.querySelector("#definition .formula");
        const formula=nwc?.querySelector("annotation")?.textContent;
        if(formula!=="\\mathrm{NWC}_{\\mathrm{op}}=A-L."||nwc.querySelector("mtable"))
          problems.push("short operating NWC identity should fit on one line");
      }
      if(slug==="three-statement-linkage"&&[...root.querySelectorAll("munder>mo")].some(
        m=>m.textContent==="⏟"&&m.parentElement.getAttribute("accentunder")!=="true"))problems.push("short brace");
      return problems;
    },{expected,slug});
    assert.deepEqual(problems,[],[lang,slug,width,...problems].join(" "));
  }
}
(async()=>{
  const browser=wk?await webkit.launch():await chromium.launch({executablePath:chrome});
  try{
    await Promise.all(["zh","en"].map(async lang=>{
      const page=await open(browser,1150,errors);
      for(const slug of cases)await check(page,slug,lang);
    }));
    assert.deepEqual(errors,[]);
    console.log(wk?"WebKit":"Chromium",cases.length,"bilingual Wiki entries, responsive layout, punctuation and TeX");
  }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
