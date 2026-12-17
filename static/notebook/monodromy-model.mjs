// The path and its lifts are sampled independently of animation frames.
// Scrubbing, replay and a slow display must all give the same permutation.
const TAU = 2 * Math.PI;
export const complex = (re, im = 0) => ({re, im});
const distance = (a, b) => Math.hypot(a.re - b.re, a.im - b.im);
function cAdd(a, b){ return { re: a.re + b.re, im: a.im + b.im }; }
function cSub(a, b){ return { re: a.re - b.re, im: a.im - b.im }; }
function cMul(a, b){ return { re: a.re * b.re - a.im * b.im, im: a.re * b.im + a.im * b.re }; }
function cDiv(a, b){
  let d = b.re * b.re + b.im * b.im;
  return d < 1e-18 ? { re: 0, im: 0 } : { re: (a.re * b.re + a.im * b.im) / d, im: (a.im * b.re - a.re * b.im) / d };
}
function cAbs(a){ return Math.hypot(a.re, a.im); }
function cSqrt(a){
  let r = Math.hypot(a.re, a.im);
  if (r === 0) return { re: 0, im: 0 };
  let u = Math.sqrt((r + Math.abs(a.re)) * 0.5);
  let v = a.im / (2 * u);
  return a.re >= 0 ? { re: u, im: v } : { re: Math.abs(v), im: a.im >= 0 ? u : -u };
}

/* Cancellation-free closed-form solver for z^3 - 3z = c */
const W1 = { re: -0.5, im: Math.sqrt(3) * 0.5 };
const W2 = { re: -0.5, im: -Math.sqrt(3) * 0.5 };
const WLIST = [{ re: 1, im: 0 }, W1, W2];
function solveCubic(c){
  let a = { re: c.re * 0.5, im: c.im * 0.5 };
  let s = cSqrt({ re: a.re * a.re - a.im * a.im - 1, im: 2 * a.re * a.im });
  if (a.re * s.re + a.im * s.im < 0) s = { re: -s.re, im: -s.im };
  let sum = { re: a.re + s.re, im: a.im + s.im };
  let r = Math.cbrt(Math.hypot(sum.re, sum.im));
  let ang = Math.atan2(sum.im, sum.re) / 3;
  let t0 = { re: r * Math.cos(ang), im: r * Math.sin(ang) };
  let roots = [];
  for (let k = 0; k < 3; k++){
    let tk = cMul(WLIST[k], t0);
    let inv = cDiv({ re: 1, im: 0 }, tk);
    let u = cAdd(tk, inv);
    // 1 Newton polish step away from critical points z = +-1
    let u2 = cMul(u, u);
    let d = { re: 3 * (u2.re - 1), im: 3 * u2.im };
    if (d.re * d.re + d.im * d.im > 1e-6){
      let f = cSub(cSub(cMul(u2, u), { re: 3 * u.re, im: 3 * u.im }), c);
      u = cSub(u, cDiv(f, d));
    }
    roots.push(u);
  }
  return roots;
}

const PERMS6 = [
  [0,1,2],[0,2,1],[1,0,2],[1,2,0],[2,0,1],[2,1,0]
];
export function cycleStr(perm){
  // perm[i] = destination slot of root i (0-indexed)
  const s = perm.join('');
  if (s === '01') return 'id';
  if (s === '10') return '(1 2)';
  if (s === '012') return 'id';
  if (s === '102') return '(1 2)';
  if (s === '021') return '(2 3)';
  if (s === '210') return '(1 3)';
  if (s === '120') return '(1 2 3)';
  if (s === '201') return '(1 3 2)';
  return '?';
}

export function origin(cubic) {
  const c = complex(cubic ? 0 : 1);
  const roots = (cubic ? [-Math.sqrt(3), 0, Math.sqrt(3)] : [1, -1]).map(x => complex(x));
  return {c, roots, theta:0, word:[], branch:false};
}

function continueCubic(prev, c) {
  const solutions = solveCubic(c);
  // Use dz/dc = 1/(3z²−3) to extrapolate the labelled roots. Choose the
  // closest bijection globally, rather than independently sorting each frame.
  const delta = cSub(c, prev.c);
  const guesses = prev.roots.map(r => {
    const d = complex(3*(r.re*r.re - r.im*r.im - 1), 6*r.re*r.im);
    return cAbs(d) < 1e-5 ? r : cAdd(r, cDiv(delta, d));
  });
  let best, error = Infinity;
  for (const perm of PERMS6) {
    const cost = guesses.reduce((sum, g, i) => sum + distance(g,solutions[perm[i]])**2, 0);
    if (cost < error) { error = cost; best = perm; }
  }
  return best.map(i => solutions[i]);
}

