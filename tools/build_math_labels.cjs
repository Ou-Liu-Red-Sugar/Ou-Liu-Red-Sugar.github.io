// Regenerate only when changing labels. Both packages are also the source of
// the local MathJax installation. No Node dependencies are needed by Hugo.
// npm install --prefix <temp> mathjax@4.0.0 @mathjax/mathjax-newcm-font@4.0.0
// node tools/build_math_labels.cjs <temp>/node_modules
const fs = require('node:fs');
const path = require('node:path');
const {pathToFileURL} = require('node:url');
const root = path.resolve(process.argv[2] || 'node_modules');
const url = name => pathToFileURL(path.join(root, name)).href;
const mathjax = require(path.join(root, 'mathjax'));

// Keys match the readable fallbacks in HTML, the canvas or the SVG.
// Keep the font glyphs shared across all examples and retain their metrics.
const sources = new Map();
const add = (key, tex=key) => sources.set(key,tex);
for (const s of 'ABCDUSVKOXabcijkmnpqtuvxyz0123456789') add(s);
for (const text of ['ab','bc','abc','(2, 4)','(0, 2)','(1, 3)','(3, 5)','(4, 6)','(5, 7)','(6, 8)',
  '((AB)C)D','(AB)(CD)','A(B(CD))','(A(BC))D','A((BC)D)','[B] = [A] + [C]','T(A)','t = 1','t = 0',
  '16','64','256','1024','[0, 1]','A ⊕ T(A)'])add(text,text.replace('⊕','\\oplus'));
for (const letters of ['A B','A C','B C','A B C','A B C D']) {
  add(letters.replaceAll(' ',' ⊗ '), letters.replaceAll(' ','\\otimes '));
}
for (const pair of ['AB | C','A | BC','C | AB','AC | B','∅ | ABC'])add(pair,pair.replace('∅','\\varnothing').replace('|','\\mid'));
for (const d of [4,8,16,32])add('±1/'+d,'\\pm\\tfrac{1}{'+d+'}');
for (const i of [1,2,3]) {
  add('x'+i,'x_'+i);add('y'+i,'y_'+i);
  add('S'+i+'(𝒜)≃','S_'+i+'(\\mathcal A)^{\\simeq}');
}
for(const n of [3,4,5,6,7,8,9])add('U'+n,'U_'+n);
for(const i of [-2,-1,0,1,2])add('K'+String(i).replace('-','−'),'K_{'+i+'}');
for(const s of ['𝒜','𝕂','ℤ','ℚ','ℝ','ℂ','𝕊','𝟙','⊕','⋯','⋮','∗','α','σ','Γ','π','Ω']) {
  const name={'𝒜':'\\mathcal A','𝕂':'\\mathbb K','ℤ':'\\mathbb Z','ℚ':'\\mathbb Q','ℝ':'\\mathbb R','ℂ':'\\mathbb C','𝕊':'\\mathbb S','𝟙':'\\mathbf{1}','⊕':'\\oplus','⋯':'\\cdots','⋮':'\\vdots','∗':'\\ast','α':'\\alpha','σ':'\\sigma','Γ':'\\Gamma','π':'\\pi','Ω':'\\Omega'}[s]; add(s,name);
}

