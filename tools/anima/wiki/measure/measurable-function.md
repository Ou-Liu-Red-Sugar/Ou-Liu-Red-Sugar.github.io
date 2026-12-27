+++
order = 4
catalog_order = 466
related = ["sigma-algebra-and-measurable-space", "lebesgue-measure", "lebesgue-integral", "convergence-theorems-of-integration", "lp-spaces"]
aliases = ["可测函数", "可测映射", "measurable function", "measurable map"]
keywords = [
  "Borel 可测函数", "简单函数", "simple function", "简单函数单调逼近", "几乎处处相等",
  "Egorov 定理", "Egorov's theorem", "Lusin 定理", "Lusin's theorem",
  "Doob–Dynkin 引理", "Doob-Dynkin lemma", "Doob–Dynkin lemma",
]
passages = [
  { url = "/learning/stochastic.pdf#page=12", order = 81 },
  { url = "/learning/stochastic.pdf#page=22", order = 86 },
  { url = "/learning/stochastic.pdf#page=28", order = 90 },
  { url = "/learning/stochastic.pdf#page=41", order = 100 },
  { url = "/learning/stochastic.pdf#page=42", order = 100 },
]

[[sources]]
collection = "notes"
url = "/learning/stochastic.pdf#page=12"
zh = "随机过程与金融市场 PDF · 定义 1.10（可测映射）"
en = "Stochastic Processes and Financial Markets PDF · Definition 1.10 (measurable maps)"

[[sources]]
collection = "notes"
url = "/learning/stochastic.pdf#page=22"
zh = "随机过程与金融市场 PDF · 引理 1.32（简单函数逼近）"
en = "Stochastic Processes and Financial Markets PDF · Lemma 1.32 (simple approximation)"

[[sources]]
collection = "notes"
url = "/learning/stochastic.pdf#page=28"
zh = "随机过程与金融市场 PDF · 命题 1.43（前推测度下的积分）"
en = "Stochastic Processes and Financial Markets PDF · Proposition 1.43 (integration against a pushforward)"

[[sources]]
collection = "notes"
url = "/learning/stochastic.pdf#page=41"
zh = "随机过程与金融市场 PDF · 命题 1.64（简单函数的稠密性）"
en = "Stochastic Processes and Financial Markets PDF · Proposition 1.64 (density of simple functions)"

[[sources]]
collection = "notes"
url = "/learning/stochastic.pdf#page=42"
zh = "随机过程与金融市场 PDF · 注 1.65（在线性泛函表示中的应用）"
en = "Stochastic Processes and Financial Markets PDF · Remark 1.65 (representing linear functionals)"

[[references]]
author = "Renato Feres"
title = "Geometry and Probability"
url = "https://www.math.wustl.edu/~feres/545.pdf"
lang = "en"
locators = [{ locator = "Proposition 2.1.1 and Theorem 2.1.2", page = 14 }]

[[references]]
author = "Terence Tao"
title = "245A, Notes 2: The Lebesgue integral"
url = "https://terrytao.wordpress.com/2010/09/19/245a-notes-2-the-lebesgue-integral/"
lang = "en"
locators = [{ locator = "Theorem 18 and Exercise 23" }]

[[references]]
author = "Terence Tao"
title = "245A, Notes 4: Modes of convergence"
url = "https://terrytao.wordpress.com/2010/10/02/245a-notes-4-modes-of-convergence/"
lang = "en"
locators = [{ locator = "Theorem 12" }]
+++

# 可测函数与简单函数逼近

设 $f$ 是实直线上的非负实值函数。要用少数几个数来近似 $f$ 的值，可以把 $[0,\infty)$ 分成三档

$$
[0,1/2),\quad [1/2,1),\quad [1,\infty).
$$

把 $f(x)$ 换成它所在区间的左端点，得到的近似函数 $s$ 只可能取 $0,1/2,1$ 这三个值。

在哪些点上 $s(x)=1/2$？恰好在 $f(x)$ 落入中间一档的那些点上。这些点组成的集合就是区间 $[1/2,1)$ 在 $f$ 下的原像

$$
A=f^{-1}([1/2,1)).
$$

要用 Lebesgue 测度求 $A$ 的长度，$A$ 就得可测。若 $f$ 是 Lebesgue 可测函数，每个区间的原像都可测。于是 $s$ 的三个可能取值各有可测的原像。像 $s$ 这样只取有限多个值、每个值的原像都可测的函数，称为**简单函数**。

当 $f(x)<1$ 时，把前两档分得更细，可以让 $s(x)$ 更接近 $f(x)$。可是所有大于 $1$ 的函数值仍然只能用 $1$ 来近似。要把这些值也区分开来，还得把最后一档的起点往上移，在 $1$ 以上也分出几档。

## 定义

设 $(S,\mathcal F)$ 和 $(T,\mathcal G)$ 是[[sigma-algebra-and-measurable-space|可测空间]]。若映射 $f\colon S\to T$ 对每个 $B\in\mathcal G$ 都满足

$$
f^{-1}(B)\in\mathcal F,
$$

则称 $f$ 为**可测函数**或**可测映射**。

当 $T$ 是实直线 $\mathbb R$ 或扩充实直线 $\overline{\mathbb R}=[-\infty,\infty]$ 时，通常取 $\mathcal G$ 为其 Borel $\sigma$-代数。此时也称 $f$ 为 **$\mathcal F$-可测函数**。

