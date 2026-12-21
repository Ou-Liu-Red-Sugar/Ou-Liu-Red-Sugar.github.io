/* Compare a transition across a triple overlap with its factorization.
   Every displayed number is computed from the two selected maps. */
import {eqLabel as eq,formula} from "./geometry-type.js";
const p=(d,c)=>'<path class="'+c+'" d="'+d+'"/>';
const pt=(x,y,r,c)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" class="'+c+'"/>';
const minus=n=>String(n).replace("-","−");
const word=(x,y,v,c="")=>'<text x="'+x+'" y="'+y+'" class="ex-label '+c+'" text-anchor="middle">'+v+'</text>';
const point=(x,y,n)=>pt(x,y,23,"descent-node")+eq(x,y+6,n,"object");
function arrow(x,y,u,v,c){
  const a=Math.atan2(v-y,u-x),k=Math.cos(a),l=Math.sin(a);
  const x2=u-28*k,y2=v-28*l;
  return p("M"+(x+28*k)+" "+(y+28*l)+"L"+x2+" "+y2,c)+
    '<g transform="translate('+x2+','+y2+') rotate('+a*180/Math.PI+')">'+p("M-7 -4 0 0-7 4",c)+'</g>';
}
export function descentPlate(t){
  const title=t("同一向量，两条换基路线","One vector, two changes of coordinates");
  const types=[t("直接乘 6","Direct factor 6"),t("改成乘 5","Change it to 5")];
  return {title,types,range:[[0,1],[-2,2]],start:[0,1],
    frame(){
      return '<div class="plate-head"><span>'+title+'</span></div>'+
        '<div class="geo-options" role="group" aria-label="'+t("从第一片到第三片","From the first chart to the third")+'">'+
        types.map((v,i)=>'<button type="button" data-geo-case="'+i+'">'+v.slice(0,-1)+formula(v.slice(-1))+'</button>').join("")+
        '</div><div class="geo-art"></div><div class="geo-sliders"><label><span>'+formula("a")+'</span>'+
        '<input data-axis="1" type="range" min="-2" max="2"><output></output></label></div>'+
        '<figcaption aria-live="polite"></figcaption>'+
        '<button class="plate-question" type="button" data-ask><img src="/notebook/anima/dragon-cocycle.png" alt="" loading="lazy"><span></span></button>';
    },
    ask(s){
      if(!s[0]){s[0]=1;s[1]=0;}
      else if(s[1]===0)s[1]=1;
      else s[0]=0;
    },
    update(art,[k,x]){
      const direct=6-k,a=direct*x,b=6*x;
      let m=point(47,129,"a")+point(184,41,"b")+point(321,129,"c")+
        arrow(47,129,184,41,"descent-via")+arrow(184,41,321,129,"descent-via")+
        arrow(47,129,321,129,"descent-direct")+
        eq(101,65,"× 2","f")+eq(268,65,"× 3","f")+eq(184,151,"× "+direct,"g")+
        eq(47,178,"a = "+minus(x),"object")+eq(184,89,"b = "+minus(2*x),"f")+
        eq(321,178,"c = ?","object");
      m+=p("M10 193H358","guide");
      const center=184,u=center+a*12,v=center+b*12;
      m+=word(57,214,t("经第二片","Via chart 2"),"ink")+
        eq(234,215,"c = 3b = "+minus(b),"f")+
        word(57,330,t("直接换基","Direct"),"g")+
        eq(234,331,"c = "+direct+"a = "+minus(a),"g");
      m+=p("M22 259H346l-6-3m6 3-6 3","axes");
      for(let i=-12;i<=12;i++){
        const h=i%6===0?6:2.6;
        m+=p("M"+(center+i*12)+" "+(259-h)+"v"+2*h,i%6===0?"axes":"guide");
        if(i%6===0)m+=eq(center+12*i,303,minus(i),"axis");
      }
      m+=p("M"+v+" 225v25m-4-5 4 5 4-5","descent-via")+p("M"+u+" 284v-16m-4 5 4-5 4 5","descent-direct");
      m+=pt(v,259,5.5,"real-lift")+pt(u,259,8,"descent-ring");
      const desc=["a = "+x,"b = "+(2*x),"3b = "+b,direct+"a = "+a];
      art.innerHTML='<svg role="img" aria-label="'+desc.join(", ")+'" viewBox="0 0 368 344">'+m+'</svg>';
      const q=art.parentElement.querySelector("[data-ask] span");
      q.textContent=!k?t("我把换基系数改了，两边怎么还一样？","I changed the factor. Why do both answers still agree?"):
        x===0?t("换一个非零向量试试。","Try a nonzero vector."):t("把两条路线重新接好。","Make the two routes agree again.");
      const note=!k?t("绿点和红圈重合。两段换基合起来是乘 6，所以不论怎样选 a，直接换和分两次换的结果都相同。","The dot and ring coincide. The two changes compose to multiplication by 6, so both routes agree for every input."):
        x===0?t("验算的刚好是零向量。两个线性映射都把零送到零，只验这个向量，任何一个换基系数都能过关。","We tested only the zero vector. Both linear maps take zero to zero. This test alone would accept any change of basis."):
        t("同一向量在第三片上得到了两个坐标。只要找到一个这样的向量，就知道两条路线给出的映射不同。","The same vector now has two coordinates in the third chart. A single example like this proves that the two maps disagree.");
      return {outputs:[minus(x)],note,description:desc};
    }
  };
}

