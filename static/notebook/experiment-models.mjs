// Small finite models shared by the diagrams and their regression tests.
export const swaps = ["12", "23", "13"];

export function actionPaths(first, second) {
  function apply(pair, i) {
    const a = Number(pair[0]), b = Number(pair[1]);
    return i === a ? b : i === b ? a : i;
  }
  return [1,2,3].map(i => {
    const j=apply(first,i);
    return [i,j,apply(second,j)];
  });
}

export function fibres(outputs) {
  return [1,2].map(y => outputs.flatMap((dest,i) => dest===y ? [i+1] : []));
}

export function cutAt(k, last) {
  const word="ab"+last;
  const left=word.slice(0,k), right=word.slice(k);
  return {left:left || "1", right, product:k===2 ? "(ab)"+last : (left || "1")+"("+right+")"};
}

// The vector m is the first column of c in the opening example.
const blocks = {
  "1":[[1,0],[0,1]], a:[[1,1],[0,1]], b:[[1,0],[1,1]],
  c:[[1,0],[2,1]], m:[[1],[2]]
};
function multiply(A,B) {
  return A.map(row=>B[0].map((_,j)=>row.reduce((sum,x,i)=>sum+x*B[i][j],0)));
}
function evaluate(word) {
  return [...word].map(letter=>blocks[letter]).reduce(multiply);
}
export function cutMatrices({left,right}) {
  const A=evaluate(left), B=evaluate(right);
  return [A,B,multiply(A,B)];
}
export const matrixKey = rows => "["+rows.map(row=>row.join(", ")).join("; ")+"]";

// U_n is OPEN. Its endpoints at n = 4 belong to K but not to U_4.
export function coverage(n, denominator) {
  return {
    left:1/n, right:1-1/n, x:1/(2*n),
    lo:1/denominator, hi:1-1/denominator,
    covers:n>denominator
  };
}

// p(rt) for one turn p about the unit circle. Both endpoints agree only
// at the two ends of the deformation, not for intermediate values of r.
export function shorten(r) {
  const angle=2*Math.PI*r;
  const loop=r===0 || r===1;
  return {x:loop?1:Math.cos(angle), y:loop?0:Math.sin(angle), loop};
}

// Subtract restrictions of v·η₁ from V and u·η₀ from U. The three
// coefficients are ordered by degree, from -2 to 0, in the η₀ frame.
export function overlap(c,v,u) {
  const coefficients=[1-v,c,1-u];
  return {coefficients, representativeZero:coefficients.every(x=>x===0), globalZero:c===0};
}

const s3Table = {
  "1":"123", "(1 2)":"213", "(2 3)":"132", "(1 3)":"321",
  "(1 2 3)":"231", "(1 3 2)":"312"
};
const s3ByPerm = Object.fromEntries(Object.entries(s3Table).map(([k,v])=>[v,k]));

export function s3Mul(a,b) {
  const pa=s3Table[a], pb=s3Table[b];
  const out=[0,1,2].map(i=>pa[Number(pb[i])-1]).join("");
  return s3ByPerm[out];
}

export function s3Inv(a) {
  const pa=s3Table[a], out=["1","2","3"];
  for (let i=0;i<3;i++) out[Number(pa[i])-1]=String(i+1);
  return s3ByPerm[out.join("")];
}

export function lawvereCheck(law, g, h, k="(1 3)") {
  if (law === "cancel") {
    const inv = s3Inv(g);
    const prod = s3Mul(g, inv);
    return { word:"t ↦ ab ↦ tt⁻¹ = 1", tuple:g+" ↦ ("+g+", "+inv+") ↦ "+prod, lhs:prod, rhs:"1", commutes:true };
  }
  if (law === "inverse") {
    const prod = s3Mul(g, h);
    const lhs = s3Inv(prod);
    const rhs = s3Mul(s3Inv(h), s3Inv(g));
    const naive = s3Mul(s3Inv(g), s3Inv(h));
    return {
      word:"t ↦ t⁻¹ ↦ (ab)⁻¹ = b⁻¹a⁻¹",
      tuple:"("+g+", "+h+") ↦ "+lhs,
      lhs, rhs, naive, commutes:lhs===naive
    };
  }
  const ab = s3Mul(g, h), bc = s3Mul(h, k);
  const lhs = s3Mul(ab, k), rhs = s3Mul(g, bc);
  return {
    word:"t ↦ (ab)c = abc = a(bc)",
    tuple:"("+g+", "+h+", "+k+") ↦ "+lhs,
    lhs, rhs, ab, bc, commutes:true
  };
}
