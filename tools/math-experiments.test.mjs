import test from "node:test";
import assert from "node:assert/strict";
import {
  swaps, actionPaths, fibres, cutAt, cutMatrices, coverage, shorten, overlap,
  s3Mul, s3Inv, lawvereCheck
} from "../static/notebook/experiment-models.mjs";
import {
  replicate, bsCall, bsGreeks, crrCall, impliedVol, mertonCall, treeSeries,
  minutesPerYear, butterfly, smileVol, callAndTangent, dailyCarry, dealerGamma
} from "../static/notebook/option-models.mjs";

function near(value,expected,epsilon=1e-9) {
  assert.ok(Math.abs(value-expected)<epsilon, value+" is not within "+epsilon+" of "+expected);
}

test("for every input in S3, two distinct transpositions differ in the two orders",()=>{
  assert.deepEqual(actionPaths("12","23"),[[1,2,3],[2,1,1],[3,3,2]]);
  for(const g of swaps)for(const h of swaps){
    const a=actionPaths(g,h), b=actionPaths(h,g);
    assert.deepEqual(a.map(x=>x[2]).sort(),[1,2,3]);
    for(let i=0;i<3;i++)assert.equal(a[i][2]===b[i][2],g===h);
    if(g===h)assert.deepEqual(a.map(x=>x[2]),[1,2,3]);
  }
});

test("all eight assignments conserve the inputs, including nullary outputs",()=>{
  for(let mask=0;mask<8;mask++){
    const assignment=[0,1,2].map(i=>1+((mask>>i)&1));
    const out=fibres(assignment);
    assert.deepEqual(out.flat().sort(),[1,2,3]);
    assert.equal(out[1].length,assignment.filter(i=>i===2).length);
    assert.equal(out.some(xs=>!xs.length),mask===0||mask===7);
  }
});

test("cutting before all factors inserts the unit for matrices and for a left module",()=>{
  for(const end of ["c","m"]){
    assert.deepEqual(cutAt(0,end),{left:"1",right:"ab"+end,product:"1(ab"+end+")"});
    assert.equal(cutAt(1,end).product,"a(b"+end+")");
    assert.equal(cutAt(2,end).product,"(ab)"+end);
  }
});

test("cutting the worked product changes the factors but preserves each output column",()=>{
  for(const k of [0,1,2]){
    const [L,R,mat]=cutMatrices(cutAt(k,"c"));
    const [L2,col,vec]=cutMatrices(cutAt(k,"m"));
    assert.deepEqual(L,L2);
    assert.deepEqual(col,R.map(row=>[row[0]]));
    assert.deepEqual(mat,[[4,1],[3,1]]);
    assert.deepEqual(vec,[[4],[3]]);
  }
  assert.deepEqual(cutMatrices(cutAt(0,"m"))[0],[[1,0],[0,1]]);
  assert.deepEqual(cutMatrices(cutAt(1,"c"))[1],[[1,0],[3,1]]);
  assert.deepEqual(cutMatrices(cutAt(2,"c"))[0],[[2,1],[1,1]]);
});

test("the open intervals miss their own endpoints and always miss the moving witness",()=>{
  for(const d of [4,8])for(let n=3;n<=15;n++){
    const {left,right,x,lo,hi,covers}=coverage(n,d);
    assert(x>0&&x<left&&x<1);
    assert.equal(covers,left<lo&&hi<right);
    if(n===d)assert(!covers);
    if(n===d+1)assert(covers);
  }
});

test("a truncated one-turn path stays on the circle but leaves its loop space",()=>{
  for(let i=0;i<=100;i++){
    const {x,y,loop}=shorten(i/100);
    near(x*x+y*y,1);
    assert.equal(loop,i===0||i===100);
  }
  near(shorten(.25).y,1);
  near(shorten(.5).x,-1);
  near(shorten(.75).y,-1);
});

test("local corrections change representatives, never the class of the overlap",()=>{
  for(const c of [0,1])for(const v of [0,1])for(const u of [0,1]){
    const state=overlap(c,v,u);
    assert.deepEqual(state.coefficients,[1-v,c,1-u]);
    assert.equal(state.representativeZero,c===0&&!!v&&!!u);
    assert.equal(state.globalZero,c===0);
  }
});

test("exact replication separates the payoff spread from the common cash shift",()=>{
  for(let shares=0;shares<=20;shares++)for(let cash=-70;cash<=0;cash+=2){
    const {up,down,spread,cost,next}=replicate(shares/20,cash);
    near(spread,shares*2.5);
    near(up,down+spread);
    near(cost,.4*up+.6*down);
    assert.equal(next,shares!==12?"delta":cash===-48?"matched":"cash");
    assert(Math.abs(up-30)<=100&&Math.abs(down)<=100);
  }
  assert.deepEqual(replicate(.6,-48),{up:30,down:0,cost:12,spread:30,next:"matched"});
});

// Use backward induction as an independent check on the log-binomial sum.
function backward(s,t,n,alpha){
  const u=Math.exp(.25*(t/n)**alpha), p=1/(u+1);
  const a=Array.from({length:n+1},(_,i)=>Math.max(0,s*u**(2*i-n)-100));
  for(let j=n;j>0;j--)for(let i=0;i<j;i++)a[i]=(1-p)*a[i]+p*a[i+1];
  return a[0];
}

test("the selected tree and all four comparison bars agree with backward induction",()=>{
  for(const s of [60,99.5,100,100.5,140])for(const t of [.01,.25,1,1.5])for(const a of [.25,.5,1]){
    for(const {n,value} of treeSeries(s,t,a)){
      near(value,backward(s,t,n,a));
      assert(value>=Math.max(0,s-100)-1e-9&&value<=s+1e-9);
    }
  }
  assert.equal(crrCall(100,100,1,.25,4,.5).toFixed(2),"9.35");
  assert(crrCall(140,100,1,.25,64,.25)>56);
  assert.equal(crrCall(105,100,0,.25,4,.5),5);
});

