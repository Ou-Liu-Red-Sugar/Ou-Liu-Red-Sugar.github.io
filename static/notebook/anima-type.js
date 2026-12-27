/* Page typography is shared by both books and the dictionary. Keep measurements
   out of the animation loop and allow a long formula its own horizontal scroll. */
const menu=document.querySelector(".type-picker");
if(menu){
  const trigger=menu.querySelector("button"),panel=menu.querySelector("#anima-type");
  const options=[...panel.querySelectorAll("button")];
  const key=document.documentElement.lang.startsWith("zh")?"anima.face":"anima.en.face";
  // The reader has its own sticky toolbar. Keep the picker within reach
  // without pinning the site-wide masthead over the text.
  document.querySelector(".a-top .a-lang,.b-top .b-fold")?.before(menu);
  const update=()=>{
    const value=document.documentElement.dataset.face||"auto";
    for(const btn of options)btn.setAttribute("aria-pressed",String(btn.dataset.font===value));
  };
  function show(on){
    panel.hidden=!on;
    trigger.setAttribute("aria-expanded",String(on));
  }
  menu.hidden=false;
  update();
  trigger.addEventListener("click",()=>show(panel.hidden));
  for(const btn of options)btn.addEventListener("click",()=>{
    const id=btn.dataset.font;
    if(id==="auto")delete document.documentElement.dataset.face;
    else document.documentElement.dataset.face=id;
    try{localStorage.setItem(key,id);}catch{}
    update();
    trigger.focus({preventScroll:true});
    show(false);
  });
  menu.addEventListener("keydown",e=>{
    if(e.key==="Escape"&&!panel.hidden){
      e.stopPropagation();
      trigger.focus();
      show(false);
    }
  });
  document.addEventListener("pointerdown",e=>{if(!menu.contains(e.target))show(false);});
  menu.addEventListener("focusout",e=>{if(e.relatedTarget&&!menu.contains(e.relatedTarget))show(false)});
  window.addEventListener("storage",e=>{
    if(e.key!==key)return;
    if(options.some(o=>o.dataset.font===e.newValue&&e.newValue!=="auto"))document.documentElement.dataset.face=e.newValue;
    else delete document.documentElement.dataset.face;
    update();
  });
}

