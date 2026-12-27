+++
order = 10
catalog_order = 472
related = ["measure-and-caratheodory-extension", "lebesgue-measure", "signed-measure-and-hahn-jordan-decomposition", "pushforward-measure-and-distribution", "conditional-expectation", "filtration-and-stopping-time", "martingale", "brownian-motion", "girsanov-theorem", "risk-neutral-measure"]
keywords = [
  "Radon–Nikodym 导数", "Radon-Nikodym 定理", "Radon-Nikodym 导数", "RN 导数",
  "Radon–Nikodym derivative", "Radon-Nikodym theorem", "Radon-Nikodym derivative", "RN derivative",
  "Lebesgue 分解定理", "Lebesgue decomposition theorem", "Radon–Nikodym–Lebesgue 定理",
  "绝对连续测度", "奇异测度", "互相奇异", "等价测度", "密度函数", "换测度公式", "密度过程",
  "absolute continuity", "singular measure", "equivalent measures", "change of measure", "density process",
  "Cantor 分布", "Cantor 阶梯", "Cantor 函数", "奇异连续分布", "奇异连续测度", "Cantor distribution",
  "Cantor staircase", "Cantor function", "singular continuous measure", "singular continuous distribution",
]
passages = [
  { url = "/notes/from-beta-to-conditional-expectation/#radon-nikodym", order = 6 },
  { url = "/learning/stochastic.pdf#page=31", order = 91 },
  { url = "/learning/stochastic.pdf#page=32", order = 92 },
  { url = "/learning/stochastic.pdf#page=33", order = 92 },
  { url = "/learning/stochastic.pdf#page=34", order = 93 },
  { url = "/learning/stochastic.pdf#page=35", order = 93 },
  { url = "/learning/stochastic.pdf#page=52", order = 103, example = true },
  { url = "/learning/stochastic.pdf#page=63", order = 105, example = true },
  { url = "/learning/stochastic.pdf#page=118", order = 123, example = true },
  { url = "/learning/stochastic.pdf#page=119", order = 123, example = true },
  { url = "/learning/stochastic.pdf#page=135", order = 126, example = true },
  { url = "/learning/stochastic.pdf#page=136", order = 126, example = true },
]

[[sources]]
collection = "notes"
url = "/learning/stochastic.pdf#page=31"
zh = "随机过程与金融市场 PDF · 定义 1.50（互相奇异和绝对连续）"
en = "Stochastic Processes and Financial Markets PDF · Definition 1.50 (mutual singularity and absolute continuity)"

[[sources]]
collection = "notes"
url = "/learning/stochastic.pdf#page=32"
zh = "随机过程与金融市场 PDF · 定理 1.51（Radon–Nikodym 定理）"
en = "Stochastic Processes and Financial Markets PDF · Theorem 1.51 (Radon–Nikodym theorem)"

[[sources]]
collection = "notes"
url = "/learning/stochastic.pdf#page=33"
zh = "随机过程与金融市场 PDF · 定理 1.51 的证明（唯一性和 σ-有限情形）"
en = "Stochastic Processes and Financial Markets PDF · Proof of Theorem 1.51 (uniqueness and the σ-finite case)"

[[sources]]
collection = "notes"
url = "/learning/stochastic.pdf#page=34"
zh = "随机过程与金融市场 PDF · 换测度公式、定理 1.52（Lebesgue 分解）"
en = "Stochastic Processes and Financial Markets PDF · Change of measure and Theorem 1.52 (Lebesgue decomposition)"

[[sources]]
collection = "notes"
url = "/learning/stochastic.pdf#page=35"
zh = "随机过程与金融市场 PDF · 定理 1.52 的证明（限制在零测集及其补集上）"
en = "Stochastic Processes and Financial Markets PDF · Proof of Theorem 1.52 (restriction to a null set and its complement)"

[[sources]]
collection = "notes"
url = "/learning/stochastic.pdf#page=52"
zh = "随机过程与金融市场 PDF · 定义 2.21、例 2.22（概率密度与均匀分布）"
en = "Stochastic Processes and Financial Markets PDF · Definition 2.21 and Example 2.22 (probability densities and the uniform distribution)"

[[sources]]
collection = "notes"
url = "/learning/stochastic.pdf#page=63"
zh = "随机过程与金融市场 PDF · 定理 2.44（用密度构造条件期望）"
en = "Stochastic Processes and Financial Markets PDF · Theorem 2.44 (conditional expectation as a density)"

[[sources]]
collection = "notes"
url = "/learning/stochastic.pdf#page=118"
zh = "随机过程与金融市场 PDF · 定理 4.26（一维 Girsanov 定理的鞅条件）"
en = "Stochastic Processes and Financial Markets PDF · Theorem 4.26 (martingale hypothesis in Girsanov’s theorem)"

[[sources]]
collection = "notes"
url = "/learning/stochastic.pdf#page=119"
zh = "随机过程与金融市场 PDF · 定理 4.26 后的讨论（中间时刻的密度）"
en = "Stochastic Processes and Financial Markets PDF · Discussion after Theorem 4.26 (density at intermediate times)"

[[sources]]
collection = "notes"
url = "/learning/stochastic.pdf#page=135"
zh = "随机过程与金融市场 PDF · 例 5.12（无股息股票在原测度下的价格方程）"
en = "Stochastic Processes and Financial Markets PDF · Example 5.12 (a non-dividend-paying stock under the original measure)"

[[sources]]
collection = "notes"
url = "/learning/stochastic.pdf#page=136"
zh = "随机过程与金融市场 PDF · 例 5.12（以现金账户为计价资产）"
en = "Stochastic Processes and Financial Markets PDF · Example 5.12 (money market account as numeraire)"

[[references]]
author = "John K. Hunter"
title = "Measure Theory, Chapter 6. Differentiation"
url = "https://www.math.ucdavis.edu/~hunter/measure_theory/measure_notes_ch6.pdf"
lang = "en"
locators = [{ locator = "Proof of Proposition 6.25", page = 12 }, { locator = "Theorem 6.27", page = 13 }, { locator = "Example 6.28", page = 15 }]

[[references]]
author = "Helmut Prodinger, summary by Julien Clément"
title = "Some Properties of the Cantor Distribution"
url = "https://algo.inria.fr/seminars/sem96-97/prodinger.pdf"
lang = "en"
locators = [{ locator = "§1.1, Random series", page = 1 }]

[[references]]
author = "Ramon van Handel"
title = "Stochastic Calculus, Filtering, and Stochastic Control"
url = "https://web.math.princeton.edu/~rvan/acm217/ACM217.pdf"
lang = "en"
locators = [{ locator = "Lemma 7.1.3", page = 178 }, { locator = "Proof of Lemma 7.1.3", page = 179 }]
+++

# Radon–Nikodym 定理与 Lebesgue 分解

在 $[0,1]$ 上均匀地取一个数，恰好取到中点的概率是零。现在换一种取法，以 $1/3$ 的概率直接取中点，以 $2/3$ 的概率仍在 $[0,1]$ 上均匀取数。这样得到的分布关于长度测度还有密度吗？

记这个分布为 $\nu$，用 $\lambda$ 表示 $[0,1]$ 的 Borel 集上的 [[lebesgue-measure|Lebesgue 测度]]，也就是长度测度。若有这样的密度，就存在一个非负可测函数 $h$，使得对每个 Borel 集 $A\subseteq[0,1]$ 都有

$$
\nu(A)=\int_A h\,\mathrm d\lambda.
$$

取 $A=\{1/2\}$。由于均匀取数时取到中点的概率为零，左边只有直接取中点的那一项，等于 $1/3$。右边却一定是零，因为 $\lambda(A)=0$。因此 $\nu$ 关于 $\lambda$ 没有密度。

若把长度换成一般的测度 $\mu$，同样的检验就适用于每个 $\mu$-零测集。凡是关于 $\mu$ 有密度的测度 $\nu$，都在这些集合上取零。**Radon–Nikodym 定理**说明，当两个测度都 $\sigma$-有限时，这个必要条件也充分。

回到开头的例子，把 $\nu$ 按两种取法分开。均匀取数对应的部分是 $(2/3)\lambda$，它关于 $\lambda$ 的密度是常数 $2/3$。剩下的 $1/3$ 概率集中在长度为零的单点集 $\{1/2\}$ 上。**Lebesgue 分解定理**说明，在同样的 $\sigma$-有限假设下，总能把 $\nu$ 分成关于 $\mu$ 有密度的部分和集中在某个 $\mu$-零测集上的部分。

## 陈述

设 $\mu,\nu$ 是可测空间 $(X,\mathcal F)$ 上的非负测度。若对每个 $A\in\mathcal F$ 都有

$$
\mu(A)=0\ \Longrightarrow\ \nu(A)=0,
$$

