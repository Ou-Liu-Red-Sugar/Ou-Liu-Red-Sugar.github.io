import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
// Import the exact browser calculation module without a project-wide package.json.
const source=await readFile(new URL('../static/notebook/math.js',import.meta.url),'utf8');
const {callOutcome,informationCell,conditionalMean}=await import('data:text/javascript;base64,'+Buffer.from(source).toString('base64'));
test('long call: loss floor, strike, break-even, in-the-money loss and default',()=>{
  for(const [spot,payoff,profit] of [[0,0,-8],[100,0,-8],[104,4,-4],[108,8,0],[120,20,12]]){
    assert.deepEqual(callOutcome(spot,100,8),{payoff,profit,breakeven:108});
  }
  assert.deepEqual(callOutcome(40,40,0),{payoff:0,profit:0,breakeven:40});
});
test('finite information: membership, measurability and preservation of expectation',()=>{
  assert.deepEqual(informationCell(5,'parity'),[1,3,5]);
  assert.deepEqual(informationCell(2,'exact'),[2]);
  for(const info of ['none','parity','exact']){
    const values=[1,2,3,4,5,6].map(face=>conditionalMean(face,info));
    assert.equal(values.reduce((a,b)=>a+b,0)/6,3.5);
    for(let face=1;face<=6;face++){
      for(const other of informationCell(face,info))assert.equal(conditionalMean(face,info),conditionalMean(other,info));
    }
  }
  assert.equal(conditionalMean(1,'parity'),3);
  assert.equal(conditionalMean(2,'parity'),4);
});

const betaSource = await readFile(new URL('../static/notebook/math-beta.js',import.meta.url),'utf8');
const {fit,move,rSquaredThreeState,conditionalMeanAt,decomposeProjection,hedgedProfile} =
  await import('data:text/javascript;base64,'+Buffer.from(betaSource).toString('base64'));

test('beta: a flat regression can miss every conditional mean', () => {
  const initial = [-2, 4, -2];
  assert.deepEqual(fit(initial), {alpha:0, beta:0, fitted:[0,0,0], gaps:initial});
  assert.equal(rSquaredThreeState(initial), 0);
  const lowered = move(initial, 0, -5, true);
  assert.deepEqual(lowered, [-5, 4, -5]);
  assert.equal(fit(lowered).alpha, -2);
  assert.equal(fit(lowered).beta, 0);
  const asym = move(lowered, 2, -2, false);
  assert.equal(fit(asym).beta, 0.3);
  assert.equal(fit(move(asym, 1, 0, true)).beta, 0.3);
  assert.deepEqual(move(asym, 2, -6, true), [-6, 4, -3]);
  assert.deepEqual(move(asym, 0, 6, true), [3, 4, 6]);
  assert.deepEqual(fit([-5, 0, 5]).gaps, [0, 0, 0]);
  assert.ok(Math.abs(rSquaredThreeState([-5, 0, 5]) - 1) < 1e-12);
});

test('beta: all half-point edits satisfy both normal equations and leave the fit in view', () => {
  for (let l = -6; l <= 6; l += 0.5) {
    for (let m = -6; m <= 6; m += 0.5) {
      for (let r = -6; r <= 6; r += 0.5) {
        const {fitted, gaps} = fit([l,m,r]);
        assert.ok(fitted.every(y => Math.abs(y) <= 8));
        assert.ok(Math.abs(gaps[0] + gaps[1] + gaps[2]) < 1e-12);
        assert.ok(Math.abs(-5*gaps[0] + 5*gaps[2]) < 1e-12);
      }
    }
  }
});

test('projection: three-way Pythagorean variance split across Gauss, straddle and crash skew', () => {
  const gauss = decomposeProjection('gauss', 1.2, 1.2);
  assert.ok(Math.abs(gauss.beta - 0.75) < 1e-12);
  assert.ok(gauss.nonlinVar < 1e-12);
  assert.ok(Math.abs(gauss.linVar + gauss.nonlinVar + gauss.noiseVar - gauss.totalVar) < 1e-12);

  const straddle = decomposeProjection('straddle', 1.2, 1.2);
  assert.ok(Math.abs(straddle.beta) < 1e-12);
  assert.ok(Math.abs(straddle.alpha) < 1e-12);
  assert.ok(straddle.linVar < 1e-12);
  assert.ok(straddle.nonlinVar > 1.5);
  assert.ok(Math.abs(straddle.linVar + straddle.nonlinVar + straddle.noiseVar - straddle.totalVar) < 1e-12);

  const crash = decomposeProjection('crash', 1.2, 1.2);
  assert.ok(crash.beta > 0.45);
  assert.ok(crash.nonlinVar > 0.5);
  const tailGap = conditionalMeanAt('crash', 1.2, -6) - (crash.alpha + crash.beta * (-6));
  assert.ok(tailGap < -1.0);
});

test('hedge: linear beta hedging removes slope while preserving short-straddle concavity', () => {
  const raw = hedgedProfile(0);
  assert.ok(Math.abs(raw.beta - 0.9) < 1e-12);
  assert.deepEqual([raw.down5, raw.flat0, raw.up5].map(v => Number(v.toFixed(4))), [-6, 3, 3]);

  const neutral = hedgedProfile(0.9);
  assert.ok(Math.abs(neutral.beta) < 1e-12);
  assert.ok(Math.abs(neutral.alpha) < 1e-12);
  assert.deepEqual([neutral.down5, neutral.flat0, neutral.up5].map(v => Number(v.toFixed(4))), [-1.5, 3, -1.5]);
  assert.ok(Math.abs(neutral.crash8 - (-4.2)) < 1e-12);

  const break5 = hedgedProfile(1.2);
  assert.ok(Math.abs(break5.down5) < 1e-12);
  assert.ok(break5.crash8 < -1.7);

  const leftFlat = hedgedProfile(1.8);
  assert.ok(Math.abs(leftFlat.beta - (-0.9)) < 1e-12);
  assert.ok(Math.abs(leftFlat.down5 - 3) < 1e-12);
  assert.ok(Math.abs(leftFlat.crash8 - 3) < 1e-12);
  assert.ok(Math.abs(leftFlat.up5 - (-6)) < 1e-12);
});
