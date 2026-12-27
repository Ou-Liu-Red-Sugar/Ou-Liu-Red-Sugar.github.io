+++
order = 6
catalog_order = 468
related = ["measurable-function", "lebesgue-integral", "lp-spaces", "modes-of-convergence-and-limit-theorems", "martingale", "conditional-expectation"]
keywords = [
  "单调收敛定理", "Fatou 引理", "控制收敛定理", "支配收敛定理", "MCT", "DCT",
  "monotone convergence theorem", "Fatou's lemma", "dominated convergence theorem",
  "逐项积分", "积分号下求导", "termwise integration", "differentiation under the integral sign",
  "一致可积性", "一致可积", "uniform integrability", "Vitali 收敛定理", "Vitali's convergence theorem",
  "convergence theorems of integration",
]
passages = [
  { url = "/learning/stochastic.pdf#page=23", order = 87 },
  { url = "/learning/stochastic.pdf#page=24", order = 88 },
  { url = "/learning/stochastic.pdf#page=25", order = 89 },
  { url = "/learning/stochastic.pdf#page=38", order = 96 },
  { url = "/learning/stochastic.pdf#page=39", order = 98 },
  { url = "/learning/stochastic.pdf#page=65", order = 106 },
  { url = "/learning/stochastic.pdf#page=74", order = 113 },
]

[[sources]]
collection = "notes"
url = "/learning/stochastic.pdf#page=23"
zh = "随机过程与金融市场 PDF · 定理 1.33、命题 1.34（单调收敛与逐项积分）"
en = "Stochastic Processes and Financial Markets PDF · Theorem 1.33 and Proposition 1.34 (monotone convergence and termwise integration)"

[[sources]]
collection = "notes"
url = "/learning/stochastic.pdf#page=24"
zh = "随机过程与金融市场 PDF · 引理 1.35、定理 1.36（Fatou 引理与控制收敛）"
en = "Stochastic Processes and Financial Markets PDF · Lemma 1.35 and Theorem 1.36 (Fatou's lemma and dominated convergence)"

[[sources]]
collection = "notes"
url = "/learning/stochastic.pdf#page=25"
zh = "随机过程与金融市场 PDF · 绝对误差的积分与复值函数"
en = "Stochastic Processes and Financial Markets PDF · Integrated absolute error and complex functions"

[[sources]]
collection = "notes"
url = "/learning/stochastic.pdf#page=38"
zh = "随机过程与金融市场 PDF · 定理 1.59（Riesz–Fischer 定理）"
en = "Stochastic Processes and Financial Markets PDF · Theorem 1.59 (Riesz–Fischer theorem)"

[[sources]]
collection = "notes"
url = "/learning/stochastic.pdf#page=39"
zh = "随机过程与金融市场 PDF · 定理 1.59 证明续（选取子列）"
en = "Stochastic Processes and Financial Markets PDF · Proof of Theorem 1.59 (choice of subsequence)"

[[sources]]
collection = "notes"
url = "/learning/stochastic.pdf#page=65"
zh = "随机过程与金融市场 PDF · 定理 2.47 及条件期望的压缩性"
en = "Stochastic Processes and Financial Markets PDF · Theorem 2.47 and the contraction property of conditional expectation"

[[sources]]
collection = "notes"
url = "/learning/stochastic.pdf#page=74"
zh = "随机过程与金融市场 PDF · 一致可积性与 Vitali 收敛定理"
en = "Stochastic Processes and Financial Markets PDF · Uniform integrability and Vitali's theorem"

[[references]]
author = "Amir Vig"
title = "Differentiating under the Lebesgue Integral"
url = "https://cpb-us-e2.wpmucdn.com/sites.uci.edu/dist/c/1655/files/2019/10/Differentiation-Theorems.pdf"
lang = "en"
locators = [{ locator = "Theorem 1.2", page = 1 }]

[[references]]
author = "Bruce K. Driver"
title = "Math 280 (Probability Theory) Lecture Notes"
url = "https://mathweb.ucsd.edu/~bdriver/280_06-07/Lecture_Notes/N10b.pdf"
lang = "en"
locators = [{ locator = "Theorem 11.31", page = 123 }]
+++

# 积分收敛定理

在 $(0,1)$ 上，若一列可积函数在每一点都趋于零，它们的积分也一定趋于零吗？我们比较两列矩形。第 $n$ 步，两个矩形的底都是 $(0,1/n)$，左边的高始终是 $1$，右边的高为 $n$。相应的函数为

$$
\begin{aligned}
u_n(x)&=\mathbf 1_{(0,1/n)}(x),\\
v_n(x)&=n\mathbf 1_{(0,1/n)}(x).
\end{aligned}
$$

