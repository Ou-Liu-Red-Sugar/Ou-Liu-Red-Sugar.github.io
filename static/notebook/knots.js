// A rotatable companion to the orthographic engravings in tools/home_plates.py.
// Project the same spatial curves, testing which lines are visible for this
// viewing direction. No animation loop runs while the figure is at rest.
const W = 480, H = 324;
const samples = 480;
const radians = Math.PI / 180;
const {sin, cos, hypot, sqrt} = Math;

function strand(name, t, second) {
  if (name === "trefoil") {
    return [sin(t) + 2 * sin(2*t), cos(t) - 2 * cos(2*t), -1.16 * sin(3*t)];
  }
  if (name === "figure-eight") {
    const r = 2 + cos(2*t);
    return [r * cos(3*t), r * sin(3*t), 1.12 * sin(4*t)];
  }
  return second
    ? [1.69 * cos(t) + .85, 0, 1.69 * sin(t)]
    : [1.69 * cos(t) - .85, 1.69 * sin(t), 0];
}

function makeCurve({shape, radius, angles}) {
  const [a,b,c] = angles.split(",").map(deg => deg * radians);
  const curves = [];
  const min = [Infinity, Infinity, Infinity];
  const max = [-Infinity, -Infinity, -Infinity];
  for (let k = 0; k < (shape === "hopf" ? 2 : 1); ++k) {
    const curve = [];
    for (let i = 0; i < samples; ++i) {
      let [x,y,z] = strand(shape, (i + .137) * 2 * Math.PI / samples, k);
      [y,z] = [y*cos(a) - z*sin(a), y*sin(a) + z*cos(a)];
      [x,z] = [x*cos(b) + z*sin(b), -x*sin(b) + z*cos(b)];
      [x,y] = [x*cos(c) - y*sin(c), x*sin(c) + y*cos(c)];
      const p = [x,y,z];
      for (let j = 0; j < 3; ++j) {
        min[j] = Math.min(min[j], p[j]);
        max[j] = Math.max(max[j], p[j]);
      }
      curve.push(p);
    }
    curves.push(curve);
  }
  const scale = Math.min(418/(max[0]-min[0]+2*radius), 284/(max[1]-min[1]+2*radius));
  for (const curve of curves) for (const p of curve) {
    for (let j = 0; j < 3; ++j) p[j] = (p[j] - (min[j] + max[j])/2) * scale;
  }
  return {curves, radius: radius * scale};
}

// The front of the tube is the envelope of spheres along its centreline.
// Keep a small inward tolerance so the contour itself survives rounding.
function expose(depth, strand, radius) {
  const r = radius - .55;
  for (const [x,y,z] of strand) {
    for (let v = Math.ceil(y-r); v <= y+r; ++v) {
      const span = r*r - (y-v)**2;
      const edge = sqrt(span);
      const end = Math.floor(x+edge);
      for (let u = Math.ceil(x-edge); u <= end; ++u) {
        const id = v*W + u;
        const front = z + sqrt(Math.max(0, span - (x-u)**2));
        if (depth[id] < front) depth[id] = front;
      }
    }
  }
}

function engrave(ctx, path, radius, depth, ink) {
  ctx.strokeStyle = ink;
  let visible = false;
  const frame = path.map(([x,y,z],i) => {
    const p = path[(i+samples-1)%samples], q = path[(i+1)%samples];
    let u = q[0]-p[0], v = q[1]-p[1], w = q[2]-p[2];
    const flat = hypot(u,v) || 1, length = hypot(flat,w);
    u /= flat; v /= flat;
    return [x,y,z, -v*radius,u*radius, -u*w*radius/length,-v*w*radius/length,flat*radius/length];
  });
  const point = (p,s,c) => {
    const x = p[0]+s*p[3]+c*p[5], y = p[1]+s*p[4]+c*p[6], z = p[2]+c*p[7];
    if (depth[Math.round(y)*W+Math.round(x)] > z+1.4) {
      visible = false;
    } else {
      if (visible) ctx.lineTo(x,y);
      else ctx.moveTo(x,y);
      visible = true;
    }
  };
  // Long lines and transverse cuts have different densities. The outer
  // contour is heavier, so the crossings stay legible at phone sizes.
  const lanes = 14;
  for (let i = 0; i <= lanes; ++i) {
    const angle = Math.PI * (i/lanes-.5);
    const edge = !i || i === lanes;
    ctx.lineWidth = edge ? 1.65 : .68;
    ctx.globalAlpha = edge ? 1 : .55 + .30 * Math.abs(sin(angle));
    ctx.beginPath();
    visible = false;
    const s = sin(angle), c = cos(angle);
    for (let j = 0; j <= samples; ++j) point(frame[j%samples], s, c);
    ctx.stroke();
  }
  ctx.beginPath();
  ctx.lineWidth = .74;
  ctx.globalAlpha = .76;
  for (let j = 0; j < samples; j += 5) {
    visible = false;
    for (let k = 0; k <= 30; ++k) {
      const angle = Math.PI * (k/30-.5);
      point(frame[j], sin(angle), cos(angle));
    }
  }
  ctx.stroke();
  ctx.globalAlpha = 1;
}