就称 $\nu$ 关于 $\mu$ **绝对连续**，记作 $\nu\ll\mu$。若 $\mu,\nu$ 有相同的零测集，则称它们**等价**，记作 $\mu\sim\nu$。

若 $\nu$ 集中在某个 $\mu$-零测集 $S$ 上，即存在 $S\in\mathcal F$ 使

$$
\mu(S)=0,\qquad \nu(X\setminus S)=0,
$$

就称 $\nu,\mu$ **互相奇异**，记作 $\nu\perp\mu$。

以下两个定理都假设 $\mu$ 和 $\nu$ 是 $\sigma$-有限测度。也就是说，对这两个测度中的每一个，都能用可数个测度有限的可测集覆盖 $X$。

**Radon–Nikodym 定理.** 若 $\nu\ll\mu$，则存在非负可测函数 $h$，使得对每个 $A\in\mathcal F$ 都有

$$
\nu(A)=\int_A h\,\mathrm d\mu.
$$

称 $h$ 为 $\nu$ 关于 $\mu$ 的**密度**或 **Radon–Nikodym 导数**，记作

$$
h=\frac{\mathrm d\nu}{\mathrm d\mu}.
$$

这样的 $h$ 在 $\mu$ 意义下几乎处处有限，任意两个版本都 $\mu$-几乎处处相等。

**Lebesgue 分解定理.** 无论 $\nu$ 是否关于 $\mu$ 绝对连续，都存在唯一一对非负测度 $\nu_{\mathrm{ac}},\nu_{\mathrm{s}}$，满足

$$
\begin{gathered}
\nu=\nu_{\mathrm{ac}}+\nu_{\mathrm{s}},\\
\nu_{\mathrm{ac}}\ll\mu,\qquad
\nu_{\mathrm{s}}\perp\mu.
\end{gathered}
$$

它们分别称为 $\nu$ 关于 $\mu$ 的**绝对连续部分**和**奇异部分**。由于 $\nu_{\mathrm{ac}}\le\nu$，每个 $\nu$-测度有限的集合也有有限的 $\nu_{\mathrm{ac}}$-测度。用同一族可测集覆盖 $X$，可知 $\nu_{\mathrm{ac}}$ 也是 $\sigma$-有限的。对它应用 Radon–Nikodym 定理，便得到

$$
\begin{aligned}
\nu(A)&=\int_A h\,\mathrm d\mu+\nu_{\mathrm{s}}(A),\\
h&=\frac{\mathrm d\nu_{\mathrm{ac}}}{\mathrm d\mu}.
\end{aligned}
$$

## 例子

**均匀分布与点质量.** 在 $[0,1]$ 的 Borel 集上，记长度测度为 $\lambda$。设我们以 $1/3$ 的概率直接取中点 $a=1/2$，其余时候在 $[0,1]$ 上均匀取数。记 $\delta_a$ 为集中在 $a$ 的单位点质量。两种取法合在一起，所得的分布为

$$
\nu=\frac23\lambda+\frac13\delta_a.
$$

在[[pushforward-measure-and-distribution|分布函数]] $F(x)=\nu([0,x])$ 里，怎样认出这两项？让区间 $[0,x]$ 的右端点从 $0$ 移到 $1$。均匀取数这一项与区间长度成正比，直接取中点的那一项要到 $x=a$ 时才加进来。因此对 $0\le x\le 1$ 有

$$
F(x)=\frac23 x+\frac13\mathbf1_{\{x\ge a\}}.
$$

