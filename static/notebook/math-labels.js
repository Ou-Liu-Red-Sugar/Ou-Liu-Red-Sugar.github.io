// Use the same MathJax outlines in SVG, HTML controls and Canvas. Moving a
// point only changes its transform. No TeX parser runs on the animation path.
import { glyphs, formulas } from "./math-atlas.mjs";

const ns = "http://www.w3.org/2000/svg";
const create = tag => document.createElementNS(ns,tag);
const inlinePaths = new Map();
const canvasPaths = new Map();
const outlines = new Map();
let definitions;

function notation(key) {
  if (Object.hasOwn(formulas,key)) return formulas[key];
  // Compose the changing decimals in the walk and pulse experiments from
  // digit outlines. The resulting layout is transient, never cached.
  const number = key.match(/^(W =|t0 =|θ =|Δ =|Γ =|p =|1−p =|σreal=|σimp=) *([+−]?\d+(?:\.\d+)?%?)$/);
  if (!number) return;
  const [w,y,h,ops] = formulas[number[1]];
  const parts=ops.slice();
  let width=w+190, top=y, bottom=y+h;
  for (const digit of number[2]) {
    const [advance,tall,depth,items]=formulas[digit];
    top=Math.min(top,tall);
    bottom=Math.max(bottom,tall+depth);
    for (const [i,s,t,x,b] of items) parts.push([i,s,t,x+width,b]);
    width+=advance;
  }
  return [width,top,bottom-top,parts];
}

function glyphId(index) {
  if (!definitions) {
    const sheet=create("svg");
    sheet.setAttribute("aria-hidden","true");
    sheet.style.cssText="position:absolute;width:0;height:0;overflow:hidden;pointer-events:none";
    definitions=create("defs");
    sheet.append(definitions);
    document.body.append(sheet);
  }
  if (!inlinePaths.has(index)) {
    const node=create("path");
    node.id="mn-glyph-"+index;
    node.setAttribute("d",glyphs[index]);
    definitions.append(node);
    inlinePaths.set(index,"#"+node.id);
  }
  return inlinePaths.get(index);
}

function shape(ops) {
  const group=create("g");
  group.setAttribute("stroke","none");
  group.setAttribute("pointer-events","none");
  for(const [i,s,t,x,y] of ops) {
    const use=create("use");
    use.setAttribute("href",glyphId(i));
    use.setAttribute("transform","matrix("+[s,0,0,t,x,y].join(" ")+")");
    group.append(use);
  }
  return group;
}

export function htmlMath(node,key=node.textContent.trim()) {
  const formula=notation(key);
  if (!formula) return false;
  if (node.firstElementChild?.dataset?.notation===key) return true;
  const [w,y,h,ops]=formula;
  const svg=create("svg");
  svg.dataset.notation=key;
  svg.setAttribute("role","img");
  svg.setAttribute("aria-label",key);
  svg.setAttribute("focusable","false");
  svg.setAttribute("viewBox",[0,y,w,h].join(" "));
  svg.setAttribute("fill","currentColor");
  svg.style.cssText="display:inline-block;overflow:visible;flex:none;margin:0;padding:0;pointer-events:none;max-width:none;"+
    "width:"+w/1000+"em;height:"+h/1000+"em;vertical-align:"+(-(y+h)/1000)+"em";
  const title=create("title");
  title.textContent=key;
  svg.append(title,shape(ops));
  node.replaceChildren(svg);
  return true;
}

export function drawMath(ctx,key,x,y,colour,size) {
  const data=notation(key);
  if (!data || !globalThis.Path2D?.prototype.addPath) return false;
  const [width,top,height,ops]=data;
  if(!canvasPaths.has(key)) {
    const path=new Path2D();
    for(const [i,s,t,dx,dy] of ops) {
      if(!outlines.has(i)) outlines.set(i,new Path2D(glyphs[i]));
      path.addPath(outlines.get(i),new DOMMatrix([s,0,0,t,dx,dy]));
    }
    canvasPaths.set(key,path);
  }
  ctx.save();
  ctx.translate(x,y);
  ctx.scale(size/1000,size/1000);
  ctx.translate(-width/2,-top-height/2);
  ctx.fillStyle=colour;
  ctx.fill(canvasPaths.get(key));
  ctx.restore();
  return true;
}