// Intersections of the projected centrelines, including pairs on different
// components. Adjoining segments share a vertex and never count as a crossing.
function crossings(paths) {
  const lines = [];
  for (const path of paths) for (let i = 0; i < samples; ++i) {
    const p = path[i], q = path[(i+1)%samples];
    lines.push({p, q, x:q[0]-p[0], y:q[1]-p[1], lo:Math.min(p[0],q[0]), hi:Math.max(p[0],q[0])});
  }
  lines.sort((a,b) => a.lo-b.lo);
  const hits = [];
  for (let i = 0; i < lines.length; ++i) {
    const a = lines[i];
    for (let j = i+1; j < lines.length && lines[j].lo <= a.hi; ++j) {
      const b = lines[j];
      if (a.q === b.p || b.q === a.p) continue;
      const det = a.x*b.y - a.y*b.x;
      if (Math.abs(det) < 1e-8) continue;
      const dx = b.p[0]-a.p[0], dy = b.p[1]-a.p[1];
      const t = (dx*b.y - dy*b.x)/det, u = (dx*a.y - dy*a.x)/det;
      if (0 <= t && t < 1 && 0 <= u && u < 1) hits.push([a.p[0]+t*a.x, a.p[1]+t*a.y]);
    }
  }
  return hits;
}

export function setupKnot(reader) {
  const canvas = reader.querySelector("canvas");
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Canvas unavailable");
  const angle = reader.querySelector("[data-rotate]");
  const marks = reader.querySelector("[data-marks]");
  const degrees = reader.querySelector("[data-degrees]");
  const depth = new Float32Array(W*H);
  const stage = canvas.parentElement;
  let current, drag, frame;
  const draw = () => {
    frame = null;
    if (!reader.open || !current) return;
    // Match the screen's pixel grid so small diagrams keep continuous lines.
    const box = stage.getBoundingClientRect();
    const scale = Math.min(window.devicePixelRatio || 1, 3);
    const width = Math.round(box.width * scale), height = Math.round(box.height * scale);
    if (width !== canvas.width || height !== canvas.height) {
      canvas.width = width;
      canvas.height = height;
    }
    ctx.setTransform(width/W, 0, 0, height/H, 0, 0);
    ctx.lineCap = ctx.lineJoin = "round";
    const styles = getComputedStyle(reader);
    const color = name => styles.getPropertyValue(name).trim();
    const turn = Number(angle.value) * radians;
    const paths = current.curves.map(curve => curve.map(([x,y,z]) =>
      [W/2+x*cos(turn)+z*sin(turn), H/2+y, -x*sin(turn)+z*cos(turn)]));
    const {radius} = current;
    ctx.clearRect(0, 0, W, H);
    depth.fill(-Infinity);
    for (const path of paths) expose(depth, path, radius);
    paths.forEach((path, k) => engrave(ctx, path, radius, depth, color(k ? "--seal" : "--accent")));
    if (marks.checked) {
      const hits = crossings(paths);
      for (const [x,y] of hits) {
        ctx.fillStyle = color("--seal");
        ctx.strokeStyle = color("--paper");
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.arc(x, y, 5.6, 0, 2*Math.PI);
        ctx.fill();
        ctx.stroke();
      }
      reader.querySelector("[data-total]").textContent = document.documentElement.lang.startsWith("zh")
        ? "（" + hits.length + "）" : "(" + hits.length + ")";
    } else reader.querySelector("[data-total]").textContent = "";
    degrees.value = angle.value + "°";
    canvas.hidden = false;
    reader.querySelector("[data-still]").hidden = true;
    reader.querySelector(".knot-controls").hidden = false;
    canvas.setAttribute("data-model-ready", "");
  };
  function schedule() {
    if (!frame) frame = requestAnimationFrame(draw);
  }
  if (window.ResizeObserver) new ResizeObserver(schedule).observe(stage);
  angle.addEventListener("input", schedule);
  marks.addEventListener("change", schedule);
  reader.querySelector("[data-reset-knot]").addEventListener("click", () => {
    angle.value = "0";
    schedule();
  });
  canvas.addEventListener("pointerdown", event => {
    if (event.button || !event.isPrimary) return;
    drag = {x:event.clientX, angle:Number(angle.value), id:event.pointerId};
    canvas.setPointerCapture(event.pointerId);
  });
  canvas.addEventListener("pointermove", event => {
    if (event.pointerId !== drag?.id) return;
    angle.value = String(Math.round(drag.angle + (event.clientX-drag.x)*180/canvas.clientWidth));
    schedule();
  });
  canvas.addEventListener("lostpointercapture", () => { drag = null; });
  return info => {
    current = makeCurve(info);
    canvas.setAttribute("aria-label", info.plateName);
    angle.value = "0";
    marks.checked = false;
    schedule();
  };
}