test("the ten-minute example spans the two quoted deltas and a sharp gamma peak",()=>{
  assert.equal(minutesPerYear,98280);
  const g=(s,m)=>bsGreeks(s,100,m/minutesPerYear,0,.25);
  assert.equal(g(99.5,10).delta.toFixed(2),"0.02");
  assert.equal(g(100.5,10).delta.toFixed(2),"0.98");
  near(g(100,10).gamma,1.582,.0001);
  for(const m of [1,10,30,390]){
    const h=.0001;
    const price=s=>bsCall(s,100,m/minutesPerYear,0,.25);
    near(g(100,m).delta,(price(100+h)-price(100-h))/(2*h),1e-7);
    near(g(100,m).gamma,(g(100+h,m).delta-g(100-h,m).delta)/(2*h),.00001);
  }
});

test("one-call convexity gap and daily carry on a hundred calls have different units",()=>{
  const g=bsGreeks(100,100,.25,0,.25);
  const gap=bsCall(112,100,.25,0,.25)-g.price-12*g.delta;
  assert.equal(gap.toFixed(2),"2.03");
  assert.equal((100*g.theta/252).toFixed(2),"-3.95");
  const carry=vol=>(.5*g.gamma*100**2*vol**2+g.theta)*100/252;
  near(carry(.25),0);
  assert.equal(carry(.35).toFixed(2),"3.79");
  assert(carry(.15)<0);
});

test("strikes are probed with the same step in the price, butterfly and density",()=>{
  const r=.03, t=.5, f=100*Math.exp(r*t);
  const calls=v=>k=>bsCall(100,k,t,r,v(k));
  const rows=fn=>Array.from({length:81},(_,i)=>butterfly(fn,60+i,.5,r,t));
  const flat=rows(calls(()=>.25));
  for (const {K,cost,q} of flat){
    assert(cost>=0);
    const z=(Math.log(K/100)-(r-.25**2/2)*t)/(.25*Math.sqrt(t));
    const density=Math.exp(-z*z/2)/(K*.25*Math.sqrt(2*Math.PI*t));
    near(q,density,.000003);
  }
  const broken=rows(calls(k=>smileVol(k,f,t,.25,0,-.18)));
  const low=broken.reduce((a,b)=>b.cost<a.cost?b:a);
  assert.equal(low.K,101);
  assert.equal(low.cost.toFixed(4),"-0.0024");
  assert.equal(low.q.toFixed(5),"-0.00956");
  assert(broken.some(b=>b.cost>0));
});

test("jump and mixture prices round-trip through implied volatility at all sampled strikes",()=>{
  for(let k=60;k<=140;k++){
    const call=v=>bsCall(100,k,.5,.03,v);
    near(mertonCall(100,k,.5,.03,.25,0,-.3,.12),call(.25));
    for(const price of [mertonCall(100,k,.5,.03,.17,.4,-.3,.12),.75*call(.16)+.25*call(.42)]){
      const v=impliedVol(price,100,k,.5,.03);
      near(call(v),price,1e-7);
    }
  }
});

test("the left-hand shock and right-hand daily estimate use independent inputs",()=>{
  for(let d=-20;d<=20;d++) {
    const {price,tangent,gap}=callAndTangent(d);
    near(price,bsCall(100+d,100,.25,0,.25));
    near(tangent,bsGreeks(100,100,.25,0,.25).price+d*bsGreeks(100,100,.25,0,.25).delta);
    assert(d===0 ? gap===0 : gap>0);
  }
  for(let v=5;v<=50;v++) {
    const {curvature,decay,net}=dailyCarry(v/100);
    near(decay,100*bsGreeks(100,100,.25,0,.25).theta/252);
    near(net,curvature+decay);
    assert.equal(Math.sign(net),Math.sign(v-25));
    assert(curvature*6<96);
  }
});

test("dealer gamma changes sign at the labelled spot and matches the delta derivative",()=>{
  const greek=(s,k)=>bsGreeks(s,k,.15,0,.22);
  const ratio=greek(100,92).gamma/greek(100,108).gamma;
  const delta=s=>ratio*greek(s,108).delta-greek(s,92).delta;
  for (let s=80;s<=120;s+=.5) {
    near(dealerGamma(s),(delta(s+.0001)-delta(s-.0001))/.0002,1e-8);
    if(s===100) near(dealerGamma(s),0);
    else assert.equal(Math.sign(dealerGamma(s)),Math.sign(s-100));
  }
});

test("free-group word identities induce cancellation, order-reversing inversion and associativity on S3",()=>{
  const all=["1","(1 2)","(2 3)","(1 3)","(1 2 3)","(1 3 2)"];
  for (const g of all) {
    assert.equal(lawvereCheck("cancel",g,g).lhs,"1");
    assert.equal(s3Mul(s3Inv(g),g),"1");
    for (const h of all) {
      const inv=lawvereCheck("inverse",g,h);
      assert.equal(inv.lhs,inv.rhs);
      assert.equal(inv.commutes,s3Mul(g,h)===s3Mul(h,g));
      for (const k of all) {
        const assoc=lawvereCheck("assoc",g,h,k);
        assert.equal(assoc.lhs,assoc.rhs);
      }
    }
  }
  const noncomm=lawvereCheck("inverse","(1 2)","(2 3)");
  assert.equal(noncomm.lhs,"(1 3 2)");
  assert.equal(noncomm.naive,"(1 2 3)");
  assert.equal(noncomm.commutes,false);
});