// Split only at the outer level. In a chain such as A ≃ B = C the
// relations share a column. An existing aligned environment keeps its rows.
// All variants have exactly one TeX annotation and no duplicate accessible text.
const foldedMath=new WeakMap();
const mathNode=tag=>document.createElementNS("http://www.w3.org/1998/Math/MathML",tag);
const space=e=>e&&(e.localName==="mspace"||e.localName==="mtext"&&!e.textContent.trim());
function lineTable(lines){
  const table=mathNode("mtable");
  table.setAttribute("displaystyle","true");
  table.classList.add("a-equations");
  for(const [operator,items] of lines){
    const tr=mathNode("mtr"),op=mathNode("mtd"),body=mathNode("mtd");
    if(operator)op.append(operator.cloneNode(true));
    while(space(items[0]))items.shift();
    while(space(items.at(-1)))items.pop();
    if(!items.length)return null;
    const row=mathNode("mrow");
    for(const token of items)row.append(token.cloneNode(true));
    body.append(row);tr.append(op,body);table.append(tr);
  }
  return table;
}
// The same two-column structure serves TeX alignment tabs and parallel
// identities which only need a line break on narrow screens.
function alignedTable(){
  const t=mathNode("mtable");
  t.setAttribute("columnalign","right left");
  t.setAttribute("columnspacing","0em");
  t.setAttribute("displaystyle","true");
  t.classList.add("a-aligned");
  return t;
}
function parallelRelations(rows,ops,reset){
  if(!reset.length)return;
  const stops=[0,...reset,rows.length],table=alignedTable();
  for(let i=0;i<stops.length-1;i++){
    const k=stops[i],rel=ops[k+1],word=ops[k]?.localName==="mtext";
    // In "A := ... 与 B", let the whole definition occupy the first
    // line. The second line only needs the conjunction and its object.
    const tail=word&&stops[i+1]===k+1&&k+1===rows.length;
    if(!tail&&(stops[i+1]!==k+2||ops[k]&&!word||
       rel?.localName!=="mo"||!/^[=≃≅≡≈≔≤≥≠↦⟼→⟶]$/.test(rel.textContent)))return;
    const tr=mathNode("mtr");
    if(tail)tr.append(mathNode("mtd"));
    const cols=tail?[rows[k]]:[rows[k],rows[k+1]];
    for(const [side,items] of cols.entries()){
      const td=mathNode("mtd"),body=mathNode("mrow");
      // An empty first atom keeps the operator's normal infix spacing.
      if(side===1)body.append(mathNode("mrow"),rel.cloneNode(true));
      else if(ops[k]){
        const gap=mathNode("mspace");
        gap.setAttribute("width",".55em");
        body.append(ops[k].cloneNode(true),gap);
      }
      const run=items.slice();
      while(space(run[0]))run.shift();
      while(space(run.at(-1)))run.pop();
      if(!run.length)return;
      for(const item of run)body.append(item.cloneNode(true));
      td.append(body);tr.append(td);
    }
    table.append(tr);
  }
  return table;
}
function terms(row,width){
  const rows=[[]],ops=[null],reset=[];
  let depth=0,delimited=false;
  for(const token of row.children){
    let base=token;
    while(/^(?:msub|msup|msubsup|munder|mover|munderover|mstyle)$/.test(base.localName)&&base.firstElementChild)base=base.firstElementChild;
    const text=base.textContent.trim();
    const top=depth===0&&rows.at(-1).length;
    const product=text==="×"&&token.localName==="msub"&&token.nextElementSibling?.textContent.startsWith("∏");
    const rel=product||base.localName==="mo"&&/^(?:=|≃|≅|≡|≈|≔|≤|≥|≠|⇐|⇔|⇒|⟺|⟹|↦|⟼|⟶|→|⇉|⇶|⇄|⇆|⊂|⊆|⊇|≲|↪)$/.test(text);
    const and=base.localName==="mtext"&&/^(?:以及|或|与|且|和|and|or)$/.test(text);
    if(and&&delimited&&!rows.at(-1).length){ops[ops.length-1]=token;continue;}
    const gap=(base.localName==="mspace"&&parseFloat(base.getAttribute("width"))>=.98&&token.nextElementSibling);
    if(top&&(and||rel||gap)){
      if(gap&&(!rows.at(-1).some(c=>!space(c))||space(token.nextElementSibling)))continue;
      const last=rows.at(-1).filter(c=>!space(c));
      if(!last.length&&and){ops[ops.length-1]=token;continue;}
      if(!last.length&&gap)continue;
      if(!last.length&&rel){rows.at(-1).push(token);continue;}
      if(and||gap){reset.push(rows.length);delimited=true;}
      ops.push(gap?null:token);rows.push([]);continue;
    }
    if(/^[([{⟨⌊⌈]$/.test(text))depth++;
    if(/^[)\]}⟩⌋⌉]$/.test(text))depth=Math.max(0,depth-1);
    rows.at(-1).push(token);
  }
  if(rows.length<2||rows.length>16)return null;
  let lines=[];
  // Keep each side of “以及” intact if it fits. Likewise, keep several
  // adjacent terms of an exact sequence together instead of a lone zero.
  const sequence=ops.slice(1).every(op=>op&&/^[→⟶]$/.test(op.textContent));
  if(delimited||sequence){
    let first=0;
    const length=items=>items.reduce((s,e)=>s+e.getBoundingClientRect().width,0);
    for(let i=1;i<=rows.length;i++){
      const joined=rows.slice(first,i+1).flatMap((a,j)=>j===0?a:[ops[first+j],...a]);
      if(i<rows.length&&!reset.includes(i)&&length(joined)<width-(sequence?Math.max(50,joined.length*5):50))continue;
      lines.push([ops[first],rows.slice(first,i).flatMap((a,j)=>j===0?a:[ops[first+j],...a])]);
      first=i;
    }
  }
  // A matrix can take the rest of the measure. Do not give a short
  // introductory identity such as P = fg two separate lines above it.
  if(!delimited&&rows.length===3&&ops[1]?.textContent==="="&&ops[2]?.textContent==="="&&
     rows[2].some(e=>e.localName==="mtable"||e.querySelector("mtable"))){
    const head=[...rows[0],ops[1],...rows[1]];
    if(head.reduce((w,e)=>w+e.getBoundingClientRect().width,0)<width*.75)
      lines=[[null,head],[ops[2],rows[2]]];
  }
  if(lines.length<2)lines=rows.map((a,i)=>[ops[i],a]);
  return {aligned:parallelRelations(rows,ops,reset),plain:lineTable(lines)};
}
// In a descent diagram the two and three face maps have different
// meanings. On narrow screens keep every product intact and begin each
// continuation at its own parallel arrow, inside the original parentheses.
function descent(row,width){
  const pair=Array.from(row.children).find(n=>n.localName==="mrow"&&n.textContent.startsWith("(")&&n.textContent.includes("⇶"));
  if(!pair||pair.getBoundingClientRect().width+60<width)return;
  const parts=Array.from(pair.children).slice(1,-1),lines=[[null,[]]];
  for(const n of parts){
    if(n.localName==="mo"&&/^[⇉⇶]$/.test(n.textContent))lines.push([n,[]]);
    else lines.at(-1)[1].push(n);
  }
  if(lines.length!==3)return;
  const inner=lineTable(lines);
  if(!inner)return;
  inner.classList.add("a-descent");
  const copy=row.cloneNode(true);
  const group=copy.children[Array.from(row.children).indexOf(pair)];
  group.replaceChildren(group.firstElementChild,inner,group.lastElementChild);
  if(width<335){
    const all=Array.from(copy.children),idx=all.findIndex(c=>c.textContent==="≃");
    if(idx>0)return lineTable([[null,all.slice(0,idx)],[all[idx],all.slice(idx+1)]]);
  }
  return copy;
}
function stacked(row,source,width){
  if(!/\\begin\{aligned\}/.test(source)||row.localName!=="mtable")return;
  const pairs=Array.from(row.children,tr=>Array.from(tr.children));
  if(!pairs.length||pairs.some(c=>c.length!==2))return;
  const table=mathNode("mtable");
  table.classList.add("a-cascade");table.setAttribute("displaystyle","true");
  for(const [left,right] of pairs){
    for(const cell of [left,right]){
      if(!cell.textContent.trim())continue;
      // Keep the leading relation at the same indentation on every
      // continuation, even when a long exact sequence must wrap again.
      const eq=cell===right&&cell.querySelector(":scope>mstyle>mrow");
      const parts=[cell.cloneNode(true)];
      if(eq&&cell.getBoundingClientRect().width>width*.88){
        const tokens=Array.from(eq.children),cuts=[];
        const chain=/^[=≃≅≈→⟶]/.test(eq.textContent.trim());
        let depth=0;
        for(const [i,t] of tokens.entries()){
          const base=/^m(?:sub|sup|subsup)$/.test(t.localName)?t.firstElementChild:t;
          const s=base.localName==="mo"?base.textContent:"";
          if(/^[([{]$/.test(s))depth++;
          if(/^[)\]}]$/.test(s))depth=Math.max(0,depth-1);
          if(depth)continue;
          if(chain&&/^[=≃≅≈→⟶]$/.test(s)&&!/^([⋯…]|$)/.test(tokens[i+1]?.textContent??"")){
            cuts.push(i);
          }else if(!chain&&t.localName==="mspace"&&parseFloat(t.getAttribute("width"))>=.98&&
                   tokens[i-1]?.textContent===","&&tokens[i+1]){
            cuts.push(i+1);
          }
        }
        if(chain)cuts.shift(); // the first relation is already at the line start
        if(cuts.length){
          let start=0;
          parts.length=0;
          for(const end of [...cuts,tokens.length]){
            const part=cell.cloneNode(true);
            const body=part.querySelector(":scope>mstyle>mrow");
            const span=tokens.slice(start,end);
            while(space(span.at(-1)))span.pop();
            const line=span.map(c=>c.cloneNode(true));
            if(start&&chain)line.unshift(mathNode("mrow"));
            body.replaceChildren(...line);
            parts.push(part);
            start=end;
          }
        }
      }
      for(const part of parts){
        const line=mathNode("mtr");
        part.removeAttribute("style");part.removeAttribute("class");
        if(cell===right)part.classList.add("continued");
        line.append(part);table.append(line);
      }
    }
  }
  return table;
}
// Two aligned identities can share one printed line. On a phone keep
// each identity intact, in reading order. Real matrices retain their grid.
function pairedColumns(row,source,wiki){
  if(row.localName!=="mtable")return;
  const rows=Array.from(row.children,tr=>Array.from(tr.children));
  if(!rows.some(c=>c.length===4)||rows.some(c=>c.length!==4&&c.length!==2))return;
  const maps=/\\begin\{array\}\{rcll\}/.test(source)&&rows.every(c=>c.length===4&&/^[⟶→]$/.test(c[1].textContent.trim())&&/[⟼↦]/.test(c[3].textContent));
  const pairs=/\\begin\{aligned\}/.test(source)&&rows.every(c=>c.length===2||/^[=≃≅⟶→⟼↦]/.test(c[3].textContent.trim()));
  // A condition set apart with && belongs under the map it qualifies.
  const conditions=wiki&&/\\begin\{aligned\}/.test(source)&&rows.every(c=>
    c.length===2||c.length===4&&!c[2].textContent.trim()&&/^\(.+\)[.,]?$/.test(c[3].textContent.trim()));
  if(!maps&&!pairs&&!conditions)return;
  // A wider cases block below a short identity should not push that
  // identity's condition to the far edge of the display.
  if(conditions&&rows.some(c=>c.length===2)){
    const compact=alignedTable();
    for(const [left,right,,condition] of rows){
      const tr=mathNode("mtr"),body=right.cloneNode(true);
      if(condition){
        const gap=mathNode("mspace");
        gap.setAttribute("width","1em");
        body.append(gap,...Array.from(condition.children,c=>c.cloneNode(true)));
      }
      tr.append(left.cloneNode(true),body);compact.append(tr);
    }
    return compact;
  }
  const table=pairs?alignedTable():mathNode("mtable");
  if(maps)table.classList.add("a-column-pairs");
  for(const cells of rows){
    const cut=pairs?2:3;
    for(const [i,group] of [cells.slice(0,cut),cells.slice(cut)].entries()){
      if(!group.length)continue;
      const tr=mathNode("mtr");
      if(pairs){
        for(const cell of group)tr.append(cell.cloneNode(true));
        // Remove only the inter-pair quad. Preserve spaces inside the formula.
        const gap=tr.querySelector(":scope>mtd:first-child>mstyle>mrow>mspace:first-child");
        if(i===1&&parseFloat(gap?.getAttribute("width"))>.95)gap.remove();
        table.append(tr);
        continue;
      }
      const td=mathNode("mtd"),line=mathNode("mrow");
      for(const cell of group){
        for(const part of cell.children)line.append(part.cloneNode(true));
      }
      if(i===1)td.classList.add("continued");
      td.append(line);tr.append(td);table.append(tr);
    }
  }
  return table;
}
// Preserve the left column of an aligned display. Split a wide right-hand
// side at the same top-level operators or gaps as an unaligned display.
function wrapAligned(row,width){
  const table=alignedTable();
  let changed=false;
  for(const tr of row.children){
    if(tr.childElementCount!==2)return;
    const [left,right]=tr.children;
    const expr=right.querySelector(":scope>mstyle>mrow");
    const room=width-left.getBoundingClientRect().width-6;
    const lines=expr&&expr.getBoundingClientRect().width>room&&wikiLines(expr,room);
    if(!lines){table.append(tr.cloneNode(true));continue;}
    changed=true;
    for(const [i,line] of Array.from(lines.children).entries()){
      const part=mathNode("mtr");
      part.append(i?mathNode("mtd"):left.cloneNode(true),line.firstElementChild);
      table.append(part);
    }
  }
  if(changed)return table;
}
// Wrap a wide set, map argument list or diagram inside its delimiters.
// Only top-level separators within a matched pair are eligible. The dot
// products, scripts, nesting and TeX annotation are copied unchanged.
function grouped(row,width){
  const copy=row.cloneNode(true);
  const wiki=row.closest(".m-text,.m-preview");
  const sections=[row,...row.querySelectorAll("mrow")];
  const copies=[copy,...copy.querySelectorAll("mrow")];
  let changed=false;
  for(let j=sections.length-1;j>=0;j--){
    const part=sections[j],out=copies[j];
    if(!part.matches("mrow")||part.getBoundingClientRect().width<width*.84||out.querySelector(".a-fenced"))continue;
    const src=Array.from(part.children),dst=Array.from(out.children);
    // A sum inside brackets may itself be an argument of a function.
    // Keep any preceding multiplier and the function's own parentheses
    // outside both lines.
    const nested=wiki&&src[0]?.textContent==="("&&src.at(-1)?.textContent===")"&&
      src.at(-2)?.textContent==="]"?src.findIndex(t=>t.localName==="mo"&&t.textContent==="["):-1;
    let open=-1,depth=0;
    const bars=[],commas=[],ops=[],sums=[],colons=[];
    for(let i=Math.max(0,nested);i<src.length-(nested>0?1:0);i++){
      const symbol=src[i];
      // A parenthesis bearing a power still closes its own inner pair.
      const base=/^ms(?:ub|up|ubsup)$/.test(symbol.localName)?symbol.firstElementChild:symbol;
      const s=base?.localName==="mo"?base.textContent.trim():"";
      if(/^[([{⟨⌊⌈]$/.test(s)){
        if(depth===0){open=i;bars.length=commas.length=ops.length=sums.length=colons.length=0;}
        depth++;
      }else if(/^[)\]}⟩⌋⌉]$/.test(s)){
        if(depth===0||--depth||open<0)continue;
        const start=src[open];
        if(start.localName!=="mo"||symbol.localName!=="mo")continue;
        if(symbol.getBoundingClientRect().right-start.getBoundingClientRect().left<width*.7)continue;
        const set=start.textContent==="{";
        let breaks=[];
        if(set&&bars.length===1){
          breaks=[bars[0],...commas.filter(x=>x>bars[0])];
        }else if(wiki&&set&&colons.length===1){
          // Keep the quantified condition together if it fits. Otherwise
          // separate the clauses at the outer comma, never in an index.
          const colon=colons[0],tail=commas.filter(c=>c>colon);
          breaks=[tail.length===1?tail[0]:colon];
        }else if(set&&commas.length>2){
          breaks=[commas[Math.floor(commas.length/2)]];
        }else if(!set&&ops.length>0){
          // Break an inverse system near the middle, keeping the
          // ellipsis at the end of the final map.
          breaks=ops.length>1&&src[ops[0]].textContent==="⟵"?[ops[Math.floor(ops.length/2)]]:ops;
        }else if(!set&&commas.length===1&&/Map|𝖬𝖺𝗉/.test(part.textContent)){
          breaks=commas;
        }else if(wiki&&!set&&sums.length&&!commas.length){
          const middle=(start.getBoundingClientRect().left+symbol.getBoundingClientRect().right)/2;
          const distance=k=>Math.abs(src[k].getBoundingClientRect().left-middle);
          breaks=[sums.reduce((a,b)=>distance(a)<distance(b)?a:b)];
        }
        if(!breaks.length)continue;
        const table=mathNode("mtable");
        table.classList.add("a-fenced");
        table.setAttribute("displaystyle","true");
        let begin=open+1;
        for(const end of [...breaks,i]){
          const line=mathNode("mtr"),cell=mathNode("mtd"),body=mathNode("mrow");
          for(const token of dst.slice(begin,end))body.append(token.cloneNode(true));
          if(!body.textContent.trim()){table.replaceChildren();break;}
          // Preserve both halves of a long Chinese condition, starting
          // the continuation just after the punctuation in the prose.
          const clause=Array.from(body.children).find(c=>c.localName==="mtext"&&c.textContent.includes("，"));
          if(clause&&set&&bars.length&&begin===bars[0]&&src[end-1].getBoundingClientRect().right-src[begin].getBoundingClientRect().left>width*.84){
            const extra=mathNode("mtr"),first=mathNode("mtd"),prefix=mathNode("mrow");
            while(body.firstElementChild!==clause)prefix.append(body.firstElementChild);
            const run=clause.cloneNode(true),offset=run.textContent.indexOf("，")+1;
            run.textContent=clause.textContent.slice(0,offset);
            clause.textContent=clause.textContent.slice(offset);
            prefix.append(run);first.append(prefix);extra.append(first);table.append(extra);
          }
          cell.append(body);line.append(cell);table.append(line);begin=end;
        }
        if(!table.childElementCount)continue;
        for(const fence of [dst[open],dst[i]]){
          fence.removeAttribute("maxsize");fence.removeAttribute("minsize");
          fence.setAttribute("stretchy","true");
        }
        const group=mathNode("mrow");
        dst[open].before(group);
        group.append(dst[open],table,dst[i]);
        for(const part of dst.slice(open+1,i))part.remove();
        changed=true;
      }else if(depth===1){
        if(s==="|"||s==="∣")bars.push(i);
        // TeX can encode 1,000 as three tokens. In a weighted sum,
        // the thousands separator is not an argument boundary.
        if(s==="," && !(wiki && src[i-1]?.localName==="mn" && src[i+1]?.localName==="mn" &&
            /^\d{3}$/.test(src[i+1].textContent) && src[i+2]?.textContent==="×"))commas.push(i+1);
        if(s===":")colons.push(i+1);
        if(/^[+−]$/.test(s)&&i>open+1&&!/^[+\-−=×⋅,]$/.test(src[i-1].textContent))sums.push(i);
        const base=symbol.localName==="mover"?symbol.firstElementChild.textContent:s;
        if(/^[⇉⇶⟶→]$/.test(base)||wiki&&base==="⟵")ops.push(i);
      }
    }
  }
  if(changed)return copy;
}
function restoreMath(box){
  const item=foldedMath.get(box);
  if(!item)return;
  if(item.table?.isConnected)item.table.replaceWith(item.row);
  box.classList.remove("a-reflowed");
  box.style.removeProperty("--fit");
  foldedMath.delete(box);
}
// A printed quad is flexible in a reader of variable width. First reclaim
// space between adjacent expressions, never inside a matrix or an argument.
// Keep a whole display at the original size whenever this suffices.
function fitSingleLine(box,row,width){
  if(!box.classList.contains("formula")||row.localName!=="mrow"||row.querySelector("mtable"))return;
  const indices=[];
  let depth=0,room=0;
  for(const [i,token] of Array.from(row.children).entries()){
    const base=/^m(?:sub|sup|subsup)$/.test(token.localName)?token.firstElementChild:token;
    if(base.localName==="mo"){
      if(/^[([{⟨⌊⌈]$/.test(base.textContent))depth++;
      if(/^[)\]}⟩⌋⌉]$/.test(base.textContent))depth=Math.max(0,depth-1);
    }
    if(!depth&&token.localName==="mspace"&&/^[12](?:\.0+)?em$/.test(token.getAttribute("width"))){
      indices.push(i);
      room+=parseFloat(token.getAttribute("width"))-.65;
    }
  }
  if(!indices.length||box.scrollWidth-room*parseFloat(getComputedStyle(row).fontSize)>width+2)return;
  const next=row.cloneNode(true);
  row.replaceWith(next);
  for(const limit of [1,.65]){
    for(const i of indices)next.children[i].setAttribute("width",limit+"em");
    if(box.scrollWidth<=width+1)return next;
  }
  next.replaceWith(row);
}
// A long identity can have several sums on either side of the equals
// sign. Measure complete terms, including their scripts, fractions and
// underbraces. Only an outer binary operator can start a continuation.
function wikiLines(row,width){
  if(row.querySelector("mtable")||width<=0)return;
  const tokens=Array.from(row.children),cuts=[{i:0,kind:"start"}];
  let depth=0,operand=false;
  for(const [i,token] of tokens.entries()){
    if(space(token)){
      if(!depth&&i&&token.localName==="mspace"&&parseFloat(token.getAttribute("width"))>=.98){
        cuts.push({i,kind:"gap"});
        operand=false;
      }
      continue;
    }
    let base=token;
    while(base?.childElementCount&&(/^m(?:sub|sup|subsup|over|under|underover)$/.test(base.localName)||
      base.localName==="mrow"&&base.childElementCount===1))base=base.firstElementChild;
    const s=base?.localName==="mo"?base.textContent.trim().replace(/\u0338$/u,""):"";
    if(/^[([{⟨⌊⌈]$/.test(s)){depth++;continue;}
    if(/^[)\]}⟩⌋⌉]$/.test(s)){if(--depth<0)return;operand=true;continue;}
    if(depth)continue;
    const relation=/^[=≃≅≡≈≔<>≤≥≠⇔⇒⟺⟹↔⟷⟵←→⟶↦⟼⇄⇆⊂⊊⊆⊇⊋⊃∈]$/.test(s);
    const sum=token===base&&/^[+−±∓]$/.test(s);
    const product=/^[×⊗⊔⨿]$/.test(s)||token.localName==="mi"&&token.textContent==="/";
    if(operand&&(relation||sum||product))cuts.push({i,kind:product?"product":sum?"sum":/^[⇔⇒⟺⟹]$/.test(s)?"implies":"relation"});
    operand=!relation&&!sum&&!product&&!/^[,;:⋅∘∑∫∏]$/.test(s);
  }
  if(depth||cuts.length<2||cuts.length>48||cuts.at(-1).i===tokens.length-1)return;
  const rect=tokens.map(t=>t.getBoundingClientRect());
  const em=parseFloat(getComputedStyle(row).fontSize);
  const left=cuts[1].kind==="relation"?rect[cuts[1].i].left-rect[0].left:0;
  const align=left<width*.23&&left<4*em?left:0;
  // Minimize the number of lines, then prefer balanced lines and breaks
  // between identities. Keep a short left side with its first term.
  const end=cuts.length;
  cuts.push({i:tokens.length,cost:0});
  for(let a=end-1;a>=0;a--){
    const c=cuts[a];
    let start=c.i;
    while(space(tokens[start]))start++;
    if(start>=tokens.length)return;
    c.cost=Infinity;
    let mixed=false;
    for(let b=a+1;b<=end;b++){
      const next=cuts[b];
      let last=next.i-1;
      while(space(tokens[last]))last--;
      if(last<start)continue;
      const span=rect[last].right-rect[start].left;
      if(span>width*1.055&&b>a+1)break;
      const indent=c.kind==="sum"?align+em:c.kind==="relation"?align:0;
      const inset=Math.max(0,Math.min(indent,width-span));
      const fill=(span+inset)/width;
      let cost=next.cost+1+.8*(1-fill)**2+Math.max(0,fill-1)*8;
      if(next.kind==="sum")cost+=.32;
      if(next.kind==="product")cost+=1.5;
      if(next.kind==="relation"&&(b===1&&align||cuts.slice(a+1,b).some(t=>t.kind==="gap")))cost+=1.2;
      if(b>a+1&&cuts[b-1].kind==="implies")break;
      if(b>a+1&&cuts[b-1].kind==="relation"&&c.kind==="sum")mixed=true;
      if(mixed)cost+=1.8;
      if(cost<c.cost)Object.assign(c,{cost,start,last,inset,next:b});
    }
  }
  if(!Number.isFinite(cuts[0].cost)||cuts[0].next===end)return;
  const table=mathNode("mtable");
  table.classList.add("a-identity");
  const indents={relation:align,sum:cuts[0].next===1?em:align+em};
  for(let a=0;a<end;a=cuts[a].next){
    const {kind,inset}=cuts[a];
    if(kind in indents)indents[kind]=Math.min(indents[kind],inset);
  }
  for(let a=0;a<end;){
    const {start,last,next,kind}=cuts[a],inset=indents[kind];
    const line=mathNode("mtr"),cell=mathNode("mtd"),body=mathNode("mrow");
    if(inset)cell.style.paddingInlineStart=(inset/em).toFixed(2)+"em";
    for(const t of tokens.slice(start,last+1))body.append(t.cloneNode(true));
    if(kind==="sum"||kind==="relation"){
      const op=body.firstElementChild;
      if(op.localName==="mo"){
        op.setAttribute("form","infix");
        op.setAttribute("lspace","0em");
      }
    }
    cell.append(body);line.append(cell);table.append(line);
    a=next;
  }
  return table;
}
function reflow(box,width=box.clientWidth){
  if(!width)return;
  const size=getComputedStyle(box).fontSize;
  let rec=foldedMath.get(box);
  if(rec&&rec.width===width&&rec.size===size)return;
  restoreMath(box);
  const row=box.querySelector(":scope>math>semantics")?.firstElementChild;
  if(!row)return;
  rec={row,width,size};foldedMath.set(box,rec);
  if(box.scrollWidth<=width+1)return;
  const compact=fitSingleLine(box,row,width);
  if(compact){
    rec.table=compact;
    box.classList.add("a-reflowed");
    return;
  }
  const source=box.querySelector("annotation")?.textContent||"";
  const attempt=next=>{
    const previous=rec.table||row;
    if(!next||next.textContent.replace(/\s/g,"")!==row.textContent.replace(/\s/g,""))return;
    const before=box.scrollWidth;
    previous.replaceWith(next);
    if(box.scrollWidth>width+1&&box.scrollWidth>=.97*before)next.replaceWith(previous);
    else rec.table=next;
  };
  if(row.localName==="mrow"&&(width-4)/box.scrollWidth<.957){
    const diagram=descent(row,width)||
      (box.closest(".m-text,.m-preview")&&source.includes("\\longleftarrow")&&grouped(row,width));
    if(diagram)attempt(diagram);
    else{
      const parts=terms(row,width);
      const lines=box.closest(".m-text,.m-preview")&&wikiLines(row,width-box.scrollWidth+row.getBoundingClientRect().width-3);
      if(!lines||parts?.aligned?.childElementCount<=2)attempt(parts?.aligned);
      if(!rec.table||(width-4)/box.scrollWidth<.91)attempt(lines);
      if(!rec.table||(width-4)/box.scrollWidth<.91)attempt(parts?.plain);
    }
  }else if(row.localName==="mtable"){
    // A tiny change in measure should not turn two rows into four.
    if((width-4)/box.scrollWidth<.93){
      const wiki=box.closest(".m-text,.m-preview");
      attempt(pairedColumns(row,source,wiki));
      if(!rec.table&&wiki&&(width-4)/box.scrollWidth<.855&&/\\begin\{aligned\}/.test(source))
        attempt(wrapAligned(row,width));
      if(!rec.table||(width-4)/box.scrollWidth<.90)
        attempt(stacked(rec.table||row,source,width));
    }
  }
  if((width-4)/box.scrollWidth<.855&&row.localName==="mrow"&&source.includes("\\big/")){
    // A quotient of a polynomial algebra by a long relation.
    const group=Array.from(row.children),divide=group.findIndex(e=>e.localName==="mo"&&e.textContent==="/");
    const rel=group.findIndex(e=>e.localName==="mo"&&e.textContent==="≃");
    if(divide>rel&&rel>0)attempt(lineTable([[null,group.slice(0,rel)],[group[rel],group.slice(rel+1,divide)],[group[divide],group.slice(divide+1)]]));
  }
  if((width-4)/box.scrollWidth<.855){
    attempt(grouped(rec.table||row,width));
    if((width-4)/box.scrollWidth<.855&&rec.table?.querySelector(".a-fenced")&&box.closest(".m-text,.m-preview")){
      // An inner sum only has the space left by the outer operators.
      const cell=Math.max(...Array.from(rec.table.querySelectorAll(".a-fenced>mtr>mtd"),c=>c.getBoundingClientRect().width));
      const inner=width-box.scrollWidth+cell;
      if(inner>width*.5)attempt(grouped(rec.table,inner));
    }
  }
  // Keep an indivisible product in a long numerator on one line. Use
  // the native inline fraction style only for that fraction, never the
  // entire display or its summation limits.
  if((width-4)/box.scrollWidth<.855&&box.closest(".m-text,.m-preview")&&box.matches(".formula")){
    const current=rec.table||row;
    const fractions=Array.from(current.querySelectorAll("mfrac"));
    const wide=fractions.findIndex(f=>f.getBoundingClientRect().width>width*.85);
    if(wide>=0){
      // A long sum in the numerator can wrap *inside* the fraction
      // bar. Leave the denominator and each operand intact.
      const top=fractions[wide].firstElementChild;
      if(top.localName==="mrow"&&top.getBoundingClientRect().width>width){
        const room=width-box.scrollWidth+top.getBoundingClientRect().width-6;
        const lines=wikiLines(top,room);
        if(lines){
          const next=current.cloneNode(true);
          next.querySelectorAll("mfrac")[wide].firstElementChild.replaceWith(lines);
          attempt(next);
        }
      }
      if((width-4)/box.scrollWidth<.855){
        const next=current.cloneNode(true);
        next.querySelectorAll("mfrac")[wide].setAttribute("displaystyle","false");
        attempt(next);
      }
    }
  }
  // Reclaim cell padding only on text-and-number tables that would
  // otherwise need a horizontal scrollbar. Keep every column intact.
  if(!rec.table&&(width-2)/box.scrollWidth<.855&&box.closest(".m-entry[data-entry-codes]")){
    const tab='mtable[columnalign^="left right"]';
    if(row.matches(tab)||row.querySelector(tab)){
      const next=row.cloneNode(true);
      const grid=next.matches(tab)?next:next.querySelector(tab);
      if(grid.querySelector("mtext")){
        grid.classList.add("w-tight-columns");
        attempt(next);
      }
    }
  }
  // Some arrays miss the measure by less than one glyph. Never shrink
  // the entire chapter, and retain scrolling for a genuinely wide matrix.
  if(box.scrollWidth>width+1){
    const scale=(width-(box.closest(".m-text,.m-preview")?2:4))/box.scrollWidth;
    if(scale>=.855)box.style.setProperty("--fit",Math.floor(scale*1000)/1000);
  }
  if(rec.table||box.style.getPropertyValue("--fit"))box.classList.add("a-reflowed");
}