![每行左、右两个矩形的底相同。从上到下，底长依次为 1、1/2、1/4。左列的高始终为 1，右列的高依次为 1、2、4。](#fig-1)
*图中取 $n=1,2,4$。底长每减半一次，左列矩形的面积也减半。右列矩形的高同时翻了一倍，面积不变。*

固定 $x\in(0,1)$。当 $n>1/x$ 时，两个矩形都已缩到 $x$ 的左边，所以 $u_n(x)$ 和 $v_n(x)$ 都等于零。再看这两个矩形的面积。按 Lebesgue 测度积分，得到

$$
\int_0^1 u_n\,\mathrm dx=\frac1n,\qquad
\int_0^1 v_n\,\mathrm dx=1.
$$

先取逐点极限再积分，两列得到的都是零。先积分再取极限，第一列仍然得到零，第二列却得到 $1$。

能否给每一列找一个可积的上界，使它对这一列的所有项都适用？在 $(0,1)$ 上，常函数 $1$ 就是所有 $u_n$ 的一个可积上界。若所有 $v_n$ 也有共同的可积上界，按控制收敛定理，第二列的积分也应趋于零。这与上面的计算矛盾。

## 陈述

设 $(X,\mathcal F,\mu)$ 为测度空间，$f_n$ 和给定的极限函数 $f$ 都可测。用 $\int f$ 表示 $f$ 在 $X$ 上关于 $\mu$ 的 [[lebesgue-integral|Lebesgue 积分]]。在单调收敛定理和 Fatou 引理中，函数和积分都可以取值 $+\infty$。

**单调收敛定理（MCT）.** 若 $0\le f_n\uparrow f$ 几乎处处成立，则

$$
\lim_{n\to\infty}\int f_n=\int f.
$$

这里 $f_n\uparrow f$ 表示 $f_n$ 单调不减且趋于 $f$。相应的积分也单调不减。

**Fatou 引理.** 若各 $f_n$ 几乎处处非负，则即使它们没有逐点极限，仍有

$$
\int\liminf_{n\to\infty} f_n
\le\liminf_{n\to\infty}\int f_n.
$$

**控制收敛定理（DCT）.** 设实值或复值函数 $f_n$ 几乎处处收敛到 $f$。若存在同一个非负可积函数 $g$，使每个 $n$ 都有 $|f_n|\le g$ 几乎处处成立，则各 $f_n$ 和 $f$ 都可积，而且

$$
\lim_{n\to\infty}\int |f_n-f|=0.
$$

特别地，

$$
\lim_{n\to\infty}\int f_n=\int f.
$$

## 例子

**窄矩形的共同上界.** 开头的 $u_n$ 逐点趋于零，又都受常函数 $1$ 控制，所以由控制收敛定理可知，积分趋于零。

还可以从补集来看。随着 $n$ 增大，$u_n$ 取值为 $1$ 的区间 $(0,1/n)$ 越来越小，它在 $(0,1)$ 中的补集 $[1/n,1)$ 则递增到整个 $(0,1)$。因此补集的指示函数 $1-u_n$ 单调递增到 $1$。由单调收敛定理得

$$
\int_0^1(1-u_n)\,\mathrm dx\longrightarrow1.
$$

由于 $u_n$ 和 $1-u_n$ 的积分之和为 $1$，同样可知 $u_n$ 的积分趋于零。

再看右列的 $v_n$。要直接看出它们为什么没有共同的可积上界，只需考察子列 $v_1,v_2,v_4,\ldots$。图中每往下一行，底长就减半。对 $k\ge0$，从 $v_{2^k}$ 对应的矩形底边中去掉 $v_{2^{k+1}}$ 对应的底边，剩下的区间为

$$
I_k=[2^{-k-1},2^{-k}).
$$

在 $I_k$ 上，$v_{2^k}$ 恒等于 $2^k$。设 $g$ 可测，且对每个 $n$，不等式 $g\ge v_n$ 都几乎处处成立。于是

$$
\int_{I_k}g\,\mathrm dx
\ge 2^k\cdot 2^{-k-1}=\frac12.
$$

这些区间互不相交，并集为 $(0,1)$，所以 $g$ 的积分为无穷。不过，$v_n$ 都非负，仍可用 Fatou 引理。这里的不等式严格成立。

$$
\int\liminf_n\,v_n=0<1=\liminf_n\int v_n.
$$

**平移与一致收敛.** 在 $(0,1)$ 上，一列可测函数若逐点趋于零，绝对值又都不超过 $1$，积分就趋于零。换到整条实轴上，常函数 $1$ 不再可积。例如，取

$$
w_n=\mathbf 1_{[n,n+1]}.
$$

对每个固定的 $x$，矩形最终都会移到它的右边，因而 $w_n(x)$ 趋于零。矩形的面积却一直是 $1$。这列函数并不一致收敛到零，因为每个 $w_n$ 都在某些点上取值 $1$。

如果一列可积函数一致收敛到零，积分是否也趋于零？当 $\mu(X)<\infty$ 时，由

$$
\int |f_n|\le\mu(X)\sup_{x\in X}|f_n(x)|
$$

就能得到肯定的回答。在 $\mathbb R$ 上，把矩形的高度降到 $1/n$，同时把底边延长到 $n$，得到

$$
h_n=\frac1n\mathbf 1_{[0,n]}.
$$

这样 $h_n$ 一致收敛到零，积分仍为 $1$。常函数 $1$ 虽然不可积，能否找到一个更小的可积上界？

对 $k\ge1$ 和 $x\in(k-1,k]$，最先覆盖 $x$ 的是第 $k$ 个矩形。以后的矩形都比它矮，故

$$
\sup_{n\ge1}h_n(x)=\frac1k\qquad(k-1<x\le k).
$$

这些区间的长度都是 $1$，所以 $\sup_n h_n$ 在正半轴上的积分就是发散的调和级数 $\sum_{k\ge1}1/k$。设对每个 $n$ 都有 $g\ge h_n$ 几乎处处成立。去掉这可数个例外零集的并，就有 $g\ge\sup_n h_n$，因此 $g$ 不可能可积。

**逐项积分.** 对非负可测函数 $a_k$，部分和 $S_n=\sum_{k=1}^n a_k$ 单调递增。对每个有限和先用积分的可加性，再由单调收敛定理取极限，得到

$$
\int\sum_{k=1}^{\infty}a_k
=\sum_{k=1}^{\infty}\int a_k.
$$

## 性质

在下面三个证明中，把各项假设的例外零集合并起来。可数个可测零集的并仍是可测零集。在这个并集上把有关函数都改为零，各项假设就处处成立，积分也不变。

**单调收敛定理的证明.** 由积分的单调性，$\int f_n$ 递增，极限 $L$ 不超过 $\int f$。要证反向不等式，只需按积分的定义，对每个满足 $0\le s\le f$ 的简单函数 $s$ 证明 $L\ge\int s$。

即使 $f_n\uparrow f$，也未必能找到某个 $n$，使 $f_n$ 在整个 $X$ 上都不小于 $s$。例如 $f_n=1-1/n$ 就始终小于 $s=f=1$。把比较的高度稍微降低，取 $0<c<1$，令

$$
E_n=\{x:f_n(x)\ge c\,s(x)\}.
$$

若 $s(x)>0$，则 $c\,s(x)<f(x)$，所以当 $n$ 充分大时就有 $x\in E_n$。若 $s(x)=0$，则从一开始就有 $x\in E_n$。所需的下标可以随 $x$ 而变。由于 $f_n$ 单调不减，一旦 $x$ 落入 $E_n$，它就属于以后所有的 $E_m$。于是 $E_n\uparrow X$，并且

$$
\int f_n\ge c\int_{E_n}s\,\mathrm d\mu.
$$

设 $s$ 的各个取值为 $c_1,\ldots,c_r$，记 $A_j=\{s=c_j\}$。按简单函数积分的定义，

$$
\int_{E_n}s\,\mathrm d\mu
=\sum_{j=1}^r c_j\mu(A_j\cap E_n).
$$

每个 $A_j\cap E_n$ 都递增到 $A_j$。由测度的[[measure-and-caratheodory-extension|从下连续性]]，该积分递增到 $\int s$。因此 $L\ge c\int s$。令 $c\uparrow1$，再对所有这样的 $s$ 取上确界，便得 $L\ge\int f$。

**由单调收敛定理推出 Fatou 引理.** 给定任意一列非负可测函数 $f_n$，从第 $k$ 项起逐点取下确界，令

$$
b_k=\inf_{n\ge k} f_n.
$$

每个 $b_k$ 都非负，又是可数个可测函数的下确界，因而可测。把起始下标从 $k$ 换成 $k+1$，下确界不会减小，所以 $b_k\uparrow\liminf_n f_n$。对所有 $n\ge k$ 都有 $b_k\le f_n$，故

$$
\int b_k\le\inf_{n\ge k}\int f_n.
$$

令 $k\to\infty$。由单调收敛定理，左边趋于 $\int\liminf_n f_n$，右边则依定义趋于积分列的下极限。

**由 Fatou 引理推出控制收敛定理.** 对 $|f_n|\le g$ 取极限，得 $|f|\le g$，所以 $f_n$ 和 $f$ 都可积。记 $e_n=|f_n-f|$。直接对 $e_n$ 用 Fatou 引理，只能得到积分列的下极限非负。要证明 $\int e_n\to0$，还得说明它的上极限不超过零。

由三角不等式，$e_n\le 2g$。因此 $2g-e_n$ 非负，且趋于 $2g$。记 $A=2\int g$，对 $2g-e_n$ 用 Fatou 引理，得到

$$
\begin{aligned}
A&\le\liminf_n\left(A-\int e_n\right)\\
&=A-\limsup_n\int e_n.
\end{aligned}
$$

由于 $g$ 可积，$A$ 有限，可以从两边同时减去 $A$，得到 $\limsup_n\int e_n\le0$。又因 $e_n\ge0$，便有 $\int e_n\to0$。最后由

$$
\left|\int f_n-\int f\right|\le\int e_n
$$

可知积分也收敛。

**[[lp-spaces|$L^p$ 空间]]的完备性.** 控制收敛定理也可以用来证明 Riesz–Fischer 定理。设 $1\le p<\infty$。给定 $L^p$ 中的 Cauchy 列，怎样找出它在 $L^p$ 中的极限？

先选取一个子列，使相邻两项之差的 $L^p$ 范数之和有限。把这些差的绝对值逐点相加，得到函数 $G$。对部分和用三角不等式，再用单调收敛定理，可知 $G^p$ 可积。因此 $G$ 几乎处处有限。在这些点上，子列收敛，且每一项与极限之差的绝对值都不超过 $G$。对绝对误差的 $p$ 次方用控制收敛定理，就得到子列在 $L^p$ 中收敛。原列满足 Cauchy 条件，因而也收敛到这个极限。

**一致可积性.** 把 $(0,1)$ 上的 Lebesgue 测度看作概率测度，开头的 $v_n$ 就是随机变量。任取 $M>0$，只要 $n>M$，事件 $\{v_n>M\}$ 的概率就是 $1/n$，而 $v_n$ 在这个事件上取值 $n$。因此

$$
\mathbb E[v_n\mathbf 1_{\{v_n>M\}}]=1.
$$

随着 $n$ 增大，出现大值的概率趋于零，它们对期望的贡献却始终为 $1$。无论把 $M$ 取得多大，都能在这列随机变量中找到这样的 $v_n$。

一般地，设 $(X_n)$ 是同一概率空间上的一列可积随机变量。给定 $\varepsilon>0$，能否选定一个 $M$，使得对所有 $n$，事件 $\{|X_n|>M\}$ 对 $\mathbb E|X_n|$ 的贡献都小于 $\varepsilon$？若对每个 $\varepsilon>0$ 都能做到，就称 $(X_n)$ **一致可积**，即

$$
\lim_{M\to\infty}\sup_n
\mathbb E[|X_n|\mathbf 1_{\{|X_n|>M\}}]=0.
$$

若所有 $|X_n|$ 几乎必然都不超过同一个可积随机变量 $Y$，就有

$$
|X_n|\mathbf 1_{\{|X_n|>M\}}
\le Y\mathbf 1_{\{Y>M\}}.
$$

右边随 $M\to\infty$ 几乎必然趋于零，又受 $Y$ 控制。由控制收敛定理，它的期望趋于零。这个估计对所有 $n$ 同时有效，因而 $(X_n)$ 一致可积。

在概率空间上，[[modes-of-convergence-and-limit-theorems|Vitali 收敛定理]]给出了 $L^1$ 收敛的判据。若可积随机变量 $X_n$ 依概率收敛到 $X$，则 $X_n$ 在 $L^1$ 中收敛到 $X$ 当且仅当 $(X_n)$ 一致可积。

若 $(X_n)$ 一致可积，各 $|X_n|$ 是否一定有共同的可积上界？回到开头右列的矩形。只取下标为 $n=2^k$ 的各项，其中 $k\ge1$。保持每个矩形的底边不变，把高度除以 $k$，得到

$$
z_k=\frac{v_{2^k}}k\qquad(k\ge1).
$$

由于 $\mathbb E|z_k|=1/k$，$z_k$ 在 $L^1$ 中收敛到零，因而也依概率收敛到零。由 Vitali 收敛定理，$(z_k)$ 一致可积。然而在前面的区间 $I_k$ 上，$z_k$ 恒等于 $2^k/k$，因而

$$
\int_{I_k}z_k\,\mathrm dx=\frac1{2k}.
$$

这些区间互不相交，而 $\sum_{k\ge1}1/(2k)$ 发散，所以这列非负随机变量没有可积的共同上界。

对几乎必然收敛的一致可积[[martingale|鞅]]，Vitali 收敛定理给出的 $L^1$ 收敛使我们可以在条件期望中取极限。

## 关联

**积分号下求导.** 设 $I$ 是含 $t_0$ 的开区间。对每个 $t\in I$，设实值函数 $f(t,x)$ 关于 $x$ 可积，记

$$
F(t)=\int_X f(t,x)\,\mathrm d\mu(x).
$$

当 $h\ne0$ 且 $t_0+h\in I$ 时，记

$$
q_h(x)=\frac{f(t_0+h,x)-f(t_0,x)}{h}.
$$

由积分的线性性，

$$
\frac{F(t_0+h)-F(t_0)}{h}=\int_X q_h\,\mathrm d\mu.
$$

要用控制收敛定理把极限移入积分号内，得给 $|q_h|$ 找一个与 $h$ 无关的可积上界。

取闭区间 $J\subset I$，使 $t_0$ 是 $J$ 的内点。设有可测零集 $N$ 和非负可积函数 $g$，使得对每个 $x\notin N$，函数 $t\mapsto f(t,x)$ 在 $I$ 上可微，并且对所有 $t\in J$ 都有

$$
|\partial_t f(t,x)|\le g(x).
$$

固定 $x\notin N$。当 $h\ne0$ 且 $t_0+h\in J$ 时，由中值定理，$t_0$ 和 $t_0+h$ 之间有一点 $\xi$，使得

$$
q_h(x)=\partial_t f(\xi,x).
$$

中值点 $\xi$ 可以随 $x$ 和 $h$ 而变，但始终在 $J$ 中。对同一零集 $N$ 外的每个 $x$，导数估计在整个 $J$ 上都成立，所以 $|q_h(x)|\le g(x)$。

取任意非零步长序列 $h_j\to0$。当 $j$ 充分大时，$t_0+h_j\in J$。把各差商 $q_{h_j}$ 在 $N$ 上的值改为零，不影响它们的积分。在 $N$ 上也把导数 $\partial_t f(t_0,\cdot)$ 补为零，它就是这列可测差商的逐点极限，因而可测。

由控制收敛定理，沿每个这样的序列，$F$ 的差商都趋于同一个极限。因此 $F$ 在 $t_0$ 处可微，且

$$
F'(t_0)=\int_X\partial_t f(t_0,x)\,\mathrm d\mu(x).
$$

## 补充

### Riesz–Fischer 定理的证明

设 $1\le p<\infty$，$(f_n)$ 是 $L^p(\mu)$ 中的 Cauchy 列。给各项选定可测代表元。由 Cauchy 条件，可以依次选取严格递增的下标 $n_k$，使得从第 $n_k$ 项起，任意两项的距离都不超过 $2^{-k}$。特别地，

$$
\|f_{n_{k+1}}-f_{n_k}\|_p\le 2^{-k}
\quad(k\ge1).
$$

令

$$
G_m=\sum_{k=1}^m|f_{n_{k+1}}-f_{n_k}|.
$$

由三角不等式，$\|G_m\|_p\le\sum_{k=1}^m2^{-k}\le1$。由于各项非负，$G_m$ 递增到某个函数 $G$。对 $G_m^p$ 用单调收敛定理得

$$
\int G^p=\lim_{m\to\infty}\int G_m^p\le1.
$$

于是 $G$ 几乎处处有限。在这些点上，子列的相邻两项之差构成绝对收敛的级数。由

$$
f_{n_{m+1}}=f_{n_1}+\sum_{k=1}^m(f_{n_{k+1}}-f_{n_k})
$$

可知子列有逐点极限 $f$。在可测零集 $\{G=\infty\}$ 上令 $f=0$，就得到可测函数。由 $|f|\le |f_{n_1}|+G$ 几乎处处成立可知 $f\in L^p$。

记 $G_0=0$。在 $G$ 有限的点上，从子列的第 $k$ 项起，相邻项之差的绝对值之和为 $G-G_{k-1}$，因而

$$
|f_{n_k}-f|\le G-G_{k-1}\le G.
$$

因此 $|f_{n_k}-f|^p\le G^p$ 几乎处处成立。由控制收敛定理，$\|f_{n_k}-f\|_p\to0$。再对原列用三角不等式，得

$$
\|f_n-f\|_p\le
\|f_n-f_{n_k}\|_p+\|f_{n_k}-f\|_p.
$$

给定 $\varepsilon>0$，由 Cauchy 条件，$n$ 和 $n_k$ 都充分大时，右边第一项小于 $\varepsilon/2$。选定足够大的 $k$，使第二项也小于 $\varepsilon/2$，就有 $\|f_n-f\|_p<\varepsilon$ 对所有充分大的 $n$ 成立。这就证明了 $1\le p<\infty$ 时的 Riesz–Fischer 定理。

### 鞅的极限与条件期望

设 $(X_n)_{n\ge0}$ 是关于滤流（也称滤过）$(\mathcal F_n)$ 的一致可积鞅，且几乎必然收敛到 $X_\infty$。几乎必然收敛蕴含依概率收敛，故由 [[modes-of-convergence-and-limit-theorems|Vitali 收敛定理]]，$X_n$ 也在 $L^1$ 中收敛到 $X_\infty$。

固定 $n$。当 $m\ge n$ 时，由鞅的性质，$X_n=\mathbb E[X_m\mid\mathcal F_n]$ 几乎必然成立。要让 $m\to\infty$，可以对差 $X_m-X_\infty$ 取[[conditional-expectation|条件期望]]。由线性性和条件期望不增大 $L^1$ 范数的性质，得到

$$
\begin{aligned}
&\|X_n-\mathbb E[X_\infty\mid\mathcal F_n]\|_1\\
&\quad=\|\mathbb E[X_m-X_\infty\mid\mathcal F_n]\|_1\\
&\quad\le\|X_m-X_\infty\|_1\to0.
\end{aligned}
$$

左边与 $m$ 无关，所以对每个 $n$，下式几乎必然成立。

$$
X_n=\mathbb E[X_\infty\mid\mathcal F_n].
$$

# convergence theorems for integrals

If a sequence of integrable functions tends to zero at every point of $(0,1)$, must the integrals tend to zero as well? Compare two sequences of rectangles. At step $n$ both rectangles have base $(0,1/n)$. The rectangle on the left has height $1$, and the one on the right has height $n$. The corresponding functions are

$$
\begin{aligned}
u_n(x)&=\mathbf 1_{(0,1/n)}(x),\\
v_n(x)&=n\mathbf 1_{(0,1/n)}(x).
\end{aligned}
$$

![The two rectangles in each row have the same base. From top to bottom, the bases have lengths 1, 1/2, and 1/4. The heights stay at 1 on the left and increase from 1 to 2 to 4 on the right.](#fig-1)
*The rows show $n=1,2,4$. Each time the base shrinks by half, the area on the left also shrinks by half. On the right the height doubles, so the area stays the same.*

Fix $x\in(0,1)$. Once $n>1/x$, both rectangles lie to the left of $x$, so $u_n(x)$ and $v_n(x)$ are both zero. Now compare their areas. Integrating with respect to Lebesgue measure gives

$$
\int_0^1 u_n\,\mathrm dx=\frac1n,\qquad
\int_0^1 v_n\,\mathrm dx=1.
$$

Taking the pointwise limit first and then integrating gives zero for both sequences. Integrating first and then taking the limit gives zero for the first sequence but $1$ for the second.

For each sequence, can we find a single integrable upper bound for all its terms? On $(0,1)$ the constant function $1$ provides such a bound for the $u_n$. If an integrable function bounded all the $v_n$, the dominated convergence theorem would force their integrals to tend to zero as well, contradicting the calculation above.

## Statement

Let $(X,\mathcal F,\mu)$ be a measure space. We assume that the functions $f_n$ and any specified limit $f$ are measurable. Write $\int f$ for the [[lebesgue-integral|Lebesgue integral]] of $f$ with respect to $\mu$ over $X$. In the monotone convergence theorem and Fatou's lemma, both the functions and their integrals may take the value $+\infty$.

**Monotone convergence theorem (MCT).** If $0\le f_n\uparrow f$ almost everywhere, then

$$
\lim_{n\to\infty}\int f_n=\int f.
$$

The arrow means that $f_n$ increases to $f$, allowing equality at each step. The integrals are also nondecreasing.

**Fatou's lemma.** If each $f_n$ is nonnegative almost everywhere, then even in the absence of a pointwise limit,

$$
\int\liminf_{n\to\infty} f_n
\le\liminf_{n\to\infty}\int f_n.
$$

**Dominated convergence theorem (DCT).** Suppose that the real- or complex-valued functions $f_n$ converge almost everywhere to $f$. If there is a single nonnegative integrable function $g$ such that $|f_n|\le g$ almost everywhere for every $n$, then the $f_n$ and $f$ are integrable and

$$
\lim_{n\to\infty}\int |f_n-f|=0.
$$

In particular,

$$
\lim_{n\to\infty}\int f_n=\int f.
$$

## Examples

**A common bound for the narrow rectangles.** In the opening example, $u_n$ tends pointwise to zero and is dominated by the constant function $1$. Hence its integral tends to zero by dominated convergence.

We can also use the complements. As $n$ increases, the interval $(0,1/n)$ on which $u_n=1$ shrinks, and its complement $[1/n,1)$ in $(0,1)$ increases to the whole interval $(0,1)$. The indicators $1-u_n$ therefore increase to $1$, so monotone convergence gives

$$
\int_0^1(1-u_n)\,\mathrm dx\longrightarrow1.
$$

Since the integrals of $u_n$ and $1-u_n$ add up to $1$, this gives the same conclusion.

To see directly why no integrable function can bound all the $v_n$, continue down the right column of the figure, taking $v_1,v_2,v_4,\ldots$. At each step the base shrinks by half. For $k\ge0$, removing the base of $v_{2^{k+1}}$ from that of $v_{2^k}$ leaves the interval

$$
I_k=[2^{-k-1},2^{-k}).
$$

On $I_k$ the function $v_{2^k}$ equals $2^k$. Any measurable $g$ satisfying $g\ge v_n$ almost everywhere for every $n$ must satisfy

$$
\int_{I_k}g\,\mathrm dx
\ge 2^k\cdot 2^{-k-1}=\frac12.
$$

These intervals are disjoint and cover $(0,1)$, so the integral of $g$ is infinite. Since the $v_n$ are nonnegative, Fatou's lemma still applies. Its inequality is strict in this case,

$$
\int\liminf_n\,v_n=0<1=\liminf_n\int v_n.
$$

**Translation and uniform convergence.** On $(0,1)$, if measurable functions converge pointwise to zero and are bounded in absolute value by $1$, their integrals tend to zero. On the whole real line the constant function $1$ is no longer integrable. For example, take

$$
w_n=\mathbf 1_{[n,n+1]}.
$$

For each fixed $x$, the rectangle eventually moves to the right of $x$, so $w_n(x)$ tends to zero. Yet the area stays at $1$. Convergence is not uniform since each function still takes the value $1$ somewhere.

Would uniform convergence of a sequence of integrable functions to zero suffice? On a space of finite measure it would, since

$$
\int |f_n|\le\mu(X)\sup_{x\in X}|f_n(x)|.
$$

On $\mathbb R$, lower the height to $1/n$ and extend the base to length $n$, giving

$$
h_n=\frac1n\mathbf 1_{[0,n]}.
$$

Now $h_n$ tends to zero uniformly, yet each integral is still $1$. The constant function $1$ is not integrable on $\mathbb R$. Could a smaller upper bound be integrable?

For $k\ge1$ and $x\in(k-1,k]$, the first rectangle to cover $x$ is the $k$th one. All later rectangles have smaller heights, so

$$
\sup_{n\ge1}h_n(x)=\frac1k\qquad(k-1<x\le k).
$$

Each interval has length $1$, so integrating $\sup_n h_n$ over the positive half-line gives the divergent harmonic series $\sum_{k\ge1}1/k$. Suppose $g\ge h_n$ almost everywhere for each $n$. Outside the union of the countably many exceptional null sets, $g\ge\sup_n h_n$. Thus $g$ cannot be integrable.

**Termwise integration.** For nonnegative measurable functions $a_k$, the partial sums $S_n=\sum_{k=1}^n a_k$ are nondecreasing. Apply additivity to each finite sum and pass to the limit by monotone convergence to obtain

$$
\int\sum_{k=1}^{\infty}a_k
=\sum_{k=1}^{\infty}\int a_k.
$$

## Properties

In each of the next three proofs, take the union of the countably many measurable exceptional null sets. This union is still a measurable null set. Setting all the functions involved to zero there makes the hypotheses hold everywhere without changing the integrals.

**Proof of monotone convergence.** By monotonicity of the integral, $\int f_n$ increases to a limit $L\le\int f$. For the reverse inequality, the definition of the integral reduces the problem to proving $L\ge\int s$ for each simple function $0\le s\le f$.

Even when $f_n\uparrow f$, there need not be any $n$ for which $f_n\ge s$ everywhere. For instance, $f_n=1-1/n$ stays strictly below $s=f=1$. Lower the comparison level slightly by choosing $0<c<1$ and setting

$$
E_n=\{x:f_n(x)\ge c\,s(x)\}.
$$

Where $s(x)>0$, we have $c\,s(x)<f(x)$, so $x$ belongs to $E_n$ for all sufficiently large $n$. Where $s(x)=0$, it belongs to $E_n$ from the start. The first such index may depend on $x$. Once $x$ belongs to $E_n$, however, it belongs to every subsequent $E_m$ because the $f_n$ are nondecreasing. Thus $E_n\uparrow X$ and

$$
\int f_n\ge c\int_{E_n}s\,\mathrm d\mu.
$$

Let $c_1,\ldots,c_r$ be the distinct values of $s$ and set $A_j=\{s=c_j\}$. By the definition of the integral of a simple function,

$$
\int_{E_n}s\,\mathrm d\mu
=\sum_{j=1}^r c_j\mu(A_j\cap E_n).
$$

Each $A_j\cap E_n$ increases to $A_j$. By [[measure-and-caratheodory-extension|continuity of measure from below]], this integral increases to $\int s$. Hence $L\ge c\int s$. Let $c\uparrow1$ and take the supremum over all such $s$ to obtain $L\ge\int f$.

**Fatou's lemma from monotone convergence.** For any sequence of nonnegative measurable functions $f_n$, take the pointwise infimum over each tail,

$$
b_k=\inf_{n\ge k} f_n.
$$

Each $b_k$ is nonnegative and measurable, being a countable infimum of nonnegative measurable functions. Dropping the first term of a tail cannot decrease the infimum, so $b_k\uparrow\liminf_n f_n$. Since $b_k\le f_n$ for every $n\ge k$,

$$
\int b_k\le\inf_{n\ge k}\int f_n.
$$

As $k\to\infty$, the left side tends to $\int\liminf_n f_n$ by monotone convergence. The right side tends to the lower limit of the integrals by definition.

**Dominated convergence from Fatou's lemma.** Passing to the limit in $|f_n|\le g$ gives $|f|\le g$, so the $f_n$ and $f$ are integrable. Put $e_n=|f_n-f|$. Applying Fatou's lemma directly to $e_n$ would only show that the lower limit of the integrals is nonnegative. To prove that $\int e_n\to0$, we need to show that their upper limit is at most zero.

By the triangle inequality, $e_n\le2g$. Apply Fatou's lemma to the nonnegative functions $2g-e_n$, which converge to $2g$. Writing $A=2\int g$, we obtain

$$
\begin{aligned}
A&\le\liminf_n\left(A-\int e_n\right)\\
&=A-\limsup_n\int e_n.
\end{aligned}
$$

Integrability of $g$ makes $A$ finite, so we can subtract it to obtain $\limsup_n\int e_n\le0$. Since $e_n\ge0$, this gives $\int e_n\to0$. Convergence of the integrals now follows from

$$
\left|\int f_n-\int f\right|\le\int e_n.
$$

**Completeness of [[lp-spaces|$L^p$ spaces]].** Dominated convergence also enters the proof of the Riesz–Fischer theorem. For $1\le p<\infty$, how can we find the limit of a Cauchy sequence in $L^p$?

Choose a subsequence whose successive differences have summable $L^p$ norms. Let $G$ be the pointwise sum of the absolute values of these differences. Applying the triangle inequality to the partial sums and then using monotone convergence shows that $G^p$ is integrable. Thus $G$ is finite almost everywhere. Wherever $G$ is finite, the subsequence converges and the absolute error of each term is at most $G$. Dominated convergence applied to the $p$th power of the absolute error gives convergence of the subsequence in $L^p$. Since the original sequence is Cauchy, it converges to the same limit.

**Uniform integrability.** With Lebesgue measure on $(0,1)$ viewed as a probability measure, the functions $v_n$ in the opening example are random variables. Fix $M>0$. For $n>M$, the event $\{v_n>M\}$ has probability $1/n$ and $v_n$ takes the value $n$ on this event. Thus

$$
\mathbb E[v_n\mathbf 1_{\{v_n>M\}}]=1.
$$

As $n$ grows, these large values become rare, yet their contribution to the expectation stays at $1$. No matter how high we set the threshold $M$, the sequence contains such a $v_n$.

Now let $(X_n)$ be a sequence of integrable random variables on a probability space. Given $\varepsilon>0$, can we choose a single threshold $M$ so that the event $\{|X_n|>M\}$ contributes less than $\varepsilon$ to $\mathbb E|X_n|$ for every $n$? If this is possible for every $\varepsilon>0$, we call $(X_n)$ **uniformly integrable**. Equivalently,

$$
\lim_{M\to\infty}\sup_n
\mathbb E[|X_n|\mathbf 1_{\{|X_n|>M\}}]=0.
$$

If there is an integrable random variable $Y$ such that $|X_n|\le Y$ almost surely for every $n$, then

$$
|X_n|\mathbf 1_{\{|X_n|>M\}}
\le Y\mathbf 1_{\{Y>M\}}.
$$

The right side tends to zero almost surely as $M\to\infty$ and is dominated by $Y$. By dominated convergence its expectation tends to zero. Since the bound holds for every $n$, the sequence is uniformly integrable.

On a probability space, [[modes-of-convergence-and-limit-theorems|Vitali's convergence theorem]] characterizes convergence in $L^1$. Suppose the integrable random variables $X_n$ converge in probability to $X$. Then $X_n$ converges to $X$ in $L^1$ if and only if the sequence is uniformly integrable.

Must the absolute values of a uniformly integrable sequence have a common integrable bound? Return to the sequence of rectangles on the right. Keep only those with indices $n=2^k$ for $k\ge1$. Leave each base unchanged and divide the corresponding height by $k$ to obtain

$$
z_k=\frac{v_{2^k}}k\qquad(k\ge1).
$$

Since $\mathbb E|z_k|=1/k$, the sequence converges to zero in $L^1$ and hence in probability. By Vitali's theorem it is uniformly integrable. Yet $z_k$ has constant value $2^k/k$ on the interval $I_k$ introduced above, so

$$
\int_{I_k}z_k\,\mathrm dx=\frac1{2k}.
$$

These intervals are disjoint and $\sum_{k\ge1}1/(2k)$ diverges, ruling out an integrable common upper bound.

For a uniformly integrable [[martingale]] that converges almost surely, the $L^1$ convergence given by Vitali's theorem lets us pass to the limit inside a conditional expectation.

## Connections

**Differentiation under the integral sign.** Let $I$ be an open interval containing $t_0$. Suppose the real-valued function $f(t,x)$ is integrable in $x$ for each $t\in I$. Set

$$
F(t)=\int_X f(t,x)\,\mathrm d\mu(x).
$$

For $h\ne0$ with $t_0+h\in I$, set

$$
q_h(x)=\frac{f(t_0+h,x)-f(t_0,x)}{h}.
$$

By linearity of the integral,

$$
\frac{F(t_0+h)-F(t_0)}{h}=\int_X q_h\,\mathrm d\mu.
$$

To pass to the limit under the integral by dominated convergence, we seek an integrable bound for $|q_h|$ independent of $h$.

Choose a compact interval $J\subset I$ with $t_0$ in its interior. Suppose there are a measurable null set $N$ and a nonnegative integrable function $g$ such that for every $x\notin N$, the function $t\mapsto f(t,x)$ is differentiable throughout $I$ and satisfies

$$
|\partial_t f(t,x)|\le g(x)\qquad(t\in J).
$$

Fix $x\notin N$. For $h\ne0$ with $t_0+h\in J$, the mean value theorem gives a point $\xi$ between $t_0$ and $t_0+h$ such that

$$
q_h(x)=\partial_t f(\xi,x).
$$

The point $\xi$ may depend on $x$ and $h$, but it lies in $J$. For every $x$ outside the same null set $N$, the derivative bound holds throughout $J$, so $|q_h(x)|\le g(x)$.

Take any sequence of nonzero increments $h_j\to0$. Then $t_0+h_j\in J$ for all sufficiently large $j$. Setting the difference quotients $q_{h_j}$ to zero on $N$ leaves their integrals unchanged. Extend $\partial_t f(t_0,\cdot)$ by zero on $N$. It is now the pointwise limit of the measurable difference quotients and is therefore measurable.

By dominated convergence, the difference quotients of $F$ have the same limit along every such sequence. Thus $F$ is differentiable at $t_0$ and

$$
F'(t_0)=\int_X\partial_t f(t_0,x)\,\mathrm d\mu(x).
$$

## Supplements

### Proof of the Riesz–Fischer theorem

Let $1\le p<\infty$ and let $(f_n)$ be a Cauchy sequence in $L^p(\mu)$. Choose measurable representatives. By the Cauchy property, we can pick strictly increasing indices $n_k$ so that any two terms with indices at least $n_k$ are within $2^{-k}$ of one another. In particular,

$$
\|f_{n_{k+1}}-f_{n_k}\|_p\le 2^{-k}
\quad(k\ge1).
$$

Put

$$
G_m=\sum_{k=1}^m|f_{n_{k+1}}-f_{n_k}|.
$$

The triangle inequality gives $\|G_m\|_p\le\sum_{k=1}^m2^{-k}\le1$. The sums $G_m$ increase to a limit $G$ because the summands are nonnegative. Monotone convergence applied to $G_m^p$ yields

$$
\int G^p=\lim_{m\to\infty}\int G_m^p\le1.
$$

Thus $G$ is finite almost everywhere. At each such point the successive differences of the subsequence form an absolutely convergent series. Since

$$
f_{n_{m+1}}=f_{n_1}+\sum_{k=1}^m(f_{n_{k+1}}-f_{n_k}),
$$

the subsequence has a pointwise limit $f$ wherever $G$ is finite. Setting $f=0$ on the measurable null set $\{G=\infty\}$ gives a measurable function. The bound $|f|\le|f_{n_1}|+G$ almost everywhere gives $f\in L^p$.

Set $G_0=0$. Where $G$ is finite, the absolute differences from the $k$th term of the subsequence onward sum to $G-G_{k-1}$, so

$$
|f_{n_k}-f|\le G-G_{k-1}\le G.
$$

Thus $|f_{n_k}-f|^p\le G^p$ almost everywhere. Dominated convergence gives $\|f_{n_k}-f\|_p\to0$. For the full sequence, the triangle inequality gives

$$
\|f_n-f\|_p\le
\|f_n-f_{n_k}\|_p+\|f_{n_k}-f\|_p.
$$

Given $\varepsilon>0$, the Cauchy property makes the first term on the right less than $\varepsilon/2$ whenever both $n$ and $n_k$ are sufficiently large. Fix $k$ large enough that the second term is also less than $\varepsilon/2$. Then $\|f_n-f\|_p<\varepsilon$ for all sufficiently large $n$. This proves the Riesz–Fischer theorem for $1\le p<\infty$.

### Martingale limits and conditional expectation

Let $(X_n)_{n\ge0}$ be a uniformly integrable martingale with respect to a filtration $(\mathcal F_n)$, and suppose it converges almost surely to $X_\infty$. Almost sure convergence implies convergence in probability, so [[modes-of-convergence-and-limit-theorems|Vitali's convergence theorem]] gives convergence to $X_\infty$ in $L^1$.

Fix $n$. For $m\ge n$, the martingale property gives $X_n=\mathbb E[X_m\mid\mathcal F_n]$ almost surely. To pass to the limit as $m\to\infty$, apply linearity and the $L^1$ contraction property of [[conditional-expectation|conditional expectation]] to the difference $X_m-X_\infty$. This gives

$$
\begin{aligned}
&\|X_n-\mathbb E[X_\infty\mid\mathcal F_n]\|_1\\
&\quad=\|\mathbb E[X_m-X_\infty\mid\mathcal F_n]\|_1\\
&\quad\le\|X_m-X_\infty\|_1\to0.
\end{aligned}
$$

The left side is independent of $m$. Hence for each $n$,

$$
X_n=\mathbb E[X_\infty\mid\mathcal F_n]
\quad\text{a.s.}
$$

# 图源 / Figure sources

```tikz fig-1
\begin{tikzpicture}[>=Stealth, every node/.style={font=\Large,inner sep=2pt}]
  \definecolor{sea}{HTML}{176455}
  \definecolor{rust}{HTML}{92351D}
  \node[sea] at (1.5,6.18) {$u_n$};
  \node[rust] at (5.72,6.18) {$v_n$};
  \foreach \n/\y/\w/\d in {1/4.95/3/1,2/2.75/1.5/{1/2},4/0/.75/{1/4}}{
    \node[left] at (-0.52,\y+0.23) {$n=\n$};
    \begin{scope}[yshift=\y cm]
      \foreach \x/\h/\col in {0/1/sea,4.22/\n/rust}{
        \begin{scope}[xshift=\x cm]
          \fill[\col!14] (0,0) rectangle (\w,{.47*\h});
          \draw[->,black!65] (0,0) -- (3.36,0);
          \draw[->,black!65] (0,0) -- (0,{.47*\n+.33});
          \draw[black!55] (3,0) -- +(0,-.065);
          \draw[\col,line width=1pt] (0,{.47*\h}) node[left] {$\h$} -- (\w,{.47*\h});
          \draw[dashed,\col] (\w,{.47*\h}) -- (\w,0);
          \draw[\col,thick] (0,0) -- (\w,0);
          \node[below] at (\w,-.04) {$\d$};
          \ifnum\n>1 \node[below] at (3,-.04) {$1$};\fi
        \end{scope}
      }
    \end{scope}
  }
\end{tikzpicture}
```
