/* Measure the actual rendered pages, with fonts loaded. Record individual
   expression widths to distinguish formula overflow from page overflow. */
const {open,origin,chrome}=require("./test_reader.cjs");
const {chromium,webkit}=require("playwright-core");
const assert=require("node:assert/strict"),fs=require("node:fs");
const book=require("../../data/anima/books.json");
const widths=process.env.WIDTHS?.split(",").map(Number)||[375,695,1280];
const wk=process.argv.includes("--webkit");
const cap=Number(process.env.LIMIT||1000);
const pre="/zh/notes/anima-of-geometry/";
const cases=["i/","ii/","",...Object.values(book.pages).map(d=>d.url.slice(pre.length)),...["G7TH","G7QF","G2RX","G5CZ","G9RK","GP5X","G4NW","G1PT","G6VK","GMYE","GHSV","GEGL","GD3V","GKZY","GQHM"].map(t=>"tag/"+t+"/")].slice(0,cap);
const log=process.env.ANIMA_LOG;
const errors=[],failures=[],results={};
async function inspect(p,path,width){
  if(p.viewportSize().width!==width)await p.setViewportSize({width,height:844});
  return p.evaluate(async()=>{
    await document.fonts.ready;
    // On WebKit, the ResizeObserver runs after the first frame. The reader
    // measures and applies the new formula layout in the following frames.
    for(let i=0;i<4;i++)await new Promise(done=>requestAnimationFrame(done));
    const q=s=>[...document.querySelectorAll(s)];
    const body=document.documentElement,over=body.scrollWidth-body.clientWidth;
    const area=e=>e.getBoundingClientRect();
    const visible=e=>area(e).height&&area(e).width;
    const missing=q("article.b-text .formula").filter(e=>{
      if(e.closest("[hidden],details:not([open])"))return false;
      return area(e).width<2||area(e).height<2||!e.querySelector("math")||!visible(e.querySelector("math"));
    }).map(el=>el.closest("[id]")?.id);
    const wide=q("article.b-text .formula,article.b-text .line-math,article.b-text .a-atom.w-wide,article.b-text .b-table").filter(el=>visible(el)&&el.scrollWidth>el.clientWidth+2);
    const samples=wide.map(e=>[e.className,e.clientWidth,e.scrollWidth,e.querySelector("annotation")?.textContent.slice(0,340)]);
    const exceeds=q("article.b-text :is(math,figure,img,p,li,.b-proof,.b-title,details,svg),.b-top>*,.a-switch button,.b-cover>:is(header,nav,section),.b-crumbs a").filter(el=>{
      if(!visible(el)||el.closest(".w-wide,.b-table,.geo,.formula"))return false;
      const rect=area(el);return rect.right>body.clientWidth+2||rect.left< -2;
    }).slice(0,8).map(e=>[e.localName,e.className?.baseVal||e.className,Math.round(area(e).right-body.clientWidth),e.textContent.slice(0,60)]);
    const bad=q("article.b-text img").filter(el=>el.complete&&!el.naturalWidth).map(e=>e.src);
    const cut=q("article.b-text .formula, .a-grades, .b-argument").filter(el=>visible(el)&&getComputedStyle(el).overflowY!=="visible"&&el.scrollHeight>el.clientHeight+6).slice(0,5).map(el=>[el.className,el.scrollHeight-el.clientHeight]);
    const toolbar=document.querySelector(".b-top");
    const last=toolbar?.lastElementChild;
    const doubled=q(".line-math .line-math,.a-atom .line-math,.line-math .a-atom").length;
    const numbered=q(".b-equation[data-tag]").filter(visible).length;
    return {over,exceeds,cut,bad,missing,doubled,numbered,math:samples,brokenToolbar:last&&visible(last)?area(last).bottom>area(toolbar).bottom+2:false,
        displays:q(".b-text .formula").filter(visible).length,reflows:q(".b-text .a-equations").filter(visible).length};
  });
}
async function main(){
  const browser=wk?await webkit.launch():await chromium.launch({executablePath:chrome});
  try{
    const queue=[...cases];
    const workers=Array.from({length:wk?2:3},async()=>{
      const p=await open(browser,widths[0],errors);
      p.setDefaultTimeout(16000);
      p.on("console",m=>{if(m.type()==="error")errors.push(m.text().slice(0,165));});
      while(queue.length){
        const path=queue.shift();
        const attributeError=e=>console.log("Browser error at",path,e.message.slice(0,100));
        p.on("pageerror",attributeError);
        try{
          await p.goto(origin+pre+path);
          for(const width of widths){
            const r=await inspect(p,path,width);
            (results[width]??={})[path]=r;
            if(r.doubled||r.over>1||r.bad.length||r.exceeds.length||r.brokenToolbar||r.missing.length)failures.push([path,width,r.over,r.exceeds.slice(0,1),r.bad.slice(0,1),r.missing.slice(0,4),r.doubled]);
          }
        }catch(e){errors.push([path,e.message.slice(0,180)]);}finally{p.off("pageerror",attributeError);}
      }
      await p.context().close();
    });
    await Promise.all(workers);
    if(log)fs.writeFileSync(log,JSON.stringify({results,failures,errors}));
    for(const w of widths){
      const rec=Object.values(results[w]);
      console.log(wk?"WebKit":"Chromium",w,"pages",rec.length,"numbered",rec.reduce((s,r)=>s+r.numbered,0),"display",rec.reduce((s,r)=>s+r.displays,0),"wrapped",rec.reduce((s,r)=>s+r.reflows,0),"wide",rec.reduce((s,r)=>s+r.math.length,0),"cut",rec.reduce((s,r)=>s+r.cut.length,0));
    }
    console.log("errors",errors.length,errors.slice(0,3),"overflow",failures.length,failures.slice(0,5));
    assert.equal(errors.length+failures.length,0);
  }finally{await browser.close();}
}
main().catch(e=>{console.error(e.message);process.exitCode=1;});