const running=new Set();
let handle;
// Browsers may break on either side of inline MathML, even directly
// after an opening bracket. Extend the same no-break span used for a
// trailing comma. Keep all punctuation in the prose, outside <math>.
function bindWikiPunctuation(scope){
  let words;
  for(const math of scope.querySelectorAll(':is(.m-text,.m-preview) math:not([display=block])')){
    if(math.closest("figure,svg"))continue;
    let atom=math.closest(".m-atom")||math;
    const before=atom.previousSibling,after=atom.nextSibling;
    const open=before?.nodeType===3&&before.data.match(/[（「『【《“‘(\[]+$/u)?.[0];
    const punctuation=/^[）」』】》”’)\]，。！？、；：,.?!;:]+/u;
    let close=after?.nodeType===3&&after.data.match(punctuation)?.[0],label;
    // Keep a short mathematical prefix with the word it qualifies
    // (σ-代数). Do not group the rest of the sentence with it.
    if(after?.nodeType===3&&after.data.startsWith("-")&&math.querySelector("semantics")?.firstElementChild?.textContent.length<=6){
      if(/^-\p{Script=Han}/u.test(after.data)&&Intl.Segmenter){
        words??=new Intl.Segmenter("zh",{granularity:"word"});
        const word=words.segment(after.data.slice(1)).containing(0)?.segment;
        if(word&&word.length<=4)close="-"+word+(after.data.slice(word.length+1).match(punctuation)?.[0]||"");
      }else if(after.data==="-"&&after.nextSibling?.localName==="strong"&&/^\p{Script=Han}{1,4}$/u.test(after.nextSibling.textContent)){
        close="-";label=after.nextSibling;
      }
    }
    if(!open&&!close)continue;
    if(atom===math){
      atom=document.createElement("span");
      atom.className="m-atom";
      math.replaceWith(atom);
      atom.append(math);
    }
    if(open)atom.prepend(before.splitText(before.length-open.length));
    if(close){after.splitText(close.length);atom.append(after);}
    if(label)atom.append(label);
  }
}
function resize(){
  handle=null;
  const decisions=[],seen=new Set();
  for(const box of running){
    if(!box.isConnected||!box.clientWidth)continue;
    if(box.classList.contains("formula")){
      if(box.closest(".anima,.m-library,.m-preview"))reflow(box);
      box.classList.add("a-measured");
      decisions.push([box,box.scrollWidth>box.clientWidth+1]);
      continue;
    }
    let available=box.clientWidth;
    if(box.matches("li,summary,.w-caption")&&box.closest(".m-text,.m-preview")){
      const style=getComputedStyle(box);
      available-=Math.round(parseFloat(style.paddingLeft)+parseFloat(style.paddingRight));
    }
    for(const m of box.querySelectorAll('math:not([display=block])')){
      // An inline paragraph in a customized list has no client width.
      // Use its nearest measurable ancestor. Never add a second wrapper.
      if(m.closest("figure,svg")||seen.has(m))continue;
      const nearest=m.closest("p,li,summary,.w-caption,.b-title h3,.b-head :is(h1,h2,h3,h4)");
      if(nearest!==box&&nearest?.clientWidth)continue;
      seen.add(m);
      const el=m.closest(".m-atom,.a-atom,.line-math")||m;
      const fitted=foldedMath.get(el);
      if(fitted&&available===fitted.width&&fitted.size===getComputedStyle(el).fontSize)continue;
      if(fitted)restoreMath(el);
      const tail=el===m?"":el.lastChild?.nodeType===3?el.lastChild.textContent:"";
      let width=Math.max(m.getBoundingClientRect().width,m.scrollWidth)+3;
      if(el.matches(".m-atom")){
        el.classList.remove("w-wide");
        width=Math.max(width,el.getBoundingClientRect().width);
      }else if(tail)width+=parseFloat(getComputedStyle(el).fontSize)*tail.length-1;
      decisions.push([el,width>available-.5,available]);
    }
  }
  for(let [el,wide,limit] of decisions){
    if(wide&&el.localName==="math"){
      const outer=document.createElement("span");
      outer.className="line-math";
      el.replaceWith(outer);
      outer.append(el);
      el=outer;
    }
    el.classList.toggle("w-wide",wide);
    if(wide&&limit&&el.closest(".b-text,.m-text,.m-preview")&&el.matches(".line-math,.a-atom,.m-atom")){
      reflow(el,limit);
      // In WebKit an overlong inline formula can exclude its final Chinese
      // punctuation from scrollWidth until the formula itself fits.
      if(el.scrollWidth>limit+1&&el.matches(":is(.a-atom,.m-atom).a-reflowed")&&el.lastChild?.nodeType===3){
        const tail=el.lastChild.textContent.length*parseFloat(getComputedStyle(el).fontSize);
        const math=el.querySelector("math").getBoundingClientRect().width;
        const scale=parseFloat(el.style.getPropertyValue("--fit")||"1")*(limit-tail-4)/math;
        if(scale>=.855&&scale<1)el.style.setProperty("--fit",Math.floor(scale*1000)/1000);
      }
      if(el.scrollWidth<=limit+1){wide=false;el.classList.remove("w-wide");el.classList.add("a-reflowed");}
    }
    if(wide){
      el.tabIndex=0;
      if(!el.hasAttribute("role")){
        el.setAttribute("role","group");
        el.dataset.scrollGroup="";
      }
      el.setAttribute("aria-label",document.documentElement.lang.startsWith("zh")?"长公式，可左右滚动":"Scrollable formula");
    } else {
      if(el.hasAttribute("data-scroll-group")){
        el.removeAttribute("role");
        delete el.dataset.scrollGroup;
      }
      el.removeAttribute("tabindex");el.removeAttribute("aria-label");
    }
  }
}
function schedule(){if(!handle)handle=requestAnimationFrame(resize);}
const ro=new ResizeObserver(schedule);
// STIX Two's prime is already a high mark at text size. Keep the
// superscript structure (and the original TeX), but don't shrink it twice.
// A real space allows for the overhang of slanted letters such as U and V.
function setPrimes(scope){
  for(const script of scope.querySelectorAll("math msup,math msubsup")){
    const mark=script.lastElementChild;
    if(!mark||mark.classList.contains("a-prime")||!/^([′″‴]){1,4}$/.test(mark.textContent))continue;
    const row=mathNode("mrow"),gap=mathNode("mspace");
    row.classList.add("a-prime");
    const base=script.firstElementChild.textContent.trim();
    gap.setAttribute("width",/[FTUVWXYΓΥΤΨ]$/u.test(base)?".075em":".02em");
    mark.replaceWith(row);row.append(gap,mark);
  }
}
// A stretchy overline may collide with a capital in Chromium or float far
// above a multi-letter base in WebKit. Use the actual width of that base
// for the rule. Preserve mover, its operator and its TeX for AT and copying.
function setBars(scope){
  for(const over of scope.querySelectorAll("math mover[accent=true]:not(.a-overline),math munder[accentunder=true]:not(.a-underline)")){
    const base=over.firstElementChild,bar=over.lastElementChild;
    if(bar?.localName!=="mo"||!["‾","ˉ"].includes(bar.textContent)||base===bar)continue;
    const box=mathNode("mrow");
    box.classList.add("a-bar-base");
    if(bar.textContent==="ˉ")box.classList.add("a-short-bar");
    over.classList.add(over.localName==="munder"?"a-underline":"a-overline");
    base.replaceWith(box);box.append(base);
  }
}
const reader=document.querySelector(".anima,.m-library,.math-series");
function watch(scope){
  if(reader){
    setPrimes(scope);
    setBars(scope);
  }
  // An underbrace is an accent. At script size Chromium may draw only
  // half of the extensible glyph under a long expression.
  for(const mark of scope.querySelectorAll(":is(.m-text,.m-preview) munder>mo:last-child")){
    if(mark.textContent==="⏟")mark.parentElement.setAttribute("accentunder","true");
  }
  bindWikiPunctuation(scope);
  for(const box of scope.querySelectorAll("p,li,summary,.w-caption,.formula,.b-title h3,.b-head :is(h1,h2,h3,h4)")){
    if(box.closest("figure,svg")||running.has(box)||!box.querySelector("math"))continue;
    running.add(box);
    ro.observe(box);
  }
}
// A notebook may load this module after opening a Wiki preview. Leave its
// own MathJax content alone, including non-Wiki references in the same panel.
if(reader)watch(reader);
for(const reference of document.querySelectorAll("#reference-panel,.b-preview-body")){
  const update=()=>{
    for(const box of running)if(!box.isConnected){ro.unobserve(box);running.delete(box);}
    const scope=reader?reference:reference.querySelector(".m-preview");
    if(scope)watch(scope);
  };
  update();
  new MutationObserver(update).observe(reference,{childList:true,subtree:true});
}
document.fonts.ready.then(schedule);
function refreshMath(){
  for(const node of running){
    restoreMath(node);
    for(const m of node.querySelectorAll(".a-reflowed"))restoreMath(m);
  }
  schedule();
}
document.fonts.addEventListener("loadingdone",refreshMath);
new MutationObserver(refreshMath).observe(document.documentElement,{attributes:true,attributeFilter:["data-face"]});