若定义域也是实直线，取 $\mathcal F=\mathcal B(\mathbb R)$ 时称 $f$ 为 **Borel 可测函数**，取 $\mathcal F=\mathcal L(\mathbb R)$ 时称 $f$ 为 **Lebesgue 可测函数**。这两种说法都用取值空间中的 Borel 集来检验。

只取有限多个值的实值可测函数称为**简单函数**。

## 等价刻画

对于 $f\colon S\to\overline{\mathbb R}$，记 $\{f<a\}=\{x\in S:f(x)<a\}$。函数 $f$ 可测，当且仅当对每个 $a\in\mathbb R$ 都有

$$
\{f<a\}\in\mathcal F.
$$

若 $f$ 可测，每个区间 $[-\infty,a)$ 的原像自然都可测。反过来，考虑集合族
$$
\mathcal H=\{B\subseteq\overline{\mathbb R}:f^{-1}(B)\in\mathcal F\}.
$$
整个扩充实直线的原像是 $S$，取原像又与取补、作可列并这两种运算都可交换，所以 $\mathcal H$ 是 $\sigma$-代数。若它包含所有区间 $[-\infty,a)$，就包含这些区间生成的整个 Borel $\sigma$-代数。

判据中的 $<$ 可以换成 $\le$。这是因为

$$
\begin{aligned}
\{f\le a\}&=\bigcap_{n\ge1}\{f<a+1/n\},\\
\{f<a\}&=\bigcup_{n\ge1}\{f\le a-1/n\}.
\end{aligned}
$$

再取补就得到 $>$ 和 $\ge$ 的判据。回到开头的例子，若 $f$ 可测，只用 $<$ 的判据就能看出中间一档的原像可测，因为

$$
A=\{f<1\}\setminus\{f<1/2\}.
$$

## 例子

**用简单函数从下方逼近.** 设 $f\colon S\to[0,\infty]$ 可测。把开头的分档看作第一步，近似值只能从 $0,1/2,1$ 中选取。一般地，在第 $n$ 步（$n\ge1$），相邻两个候选值相差 $2^{-n}$，最大的候选值是 $n$。这些候选值组成集合

$$
D_n=\{k2^{-n}:k=0,\ldots,n2^n\}.
$$

在 $D_n$ 中选出不超过 $f(x)$ 的最大值作为近似值，即

$$
s_n(x)=\max\{r\in D_n:r\le f(x)\}.
$$

取 $f(x)=x$，$0\le x\le5/2$。比较头两步，可以分清缩小间距和提高上限各起什么作用。

