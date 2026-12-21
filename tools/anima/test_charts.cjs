/* A chart contraction must stay readable between presets on mobile WebKit. */
const assert=require("node:assert/strict");
const {chromium,webkit}=require("playwright-core");
const {open,origin,chrome}=require("./test_reader.cjs");
async function test(wk) {
  const browser=wk?await webkit.launch():await chromium.launch({executablePath:chrome});
  const errors=[];
  try{
    for(const [lang,width] of [["zh",393],["zh",320],["en",360],["zh",1280]]){
      const p=await open(browser,width,errors);
      await p.goto(origin+"/"+lang+"/notes/anima-of-geometry/read/?step=2&diagram=contract.0.4#G7QF");
      await p.waitForSelector('[data-geometry=contract] .chart-comparison svg');
      await p.evaluate(()=>document.fonts.ready);
      const result=await p.evaluate(()=>{
        const f=document.querySelector("[data-geometry=contract]");
        const s=f.querySelector("input");
        const rect=el=>el.getBoundingClientRect();
        const bad=new Set();
        let count=0;
        for(let k=0;k<3;k++){
          f.querySelectorAll("[data-geo-case]")[k].click();
          for(let n=0;n<=20;n++){
            s.value=n;
            s.dispatchEvent(new Event("input",{bubbles:true}));
            count++;
            const plot=rect(f.querySelector("svg")),legend=rect(f.querySelector(".chart-keyset"));
            if(plot.right>=legend.left)bad.add("plot overlaps legend");
            const entries=[...f.querySelectorAll(".chart-key,.chart-coord,.chart-guide,.chart-test")];
            let bottom=0;
            for(const el of entries){
              const r=rect(el);
              if(r.top<bottom-1||r.right>rect(f).right+1||el.scrollWidth>el.clientWidth+1)bad.add(el.className+" overflow");
              bottom=r.bottom;
            }
            for(const text of f.querySelectorAll("svg text")){
              const r=rect(text);
              if(r.left<plot.left-1||r.right>plot.right+1||r.top<plot.top-1||r.bottom>plot.bottom+1)bad.add("clipping "+text.textContent);
            }
            const equal=n===20||!n||k===2;
            if(equal!==!!f.querySelector(".chart-test.agrees"))bad.add("wrong comparison");
            const product=(1+n/20*([-1,4,1][k]-1))*(1+n/20*([-1,.25,1][k]-1));
            const val=+f.querySelector(".chart-test math").textContent.split("=")[1].split("≠")[0];
            if(!Number.isFinite(val)||Math.abs(val-product)>1e-10)bad.add("product mismatch");
          }
        }
        return {count,bad:[...bad]};
      });
      console.log(wk?"WebKit":"Chrome",width,lang,result.count,result.bad);
      assert.deepEqual(result.bad,[]);
      await p.context().close();
    }
  }finally{await browser.close();}
  assert.deepEqual(errors,[]);
}
test(false).then(()=>test(true)).catch(e=>{console.error(e);process.exitCode=1});