const table = String.raw`
y² = x³ − x :: y^2=x^3-x
Δᵒᵖ :: \mathbb{\Delta}^{\mathrm{op}}
Comm :: \mathrm{Comm}
(m, n) ∈ ℕ² :: (m,n)\in\mathbb N^2
(2, 4) ∼ (3, 5) :: (2,4)\sim(3,5)
K₀(k) ≅ ℤ :: K_0(k)\cong\mathbb Z
[3] → [2] :: [3]\to[2]
⟨3⟩ → ⟨2⟩ :: \langle3\rangle\to\langle2\rangle
S¹ × I :: S^1\times I
S¹ × I / (S¹ × {1}) :: (S^1\times I)/(S^1\times\{1\})
S(S¹) ≅ S² :: S(S^1)\cong S^2
m − n = −2 :: m-n=-2
(0, 2)  ∼  (1, 3)  ∼  (2, 4)  ∼  (3, 5)  ∼  ··· :: (0,2)\sim(1,3)\sim(2,4)\sim(3,5)\sim\cdots
[k²] − [k⁴]  ↦  2 − 4  =  −2 :: [k^2]-[k^4]\mapsto 2-4=-2
|−| :: |{-}|
|S•(𝒜)≃| :: |S_\bullet(\mathcal A)^{\simeq}|
X ∈ 𝒜 :: X\in\mathcal A
[X] ∈ π1|S•≃| = K0(𝒜) :: [X]\in\pi_1|S_\bullet^{\simeq}|=K_0(\mathcal A)
S1(𝒜)≃ ≃ 𝒜≃ :: S_1(\mathcal A)^{\simeq}\simeq\mathcal A^{\simeq}
α ∈ Aut(X) :: \alpha\in\operatorname{Aut}(X)
[α] ∈ π1(Ω|S•≃|) = K1(𝒜) :: [\alpha]\in\pi_1(\Omega|S_\bullet^{\simeq}|)=K_1(\mathcal A)
T(A) = A⊕ℕ ∈ 𝒞ω1 :: T(A)=A^{\oplus\mathbb N}\in\mathcal C^{\omega_1}
id ⊕ T ≃ T ⇒ 𝕂(𝒞ω1) ≃ 0 :: \mathrm{id}\oplus T\simeq T\implies\mathbb K(\mathcal C^{\omega_1})\simeq0
𝒞ω1 :: \mathcal C^{\omega_1}
Calk(𝒜) :: \operatorname{Calk}(\mathcal A)
q(A) ≃ 0 :: q(A)\simeq0
A⊕ℕ :: A^{\oplus\mathbb N}
cofib(S) ≃ A :: \operatorname{cofib}(S)\simeq A
q(S) :: q(S)
q(S) ∈ Aut :: q(S)\in \operatorname{Aut}
Calk(𝒜) ≔ 𝒞ω1/𝒜 :: \operatorname{Calk}(\mathcal A)\coloneqq\mathcal C^{\omega_1}/\mathcal A
𝕂(𝒜) :: \mathbb K(\mathcal A)
𝕂(Calk(𝒜)) :: \mathbb K(\operatorname{Calk}(\mathcal A))
∂ : Ω(−) ≃ :: \partial:\Omega(-)\simeq
Calk :: \operatorname{Calk}
jU!𝕊 :: j_{U!}\mathbb S
jUn!𝕊 :: j_{U_n!}\mathbb S
1/n :: 1/n
1 − 1/n :: 1-1/n
1/4 :: 1/4
3/4 :: 3/4
Γ(U, colim Fi) :: \Gamma(U,\operatorname{colim} F_i)
Γ(K, colim Fi) :: \Gamma(K,\operatorname{colim} F_i)
≃ colim Γ(K, Fi) :: \simeq\operatorname{colim}\Gamma(K,F_i)
colim Γ(V, Fi) :: \operatorname{colim}\Gamma(V,F_i)
V ⊂ K :: V\subset K
ŷ(jU!𝕊) ≃ “colim” jUn!𝕊 :: \widehat y(j_{U!}\mathbb S)\simeq\text{“}\operatorname{colim}\text{”}\,j_{U_n!}\mathbb S
U = (0, 1) :: U=(0,1)
(0, ∞) :: (0,\infty)
[0, ∞) :: [0,\infty)
{0} :: \{0\}
i0 :: i_0
Shv((0, ∞)) :: \operatorname{Shv}((0,\infty))
Shv([0, ∞)) :: \operatorname{Shv}([0,\infty))
Sp :: \mathrm{Sp}
j! :: j_!
i0∗ :: i_0^\ast
𝕂cont(Shv(ℝ)) :: \mathbb K^{\mathrm{cont}}(\operatorname{Shv}(\mathbb R))
𝕂(𝕊) :: \mathbb K(\mathbb S)
(0, ∞) ≅ ℝ :: (0,\infty)\cong\mathbb R
−1 :: -1
ρ(σ) = +1 :: \rho(\sigma)=+1
ρ(σ) = −1 :: \rho(\sigma)=-1
ρ(σ²) = id :: \rho(\sigma^2)=\mathrm{id}
EC₂ :: EC_2
BC₂ :: BC_2
Γ.D :: \Gamma.D
Mf :: M_f
if :: i_f
πD :: \pi_D
1/2 :: 1/2
±σ(t) = ±√t :: \pm\sigma(t)=\pm\sqrt t
±σ(t) = ±√(t/n) :: \pm\sigma(t)=\pm\sqrt{t/n}
±σ(t) = ±n1/4√t :: \pm\sigma(t)=\pm n^{1/4}\sqrt t
sup hn ≡ 1 :: \sup h_n\equiv 1
W(n) :: W^{(n)}
hn :: h_n
QΠ(t) ≡ t vs V1(t) = √n·t :: Q_\Pi(t)=t,\quad V_1(t)=\sqrt n\,t
QΠ :: Q_\Pi
V₁ :: V_1
W(64) :: W^{(64)}
Δx :: \Delta x
σ(t) :: \sigma(t)
P(|W₁| ≤ 2) :: \mathbb P(|W_1|\leq 2)
sup hn :: \sup h_n
Var(W₁) :: \operatorname{Var}(W_1)
c y(t/c) = t + t²/c :: c\,y(t/c)=t+t^2/c
V₁(1) :: V_1(1)
QΠ(1) :: Q_\Pi(1)
hn(t0) :: h_n(t_0)
ω(hn, 1/(2n)) :: \omega(h_n,1/(2n))
X(t0) − W(t0) :: X(t_0)-W(t_0)
Iθ(1) :: I_\theta(1)
Iθ(1) − ½W12 :: I_\theta(1)-\tfrac12 W_1^2
W12 :: W_1^2
∑k=1n 2Wtₖ₋₁ΔWk :: \sum_{k=1}^{n} 2W_{t_{k-1}}\,\Delta W_k
C1 : ∑(Δxk)2 :: C^1:\sum(\Delta x_k)^2
W :: W
n = :: n=
c = :: c=
`;
for (const row of table.trim().split('\n')) add(...row.split(' :: '));
for(const n of [4,16,64,256]){
  add('supp(hn) = [0, 1/'+n+']','\\operatorname{supp}(h_n)=[0,1/'+n+']');
  add('W(n) (n = '+n+')','W^{(n)}\\quad(n='+n+')');
  add('t0 = 1/'+(2*n),'t_0=1/'+(2*n));
}
for(const x of ['0.0400','0.1200','0.3000'])add('t0 = '+x,'t_0='+x);

