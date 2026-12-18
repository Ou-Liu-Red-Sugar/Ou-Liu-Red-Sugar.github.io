// Vectors and linear forms in F₂³ are masks, with e₁ = 001.
// A line is the kernel of its unique nonzero defining linear form.
export const fanoPoints = [1,2,3,4,5,6,7];

export function pairing(a,b) {
  const bits = a & b;
  return (bits ^ (bits >> 1) ^ (bits >> 2)) & 1;
}

export function fanoGroup() {
  const group = [];
  for (const a of fanoPoints) for (const b of fanoPoints) {
    if (a === b) continue;
    for (const c of fanoPoints) {
      if (c === a || c === b || c === (a ^ b)) continue;
      const image = [0,a,b,a^b,c,a^c,b^c,a^b^c];
      const dual = [0,...fanoPoints.map(form => fanoPoints.find(f =>
        pairing(f,a) === pairing(form,1) &&
        pairing(f,b) === pairing(form,2) &&
        pairing(f,c) === pairing(form,4)
      ))];
      let order=1, power=image;
      while (fanoPoints.some(v => power[v] !== v)) {
        power = power.map(v => image[v]);
        order++;
      }
      group.push({image,dual,order});
    }
  }
  return group.sort((a,b)=>a.order-b.order);
}

export function commonFixed(elements) {
  return {
    points: fanoPoints.filter(p => elements.every(g => g.image[p] === p)),
    lines: fanoPoints.filter(l => elements.every(g => g.dual[l] === l))
  };
}

export const s3 = ["123","213","321","132","231","312"];
export const s3Labels = ["1","(12)","(13)","(23)","(123)","(132)"];
export const compose = (p,q) => Array.from(q,d => p[Number(d)-1]).join("");

export function doubleCosets(index) {
  const H = s3.slice(0,2);
  const K = [[s3[0]],H,[s3[0],s3[4],s3[5]]][index];
  const unseen = new Set(s3);
  const components = [];
  for (const g of unseen) {
    const orbit = new Set(K.flatMap(k=>H.map(h=>compose(compose(k,g),h))));
    components.push([...orbit].map(x=>s3.indexOf(x)));
    for(const element of orbit) unseen.delete(element);
  }
  return components;
}

// Residue forced at x₀ by 2m equations, obtained by back substitution.
export function firstTerm(m) {
  let x=0;
  for (let i=2*m-1;i>=0;i--) x=2*x+(i%2===0?1:0);
  return { x, modulus:4**m, bits:x.toString(2).padStart(2*m,"0") };
}

export function truncatedTimesSquare(n) {
  return Array.from({length:n},(_,i) => i+2<n ? i+2 : null);
}

export function market(u) {
  const prices = [80,100,130];
  const weights = [3*u/5,1-u,2*u/5];
  const call = prices.map(s=>Math.max(0,s-100));
  const line = prices.map(s=>.6*s-48);
  const present = payoffs=>payoffs.reduce((sum,v,i)=>sum+weights[i]*v,0);
  return { prices, weights, call, line, value:present(call), stock:present(prices) };
}

export const tangent = (p,axis) => p.map((x,i)=>(i===axis?1:0)-p[axis]*x);

// Without a common section, (i,j) in A×A only links (i,j) to (i+1,j+1) in B×B,
// partitioning the n×n grid into 2n-1 diagonal chains of constant b₁ - b₂.
export function diagonalQuotient(n) {
  const chains = [];
  for (let diff = -(n - 1); diff <= n - 1; diff++) {
    const chain = [];
    for (let b1 = 0; b1 < n; b1++) {
      const b2 = b1 - diff;
      if (b2 >= 0 && b2 < n) chain.push([b1, b2]);
    }
    chains.push({ diff, chain });
  }
  return chains;
}
