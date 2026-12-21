/* Follow both ends of y=x² in the single chart Y=1. The line at infinity
   is visible here, so neither a second projection nor a moving scale is needed. */
import {eqLabel as eq,formula} from "./geometry-type.js";

const path=(d,c)=>'<path d="'+d+'" class="'+c+'"/>';
const pt=(x,y,r,c)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" class="'+c+'"/>';
const point=(x,y,side)=>pt(x,y,side<0?7.8:5,side<0?"curve-ring":"curve-dot");
const word=(x,y,v,c="")=>'<text x="'+x+'" y="'+y+'" class="ex-label '+c+'" text-anchor="middle">'+v+'</text>';

export function projectivePlate(t){
  const title=t("抛物线的两端会落在同一个点吗？","Do both ends reach the same point?");
  const types=["|t| = 1","|t| = 2","|t| = 4","|t| → ∞"];
  return {title,types,start:[1],range:[[0,3]],
    frame(){
      return '<div class="plate-head"><span>'+title+'</span></div>'+
        '<div class="geo-options" role="group" aria-label="'+t("沿两端走远","Follow both ends")+'">'+
        types.map((s,i)=>'<button type="button" data-geo-case="'+i+'">'+formula(s)+'</button>').join("")+
        '</div><div class="geo-art"></div><figcaption aria-live="polite"></figcaption>';
    },
    update(art,[j]){
      const end=j===3,d=2**j,a=end?0:1/d;
      const x=180,y=160,r=112;
      const frac=n=>end?"0":n===1?"1":"1/"+n;
      const negative=end?"0":"−"+frac(d);
      const pair=s=>"("+s+", "+frac(d*d)+")";
      let g=path("M180 178V21l-4 6m4-6 4 6","axes")+
        path("M17 160H343l-6-4m6 4-6 4","at-infinity")+
        eq(165,24,"v","axis")+eq(343,179,"u","axis")+
        eq(128,86,"v = u²","object")+
        word(183,204,t("无穷远直线","Line at infinity"))+eq(265,205,"v = 0","axis");
      for(const i of [-1,-.5,.5,1]){
        const xx=x+r*i;
        g+=path("M"+xx+" 156v8","axes");
        if(Math.abs(i)===1)g+=eq(xx,181,i<0?"−1":"1","axis");
      }
      // The quadratic Bézier is the exact parabola through (±1,1) in this chart.
      g+=path("M68 48Q180 272 292 48","curve-graph");
      for(const sign of [-1,1]){
        for(let h=0;h<j;h++){
          const q=1/(2**h);
          g+=pt(x+sign*r*q,y-r*q*q,3.2,"curve-was");
        }
        const xx=x+sign*r*a,yy=y-r*a*a;
        if(!end)g+=path("M"+xx+" "+yy+"V160","curve-guide");
        const v=sign<0?negative:frac(d);
        g+=point(sign<0?14:216,18,sign)+eq(sign<0?90:290,23,pair(v),"object "+(sign>0?"f":"g"));
      }
      g+=point(x+r*a,y-r*a*a,1)+point(x-r*a,y-r*a*a,-1);
      if(end)g+=eq(182,132,"[0:1:0]","object");
      const note=end?
        t("两个标记重合在原点。这里固定了 Y = 1，原点对应上面写出的射影点。抛物线在此与无穷远直线相切。","The marks coincide at the origin. With Y = 1 this gives the projective point shown above. The parabola is tangent to the line at infinity here."):
        j===0?t("红圈来自左端，绿点来自右端。把参数的绝对值从 1 换成 2，观察两点离横轴还有多远。","The ring comes from the left end and the dot from the right. Change the magnitude of the parameter from 1 to 2 and watch their height above the axis."):
        t("两个横坐标互为相反数，高度相同。把参数的绝对值再加倍，两点到纵轴的距离减半，到横轴的距离缩为四分之一。","The horizontal coordinates have opposite signs and the heights agree. Each doubling halves the distance to the vertical axis and quarters the height above the horizontal one.");
      const description=["Y = 1","v = u²","v = 0",pair(negative),pair(frac(d))];
      art.innerHTML='<svg viewBox="0 0 360 218" role="img" aria-label="'+description.join(", ")+'">'+g+'</svg>';
      return {note,description};
    }
  };
}