/* Localizing a cyclic group at 2, 3 or 6. The highlighted fibers are
   computed from the actual residues, so a failed cover has a visible kernel. */
export function coverPlate(t){
  const pairs=[[2,3],[2,6],[3,6]];
  const title=t("只看两次局部化，还能认出原来的数吗？","Can two localizations recover a residue?");
  const types=pairs.map(([a,b])=>"D("+a+"), D("+b+")");
  const xs=(r,n)=>n===1?208:81+253*r/(n-1);
  const ring=n=>n===1?"0":"ℤ/"+n;
  const rows=(n,y,chosen,cls,other=[])=>{
    let g=eq(33,y+5,ring(n),"object");
    for(let i=0;i<n;i++){
      const x=xs(i,n);
      g+=pt(x,y,15,i===chosen?"residue "+cls:"residue")+
        (other.includes(i)?pt(x,y,19,"same-value"):"")+eq(x,y+5.4,i,"object");
    }
    return g;
  };
  function ties(x,y,n,value,cls){
    const dest=xs(value%n,n),upper=y<155;
    const y1=155+(upper?-20:20),y2=y+(upper?19:-19),mid=(y1+y2)/2;
    return p("M"+x+" "+y1+"C"+x+" "+mid+" "+dest+" "+mid+" "+dest+" "+y2,cls);
  }
  return {title,types,range:[[0,2],[0,5]],start:[0,3],
    frame(){return '<div class="plate-head"><span>'+title+'</span></div>'+
      '<div class="geo-options" role="group" aria-label="'+t("选两片","Choose two opens")+'">'+
      types.map((v,i)=>'<button type="button" data-geo-case="'+i+'">'+formula(v)+'</button>').join("")+
      '</div><div class="geo-art"></div>'+
      '<div class="geo-sliders"><label><span>'+formula("n")+'</span><input type="range" data-axis="1" min="0" max="5"><output></output></label></div>'+
      '<div class="jet-result"></div><figcaption aria-live="polite"></figcaption>';},
    grab(art,paint){
      art.addEventListener("click",e=>{
        const el=e.target.closest("[data-residue]");
        if(el)paint({1:Number(el.dataset.residue)});
      });
    },
    update(art,[j,x]){
      const [a,b]=pairs[j],u=6/a,v=6/b;
      const aliases=Array.from({length:6},(_,i)=>i).filter(i=>i!==x&&i%u===x%u&&i%v===x%v);
      let g="";
      for(const [m,n,y,c] of [[a,u,51,"descent-via"],[b,v,259,"descent-direct"]]){
        const hi=y<155;
        g+=eq(34,hi?21:298,"D("+m+")",hi?"f":"g")+
          eq(207,hi?21:298,"ℤ[1/"+m+"] ⊗ ℤ/6 ≅ "+ring(n),hi?"f":"g");
        for(let i=0;i<6;i++){
          if(i===x)continue;
          g+=ties(xs(i,6),y,n,i,aliases.includes(i)?"same-value":"guide");
        }
        g+=ties(xs(x,6),y,n,x,c)+rows(n,y,x%n,hi?"first":"last");
        const dx=xs(x%n,n),dy=hi?70:240;
        g+=p("M"+(dx-4)+" "+(dy+(hi?5:-5))+"L"+dx+" "+dy+"l4 "+(hi?5:-5),c);
        g+=p("M33 "+(hi?129:181)+"v"+(hi?"-45m-4 6 4-6 4 6":"45m-4 -6 4 6 4 -6"),"axes");
      }
      g+=rows(6,155,x,"start",aliases);
      for(let i=0;i<6;i++)g+='<rect x="'+(xs(i,6)-23)+'" y="131" width="46" height="48" data-residue="'+i+'" style="fill:transparent;stroke:none;cursor:pointer"/>';
      const record=""+x+" ↦ ("+(x%u)+", "+(x%v)+")";
      const result=j?t("也可能是 ","Or ")+aliases.join(", "):t("唯一原像","Unique preimage");
      art.innerHTML='<svg role="img" viewBox="0 0 367 310" aria-label="'+types[j]+", "+record+", "+result+'">'+g+'</svg>';
      const view=art.parentElement.querySelector(".jet-result");
      view.innerHTML=formula(record)+'<strong class="'+(j?"fails":"holds")+'">'+(j?
        t("也可能是 ","Or ")+formula(aliases.join(", ")):result)+'</strong>';
      const note=j===0?
        t("倒置 2 后只剩模 3 的余数，倒置 3 后只剩模 2 的余数。若两个数的两份余数都相同，差就被 6 整除。因此中间一排没有两个数会同时走到相同的终点。","Inverting 2 retains the residue modulo 3. Inverting 3 retains the residue modulo 2. Equal residues in both rows force the difference to be divisible by 6. Each pair thus identifies a single middle entry."):
        (j===1?
        t("下面这一片把 6 也倒置了，整个模都变为零。两片都漏掉素理想 (2)，相差 3 的两个数再也分不开。","The lower chart inverts 6, so the module there is zero. Both opens miss the prime (2). Elements differing by 3 have identical images."):
        t("两片都漏掉素理想 (3)，只剩奇偶性可查。虚线圈出的两个数与所选的数在两边都有相同的像。","Both opens miss the prime (3). Only parity remains. The two dashed circles mark other elements with the same pair of images."));
      return {outputs:[String(x)],note,description:[record,result]};
    }
  };
}
