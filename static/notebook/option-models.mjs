var SQRT2PI = Math.sqrt(2 * Math.PI);
function normPdf(x){ return Math.exp(-0.5 * x * x) / SQRT2PI; }

/* West / Hart approximation to the standard normal CDF. */
function normCdf(x){
  var xAbs = Math.abs(x), cnd;
  if (xAbs > 37) cnd = 0;
  else {
    var expntl = Math.exp(-0.5 * xAbs * xAbs);
    if (xAbs < 7.07106781186547){
      var build = 3.526249659989109e-2 * xAbs + 0.7003830644436881;
      build = build * xAbs + 6.37396220353165;
      build = build * xAbs + 33.912866078383;
      build = build * xAbs + 112.0792914978709;
      build = build * xAbs + 221.2135961699311;
      build = build * xAbs + 220.2068679123761;
      var num = expntl * build;
      build = 8.838834764831844e-2 * xAbs + 1.755667163182642;
      build = build * xAbs + 16.06417757920695;
      build = build * xAbs + 86.78073220294608;
      build = build * xAbs + 296.5642487796737;
      build = build * xAbs + 637.3336333788311;
      build = build * xAbs + 793.8265125199484;
      build = build * xAbs + 440.4137358247522;
      cnd = num / build;
    } else {
      var build2 = xAbs + 0.65;
      build2 = xAbs + 4 / build2;
      build2 = xAbs + 3 / build2;
      build2 = xAbs + 2 / build2;
      build2 = xAbs + 1 / build2;
      cnd = expntl / build2 / 2.506628274631001;
    }
  }
  return x > 0 ? 1 - cnd : cnd;
}

function bsCall(S, K, T, r, sig){
  if (T <= 0) return Math.max(S-K,0);
  if (sig <= 0) return Math.max(S - K * Math.exp(-r * T), 0);
  var sqT = Math.sqrt(T);
  var d1 = (Math.log(S / K) + (r + 0.5 * sig * sig) * T) / (sig * sqT);
  var d2 = d1 - sig * sqT;
  return S * normCdf(d1) - K * Math.exp(-r * T) * normCdf(d2);
}
function bsGreeks(S, K, T, r, sig){
  if (T <= 1e-12 || sig <= 1e-12){
    const strike=K*Math.exp(-r*Math.max(T,0));
    const itm=S>strike?1:S<strike?0:.5;
    return {price:Math.max(S-strike,0),delta:itm,gamma:0,vega:0,theta:-r*strike*itm};
  }
  var sqT = Math.sqrt(T);
  var d1 = (Math.log(S / K) + (r + 0.5 * sig * sig) * T) / (sig * sqT);
  var d2 = d1 - sig * sqT;
  var nd1 = normPdf(d1), disc = Math.exp(-r * T);
  return {
    price: S * normCdf(d1) - K * disc * normCdf(d2),
    delta: normCdf(d1),
    gamma: nd1 / (S * sig * sqT),
    vega: S * nd1 * sqT,
    theta: -(S * nd1 * sig) / (2 * sqT) - r * K * disc * normCdf(d2)
  };
}

/* Safeguarded Newton + Bisection Implied Volatility Solver */
function impliedVol(price, S, K, T, r){
  var discK = K * Math.exp(-r * T);
  var intrinsic = Math.max(S - discK, 0);
  if (price <= intrinsic + 1e-11 || price >= S - 1e-11) return NaN;
  var a = 0.005, b = 3.0;
  if (bsCall(S, K, T, r, a) >= price) return a;
  if (bsCall(S, K, T, r, b) <= price) return b;
  var F = S * Math.exp(r * T);
  var m = Math.abs(Math.log(F / K));
  var sig = m > 1e-3 ? Math.sqrt(2 * m / T) : Math.sqrt(2 * Math.PI / T) * price / S;
  if (!Number.isFinite(sig) || sig <= a || sig >= b) sig = 0.25;
  for (var it = 0; it < 80; it++){
    var g = bsGreeks(S, K, T, r, sig);
    var diff = g.price - price;
    if (Math.abs(diff) < 1e-10 || (b - a) < 1e-9) return sig;
    if (diff < 0) a = sig; else b = sig;
    var cand = g.vega > 1e-12 ? sig - diff / g.vega : NaN;
    sig = (cand > a && cand < b) ? cand : 0.5 * (a + b);
  }
  return sig;
}

