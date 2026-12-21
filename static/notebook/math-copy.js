/* The preview is the payload. No permission request or clipboard write
   happens until the reader asks to copy. Use native selection on failure. */
export function bindCopyDialog(box,tr) {
  const field=box.querySelector("textarea");
  const status=box.querySelector("[role=status]");
  const confirm=box.querySelector("#copy-confirm");
  let revision=0;
  const manual=()=>{
    if(!box.open)box.showModal();
    field.focus({preventScroll:true});
    field.select();
    field.scrollTop=0;
    if(status)status.textContent=tr("文字已选中，请用系统复制。","Text selected. Use the system copy command.");
  };
  function load(text){
    revision++;
    field.value=text;
    field.scrollTop=0;
    if(status)status.textContent="";
  }
  confirm?.addEventListener("click",async()=>{
    const at=revision;
    try {
      await navigator.clipboard.writeText(field.value);
      if(box.open&&at===revision)status.textContent=tr("已复制","Copied");
    } catch {
      if(box.open&&at===revision)manual();
    }
  });
  box.addEventListener("close",()=>revision++);
  box.addEventListener("click",e=>{
    if(e.target!==box)return;
    const r=box.getBoundingClientRect();
    if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)box.close();
  });
  return {
    preview(text){
      load(text);
      if(!box.open)box.showModal();
    },
    select(text){
      load(text);
      manual();
    }
  };
}