![两图画同一条直线 f(x)=x。第一步的台阶高 1/2，最高到 1。第二步的台阶高 1/4，最高到 2。竖虚线标出 x 为 3/4 和 3/2 的位置。](#fig-1)
*实心点表示取到的值，空心点表示不取的值。两幅图中最后一级都延伸到定义域的右端点。*

在 $x=3/4$ 处，第一步只能取 $1/2$，第二步有了更细的刻度，就能取到 $3/4$。在 $x=3/2$ 处，原来的间距已经够细，但第一步的上限是 $1$。第二步提高了上限，才取到 $3/2$。

图中每条横线段都标出了哪些点取同一个近似值。对一般的 $f$，在哪些点上会取到近似值 $r$？若 $r\in D_n$ 且 $r<n$，则下一档从 $r+2^{-n}$ 开始，所以

$$
\{s_n=r\}=f^{-1}([r,r+2^{-n})).
$$

最后一档从 $n$ 一直延伸到 $+\infty$，连 $f(x)=+\infty$ 的点也算在内，故
$$
\{s_n=n\}=\{f\ge n\}.
$$
各档的原像都可测，而任意 Borel 集在 $s_n$ 下的原像是其中有限个集合的并。因此 $s_n$ 是只取有限多个值的可测函数，也就是简单函数。

每次间距减半，上限增加 $1$，所以 $D_n\subseteq D_{n+1}$。上一步选中的数在下一步仍可选，取到的最大值就不会减小，即

$$
0\le s_n\le s_{n+1}\le f.
$$

若 $f(x)$ 有限，只要 $n>f(x)$，$f(x)$ 就落在宽为 $2^{-n}$ 的某一档里。用这一档的左端点作近似值，就有

$$
0\le f(x)-s_n(x)<2^{-n}.
$$

若 $f(x)=+\infty$，则 $s_n(x)=n$。因此 $s_n$ 逐点递增到 $f$。现在固定 $M<\infty$。只要 $n>M$，上述误差估计就对 $\{f\le M\}$ 中的所有点同时成立，故 $s_n$ 在这个集合上一致收敛到 $f$。

**零测集上的改动.** 只取两个值的函数也未必可测。取 [[lebesgue-measure|Cantor 三分集]] $C$ 的一个非 Borel 子集 $Z$。它的指示函数 $\mathbf1_Z$ 在 $Z$ 上取 $1$，在其余各点取 $0$。由于

$$
(\mathbf1_Z)^{-1}(\{1\})=Z,
$$

这个函数不是 Borel 可测函数，尽管它与常值零函数在 Borel 零测集 $C$ 外处处相等。

把 Lebesgue 测度在 Borel 集上的限制完备化后，零测集 $C$ 的每个子集都可测，因而 $\mathbf1_Z$ 也可测。一般地，在完备测度空间上，如果只在某个零测集上改动可测函数的值，每个原像也只在这个零测集上发生变化。零测集的子集都可测，所以新函数仍可测。

## 性质

**命题（简单函数的标准表示）.** 设 $c_1,\ldots,c_m$ 是简单函数 $s$ 的全部互异取值。水平集 $E_i=\{s=c_i\}$ 构成 $S$ 的可测划分。每个点恰好落在其中一个集合里，故

$$
s=\sum_{i=1}^m c_i\mathbf1_{E_i}.
$$

**运算与极限.** 设 $f,g$ 是 $S$ 上的实值可测函数，记 $H(x)=(f(x),g(x))$。若 $U,V$ 是开区间，则
$$
H^{-1}(U\times V)=f^{-1}(U)\cap g^{-1}(V).
$$
右边是两个可测集的交。由于开矩形生成平面的 Borel $\sigma$-代数，$H$ 可测。将 $H$ 与连续函数复合，可知实系数线性组合 $af+bg$ 和乘积 $fg$ 都可测。同理，正部 $f^+=\max(f,0)$、负部 $f^-=\max(-f,0)$ 和绝对值 $|f|=f^++f^-$ 也都可测。

对一列扩充实值可测函数 $f_n$，由

$$
\begin{aligned}
\{\sup_n f_n\le a\}&=\bigcap_n\{f_n\le a\},\\
\{\inf_n f_n\ge a\}&=\bigcap_n\{f_n\ge a\}
\end{aligned}
$$

可知逐点上确界和下确界都可测。先对每个 $m$ 考虑从第 $m$ 项起的尾列，再对 $m$ 取下确界或上确界，就得到可测的上极限和下极限

$$
\begin{aligned}
\limsup_n f_n&=\inf_m\sup_{n\ge m}f_n,\\
\liminf_n f_n&=\sup_m\inf_{n\ge m}f_n.
\end{aligned}
$$

允许极限取 $\pm\infty$ 时，收敛点集就是上极限与下极限相等的点集。与实值函数的情形一样，这两个函数组成一个取值于 $\overline{\mathbb R}^2$ 的可测映射。收敛点集是对角线 $\{(u,v):u=v\}$ 在这个映射下的原像。由于对角线是闭集，收敛点集可测。若只要极限为实数的点，再去掉极限为 $\pm\infty$ 的两部分即可。

**Egorov 定理.** 前面的简单函数列在 $\{f\le M\}$ 上一致收敛，其中 $M$ 可以是任意有限常数。对一般几乎处处收敛的函数列，要使收敛一致，能否只删去一个测度任意小的集合？

设 $(S,\mathcal F,\mu)$ 是有限测度空间，实值可测函数列 $f_n$ 几乎处处收敛到实值函数 $f$。对每个 $\varepsilon>0$，都存在可测集 $A$，使 $\mu(A)<\varepsilon$，且 $f_n$ 在 $S\setminus A$ 上一致收敛到 $f$。

若去掉有限测度的假设，结论就未必成立。在配有 Lebesgue 测度的实直线上取 $f_n=\mathbf1_{[n,n+1)}$。它们逐点趋于零，但每个区间 $[n,n+1)$ 的测度都是 $1$。删去任何测度小于 $1$ 的集合后，每个区间里仍有点留下，所以每个 $f_n$ 在余下集合上的上确界仍是 $1$。

**Lusin 定理.** 现在只给定一个可测函数。能否也删去一个测度任意小的集合，使函数在余下集合上的限制连续？设 $E\subseteq\mathbb R^d$ 是有限测度的 Lebesgue 可测集，$f$ 是 $E$ 上的实值 Lebesgue 可测函数。对每个 $\varepsilon>0$，都存在紧集 $K\subseteq E$，使

$$
\lambda_d(E\setminus K)<\varepsilon
$$

且 $f|_K$ 连续。检验 $f|_K$ 在 $x\in K$ 处的连续性时，只需让自变量在 $K$ 中趋于 $x$。

例如，$[0,1]$ 上有理数集的指示函数处处不连续。把这些有理数逐个用开区间盖住，使区间的总长小于 $\varepsilon$。从 $[0,1]$ 中删去这些开区间的并，剩下的是闭集，因而是紧集 $K$。删去的部分测度小于 $\varepsilon$，而 $K$ 只含无理数，指示函数在 $K$ 上恒为零。

## 关联

**积分换元.** 设 $(S,\mathcal F,\mu)$ 是测度空间，$T$ 是从 $(S,\mathcal F)$ 到 $(U,\mathcal G)$ 的可测映射，记 $\nu=T_*\mu$ 为[[pushforward-measure-and-distribution|前推测度]]。若 $h$ 是 $U$ 上的非负可测函数，则

$$
\int_U h\,d\nu=\int_S h\circ T\,d\mu.
$$

先取 $h=\mathbf1_B$，其中 $B\in\mathcal G$。由于
$$
\mathbf1_B\circ T=\mathbf1_{T^{-1}(B)},
$$
换元公式就归结为 $\nu(B)=\mu(T^{-1}(B))$。对这些等式取系数非负的有限线性组合，由简单函数的标准表示就得到非负简单函数的情形。

对于一般的非负可测函数 $h$，取非负简单函数 $s_n\uparrow h$，则 $s_n\circ T\uparrow h\circ T$。对等式两边分别用[[convergence-theorems-of-integration|单调收敛定理]]即可。

若实值函数 $h$ 关于 $\nu$ 可积，把公式分别用于 $h^+$ 和 $h^-$，所得积分都有限。将两式相减，就得到 $h$ 的换元公式。

**Doob–Dynkin 引理.** 设 $X$ 是概率空间 $(\Omega,\mathcal F,P)$ 上的实值随机变量，$Y\colon\Omega\to\mathbb R$。只知道 $X$ 的值，什么时候能用 Borel 可测函数算出 $Y$？记

$$
\sigma(X)=\{X^{-1}(B):B\in\mathcal B(\mathbb R)\}.
$$

则 $Y$ 关于 $\sigma(X)$ 可测，当且仅当存在 Borel 可测函数 $\varphi\colon\mathbb R\to\mathbb R$，使 $Y=\varphi\circ X$。

![X 和 Y 从样本空间 Ω 分别指向两条实直线。待求的虚线箭头 φ 从 X 取值的实直线指向 Y 取值的实直线。](#fig-2)
*三角形逐点交换的条件只规定了 $\varphi$ 在 $X(\Omega)$ 上的值。引理要求 $\varphi$ 在整个实直线上 Borel 可测。*

若有这样的 $\varphi$，每个 Borel 集 $B$ 都满足

$$
Y^{-1}(B)=X^{-1}(\varphi^{-1}(B))\in\sigma(X).
$$

反过来，设 $Y$ 关于 $\sigma(X)$ 可测。先考虑 $Y$ 是简单函数的情形。设它的互异取值为 $c_1,\ldots,c_m$。按 $\sigma(X)$ 的定义，对每个 $i$ 都可以选取 Borel 集 $B_i$，使 $\{Y=c_i\}=X^{-1}(B_i)$。仿照简单函数的标准表示，令

$$
\varphi(t)=\sum_i c_i\mathbf1_{B_i}(t).
$$

这样定义的 $\varphi$ 是 Borel 可测函数，且 $\varphi(X(\omega))=Y(\omega)$。各个 $B_i$ 在 $X(\Omega)$ 之外即使重叠，也不影响这个等式。

对一般的 $\sigma(X)$-可测实值函数 $Y$，用非负简单函数分别从下方逼近 $Y^+$ 和 $Y^-$，再逐项相减，得到一列逐点收敛到 $Y$ 的 $\sigma(X)$-可测简单函数 $s_n$。由刚才的结论，对每个 $n$ 都有 Borel 可测函数 $\varphi_n$ 使 $s_n=\varphi_n\circ X$。

给定 $t\in X(\Omega)$，取 $\omega$ 使 $X(\omega)=t$。于是
$$
\varphi_n(t)=s_n(\omega)\longrightarrow Y(\omega).
$$
这就给出了 $\varphi_n$ 在 $X(\Omega)$ 上的逐点极限。但这个像集未必是 Borel 集，若直接在像集外补零，所得函数未必 Borel 可测。

记 $D$ 为 $\varphi_n$ 收敛到有限值的点集。刚才的计算表明 $X(\Omega)\subseteq D$，而前面关于收敛点集的结论保证 $D$ 是 Borel 集。令

$$
\varphi(t)=
\begin{cases}
\lim_n\varphi_n(t),& t\in D,\\
0,&t\notin D.
\end{cases}
$$

在 $D$ 上，$\varphi$ 是 Borel 可测函数列的逐点极限，在 $D$ 外则恒为零。因此它在整条实直线上 Borel 可测，且对每个 $\omega$ 都有

$$
\varphi(X(\omega))=\lim_n s_n(\omega)=Y(\omega).
$$

若能这样分解，$X$ 值相同的两点必有相同的 $Y$ 值。仅凭这一点，能保证存在 Borel 可测的 $\varphi$ 吗？

在 $[0,1]$ 上取 Lebesgue 概率测度及其完备的 $\sigma$-代数。令 $X(\omega)=\omega$，$Y=\mathbf1_Z$，其中 $Z$ 是前面选取的 Cantor 三分集的非 Borel 子集。由于 $X$ 是单射，上述条件自动满足。但 $\sigma(X)$ 恰好是 $[0,1]$ 上的 Borel $\sigma$-代数，$\{Y=1\}=Z$ 不属于它。由引理，不存在使 $Y=\varphi\circ X$ 逐点成立的 Borel 可测函数 $\varphi$。若只要求几乎处处相等，由于 $Z$ 是零测集，取 $\varphi=0$ 即可。

## 补充

### Egorov 定理的证明

取可测零测集 $N$，使得在 $S\setminus N$ 上 $f_n$ 逐点收敛到 $f$。在这个集合上，$f$ 作为可测函数列的逐点极限也可测。固定正整数 $k$，记

$$
A_{k,m}=\bigcup_{n\ge m}\{|f_n-f|\ge1/k\},
$$

这里各集合都取在 $S\setminus N$ 中。一个点属于 $A_{k,m}$，就表示从第 $m$ 项起至少还有一项的误差不小于 $1/k$。逐点收敛保证对每个点，从某一项起误差就一直小于 $1/k$，所以 $A_{k,m}$ 随 $m$ 增大递减到空集。由 $\mu(S)<\infty$ 和测度的从上连续性，可取 $m_k$ 使

$$
\mu(A_{k,m_k})<2^{-k}\varepsilon.
$$

删去 $N$ 和所有 $A_{k,m_k}$，总共删去的测度小于 $\varepsilon$。在余下的集合上，每当 $n\ge m_k$ 时，误差都小于 $1/k$。这里 $m_k$ 与点的选取无关，所以收敛一致。

### 从简单函数到 Lusin 定理

分别逼近 $f$ 的正部和负部再作差，得到逐点收敛到 $f$ 的简单函数列 $s_n$。由 Egorov 定理，存在可测集 $A\subseteq E$，使 $\lambda_d(E\setminus A)<\varepsilon/2$，且 $s_n$ 在 $A$ 上一致收敛到 $f$。

对每个 $n$，用紧集从内部逼近 $s_n|_A$ 的各个水平集。这些水平集只有有限个，由 Lebesgue 测度的正则性，可以让所选紧集的并 $K_n$ 满足

$$
\lambda_d(A\setminus K_n)<2^{-n-1}\varepsilon.
$$

这些紧集互不相交，且每一块在 $K_n$ 中的补集是其余有限块的并，因而每一块在 $K_n$ 中又开又闭。函数 $s_n$ 在每一块上是常数，所以 $s_n|_{K_n}$ 连续。

令 $K=\bigcap_{n\ge1}K_n$。这是紧集，由可列次可加性知
$$
\begin{aligned}
\lambda_d(E\setminus K)
&\le \lambda_d(E\setminus A)\\
&\quad+\sum_{n\ge1}\lambda_d(A\setminus K_n)\\
&<\varepsilon.
\end{aligned}
$$
在 $K$ 上，每个 $s_n$ 都连续。又因为 $K\subseteq A$，$s_n$ 在 $K$ 上仍一致收敛到 $f$，因此 $f|_K$ 连续。

# measurable functions and simple-function approximation

Let $f$ be a nonnegative real-valued function on the real line. To approximate $f$ using just a few values, we can divide $[0,\infty)$ into three intervals

$$
[0,1/2),\quad [1/2,1),\quad [1,\infty).
$$

Replace $f(x)$ by the left endpoint of the interval containing it. The resulting function $s$ can take only the values $0,1/2,1$.

Where does $s$ take the value $1/2$? Precisely where $f(x)$ lies in the middle interval, that is, on the preimage

$$
A=f^{-1}([1/2,1)).
$$

To measure the length of $A$, we need $A$ to be Lebesgue measurable. If $f$ is Lebesgue measurable, each of the three intervals has a measurable preimage. Each possible value of $s$ is then taken on a measurable set. A function with this property and only finitely many values is called a **simple function**.

Subdividing the first two intervals can improve the approximation below $1$, but every value above $1$ still gets replaced by $1$. To distinguish larger values as well, we can raise the cutoff and subdivide the interval between $1$ and the new cutoff.

## Definition

Let $(S,\mathcal F)$ and $(T,\mathcal G)$ be [[sigma-algebra-and-measurable-space|measurable spaces]]. A **measurable function** or **measurable map** $f\colon S\to T$ is a map such that for every $B\in\mathcal G$,

$$
f^{-1}(B)\in\mathcal F.
$$

If $T$ is the real line $\mathbb R$ or the extended real line $\overline{\mathbb R}=[-\infty,\infty]$, we usually equip it with its Borel $\sigma$-algebra and call $f$ **$\mathcal F$-measurable**.

When the domain is also the real line, we call $f$ **Borel measurable** if we take $\mathcal F=\mathcal B(\mathbb R)$ and **Lebesgue measurable** if we take $\mathcal F=\mathcal L(\mathbb R)$. In both cases we test preimages of Borel sets in the codomain.

A **simple function** is a real-valued measurable function taking only finitely many distinct values.

## Equivalent characterizations

For $f\colon S\to\overline{\mathbb R}$, write $\{f<a\}=\{x\in S:f(x)<a\}$. Then $f$ is measurable if and only if for every $a\in\mathbb R$,

$$
\{f<a\}\in\mathcal F.
$$

If $f$ is measurable, every interval $[-\infty,a)$ has a measurable preimage. Conversely, consider
$$
\mathcal H=\{B\subseteq\overline{\mathbb R}:f^{-1}(B)\in\mathcal F\}.
$$
The preimage of the entire extended line is $S$, and preimages commute with complements and countable unions. Thus $\mathcal H$ is a $\sigma$-algebra. If it contains every interval $[-\infty,a)$, it contains the entire Borel $\sigma$-algebra they generate.

We can replace $<$ by $\le$ because

$$
\begin{aligned}
\{f\le a\}&=\bigcap_{n\ge1}\{f<a+1/n\},\\
\{f<a\}&=\bigcup_{n\ge1}\{f\le a-1/n\}.
\end{aligned}
$$

Taking complements gives the tests with $>$ and $\ge$. In the opening example, if $f$ is measurable, the test with $<$ alone shows that the middle interval has a measurable preimage, since

$$
A=\{f<1\}\setminus\{f<1/2\}.
$$

## Examples

**Approximation from below.** Let $f\colon S\to[0,\infty]$ be measurable. In the opening example the available levels were $0,1/2,1$. More generally, at step $n\ge1$ take a spacing of $2^{-n}$ and a cutoff of $n$. The available levels form the set

$$
D_n=\{k2^{-n}:k=0,\ldots,n2^n\}.
$$

Define $s_n(x)$ to be the highest available level that does not exceed $f(x)$, so that

$$
s_n(x)=\max\{r\in D_n:r\le f(x)\}.
$$

Take $f(x)=x$ on $[0,5/2]$. The first two steps show how the finer spacing and the higher cutoff affect the approximation.

![Both plots show the line f(x)=x. The first staircase rises in steps of 1/2 to a maximum of 1. The second rises in steps of 1/4 to a maximum of 2. Vertical guides mark x equal to 3/4 and 3/2.](#fig-1)
*Filled dots mark included endpoints and open circles mark excluded endpoints. In both plots the last step includes the right endpoint of the domain.*

At $x=3/4$, the first approximation gives $1/2$. The finer grid in the second step allows us to take $3/4$ itself. At $x=3/2$, the original spacing is already fine enough, but the first cutoff is $1$. Only after raising it can we take $3/2$.

In the figure, each horizontal segment shows where the approximation takes a particular value. For a general $f$, where does $s_n$ take the value $r$? If $r\in D_n$ and $r<n$, the next level is $r+2^{-n}$, so

$$
\{s_n=r\}=f^{-1}([r,r+2^{-n})).
$$

At the top level we include every point where $f(x)$ is at least $n$, even those where $f(x)=+\infty$. Thus
$$
\{s_n=n\}=\{f\ge n\}.
$$
Each level set is measurable, and the preimage of any Borel set under $s_n$ is a union of finitely many of these level sets. Thus $s_n$ is measurable and takes only finitely many values, so it is a simple function.

At each step the spacing halves and the cutoff rises by $1$, so $D_n\subseteq D_{n+1}$. The previous choice is still available, so the maximum cannot decrease. Hence

$$
0\le s_n\le s_{n+1}\le f.
$$

If $f(x)$ is finite and $n>f(x)$, the interval containing $f(x)$ has width $2^{-n}$. Since $s_n(x)$ is its left endpoint,

$$
0\le f(x)-s_n(x)<2^{-n}.
$$

If $f(x)=+\infty$, then $s_n(x)=n$. Thus $s_n$ increases pointwise to $f$. On $\{f\le M\}$ for finite $M$, the error bound holds simultaneously at every point as soon as $n>M$. The convergence there is uniform.

**Changes on a null set.** Even a function taking only two values can fail to be measurable. Take a non-Borel subset $Z$ of the [[lebesgue-measure|Cantor set]] $C$. Its indicator $\mathbf1_Z$ takes the value $1$ on $Z$ and $0$ elsewhere. Since

$$
(\mathbf1_Z)^{-1}(\{1\})=Z,
$$

the indicator fails to be Borel measurable, although it agrees with the zero function outside the Borel null set $C$.

Completing Lebesgue measure on the Borel sets makes every subset of $C$ measurable, so $\mathbf1_Z$ is Lebesgue measurable. More generally, modifying a measurable function on a null set can change each preimage only on that set. In a complete measure space every subset of the null set is measurable, so the modified function is still measurable.

## Properties

**Proposition (canonical form of a simple function).** If $c_1,\ldots,c_m$ are the distinct values of a simple function $s$, its level sets $E_i=\{s=c_i\}$ form a measurable partition of $S$. Each point lies in exactly one of these sets, so

$$
s=\sum_{i=1}^m c_i\mathbf1_{E_i}.
$$

**Operations and limits.** For real-valued measurable functions $f,g$ on $S$, put $H(x)=(f(x),g(x))$. For open intervals $U,V$,
$$
H^{-1}(U\times V)=f^{-1}(U)\cap g^{-1}(V).
$$
The right-hand side is an intersection of measurable sets. Since open rectangles generate the Borel $\sigma$-algebra of the plane, $H$ is measurable. Composing $H$ with continuous functions shows that real linear combinations $af+bg$ and products $fg$ are measurable. The same holds for the positive part $f^+=\max(f,0)$, the negative part $f^-=\max(-f,0)$ and the absolute value $|f|=f^++f^-$.

For a sequence of extended real-valued measurable functions $f_n$, the identities

$$
\begin{aligned}
\{\sup_n f_n\le a\}&=\bigcap_n\{f_n\le a\},\\
\{\inf_n f_n\ge a\}&=\bigcap_n\{f_n\ge a\}
\end{aligned}
$$

show that the pointwise supremum and infimum are measurable. Applying the same argument to the tails of the sequence gives the measurability of

$$
\begin{aligned}
\limsup_n f_n&=\inf_m\sup_{n\ge m}f_n,\\
\liminf_n f_n&=\sup_m\inf_{n\ge m}f_n.
\end{aligned}
$$

If we allow limits of $\pm\infty$, the sequence converges precisely where these two functions agree. Pairing them as above gives a measurable map into $\overline{\mathbb R}^2$. The convergence set is the preimage of the closed diagonal under this map and is therefore measurable. Removing the points with limit $+\infty$ or $-\infty$ gives the measurable set of points with a finite limit.

**Egorov's theorem.** Our simple functions converge uniformly on each set $\{f\le M\}$ with $M<\infty$. If a sequence converges almost everywhere, can we obtain uniform convergence by discarding a set of arbitrarily small measure?

Suppose $(S,\mathcal F,\mu)$ is a finite measure space and real-valued measurable functions $f_n$ converge almost everywhere to a real-valued function $f$. For each $\varepsilon>0$ there is a measurable set $A$ with $\mu(A)<\varepsilon$ such that $f_n$ converges uniformly to $f$ on $S\setminus A$.

For a counterexample on a space of infinite measure, take $f_n=\mathbf1_{[n,n+1)}$ on the real line with Lebesgue measure. These functions converge pointwise to zero. Removing any set of measure less than $1$ leaves a point in each interval, so every $f_n$ still has supremum $1$ on the remaining set.

**Lusin's theorem.** Given a single measurable function, can we discard a set of small measure to make the restriction continuous? Let $E\subseteq\mathbb R^d$ be a Lebesgue measurable set of finite measure and $f$ a real-valued Lebesgue measurable function on $E$. For every $\varepsilon>0$ there is a compact set $K\subseteq E$ with

$$
\lambda_d(E\setminus K)<\varepsilon
$$

such that $f|_K$ is continuous. To test continuity of the restriction at $x\in K$, we approach $x$ only through points of $K$.

For example, the indicator of the rationals in $[0,1]$ is discontinuous everywhere. Cover these rationals by open intervals of total length less than $\varepsilon$. Removing their union leaves a closed subset $K$ of $[0,1]$, hence a compact set. We have discarded a set of measure less than $\varepsilon$, and the indicator is identically zero on $K$ because only irrationals remain.

## Connections

**Change of variables.** Let $(S,\mathcal F,\mu)$ be a measure space and $T\colon(S,\mathcal F)\to(U,\mathcal G)$ a measurable map. Let $\nu=T_*\mu$ be the [[pushforward-measure-and-distribution|pushforward measure]]. For a nonnegative measurable function $h$ on $U$,

$$
\int_U h\,d\nu=\int_S h\circ T\,d\mu.
$$

First take $h=\mathbf1_B$ with $B\in\mathcal G$. Since
$$
\mathbf1_B\circ T=\mathbf1_{T^{-1}(B)},
$$
the formula reduces to $\nu(B)=\mu(T^{-1}(B))$. Taking finite linear combinations with nonnegative coefficients gives the identity for nonnegative simple functions in canonical form.

For general nonnegative measurable $h$, choose nonnegative simple functions $s_n\uparrow h$. Then $s_n\circ T\uparrow h\circ T$, so we can apply [[convergence-theorems-of-integration|monotone convergence]] on both sides.

If $h$ is real-valued and integrable with respect to $\nu$, the formulas for $h^+$ and $h^-$ involve only finite integrals. Subtracting them gives the formula for $h$.

**The Doob–Dynkin lemma.** Let $X$ be a real random variable on a probability space $(\Omega,\mathcal F,P)$ and let $Y\colon\Omega\to\mathbb R$. When can we recover $Y$ from $X$ by a Borel function? Write

$$
\sigma(X)=\{X^{-1}(B):B\in\mathcal B(\mathbb R)\}.
$$

Then $Y$ is $\sigma(X)$-measurable if and only if there exists a Borel map $\varphi\colon\mathbb R\to\mathbb R$ such that $Y=\varphi\circ X$.

![The maps X and Y go from the sample space Ω to two copies of the real line. The dashed arrow φ goes from the line of X values to the line of Y values.](#fig-2)
*Requiring the triangle to commute at every point determines $\varphi$ only on $X(\Omega)$. The lemma requires a Borel function on the entire line.*

If such a $\varphi$ exists, every Borel set $B$ satisfies

$$
Y^{-1}(B)=X^{-1}(\varphi^{-1}(B))\in\sigma(X).
$$

Conversely, suppose that $Y$ is $\sigma(X)$-measurable. First assume that $Y$ is a simple function with distinct values $c_1,\ldots,c_m$. By the definition of $\sigma(X)$, for each $i$ we can choose a Borel set $B_i$ with $\{Y=c_i\}=X^{-1}(B_i)$. Following the canonical form of $Y$, define

$$
\varphi(t)=\sum_i c_i\mathbf1_{B_i}(t).
$$

This function is Borel measurable and satisfies $\varphi(X(\omega))=Y(\omega)$ for every $\omega$. Any overlap of the $B_i$ outside $X(\Omega)$ has no effect on this identity.

For a general real-valued, $\sigma(X)$-measurable function $Y$, approximate $Y^+$ and $Y^-$ separately from below by nonnegative simple functions. Subtracting the approximations term by term gives $\sigma(X)$-measurable simple functions $s_n$ converging pointwise to $Y$. By the result for simple functions, each $s_n$ has the form $\varphi_n\circ X$ for some Borel function $\varphi_n$.

For $t\in X(\Omega)$, choose $\omega$ with $X(\omega)=t$. Then
$$
\varphi_n(t)=s_n(\omega)\longrightarrow Y(\omega).
$$
This gives us a pointwise limit on $X(\Omega)$. But the range of $X$ need not be Borel, so extending this limit by zero outside the range need not give a Borel function.

Instead, let $D$ be the set of all $t\in\mathbb R$ where $\varphi_n(t)$ has a finite limit. We have just seen that $X(\Omega)\subseteq D$, and our result on convergence sets shows that $D$ is Borel. Define

$$
\varphi(t)=
\begin{cases}
\lim_n\varphi_n(t),&t\in D,\\
0,&t\notin D.
\end{cases}
$$

On $D$ the function $\varphi$ is a pointwise limit of Borel functions, and off $D$ it is constant. Thus it is Borel measurable on the entire real line, and for every $\omega$ we have

$$
\varphi(X(\omega))=\lim_n s_n(\omega)=Y(\omega).
$$

If such a factorization exists, equal values of $X$ give equal values of $Y$. Does this condition alone guarantee a Borel factorization?

Give $[0,1]$ its complete Lebesgue probability measure. Let $X(\omega)=\omega$ and take $Y=\mathbf1_Z$, where $Z$ is the non-Borel subset of the Cantor set chosen earlier. Since $X$ is injective, the condition holds automatically. But $\sigma(X)$ is precisely the Borel $\sigma$-algebra on $[0,1]$, so it does not contain $\{Y=1\}=Z$. By the lemma, no Borel function $\varphi$ gives $Y=\varphi\circ X$ pointwise. If equality almost everywhere suffices, we can take $\varphi=0$ because $Z$ has measure zero.

## Supplements

### Proof of Egorov's theorem

Choose a measurable null set $N$ such that $f_n$ converges pointwise to $f$ on $S\setminus N$. On this set $f$ is measurable as a pointwise limit. For each positive integer $k$ put

$$
A_{k,m}=\bigcup_{n\ge m}\{|f_n-f|\ge1/k\},
$$

where all the sets are taken in $S\setminus N$. A point belongs to $A_{k,m}$ if its error is at least $1/k$ for some $n\ge m$. At each point the error eventually stays below $1/k$, so $A_{k,m}$ decreases to the empty set as $m$ increases. Since $\mu(S)<\infty$, continuity from above gives an index $m_k$ with

$$
\mu(A_{k,m_k})<2^{-k}\varepsilon.
$$

Removing $N$ and all the $A_{k,m_k}$ discards a set of measure less than $\varepsilon$. At every remaining point, the error is less than $1/k$ whenever $n\ge m_k$. The index $m_k$ is independent of the point, so the convergence is uniform.

### From simple functions to Lusin's theorem

Approximate the positive and negative parts of $f$ separately and subtract to get simple functions $s_n$ converging pointwise to $f$. By Egorov's theorem there is a measurable $A\subseteq E$ with $\lambda_d(E\setminus A)<\varepsilon/2$ on which $s_n$ converges uniformly to $f$.

For each $n$, approximate each level set of $s_n|_A$ from within by a compact set. There are only finitely many level sets. By regularity of Lebesgue measure, we can arrange for the union $K_n$ of the chosen compact sets to satisfy

$$
\lambda_d(A\setminus K_n)<2^{-n-1}\varepsilon.
$$

These compact sets are disjoint. Each is both open and closed in $K_n$, since its relative complement is the union of the other finitely many compact sets. The function $s_n$ is constant on each piece and thus continuous on $K_n$.

The intersection $K=\bigcap_{n\ge1}K_n$ is compact. By countable subadditivity,
$$
\begin{aligned}
\lambda_d(E\setminus K)
&\le \lambda_d(E\setminus A)\\
&\quad+\sum_{n\ge1}\lambda_d(A\setminus K_n)\\
&<\varepsilon.
\end{aligned}
$$
Each $s_n$ is continuous on $K$. Since $K\subseteq A$, convergence is still uniform on $K$, so $f|_K$ is continuous.

# 图源 / Figure sources

```tikz fig-1
\begin{tikzpicture}[x=2.55cm,y=1.38cm,>=Stealth,font=\large]
  \definecolor{sea}{HTML}{176455}
  \definecolor{rust}{HTML}{92351D}
  \tikzset{level line/.style={sea,line width=1.3pt,line cap=butt},guide/.style={rust!80,densely dashed,thin}}
  \foreach \idx/\gap/\num/\pos in {1/0.5/1/0,2/0.25/7/-5.3} {
    \begin{scope}[yshift=\pos cm]
      \draw[->,black!70] (-.09,0) -- (2.77,0) node[right] {$x$};
      \draw[->,black!70] (0,-.06) -- (0,2.86);
      \draw[black!16,dotted] (0,2) -- (2.5,2);
      \node[left=2pt] at (0,2) {$2$};
      \ifnum\idx=1
        \node[left=2pt] at (0,1) {$1$};
        \draw[black!16,dotted] (0,1) -- (2.5,1);
        \node[left=2pt] at (0,.5) {$1/2$};
        \draw[black!28,dotted] (0,.5) -- (.5,.5);
      \else
        \foreach \yy/\txt in {.75/{3/4},1.5/{3/2}} {
          \node[left=2pt] at (0,\yy) {$\txt$};
          \draw[black!28,dotted] (0,\yy) -- (\yy,\yy);
        }
      \fi
      \node[below left] at (0,0) {$0$};
      \node[below] at (2.5,0) {$5/2$};
      \draw[black!60] (2.5,-.05) -- (2.5,.05);
      \draw[black!72,thick] (0,0) -- (2.5,2.5) node[above left=-1pt] {$f(x)=x$};
      \foreach \ab/\lab in {0.75/{3/4},1.5/{3/2}} {
        \draw[guide] (\ab,-.05) -- (\ab,2.55);
        \node[below,text=rust] at (\ab,-.02) {$\lab$};
      }
      \foreach \j in {0,...,\num} {
        \pgfmathsetmacro{\a}{\j*\gap}
        \pgfmathsetmacro{\b}{(\j+1)*\gap}
        \draw[level line] (\a,\a) -- (\b,\a);
        \fill[sea] (\a,\a) circle[radius=1.65pt];
        \draw[sea,fill=white,line width=.75pt] (\b,\a) circle[radius=1.6pt];
      }
      \draw[level line] (\idx,\idx) -- (2.5,\idx) node[right=2.5pt] {$s_{\idx}$};
      \fill[sea] (\idx,\idx) circle[radius=1.65pt];
      \fill[sea] (2.5,\idx) circle[radius=1.65pt];
    \end{scope}
  }
\end{tikzpicture}
```

```tikz fig-2
\begin{tikzcd}[column sep=2em, row sep=2.75em]
(\Omega,\sigma(X)) \arrow[rr,"X"] \arrow[dr,"Y"'] & & (\mathbb R,\mathcal B(\mathbb R)) \arrow[dl,dashed,"\varphi",draw=teal!65!black,text=teal!65!black] \\
& (\mathbb R,\mathcal B(\mathbb R)) &
\end{tikzcd}
```
