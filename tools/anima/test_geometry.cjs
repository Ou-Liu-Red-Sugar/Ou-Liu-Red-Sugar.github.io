/* Measure painted art and labels in the production readers, on both engines. */
const assert=require("node:assert/strict");
const {chromium,webkit}=require("playwright-core");
const {open,origin,chrome}=require("./test_reader.cjs");
const samples="projective residues descent blowup square radial fiber parallel bridges contract solutions twists tangents".split(" ");
async function suite(wk) {
  const b=wk?await webkit.launch():await chromium.launch({executablePath:chrome});
  const errors=[];
  try{
    for(const [lang,width] of [["zh",393],["zh",320],["en",360],["zh",1280]]){
      const p=await open(b,width,errors);
      await p.goto(origin+"/"+lang+"/notes/anima-of-geometry/read/#G7QF");
      await p.waitForSelector(".anima");
      const result=await p.evaluate(async ({samples,lang})=>{
        const {mountGeometry}=await import("/notebook/geometry-lab.js");
        const test=document.createElement("article");
        test.style.width="100%";
        for(const name of ["geo-state","click","input"])test.addEventListener(name,e=>e.stopPropagation());
        const reader=document.querySelector(".anima .a-reader");
        reader.prepend(test);
        test.innerHTML=samples.map(k=>'<figure class="geo" data-geometry="'+k+'" hidden></figure>').join("");
        mountGeometry(test,(zh,en)=>lang==="zh"?zh:en);
        await document.fonts.ready;
        await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));
        const bad=new Set(),box=e=>e.getBoundingClientRect(),all=(f,s)=>Array.from(f.querySelectorAll(s));
        let count=0,labels=0;
        const collision=(a,b)=>Math.min(a.right,b.right)-Math.max(a.left,b.left)>2&&Math.min(a.bottom,b.bottom)-Math.max(a.top,b.top)>2;
        for(const f of test.querySelectorAll("figure")){
          const k=f.dataset.geometry;
          if(f.hidden||!f.dataset.caption){bad.add(k+" did not load");continue;}
          function check(){
            count++;
            if(f.scrollWidth>f.clientWidth+2)bad.add(k+" overflow "+(f.scrollWidth-f.clientWidth));
            for(const svg of all(f,"svg")){
              if(!box(svg).width)continue;
              if(svg.querySelector("foreignObject"))bad.add(k+" HTML inside SVG");
              const texts=all(svg,"text").filter(x=>box(x).width);
              const plot=box(svg);
              const drawn=texts.map(el=>({r:box(el),t:el.textContent.trim()}));
              for(let i=0;i<drawn.length;i++){
                const {r,t}=drawn[i];labels++;
                if(r.left<plot.left-3||r.top<plot.top-3||r.right>plot.right+3||r.bottom>plot.bottom+3)
                  bad.add(k+" outside "+t);
                for(const {r:s,t:u} of drawn.slice(i+1))if(collision(r,s))bad.add(k+" overlap "+t+" / "+u);
              }
            }
            const parts=all(f,".radial-views,.radial-formula,.radial-parameters,.geo-art>svg,.geo-sliders,figcaption").filter(el=>box(el).width);
            for(let j=0;j<parts.length;j++)for(const b of parts.slice(j+1))if(collision(box(parts[j]),box(b)))bad.add(k+" blocks overlap");
          }
          check();
          for(const btn of all(f,"button[data-geo-case],button[data-pick],button[data-ask]")){
            if(btn.disabled)continue;
            btn.click();check();
            if(!btn.hasAttribute("data-geo-case"))continue;
            for(const slider of all(f,"input[type=range]")){
              if(slider.disabled)continue;
              const lo=+slider.min,hi=+slider.max,old=slider.value;
              const values=k==="radial"?[lo,9,38,90,160,hi]:[lo,Math.round((lo+hi)/2),hi];
              for(const val of values){
                if(val>hi||val<lo)continue;
                slider.value=val;slider.dispatchEvent(new Event("input",{bubbles:true}));check();
              }
              slider.value=old;slider.dispatchEvent(new Event("input",{bubbles:true}));
            }
          }
        }
        return {count,labels,bad:[...bad]};
      },{samples,lang});
      console.log(wk?"WebKit":"Chrome",width,lang,result.count,result.labels,result.bad.length,JSON.stringify(result.bad.slice(0,36)));
      if(result.bad.length)process.exitCode=1;
      await p.context().close();
    }
  }finally{await b.close()}
  assert.deepEqual([...new Set(errors)],[]);
}
(async()=>{if(!process.argv.includes("--webkit"))await suite(false);if(!process.argv.includes("--chrome"))await suite(true)})()
.catch(e=>{console.error(e);process.exitCode=1});