for(const k of [-12,-11,-10,-9,-8,-7,-6,-5,-4,-3,-2])add('−'+(-k),String(k));
for(const k of [3,4,5,6,7,8,9])add('x = 1/'+(2*k),'x=1/'+(2*k));
for (const letter of ['N','H','E','F','G','R','M','Y','Z','I','h','f','g','r','d','w']) add(letter);

for(const [text,tex] of Object.entries({
  'W =':'W=','t0 =':'t_0=', 'θ =':'\\theta=', 'θ':'\\theta','+' : '+','−':'-','.':'.',
  '√c':'\\sqrt c','√t':'\\sqrt t','√n':'\\sqrt n','n−1/4':'n^{-1/4}','1/n ≤ t₀':'1/n\\le t_0',
  'sup hn':'\\sup h_n','max W':'\\max W','max X':'\\max X',
  '½W12':'\\tfrac12 W_1^2','∑(ΔWk)2':'\\sum(\\Delta W_k)^2',
  'Iθ(t) vs ½Wt2':'I_\\theta(t)\\quad\\tfrac12 W_t^2',
  'X(n) = W(n) + 3hn':'X^{(n)}=W^{(n)}+3h_n','W(n) + 3hn':'W^{(n)}+3h_n',
  'W(n)':'W^{(n)}','W(n) + 3 hn':'W^{(n)}+3h_n','t₀':'t_0','(θ − ½)t':'(\\theta-\\tfrac12)t',
  '(θ − ½)':'\\theta-\\tfrac12','B':'B','B(t)':'B(t)','Bct':'B_{ct}',
  'n−1/2':'n^{-1/2}','1/√n':'1/\\sqrt n','1/√c':'1/\\sqrt c',
  '1/√t':'1/\\sqrt t','?':'?', '1/(2n)':'1/(2n)'
})) add(text,tex);
for(const d of [1,2,4,8,16,32,64,128,256,512,1024]){
  const x=d===1?'1':'1/'+d;
  add('|B'+x+'|/'+x,d===1?'|B_1|/1':'|B_{'+x+'}|/('+x+')');
  add('W(n) (n = '+d+')','W^{(n)}\\quad(n='+d+')');
}
for(const n of [3,4,5,6,7,8,9])add('= '+n+'     x = 1/'+(2*n),'='+n+'\\quad x=1/'+(2*n));