![分布函数从原点沿直线增加，到中点时从三分之一跳到三分之二，再沿同样斜率的直线增加到一。中点处下端是空心点，上端是实心点。](#fig-1)
*当右端点到达中点时，区间已包含中点。实心点给出函数值，空心点给出左极限。两点的高度差等于中点的概率。*

以 $\lambda$ 为参照，$\nu$ 的绝对连续部分是 $(2/3)\lambda$，奇异部分是集中在中点的 $(1/3)\delta_a$。前者的密度可以取常数 $2/3$。由于 $\lambda(\{a\})=0$，即使改变这个密度在 $a$ 处的值，对任何 Borel 集的积分也不变。

现在保持 $\nu$ 不变，改用 $\rho=\lambda+\delta_a$ 作参照。整个分布关于 $\rho$ 有密度吗？如果有，这个密度在中点的值还可以任意改吗？

由于 $\rho(\{a\})=1$，密度在 $\{a\}$ 上的积分就等于它在 $a$ 处的值。这个值只能是 $\nu(\{a\})=1/3$。令

$$
k(x)=\begin{cases}
2/3,&x\ne a,\\
1/3,&x=a,
\end{cases}
$$

则对任意 Borel 集 $A$ 都有

$$
\begin{aligned}
\int_A k\,\mathrm d\rho
&=\frac23\lambda(A)+\frac13\delta_a(A)\\
&=\nu(A).
\end{aligned}
$$

这次整个分布 $\nu$ 都有关于 $\rho$ 的密度，奇异部分为零。

**Cantor 分布.** 把参照测度换回 Lebesgue 测度。如果每个单点的概率都为零，分布就一定有密度吗？

从 $C_0=[0,1]$ 开始，第一步删去中间的开区间 $(1/3,2/3)$。此后每一步都把上一步留下的每个闭区间三等分，删去中间一段的内部，留下左右两个闭区间。记第 $n$ 步剩下的闭区间之并为 $C_n$。这些集合的交集 $C=\bigcap_n C_n$ 就是 Cantor 集。

怎样在 $C$ 中随机取一个点？从 $[0,1]$ 开始，每次删去当前区间的中间三分之一（保留端点）后，抛一枚公平硬币，正面选左段，反面选右段。下一步只在选中的闭区间里重复这个过程，各次抛掷相互独立。选出的闭区间逐层嵌套，长度趋于零，交集恰好是一个点。

第 $n$ 步所选区间的左端点只依赖前 $n$ 次抛掷的结果，因而是随机变量。这列左端点收敛到交集中的那个点，所以这个点也是随机变量。它的分布 $\mu_C$ 称为 **Cantor 分布**。

![从整段区间开始，前三步各剩二、四、八个等长的闭区间。粗线依次标出左段、左段的右段、再从中选出的左段。右栏给出随机点落在每行粗线段内的概率，从上到下为一、二分之一、四分之一和八分之一。](#fig-2)
*粗线标出依次选左、右、左得到的区间 $I_n$。$C_n$ 中的每一段都对应前 $n$ 次抛掷的一种结果。由于硬币公平且各次抛掷独立，随机点落在指定一段内的概率为 $2^{-n}$。*

$C_n$ 由 $2^n$ 个互不相交的闭区间组成，每段长 $3^{-n}$。把各段的长度和概率分别相加，得到

$$
\lambda(C_n)=(2/3)^n,\qquad \mu_C(C_n)=1.
$$

两个测度在 $[0,1]$ 上都有限，而 $C_n\downarrow C$。由测度的从上连续性可知 $\lambda(C)=0$，$\mu_C(C)=1$。所以 $\mu_C\perp\lambda$，它不可能有关于 $\lambda$ 的密度。

再看单点的概率。若 $x\notin C$，由 $\mu_C(C)=1$ 就知道取到 $x$ 的概率为零。若 $x\in C$，则在第 $n$ 步，$x$ 只属于一个剩余区间 $I_n(x)$，因此

$$
0\le\mu_C(\{x\})\le\mu_C(I_n(x))=2^{-n}.
$$

令 $n\to\infty$，就得到 $\mu_C(\{x\})=0$。

相应的分布函数 $F_C(x)=\mu_C([0,x])$ 称为 **Cantor 函数**或 **Cantor 阶梯**。分布函数在一点的跳跃大小等于该点的概率。这里每个单点的概率都是零，所以 $F_C$ 连续。随机点不会落入删去的开区间，因此 $F_C$ 在每个这样的区间上都保持常数。像这样与 Lebesgue 测度互相奇异而分布函数连续的分布称为**奇异连续分布**。

**参照测度的 $\sigma$-有限性.** 上例中，Cantor 集的长度为零，概率却为 $1$，所以 $\mu_C\ll\lambda$ 不成立。若 $\nu\ll\mu$ 已经成立，能否去掉参照测度 $\mu$ 的 $\sigma$-有限性假设？

在 $[0,1]$ 的 Borel 集上取计数测度 $\#$ 作参照，考察长度测度 $\lambda$ 关于它是否有密度。只有空集的计数测度为零，所以 $\lambda\ll\#$。但计数测度有限的集合只含有限多个点，可数个这样的集合不能覆盖 $[0,1]$。

假如 $\lambda$ 关于 $\#$ 有密度 $h$，对每个 $x\in[0,1]$ 都会有

$$
h(x)=\int_{\{x\}}h\,\mathrm d\#
=\lambda(\{x\})=0.
$$

这样一来，$h$ 在整个区间上的积分也只能是零，与 $\lambda([0,1])=1$ 矛盾。

## 性质

**等价刻画（绝对连续）.** 设 $\mu,\nu$ 都是 $\sigma$-有限测度。若 $\nu\ll\mu$，则 $\nu=\nu+0$ 已经给出一组 Lebesgue 分解。由唯一性，$\nu_{\mathrm{s}}=0$。反过来，奇异部分为零就有 $\nu=\nu_{\mathrm{ac}}\ll\mu$。

**换测度公式.** 设 $\mu,\nu$ 是 $\sigma$-有限测度，$\nu\ll\mu$，取 $h=\mathrm d\nu/\mathrm d\mu$。密度的定义给出每个可测集的测度。要换算一般函数的积分，只要把被积函数乘以这个密度。对非负可测函数或 $\nu$-可积函数 $g$，有

$$
\int_X g\,\mathrm d\nu
=\int_X gh\,\mathrm d\mu.
$$

当 $g=\mathbf1_A$ 时，这就是密度的定义。由线性性可得非负简单函数的情形，再用[[convergence-theorems-of-integration|单调收敛定理]]推广到非负可测函数。若 $g$ 可积，先把公式用在 $|g|$ 上，就知道 $gh$ 关于 $\mu$ 可积，实值情形下可把正、负部的积分相减。复值情形分别考察实部和虚部即可。

**链式法则.** 设 $\mu,\nu,\eta$ 都是 $\sigma$-有限测度，$\eta\ll\nu\ll\mu$。取处处有限的密度 $h=\mathrm d\nu/\mathrm d\mu$ 和 $k=\mathrm d\eta/\mathrm d\nu$。对每个可测集 $A$，把换测度公式用在 $\mathbf1_A k$ 上，得到

$$
\eta(A)=\int_A k\,\mathrm d\nu
=\int_A kh\,\mathrm d\mu.
$$

因此 $kh$ 是 $\eta$ 关于 $\mu$ 的密度。由密度的唯一性，$\mu$-几乎处处有

$$
\frac{\mathrm d\eta}{\mathrm d\mu}
=\frac{\mathrm d\eta}{\mathrm d\nu}
 \frac{\mathrm d\nu}{\mathrm d\mu}.
$$

这里 $k$ 只在 $\nu$ 意义下几乎处处唯一。换一个版本，乘积 $kh$ 会不会在某个 $\mu$-测度为正的集合上发生变化？两个版本只可能在某个 $\nu$-零测集 $N$ 上不同。这个集合的 $\mu$-测度未必是零，但

$$
\int_N h\,\mathrm d\mu=\nu(N)=0.
$$

由于 $h$ 非负，它在 $N$ 上 $\mu$-几乎处处为零，所以乘积仍然 $\mu$-几乎处处不变。

若 $\nu\sim\mu$，则 $\nu(\{h=0\})=0$ 蕴含 $\mu(\{h=0\})=0$。在链式法则中令 $\eta=\mu$，左边就是 $1$，于是 $\mu$-几乎处处有

$$
\frac{\mathrm d\mu}{\mathrm d\nu}
=\frac1h.
$$

**有限符号测度.** 若 $\nu$ 是有限符号测度，绝对连续或互相奇异是指它的全变差测度 $|\nu|$ 与 $\mu$ 有相应的关系。设 $\mu$ 是 $\sigma$-有限测度，对 $\nu$ 的 [[signed-measure-and-hahn-jordan-decomposition|Jordan 分解]]中的正部、负部分别作 Lebesgue 分解。

两个绝对连续部分的差记为 $\nu_{\mathrm{ac}}$。这两部分都是有限测度，因而密度都关于 $\mu$ 可积。各取一个处处有限的版本，两者之差就是 $\nu_{\mathrm{ac}}$ 关于 $\mu$ 的密度，属于 $L^1(\mu)$。两个奇异部分的差 $\nu_{\mathrm{s}}$ 则集中在相应的两个 $\mu$-零测集的并上。

**等价刻画（小集合上的估计）.** 对任意非负测度 $\mu$ 和有限符号测度 $\nu$，$\nu\ll\mu$ 当且仅当对每个 $\varepsilon>0$，存在 $\delta>0$，使每个可测集 $A$ 都满足

$$
\mu(A)<\delta\ \Longrightarrow\
|\nu|(A)<\varepsilon.
$$

这里要求 $\nu$ 有限。若在 $(0,1]$ 上取 $\mathrm d\nu=x^{-1}\,\mathrm dx$，则 $\nu$ 关于长度测度 $\lambda$ 绝对连续。但对 $A_n=(0,1/n]$，有

$$
\begin{aligned}
\lambda(A_n)&=1/n,\\
\nu(A_n)&=\int_0^{1/n}\frac{\mathrm dx}{x}=\infty.
\end{aligned}
$$

这些区间的长度趋于零，$\nu(A_n)$ 却始终是无穷大。

## 关联

**条件期望.** 设 $Y$ 是概率空间 $(\Omega,\mathcal F,P)$ 上的可积实随机变量，$\mathcal G$ 是 $\mathcal F$ 的子 $\sigma$-代数。只考虑 $\mathcal G$ 中的事件，在 $(\Omega,\mathcal G)$ 上定义有限符号测度

$$
\nu_Y(G)=\int_G Y\,\mathrm dP.
$$

若 $P(G)=0$，则 $Y$ 在 $G$ 的每个 $\mathcal G$-可测子集上的积分都为零，因而 $|\nu_Y|(G)=0$。这就说明 $\nu_Y\ll P|_{\mathcal G}$。为什么要把测度限制到 $\mathcal G$ 上？如果在整个 $\mathcal F$ 上作同样的构造，密度就可以取 $Y$ 本身。限制到 $\mathcal G$ 后，对有限符号测度 $\nu_Y$ 应用 Radon–Nikodym 定理，得到的密度

$$
M=\frac{\mathrm d\nu_Y}{\mathrm d(P|_{\mathcal G})}
$$

必须是 $\mathcal G$-可测的。它可积，且在每个 $G\in\mathcal G$ 上与 $Y$ 的积分相等。因此 $M$ 是[[conditional-expectation|条件期望]] $\mathbb E_P[Y\mid\mathcal G]$ 的一个版本。

**不同时刻的密度.** 设 $0<T<\infty$，$(\mathcal F_t)_{0\le t\le T}$ 是[[filtration-and-stopping-time|滤流]]，也称滤过。在 $(\Omega,\mathcal F_T,P)$ 上取可积随机变量 $Z_T$。假设 $Z_T>0$ 几乎必然成立，且 $\mathbb E_P[Z_T]=1$。令 $\mathrm dQ=Z_T\,\mathrm dP$，就得到与 $P$ 等价的概率测度 $Q$。

固定 $t\in[0,T]$。若只考虑 $\mathcal F_t$ 中的事件，还能直接用 $Z_T$ 作密度吗？记 $P_t,Q_t$ 为 $P,Q$ 在 $\mathcal F_t$ 上的限制。对每个 $G\in\mathcal F_t$ 都有

$$
Q_t(G)=\int_G Z_T\,\mathrm dP.
$$

这个积分虽然给出了 $Q_t(G)$，但 $Z_T$ 未必是 $\mathcal F_t$-可测的。要找 $Q_t$ 关于 $P_t$ 的密度，可以像刚才那样取条件期望，令

$$
Z_t=\mathbb E_P[Z_T\mid\mathcal F_t].
$$

这样，每个 $G\in\mathcal F_t$ 上的积分都不变，而 $Z_t$ 是 $\mathcal F_t$-可测的。因此 $Z_t$ 是 $\mathrm dQ_t/\mathrm dP_t$ 的一个版本。由于 $Q_t\sim P_t$，对每个固定的 $t$，$Z_t>0$ 几乎必然成立。

称 $(Z_t)_{0\le t\le T}$ 为**密度过程**。对 $0\le s\le t\le T$，由条件期望的塔性质，

$$
\begin{aligned}
\mathbb E_P[Z_t\mid\mathcal F_s]
&=\mathbb E_P[Z_T\mid\mathcal F_s]\\
&=Z_s.
\end{aligned}
$$

因此密度过程是 $P$ 下的[[martingale|鞅]]。

**换测度下的 Bayes 公式.** 给定 $Y\in L^1(Q)$，怎样用 $P$ 下的条件期望来计算 $\mathbb E_Q[Y\mid\mathcal F_t]$？换测度时，乘在 $Y$ 上的密度与乘在它的条件期望上的密度有什么不同？

![交换方块的上边和下边分别从 Q 和 Q_t 下的可积函数空间出发，乘以终值密度和时刻 t 的密度，到达 P 和 P_t 下的可积函数空间。两条竖直箭头分别是在 Q 和 P 下关于时刻 t 取条件期望。](#fig-3)
*两条路径都把 $Y$ 送到 $L^1(P_t)$ 中的同一个元素。$Y$ 可能用到时刻 $t$ 以后的信息。先在 $Q$ 下取条件期望，所得的函数就只用到时刻 $t$ 已有的信息，因而可以用 $Z_t$ 换测度。*

令 $U=\mathbb E_Q[Y\mid\mathcal F_t]$。由换测度公式，$Z_tU$ 和 $Z_TY$ 都关于 $P$ 可积。在 $G\in\mathcal F_t$ 上对 $U$ 积分时，只需用到限制测度。由条件期望的定义，可以在 $Q$ 下的积分中把 $U$ 换回 $Y$。由于 $Y$ 未必是 $\mathcal F_t$-可测的，这时用终值密度 $Z_T$ 换测度。于是

$$
\begin{aligned}
\int_G Z_t U\,\mathrm dP
&=\int_G U\,\mathrm dQ\\
&=\int_G Y\,\mathrm dQ\\
&=\int_G Z_TY\,\mathrm dP.
\end{aligned}
$$

由于 $Z_tU$ 是 $\mathcal F_t$-可测的，上式表明它是 $\mathbb E_P[Z_TY\mid\mathcal F_t]$ 的一个版本。又因 $Z_t$ 几乎必然为正，且 $P$ 与 $Q$ 等价，除以 $Z_t$ 就得到在两个测度下都几乎必然成立的等式

$$
\mathbb E_Q[Y\mid\mathcal F_t]
=\frac{\mathbb E_P[Z_TY\mid\mathcal F_t]}{Z_t}.
$$

**风险中性测度.** 与 $P$ 等价的概率测度就一定是[[risk-neutral-measure|风险中性测度]]吗？在无股息的 Black–Scholes 模型中，若以现金账户 $B_t=e^{rt}$ 为计价资产，还要求贴现股价 $D_t=S_t/B_t$ 在新测度下是鞅。

先试试恒等于 $1$ 的密度。这时测度仍是 $P$。设利率 $r$、股价的相对漂移率 $b$ 和波动率 $\sigma>0$ 都是常数，初始股价 $S_0>0$ 给定。设 $W$ 是 $P$ 下关于滤流 $(\mathcal F_t)$ 的标准 [[brownian-motion|Brown 运动]]。在有限期限 $[0,T]$ 上，模型给出

$$
D_t
=S_0 e^{(b-r)t}e^{\sigma W_t-\sigma^2t/2}.
$$

当 $t>0$ 时，$W_t$ 服从均值为零、方差为 $t$ 的正态分布，所以 $\mathbb E_P[e^{\sigma W_t}]=e^{\sigma^2t/2}$。于是

$$
\mathbb E_P[D_t]=S_0e^{(b-r)t}.
$$

若 $b\ne r$，贴现股价的期望随时间变化，因而 $D$ 不是 $P$ 下的鞅。要把股价的相对漂移率从 $b$ 调整为 $r$，令 $\theta=(b-r)/\sigma$，取终值密度

$$
Z_T=\exp(-\theta W_T-\theta^2T/2).
$$

这里 $Z_T$ 恒为正，且由正态分布的指数矩公式可知 $\mathbb E_P[Z_T]=1$。因此 $\mathrm dQ=Z_T\,\mathrm dP$ 定义了与 $P$ 等价的概率测度 $Q$。

要算时刻 $t$ 的密度，把 $W_T$ 写成 $W_t+(W_T-W_t)$。当 $t<T$ 时，增量 $W_T-W_t$ 独立于 $\mathcal F_t$，且服从 $N(0,T-t)$。给定 $\mathcal F_t$ 后，对增量仍可用同一指数矩公式，得到

$$
\begin{aligned}
Z_t&=\mathbb E_P[Z_T\mid\mathcal F_t]\\
   &=\exp(-\theta W_t-\theta^2t/2).
\end{aligned}
$$

因此这个指数过程就是 $Q$ 关于 $P$ 的密度过程，满足 [[girsanov-theorem|Girsanov 定理]]所要求的鞅条件。由该定理，$W_t^Q=W_t+\theta t$ 是 $Q$ 下关于同一滤流的标准 Brown 运动。由于 $b-r=\sigma\theta$，把 $W_t=W_t^Q-\theta t$ 代入贴现股价的公式，便得到

$$
D_t=S_0\exp(\sigma W_t^Q-\sigma^2t/2).
$$

由正态分布的指数矩公式，$\mathbb E_Q[D_t]=S_0<\infty$。要验证鞅性质，再取 $0\le s<t\le T$。比值 $D_t/D_s$ 只依赖增量 $W_t^Q-W_s^Q$。在 $Q$ 下，这个增量独立于 $\mathcal F_s$，且服从 $N(0,t-s)$。对这个增量用同一公式可得

$$
\mathbb E_Q[D_t/D_s\mid\mathcal F_s]=1.
$$

由于 $D_s$ 是 $\mathcal F_s$-可测的，$\mathbb E_Q[D_t\mid\mathcal F_s]=D_s$。因此贴现股价在 $Q$ 下是鞅，$Q$ 是这个模型中的一个风险中性测度。

## 补充

### 密度与分解的证明

**密度的存在与唯一性.** 先设 $\mu,\nu$ 有限且 $\nu\ll\mu$。考虑所有非负可测函数 $h$，要求对每个可测集 $A$ 都有 $\int_A h\,\mathrm d\mu\le\nu(A)$。《[[signed-measure-and-hahn-jordan-decomposition|符号测度与 Hahn–Jordan 分解]]》的补充“用正集构造密度”证明了在这些函数中可以取到总积分最大的一个，而且这个 $h$ 满足

$$
\int_A h\,\mathrm d\mu=\nu(A)
\qquad(A\in\mathcal F).
$$

由于 $\int_X h\,\mathrm d\mu=\nu(X)<\infty$，集合 $\{h=\infty\}$ 是 $\mu$-零测集。在这个集合上令 $h=0$，就得到处处有限的版本。若 $h_1,h_2$ 都是这样的密度，令 $A_n=\{h_1\ge h_2+1/n\}$。于是

$$
\begin{aligned}
\nu(A_n)&=\int_{A_n}h_1\,\mathrm d\mu\\
&\ge\int_{A_n}h_2\,\mathrm d\mu+\frac1n\mu(A_n)\\
&=\nu(A_n)+\frac1n\mu(A_n).
\end{aligned}
$$

两边的 $\nu(A_n)$ 都有限，所以 $\mu(A_n)=0$。每当 $h_1>h_2$ 时，两者至少相差某个 $1/n$。因而 $\{h_1>h_2\}=\bigcup_n A_n$ 是 $\mu$-零测集。交换两者可知 $h_1=h_2$ 在 $\mu$ 意义下几乎处处成立。

现在只假设 $\mu,\nu$ 是 $\sigma$-有限测度且 $\nu\ll\mu$。要逐块应用有限情形的结论，就得让两种测度在每一块上都有限。把 $\mu,\nu$ 各自的可数覆盖中的前 $n$ 项取并，得到 $U_n\uparrow X$ 和 $V_n\uparrow X$，使 $\mu(U_n)<\infty$ 且 $\nu(V_n)<\infty$。令 $E_0=\varnothing$，对 $n\ge1$ 令

$$
\begin{aligned}
E_n&=U_n\cap V_n,\\
D_n&=E_n\setminus E_{n-1}.
\end{aligned}
$$

由于 $E_n\uparrow X$，各 $D_n$ 两两不交，并集为 $X$，且每一块在两种测度下都有限。在每块 $D_n$ 上取有限情形给出的密度 $h_n$，令 $h$ 在 $D_n$ 上等于 $h_n$。这样定义的 $h$ 可测，且

$$
\begin{aligned}
\int_A h\,\mathrm d\mu
&=\sum_n\int_{A\cap D_n}h_n\,\mathrm d\mu\\
&=\sum_n\nu(A\cap D_n)=\nu(A).
\end{aligned}
$$

每个密度在各块上都可积，因而 $\mu$-几乎处处有限。在每一块上，两个密度取值不同的点构成一个 $\mu$-零测集。可数个这样的集合的并仍是零测集。

**改用共同的参照测度.** 去掉 $\nu\ll\mu$ 的假设后，上面的划分仍然适用。取 $\rho=\mu+\nu$，它在每一块 $D_n$ 上都有限，因而 $\sigma$-有限。由于 $\mu,\nu$ 都关于 $\rho$ 绝对连续，可取处处有限的非负密度

$$
f=\frac{\mathrm d\mu}{\mathrm d\rho},\qquad
g=\frac{\mathrm d\nu}{\mathrm d\rho}.
$$

现在 $\mathrm d\mu=f\,\mathrm d\rho$，$\mathrm d\nu=g\,\mathrm d\rho$。在 $f>0$ 处，取 $h=g/f$ 就有 $hf=g$。在 $S=\{f=0\}$ 上无法这样相除，但 $\mu(S)=\int_S f\,\mathrm d\rho=0$，所以在 $S$ 上怎样取值都不影响 $h$ 关于 $\mu$ 的积分，只须保持可测性。令

$$
h=\begin{cases}
g/f,&f>0,\\
0,&f=0.
\end{cases}
$$

由换测度公式，

$$
\begin{aligned}
\int_A h\,\mathrm d\mu
&=\int_A hf\,\mathrm d\rho\\
&=\int_{A\setminus S}g\,\mathrm d\rho\\
&=\nu(A\setminus S).
\end{aligned}
$$

于是 $\nu$ 在 $X\setminus S$ 上的部分关于 $\mu$ 有密度，剩下的部分集中在 $\mu$-零测集 $S$ 上。

**分解的唯一性.** 若有两种分解，两个奇异部分各自集中在一个 $\mu$-零测集上。记这两个零测集的并为 $N$。两个绝对连续部分都在 $N$ 上取零，两个奇异部分都在 $X\setminus N$ 上取零。因此对任意 $A$，两种分解都必须满足

$$
\begin{aligned}
\nu_{\mathrm{ac}}(A)&=\nu(A\setminus N),\\
\nu_{\mathrm{s}}(A)&=\nu(A\cap N).
\end{aligned}
$$

这个证明只用到了限制测度。即使 $\nu(A)=\infty$，也无须把两个无穷大相减。

### 小集合上的估计

设 $\mu$ 是非负测度，$\nu$ 是有限符号测度。假如 $\nu\ll\mu$，但无论怎样限制 $\mu(A)$ 的大小，都不能保证 $|\nu|(A)$ 充分小，那么存在 $\varepsilon>0$ 和一列可测集 $A_n$，使

$$
\mu(A_n)<2^{-n},\qquad
|\nu|(A_n)\ge\varepsilon.
$$

选择 $2^{-n}$ 作上界，是为了让从第 $k$ 项起所有集合的并也能有很小的 $\mu$-测度。令 $B_k=\bigcup_{n\ge k}A_n$，$B=\bigcap_k B_k$。由于 $\mu(B_k)\le\sum_{n\ge k}2^{-n}\to 0$，有 $\mu(B)=0$。另一方面，$A_k\subseteq B_k$，所以 $|\nu|(B_k)\ge\varepsilon$。因为 $|\nu|$ 有限，沿 $B_k\downarrow B$ 取极限得到

$$
|\nu|(B)=\lim_{k\to\infty}|\nu|(B_k)
\ge\varepsilon,
$$

与绝对连续性矛盾。反过来，若估计成立，取 $\mu(A)=0$，则对每个 $\varepsilon>0$ 都有 $|\nu|(A)<\varepsilon$，故 $|\nu|(A)=0$。

# Radon–Nikodym theorem and Lebesgue decomposition

A uniform draw from $[0,1]$ hits the midpoint with probability zero. Now suppose we choose the midpoint with probability $1/3$ and draw uniformly from $[0,1]$ with probability $2/3$. Does the resulting distribution still have a density with respect to length?

Write $\nu$ for this distribution and $\lambda$ for [[lebesgue-measure|Lebesgue measure]] on the Borel sets of $[0,1]$. We would need a single nonnegative measurable function $h$ such that

$$
\nu(A)=\int_A h\,\mathrm d\lambda
$$

for every Borel set $A$. Take $A=\{1/2\}$. The uniform draw contributes nothing to the probability of this event, so the left side is $1/3$. But $\lambda(A)=0$, so the right side must be zero. Thus $\nu$ has no density with respect to $\lambda$.

The same argument works for any null set of a reference measure $\mu$. If $\nu$ has a density with respect to $\mu$, then every $\mu$-null set must be $\nu$-null. The **Radon–Nikodym theorem** says that when both measures are $\sigma$-finite, this condition is also sufficient.

In the example above, only part of $\nu$ has a density with respect to $\lambda$. The uniform component $(2/3)\lambda$ has constant density $2/3$. The remaining mass of $1/3$ is concentrated on the singleton $\{1/2\}$, which has length zero. Under the same $\sigma$-finiteness assumptions, the **Lebesgue decomposition theorem** splits $\nu$ into a part with a density relative to $\mu$ and a part concentrated on a $\mu$-null set.

## Statement

Let $\mu$ and $\nu$ be nonnegative measures on a measurable space $(X,\mathcal F)$. We call $\nu$ **absolutely continuous** with respect to $\mu$, written $\nu\ll\mu$, if for every $A\in\mathcal F$,

$$
\mu(A)=0\ \Longrightarrow\ \nu(A)=0.
$$

The two measures are **equivalent**, written $\mu\sim\nu$, if they have the same null sets.

They are **mutually singular**, written $\nu\perp\mu$, if $\nu$ is concentrated on a $\mu$-null set. That is, there is a set $S\in\mathcal F$ with

$$
\mu(S)=0,\qquad \nu(X\setminus S)=0.
$$

In both theorems we assume that $\mu$ and $\nu$ are $\sigma$-finite. For each measure, this means that $X$ is a countable union of measurable sets of finite measure.

**Radon–Nikodym theorem.** If $\nu\ll\mu$, there exists a nonnegative measurable function $h$ such that for every $A\in\mathcal F$,

$$
\nu(A)=\int_A h\,\mathrm d\mu.
$$

The function $h$ is a **density** or **Radon–Nikodym derivative** of $\nu$ with respect to $\mu$, written

$$
h=\frac{\mathrm d\nu}{\mathrm d\mu}.
$$

It is finite $\mu$-almost everywhere, and any two versions agree $\mu$-almost everywhere.

**Lebesgue decomposition theorem.** Whether or not $\nu\ll\mu$, there is a unique pair of nonnegative measures $\nu_{\mathrm{ac}},\nu_{\mathrm{s}}$ such that

$$
\begin{gathered}
\nu=\nu_{\mathrm{ac}}+\nu_{\mathrm{s}},\\
\nu_{\mathrm{ac}}\ll\mu,\qquad
\nu_{\mathrm{s}}\perp\mu.
\end{gathered}
$$

These are the **absolutely continuous part** and the **singular part** of $\nu$ with respect to $\mu$. Since $\nu_{\mathrm{ac}}\le\nu$, a countable cover of $X$ by sets of finite $\nu$-measure also works for $\nu_{\mathrm{ac}}$. Applying the Radon–Nikodym theorem to this part gives

$$
\begin{aligned}
\nu(A)&=\int_A h\,\mathrm d\mu+\nu_{\mathrm{s}}(A),\\
h&=\frac{\mathrm d\nu_{\mathrm{ac}}}{\mathrm d\mu}.
\end{aligned}
$$

## Examples

**A uniform distribution and a point mass.** Let $\lambda$ denote length on the Borel sets of $[0,1]$. Suppose we choose the midpoint $a=1/2$ with probability $1/3$ and otherwise draw uniformly from $[0,1]$. Write $\delta_a$ for unit mass at $a$. The resulting distribution is

$$
\nu=\frac23\lambda+\frac13\delta_a.
$$

How do the two terms appear in the [[pushforward-measure-and-distribution|distribution function]] $F(x)=\nu([0,x])$? Move the right endpoint of $[0,x]$ from $0$ to $1$. The contribution from the uniform draw grows in proportion to the length of the interval. The point mass contributes as soon as $x$ reaches $a$. Thus on $[0,1]$,

$$
F(x)=\frac23 x+\frac13\mathbf1_{\{x\ge a\}}.
$$

![The distribution function increases linearly from zero, jumps from one third to two thirds at the midpoint, and continues with the same slope to one. At the jump the lower endpoint is open and the upper endpoint is closed.](#fig-1)
*As soon as the right endpoint reaches the midpoint, the interval includes it. The filled dot gives the function value and the open dot its left limit. Their vertical separation is the probability of the midpoint.*

With respect to $\lambda$, the absolutely continuous part of $\nu$ is $(2/3)\lambda$ and the singular part is the point mass $(1/3)\delta_a$. The former has constant density $2/3$. Since $\lambda(\{a\})=0$, changing this density at $a$ leaves its integral over every Borel set unchanged.

Keep $\nu$ fixed and change the reference measure to $\rho=\lambda+\delta_a$. Does the whole distribution now have a density? If so, can we still choose its value at the midpoint freely?

Since $\rho(\{a\})=1$, the integral over $\{a\}$ equals the value of the density at $a$. That value must be $\nu(\{a\})=1/3$. Set

$$
k(x)=\begin{cases}
2/3,&x\ne a,\\
1/3,&x=a.
\end{cases}
$$

For every Borel set $A$,

$$
\begin{aligned}
\int_A k\,\mathrm d\rho
&=\frac23\lambda(A)+\frac13\delta_a(A)\\
&=\nu(A).
\end{aligned}
$$

Now the whole distribution has a density and its singular part is zero.

**The Cantor distribution.** Let us return to Lebesgue measure. Does every distribution with no point masses have a density with respect to it?

Remove the open middle third $(1/3,2/3)$ of $[0,1]$, then remove the open middle third of each remaining closed interval, and continue. Put $C_0=[0,1]$, write $C_n$ for the union of the intervals left after step $n$, and let $C=\bigcap_n C_n$ be the Cantor set.

To choose a random point in $C$, start with $[0,1]$. At each step remove the open middle third of the current interval and toss a fair coin. Choose the left interval on heads and the right interval on tails. Repeat with the chosen interval, using independent tosses. The chosen closed intervals are nested and their lengths tend to zero, so their intersection consists of a single point.

The left endpoint at step $n$ depends only on the first $n$ tosses, so it is a random variable. The point in the intersection is the limit of these left endpoints and is therefore also a random variable. Its law $\mu_C$ is the **Cantor distribution**.

![Starting with the unit interval, the first three steps leave two, four and eight intervals. The thicker segments follow the choices left, right, left. The probabilities that the random point lies in the highlighted interval in each row are one, one half, one quarter and one eighth, from top to bottom.](#fig-2)
*The thicker segments mark the intervals $I_n$ obtained by choosing left, then right, then left. Each interval in $C_n$ corresponds to exactly one sequence of $n$ tosses. Since the tosses are fair and independent, the random point lies in any given interval in that row with probability $2^{-n}$.*

Adding the lengths and probabilities of the $2^n$ disjoint intervals of length $3^{-n}$ in $C_n$ gives

$$
\lambda(C_n)=(2/3)^n,\qquad \mu_C(C_n)=1.
$$

Both measures are finite on $[0,1]$. Since $C_n\downarrow C$, continuity from above gives $\lambda(C)=0$ and $\mu_C(C)=1$. Thus $\mu_C\perp\lambda$, and $\mu_C$ has no density with respect to $\lambda$.

What probability does a single point $x$ carry? If $x\notin C$, it has probability zero because $\mu_C(C)=1$. If $x\in C$, then at step $n$ it lies in exactly one of the remaining intervals, say $I_n(x)$, so

$$
0\le\mu_C(\{x\})\le\mu_C(I_n(x))=2^{-n}.
$$

Letting $n\to\infty$ gives $\mu_C(\{x\})=0$.

The distribution function $F_C(x)=\mu_C([0,x])$ is the **Cantor function** or **Cantor staircase**. At each point the size of the jump of a distribution function equals the probability of that point. Here every point has probability zero, so $F_C$ is continuous. It is constant on each removed interval because the random point never falls there. We call a distribution **singular continuous** if it is singular with respect to Lebesgue measure and its distribution function is continuous.

**A reference measure that is not $\sigma$-finite.** The Cantor distribution fails the null-set test for absolute continuity with respect to length. If $\nu\ll\mu$ does hold, can we drop the assumption that the reference measure $\mu$ is $\sigma$-finite?

Take counting measure $\#$ on the Borel sets of $[0,1]$ as the reference measure and ask whether $\lambda$ has a density with respect to it. Only the empty set has counting measure zero, so $\lambda\ll\#$. But each set of finite counting measure has only finitely many points, and countably many such sets cannot cover $[0,1]$.

If $\lambda$ had density $h$ with respect to $\#$, we would have, for every $x\in[0,1]$,

$$
h(x)=\int_{\{x\}}h\,\mathrm d\#
=\lambda(\{x\})=0.
$$

The integral over the whole interval would then vanish, contradicting $\lambda([0,1])=1$.

## Properties

**Vanishing of the singular part.** Let $\mu,\nu$ be $\sigma$-finite. If $\nu\ll\mu$, then $\nu=\nu+0$ is already a Lebesgue decomposition. By uniqueness, $\nu_{\mathrm{s}}=0$. Conversely, if the singular part vanishes, $\nu=\nu_{\mathrm{ac}}\ll\mu$.

**Change of measure.** Let $\mu,\nu$ be $\sigma$-finite with $\nu\ll\mu$, and take $h=\mathrm d\nu/\mathrm d\mu$. The definition of a density gives us the measure of any measurable set. To convert an integral, we multiply the integrand by the density. For any nonnegative measurable or $\nu$-integrable function $g$,

$$
\int_X g\,\mathrm d\nu
=\int_X gh\,\mathrm d\mu.
$$

For $g=\mathbf1_A$ this is the definition of a density. Linearity gives the formula for nonnegative simple functions and the [[convergence-theorems-of-integration|monotone convergence theorem]] extends it to all nonnegative measurable functions. If $g$ is integrable, apply the formula first to $|g|$ to see that $gh$ is $\mu$-integrable. For real functions we can then subtract the integrals of the positive and negative parts. For complex functions, apply this result to the real and imaginary parts separately.

**Chain rule.** Let $\mu,\nu,\eta$ be $\sigma$-finite measures with $\eta\ll\nu\ll\mu$. Choose everywhere finite versions of $h=\mathrm d\nu/\mathrm d\mu$ and $k=\mathrm d\eta/\mathrm d\nu$. For any measurable set $A$, apply the change of measure formula to $\mathbf1_A k$. This gives

$$
\eta(A)=\int_A k\,\mathrm d\nu
=\int_A kh\,\mathrm d\mu.
$$

Thus $kh$ is a density of $\eta$ with respect to $\mu$. By uniqueness, for $\mu$-almost every point we have

$$
\frac{\mathrm d\eta}{\mathrm d\mu}
=\frac{\mathrm d\eta}{\mathrm d\nu}
 \frac{\mathrm d\nu}{\mathrm d\mu}.
$$

The density $k$ is unique only up to $\nu$-null sets. Can changing the version of $k$ alter the product $kh$ on a set of positive $\mu$-measure? Two measurable versions of $k$ agree outside a $\nu$-null set $N$. This set need not be $\mu$-null, but

$$
\int_N h\,\mathrm d\mu=\nu(N)=0.
$$

Since $h$ is nonnegative, it vanishes $\mu$-almost everywhere on $N$. Thus the product remains unchanged $\mu$-almost everywhere.

If $\nu\sim\mu$, then $\nu(\{h=0\})=0$ implies $\mu(\{h=0\})=0$. Taking $\eta=\mu$ makes the left side of the chain rule equal to $1$. Thus, $\mu$-almost everywhere,

$$
\frac{\mathrm d\mu}{\mathrm d\nu}
=\frac1h.
$$

**Finite signed measures.** For a finite signed measure $\nu$, absolute continuity and singularity refer to the corresponding properties of the total variation measure $|\nu|$ relative to $\mu$. For $\sigma$-finite $\mu$, apply the Lebesgue decomposition to each of the two measures in the [[signed-measure-and-hahn-jordan-decomposition|Jordan decomposition]] of $\nu$.

The difference of the two absolutely continuous parts gives $\nu_{\mathrm{ac}}$. Both parts are finite measures, so their densities are integrable. Taking versions that are finite everywhere and subtracting them gives a density of $\nu_{\mathrm{ac}}$ in $L^1(\mu)$. The difference of the two singular parts is concentrated on the union of their respective $\mu$-null sets and gives $\nu_{\mathrm{s}}$.

**Equivalent characterization by a bound on small sets.** For any nonnegative measure $\mu$ and finite signed measure $\nu$, we have $\nu\ll\mu$ if and only if for each $\varepsilon>0$ there exists $\delta>0$ such that every measurable $A$ satisfies

$$
\mu(A)<\delta\ \Longrightarrow\
|\nu|(A)<\varepsilon.
$$

To see why finiteness of $\nu$ matters, take $\mathrm d\nu=x^{-1}\,\mathrm dx$ on $(0,1]$. This measure is absolutely continuous with respect to length $\lambda$. For $A_n=(0,1/n]$ we have

$$
\begin{aligned}
\lambda(A_n)&=1/n,\\
\nu(A_n)&=\int_0^{1/n}\frac{\mathrm dx}{x}=\infty.
\end{aligned}
$$

The lengths tend to zero, yet $\nu(A_n)$ is infinite for every $n$.

## Connections

**Conditional expectation.** Let $Y$ be an integrable real random variable on $(\Omega,\mathcal F,P)$, and let $\mathcal G$ be a sub-$\sigma$-algebra of $\mathcal F$. Restrict attention to events in $\mathcal G$ and define a finite signed measure on $(\Omega,\mathcal G)$ by

$$
\nu_Y(G)=\int_G Y\,\mathrm dP.
$$

If $P(G)=0$, the integral of $Y$ over every $\mathcal G$-measurable subset of $G$ vanishes. Hence $|\nu_Y|(G)=0$ and $\nu_Y\ll P|_{\mathcal G}$. Why restrict the measures to $\mathcal G$? On all of $\mathcal F$ we could simply take $Y$ itself as the density. On $\mathcal G$ the Radon–Nikodym theorem for finite signed measures gives a density

$$
M=\frac{\mathrm d\nu_Y}{\mathrm d(P|_{\mathcal G})}
$$

that is $\mathcal G$-measurable and integrable. Its integral over every $G\in\mathcal G$ equals that of $Y$. Thus $M$ is a version of the [[conditional-expectation|conditional expectation]] $\mathbb E_P[Y\mid\mathcal G]$.

**Densities at different times.** Let $0<T<\infty$ and let $(\mathcal F_t)_{0\le t\le T}$ be a [[filtration-and-stopping-time|filtration]]. On $(\Omega,\mathcal F_T,P)$ take an integrable random variable $Z_T>0$ almost surely with $\mathbb E_P[Z_T]=1$. Setting $\mathrm dQ=Z_T\,\mathrm dP$ defines a probability measure $Q$ equivalent to $P$.

Suppose we have only the information available at a fixed time $t\in[0,T]$. Can we still use $Z_T$ as the density? Let $P_t,Q_t$ denote the restrictions of $P,Q$ to $\mathcal F_t$. For every $G\in\mathcal F_t$,

$$
Q_t(G)=\int_G Z_T\,\mathrm dP.
$$

Although this integral gives the correct probability, $Z_T$ need not be $\mathcal F_t$-measurable. To obtain a density of $Q_t$ with respect to $P_t$, take the conditional expectation as above. Set

$$
Z_t=\mathbb E_P[Z_T\mid\mathcal F_t].
$$

This leaves the integrals over all such $G$ unchanged and makes $Z_t$ measurable with respect to $\mathcal F_t$. Thus $Z_t$ is a version of $\mathrm dQ_t/\mathrm dP_t$. Since $Q_t\sim P_t$, we have $Z_t>0$ almost surely for each fixed $t$.

The process $(Z_t)_{0\le t\le T}$ is called the **density process**. For $0\le s\le t\le T$, the tower property gives

$$
\begin{aligned}
\mathbb E_P[Z_t\mid\mathcal F_s]
&=\mathbb E_P[Z_T\mid\mathcal F_s]\\
&=Z_s.
\end{aligned}
$$

Thus the density process is a [[martingale|martingale]] under $P$.

**Bayes’ formula for a change of measure.** Given $Y\in L^1(Q)$, how can we compute $\mathbb E_Q[Y\mid\mathcal F_t]$ using conditional expectation under $P$? Which density multiplies $Y$, and which multiplies its conditional expectation under $Q$?

![In the commutative square, multiplication by the terminal density maps integrable functions under Q to integrable functions under P. The lower arrow uses the density at time t for the restricted measures. The vertical arrows are conditional expectations given the information at time t under Q and P, respectively.](#fig-3)
*Both routes send $Y$ to the same element of $L^1(P_t)$. The variable $Y$ may depend on information revealed after time $t$. Conditioning first under $Q$ gives a function of the information available by time $t$, so the change of measure then uses $Z_t$.*

Put $U=\mathbb E_Q[Y\mid\mathcal F_t]$. By the change of measure formula, both $Z_tU$ and $Z_TY$ are integrable under $P$. For any $G\in\mathcal F_t$, integrating $U$ over $G$ requires only the restricted measures. By the definition of conditional expectation, we can replace $U$ by $Y$ in the integral under $Q$. Since $Y$ need not be $\mathcal F_t$-measurable, we use the terminal density $Z_T$ to return to $P$. This gives

$$
\begin{aligned}
\int_G Z_t U\,\mathrm dP
&=\int_G U\,\mathrm dQ\\
&=\int_G Y\,\mathrm dQ\\
&=\int_G Z_TY\,\mathrm dP.
\end{aligned}
$$

Since $Z_tU$ is $\mathcal F_t$-measurable, these identities show that it is a version of $\mathbb E_P[Z_TY\mid\mathcal F_t]$. We can divide by $Z_t$ because it is strictly positive almost surely. As $P$ and $Q$ are equivalent, the following identity holds almost surely under both measures.

$$
\mathbb E_Q[Y\mid\mathcal F_t]
=\frac{\mathbb E_P[Z_TY\mid\mathcal F_t]}{Z_t}.
$$

**Risk-neutral measure.** Is every probability measure equivalent to $P$ a [[risk-neutral-measure|risk-neutral measure]]? Consider the Black–Scholes model for a stock that pays no dividends. With the money market account $B_t=e^{rt}$ as numeraire, we also require the discounted stock price $D_t=S_t/B_t$ to be a martingale under the new measure.

First try the constant density $1$, which leaves $P$ unchanged. Let the interest rate $r$, the stock’s drift rate $b$ and the volatility $\sigma>0$ be constant, and take a fixed initial price $S_0>0$. Let $W$ be a standard [[brownian-motion|Brownian motion]] under $P$ with respect to $(\mathcal F_t)$. On the finite time interval $[0,T]$, the model gives

$$
D_t
=S_0 e^{(b-r)t}e^{\sigma W_t-\sigma^2t/2}.
$$

For $t>0$, $W_t$ is Gaussian with mean zero and variance $t$, so $\mathbb E_P[e^{\sigma W_t}]=e^{\sigma^2t/2}$. Hence

$$
\mathbb E_P[D_t]=S_0e^{(b-r)t}.
$$

For $b\ne r$ the expectation varies with time, so $D$ is not a martingale under $P$. To change the drift rate from $b$ to $r$, put $\theta=(b-r)/\sigma$ and choose the terminal density

$$
Z_T=\exp(-\theta W_T-\theta^2T/2).
$$

The terminal density is strictly positive, and the same Gaussian moment formula gives $\mathbb E_P[Z_T]=1$. Thus $\mathrm dQ=Z_T\,\mathrm dP$ defines a probability measure $Q$ equivalent to $P$.

To compute the density at time $t$, write $W_T=W_t+(W_T-W_t)$. For $t<T$, the increment $W_T-W_t$ is independent of $\mathcal F_t$ and has law $N(0,T-t)$. We can therefore apply the same moment formula to the increment when conditioning on $\mathcal F_t$. This gives

$$
\begin{aligned}
Z_t&=\mathbb E_P[Z_T\mid\mathcal F_t]\\
   &=\exp(-\theta W_t-\theta^2t/2).
\end{aligned}
$$

The exponential process is thus the density process of $Q$ with respect to $P$. In particular, it satisfies the martingale hypothesis of [[girsanov-theorem|Girsanov’s theorem]]. The theorem tells us that $W_t^Q=W_t+\theta t$ is a standard Brownian motion under $Q$ with respect to the same filtration. Since $b-r=\sigma\theta$, substituting $W_t=W_t^Q-\theta t$ in the discounted price formula gives

$$
D_t=S_0\exp(\sigma W_t^Q-\sigma^2t/2).
$$

The Gaussian moment formula gives $\mathbb E_Q[D_t]=S_0<\infty$. To check the martingale property, take $0\le s<t\le T$. The ratio $D_t/D_s$ depends only on the increment $W_t^Q-W_s^Q$. Under $Q$ this increment is independent of $\mathcal F_s$ and has law $N(0,t-s)$. Applying the same formula to the increment gives

$$
\mathbb E_Q[D_t/D_s\mid\mathcal F_s]=1.
$$

Since $D_s$ is $\mathcal F_s$-measurable, $\mathbb E_Q[D_t\mid\mathcal F_s]=D_s$. Thus the discounted stock price is a martingale under $Q$, making $Q$ a risk-neutral measure in this model.

## Supplements

### Proof of the two theorems

**Existence and uniqueness of the density.** Suppose first that $\mu,\nu$ are finite and $\nu\ll\mu$. Consider the nonnegative measurable functions $h$ satisfying $\int_A h\,\mathrm d\mu\le\nu(A)$ for every measurable set $A$. The supplement “Constructing a density using a positive set” in the entry on [[signed-measure-and-hahn-jordan-decomposition|Hahn decomposition]] shows that among these functions there is one with maximal integral over $X$ and that any such maximizer satisfies

$$
\int_A h\,\mathrm d\mu=\nu(A)
\qquad(A\in\mathcal F).
$$

Since $\int_X h\,\mathrm d\mu=\nu(X)<\infty$, the set $\{h=\infty\}$ is $\mu$-null. Setting $h$ to zero there gives a version that is finite everywhere. Given two such densities $h_1,h_2$, let $A_n=\{h_1\ge h_2+1/n\}$. Then

$$
\begin{aligned}
\nu(A_n)&=\int_{A_n}h_1\,\mathrm d\mu\\
&\ge\int_{A_n}h_2\,\mathrm d\mu+\frac1n\mu(A_n)\\
&=\nu(A_n)+\frac1n\mu(A_n).
\end{aligned}
$$

Since $\nu(A_n)$ is finite, $\mu(A_n)=0$. Wherever $h_1>h_2$, the values differ by at least $1/n$ for some $n$. Hence $\{h_1>h_2\}=\bigcup_n A_n$ is $\mu$-null. Interchanging the densities shows that $h_1=h_2$ $\mu$-almost everywhere.

Now suppose $\mu,\nu$ are $\sigma$-finite and $\nu\ll\mu$. To apply the finite case on each piece of a partition, we need each piece to have finite measure under both $\mu$ and $\nu$. Taking successive finite unions in the two countable covers gives $U_n\uparrow X$ and $V_n\uparrow X$ with $\mu(U_n)<\infty$ and $\nu(V_n)<\infty$. Put $E_0=\varnothing$ and for $n\ge1$ set

$$
\begin{aligned}
E_n&=U_n\cap V_n,\\
D_n&=E_n\setminus E_{n-1}.
\end{aligned}
$$

Since $E_n\uparrow X$, the sets $D_n$ are disjoint and cover $X$. Each has finite measure under both $\mu$ and $\nu$. Choose a density $h_n$ on each $D_n$ by the finite case and set $h=h_n$ on $D_n$. The function $h$ is measurable and

$$
\begin{aligned}
\int_A h\,\mathrm d\mu
&=\sum_n\int_{A\cap D_n}h_n\,\mathrm d\mu\\
&=\sum_n\nu(A\cap D_n)=\nu(A).
\end{aligned}
$$

Any density is integrable on each piece and thus finite $\mu$-almost everywhere. On each piece two densities agree off a $\mu$-null set. The countable union of these exceptional sets is still null.

**Using a common reference measure.** The partition into sets $D_n$ still works when we drop the assumption $\nu\ll\mu$. The measure $\rho=\mu+\nu$ is finite on each $D_n$ and hence $\sigma$-finite. Both $\mu$ and $\nu$ are absolutely continuous with respect to $\rho$, so we may take everywhere finite nonnegative densities

$$
f=\frac{\mathrm d\mu}{\mathrm d\rho},\qquad
g=\frac{\mathrm d\nu}{\mathrm d\rho}.
$$

We have $\mathrm d\mu=f\,\mathrm d\rho$ and $\mathrm d\nu=g\,\mathrm d\rho$. Where $f>0$, taking $h=g/f$ gives $hf=g$. We cannot divide by $f$ on $S=\{f=0\}$. But $\mu(S)=\int_S f\,\mathrm d\rho=0$, so the values we choose on $S$ do not affect the integral with respect to $\mu$, provided we keep $h$ measurable. Set

$$
h=\begin{cases}
g/f,&f>0,\\
0,&f=0.
\end{cases}
$$

The change of measure formula gives

$$
\begin{aligned}
\int_A h\,\mathrm d\mu
&=\int_A hf\,\mathrm d\rho\\
&=\int_{A\setminus S}g\,\mathrm d\rho\\
&=\nu(A\setminus S).
\end{aligned}
$$

Thus the part of $\nu$ on $X\setminus S$ has a density with respect to $\mu$. The remaining part is concentrated on the $\mu$-null set $S$.

**Uniqueness of the decomposition.** Given two decompositions, let $N$ be the union of two $\mu$-null sets on which the respective singular parts are concentrated. Both absolutely continuous parts vanish on $N$, and both singular parts vanish on $X\setminus N$. Thus for every $A$ both decompositions must satisfy

$$
\begin{aligned}
\nu_{\mathrm{ac}}(A)&=\nu(A\setminus N),\\
\nu_{\mathrm{s}}(A)&=\nu(A\cap N).
\end{aligned}
$$

The argument uses only restrictions of measures. Even if $\nu(A)=\infty$, there is no subtraction of two infinite quantities.

### The bound on small sets

Let $\mu$ be a nonnegative measure and $\nu$ a finite signed measure. Suppose $\nu\ll\mu$, yet $|\nu|(A)$ can stay bounded away from zero for arbitrarily small $\mu(A)$. Then there are $\varepsilon>0$ and measurable sets $A_n$ such that

$$
\mu(A_n)<2^{-n},\qquad
|\nu|(A_n)\ge\varepsilon.
$$

The summable bounds $2^{-n}$ let us control the measure of a whole tail of the sequence. Set $B_k=\bigcup_{n\ge k}A_n$ and $B=\bigcap_k B_k$. Since $\mu(B_k)\le\sum_{n\ge k}2^{-n}\to0$, we have $\mu(B)=0$. On the other hand, $A_k\subseteq B_k$ gives $|\nu|(B_k)\ge\varepsilon$. Finiteness of $|\nu|$ allows us to take the limit along $B_k\downarrow B$, giving

$$
|\nu|(B)=\lim_{k\to\infty}|\nu|(B_k)
\ge\varepsilon,
$$

contrary to absolute continuity. Conversely, if the bound holds and $\mu(A)=0$, then $|\nu|(A)<\varepsilon$ for every $\varepsilon>0$, so $|\nu|(A)=0$.

# 图源 / Figure sources

```tikz fig-1
\begin{tikzpicture}[x=6.1cm,y=4.65cm,font=\large,line cap=round,>=stealth]
  \definecolor{sea}{HTML}{14675A}
  \definecolor{rust}{HTML}{923B23}
  \draw[->] (-.04,0)--(1.125,0) node[right] {$x$};
  \draw[->] (0,-.04)--(0,1.16) node[above] {$F(x)$};
  \draw[gray!70,densely dotted] (0,1)--(1,1)--(1,0);
  \draw[gray!70,densely dotted] (0,1/3)--(.5,1/3)--(.5,0);
  \draw[gray!70,densely dotted] (0,2/3)--(.5,2/3);
  \draw[rust,thick,dashed] (.5,1/3)--(.5,2/3);
  \draw[sea,very thick] (0,0)--(.5,1/3) (.5,2/3)--(1,1);
  \draw[sea,thick,fill=white] (.5,1/3) circle[radius=2.5pt];
  \foreach \p in {(0,0),(.5,2/3),(1,1)}{\fill[sea] \p circle[radius=2.6pt];}
  \node[below left=1.5pt] at (0,0) {$0$};
  \node[below] at (.5,0) {$1/2$};
  \node[below] at (1,0) {$1$};
  \node[left] at (0,1/3) {$1/3$};
  \node[left] at (0,2/3) {$2/3$};
  \node[left] at (0,1) {$1$};
  \node[right,text=rust] at (.53,.50) {$\nu(\{a\})$};
\end{tikzpicture}
```

```tikz fig-2
\begin{tikzpicture}[x=5.35cm,y=1cm,font=\large,line cap=butt]
  \definecolor{sea}{HTML}{14675A}
  \definecolor{slate}{HTML}{667988}
  \foreach \y/\n/\p in {3/0/1,2/1/{1/2},1/2/{1/4},0/3/{1/8}}{
    \node[left=4pt] at (0,\y) {$C_{\n}$};
    \node[text=sea] at (1.153,\y) {$\p$};
  }
  \node[text=sea] at (1.153,3.68) {$\mu_C(I_n)$};
  \draw[sea,line width=3.3pt] (0,3)--(1,3);
  \draw[slate,line width=2.2pt] (2/3,2)--(1,2);
  \draw[sea,line width=3.3pt] (0,2)--(1/3,2);
  \foreach \i in {0,6,8}{
    \draw[slate,line width=2.2pt] (\i/9,1)--({(\i+1)/9},1);
  }
  \draw[sea,line width=3.3pt] (2/9,1)--(3/9,1);
  \foreach \i in {0,2,8,18,20,24,26}{
    \draw[slate,line width=2.2pt] (\i/27,0)--({(\i+1)/27},0);
  }
  \draw[sea,line width=3.3pt] (6/27,0)--(7/27,0);
  \draw[sea!70,densely dotted] (0,2)--(0,3) (1/3,2)--(1/3,3)
    (2/9,1)--(2/9,2) (1/3,1)--(1/3,2)
    (6/27,0)--(6/27,1) (7/27,0)--(7/27,1);
  \node[above=2pt] at (0,3) {$0$};
  \node[above=2pt] at (1,3) {$1$};
\end{tikzpicture}
```

```tikz fig-3
\begin{tikzcd}[column sep=3.2em,row sep=3.1em,labels={font=\normalsize}]
L^1(Q) \arrow[r,"{\times Z_T}",draw=teal!65!black,text=teal!65!black] \arrow[d,"{\mathbb E_Q[\cdot\mid\mathcal F_t]}"'] &
L^1(P) \arrow[d,"{\mathbb E_P[\cdot\mid\mathcal F_t]}"] \\
L^1(Q_t) \arrow[r,"{\times Z_t}"',draw=teal!65!black,text=teal!65!black] & L^1(P_t)
\end{tikzcd}
```
