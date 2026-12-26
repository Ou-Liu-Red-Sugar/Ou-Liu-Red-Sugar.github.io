+++
order = 11
catalog_order = 473
related = ["lebesgue-integral", "convergence-theorems-of-integration", "measurable-function", "conditional-expectation", "ito-integral", "portfolio-beta", "modes-of-convergence-and-limit-theorems", "radon-nikodym-and-lebesgue-decomposition"]
aliases = ["L^p 空间", "L^p spaces"]
keywords = [
  "Lp 空间与积分不等式", "Lp spaces and integral inequalities",
  "L¹ 空间", "L² 空间", "L2 空间", "L^2 空间", "L² space", "L^2 space", "L∞ 空间", "L^∞ 空间", "L infinity",
  "ℓᵖ 空间", "数列空间", "ell^p", "p-范数", "p-norm", "本质上确界", "essential supremum",
  "Banach 空间", "Hilbert 空间", "Banach space", "Hilbert space", "共轭指数", "conjugate exponents",
  "Hölder 不等式", "Hölder's inequality", "Holder inequality", "Minkowski 不等式", "Minkowski inequality",
  "Riesz–Fischer 定理", "Riesz-Fischer theorem", "正交投影", "orthogonal projection", "均方收敛", "mean-square convergence",
]
passages = [
  { url = "/notes/from-beta-to-conditional-expectation/#regression-line", order = 3 },
  { url = "/notes/from-beta-to-conditional-expectation/#conditional-means", order = 4 },
  { url = "/learning/stochastic.pdf#page=35", order = 93 },
  { url = "/learning/stochastic.pdf#page=36", order = 94 },
  { url = "/learning/stochastic.pdf#page=37", order = 94 },
  { url = "/learning/stochastic.pdf#page=38", order = 95 },
  { url = "/learning/stochastic.pdf#page=39", order = 97 },
  { url = "/learning/stochastic.pdf#page=40", order = 99 },
  { url = "/learning/stochastic.pdf#page=42", order = 100 },
  { url = "/learning/stochastic.pdf#page=66", order = 107, example = true },
  { url = "/learning/stochastic.pdf#page=110", order = 120, example = true },
]

[[sources]]
collection = "notes"
url = "/learning/stochastic.pdf#page=35"
zh = "随机过程与金融市场 PDF · 定义 1.53（Lᵖ 范数）"
en = "Stochastic Processes and Financial Markets PDF · Definition 1.53 (Lᵖ norm)"

[[sources]]
collection = "notes"
url = "/learning/stochastic.pdf#page=36"
zh = "随机过程与金融市场 PDF · 定义 1.54–1.55（Lᵖ 空间与收敛）"
en = "Stochastic Processes and Financial Markets PDF · Definitions 1.54–1.55 (Lᵖ spaces and convergence)"

[[sources]]
collection = "notes"
url = "/learning/stochastic.pdf#page=37"
zh = "随机过程与金融市场 PDF · 定义 1.56、定理 1.57–1.58（共轭指数与积分不等式）"
en = "Stochastic Processes and Financial Markets PDF · Definition 1.56 and Theorems 1.57–1.58 (conjugate exponents and integral inequalities)"

[[sources]]
collection = "notes"
url = "/learning/stochastic.pdf#page=38"
zh = "随机过程与金融市场 PDF · 定理 1.58 的证明、定理 1.59（完备性）"
en = "Stochastic Processes and Financial Markets PDF · Proof of Theorem 1.58 and Theorem 1.59 (completeness)"

[[sources]]
collection = "notes"
url = "/learning/stochastic.pdf#page=39"
zh = "随机过程与金融市场 PDF · 定理 1.59 的证明、定义 1.60、定理 1.61（L² 内积与完备性）"
en = "Stochastic Processes and Financial Markets PDF · Proof of Theorem 1.59, Definition 1.60 and Theorem 1.61 (the inner product and completeness of L²)"

[[sources]]
collection = "notes"
url = "/learning/stochastic.pdf#page=40"
zh = "随机过程与金融市场 PDF · 正交投影、命题 1.62（有限测度下的包含关系）"
en = "Stochastic Processes and Financial Markets PDF · Orthogonal projection and Proposition 1.62 (inclusion for finite measures)"

[[sources]]
collection = "notes"
url = "/learning/stochastic.pdf#page=42"
zh = "随机过程与金融市场 PDF · 注 1.65（积分给出的线性泛函）"
en = "Stochastic Processes and Financial Markets PDF · Remark 1.65 (linear functionals given by integration)"

[[sources]]
collection = "notes"
url = "/learning/stochastic.pdf#page=66"
zh = "随机过程与金融市场 PDF · 命题 2.48（条件期望的均方投影）"
en = "Stochastic Processes and Financial Markets PDF · Proposition 2.48 (conditional expectation as a projection)"

[[sources]]
collection = "notes"
url = "/learning/stochastic.pdf#page=110"
zh = "随机过程与金融市场 PDF · 定理 4.13–4.14（Itô 等距与 L² 延拓）"
en = "Stochastic Processes and Financial Markets PDF · Theorems 4.13–4.14 (Itô isometry and extension in L²)"

[[references]]
author = "John K. Hunter"
title = "Measure Theory, Chapter 7. Lᵖ spaces"
url = "https://www.math.ucdavis.edu/~hunter/measure_theory/measure_notes_ch7.pdf"
lang = "en"
locators = [{ locator = "Theorem 7.10", page = 4 }, { locator = "Proposition 7.13", page = 6 }, { locator = "Theorem 7.14", page = 7 }, { locator = "The endpoints and Example 7.16", page = 9 }]

[[references]]
author = "Bruce K. Driver"
title = "Analysis Tools with Examples"
url = "https://mathweb.ucsd.edu/~bdriver/240A-C-03-04/Lecture_Notes/anal-2p.pdf"
lang = "en"
locators = [{ locator = "Theorem 8.10", page = 58 }, { locator = "Proof of Theorem 8.10 and Definition 8.12", page = 59 }]

[[references]]
author = "Andrew W. Lo"
title = "Finance Theory I, Lectures 15–17: The CAPM and APT"
url = "https://ocw.mit.edu/courses/15-401-finance-theory-i-fall-2008/411d7d9df37d4d0440b18e17e8cea3a9_MIT15_401F08_lec15.pdf"
lang = "en"
locators = [{ locator = "Market beta", page = 6 }]
+++

# Lᵖ 空间与积分不等式

在 $[0,1]$ 上用一个函数近似另一个函数，只有一小段区间上的函数值不同。区间越短，近似就越好吗？

记两函数之差为 $e$。先设 $e$ 在长为 $w$ 的区间上恒等于 $h>0$，在其余各处为零。在 $[0,1]$ 上按长度取平均，得到的平均绝对误差和均方根误差分别为

$$
\begin{aligned}
\int_0^1 |e|\,\mathrm dx&=hw,\\
\left(\int_0^1 |e|^2\,\mathrm dx\right)^{1/2}&=h\sqrt w.
\end{aligned}
$$