const experiments=String.raw`
x² :: x^2
½W² :: \tfrac12 W^2
½ :: \tfrac12
Δt :: \Delta t
O(Δt²) :: O(\Delta t^2)
x(t) = t :: x(t)=t
ΔWk = ±1/√n :: \Delta W_k=\pm 1/\sqrt n
(Δx)² = 1/n² :: (\Delta x)^2=1/n^2
x(1)² = ∫₀¹ 2x dx :: x(1)^2=\int_0^1 2x\,\mathrm dx
Wtₖ₋₁2 :: W_{t_{k-1}}^2
Wtₖ₋₁ΔWk :: W_{t_{k-1}}\,\Delta W_k
(ΔWk)² = 1/n :: (\Delta W_k)^2=1/n
Iθ(t) :: I_\theta(t)
½Wt2 :: \tfrac12 W_t^2
y = t + t2 :: y=t+t^2
1/16 :: 1/16
±√t :: \pm\sqrt t
⊗ :: \otimes
O :: O
`;
for (const row of experiments.trim().split('\n')) add(...row.split(' :: '));
for (const n of [16,64,256]) {
  for (const d of [n, Math.sqrt(n)]) {
    const sum=d===n?'1/'+n:'1';
    add(n+' × (1/'+d+')² = '+sum,n+'\\times (1/'+d+')^2='+sum);
  }
}
for (const n of [1,4,16]) {
  add('c·Bt/c ('+n+'×)','c\\, B_{t/c}\\quad('+n+'\\times)');
  add('√c·Bt/c ('+n+'×)','\\sqrt c\\,B_{t/c}\\quad('+n+'\\times)');
  add('|B1/'+n+'|/(1/'+n+')','|B_{1/'+n+'}|/(1/'+n+')');
  add('[0, 1/'+n+']','[0,1/'+n+']');
}

