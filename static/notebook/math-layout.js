// MathJax 4 breaks at mathematical operators, not arbitrary character boundaries.
// Inline pieces reflow natively; displayed equations need new container measurements.
(() => {
  const reader=document.querySelector(".math-reader");
  const column=reader?.querySelector(".post-content") ?? document.querySelector("#main");
  const measureColumn=()=>reader && column ?
    column.clientWidth+" / "+getComputedStyle(column).fontSize : column?.clientWidth;
  let timer, lastWidth=measureColumn(), rendering=false, pending=false;
  function controlMath(root=document) {
    for (const item of root.querySelectorAll("mjx-container")) {
      if(!item.closest(".math-reader figure :is(button,label,summary)")) continue;
      const speech=item.getAttribute("data-semantic-speech-none");
      if(speech){
        item.setAttribute("role","img");
        item.setAttribute("aria-label",speech);
      }
      // MathJax 4 can focus its speech element independently of the
      // outer container. Keep one keyboard stop on the native control.
      for(const target of [item,...item.querySelectorAll("[tabindex]")]){
        if(target.tabIndex>=0)target.tabIndex=-1;
      }
    }
  }
  // The MathJax menu may restore focusability after its typeset promise.
  // Observe only controls, not SVG animation frames or the entire article.
  const controls=document.querySelectorAll(".math-reader figure :is(button,label,summary)");
  const monitor=new MutationObserver(entries=>{
    const changed=new Set();
    for(const {target,type} of entries) {
      if(type==="attributes" && target.tabIndex<0) continue;
      const control=target.closest("button,label,summary");
      if(control)changed.add(control);
    }
    changed.forEach(controlMath);
  });
  for(const control of controls)monitor.observe(control,{
    subtree:true,childList:true,attributes:true,attributeFilter:["tabindex"]
  });
  window.MathJax?.startup?.promise?.then(()=>controlMath());
  function needsMeasurement(details) {
    // Some browsers can measure a closed proof. Opening it should then keep
    // the existing math nodes (including the formula the reader focused).
    const visible=new Set([...details.querySelectorAll('mjx-container[display="true"]')]
      .filter(node=>!node.closest("details:not([open])") && node.clientWidth));
    if(!visible.size)return false;
    for(const item of window.MathJax?.startup?.document?.math ?? []) {
      const node=item.typesetRoot;
      if(!visible.delete(node))continue;
      const width=item.metrics?.containerWidth;
      // MathJax leaves a pixel of slack and clientWidth rounds to an integer.
      if(!Number.isFinite(width) || Math.abs(width-node.clientWidth)>2 ||
         node.scrollWidth>node.clientWidth)return true;
      if(!visible.size)return false;
    }
    return true;
  }
  function reflow() {
    clearTimeout(timer);
    timer=setTimeout(async () => {
      const mj=window.MathJax;
      if(!mj?.whenReady)return;
      // Multiple resizes during a long typeset need only the latest width.
      if(reader && rendering){ pending=true; return; }
      try {
        if (reader) {
          // Re-measure the existing expressions. Re-scanning the document
          // would also treat the dollar amounts in changing UI as TeX.
          rendering=true;
          const metrics=mj._.core.MathItem.STATE.METRICS;
          await mj.startup.document.rerenderPromise(metrics);
        } else {
          await mj.whenReady(() => {
            mj.startup.document.state(0);
            mj.texReset();
          });
          await mj.typesetPromise();
        }
        controlMath();
      } catch(error) { console.warn('Math layout could not refresh',error); }
      finally {
        rendering=false;
        if(pending){ pending=false; reflow(); }
      }
    },250);
  }
  window.addEventListener('resize',()=>{
    const width=measureColumn();
    if(width!==lastWidth){lastWidth=width;reflow();}
  });
  document.addEventListener('toggle',event=>{
    const details=event.target;
    if(!(details instanceof HTMLDetailsElement) || !details.open || details.closest(".bp-fig"))return;
    if(reader && !needsMeasurement(details))return;
    reflow();
  },true);
})();