固定 $h$，区间越短，这两种误差就越小。如果区间缩短时高度也在增加呢？取 $w=1/n$，$h=\sqrt n$。这时平均绝对误差为 $1/\sqrt n$，随 $n$ 增大趋于零，均方根误差却始终是 $1$。

这两种量分别是 $e$ 的 $L^1$ 范数和 $L^2$ 范数。更一般地，对 $1\le p<\infty$，把绝对误差的 $p$ 次方积分，再开 $p$ 次方，就得到 $L^p$ 范数。要看 $p$ 的作用，可以比较两段等长的区间。若两段上的绝对误差分别恒为 $2h$ 和 $h$，第一段对积分的贡献就是第二段的 $2^p$ 倍。

如果误差只出现在一个点上，结果又会怎样？

![左图中，绝对误差在从零到四分之一的区间上恒为二。右图中，只有中点处的绝对误差为二。两图中其余各点的误差均为零。](#fig-1)
*两图的最大绝对误差都是 $2$。左图中误差非零的区间长为 $1/4$，右图中只有一个孤立的高点。*

右图中，单点的长度为零，所以每个有限指数 $p\ge1$ 都给出 $\|e\|_p=0$。更一般地，若两个可测函数 $f,g$ 几乎处处相等，$|f|^p$ 和 $|g|^p$ 的积分就相同。于是我们在 $L^p$ 空间中把几乎处处相等的函数看作同一个元素。

若改用最大绝对误差，右图中一个点的取值就能改变结果。要保留几乎处处相等的约定，就允许绝对误差的非负上界在一个零测集上失效。取这样的上界中最小的一个，就得到 $L^\infty$ 范数。

## 定义

设 $(X,\mathcal F,\mu)$ 是测度空间，$f$ 是 $X$ 上的实值或复值[[measurable-function|可测函数]]。对 $1\le p<\infty$，用 [[lebesgue-integral|Lebesgue 积分]]定义

$$
\|f\|_p=\left(\int_X |f|^p\,\mathrm d\mu\right)^{1/p}.
$$

当 $p=\infty$ 时，取 $|f|$ 的**本质上确界**。考虑所有使 $|f|\le c$ 几乎处处成立的常数 $c\ge0$，定义

$$
\|f\|_\infty
=\inf\{c\ge0\mid\mu(\{|f|>c\})=0\}.
$$

若不存在这样的有限上界，就取 $+\infty$。

对于 $1\le p\le\infty$，只考虑满足 $\|f\|_p<\infty$ 的可测函数。若两个这样的函数 $\mu$-几乎处处相等，就称它们等价。这些等价类组成 **$L^p$ 空间**，记作 $L^p(\mu)$。通常仍用 $f$ 表示它的等价类，称 $\|f\|_p$ 为它的 **$L^p$ 范数**。

两个元素 $f,g$ 的距离为 $\|f-g\|_p$。若 $\|f_n-f\|_p\to0$，就说 $f_n$ 在 $L^p$ 中收敛到 $f$。

## 例子

**单点上的误差.** 在 $[0,1]$ 的 Borel 集上先取长度测度。令 $e(x)=2\cdot\mathbf 1_{\{1/2\}}(x)$。虽然 $|e|$ 的最大值是 $2$，但 $0$ 已经是几乎处处成立的上界，所以 $\|e\|_\infty=0$。换成计数测度，只有空集的测度是零，这时 $\|e\|_\infty=2$。对有限的 $p$，关于计数测度的积分就是求和，也有 $\|e\|_p=2$。

**单位区间与数列.** 在 $(0,1]$ 上取 Lebesgue 测度。函数 $f(x)=x^{-1/3}$ 在零点附近无界。把它的平方和立方分别积分，得到

$$
\int_0^1 x^{-2/3}\,\mathrm dx=3,\qquad
\int_0^1 x^{-1}\,\mathrm dx=\infty.
$$

所以 $f\in L^2$，但 $f\notin L^3$。反过来，在这个区间上，若 $g\in L^3$，就一定有 $g\in L^2$。事实上，在任意概率空间上，若 $1\le p<q\le\infty$，就有 $L^q\subseteq L^p$。

换成正整数上的计数测度，包含关系就反了过来。此时函数是数列 $a=(a_n)_{n\ge1}$，相应的空间记作 $\ell^p$。当 $p<\infty$ 时，$a\in\ell^p$ 意味着

$$
\sum_{n=1}^\infty |a_n|^p<\infty.
$$

这就要求 $a_n\to0$，因此从某一项起 $|a_n|\le1$。对 $p<q<\infty$，这时有 $|a_n|^q\le |a_n|^p$，故 $a\in\ell^q$。收敛数列有界，因而 $a$ 也属于 $\ell^\infty$。例如，$(1/n)$ 平方可和，却不绝对可和。

![指数从左到右依次为一、二和无穷。概率测度一行的包含箭头向左，正整数上的计数测度一行的包含箭头向右。](#fig-2)
*每个箭头都从子空间指向包含它的空间。上行中，概率测度的总质量是 $1$。下行中，每一项的权重都是 $1$，所以对有限的 $p$，若 $a\in\ell^p$，就有 $a_n\to0$。*

**整条实轴.** 在 $\mathbb R$ 上取 Lebesgue 测度。把 $x^{-1/3}$ 在 $(0,1]$ 以外补零，仍得到 $L^2$ 中不属于 $L^3$ 的函数。再看 $g(x)=(1+|x|)^{-1/2}$。它处处有界，$|g|^r$ 是否可积取决于 $g$ 在无穷远处衰减得多快。在两个半轴上分别作代换 $u=1+|x|$，得到

$$
\int_{\mathbb R}|g|^r\,\mathrm dx=2\int_1^\infty u^{-r/2}\,\mathrm du.
$$

右边的积分恰好在 $r>2$ 时收敛。因此 $g\in L^3$ 而 $g\notin L^2$，这两个空间互不包含。

## 性质

**本质上确界.** 若 $b=\|f\|_\infty<\infty$，那么 $|f|\le b$ 几乎处处成立。事实上，按下确界的定义，对每个 $n\ge1$，都能找到 $c<b+1/n$ 使 $|f|\le c$ 几乎处处成立。因此 $|f|$ 超过 $b+1/n$ 的点构成一个零测集。又有

$$
\{|f|>b\}
=\bigcup_{n=1}^\infty\{|f|>b+1/n\}.
$$

右边是可数个零测集的并，故 $|f|\le b$ 几乎处处成立。

**Hölder 不等式.** 知道两个函数各自的范数，能怎样估计乘积的 $L^1$ 范数？设 $1\le p,q\le\infty$。若

$$
\frac1p+\frac1q=1,\qquad \frac1\infty=0,
$$

就称 $p,q$ 为一对**共轭指数**。对这样的 $p,q$，若 $f\in L^p(\mu)$ 且 $g\in L^q(\mu)$，则 $fg$ 可积，且

$$
\int_X |fg|\,\mathrm d\mu
\le\|f\|_p\|g\|_q.
$$

例如，两函数都平方可积，就可以取 $p=q=2$。这时即使 $f,g$ 各自都不可积，它们的乘积仍然可积。

**有限测度下的包含关系.** 设 $\mu(X)<\infty$。现在比较两个不同的指数 $1\le p<r\le\infty$，不要求它们共轭。若 $f\in L^r(\mu)$，则 $f\in L^p(\mu)$，且

$$
\|f\|_p\le\mu(X)^{1/p-1/r}\|f\|_r.
$$

设 $r<\infty$。为了用 $|f|^r$ 的积分估计 $|f|^p$ 的积分，把 $|f|^p$ 写成 $|f|^p\cdot 1$。由于 $(|f|^p)^{r/p}=|f|^r$，第一个因子取指数 $r/p$，常数函数 $1$ 取共轭指数 $r/(r-p)$。有限测度的假设保证了 $1\in L^{r/(r-p)}$。于是由 Hölder 不等式可得

$$
\begin{aligned}
\int_X |f|^p\,\mathrm d\mu
&\le\big\| |f|^p \big\|_{r/p}\,\|1\|_{r/(r-p)}\\
&=\|f\|_r^p\,\mu(X)^{1-p/r}.
\end{aligned}
$$

两边开 $p$ 次方即得所需的估计。当 $r=\infty$ 时，把几乎处处成立的 $|f|^p\le\|f\|_\infty^p$ 积分即可。特别地，当 $\mu$ 是概率测度时，$\mu(X)=1$，所以 $\|f\|_p\le\|f\|_r$。

**Minkowski 不等式.** 若 $1\le p\le\infty$，$u,v\in L^p(\mu)$，则 $u+v\in L^p(\mu)$，且

$$
\|u+v\|_p\le\|u\|_p+\|v\|_p.
$$

这就是 $L^p$ 范数的三角不等式。假设先用 $g$ 近似 $f$，再用 $h$ 近似 $g$。把总误差写作 $f-h=(f-g)+(g-h)$。无论两次误差能否相互抵消，都有

$$
\|f-h\|_p\le\|f-g\|_p+\|g-h\|_p.
$$

**完备性（Riesz–Fischer 定理）.** 设 $1\le p\le\infty$，$(f_n)$ 是 $L^p$ 中的序列。如果任给 $\varepsilon>0$，从某一项起任意两项的 $L^p$ 距离都小于 $\varepsilon$，就称 $(f_n)$ 为 Cauchy 列。

每个这样的序列都在 $L^p$ 中收敛。因此 $L^p$ 是完备的赋范空间，即 Banach 空间。这里的完备性指 Cauchy 列有极限，原来的测度空间可以不完备。

**内积与正交投影.** 在 $L^2(\mu)$ 中，由 Hölder 不等式可知 $f\overline g$ 可积，因而可以定义

$$
\langle f,g\rangle=\int_X f\overline g\,\mathrm d\mu.
$$

这个内积对第一个变量线性，且 $\langle f,f\rangle=\|f\|_2^2$。结合完备性可知 $L^2$ 是 Hilbert 空间。

给定 $f\in L^2$，若只允许用闭线性子空间 $H$ 中的元素近似它，哪个元素离 $f$ 最近？由 Hilbert 空间的投影定理，存在唯一的 $\widehat f\in H$ 使 $f-\widehat f$ 与整个 $H$ 正交。称 $\widehat f$ 为 $f$ 在 $H$ 上的**正交投影**。

![从函数 f 向闭子空间 H 作垂线，垂足是正交投影。垂足与 H 中另一点 h 连成直角三角形的底边，f 与 h 的连线是斜边。](#fig-3)
*任取 $h\in H$，差 $\widehat f-h$ 仍在 $H$ 中，所以它和 $f-\widehat f$ 正交。*

把 $f-h$ 分解成这两个正交的向量，由勾股定理可得

$$
\|f-h\|_2^2
=\|f-\widehat f\|_2^2+\|\widehat f-h\|_2^2.
$$

右边第一项与 $h$ 无关，第二项恰好在 $h=\widehat f$ 时为零。这就说明了为什么正交投影给出最佳近似。

如果子空间不闭，最佳近似可能不存在。例如，在 $[0,1]$ 上取 Lebesgue 测度，用简单函数近似 $f(x)=x$。阶梯函数

$$
s_n(x)=\frac{\lfloor nx\rfloor}{n}
$$

在每一点的绝对误差都不超过 $1/n$，因此 $\|s_n-f\|_2\le1/n$。当 $s$ 遍历所有简单函数时，$\|s-f\|_2$ 的下确界也就为零。

可是每个简单函数只取有限多个值，至多在有限多个点上与 $f$ 相等。于是 $f$ 虽是这些阶梯函数的 $L^2$ 极限，却不属于简单函数组成的子空间。这个子空间不闭，其中没有一个元素与 $f$ 的距离为零。

## 关联

**线性预测与条件期望.** 从市场和某个投资组合的简单收益率中分别减去同期固定的无风险收益率，得到超额收益率 $M$ 和 $R$。假设二者都平方可积，且 $\operatorname{Var}(M)>0$。已知 $M$，怎样估计 $R$ 才能使均方误差最小？

先把预测限于带截距的直线 $a+bM$。在实 Hilbert 空间 $L^2(P)$ 中，这些随机变量组成由 $1$ 和 $M$ 张成的二维子空间。有限维子空间是闭的，而均方误差 $\mathbb E[(R-a-bM)^2]$ 恰好是 $L^2$ 距离的平方。因此最优线性预测是 $R$ 在这个子空间上的正交投影。对应的残差 $e=R-a-bM$ 与 $1$ 和 $M$ 都正交，故

$$
\mathbb E[e]=0,\qquad\mathbb E[eM]=0.
$$

第一式给出 $a=\mathbb E[R]-b\mathbb E[M]$。代回第二式就得到 $\operatorname{Cov}(R,M)=b\operatorname{Var}(M)$。因此回归直线的斜率，也就是组合相对市场的 [[portfolio-beta|Beta 系数]]，为

$$
b=\frac{\operatorname{Cov}(R,M)}{\operatorname{Var}(M)}.
$$

如果把预测范围从直线扩大到 $M$ 的所有平方可积函数，结果会怎样？这里考虑形如 $g(M)$ 的预测，其中 $g$ 是 Borel 可测函数。由 [[measurable-function|Doob–Dynkin 引理]]，这些预测恰好是所有 $\sigma(M)$-可测的平方可积随机变量。它们组成子空间 $L^2(\sigma(M))$。这个空间本身完备，嵌入 $L^2(P)$ 时范数不变，所以它在 $L^2(P)$ 中是闭的。

记 $R$ 在这个子空间上的正交投影为 $U$。对每个 $A\in\sigma(M)$，指示函数 $\mathbf1_A$ 也属于这个子空间。于是残差 $R-U$ 与 $\mathbf1_A$ 正交，即

$$
\mathbb E[(R-U)\mathbf1_A]=0.
$$

这恰好说明 $U$ 在每个这样的事件上都与 $R$ 有相同的积分，所以 $U$ 就是[[conditional-expectation|条件期望]] $\mathbb E[R\mid M]$ 的一个版本。

这两种预测可能相差多少？假设有三种等可能的市况，每一列给出同一种市况下市场和组合的超额收益率。

$$
\begin{array}{c|rrr}
M&-5\%&0&5\%\\
R&-2\%&4\%&-2\%
\end{array}
$$

两行的均值都是零。首尾两列对 $\mathbb E[RM]$ 的贡献相互抵消，中间一列的乘积也为零。因此 $\operatorname{Cov}(R,M)=0$，代入斜率和截距的公式就得到 $a=b=0$。最优直线在三种市况下给出的预测都是零。把超额收益率写成小数，这条直线的均方误差为

$$
\mathbb E[R^2]=\frac{2(0.02)^2+(0.04)^2}{3}=0.0008.
$$

但表中 $M$ 的三个取值各对应一列，给定 $M$ 就能确定 $R$。例如，市场超额收益率为零时，组合的超额收益率是 $4\%$。所以 $\mathbb E[R\mid M]=R$，允许用 $M$ 的任意平方可积函数作预测时，最小均方误差为零。

**Itô 积分.** $L^2$ 空间的完备性还可以用来构造随机积分。固定 $0<T<\infty$，设 $B$ 是相对于给定[[filtration-and-stopping-time|滤流]]（也称滤过）的一维 [[brownian-motion|Brown 运动]]，$H$ 是相对于同一滤流的实值可预测过程，满足

$$
\mathbb E\int_0^T |H_t|^2\,\mathrm dt<\infty.
$$

在 $L^2(\mathrm dt\otimes P)$ 中用平方可积的简单可预测过程 $H^{(n)}$ 逼近 $H$。记 $I_n=\int_0^T H^{(n)}(t)\,\mathrm dB_t$。由 Itô 等距公式，

$$
\|I_n-I_m\|_{L^2(P)}
=\|H^{(n)}-H^{(m)}\|_{L^2(\mathrm dt\otimes P)}.
$$

右边随 $n,m\to\infty$ 趋于零，所以 $(I_n)$ 是 $L^2(P)$ 中的 Cauchy 列，完备性保证它有极限。将同一等式用于两列不同的逼近，就知道极限与逼近列的选择无关。这个极限定义了 $H$ 在 $[0,T]$ 上关于 $B$ 的 [[ito-integral|Itô 积分]]。

## 补充

### Hölder 与 Minkowski 不等式的证明

**乘积的估计.** 设 $p,q$ 共轭，$f\in L^p$，$g\in L^q$。如果其中一个范数为零，相应函数几乎处处为零，乘积也是如此。当 $p=1$ 且 $q=\infty$ 时，几乎处处有 $|fg|\le |f|\|g\|_\infty$，两边积分即得所需估计。交换两个函数就能处理另一端点。

现在设 $1<p,q<\infty$，且两个范数都非零。令 $u=|f|/\|f\|_p$，$v=|g|/\|g\|_q$。对 $u^p$ 和 $v^q$ 用权重为 $1/p$ 和 $1/q$ 的加权算术平均与几何平均不等式，得到 Young 不等式

$$
uv\le\frac{u^p}{p}+\frac{v^q}{q}.
$$

由于 $u^p,v^q$ 的积分都是 $1$，右边的积分为 $1/p+1/q=1$。两边积分后再乘回两个范数，就得到 Hölder 不等式。

**和的估计.** 设 $f,g\in L^p$。当 $p=1$ 或 $p=\infty$ 时，对 $|f+g|\le |f|+|g|$ 分别取积分或本质上确界，就得到 Minkowski 不等式。

设 $1<p<\infty$，令 $s=f+g$。由 $t\mapsto t^p$ 在 $[0,\infty)$ 上的凸性，

$$
|s|^p\le 2^{p-1}(|f|^p+|g|^p).
$$

因此 $s\in L^p$。取 $p$ 的共轭指数 $q$。由于 $(p-1)q=p$，函数 $v=|s|^{p-1}$ 属于 $L^q$，且 $\|v\|_q=\|s\|_p^{p-1}$。把 $|s|^p$ 写成 $|s|v$，用 $|f|+|g|$ 估计第一个因子，再对两项分别用 Hölder 不等式，就有

$$
\begin{aligned}
\|s\|_p^p&\le\int_X(|f|+|g|)v\,\mathrm d\mu\\
&\le(\|f\|_p+\|g\|_p)\|s\|_p^{p-1}.
\end{aligned}
$$

若 $\|s\|_p>0$，约去 $\|s\|_p^{p-1}$ 即可。若 $\|s\|_p=0$，结论直接成立。

### 完备性与几乎处处收敛的子列

设 $(f_n)$ 是 $L^p$ 中的 Cauchy 列。给各项选定可测代表元。由 Cauchy 条件，可以依次选取严格递增的下标 $n_k$，使从第 $n_k$ 项起任意两项的距离都不超过 $2^{-k}$。记 $g_k=f_{n_k}$，则相邻的差 $d_k=g_{k+1}-g_k$ 满足 $\|d_k\|_p\le 2^{-k}$。

为了估计从第 $k$ 项起的总误差，令

$$
S_{k,N}=\sum_{j=k}^N |d_j|,\qquad
S_k=\sum_{j=k}^\infty |d_j|.
$$

当 $1\le p<\infty$ 时，由 Minkowski 不等式，

$$
\|S_{k,N}\|_p\le\sum_{j=k}^N 2^{-j}\le 2^{1-k}.
$$

固定 $k$，对 $S_{k,N}^p$ 用[[convergence-theorems-of-integration|单调收敛定理]]，令 $N\to\infty$。于是 $S_k$ 满足 $\|S_k\|_p\le2^{1-k}$。特别地，$S_1$ 几乎处处有限。

当 $p=\infty$ 时，每个不等式 $|d_j|\le2^{-j}$ 都在一个零测集以外成立。除去这些零测集的可数并，所有不等式就同时成立，因而 $S_k\le2^{1-k}$ 几乎处处成立。

两种情形下，级数 $\sum_{j=1}^\infty d_j$ 都几乎处处绝对收敛。在 $\{S_1<\infty\}$ 上令

$$
g=g_1+\sum_{j=1}^\infty d_j,
$$

在其余地方令 $g=0$。这样定义的 $g$ 可测。级数的前 $k-1$ 项之和为 $g_k-g_1$，因此在 $S_1$ 有限的每一点，子列 $(g_k)$ 都收敛到 $g$，且 $|g-g_k|\le S_k$。取 $k=1$ 可知 $g\in L^p$，又有 $\|g-g_k\|_p\le2^{1-k}$。

最后，由三角不等式，

$$
\|f_n-g\|_p\le\|f_n-g_k\|_p+\|g_k-g\|_p.
$$

只要 $n\ge n_k$，第一项就不超过 $2^{-k}$，所以右边至多为 $2^{-k}+2^{1-k}$。取充分大的 $k$ 就能使这个上界任意小。因此整列都在 $L^p$ 中收敛到 $g$。

### 对偶空间与积分表示

设 $p,q$ 共轭。固定 $g\in L^q$，令

$$
T_g(f)=\int_X fg\,\mathrm d\mu.
$$

Hölder 不等式给出 $|T_g(f)|\le\|g\|_q\|f\|_p$，所以 $T_g$ 是 $L^p$ 上的连续线性泛函。即使在复数域上，这个配对也不取共轭，因而 $g\mapsto T_g$ 是线性的。

反过来，哪些连续线性泛函可以这样表示？当 $1<p<\infty$ 时，或当 $p=1$ 且 $\mu$ 是 $\sigma$-有限测度时，映射

$$
L^q(\mu)\longrightarrow (L^p(\mu))^*,\qquad
g\longmapsto T_g
$$

是等距同构。也就是说，每个连续线性泛函都有这样的表示，表示它的 $g$ 在几乎处处相等的意义下唯一，且 $\|T_g\|=\|g\|_q$。

当 $p=\infty$ 时，积分表示一般不再给出全部连续线性泛函。例如，在 $\ell^\infty$ 的收敛数列子空间上取极限，得到有界线性泛函。由 Hahn–Banach 定理，它能延拓为整个 $\ell^\infty$ 上的连续线性泛函 $T$。若有 $g\in\ell^1$ 使

$$
T(a)=\sum_{n=1}^\infty a_n g_n,
$$

依次代入各个坐标单位向量就得到 $g_n=0$，因为每个这样的向量作为数列都收敛到零。于是上式给出的泛函恒为零，但 $T$ 在常数列 $(1,1,\ldots)$ 上的值是 $1$，矛盾。

# Lᵖ spaces and integral inequalities

Suppose an approximation to a function on $[0,1]$ is exact except on a short interval. Does shortening that interval make the approximation better?

Let $e$ be the difference between the function and its approximation. Suppose $e$ equals $h>0$ on an interval of length $w$ and is zero elsewhere. With respect to length on $[0,1]$, the mean absolute error and root mean square error are, respectively,

$$
\begin{aligned}
\int_0^1 |e|\,\mathrm dx&=hw,\\
\left(\int_0^1 |e|^2\,\mathrm dx\right)^{1/2}&=h\sqrt w.
\end{aligned}
$$

At a fixed height $h$, both errors decrease as the interval shrinks. What if the height increases at the same time? Take an interval of length $1/n$ and a height of $\sqrt n$. The mean absolute error is $1/\sqrt n$ and tends to zero, while the root mean square error stays at $1$.

These two quantities are the $L^1$ and $L^2$ norms of $e$. More generally, for $1\le p<\infty$, we obtain the $L^p$ norm by integrating $|e|^p$ and taking the $p$th root. To see the effect of $p$, compare two intervals of equal length on which the absolute error is constant at $2h$ and $h$, respectively. The first interval contributes $2^p$ times as much to the integral as the second.

What if the error occurs at a single point?

![On the left the error equals two throughout the interval from zero to one quarter. On the right it equals two only at the midpoint. In each case it vanishes elsewhere.](#fig-1)
*The maximum absolute error is $2$ in both graphs. On the left the error is nonzero on an interval of length $1/4$. On the right the high point is isolated.*

In the graph on the right, the single point has length zero, so $\|e\|_p=0$ for every finite $p\ge1$. More generally, if two measurable functions $f$ and $g$ agree almost everywhere, the integrals of $|f|^p$ and $|g|^p$ are equal. In $L^p$ we therefore identify functions that agree almost everywhere.

The maximum absolute error, however, can change if we alter just one value. To respect the same convention, we allow a nonnegative upper bound on $|e|$ to fail on a null set. The smallest such bound is the $L^\infty$ norm.

## Definition

Let $(X,\mathcal F,\mu)$ be a measure space and let $f$ be a real or complex [[measurable-function|measurable function]] on $X$. For $1\le p<\infty$, use the [[lebesgue-integral|Lebesgue integral]] to define

$$
\|f\|_p=\left(\int_X |f|^p\,\mathrm d\mu\right)^{1/p}.
$$

For $p=\infty$, take the **essential supremum** of $|f|$. We consider all constants $c\ge0$ such that $|f|\le c$ almost everywhere and set

$$
\|f\|_\infty
=\inf\{c\ge0\mid\mu(\{|f|>c\})=0\}.
$$

If no such finite bound exists, set $\|f\|_\infty=+\infty$.

For $1\le p\le\infty$, consider the measurable functions with $\|f\|_p<\infty$. Two such functions are equivalent if they agree $\mu$-almost everywhere. The equivalence classes form the **$L^p$ space** $L^p(\mu)$. We usually write $f$ for its class and call $\|f\|_p$ its **$L^p$ norm**.

The distance between $f$ and $g$ is $\|f-g\|_p$. We say that $f_n$ converges to $f$ in $L^p$ if $\|f_n-f\|_p\to0$.

## Examples

**An error at a single point.** Take Lebesgue measure on the Borel sets of $[0,1]$. Let $e(x)=2\cdot\mathbf 1_{\{1/2\}}(x)$. The maximum of $|e|$ is $2$, but $0$ is an upper bound almost everywhere, so $\|e\|_\infty=0$. With counting measure, only the empty set is null, so $\|e\|_\infty=2$. For finite $p$, integration against counting measure amounts to summation, giving $\|e\|_p=2$ as well.

**The unit interval and sequences.** Take Lebesgue measure on $(0,1]$. The function $f(x)=x^{-1/3}$ is unbounded near zero. Integrating its square and its cube gives

$$
\int_0^1 x^{-2/3}\,\mathrm dx=3,\qquad
\int_0^1 x^{-1}\,\mathrm dx=\infty.
$$

Thus $f\in L^2$ but $f\notin L^3$. In the other direction, every $L^3$ function on this interval belongs to $L^2$. In fact, on any probability space $L^q\subseteq L^p$ whenever $1\le p<q\le\infty$.

The inclusion reverses for counting measure on the positive integers. Here a function is a sequence $a=(a_n)_{n\ge1}$. We write $\ell^p$ for the corresponding space. For finite $p$ the condition $a\in\ell^p$ means that

$$
\sum_{n=1}^\infty |a_n|^p<\infty.
$$

This forces $a_n\to0$, so eventually $|a_n|\le1$. If $p<q<\infty$, then $|a_n|^q\le |a_n|^p$ for all sufficiently large $n$, giving $a\in\ell^q$. A convergent sequence is bounded, so $a\in\ell^\infty$ as well. For example, $(1/n)$ is square summable but not absolutely summable.

![The exponents are one, two and infinity from left to right. The inclusion arrows point left for a probability measure and right for counting measure on the positive integers.](#fig-2)
*Each arrow points from a subspace to a space containing it. In the top row the whole space has measure $1$. In the bottom row each term has weight $1$, so membership in $\ell^p$ for finite $p$ forces $a_n\to0$.*

**The real line.** Take Lebesgue measure on $\mathbb R$. Extending $x^{-1/3}$ by zero outside $(0,1]$ still gives a function in $L^2$ but not $L^3$. Now consider $g(x)=(1+|x|)^{-1/2}$. This function is bounded, so the integrability of $|g|^r$ depends on the decay of $g$ at infinity. Substituting $u=1+|x|$ on each half-line gives

$$
\int_{\mathbb R}|g|^r\,\mathrm dx=2\int_1^\infty u^{-r/2}\,\mathrm du.
$$

The integral on the right converges exactly when $r>2$. Thus $g\in L^3$ but $g\notin L^2$. Neither space contains the other.

## Properties

**Essential supremum.** If $b=\|f\|_\infty<\infty$, then $|f|\le b$ almost everywhere. By the definition of the infimum, for each $n\ge1$ there is a constant $c<b+1/n$ such that $|f|\le c$ almost everywhere. Hence the set where $|f|>b+1/n$ is null. We have

$$
\{|f|>b\}
=\bigcup_{n=1}^\infty\{|f|>b+1/n\}.
$$

The set on the left is therefore null, being a countable union of null sets.

**Hölder’s inequality.** How can we bound the $L^1$ norm of a product using the norms of its factors? For $1\le p,q\le\infty$ we call $p$ and $q$ **conjugate exponents** if

$$
\frac1p+\frac1q=1,\qquad \frac1\infty=0.
$$

For such a pair, if $f\in L^p(\mu)$ and $g\in L^q(\mu)$, then $fg$ is integrable and

$$
\int_X |fg|\,\mathrm d\mu
\le\|f\|_p\|g\|_q.
$$

For example, if both functions are square integrable, we can take $p=q=2$. The product is then integrable even if neither factor is integrable on its own.

**Inclusion for finite measures.** Suppose $\mu(X)<\infty$. We now compare two exponents $1\le p<r\le\infty$ that need not be conjugate. If $f\in L^r(\mu)$, then $f\in L^p(\mu)$ and

$$
\|f\|_p\le\mu(X)^{1/p-1/r}\|f\|_r.
$$

For finite $r$, raising $|f|^p$ to the power $r/p$ gives $|f|^r$. This suggests applying Hölder’s inequality to $|f|^p\cdot1$ with conjugate exponents $r/p$ and $r/(r-p)$. The assumption $\mu(X)<\infty$ ensures that the constant function $1$ belongs to $L^{r/(r-p)}$. We obtain

$$
\begin{aligned}
\int_X |f|^p\,\mathrm d\mu
&\le\big\| |f|^p \big\|_{r/p}\,\|1\|_{r/(r-p)}\\
&=\|f\|_r^p\,\mu(X)^{1-p/r}.
\end{aligned}
$$

Taking the $p$th root gives the bound. For $r=\infty$, integrate the bound $|f|^p\le\|f\|_\infty^p$, which holds almost everywhere. In particular, if $\mu$ is a probability measure, then $\mu(X)=1$ and $\|f\|_p\le\|f\|_r$.

**Minkowski’s inequality.** If $1\le p\le\infty$ and $u,v\in L^p(\mu)$, then $u+v\in L^p(\mu)$ and

$$
\|u+v\|_p\le\|u\|_p+\|v\|_p.
$$

This is the triangle inequality for the $L^p$ norm. Suppose we first approximate $f$ by $g$ and then $g$ by $h$. The two errors may partially cancel. Since $f-h=(f-g)+(g-h)$, the triangle inequality gives

$$
\|f-h\|_p\le\|f-g\|_p+\|g-h\|_p.
$$

**Completeness (Riesz–Fischer theorem).** Let $1\le p\le\infty$. A sequence $(f_n)$ in $L^p$ is Cauchy if for every $\varepsilon>0$ there is an index beyond which any two terms have $L^p$ distance less than $\varepsilon$.

Every such sequence converges in $L^p$. Thus $L^p$ is a complete normed space, or Banach space. Completeness here concerns the convergence of Cauchy sequences. The underlying measure space need not be complete.

**Inner product and orthogonal projection.** In $L^2(\mu)$, Hölder’s inequality makes $f\overline g$ integrable, so we can define

$$
\langle f,g\rangle=\int_X f\overline g\,\mathrm d\mu.
$$

This inner product is linear in its first argument and satisfies $\langle f,f\rangle=\|f\|_2^2$. Together with completeness this makes $L^2$ a Hilbert space.

Suppose we may approximate $f\in L^2$ only by elements of a closed linear subspace $H$. Which element is closest to $f$? By the Hilbert space projection theorem, there is a unique $\widehat f\in H$ such that $f-\widehat f$ is orthogonal to all of $H$. We call $\widehat f$ the **orthogonal projection** of $f$ onto $H$.

![A perpendicular from f meets the closed subspace H at the projection. The projection and another point h in H form the base of a right triangle whose hypotenuse joins f to h.](#fig-3)
*For every $h\in H$, the difference $\widehat f-h$ belongs to $H$ and is therefore orthogonal to $f-\widehat f$.*

Decomposing $f-h$ into these two orthogonal vectors and applying the Pythagorean theorem gives

$$
\|f-h\|_2^2
=\|f-\widehat f\|_2^2+\|\widehat f-h\|_2^2.
$$

The first term on the right is independent of $h$, and the second vanishes exactly when $h=\widehat f$. This explains why the projection gives the best approximation.

If the subspace is not closed, a best approximation may fail to exist. For example, take Lebesgue measure on $[0,1]$ and approximate $f(x)=x$ by simple functions. The step functions

$$
s_n(x)=\frac{\lfloor nx\rfloor}{n}
$$

differ from $f$ by at most $1/n$ at every point, so $\|s_n-f\|_2\le1/n$. Thus the infimum of $\|s-f\|_2$ over all simple functions $s$ is zero.

Yet a simple function takes only finitely many values, so it agrees with $f$ at only finitely many points. Thus $f$ is the $L^2$ limit of these step functions but lies outside the subspace of simple functions. The subspace is not closed, and no element of it attains the infimum.

## Connections

**Linear prediction and conditional expectation.** From the simple returns of the market and a portfolio, subtract the same fixed risk-free return for the period. Denote their excess returns by $M$ and $R$, respectively. Assume that both are square integrable and that $\operatorname{Var}(M)>0$. Given $M$, how should we estimate $R$ to minimize the mean squared error?

First restrict the predictors to lines $a+bM$ with an intercept. In the real Hilbert space $L^2(P)$, these random variables form the two-dimensional subspace spanned by $1$ and $M$. This subspace is closed because it is finite dimensional. Since $\mathbb E[(R-a-bM)^2]$ is the squared distance in $L^2$, the best linear predictor is the orthogonal projection of $R$ onto this subspace. The residual $e=R-a-bM$ is orthogonal to both $1$ and $M$, so

$$
\mathbb E[e]=0,\qquad\mathbb E[eM]=0.
$$

The first equation gives $a=\mathbb E[R]-b\mathbb E[M]$. Substituting into the second gives $\operatorname{Cov}(R,M)=b\operatorname{Var}(M)$. Thus the slope of the regression line, the portfolio’s [[portfolio-beta|market beta]], is

$$
b=\frac{\operatorname{Cov}(R,M)}{\operatorname{Var}(M)}.
$$

What changes if we allow any square-integrable predictor $g(M)$ with $g$ Borel measurable? By the [[measurable-function|Doob–Dynkin lemma]], these are precisely the square-integrable $\sigma(M)$-measurable random variables. They form the subspace $L^2(\sigma(M))$, which is complete and embeds isometrically in $L^2(P)$, so it is closed there.

Let $U$ be the orthogonal projection of $R$ onto this subspace. For each $A\in\sigma(M)$, the indicator $\mathbf1_A$ also belongs to the subspace. The residual $R-U$ is therefore orthogonal to $\mathbf1_A$, giving

$$
\mathbb E[(R-U)\mathbf1_A]=0.
$$

Thus $U$ and $R$ have the same integral over each such event, making $U$ a version of the [[conditional-expectation|conditional expectation]] $\mathbb E[R\mid M]$.

How much can the two predictions differ? Suppose there are three equally likely market states. Each column gives the market and portfolio excess returns in one state.

$$
\begin{array}{c|rrr}
M&-5\%&0&5\%\\
R&-2\%&4\%&-2\%
\end{array}
$$

Both rows have mean zero. The first and last columns make opposite contributions to $\mathbb E[RM]$, and the middle column contributes zero. Thus $\operatorname{Cov}(R,M)=0$. The formulas for the slope and intercept give $a=b=0$, so the regression line predicts zero in every state. With excess returns expressed as decimals, its mean squared error is

$$
\mathbb E[R^2]=\frac{2(0.02)^2+(0.04)^2}{3}=0.0008.
$$

But each value of $M$ singles out one column, so $M$ determines $R$. For example, when the market’s excess return is zero, the portfolio’s is $4\%$. Thus $\mathbb E[R\mid M]=R$. Allowing all square-integrable functions of $M$ reduces the minimum mean squared error to zero.

**The Itô integral.** Completeness of $L^2$ also lets us construct stochastic integrals. Fix $0<T<\infty$. Let $B$ be a one-dimensional [[brownian-motion|Brownian motion]] with respect to a given [[filtration-and-stopping-time|filtration]]. Let $H$ be a real predictable process for the same filtration with

$$
\mathbb E\int_0^T |H_t|^2\,\mathrm dt<\infty.
$$

Approximate $H$ in $L^2(\mathrm dt\otimes P)$ by square-integrable simple predictable processes $H^{(n)}$. Write $I_n=\int_0^T H^{(n)}(t)\,\mathrm dB_t$. The Itô isometry gives

$$
\|I_n-I_m\|_{L^2(P)}
=\|H^{(n)}-H^{(m)}\|_{L^2(\mathrm dt\otimes P)}.
$$

The right side tends to zero as $n,m\to\infty$. Thus $(I_n)$ is Cauchy in $L^2(P)$ and has a limit by completeness. Comparing two approximating sequences by the same identity shows that the limit is independent of the choice of sequence. This limit defines the [[ito-integral|Itô integral]] of $H$ with respect to $B$ over $[0,T]$.

## Supplements

### Proofs of Hölder’s and Minkowski’s inequalities

**Bounding the product.** Let $p,q$ be conjugate and take $f\in L^p$ and $g\in L^q$. If either norm vanishes, the corresponding function is zero almost everywhere, and so is the product. For $p=1$ and $q=\infty$, integrate the bound $|fg|\le |f|\|g\|_\infty$, which holds almost everywhere. Interchange the functions for the other endpoint.

Now suppose $1<p,q<\infty$ and both norms are nonzero. Set $u=|f|/\|f\|_p$ and $v=|g|/\|g\|_q$. Applying the weighted arithmetic–geometric mean inequality to $u^p$ and $v^q$ with weights $1/p$ and $1/q$ gives Young’s inequality

$$
uv\le\frac{u^p}{p}+\frac{v^q}{q}.
$$

Since $u^p$ and $v^q$ each integrate to $1$, the right side integrates to $1/p+1/q=1$. Integrate both sides and multiply by the two norms to obtain Hölder’s inequality.

**Bounding the sum.** Let $f,g\in L^p$. For $p=1$, integrate $|f+g|\le |f|+|g|$. For $p=\infty$, take essential suprema. These give the two endpoint cases of Minkowski’s inequality.

For $1<p<\infty$, put $s=f+g$. Convexity of $t\mapsto t^p$ on $[0,\infty)$ gives

$$
|s|^p\le 2^{p-1}(|f|^p+|g|^p).
$$

Thus $s\in L^p$. Let $q$ be conjugate to $p$. Since $(p-1)q=p$, the function $v=|s|^{p-1}$ lies in $L^q$ with $\|v\|_q=\|s\|_p^{p-1}$. Write $|s|^p=|s|v$, bound the first factor by $|f|+|g|$, and apply Hölder’s inequality to each term to obtain

$$
\begin{aligned}
\|s\|_p^p&\le\int_X(|f|+|g|)v\,\mathrm d\mu\\
&\le(\|f\|_p+\|g\|_p)\|s\|_p^{p-1}.
\end{aligned}
$$

If $\|s\|_p>0$, divide by $\|s\|_p^{p-1}$. If $\|s\|_p=0$, the conclusion is immediate.

### Completeness and a subsequence converging almost everywhere

Let $(f_n)$ be a Cauchy sequence in $L^p$. Choose measurable representatives. By the Cauchy property we can choose strictly increasing indices $n_k$ so that any two terms with indices at least $n_k$ are at most $2^{-k}$ apart. Set $g_k=f_{n_k}$. The successive differences $d_k=g_{k+1}-g_k$ satisfy $\|d_k\|_p\le2^{-k}$.

To bound the accumulated error starting at index $k$, put

$$
S_{k,N}=\sum_{j=k}^N |d_j|,\qquad
S_k=\sum_{j=k}^\infty |d_j|.
$$

For $1\le p<\infty$, Minkowski’s inequality gives

$$
\|S_{k,N}\|_p\le\sum_{j=k}^N 2^{-j}\le 2^{1-k}.
$$

Fix $k$ and apply the [[convergence-theorems-of-integration|monotone convergence theorem]] to $S_{k,N}^p$ as $N\to\infty$. Then $S_k$ satisfies $\|S_k\|_p\le2^{1-k}$. In particular, $S_1$ is finite almost everywhere.

For $p=\infty$, each inequality $|d_j|\le2^{-j}$ holds off a null set. Outside the countable union of these null sets the inequalities all hold at once, so $S_k\le2^{1-k}$ there.

In either case the series $\sum_{j=1}^\infty d_j$ converges absolutely almost everywhere. On the set $\{S_1<\infty\}$, put

$$
g=g_1+\sum_{j=1}^\infty d_j,
$$

and set $g=0$ elsewhere. The resulting function is measurable. The first $k-1$ terms of the series sum to $g_k-g_1$. Wherever $S_1$ is finite, $g_k$ therefore converges to $g$ with $|g-g_k|\le S_k$. Taking $k=1$ shows that $g\in L^p$, and we have $\|g-g_k\|_p\le2^{1-k}$.

Finally, the triangle inequality gives

$$
\|f_n-g\|_p\le\|f_n-g_k\|_p+\|g_k-g\|_p.
$$

For every $n\ge n_k$, the first term is at most $2^{-k}$, so the right side is at most $2^{-k}+2^{1-k}$. We can make this bound arbitrarily small by taking $k$ large. Thus the whole sequence converges to $g$ in $L^p$.

### The dual space and representation by integration

Let $p,q$ be conjugate. For fixed $g\in L^q$, put

$$
T_g(f)=\int_X fg\,\mathrm d\mu.
$$

By Hölder’s inequality $|T_g(f)|\le\|g\|_q\|f\|_p$, so $T_g$ is a continuous linear functional on $L^p$. The pairing uses no complex conjugation, making $g\mapsto T_g$ linear even over the complex field.

Conversely, which continuous linear functionals admit such a representation? If $1<p<\infty$, or if $p=1$ and $\mu$ is $\sigma$-finite, the map

$$
L^q(\mu)\longrightarrow (L^p(\mu))^*,\qquad
g\longmapsto T_g
$$

is an isometric isomorphism. Every continuous linear functional has such a representation. The function $g$ is unique up to equality almost everywhere, and $\|T_g\|=\|g\|_q$.

For $p=\infty$ some continuous linear functionals may fall outside this representation. For example, taking the limit defines a bounded linear functional on the subspace of convergent sequences in $\ell^\infty$. By the Hahn–Banach theorem it extends to a continuous linear functional $T$ on all of $\ell^\infty$. If some $g\in\ell^1$ satisfied

$$
T(a)=\sum_{n=1}^\infty a_n g_n,
$$

testing on each coordinate vector would give $g_n=0$ for all $n$, since each coordinate vector tends to zero as a sequence. This would make $T$ identically zero, yet $T$ takes the value $1$ on the constant sequence $(1,1,\ldots)$.

# 图源 / Figure sources

```tikz fig-1
\begin{tikzpicture}[x=2.85cm,y=1.1cm,font=\Large,>=stealth,line cap=round]
  \definecolor{sea}{HTML}{14675A}
  \definecolor{rust}{HTML}{903820}
  \foreach \s in {0,1.42}{
    \begin{scope}[shift={(\s,0)}]
      \draw[gray!60,densely dotted] (0,2)--(1,2);
      \draw[->] (-.04,0)--(1.12,0);
      \draw[->] (0,-.1)--(0,2.54);
      \node[left] at (0,2) {$2$};
      \node[below] at (0,0) {$0$};
      \node[below] at (1,0) {$1$};
    \end{scope}
  }
  \fill[sea!16] (0,0) rectangle (.25,2);
  \draw[sea!75,dashed] (.25,0)--(.25,2);
  \draw[sea,very thick] (0,2)--(.25,2) (.25,0)--(1,0);
  \node[below] at (.27,0) {$1/4$};
  \foreach \p in {(0,2),(.25,2),(1,0)}{\fill[sea] \p circle[radius=2.1pt];}
  \draw[sea,fill=white,thick] (.25,0) circle[radius=2.1pt];
  \begin{scope}[shift={(1.42,0)}]
    \draw[rust!75,dashed] (.5,0)--(.5,2);
    \draw[rust,very thick] (0,0)--(1,0);
    \node[below] at (.5,0) {$1/2$};
    \foreach \p in {(.5,2),(0,0),(1,0)}{\fill[rust] \p circle[radius=2.1pt];}
    \draw[rust,fill=white,thick] (.5,0) circle[radius=2.1pt];
  \end{scope}
\end{tikzpicture}
```

```tikz fig-2 zh
\begin{tikzpicture}[line cap=round,font=\large]
 \definecolor{sea}{HTML}{176455}
 \definecolor{rust}{HTML}{92351D}
 \node[text=sea] at (3.35,2.98) {概率测度};
 \foreach \x/\p in {.73/1,3.35/2,5.97/{\infty}}{
   \node[text=sea] at (\x,2.18) {$L^{\p}(P)$};
   \node[text=rust] at (\x,.08) {$\ell^{\p}$};
 }
 \foreach \x in {2.04,4.66}{
   \node[text=sea] at (\x,2.18) {$\hookleftarrow$};
   \node[text=rust] at (\x,.08) {$\hookrightarrow$};
 }
 \draw[black!27] (0,1.5) -- (6.7,1.5);
 \node[text=rust] at (3.35,.85) {正整数上的计数测度};
\end{tikzpicture}
```

```tikz fig-2 en
\begin{tikzpicture}[line cap=round,font=\large]
 \definecolor{sea}{HTML}{176455}
 \definecolor{rust}{HTML}{92351D}
 \node[text=sea] at (3.35,2.98) {Probability measure};
 \foreach \x/\p in {.73/1,3.35/2,5.97/{\infty}}{
   \node[text=sea] at (\x,2.18) {$L^{\p}(P)$};
   \node[text=rust] at (\x,.08) {$\ell^{\p}$};
 }
 \foreach \x in {2.04,4.66}{
   \node[text=sea] at (\x,2.18) {$\hookleftarrow$};
   \node[text=rust] at (\x,.08) {$\hookrightarrow$};
 }
 \draw[black!27] (0,1.5) -- (6.7,1.5);
 \node[text=rust] at (3.35,.85) {Counting measure on $\{1,2,\ldots\}$};
\end{tikzpicture}
```

```tikz fig-3
\begin{tikzpicture}[x=1cm,y=1cm,font=\large,line cap=round]
  \definecolor{sea}{HTML}{14675A}
  \definecolor{rust}{HTML}{903820}
  \filldraw[fill=sea!5,draw=sea!60] (-.70,-.9)--(5.75,-.9)--(6.8,.7)--(.71,.7)--cycle;
  \node[text=sea] at (5.9,.31) {$H$};
  \draw[sea,very thick] (1.8,2.8)--(1.8,0)--(5.3,0);
  \draw[sea,thick] (1.8,.25)--(2.05,.25)--(2.05,0);
  \draw[rust,thick,dashed] (1.8,2.8)--(5.3,0);
  \node[left,text=sea] at (1.76,1.6) {$f-\widehat f$};
  \node[below,text=sea] at (3.55,0) {$\widehat f-h$};
  \node[above right,text=rust] at (3.55,1.4) {$f-h$};
  \fill (1.8,2.8) circle[radius=2.1pt] node[above] {$f$};
  \fill (1.8,0) circle[radius=2.1pt] node[below=2pt] {$\widehat f$};
  \fill (5.3,0) circle[radius=2.1pt] node[below right] {$h$};
\end{tikzpicture}
```