for (let i=0;i<9;i++) {
  add('e'+i,'e_'+i);
  add('v'+i,'v_'+i);
}
for(const s of ['+1','+3','+½','−½','+1/2','−1/2'])add(s,s.replace('−','-').replace('½','\\tfrac12'));
add('Xi','X_i');
add('Xn','X_n');
add('Wi','W_i');
add('HΔW','H_i\\Delta W_i');
add('t = ½','t=\\tfrac12');
const finance=String.raw`
Δ :: \Delta
ΔS :: \Delta S
σ(70) :: \sigma(70)
σ(100) :: \sigma(100)
σ(130) :: \sigma(130)
σreal :: \sigma_{\mathrm{real}}
σimp :: \sigma_{\mathrm{imp}}
σreal= :: \sigma_{\mathrm{real}}=
σimp= :: \sigma_{\mathrm{imp}}=
σimp(K) :: \sigma_{\mathrm{imp}}(K)
q(K) :: q(K)
q = 0.40 :: q=0.40
p = :: p=
1−p = :: 1-p=
Δ = :: \Delta=
Γ = :: \Gamma=
% :: \%
Γ(S) :: \Gamma(S)
Δ(S) :: \Delta(S)
S₀ = 100 :: S_0=100
V₀ = $12 :: V_0=\$12
V₀ = 12 :: V_0=12
Su = 130 :: S_u=130
Cu = 30 :: C_u=30
Sd = 80 :: S_d=80
Cd = 0 :: C_d=0
0.6S−48 = 0 :: 0.6S-48=0
0.6S−48 = 30 :: 0.6S-48=30
C(S) :: C(S)
V0 :: V_0
Eℙ[C1] :: \mathbb E^{\mathbb P}[C_1]
Eᴾ[C₁] = 30p :: \mathbb E^{\mathbb P}[C_1]=30p
Sflip = 100 :: S_{\mathrm{flip}}=100
0 (S₀) :: 0\;(S_0)
¼ :: \tfrac14
∞ :: \infty
κ :: \kappa
Δ = (30−0)/(130−80) = 0.60 :: \Delta=\frac{30-0}{130-80}=0.60
80Δ + B = 0 :: 80\Delta+B=0
V₀ (q = 0.40) :: V_0\;(q=0.40)
S₀=100, K=100, r=0 :: S_0=100,\ K=100,\ r=0
C(S) (K=100, σ=25%) :: C(S)\quad(K=100,\ \sigma=25\%)
S₀=100 :: S_0=100
∆S :: \Delta S
— q(K) :: \rule[.25em]{1.15em}{.08em}\;q(K)
σimp(K) (T=0.5y) :: \sigma_{\mathrm{imp}}(K)\quad(T=0.5\,\mathrm{y})
`;
for (const row of finance.trim().split('\n')) add(...row.split(' :: '));

// Exact labels used by the counterexample figures. Bare numbers use
// tabular figures. Scripted indices and fractions share the TeX outlines.
for(const i of [1,2,3]) {
  add('+e'+i,'+e_'+i);
  add('−e'+i,'-e_'+i);
}
for(const n of [1,2,4,16]) {
  add('F'+n,'F_{'+n+'}');
  add('[-1/'+n+',1/'+n+']',n===1?'[-1,1]':'[-\\tfrac{1}{'+n+'},\\tfrac{1}{'+n+'}]');
}
add('δ','\\delta');
for(const n of [-4,-3,-2,-1,2,3,4])add('t^'+n,'t^{'+n+'}');
add('t^-2mk[t^-1]','t^{-2m}k[t^{-1}]');
add('k[t]');

for(const q of ['2','−1','i'])add('× '+q,'\\times '+(q==='−1'?'(-1)':q==='i'?'\\mathrm i':q));
for (const m of [1,2,3,4]) {
  const a=(4**m-1)/3,M=4**m;
  add(M+' | 3x0 + 1',M+'\\mid (3x_0+1)');
  add('x0 = '+a+' + '+M+' x'+2*m,'x_0='+a+'+'+M+'x_{'+2*m+'}');
}
add('4^m | 3x0 + 1 for all m','4^m\\mid (3x_0+1)\\quad(\\forall m\\geq 1)');
add('3x0 + 1 = 0 ⇒ x0 = −1/3 ∉ ℤ','3x_0+1=0\\quad\\Rightarrow\\quad x_0=-\\tfrac13\\notin\\mathbb Z');
for(const perm of ['12','13','23','123','132'])add('('+perm+')','('+[...perm].join('\\,')+')');
add('sup E|Zn(t)|²','\\sup_t\\mathbb E|Z_n(t)|^2');
add('E sup|Zn(t)|²','\\mathbb E\\sup_t|Z_n(t)|^2');
// Keep the changing time ticks on one baseline in the two pulse panels.
for(const d of [4,8,16,32,64,128,256,512])add('1 / '+d,'1/'+d);
for(const i of [4,16,64,256]){
  add('1/'+i,'\\tfrac{1}{'+i+'}');
  add('3/'+i,'\\tfrac{3}{'+i+'}');
  add('±1/'+Math.sqrt(i),'\\pm\\tfrac1{'+Math.sqrt(i)+'}');
}
add('Hi','H_i');add('HiΔWi','H_i\\Delta W_i');
for (const v of [3,6,9]){
  const q=Math.round(100*v/30);
  add('V0 = 30 × '+q+'% = '+v,'V_0=30\\times '+q+'\\%='+v);
}
for(const i of [0,10,15,20,25,30,45,50,60,75])add(i+'%',i+'\\%');