// Retain the original text for search, copying, accessibility and the
// no-script view. Measure in SVG user units, also for responsive diagrams.
const typeset=new WeakMap();
export function svgMath(root) {
  const changes=[];
  for (const text of root.querySelectorAll("svg text")) {
    const key=text.dataset.notationKey||text.textContent.trim().replace(/\s+/g," ");
    const data=notation(key);
    // Keep the native tspans when different parts refer to different marks.
    // Updating a readout can also change a typeset label back to plain text.
    const spans = text.querySelectorAll("tspan");
    const fill = getComputedStyle(text).fill;
    const inks = data && spans.length ? new Set([...text.childNodes]
      .filter(n=>n.textContent.trim()).map(n=>n.nodeType===1 ? getComputedStyle(n).fill : fill)) : null;
    if(!data || inks?.size > 1){
      const previous=typeset.get(text);
      if(previous){
        previous.group.remove();
        text.style.opacity=previous.opacity;
        typeset.delete(text);
      }
      continue;
    }
    const [w,top,h,ops]=data;
    const box=text.getBBox();
    if(!box.width||!box.height)continue;
    const style=getComputedStyle(text);
    const scale=Math.min(parseFloat(style.fontSize)*1.1/1000,(box.width*1.12+4)/w);
    const left=box.x+(box.width-w*scale)/2;
    const baseline=box.y+box.height/2-(top+h/2)*scale;
    const transform=(text.getAttribute("transform")||"")+" translate("+left+" "+baseline+") scale("+scale+")";
    changes.push({text,key,ops,fill:inks?.values().next().value || fill,transform});
  }
  for(const {text,key,ops,fill,transform} of changes) {
    let item=typeset.get(text);
    if (!item||item.key!==key) {
      item?.group.remove();
      const group=shape(ops);
      group.dataset.formula=key;
      group.setAttribute("aria-hidden","true");
      text.before(group);
      const opacity=item?.opacity ?? text.style.opacity;
      text.style.opacity="0";
      typeset.set(text,item={key,group,opacity});
    }
    item.group.style.fill=fill;
    item.group.setAttribute("transform",transform);
  }
}

export function watchFigures(selector) {
  const figures=[...document.querySelectorAll(selector)];
  if(!figures.length)return;
  const refresh=()=>figures.forEach(svgMath);
  const resize=new ResizeObserver(items=>items.forEach(item=>svgMath(item.target)));
  figures.forEach(figure=>resize.observe(figure));
  new MutationObserver(refresh).observe(document.documentElement,{attributes:true,attributeFilter:["data-theme"]});
  document.fonts.ready.then(refresh);
}

export function walkMath(figure) {
  svgMath(figure);
  for(const label of figure.querySelectorAll("figcaption b,.bm-label"))htmlMath(label);
  readoutMath(figure);
}

export function readoutMath(figure) {
  for(const label of figure.querySelectorAll("[data-bm-readout] .r-blue,[data-bsg-readout] :is(.r-mint,.r-gold)"))htmlMath(label);
  const relation=/ [=≈] /;
  for(const line of figure.querySelectorAll(":is([data-bm-readout],[data-bsg-readout])>span")) {
    if(line.firstElementChild?.classList.contains("bm-symbol"))continue;
    if(htmlMath(line))continue;
    const op=Array.from(line.childNodes).find(node=>node.nodeType===3&&relation.test(node.textContent));
    if(!op)continue;
    const range=document.createRange();
    range.setStart(line,0);
    range.setEnd(op,op.textContent.search(relation));
    const symbol=document.createElement("span");
    symbol.className="bm-symbol";
    if(!htmlMath(symbol,range.toString().trim()))continue;
    range.deleteContents();
    line.prepend(symbol);
  }
}
