import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import {
  pairing, fanoGroup, fanoPoints, commonFixed, compose, s3, doubleCosets,
  firstTerm, market, tangent, truncatedTimesSquare, diagonalQuotient
} from "../static/notebook/proof-models.mjs";

const read=path=>readFileSync(new URL("../"+path,import.meta.url),"utf8");
const dir=new URL("../data/proofs/",import.meta.url);
const examples=readdirSync(dir).filter(f=>f.endsWith(".json")).map(f=>JSON.parse(read("data/proofs/"+f)));

test("the two catalogues and every inline proof share one bilingual record",()=>{
  const ids=new Set();
  for (const item of examples) {
    assert(!ids.has(item.id));
    ids.add(item.id);
    assert(item.choices.length>=2);
    assert((item.initial??0)<item.choices.length);
    for (const [lang,folder] of [["en","content"],["zh","content-zh"]]){
      const text=item[lang];
      for(const field of ["given","condition","title","step","inference","final","reason"])assert(text[field],item.id+" "+lang+" "+field);
      assert.equal(text.given.split("§").length,2);
      if(text.cases)assert.equal(text.cases.length,item.choices.length);
      if(text.buttons)assert.equal(text.buttons.length,item.choices.length);
      assert(text.cases||text.outcome);
      const note=read(folder+"/notes/"+item.note+".md");
      assert.equal(note.split('{{< breakable-proof "'+item.id+'" >}}').length,2);
    }
  }
});

test("the moving tangent frame is orthogonal to p; the lost direction is precisely at the equator",()=>{
  const dot=(a,b)=>a.reduce((s,v,i)=>s+v*b[i],0);
  const cross=(a,b)=>[a[1]*b[2]-b[1]*a[2],a[2]*b[0]-b[2]*a[0],a[0]*b[1]-b[0]*a[1]];
  for(let i=0;i<=180;i+=3) for(let j=0;j<360;j+=13) {
    const s=i*Math.PI/180,t=j*Math.PI/180;
    const p=[Math.sin(s)*Math.cos(t),Math.sin(s)*Math.sin(t),Math.cos(s)];
    const u=tangent(p,0),v=tangent(p,1);
    assert(Math.abs(dot(u,p))+Math.abs(dot(v,p))<1e-12);
    assert(Math.abs(dot(cross(u,v),p)-p[2])<1e-12);
    if(!j)assert(Math.abs(Math.hypot(...u)-Math.abs(p[2]))<1e-12);
  }
  assert.deepEqual(tangent([1,0,0],0),[0,0,0]);
  assert.deepEqual(tangent([1,0,0],1),[0,1,0]);
});

test("all 168 Fano automorphisms preserve incidences and have equal character values",()=>{
  const group=fanoGroup();
  assert.equal(group.length,168);
  assert.equal(new Set(group.map(g=>g.image.join(""))).size,168);
  const counts={};
  for(const g of group) {
    counts[g.order]=(counts[g.order]||0)+1;
    assert.deepEqual(g.dual.slice(1).sort(),fanoPoints);
    for (const v of fanoPoints) for (const l of fanoPoints) {
      assert.equal(pairing(l,v),pairing(g.dual[l],g.image[v]));
    }
    const fixed=commonFixed([g]);
    assert.equal(fixed.points.length,fixed.lines.length);
    assert.equal(fixed.points.length,({1:7,2:3,3:1,4:1,7:0})[g.order]);
  }
  assert.deepEqual(counts,{1:1,2:21,3:56,4:42,7:48});
  const stab=group.filter(g=>g.image[1]===1);
  assert.equal(stab.length,24);
  assert.deepEqual(commonFixed(stab),{points:[1],lines:[]});
  for (const line of fanoPoints)assert.equal(new Set(stab.map(g=>g.dual[line])).size,pairing(line,1)===0?3:4);
});

test("the strict pullback covers only the identity double coset",()=>{
  for (const [i,sizes] of [[2,2,2],[2,4],[6]].entries()) {
    const cosets=doubleCosets(i);
    assert.deepEqual(cosets.map(x=>x.length),sizes);
    assert.deepEqual(cosets.flat().sort(),[0,1,2,3,4,5]);
    assert(cosets[0].includes(0));
    for(const set of cosets)for(const index of set){
      assert(set.includes(s3.indexOf(compose(s3[index],s3[1]))));
      if(i!==0)assert(set.includes(s3.indexOf(compose(s3[i===1?1:4],s3[index]))));
    }
  }
});

test("back substitution determines the required 2-adic residue at every depth",()=>{
  let prev=0,M=1;
  for(let m=1;m<=20;m++) {
    const {x,modulus,bits}=firstTerm(m);
    assert.equal(bits,"01".repeat(m));
    assert.equal(3*x+1,modulus);
    assert.equal(x%M,prev);
    prev=x;M=modulus;
  }
});

test("the kernel of multiplication by t² is exactly the last one or two basis vectors",()=>{
  for(let n=1;n<=10;n++){
    const images=truncatedTimesSquare(n);
    assert.equal(images.filter(x=>x===null).length,Math.min(n,2));
    assert.deepEqual(images.filter(x=>x!==null),Array.from({length:Math.max(n-2,0)},(_,i)=>i+2));
  }
});

test("three strictly positive state prices keep the stock fixed and vary the call",()=>{
  for(let i=1;i<100;i++){
    const u=i/100;
    const {value,stock,line,weights,call}=market(u);
    assert(weights.every(x=>x>0));
    assert(Math.abs(weights.reduce((s,t)=>s+t,0)-1)<1e-12);
    assert(Math.abs(stock-100)<1e-12);
    assert(Math.abs(value-12*u)<1e-12);
    assert.deepEqual(line.map((v,k)=>v-call[k]),[0,12,0]);
  }
});

test("without a common section, B×B splits into 2n-1 invariant-difference diagonals",()=>{
  for (const n of [2,3,4,5]) {
    const chains=diagonalQuotient(n);
    assert.equal(chains.length,2*n-1);
    assert.equal(chains.reduce((sum,c)=>sum+c.chain.length,0),n*n);
    for (const {diff,chain} of chains) {
      assert(chain.every(([b1,b2])=>b1-b2===diff));
      for (let k=0;k<chain.length-1;k++) {
        assert.equal(chain[k+1][0]-chain[k][0],1);
        assert.equal(chain[k+1][1]-chain[k][1],1);
      }
    }
  }
});
