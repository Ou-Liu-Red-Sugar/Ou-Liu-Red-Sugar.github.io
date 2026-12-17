import assert from "node:assert/strict";
import { test } from "node:test";
import { complex, origin, pathFor, appendSegment, permutation, cycleStr, covers, orders } from "../static/notebook/monodromy-model.mjs";
import { glyphs, formulas } from "../static/notebook/math-atlas.mjs";

const destinations={loop1:"(1 2)",loop2:"id",miss:"id",gm:"(2 3)",gp:"(1 2)",gmp:"(1 2 3)",gpm:"(1 3 2)"};

function checkLift(samples) {
  for (const [index,frame] of samples.entries()) {
    const cubic = frame.roots.length===3;
    for (const [i,z] of frame.roots.entries()) {
      const {re:x,im:y}=z;
      const u=cubic ? x*(x*x-3*y*y-3) : x*x-y*y;
      const v=cubic ? y*(3*x*x-y*y-3) : 2*x*y;
      assert.ok(Math.hypot(u-frame.c.re,v-frame.c.im)<1e-8,"root left its fibre");
      if (index) {
        const previous=samples[index-1].roots[i];
        assert.ok(Math.hypot(x-previous.re,y-previous.im)<.35,"discontinuous lift");
      }
    }
  }
}

test("preset paths lift continuously, with the claimed endpoint permutations",()=>{
  for(const [key,answer] of Object.entries(destinations)) {
    const samples=pathFor(key);
    checkLift(samples);
    assert.equal(cycleStr(permutation(samples.at(-1))),answer,key);
    if(key==="loop2"||key==="gmp"||key==="gpm") {
      const first=key==="loop2"?"loop1":key==="gmp"?"gm":"gp";
      assert.equal(cycleStr(permutation(samples[(samples.length-1)/2])),destinations[first]);
    }
  }
});

test("winding survives sparse pointer events, and passing through a branch point stops the lift",()=>{
  const samples=[origin(false)];
  for(const z of [complex(0,-1),complex(-1),complex(0,1),complex(1)])appendSegment(samples,z);
  checkLift(samples);
  assert.ok(Math.abs(samples.at(-1).theta+2*Math.PI)<1e-8);
  assert.deepEqual(permutation(samples.at(-1)),[1,0]);
  for(const c of [-2,0,2]){
    const path=[origin(c!==0)];
    appendSegment(path,complex(c===0?-1:1.5*c));
    checkLift(path);
    const last=path.at(-1);
    assert.equal(last.branch,true);
    assert.equal(last.c.re,c);
    assert.equal(permutation(last),null);
    appendSegment(path,complex(0,1));
    assert.equal(path.at(-1),last);
  }
  assert.ok(pathFor("collapse").at(-1).branch);
});

test("the quotient and the slot swaps commute on every sheet",()=>{
  for (const [key,m] of Object.entries(covers)){
    assert.equal(m.n,{id:6,A3:2,H1:3,S3:1}[key]);
    for(const generator of ["gm","gp"]) {
      for (const [i,s] of orders.entries()){
        const target=generator==="gm"?s[0]+s[2]+s[1]:s[1]+s[0]+s[2];
        assert.equal(m[generator][m.groups[i]],m.groups[orders.indexOf(target)]);
      }
      for (const [i,j] of m[generator].entries()){
        assert.equal(m[generator][j],i);
        if(m.symmetry)assert.equal(m.symmetry[j],m[generator][m.symmetry[i]]);
      }
    }
  }
  const three=covers.H1;
  const preserving=orders.filter(word=>{
    const p=[...word].map(c=>+c-1);
    return [three.gm,three.gp].every(g=>p.every((j,i)=>g[j]===p[g[i]]));
  });
  assert.deepEqual(preserving,["123"]);
});

test("diagram formulas contain every operand and reference usable vector paths",()=>{
  for(const [key,[w,y,h,ops]] of Object.entries(formulas)){
    assert.ok(w>0&&h>0&&Number.isFinite(y)&&ops.length,key);
    for(const [i,...values] of ops) {
      assert.ok(glyphs[i]?.startsWith("M"),key);
      assert.ok(values.every(Number.isFinite),key);
    }
  }
  for(const [key,minimum] of [["[B] = [A] + [C]",11],["A ⊗ C",3],["⟨3⟩ → ⟨2⟩",7],["AB | C",4],["±σ(t) = ±√t",9]]) {
    assert.ok(formulas[key][3].length>=minimum,key);
  }
  assert.notDeepEqual(formulas["x²"],formulas.x2);
});
