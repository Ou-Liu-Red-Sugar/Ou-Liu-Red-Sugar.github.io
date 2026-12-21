/* The positions below follow PhotoSeat and the destinations of the Chinese edition. */
export function mountAlbum(root,tr){
  const q=(s,p=root)=>p.querySelector(s);
  const many=(s,p=root)=>[...p.querySelectorAll(s)];
  const notify=()=>root.dispatchEvent(new Event("a-state"));
  const photos=[
    {
      path:"AG-zh",file:"one",credit:tr("咕嘎　摄","Photo by Guga"),
      seats:[
        ["菲比啾比","Feibi Jiubi",.231,"2",9],
        ["弗糯糯","Fu Nuonuo",.164,"275",282],
        ["大肥鱼","Big Fish",.201,"186",193],
        ["大肥龙","Big Dragon",.174,"31",38],
        ["哈基米","Hajimi",.230,"vi",6]
      ],
      chapters:["preface","ch01","ch02","ch03","ch04","ch05","ch06","ch07","ch08","ch09","ch10","ch11","appA","appB"],
      folios:["vii",54,98,138,161,184,214,237,272,307,340,361,386,411],
      pages:[7,61,105,145,168,191,221,244,279,314,347,368,393,418]
    },{
      path:"Motivic-zh",file:"two",credit:tr("哈基米　摄","Photo by Hajimi"),
      seats:[
        ["谷歌猪","Google Pig",.171,"14",20],
        ["黍","Shu",.199,"33",39],
        ["年","Nian",.159,"71",77],
        ["夕","Xi",.199,"17",23],
        ["咕嘎","Guga",.272,"60",66]
      ],
      chapters:["pig","shu","nian","xi","guga"],
      folios:["vi",22,53,63,143],pages:[6,28,59,69,149]
    }
  ];
  const nav=q("#seats"),img=q("#photo-img"),credit=q("#credit"),status=q("#camera-msg"),initial=status.textContent;
  const dlg=q(".a-secret"),mirror=q("#mirror"),rice=q("#rice"),swap=q("#swap");
  const path="/notebook/anima/";
  const pdf=(v,n)=>"/papers/notes/"+photos[v].path+".pdf#page="+n;
  const label=n=>tr("第 "+n+" 页","p. "+n);
  let volume=0,frame=0,face="xi",loaded=false;
  function photo(index,find=false){
    volume=index===1?1:0;
    const data=photos[volume];
    img.src=path+data.file+".png";
    img.alt=data.seats.map(s=>tr(s[0],s[1])).join(" · ");
    credit.textContent=data.credit;
    credit.setAttribute("aria-label",data.credit+" · "+tr("到另一本书里找摄影师","Find the photographer in the other book"));
    status.textContent=find?(volume===1?tr("找到了！给卷一拍照的咕嘎坐在最右边。","Found Guga, Volume I’s photographer, on the far right."):tr("给卷二拍照的哈基米也在最右边。","Here is Hajimi, Volume II’s photographer, on the far right.")):initial;
    nav.replaceChildren();
    data.seats.forEach(([cn,en,w,folio,n],i)=>{
      const a=document.createElement("a");
      const name=tr(cn,en);
      a.href=pdf(volume,n);a.rel="noopener";a.target="_blank";a.hreflang="zh";
      a.style.width=(w*100)+"%";
      a.setAttribute("aria-label",name+" · "+label(folio)+" · PDF");
      if(find&&i===4)a.className="a-found";
      const caption=document.createElement("span"),number=document.createElement("small");
      caption.textContent=name;number.textContent=folio;caption.append(number);a.append(caption);nav.append(a);
    });
    for(const btn of many("[data-album]"))btn.setAttribute("aria-pressed",String(Number(btn.dataset.album)===volume));
  }
  function drawStory(current,index){
    const subject=photos[volume],total=subject.chapters.length;
    frame=((Math.round(index)%total)+total)%total;
    const location=label(subject.folios[frame]);
    const img=q(".a-frame img",current);
    img.src=path+"tail-"+subject.chapters[frame]+".png";
    img.alt=tr("章末插画","Story illustration")+" · "+location;
    const parent=current.parentElement;
    const count=q("[data-count]",parent);
    count.textContent=(frame+1)+" / "+total;
    count.setAttribute("role","status");
    const a=q("[data-original]",parent);
    a.href=pdf(volume,subject.pages[frame]);
    a.textContent=location+" · PDF ↗";
  }
  function change(v,i=0,find=false){
    photo(v,find);
    drawStory(q("#album [data-story]"),i);
    notify();
  }
  for(const btn of many("[data-album]"))btn.addEventListener("click",()=>change(Number(btn.dataset.album)));
  credit.addEventListener("click",()=>change(1-volume,0,true));
  for(const el of many("[data-story]")){
    el.addEventListener("click",e=>{
      const btn=e.target.closest("button");if(!btn)return;
      drawStory(el,frame+Number(btn.dataset.delta||1));notify();
    });
    el.addEventListener("keydown",e=>{
      if(!["ArrowLeft","ArrowRight"].includes(e.key))return;
      e.preventDefault();drawStory(el,frame+(e.key==="ArrowLeft"?-1:1));notify();
    });
  }
  function pair(which,animate=false){
    face=which==="nian"?"nian":"xi";
    const nian=face==="nian";
    const portrait=q("img",swap);
    portrait.src=path+face+".png";
    portrait.alt=nian?tr("年","Nian"):tr("夕","Xi");
    swap.classList.toggle("moving",animate);
    swap.classList.toggle("flip",nian);
    swap.setAttribute("aria-label",nian?tr("71 翻回 17","Turn 71 back to 17"):tr("17 翻成 71","Reverse 17 to 71"));
    q("[data-source-page]").href=pdf(1,nian?77:23);
    q("[data-source-page]").textContent=label(nian?71:17)+" · PDF ↗";
    for(const p of many("[data-face]"))p.hidden=p.dataset.face!==face;
  }
  for(const b of [swap,q("#flip-folio")])b.addEventListener("click",e=>{
    pair(face==="xi"?"nian":"xi",e.detail>0);
    notify();
  });
  function peek(id,i=2){
    mirror.hidden=id==="rice";rice.hidden=!mirror.hidden;
    q("#secret-label").textContent=mirror.hidden?tr("三颗饭团","Three rice balls"):tr("页码的另一面","The other side of a page number");
    if(mirror.hidden){volume=0;drawStory(q("[data-story]",rice),i);}
    else pair(id);
    if(!dlg.open)dlg.showModal();
  }
  dlg.addEventListener("close",notify);
  for(const b of many("[data-friend]"))b.addEventListener("click",()=>{peek(b.dataset.friend);notify();});
  return {
    read(params,page,hint){
      const i=parseInt(params.get("scene")||"0",10);
      const index=Number.isFinite(i)?i:0;
      if(page==="album"){
        const v=Number(hint||params.get("album")||0)===1?1:0;
        photo(v);drawStory(q("#album [data-story]"),index);loaded=true;
      }
      const egg=params.get("egg");
      if(page==="G4NW"&&(egg==="xi"||egg==="nian"))peek(egg);
      if(page==="G3AJ"&&egg==="rice")peek(egg,index);
    },
    write(url,page){
      if(page==="album"&&loaded){
        if(volume)url.searchParams.set("album","1");
        if(frame)url.searchParams.set("scene",String(frame));
      }
      if(dlg.open){
        url.searchParams.set("egg",mirror.hidden?"rice":face);
        if(mirror.hidden)url.searchParams.set("scene",String(frame));
      }
    }
  };
}
