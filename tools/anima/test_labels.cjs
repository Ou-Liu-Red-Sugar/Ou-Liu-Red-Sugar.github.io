// Verify SVG labels at their painted positions, including the flipped t disk.
const {chromium,webkit} = require("playwright-core");
const assert = require("node:assert/strict");
const {open,origin,chrome} = require("./test_reader.cjs");
async function run(){
  const errors=[];
  const wk=process.argv.includes("--webkit");
  const b=wk?await webkit.launch():await chromium.launch({executablePath:chrome});
  try{
    for (const [lang,width] of [["zh",393],["en",360],["zh",320],["en",1240]]){
      const p=await open(b,width,errors);
      const base=origin+"/"+lang+"/notes/anima-of-geometry/";
      await p.goto(base+"read/?theta=103#G5CZ");
      await p.locator("#G5CZ .a-art svg").waitFor();
      const result=await p.evaluate(async()=>{
        const fig=document.querySelector("#G5CZ");
        await document.fonts.ready;
        const frame=()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));
        const bad=new Set();
        let labels=0;
        const slider=(name,n)=>{
          const input=fig.querySelector("[data-"+name+"]");
          input.value=n;
          input.dispatchEvent(new Event("input",{bubbles:true}));
        };
        for(let flip=0;flip<=1;flip++){
          if(flip)fig.querySelector("[data-flip]").click();
          for(const [angle,radius] of [[103,0],[0,0],[90,-6],[180,6],[270,0],[22,11],[0,12],[0,-12]]){
            slider("angle",angle);slider("radius",radius);
            fig.scrollIntoView({block:angle%2?"center":"start",behavior:"instant"});
            await frame();
            const svg=fig.querySelector(".a-art svg");
            if(svg.querySelector("foreignObject"))bad.add("HTML inside SVG");
            const box=svg.getBoundingClientRect();
            const tags=svg.querySelectorAll("text.equation");
            if(tags.length<6)bad.add("missing labels");
            for(const t of tags){
              labels++;
              const rect=t.getBoundingClientRect();
              if(!rect.width||!rect.height||rect.left<box.left-1||rect.right>box.right+1||
                 rect.top<box.top-1||rect.bottom>box.bottom+1)bad.add(t.textContent+" outside figure");
              const at=svg.createSVGPoint();
              at.x=t.x.baseVal.getItem(0).value;at.y=t.y.baseVal.getItem(0).value;
              const point=at.matrixTransform(t.getScreenCTM());
              if(Math.abs(point.x-rect.left-rect.width/2)>2.5||point.y<rect.top-1||point.y>rect.bottom+1)bad.add("offset "+t.textContent);
              if(!getComputedStyle(t).fontFamily.includes("Anima Math"))bad.add("font "+t.textContent);
            }
          }
        }
        return {labels,bad:[...bad]};
      });
      console.log(lang,width,result.labels,result.bad);
      assert.deepEqual(result.bad,[]);
      if(width<650){
        await p.goto(base);
        const visible=await p.evaluate(()=>{
          const h=document.querySelector(".masthead"),t=document.querySelector("#series-title");
          scrollTo({top:80,behavior:"instant"});
          return t.getBoundingClientRect().top>=h.getBoundingClientRect().bottom-1;
        });
        assert.ok(visible,"masthead over title");
      }
      await p.context().close();
    }
  }finally{await b.close();}
  assert.deepEqual(errors,[]);
}
run().catch(e=>{console.error(e);process.exitCode=1;});
