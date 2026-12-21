/* Controls use native MathML, vector labels use STIX mathematical alphabets.
   Only for the small, closed vocabulary produced by our drawing functions.
   General TeX is parsed at publication time, never evaluated in the browser. */
const sup="⁰¹²³⁴⁵⁶⁷⁸⁹⁻⁺",sub="₀₁₂₃₄₅₆₇₈₉₋₊";
const translate=(s,alphabet)=>[...s].map(char=>"0123456789−+"[alphabet.indexOf(char)]).join("");
const operator=new Set(["Re","Im","ord","mod","sin","cos","exp","deg","dim","Spec","ker","im","id"]);
const mrow=items=>"<mrow>"+items.join("")+"</mrow>";
const escape=s=>s.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;");
export const wrapMath=body=>'<math data-label="" xmlns="http://www.w3.org/1998/Math/MathML">'+body+'</math>';
const symbols=/[A-Za-zΑ-ωℙℝℂℤ𝕋𝔾𝔸𝔽𝒪]/u;
const script=(base,child,mode)=>"<"+mode+">"+base+child+"</"+mode+">";
const tokens=/√\d+|\d+(?:\.\d+)?|[⁰¹²³⁴⁵⁶⁷⁸⁹⁻⁺]+|[₀₁₂₃₄₅₆₇₈₉₋₊]+|Re|Im|ord|mod|cos|sin|exp|Spec|dim|ker|deg|im|id|\S/gu;
export function row(value){
  const atoms=[];
  const parts=String(value).match(tokens)||[];
  for(const [n,atom] of parts.entries()){
    if(atom==="("&&parts[n+1]==="mod")atoms.push('<mspace width=".32em"/>');
    if(atom.startsWith("√"))atoms.push("<msqrt><mn>"+atom.slice(1)+"</mn></msqrt>");
    else if("()[]{}".includes(atom))atoms.push('<mo lspace="0" rspace="0" stretchy="false">'+atom+'</mo>');
    else if(atom==="mod")atoms.push('<mo lspace="'+(parts[n-1]==="("?"0":".22em")+'" rspace=".22em">mod</mo>');
    else if(operator.has(atom))atoms.push('<mi mathvariant="normal">'+atom+'</mi>'+(symbols.test(parts[n+1]||"")?'<mspace width=".18em"/>':""));
    else if(symbols.test(atom))atoms.push("<mi>"+atom+"</mi>");
    else if(/^\d/.test(atom))atoms.push("<mn>"+atom+"</mn>");
    else if(atom==="¼"||atom==="½")atoms.push("<mfrac><mn>1</mn><mn>"+(atom==="¼"?4:2)+"</mn></mfrac>");
    else if(sup.includes(atom[0])||sub.includes(atom[0])){
      const above=sup.includes(atom[0]);
      const exp=translate(atom,above?sup:sub);
      atoms.push(script(atoms.pop()||"<mrow/>",row(exp),above?"msup":"msub"));
    }else if(atom===":")atoms.push('<mo lspace=".12em" rspace=".12em">:</mo>');
    else if(atom==="/")atoms.push('<mo lspace=".06em" rspace=".06em">/</mo>');
    else if(atom==="?"||atom==="°")atoms.push("<mtext>"+(atom==="?"?" ":"")+atom+"</mtext>");
    else atoms.push("<mo>"+escape(atom)+"</mo>");
  }
  return mrow(atoms);
}
export const formula=value=>wrapMath(row(value));