/* O(N) log-space binomial pricer for general scaling u = exp(sigma * dt^alpha), r = 0 */
function crrCall(S, K, T, sig, N, alpha){
  if(T<=0 || sig===0) return Math.max(S-K,0);
  var dt = T / N;
  var step = sig * Math.pow(dt, alpha);
  var u = Math.exp(step), d = 1 / u;
  var q = (1 - d) / (u - d);
  if (q <= 0 || q >= 1) return Math.max(S - K, 0);
  var lq = Math.log(q), l1q = Math.log(1 - q);
  var lC = 0, sum = 0;
  for (var j = 0; j <= N; j++){
    if (j > 0) lC += Math.log(N - j + 1) - Math.log(j);
    var ST = S * Math.exp((2 * j - N) * step);
    if (ST > K){
      var prob = Math.exp(lC + j * lq + (N - j) * l1q);
      sum += prob * (ST - K);
    }
  }
  return sum;
}

/* Merton jump diffusion. Truncate the Poisson mixture after 30 jumps. */
function mertonCall(S, K, T, r, sig, lam, muJ, sigJ){
  if (T<=0) return Math.max(S-K,0);
  var k = Math.exp(muJ + 0.5 * sigJ * sigJ) - 1;
  var lamP = lam * (1 + k);
  var w = Math.exp(-lamP * T), sum = 0;
  for (var n = 0; n <= 30; n++){
    if (n > 0) w *= (lamP * T) / n;
    var rn = r - lam * k + n * (muJ + 0.5 * sigJ * sigJ) / T;
    var sn = Math.sqrt(sig * sig + n * sigJ * sigJ / T);
    sum += w * bsCall(S, K, T, rn, sn);
  }
  return sum;
}

// One period, zero rates, stock 100 -> 130 or 80, strike 100.
function replicate(delta,cash) {
  const up=130*delta+cash, down=80*delta+cash;
  const spread=up-down;
  const next=Math.abs(spread-30)>.001?"delta":Math.abs(down)>.001?"cash":"matched";
  return {up,down,spread,cost:100*delta+cash,next};
}

// The expiry experiment counts trading minutes, consistently with its text.
const minutesPerYear = 252 * 390;
function treeSeries(S,T,alpha) {
  return [1,4,16,64].map(n => ({n,value:crrCall(S,100,T,0.25,n,alpha)}));
}

// Two different comparisons in the curvature figure. The gap is for one
// option. The second-order daily estimate holds spot and gamma at inception.
const initialCall=bsGreeks(100,100,.25,0,.25);
function callAndTangent(move) {
  const price=bsCall(100+move,100,.25,0,.25);
  const tangent=initialCall.price+initialCall.delta*move;
  return {move,price,tangent,gap:price-tangent};
}
function dailyCarry(realised) {
  const exposure=100*.5*initialCall.gamma*100**2/252;
  const curvature=exposure*realised**2, decay=-exposure*.25**2;
  return {curvature,decay,net:curvature+decay};
}

// One short 92 call, long enough 108 calls for net gamma to vanish at 100.
const callGamma=(spot,strike)=>bsGreeks(spot,strike,.15,0,.22).gamma;
const longWeight=callGamma(100,92)/callGamma(100,108);
function dealerGamma(spot) {
  return longWeight*callGamma(spot,108)-callGamma(spot,92);
}

// Smile used by both the adjustable example and the negative-cost preset.
function smileVol(K,forward,T,level,skew,curvature) {
  const z=Math.log(K/forward)/(level*Math.sqrt(T));
  return Math.max(.02,level + skew*Math.tanh(z) + curvature*z*z/(1+z*z));
}

// Three equally spaced strikes. The paid premium is a central difference,
// not itself a probability density. The factor exp(rT)/h² rescales it.
function butterfly(price,K,h,r,T) {
  const left=price(K-h), middle=price(K), right=price(K+h);
  const cost=left-2*middle+right;
  return {K,left,middle,right,cost,q:Math.exp(r*T)*cost/(h*h)};
}

export {replicate,callAndTangent,dailyCarry,dealerGamma,smileVol,bsCall,bsGreeks,impliedVol,crrCall,mertonCall,minutesPerYear,treeSeries,butterfly};
