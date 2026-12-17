import { motionIcon } from "./math-motion.js";
// The square in EquationsAndModules with opposite sides identified.
// Its two real circles, three rational points and omitted point O are marked
// on a topological model, not a metric embedding of the algebraic curve.
for (const stage of document.querySelectorAll(".mn-intro[data-field], .eqn-curve[data-field]")) {
  mountTorus(stage, document.body.dataset.lang === "zh");
}

function mountTorus(stage, zh) {
  const canvas = stage.querySelector("canvas");
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  const fields = stage.querySelector(".mn-fields");
  const rotate = stage.querySelector(".mn-rotate");
  motionIcon(rotate);
  const curve = stage.querySelector(".mn-curve");
  const compare = stage.classList.contains("eqn-curve");
  const dots = [...stage.querySelectorAll("[data-eqn-point]")];
  const follow=stage.querySelector(".eqn-track span");
  const prompt=follow?.textContent;
  let selected = "";
  const motion = matchMedia("(prefers-reduced-motion: reduce)");
  const tau = Math.PI * 2;
  // u runs along the tube and v around it. Map the two horizontal
  // lines of the square to u=0 and u=π. Both marked pairs differ by π in v.
  const n = 108, m = 48;
  const markers = new Map([[0,"hole"],[m/2,"plus"],[n*m/2,"minus"],[n*m/2+m/2,"zero"]]);
  const mesh = Array.from({length:n * m}, (_, index) => {
    const u = Math.floor(index / m) * tau / n, v = index % m * tau / m + 1.95;
    const r = 1 + .36 * Math.cos(v);
    return {
      x:r * Math.cos(u), y:r * Math.sin(u), z:.36 * Math.sin(v),
      nx:Math.cos(u) * Math.cos(v), ny:Math.sin(u) * Math.cos(v), nz:Math.sin(v),
      sx:0, sy:0, depth:0, light:0
    };
  });
  let yaw = -.98, tilt = 1.14, roll = .18, phase = 0;
  let running = !compare && !motion.matches, inView = true, frame = 0, last = 0, drag;
  let width, height, spectrum, pale=false, paper, locus, oval, selectedInk;
  const glow = (x,y,r,colour) => {
    const light = ctx.createRadialGradient(x,y,0,x,y,r);
    light.addColorStop(0,colour);
    light.addColorStop(1,"rgba(0,0,0,0)");
    ctx.fillStyle = light;
    ctx.fillRect(x-r, y-r, r*2, r*2);
  };
  function resize() {
    if (canvas.hidden) return;
    const rect = canvas.getBoundingClientRect();
    width = rect.width;
    height = rect.height;
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(width * ratio);
    canvas.height = Math.round(height * ratio);
    ctx.setTransform(ratio,0,0,ratio,0,0);
    ctx.lineCap = "round";
    const style = getComputedStyle(stage);
    pale = compare && document.documentElement.dataset.theme!=="dark";
    paper = compare ? style.getPropertyValue("--paper").trim() : "#0a2428";
    locus = compare ? style.getPropertyValue("--fig-gold").trim() : "#ffbb69";
    oval = compare ? style.getPropertyValue("--fig-mint").trim() : locus;
    selectedInk = compare ? style.getPropertyValue("--fig-blue").trim() : "#ff723e";
    spectrum = ctx.createLinearGradient(width*.14, height*.8, width*.86, height*.15);
    spectrum.addColorStop(0, pale ? "#124e7d" : "#5db3f6");
    spectrum.addColorStop(.42, pale ? "#106758" : "#57f4db");
    spectrum.addColorStop(.8, pale ? "#308174" : "#a6f4ca");
    spectrum.addColorStop(1, pale ? "#57805b" : "#fff4b1");
    draw();
  }
  function draw() {
    if (canvas.hidden || !width || height < 60) return;
    const ca = Math.cos(yaw), sa = Math.sin(yaw);
    const cb = Math.cos(tilt), sb = Math.sin(tilt);
    const cr = Math.cos(roll), sr = Math.sin(roll);
    const extent = Math.hypot(sr, cb * cr) + .36;
    const scale = Math.min(width/2.97, (height - (compare ? 22 : 57))/(2.1 * extent));
    ctx.clearRect(0,0,width,height);
    for (const p of mesh) {
      const x = p.x*ca - p.y*sa, xy = p.x*sa + p.y*ca;
      const y = xy*cb - p.z*sb;
      p.depth = xy*sb + p.z*cb;
      const d = scale;
      p.sx = width/2 + (x*cr - y*sr)*d;
      p.sy = height*.50 + (x*sr + y*cr)*d;
      p.light = (p.nx*sa + p.ny*ca)*sb + p.nz*cb;
    }

    // Group strokes by light level so the idle rotation needs few canvas calls.
    const paths = Array.from({length:12}, () => new Path2D());
    for (let i=0; i<n; i++) {
      for (let j=0; j<m; j++) {
        const point = mesh[i*m+j], a = mesh[((i+1)%n)*m+j], b = mesh[i*m+(j+1)%m];
        const depth = (point.depth + 1.43)/2.86;
        const shine = point.light < 0 ? depth * .15 : .22 + depth * .44 + (1-point.light)*.34;
        const path = paths[Math.max(0,Math.min(11,Math.floor(shine*12)))];
        path.moveTo(a.sx,a.sy);
        path.lineTo(point.sx,point.sy);
        path.lineTo(b.sx,b.sy);
      }
    }
    ctx.strokeStyle = spectrum;
    for (let k=0;k<paths.length;k++) {
      ctx.lineWidth = k < 2 ? .58 : .64 + k*.032;
      ctx.globalAlpha = k === 0 ? .08 : k === 1 ? .14 : k/12;
      ctx.stroke(paths[k]);
    }
    ctx.globalAlpha = 1;
    // A transparent surface still needs a visible/hidden convention. Test
    // the local normal first, then the ray through the opposite rim of the torus.
    function hidden(p) {
      if (p.light <= 0) return true;
      const x = p.x*ca - p.y*sa, y = p.x*sa + p.y*ca;
      for (let t=.035; t<1.37-p.depth; t+=.035) {
        const radius = Math.hypot(x, y+t*sb);
        if ((radius-1)**2 + (p.z+t*cb)**2 < .36**2 - .0001) return true;
      }
      return false;
    }
    // The oval contains (−1,0) and (0,0). On the other circle the
    // deleted point O is opposite (1,0). Give both the same names in all views.
    const branch = !selected ? null : selected === "plus" ? 0 : n/2;
    const tags=[];
    for (const i of [0,n/2]) {
      const loop = mesh.slice(i*m, (i+1)*m);
      const ink=i?oval:locus, muted=branch!==null && branch!==i;
      ctx.globalAlpha=muted?.31:1;
      for (const back of [true,false]) {
        ctx.beginPath();
        ctx.setLineDash(back ? [4,5] : []);
        let connected = false;
        for (let j=0; j<m; j++) {
          const p = loop[j], q = loop[(j+1)%m];
          if (hidden(p) !== back) { connected = false; continue; }
          if (!connected) ctx.moveTo(p.sx,p.sy);
          ctx.lineTo(q.sx,q.sy);
          connected = true;
        }
        ctx.strokeStyle = compare ? paper : "rgba(10,27,30,.6)";
        ctx.lineWidth = back ? 2.8 : 4;
        ctx.stroke();
        ctx.strokeStyle = compare ? ink : back ? "#ffca8c" : "#ffbb69";
        ctx.lineWidth = (back ? 1.35 : 2.15) + (branch===i ? .85 : 0);
        ctx.stroke();
      }
      ctx.globalAlpha=1;
      if (compare && !muted) {
        const title=i?(zh?"卵形支":"Oval"):(zh?"无界支":"Unbounded");
        ctx.font="600 12px system-ui,sans-serif";
        const east=loop[0].sx+loop[m/2].sx>width, south=loop[0].sy+loop[m/2].sy>height;
        const pad=ctx.measureText(title).width/2+6;
        const x=east?width-pad-(south?31:0):pad, y=south?height-11:11;
        // Stop the leader on this moving circle, away from all four marked points.
        let anchor, best=Infinity;
        for (let k=0;k<m;k++) {
          if(Math.abs(Math.sin(tau*k/m))<.45)continue;
          const p=loop[k], dist=Math.hypot(p.sx-x,p.sy-y);
          if(dist<best){best=dist;anchor=p;}
        }
        tags.push({title,x,y,anchor,ink});
      }
    }
    ctx.setLineDash([]);
    for(const {title,x,y,anchor,ink} of tags){
      ctx.beginPath();
      ctx.moveTo(x,y);
      ctx.lineTo(anchor.sx,anchor.sy);
      ctx.lineWidth=3.6;ctx.strokeStyle=paper;ctx.stroke();
      ctx.lineWidth=1.3;ctx.strokeStyle=ink;ctx.stroke();
      ctx.lineJoin="round";
      ctx.textAlign="center";ctx.textBaseline="middle";
      ctx.lineWidth=5;ctx.strokeStyle=paper;
      ctx.strokeText(title,x,y);
      ctx.fillStyle=ink;ctx.fillText(title,x,y);
    }
    const small = width < 390;
    for (const [index,point] of markers) {
      const {sx,sy} = mesh[index], hole = point === "hole";
      const active = selected === point;
      const r = active ? 5.6 : small ? 3.5 : 4.4;
      ctx.globalAlpha = selected && !active && !hole ? .34 : 1;
      if (!pale) glow(sx,sy,16,"rgba(255,165,69,.6)");
      ctx.beginPath();
      ctx.arc(sx,sy,r,0,tau);
      ctx.fillStyle = hole ? paper : active ? selectedInk : compare ? (index>=n*m/2?oval:locus) : "#ffa155";
      ctx.strokeStyle = compare ? (hole ? locus : paper) : "#fff2ce";
      ctx.lineWidth = 1.55;
      ctx.fill();
      ctx.stroke();
      ctx.globalAlpha = 1;
      if (!hole) continue;
      const note = compare ? (zh?"删去 O":"O removed") : "O";
      ctx.font = compare ? "500 12px system-ui,sans-serif" : "italic 17px Georgia,serif";
      const dx = ctx.measureText(note).width/2+8;
      const x = sx + (sx > width/2 ? -dx : dx);
      const y = sy<31 ? sy+13 : sy-13;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.lineJoin = "round";
      ctx.strokeStyle = paper;
      ctx.lineWidth = 4;
      ctx.strokeText(note,x,y);
      ctx.fillStyle = compare ? locus : "#ffedc8";
      ctx.fillText(note,x,y);
    }
  }
  function animate(now) {
    frame = 0;
    if (!inView || !running || document.hidden || canvas.hidden) return;
    if (now - last >= 1000/30) {
      // A small arc keeps both real components legible during autoplay.
      const next = phase + Math.min(now - last,55)*.00057;
      yaw += .20*(Math.sin(next)-Math.sin(phase));
      roll += .085*(Math.cos(next)-Math.cos(phase));
      phase = next;
      last = now;
      draw();
    }
    frame = requestAnimationFrame(animate);
  }
  function sync() {
    if (frame) cancelAnimationFrame(frame);
    frame = 0;
    rotate.dataset.running = String(running);
    rotate.title = running ? (zh ? "暂停旋转" : "Pause rotation") : (zh ? "旋转环面" : "Rotate torus");
    rotate.setAttribute("aria-label",rotate.title);
    if (inView && running && !document.hidden && !canvas.hidden) frame = requestAnimationFrame(animate);
  }
  function select(field) {
    stage.dataset.field = field;
    canvas.hidden = rotate.hidden = field !== "complex";
    curve.hidden = !canvas.hidden;
    for (const el of fields.children) el.setAttribute("aria-pressed",String(el.dataset.fieldChoice === field));
    for (const el of stage.querySelectorAll("[data-caption]")) el.hidden = el.dataset.caption !== field;
    resize();
    sync();
  }
  for (const btn of fields.children) btn.addEventListener("click",() => select(btn.dataset.fieldChoice));
  function highlight(point) {
    selected = point === selected ? "" : point;
    for (const dot of dots) {
      dot.classList.toggle("is-active", dot.dataset.eqnPoint === selected);
      dot.classList.toggle("is-muted", Boolean(selected && dot.dataset.eqnPoint !== selected));
      if (dot.hasAttribute("aria-pressed")) dot.setAttribute("aria-pressed",String(dot.dataset.eqnPoint === selected));
    }
    const branch=selected==="plus"?"open":"oval";
    for (const shape of stage.querySelectorAll("[data-eqn-branch]")) {
      const here=shape.dataset.eqnBranch===branch;
      shape.classList.toggle("is-muted",Boolean(selected && !here));
      shape.classList.toggle("is-active",Boolean(selected && here));
    }
    const reset=stage.querySelector(".eqn-all");
    reset.disabled=!selected;
    const coordinate={minus:"(−1, 0)",zero:"(0, 0)",plus:"(1, 0)"}[selected];
    follow.textContent=!selected?prompt:coordinate+" "+(selected==="plus"
      ?(zh?"在无界支上，对应的圈删去了无穷远点 O。":"lies on the unbounded branch. Its circle omits O.")
      :(zh?"在卵形支上，对应的是完整的一圈。":"lies on the oval, which gives a full circle."));
    draw();
  }
  if (compare) {
    for (const dot of dots) {
      dot.addEventListener("click", () => highlight(dot.dataset.eqnPoint));
    }
    stage.querySelector(".eqn-all").addEventListener("click", () => {
      dots.find(dot=>dot.dataset.eqnPoint===selected && dot.matches("button"))?.focus({preventScroll:true});
      highlight("");
    });
    stage.querySelector(".eqn-track").hidden = false;
    canvas.addEventListener("click", event => {
      if (moved) return;
      const rect = canvas.getBoundingClientRect();
      const x = event.clientX-rect.left, y = event.clientY-rect.top;
      let best = 18, match;
      for (const [index,point] of markers) {
        if (!index) continue;
        const p = mesh[index], dist = Math.hypot(x-p.sx, y-p.sy);
        if (dist < best) { best = dist; match = point; }
      }
      if (match) highlight(match);
    });
  }
  let moved = false;
  rotate.addEventListener("click", () => { running = !running; sync(); });
  canvas.addEventListener("pointerdown", e => {
    if (e.button !== 0 || !e.isPrimary) return;
    moved = false;
    canvas.setPointerCapture(e.pointerId);
    drag = {id:e.pointerId,x:e.clientX,y:e.clientY,a:yaw,b:tilt,c:roll};
  });
  function turn(a,b,c) {
    running = false;
    yaw = a;
    tilt = Math.max(.70,Math.min(2.44,b));
    roll = Math.max(-.52,Math.min(.52,c));
    sync();
    draw();
  }
  canvas.addEventListener("pointermove", e => {
    if (!drag || drag.id !== e.pointerId) return;
    if (!moved && Math.hypot(e.clientX-drag.x,e.clientY-drag.y)<4) return;
    moved = true;
    const dx = (e.clientX - drag.x) / width, dy = (e.clientY - drag.y) / height;
    turn(drag.a+dx*5,drag.b+dy*2,drag.c+dx*.75);
  });
  canvas.addEventListener("lostpointercapture", () => { drag = null; });
  canvas.addEventListener("keydown", e => {
    if (!["ArrowLeft","ArrowRight","ArrowUp","ArrowDown"].includes(e.key)) return;
    e.preventDefault();
    turn(yaw+(e.key==="ArrowLeft" ? -.15 : e.key==="ArrowRight" ? .15 : 0),
      tilt+(e.key==="ArrowUp" ? -.07 : e.key==="ArrowDown" ? .07 : 0),roll);
  });
  motion.addEventListener("change", () => { running = !compare && !motion.matches; sync(); });
  if(compare)new MutationObserver(resize).observe(document.documentElement,{attributes:true,attributeFilter:["data-theme"]});
  new ResizeObserver(resize).observe(canvas);
  new IntersectionObserver(([entry]) => { inView = entry.isIntersecting; sync(); }).observe(stage);
  document.addEventListener("visibilitychange",sync);
  fields.hidden = false;
  select(stage.hasAttribute("data-geometry")?"rational":"complex");
}