for (const s of ['T','S(T)','q(T)','q(S(T))','W','V']) add(s);
add('ⅈ','\\mathrm{i}');

for(const key of ['I','J']) {
  add(key);
  add('Fₙ('+key+') = 𝕊','F_n('+key+')=\\mathbb S');
}
add('δ(J) = 0','\\delta(J)=0');
add('δ(I) = 𝕊','\\delta(I)=\\mathbb S');
add('−1/n','-\\tfrac{1}{n}');
add('1/n','\\tfrac{1}{n}');
for(const i of [0,1])add('η'+'₀₁'[i],'\\eta_'+i);
add('t⁻²η₀','t^{-2}\\eta_0');
add('t⁻¹η₀','t^{-1}\\eta_0');
add('(0, 0)','(0,0)');
add('cω','c\\omega');
add('u = 0','u=0');
// Static labels for the tree controls and the counterexamples.
add('Δt (α = 1)','\\Delta t\\;(\\alpha=1)');
add('√Δt (α = ½)','\\sqrt{\\Delta t}\\;(\\alpha=\\tfrac12)');
add('(Δt)¼ (α = ¼)','(\\Delta t)^{1/4}\\;(\\alpha=\\tfrac14)');
add('±2','\\pm 2');
add('|ΔW|','|\\Delta W|');
add('ΔX ≥','\\Delta X\\geq{}');
for(const k of [10,11,12])add(String(k));
for(const x of ['1.5','2.5','3.5','4.5','5.5']){
  add(x);
  add('−'+x,'-'+x);
}
// The column and the punctured cube use the same symbols as the text.
for(const i of [0,1,2]){
  for(const s of ['F','X','d'])add(s+'_'+i);
  add('['+i+']');
}
add('[-1]');
add('≃','\\simeq');
add('X₁ ≃ X₀ ×_{F₁} X₀','X_1\\simeq X_0\\times_{F_1} X_0');
add('F₁ ≃ X₀ ⊔_{X₁} X₀','F_1\\simeq X_0\\sqcup_{X_1} X_0');
// Keep the right-to-left product attached to its input and output.
for (const product of ['hg','gh']) {
  for (const i of [1,2,3]) for (const j of [1,2,3]){
    add('('+product+')e'+'₀₁₂₃'[i]+' = e'+'₀₁₂₃'[j], '('+product+')e_'+i+'=e_'+j);
  }
}