// Native MathML may render in a button without contributing to its name.
// Keep formulas in running text navigable. Only name interactive controls.
function spokenPart(node) {
  if (node.nodeType===Node.TEXT_NODE) return node.data;
  if (node.nodeType!==Node.ELEMENT_NODE || node.matches("annotation,svg,output,[aria-hidden=true]")) return "";
  const parts=Array.from(node.childNodes,spokenPart);
  switch(node.localName) {
    case "msup": return parts[0]+"^"+parts[1];
    case "msub": return parts[0]+"_"+parts[1];
    case "msubsup": return parts[0]+"_"+parts[1]+"^"+parts[2];
    case "mfrac": return parts[0]+"/"+parts[1];
    case "msqrt": return "√("+parts.join("")+")";
    case "br": return " ";
    case "span": return " "+parts.join("")+" ";
    default: return parts.join("");
  }
}
export function nameControls(parent){
  for(const node of parent.querySelectorAll("button,summary,a[href],label")){
    const target=node.localName==="label"?node.querySelector("input"):node;
    if(!target||target.hasAttribute("aria-label")||target.hasAttribute("aria-labelledby"))continue;
    if(node!==target||node.querySelector("math")){
      const name=spokenPart(node).replace(/\s+/g," ").trim();
      if(name)target.setAttribute("aria-label",name);
    }
  }
}
const mathOnly=value=>{
  const s=String(value);
  if(/^[\d\sxyabuvrstXYZUVW¹²³⁴·=()−,+.<>≠]+$/u.test(s))return true;
  return !/[\u3400-\u9fff]/.test(s)&&!/[a-z]{2,}/i.test(s.replaceAll(/\b(?:Re|Im|ord|mod|exp|cos|sin|deg|dim|Spec|ker|im|id)\b/g,""));
};
// SVG coordinates already incorporate the viewBox and all ancestor transforms.
// Keeping the text in that coordinate system avoids a separate HTML layer
// for each label when WebKit composites a scrolled or flipped diagram.
function mathGlyph(token){
  if(token==="h")return "ℎ";
  if(/^[a-z]$/.test(token))return String.fromCodePoint(0x1d44e+token.codePointAt(0)-97);
  if(/^[A-Z]$/.test(token))return String.fromCodePoint(0x1d434+token.codePointAt(0)-65);
  if(/^[α-ω]$/.test(token))return String.fromCodePoint(0x1d6fc+token.codePointAt(0)-0x3b1);
  if(/^[Α-Ω]$/.test(token))return String.fromCodePoint(0x1d6e2+token.codePointAt(0)-0x391);
  return token;
}
function vectorMath(s){
  const parts=s.match(tokens)||[];
  return escape(parts.map((atom,i)=>{
    if(/^[=≠≡<>≈≅↦→⟶⇔⊗∧]$/u.test(atom))return " "+atom+" ";
    if(/^[+±×·]$/.test(atom)||atom==="−"&&i&&!/^[=(\[:,<>±]$/.test(parts[i-1]))return " "+atom+" ";
    if(atom===",")return ", ";
    if(atom===":")return " : ";
    if(operator.has(atom))return (atom==="mod"?" ":"")+atom+" ";
    return mathGlyph(atom);
  }).join(""));
}
export function eqLabel(x,y,value,cls="",side="middle",color="",size=0){
  const s=String(value),mixed=!mathOnly(s);
  const attr=(color?"color:"+color+";":"")+(size?"font-size:"+size+"px;":"");
  const inline=mixed?inlineWords(s,token=>'<tspan class="math-run">'+vectorMath(token)+'</tspan>'):"";
  if(mixed&&!inline.includes("<tspan")){
    return '<text x="'+x+'" y="'+y+'" class="'+cls+'" text-anchor="'+side+'"'+
      (color?' fill="'+color+'"':"")+(size?' font-size="'+size+'"':"")+'>'+escape(s)+'</text>';
  }
  const content=mixed?inline:cls.includes("classes")?s.split(/\s{2,}/).map(vectorMath).join(" "):vectorMath(s);
  return '<text x="'+x+'" y="'+y+'" text-anchor="'+side+'" class="equation '+cls+(mixed?' mixed':'')+
    '" aria-label="'+escape(s).replaceAll('"','&quot;')+'" style="'+attr+'">'+content+'</text>';
}
export function uiLabel(value){
  const s=String(value);
  return mathOnly(s)?formula(s):inlineWords(s,formula);
}
function inlineWords(s,render){
  // In prose we only recognize isolated variable names and small equations
  // used by these controls. Keep the English articles and the letter I roman.
  const english=/[a-z]{2,}/i.test(s);
  return escape(s).replace(/(?<![A-Za-z])(?:\[(?:\d+|[stu]):(?:\d+|[stu])\]|\([abxyst01], ?[abxyst01]\)|[a-zA-Zθκ𝔾𝔽ℂℝℤε][⁻¹²³₀₁₅]?|\d+(?:\.\d+)?ε?)(?:\s*[=≠]\s*(?:[ab]\s*=\s*)?−?(?:\d+ε?|\w))?(?![A-Za-z])/gu,
    token=>english&&/^[aAI]$/.test(token)&&s!=="Only a remains"?token:render(token));
}