function crossRay(prev, c) {
  const p = prev.c;
  if ((p.im > 0) === (c.im > 0)) return prev.word;
  const x = p.re + (c.re - p.re) * p.im / (p.im - c.im);
  if (Math.abs(x) <= 2) return prev.word;
  const sign = x < 0 ? '−' : '+';
  const inverse = x < 0 ? p.im <= 0 : c.im <= 0;
  const letter = 'γ' + (sign === '−' ? '₋' : '₊') + (inverse ? '⁻¹' : '');
  const opposite = inverse ? letter.slice(0,-2) : letter + '⁻¹';
  return prev.word.at(-1) === opposite ? prev.word.slice(0,-1) : [...prev.word,letter];
}

function extend(prev, c) {
  if (prev.roots.length === 3) {
    return { c, roots:continueCubic(prev,c), word:crossRay(prev,c), theta:0,
      branch:c.im === 0 && Math.abs(c.re) === 2 };
  }
  const a = prev.c;
  const theta = prev.theta + Math.atan2(a.re*c.im-a.im*c.re, a.re*c.re+a.im*c.im);
  const r = Math.sqrt(cAbs(c));
  const z = complex(r*Math.cos(theta/2),r*Math.sin(theta/2));
  return { c, theta, roots:[z,complex(-z.re,-z.im)], word:[], branch:r===0 };
}

// A loop meeting a branch value stops there. There is no canonical
// continuation of the root labels through a collision.
export function appendSegment(samples, target, tolerance = 0) {
  const prev = samples.at(-1);
  if (prev.branch) return;
  const a = prev.c, distanceToTarget = distance(a,target);
  if (distanceToTarget < 1e-7) return;
  const cubic = prev.roots.length === 3;
  const v = cSub(target,a);
  let u = 2;
  for (const x of (cubic ? [-2,2] : [0])) {
    const t = Math.max(0,Math.min(1, ((x-a.re)*v.re - a.im*v.im) / distanceToTarget**2));
    const d = Math.hypot(a.re + t*v.re - x,a.im + t*v.im);
    if (t > 0 && t < u && d <= tolerance + 1e-10) { u=t; target = complex(x); }
  }
  // Finer steps near ±2 prevent an accidental interchange on a quick drag.
  let here = a;
  while (true) {
    const gap = distance(here,target);
    const clearance = Math.hypot(Math.abs(here.re)-2,here.im);
    const step = cubic ? Math.min(.055, Math.max(.0002, .36*clearance)) : .04;
    const next = gap <= step ? target : complex(
      here.re + (target.re-here.re)*step/gap, here.im + (target.im-here.im)*step/gap);
    samples.push(extend(samples.at(-1), next));
    if (next === target || samples.at(-1).branch) break;
    here = next;
  }
  if (samples.length > 2400) {
    const end = samples.at(-1);
    const keep = samples.filter((_,i) => !(i%2));
    if (keep.at(-1)!==end) keep.push(end);
    samples.splice(0,samples.length,...keep);
  }
}

export function pathFor(name) {
  const cubic = name.startsWith('g');
  const seq = name==='gmp' ? ['gm','gp'] : name==='gpm' ? ['gp','gm']
    : name==='loop2' ? ['loop1','loop1'] : [name];
  const samples = [origin(cubic)];
  const n = 192;
  for (const segment of seq) {
    for (let i=1; i<=n; i++) {
      const t = i/n, angle = t*TAU;
      const x = Math.cos(angle), y = Math.sin(angle);
      let c;
      if (segment==='collapse') c = complex((1-t)**2);
      else if (i===n) c = origin(cubic).c;
      else if (cubic) {
        const s = segment==='gm' ? -1 : 1;
        c = complex(s*1.45*(1-x), -s*1.34*y);
      } else if (segment==='miss') c = complex(.60+.40*x,.40*y);
      else c = complex(x,y);
      samples.push(extend(samples.at(-1),c));
    }
  }
  return samples;
}

export function permutation(frame) {
  const home = origin(frame.roots.length===3);
  if (distance(frame.c,home.c) > 1e-7) return null;
  return frame.roots.map(r => home.roots.findIndex(z => distance(r,z)<1e-6));
}

// Each word lists the original labels in the three slots. Right multiplication
// swaps slots. Left multiplication by H relabels the digits within each orbit.
export const orders = ['123','213','231','321','312','132'];
export const covers = {
  id: {name:'{1}', title:'E', deck:'S₃', groups:[0,1,2,3,4,5], symmetry:[2,3,4,5,0,1]},
  H1: {name:'⟨(2 3)⟩', title:'X', deck:'{1}', groups:orders.map(s=>s.indexOf('1')), symmetry:null},
  A3: {name:'A₃', title:'B₁', deck:'ℤ/2ℤ', groups:[0,1,0,1,0,1], symmetry:[1,0]},
  S3: {name:'S₃', title:'B', deck:'{1}', groups:[0,0,0,0,0,0], symmetry:[0]}
};
for (const model of Object.values(covers)) {
  model.n = Math.max(...model.groups) + 1;
  for (const key of ['gm','gp']) {
    const map = Array(model.n);
    orders.forEach((s,i)=>{
      const t = key==='gm' ? s[0]+s[2]+s[1] : s[1]+s[0]+s[2];
      map[model.groups[i]] = model.groups[orders.indexOf(t)];
    });
    model[key] = map;
  }
}