async function generate() {
  const {cutAt,cutMatrices,matrixKey}=await import('../static/notebook/experiment-models.mjs');
  for(const k of [0,1,2])for(const last of ['c','m']) {
    const cut=cutAt(k,last);
    add('(0, '+k+', 3) ↦ '+cut.product,'(0,'+k+',3)\\mapsto '+cut.product);
    for(const rows of cutMatrices(cut)) {
      add(matrixKey(rows),'\\begin{pmatrix}'+rows.map(r=>r.join('&')).join('\\\\')+'\\end{pmatrix}');
    }
  }
  const j = await mathjax.init({
    loader:{paths:{mathjax:url('mathjax')},load:['input/tex','output/svg']},
    output:{fontPath:url('@mathjax/mathjax-newcm-font')},
    svg:{fontCache:'global'},
    tex:{macros:{coloneqq:'\\mathrel{:=}'}}
  });
  const a=j.startup.adaptor;
  const formulas={}, paths=[], indices=new Map();
  const glyph = name=>{
    if (!indices.has(name)) indices.set(name,indices.size);
    return indices.get(name);
  };
  const round = number => Math.round(number * 10000)/10000;
  const attr=(element,name)=>a.getAttribute(element,name);
  for (const [label,tex] of sources) {
    // Inline output can split at every relation into several SVGs. Keep
    // the inline math style, but require one complete, unbroken formula.
    // There is no double-struck Greek Delta in Unicode. Reserve a regular
    // Delta for positioning, then use the book's outline for this label only.
    const typeset=tex.replaceAll('\\mathbb{\\Delta}','\\Delta');
    const container=await j.tex2svgPromise('\\textstyle{'+typeset+'}',{display:true});
    const svg=a.firstChild(container);
    if(a.childNodes(container).length!==1||a.kind(svg)!=='svg')throw Error('split SVG for '+label);
    if(a.outerHTML(svg).includes('merror'))throw new Error(label+' '+a.outerHTML(svg).slice(0,700));
    const [left,top,w,h]=attr(svg,'viewBox').split(' ').map(Number);
    const ops=[];
    function draw(node,sx,sy,x,y) {
      const type=a.kind(node);
      if (type==='title'||type==='defs'||type==='#text') return;
      const transform = attr(node,'transform')||'';
      if(transform.replace(/(translate|scale)\([^)]+\)/g,'').trim())throw Error(label+': '+transform);
      for(const [,key,params] of transform.matchAll(/(translate|scale)\(([^)]+)\)/g)){
        const [u,v]=params.trim().split(/[, ]+/).map(Number);
        if(key==='scale'){sx*=u;sy*=v??u;}
        else{x+=sx*u;y+=sy*(v||0);}
      }
      if(type==='use'||type==='rect'){
        x+=sx*Number(attr(node,'x')||0);
        y+=sy*Number(attr(node,'y')||0);
        let id;
        if(type==='rect'){
          id=glyph('rule');
          sx*=Number(attr(node,'width'));sy*=Number(attr(node,'height'));
        } else {
          const ref=(attr(node,'xlink:href')||attr(node,'href')).slice(1);
          if(/-(206[1-4]|A0)$/.test(ref))return; // invisible operators and nonbreaking space
          id=glyph(ref);
        }
        ops.push([id,sx,sy,x,y].map(round));
      } else if(type==='g'||type==='svg') {
        for(const child of a.childNodes(node)) draw(child,sx,sy,x,y);
      } else throw new Error(label+' unsupported tag '+a.outerHTML(node).slice(0,200));
    }
    draw(svg,1,1,-left,0);
    formulas[label]=[w,top,h,ops];
  }
  const html=a.outerHTML(a.body(j.startup.document.document));
  const defs = new Map(Array.from(html.matchAll(/<path [^>]*id="([^"]+)"[^>]* d="([^"]+)"/g),m=>[m[1],m[2]]));
  defs.set('rule','M0 0h1v1H0Z');
  for(const [id,idx] of indices) {
    if (!defs.has(id))throw new Error(id+' missing outline; '+html.slice(0,240));
    paths[idx]=defs.get(id);
  }
  // BBOLD Delta, from the same local TeX font as tools/anima/blackboard.py.
  // Leave every other use of the regular Delta in the atlas unchanged.
  const simplex=formulas['Δᵒᵖ'];
  const ops=simplex[3];
  ops[0][0]=paths.push('M328 660C323 673 319 683 305 683C291 683 285 669 282 660L33 38C27 25 27 23 27 20C27 0 48 0 63 0H548C565 0 583 0 583 20C583 21 583 25 578 37ZM305 608 347 504 162 40H77ZM369 450 533 40H205Z')-1;
  const offset=ops[1][3]-(611+33);
  for(const op of ops.slice(1)) op[3]-=offset;
  simplex[0]=round(simplex[0]-offset);
  const content='// Generated by tools/build_math_labels.cjs with MathJax 4 / New Computer Modern.\n'+
    '// Shared glyph paths in em/1000. Each formula stores width, top, height and glyph transforms.\n'+
    'export const glyphs='+JSON.stringify(paths)+';\nexport const formulas={\n'+
    Object.entries(formulas).map(([k,v])=>'  '+JSON.stringify(k)+':'+JSON.stringify(v)).join(',\n')+'\n};\n';
  if(content.includes('null'))throw new Error('invalid number');
  fs.writeFileSync(path.resolve(__dirname,'../static/notebook/math-atlas.mjs'),content);
  console.log(sources.size+' labels, '+paths.length+' glyphs, '+Buffer.byteLength(content)+' bytes');
}
generate().catch(error=>{console.error(error);process.exitCode=1;});
