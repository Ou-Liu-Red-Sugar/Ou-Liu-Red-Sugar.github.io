/* Check the inverse constructions with actual mouse events and transformed SVGs. */
const assert=require("node:assert/strict");
const {chromium,webkit}=require("playwright-core");
const {open,origin,chrome}=require("./test_reader.cjs");
async function run(wk){
  const b=wk?await webkit.launch():await chromium.launch({executablePath:chrome});
  const errors=[];
  try{
    for(const width of [375,1080]){
      const p=await open(b,width,errors),base=origin+"/zh/notes/anima-of-geometry/";
      const goto=async q=>{await p.goto(base+q);await p.waitForSelector("[data-ready],.b-text");await p.evaluate(()=>document.fonts.ready);};
      const drag=async(sel,...points)=>{
        const svg=p.locator(sel);
        await p.evaluate(()=>document.fonts.ready.then(()=>new Promise(done=>requestAnimationFrame(()=>requestAnimationFrame(done)))));
        await svg.evaluate(el=>el.scrollIntoView({block:"center",behavior:"instant"}));
        const xy=await svg.evaluate((el,points)=>points.map(([x,y])=>{
          const p=new DOMPoint(x,y).matrixTransform(el.getScreenCTM());
          return [p.x,p.y];
        }),points);
        await p.mouse.move(...xy[0]);await p.mouse.down();
        for(const a of xy.slice(1))await p.mouse.move(...a,{steps:6});
        await p.mouse.up();
      };
      await goto("read/?theta=33&lat=-6#G5CZ");
      const fig="#G5CZ .a-art svg",read=()=>p.locator("#G5CZ .a-art").evaluate(art=>{
        // Font load and resize can replace the inner SVG between two Playwright calls.
        const e=art.querySelector("svg");
        const g=e.querySelector("[data-on-sphere]"),south=e.querySelector("[data-pole=south]");
        return {w:art.wheels,x:+g.getAttribute("cx"),y:+g.getAttribute("cy"),pole:+south.getAttribute("cy"),
          text:e.closest(".a-disks").querySelector(".a-equator").textContent,far:g.hasAttribute("stroke-dasharray")};
      });
      const [{x:a,y:b0,r},{x:a1},{x,y,r:R}]=(await read()).w;
      assert.equal((await read()).pole,R);
      await drag(fig,[x,y],[x,y+R]);
      assert.equal((await read()).y,R);
      await drag(fig,[x,y+R],[x,y-R]);
      assert.equal((await read()).y,-R);
      await drag(fig,[x,y]);
      assert.ok((await read()).text.includes("i"));
      await p.click("#G5CZ [data-reverse]");
      assert.equal((await read()).far,true);
      await drag(fig,[x,y],[x+.4*R,y+.6*R]);
      const m=await read();
      assert.ok(Math.abs(m.x-.4*R)<1.6&&Math.abs(m.y-.6*R)<1.6);
      const u=p.url();
      await p.reload();await p.waitForSelector(fig);
      assert.ok(u.includes("hemi=back"));
      assert.equal((await read()).text,m.text);
      await drag(fig,[a1,b0]);
      assert.equal((await read()).y,-R);
      await drag(fig,[a,b0],[a+r,b0]);
      assert.equal((await read()).y,0);
      await goto("read/?diagram=radial.0.38.1.9#G7TH");
      const radial="[data-geometry=radial]";
      await drag(radial+" svg",[323,99],[332,132]);
      assert.equal(await p.locator(radial+" [data-axis='3']").inputValue(),"20");
      await drag(radial+" svg",[85,61]);
      assert.equal(await p.locator(radial+" [data-axis='1']").inputValue(),"90");
      await goto("read/?step=2&diagram=contract.0.4#G7QF");
      const chart="[data-geometry=contract]";
      await drag(chart+" svg",[149,88],[149,122]);
      assert.equal(await p.locator(chart+" input").inputValue(),"10");
      await drag(chart+" svg",[92,65],[35,65]);
      assert.equal(await p.locator(chart+" input").inputValue(),"20");
      console.log(wk?"WebKit":"Chromium",width,"both disks, sphere, antipodal section and chart lifts OK");
      await p.context().close();
    }
    assert.deepEqual(errors,[]);
  }finally{await b.close();}
}
run(false).then(()=>run(true)).catch(e=>{console.error(e);process.exitCode=1;});
