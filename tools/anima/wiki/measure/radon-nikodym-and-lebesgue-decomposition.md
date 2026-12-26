+++
order = 10
catalog_order = 472
related = ["measure-and-caratheodory-extension", "lebesgue-measure", "signed-measure-and-hahn-jordan-decomposition", "pushforward-measure-and-distribution", "conditional-expectation", "filtration-and-stopping-time", "martingale", "girsanov-theorem", "risk-neutral-measure"]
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
  { url = "/learning/stochastic.pdf#page=119", order = 123, example = true },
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
url = "/learning/stochastic.pdf#page=119"
zh = "随机过程与金融市场 PDF · 定理 4.26 后的讨论（中间时刻的密度）"
en = "Stochastic Processes and Financial Markets PDF · Discussion after Theorem 4.26 (density at intermediate times)"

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

在 $[0,1]$ 上均匀地取一个数，恰好取到中点的概率是零。如果有时直接取中点，其余时候均匀取数，取到中点的概率就大于零。这样得到的分布还能用概率密度函数表示吗？

记这个分布为 $\nu$，把 [[lebesgue-measure|Lebesgue 测度]]在 $[0,1]$ 的 Borel 集上的限制记为 $\lambda$。若 $\nu$ 关于 $\lambda$ 有密度 $h$，那么对每个 Borel 集 $A$ 都有

$$
\nu(A)=\int_A h\,\mathrm d\lambda.
$$

取 $A=\{1/2\}$。左边是取到中点的概率，严格大于零。右边却是零，因为 $\lambda(A)=0$。因此这样的密度不存在。

不过，均匀取数所贡献的那部分概率仍然可以用密度表示。**Lebesgue 分解定理**把这一部分和集中在 $\lambda$-零测集上的部分分开。

把刚才对单点集的检验用在任意零测集上，就得到一个必要条件。若测度 $\nu$ 关于测度 $\mu$ 有密度，则每个 $\mu$-零测集都是 $\nu$-零测集。**Radon–Nikodym 定理**说明，当两个测度都 $\sigma$-有限时，这个条件也充分。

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

以下两个定理都假设 $\mu$ 和 $\nu$ 是 $\sigma$-有限测度。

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

它们分别称为 $\nu$ 关于 $\mu$ 的**绝对连续部分**和**奇异部分**。由 $\nu_{\mathrm{ac}}\le\nu$ 可知，$\nu_{\mathrm{ac}}$ 也是 $\sigma$-有限的。把 Radon–Nikodym 定理用在这一项上，就得到

$$
\begin{aligned}
\nu(A)&=\int_A h\,\mathrm d\mu+\nu_{\mathrm{s}}(A),\\
h&=\frac{\mathrm d\nu_{\mathrm{ac}}}{\mathrm d\mu}.
\end{aligned}
$$

## 例子

**均匀分布与点质量.** 在 $[0,1]$ 的 Borel 集上，记长度测度为 $\lambda$。设我们以 $1/3$ 的概率直接取中点 $a=1/2$，其余时候在 $[0,1]$ 上均匀取数。记 $\delta_a$ 为集中在 $a$ 的单位点质量。两种取法合在一起，所得的分布为

$$
\nu=\tfrac23\lambda+\tfrac13\delta_a.
$$

在[[pushforward-measure-and-distribution|分布函数]] $F(x)=\nu([0,x])$ 里，怎样认出这两项？让区间 $[0,x]$ 的右端点从 $0$ 移到 $1$。均匀取数贡献的概率与区间长度成正比。直接取中点的那一项，要到 $x=a$ 才加进来。因此对 $0\le x\le 1$ 有

$$
F(x)=\tfrac23 x+\tfrac13\mathbf1_{\{x\ge a\}}.
$$

![分布函数从原点沿直线增加，到中点时从三分之一跳到三分之二，再沿同样斜率的直线增加到一。中点处下端是空心点，上端是实心点。](#fig-1)
*当右端点到达中点时，区间已包含中点。实心点给出函数值，空心点给出左极限。两点的高度差等于中点的概率。*

以 $\lambda$ 为参照，$\nu$ 的绝对连续部分是 $\tfrac23\lambda$，奇异部分是集中在中点的 $\tfrac13\delta_a$。前者的密度可以取常数 $2/3$。由于 $\lambda(\{a\})=0$，即使改变这个密度在 $a$ 处的值，对任何 Borel 集的积分也不变。

现在保持 $\nu$ 不变，改用 $\rho=\lambda+\delta_a$ 作参照。由于 $\rho(\{a\})=1$，密度在 $\{a\}$ 上的积分就等于它在 $a$ 处的值。这个值只能是 $\nu(\{a\})=1/3$。令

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
&=\tfrac23\lambda(A)+\tfrac13\delta_a(A)\\
&=\nu(A).
\end{aligned}
$$

这次整个分布 $\nu$ 都有关于 $\rho$ 的密度，奇异部分为零。

**Cantor 分布.** 把参照测度换回 Lebesgue 测度。如果每个单点的概率都为零，分布就一定有密度吗？

从 $C_0=[0,1]$ 开始，删去中间的开区间 $(1/3,2/3)$。再从剩下的两个闭区间中各删去中间的三分之一，仍保留端点，如此继续。记第 $n$ 步剩下的闭区间之并为 $C_n$。这些集合的交集 $C=\bigcap_n C_n$ 就是 Cantor 集。

怎样在 $C$ 中随机取一个点？从 $[0,1]$ 出发，每一步都在上一步选中的区间里选左段或右段。每次独立地抛一枚公平硬币，正面选左段，反面选右段。这样选出的闭区间逐层嵌套，长度趋于零，交集恰好是一个点。

第 $n$ 步所选区间的左端点只依赖前 $n$ 次抛掷的结果，因而是随机变量。左端点列的极限就是交集中的点。这个随机点的分布 $\mu_C$ 称为 **Cantor 分布**。

![从整段区间开始，前三步各剩二、四、八个等长的闭区间。粗线依次标出左段、左段的右段、再从中选出的左段。右栏给出随机点落在每行粗线段内的概率，从上到下为一、二分之一、四分之一和八分之一。](#fig-2)
*粗线标出依次选左、右、左得到的区间 $I_n$。$C_n$ 中的每一段都对应前 $n$ 次抛掷的一种结果。由于各次抛掷独立，随机点落在指定一段内的概率为 $2^{-n}$。*

$C_n$ 由 $2^n$ 个互不相交的闭区间组成，每段长 $3^{-n}$。把各段的长度和概率分别相加，得到

$$
\lambda(C_n)=(2/3)^n,\qquad \mu_C(C_n)=1.
$$

由于 $C_n\downarrow C$，令 $n\to\infty$ 就得到 $\lambda(C)=0$ 而 $\mu_C(C)=1$。所以 $\mu_C\perp\lambda$，它不可能有关于 $\lambda$ 的密度。

另一方面，$C$ 中的每个点在第 $n$ 步都只属于一个剩余区间，所以这个单点的概率至多为 $2^{-n}$。这个估计对每个 $n$ 都成立，因而单点的概率为零。

相应的分布函数 $F_C(x)=\mu_C([0,x])$ 称为 **Cantor 函数**或 **Cantor 阶梯**。单点的概率为零，意味着分布函数没有跳跃，因而连续。在每个删去的开区间上，分布函数都保持常数，因为随机点不可能落在这些区间里。像这样与 Lebesgue 测度互相奇异而分布函数连续的分布称为**奇异连续分布**。

**参照测度的 $\sigma$-有限性.** 在 $[0,1]$ 的 Borel 集上改用计数测度 $\#$ 作参照，考察长度测度 $\lambda$ 关于它是否有密度。只有空集的计数测度为零，所以 $\lambda\ll\#$。但计数测度有限的集合只含有限多个点，可数个这样的集合不能覆盖 $[0,1]$。

假如 $\lambda$ 关于 $\#$ 有密度 $h$，对每个 $x\in[0,1]$ 都会有

$$
h(x)=\int_{\{x\}}h\,\mathrm d\#
=\lambda(\{x\})=0.
$$

这样一来，$h$ 在整个区间上的积分也只能是零，与 $\lambda([0,1])=1$ 矛盾。

## 性质

**等价刻画（绝对连续）.** 设 $\mu,\nu$ 都是 $\sigma$-有限测度。若 $\nu\ll\mu$，则 $\nu=\nu+0$ 已经给出一组 Lebesgue 分解。由唯一性，$\nu_{\mathrm{s}}=0$。反过来，奇异部分为零就有 $\nu=\nu_{\mathrm{ac}}\ll\mu$。

**换测度公式.** 设 $\mu,\nu$ 是 $\sigma$-有限测度，$\nu\ll\mu$，取 $h=\mathrm d\nu/\mathrm d\mu$。对非负可测函数或 $\nu$-可积函数 $g$，有

$$
\int_X g\,\mathrm d\nu
=\int_X gh\,\mathrm d\mu.
$$

当 $g=\mathbf1_A$ 时，这就是密度的定义。由线性性可得非负简单函数的情形，再用[[convergence-theorems-of-integration|单调收敛定理]]推广到非负可测函数。若 $g$ 可积，先把公式用在 $|g|$ 上，就知道 $gh$ 关于 $\mu$ 可积，实值情形下可把正、负部的积分相减。复值情形分别考察实部和虚部即可。

**链式法则.** 沿用上面的 $\mu,\nu,h$，再取一个 $\sigma$-有限测度 $\eta$，满足 $\eta\ll\nu$。令 $k=\mathrm d\eta/\mathrm d\nu$。把换测度公式用在 $\mathbf1_A k$ 上，得到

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

这里可以取处处有限的密度版本。若把 $k$ 换成另一个可测版本，二者只可能在某个 $\nu$-零测集 $N$ 上不同。由于 $\int_N h\,\mathrm d\mu=0$，$h$ 在 $N$ 上 $\mu$-几乎处处为零，所以乘积仍然 $\mu$-几乎处处不变。

若 $\nu\sim\mu$，由 $\nu(\{h=0\})=0$ 可知 $h>0$ 在 $\mu$ 意义下几乎处处成立。在链式法则中令 $\eta=\mu$，便得到

$$
\frac{\mathrm d\mu}{\mathrm d\nu}
=\frac1h\qquad(\mu\text{-a.e.}).
$$

**有限符号测度.** 若 $\nu$ 是有限符号测度，绝对连续或互相奇异是指它的全变差测度 $|\nu|$ 与 $\mu$ 有相应的关系。设 $\mu$ 是 $\sigma$-有限测度，对 $\nu$ 的 [[signed-measure-and-hahn-jordan-decomposition|Jordan 分解]]中的正部、负部分别作 Lebesgue 分解。

两个绝对连续部分的差是 $\nu_{\mathrm{ac}}$。它们的密度都可积，各取一个处处有限的版本相减，就得到 $\nu_{\mathrm{ac}}$ 关于 $\mu$ 的密度，它属于 $L^1(\mu)$。两个奇异部分的差仍集中在相应的两个 $\mu$-零测集的并上，这个差就是 $\nu_{\mathrm{s}}$。

**等价刻画（小集合上的估计）.** 对任意非负测度 $\mu$ 和有限符号测度 $\nu$，$\nu\ll\mu$ 当且仅当对每个 $\varepsilon>0$，存在 $\delta>0$，使每个可测集 $A$ 都满足

$$
\mu(A)<\delta\ \Longrightarrow\
|\nu|(A)<\varepsilon.
$$

若去掉 $\nu$ 有限的条件，取 $(0,1]$ 上的 $\mathrm d\nu=x^{-1}\,\mathrm dx$。它关于长度绝对连续，但区间 $(0,1/n]$ 无论多短，$\nu$ 在其上都取无穷大。

## 关联

**条件期望.** 设 $Y$ 是概率空间 $(\Omega,\mathcal F,P)$ 上的可积实随机变量，$\mathcal G$ 是 $\mathcal F$ 的子 $\sigma$-代数。只考虑 $\mathcal G$ 中的事件，在 $(\Omega,\mathcal G)$ 上定义有限符号测度

$$
\nu_Y(G)=\int_G Y\,\mathrm dP.
$$

若 $P(G)=0$，$Y$ 在 $G$ 的每个可测子集上的积分都为零，故 $\nu_Y\ll P|_{\mathcal G}$。相应的导数

$$
M=\frac{\mathrm d\nu_Y}{\mathrm d(P|_{\mathcal G})}
$$

是 $\mathcal G$-可测的可积函数，在每个 $G\in\mathcal G$ 上与 $Y$ 的积分相等。因此 $M$ 是[[conditional-expectation|条件期望]] $\mathbb E_P[Y\mid\mathcal G]$ 的一个版本。

**不同时刻的密度.** 设 $0<T<\infty$，$(\mathcal F_t)_{0\le t\le T}$ 是[[filtration-and-stopping-time|滤流]]，也称滤过。在 $(\Omega,\mathcal F_T,P)$ 上取可积随机变量 $Z_T$。假设 $Z_T>0$ 几乎必然成立，且 $\mathbb E_P[Z_T]=1$。令 $\mathrm dQ=Z_T\,\mathrm dP$，就得到与 $P$ 等价的概率测度 $Q$。

固定 $t\in[0,T]$。记 $P_t,Q_t$ 为 $P,Q$ 在 $\mathcal F_t$ 上的限制。对每个 $G\in\mathcal F_t$ 都有

$$
Q_t(G)=\int_G Z_T\,\mathrm dP.
$$

在这个积分中，可以把 $Z_T$ 换成它对 $\mathcal F_t$ 的条件期望

$$
Z_t=\mathbb E_P[Z_T\mid\mathcal F_t].
$$

这样每个 $G$ 上的积分都不变，而 $Z_t$ 是 $\mathcal F_t$-可测的。因此 $Z_t$ 是 $\mathrm dQ_t/\mathrm dP_t$ 的一个版本。由于 $Q_t\sim P_t$，对每个固定的 $t$ 都有 $Z_t>0$ 几乎必然成立。称 $(Z_t)_{0\le t\le T}$ 为**密度过程**。由条件期望的塔性质，它是 $P$ 下的[[martingale|鞅]]。

**换测度下的 Bayes 公式.** 给定 $Y\in L^1(Q)$，怎样用 $P$ 下的条件期望来计算 $\mathbb E_Q[Y\mid\mathcal F_t]$？先取条件期望和先换测度，用到的密度有所不同。

![交换方块的上边和下边分别从 Q 和 Q_t 下的可积函数空间出发，乘以终值密度和时刻 t 的密度，到达 P 和 P_t 下的可积函数空间。两条竖直箭头分别是在 Q 和 P 下关于时刻 t 取条件期望。](#fig-3)
*两条路径都把 $Y$ 送到 $L^1(P_t)$ 中的同一个元素。若先取条件期望，所得的函数就是 $\mathcal F_t$-可测的，因而可以用 $Z_t$ 换测度。*

事实上，令 $U=\mathbb E_Q[Y\mid\mathcal F_t]$。由换测度公式，$Z_tU$ 和 $Z_TY$ 都关于 $P$ 可积。对每个 $G\in\mathcal F_t$，有

$$
\begin{aligned}
\int_G Z_t U\,\mathrm dP
&=\int_G U\,\mathrm dQ\\
&=\int_G Y\,\mathrm dQ\\
&=\int_G Z_TY\,\mathrm dP.
\end{aligned}
$$

因此 $Z_t U$ 是 $\mathbb E_P[Z_TY\mid\mathcal F_t]$ 的一个版本。由于 $Z_t$ 几乎必然为正，可以除以 $Z_t$，得到在 $P$ 和 $Q$ 下都几乎必然成立的等式

$$
\mathbb E_Q[Y\mid\mathcal F_t]
=\frac{\mathbb E_P[Z_TY\mid\mathcal F_t]}{Z_t}.
$$

**风险中性测度.** 等价的概率测度有相同的零测集。在无股息的 Black–Scholes 模型中，若以现金账户 $B$ 为计价资产，要使与 $P$ 等价的 $Q$ 成为[[risk-neutral-measure|风险中性测度]]，还须使贴现股价 $S/B$ 在 $Q$ 下成为鞅。[[girsanov-theorem|Girsanov 定理]]说明换测度时股价方程中的漂移如何变化，从而可以按这个要求选取密度。

## 补充

### 密度与分解的证明

**密度的存在与唯一性.** 先设 $\mu,\nu$ 有限且 $\nu\ll\mu$。《[[signed-measure-and-hahn-jordan-decomposition|符号测度与 Hahn–Jordan 分解]]》的补充“用正集构造密度”给出了一个非负可测函数 $h$，满足

$$
\int_A h\,\mathrm d\mu=\nu(A)
\qquad(A\in\mathcal F).
$$

由于 $\nu(X)<\infty$，可在一个 $\mu$-零测集上把 $h$ 改成零，使它处处有限。若 $h_1,h_2$ 都是这样的密度，令 $A_n=\{h_1\ge h_2+1/n\}$。于是

$$
\begin{aligned}
\nu(A_n)&=\int_{A_n}h_1\,\mathrm d\mu\\
&\ge\nu(A_n)+\tfrac1n\mu(A_n).
\end{aligned}
$$

两边的 $\nu(A_n)$ 都有限，所以 $\mu(A_n)=0$。取并就得到 $\mu(\{h_1>h_2\})=0$。交换两者可知 $h_1=h_2$ 在 $\mu$ 意义下几乎处处成立。

现在只假设 $\mu,\nu$ 是 $\sigma$-有限测度且 $\nu\ll\mu$。取 $U_n\uparrow X$ 和 $V_n\uparrow X$，使 $\mu(U_n)<\infty$ 且 $\nu(V_n)<\infty$。令 $E_0=\varnothing$，对 $n\ge1$ 令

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

由于 $\mathrm d\mu=f\,\mathrm d\rho$，要把 $g\,\mathrm d\rho$ 写成 $h\,\mathrm d\mu$，就要将 $g$ 除以 $f$。先看不能相除的地方。令 $S=\{f=0\}$，则 $\mu(S)=\int_S f\,\mathrm d\rho=0$。令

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

设 $\mu$ 是非负测度，$\nu$ 是有限符号测度。若 $\nu\ll\mu$ 但估计不成立，就存在 $\varepsilon>0$ 和可测集 $A_n$，使

$$
\mu(A_n)<2^{-n},\qquad
|\nu|(A_n)\ge\varepsilon.
$$

令 $B_k=\bigcup_{n\ge k}A_n$，$B=\bigcap_k B_k$。由于 $\mu(B_k)\le\sum_{n\ge k}2^{-n}$，有 $\mu(B)=0$。另一方面，$|\nu|(B_k)\ge\varepsilon$。因为 $|\nu|$ 有限，沿 $B_k\downarrow B$ 取极限得到

$$
|\nu|(B)=\lim_{k\to\infty}|\nu|(B_k)
\ge\varepsilon,
$$

与绝对连续性矛盾。反过来，若估计成立，取 $\mu(A)=0$，则对每个 $\varepsilon>0$ 都有 $|\nu|(A)<\varepsilon$，故 $|\nu|(A)=0$。

# Radon–Nikodym theorem and Lebesgue decomposition

A uniform draw from $[0,1]$ hits the midpoint with probability zero. Suppose instead that we sometimes choose the midpoint directly and otherwise draw uniformly. The midpoint now has positive probability. Does this distribution still have a density with respect to length?

On the Borel sets of $[0,1]$, write $\nu$ for the distribution and $\lambda$ for [[lebesgue-measure|Lebesgue measure]]. A density $h$ with respect to $\lambda$ would have to satisfy

$$
\nu(A)=\int_A h\,\mathrm d\lambda
$$

for every Borel set $A$. Take $A=\{1/2\}$. The left side is positive, but the integral on the right is zero because $\lambda(A)=0$. Such a density cannot exist.

The uniform part of the distribution still has a density. The **Lebesgue decomposition theorem** separates this part from the one concentrated on a $\lambda$-null set.

Testing the integral on arbitrary null sets gives a necessary condition. If a measure $\nu$ has a density with respect to $\mu$, then every $\mu$-null set must be $\nu$-null. The **Radon–Nikodym theorem** says that when both measures are $\sigma$-finite, this condition is also sufficient.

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

In both theorems below, $\mu$ and $\nu$ are assumed to be $\sigma$-finite.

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

These are the **absolutely continuous part** and the **singular part** of $\nu$ with respect to $\mu$. Since $\nu_{\mathrm{ac}}\le\nu$, the absolutely continuous part is also $\sigma$-finite. Applying the Radon–Nikodym theorem to this part gives

$$
\begin{aligned}
\nu(A)&=\int_A h\,\mathrm d\mu+\nu_{\mathrm{s}}(A),\\
h&=\frac{\mathrm d\nu_{\mathrm{ac}}}{\mathrm d\mu}.
\end{aligned}
$$

## Examples

**A uniform distribution and a point mass.** Let $\lambda$ denote length on the Borel sets of $[0,1]$. Suppose we choose the midpoint $a=1/2$ with probability $1/3$ and otherwise draw uniformly from $[0,1]$. Write $\delta_a$ for unit mass at $a$. The resulting distribution is

$$
\nu=\tfrac23\lambda+\tfrac13\delta_a.
$$

How do the two terms appear in the [[pushforward-measure-and-distribution|distribution function]] $F(x)=\nu([0,x])$? Move the right endpoint of $[0,x]$ from $0$ to $1$. The contribution from the uniform draw grows in proportion to the length of the interval. The point mass contributes as soon as $x$ reaches $a$. Thus on $[0,1]$,

$$
F(x)=\tfrac23 x+\tfrac13\mathbf1_{\{x\ge a\}}.
$$

![The distribution function increases linearly from zero, jumps from one third to two thirds at the midpoint, and continues with the same slope to one. At the jump the lower endpoint is open and the upper endpoint is closed.](#fig-1)
*As soon as the right endpoint reaches the midpoint, the interval includes it. The filled dot gives the function value and the open dot its left limit. Their vertical separation is the probability of the midpoint.*

With respect to $\lambda$, the absolutely continuous part of $\nu$ is $\tfrac23\lambda$ and the singular part is the point mass $\tfrac13\delta_a$. The former has constant density $2/3$. Since $\lambda(\{a\})=0$, changing this density at $a$ leaves its integral over every Borel set unchanged.

Keep $\nu$ fixed and change the reference measure to $\rho=\lambda+\delta_a$. Since $\rho(\{a\})=1$, the integral over $\{a\}$ can equal $1/3$ only if the density at $a$ is $1/3$. Set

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
&=\tfrac23\lambda(A)+\tfrac13\delta_a(A)\\
&=\nu(A).
\end{aligned}
$$

Now the whole distribution has a density and its singular part is zero.

**The Cantor distribution.** Let us return to Lebesgue measure. Does every distribution with no point masses have a density with respect to it?

Remove the open middle third $(1/3,2/3)$ of $[0,1]$, then remove the open middle third of each remaining closed interval, and continue. Put $C_0=[0,1]$, write $C_n$ for the union of the intervals left after step $n$, and let $C=\bigcap_n C_n$ be the Cantor set.

To choose a random point in $C$, start with $[0,1]$. At each step toss a fair coin independently of the preceding tosses. Of the two intervals left after removing the open middle third of the current interval, choose the left one on heads and the right one on tails. The chosen intervals are nested and their lengths tend to zero, so their intersection consists of a single point.

The left endpoint at step $n$ depends only on the first $n$ tosses, so it is a random variable. The sequence of left endpoints converges to the point in the intersection. The law $\mu_C$ of this random point is the **Cantor distribution**.

![Starting with the unit interval, the first three steps leave two, four and eight intervals. The thicker segments follow the choices left, right, left. The probabilities that the random point lies in the highlighted interval in each row are one, one half, one quarter and one eighth, from top to bottom.](#fig-2)
*The thicker segments mark the intervals $I_n$ obtained by choosing left, then right, then left. Each interval in $C_n$ corresponds to exactly one sequence of $n$ tosses. By independence, the random point lies in any given interval in that row with probability $2^{-n}$.*

Adding the lengths and probabilities of the $2^n$ disjoint intervals of length $3^{-n}$ in $C_n$ gives

$$
\lambda(C_n)=(2/3)^n,\qquad \mu_C(C_n)=1.
$$

Since $C_n\downarrow C$, taking limits gives $\lambda(C)=0$ and $\mu_C(C)=1$. Thus $\mu_C\perp\lambda$, and $\mu_C$ has no density with respect to $\lambda$.

Yet each point of $C$ lies in just one of the intervals at step $n$. Its probability is at most $2^{-n}$ for every $n$, hence zero.

The distribution function $F_C(x)=\mu_C([0,x])$ is the **Cantor function** or **Cantor staircase**. Since no point has positive probability, the function has no jumps and is continuous. It is constant on each removed interval because the random point never falls there. We call a distribution **singular continuous** if it is singular with respect to Lebesgue measure and its distribution function is continuous.

**A reference measure that is not $\sigma$-finite.** Now take counting measure $\#$ on the Borel sets of $[0,1]$ as the reference measure and ask whether $\lambda$ has a density with respect to it. Only the empty set has counting measure zero, so $\lambda\ll\#$. But each set of finite counting measure has only finitely many points, and countably many such sets cannot cover $[0,1]$.

If $\lambda$ had density $h$ with respect to $\#$, we would have, for every $x\in[0,1]$,

$$
h(x)=\int_{\{x\}}h\,\mathrm d\#
=\lambda(\{x\})=0.
$$

The integral over the whole interval would then vanish, contradicting $\lambda([0,1])=1$.

## Properties

**Vanishing of the singular part.** Let $\mu,\nu$ be $\sigma$-finite. If $\nu\ll\mu$, then $\nu=\nu+0$ is already a Lebesgue decomposition. By uniqueness, $\nu_{\mathrm{s}}=0$. Conversely, if the singular part vanishes, $\nu=\nu_{\mathrm{ac}}\ll\mu$.

**Change of measure.** Let $\mu,\nu$ be $\sigma$-finite with $\nu\ll\mu$, and take $h=\mathrm d\nu/\mathrm d\mu$. For a nonnegative measurable function or a $\nu$-integrable function $g$,

$$
\int_X g\,\mathrm d\nu
=\int_X gh\,\mathrm d\mu.
$$

For $g=\mathbf1_A$ this is the definition of a density. Linearity gives the formula for nonnegative simple functions and the [[convergence-theorems-of-integration|monotone convergence theorem]] extends it to all nonnegative measurable functions. If $g$ is integrable, apply the formula first to $|g|$ to see that $gh$ is $\mu$-integrable. For real functions we can then subtract the integrals of the positive and negative parts. For complex functions, apply this result to the real and imaginary parts separately.

**Chain rule.** Suppose a third $\sigma$-finite measure $\eta$ satisfies $\eta\ll\nu$. Put $k=\mathrm d\eta/\mathrm d\nu$ and apply the change of measure formula to $\mathbf1_A k$. This gives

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

We may choose versions of the densities that are finite everywhere. Two measurable versions of $k$ can differ only on a $\nu$-null set $N$. Since $\int_N h\,\mathrm d\mu=0$, the nonnegative function $h$ vanishes $\mu$-almost everywhere on $N$. Thus the product remains unchanged $\mu$-almost everywhere.

If $\nu\sim\mu$, then $\nu(\{h=0\})=0$ implies that $h>0$ $\mu$-almost everywhere. Taking $\eta=\mu$ in the chain rule gives

$$
\frac{\mathrm d\mu}{\mathrm d\nu}
=\frac1h\qquad(\mu\text{-a.e.}).
$$

**Finite signed measures.** For a finite signed measure $\nu$, absolute continuity and singularity refer to the corresponding properties of the total variation measure $|\nu|$ relative to $\mu$. For $\sigma$-finite $\mu$, apply the Lebesgue decomposition to each of the two measures in the [[signed-measure-and-hahn-jordan-decomposition|Jordan decomposition]] of $\nu$.

The difference of the two absolutely continuous parts gives $\nu_{\mathrm{ac}}$. Both densities are integrable. Taking versions that are finite everywhere and subtracting them gives a density of $\nu_{\mathrm{ac}}$ in $L^1(\mu)$. The difference of the two singular parts is concentrated on the union of their respective $\mu$-null sets and gives $\nu_{\mathrm{s}}$.

**Equivalent characterization by a bound on small sets.** For any nonnegative measure $\mu$ and finite signed measure $\nu$, we have $\nu\ll\mu$ if and only if for each $\varepsilon>0$ there exists $\delta>0$ such that every measurable $A$ satisfies

$$
\mu(A)<\delta\ \Longrightarrow\
|\nu|(A)<\varepsilon.
$$

To see why finiteness matters, take $\mathrm d\nu=x^{-1}\,\mathrm dx$ on $(0,1]$. This measure is absolutely continuous with respect to length, yet it gives infinite mass to every interval $(0,1/n]$, however short.

## Connections

**Conditional expectation.** Let $Y$ be an integrable real random variable on $(\Omega,\mathcal F,P)$, and let $\mathcal G$ be a sub-$\sigma$-algebra of $\mathcal F$. Restrict attention to events in $\mathcal G$ and define a finite signed measure on $(\Omega,\mathcal G)$ by

$$
\nu_Y(G)=\int_G Y\,\mathrm dP.
$$

If $P(G)=0$, the integral of $Y$ over every measurable subset of $G$ vanishes. Thus $\nu_Y\ll P|_{\mathcal G}$. The derivative

$$
M=\frac{\mathrm d\nu_Y}{\mathrm d(P|_{\mathcal G})}
$$

is $\mathcal G$-measurable and integrable. Its integral over every $G\in\mathcal G$ equals that of $Y$, so it is a version of the [[conditional-expectation|conditional expectation]] $\mathbb E_P[Y\mid\mathcal G]$.

**Densities at different times.** Let $0<T<\infty$ and let $(\mathcal F_t)_{0\le t\le T}$ be a [[filtration-and-stopping-time|filtration]]. On $(\Omega,\mathcal F_T,P)$ take an integrable random variable $Z_T>0$ almost surely with $\mathbb E_P[Z_T]=1$. Setting $\mathrm dQ=Z_T\,\mathrm dP$ defines a probability measure $Q$ equivalent to $P$.

Fix $t\in[0,T]$ and let $P_t,Q_t$ denote the restrictions of $P,Q$ to $\mathcal F_t$. For every $G\in\mathcal F_t$,

$$
Q_t(G)=\int_G Z_T\,\mathrm dP.
$$

In this integral we may replace $Z_T$ by its conditional expectation

$$
Z_t=\mathbb E_P[Z_T\mid\mathcal F_t].
$$

The integrals over all such $G$ are unchanged, and $Z_t$ is $\mathcal F_t$-measurable. Thus it is a version of $\mathrm dQ_t/\mathrm dP_t$. Since $Q_t\sim P_t$, we have $Z_t>0$ almost surely for each fixed $t$. The **density process** $(Z_t)_{0\le t\le T}$ is a [[martingale|martingale]] under $P$ by the tower property of conditional expectation.

**Bayes’ formula for a change of measure.** Given $Y\in L^1(Q)$, how can we compute $\mathbb E_Q[Y\mid\mathcal F_t]$ using conditional expectation under $P$? The density we use depends on whether we condition before or after changing measure.

![In the commutative square, multiplication by the terminal density maps integrable functions under Q to integrable functions under P. The lower arrow uses the density at time t for the restricted measures. The vertical arrows are conditional expectations given the information at time t under Q and P, respectively.](#fig-3)
*Both routes send $Y$ to the same element of $L^1(P_t)$. Conditioning first gives an $\mathcal F_t$-measurable function, so the change of measure then uses $Z_t$.*

Indeed, put $U=\mathbb E_Q[Y\mid\mathcal F_t]$. The change of measure formula makes both $Z_tU$ and $Z_TY$ integrable under $P$. For every $G\in\mathcal F_t$,

$$
\begin{aligned}
\int_G Z_t U\,\mathrm dP
&=\int_G U\,\mathrm dQ\\
&=\int_G Y\,\mathrm dQ\\
&=\int_G Z_TY\,\mathrm dP.
\end{aligned}
$$

Hence $Z_t U$ is a version of $\mathbb E_P[Z_TY\mid\mathcal F_t]$. Since $Z_t$ is strictly positive almost surely, we can divide by it to obtain, almost surely under both $P$ and $Q$,

$$
\mathbb E_Q[Y\mid\mathcal F_t]
=\frac{\mathbb E_P[Z_TY\mid\mathcal F_t]}{Z_t}.
$$

**Risk-neutral measure.** Equivalent probability measures have the same null sets. In the Black–Scholes model without dividends, with the money market account $B$ as numeraire, a [[risk-neutral-measure|risk-neutral measure]] $Q$ must also make the discounted stock price $S/B$ a martingale. [[girsanov-theorem|Girsanov’s theorem]] describes how the change of measure affects the drift in the stock price equation, allowing us to choose a density that meets this condition.

## Supplements

### Proof of the two theorems

**Existence and uniqueness of the density.** Suppose first that $\mu,\nu$ are finite and $\nu\ll\mu$. The supplement “Constructing a density using a positive set” in the entry on [[signed-measure-and-hahn-jordan-decomposition|Hahn decomposition]] constructs a nonnegative measurable function $h$ satisfying

$$
\int_A h\,\mathrm d\mu=\nu(A)
\qquad(A\in\mathcal F).
$$

Since $\nu(X)<\infty$, we may set $h$ to zero on a $\mu$-null set to make it finite everywhere. Given two such densities $h_1,h_2$, let $A_n=\{h_1\ge h_2+1/n\}$. Then

$$
\begin{aligned}
\nu(A_n)&=\int_{A_n}h_1\,\mathrm d\mu\\
&\ge\nu(A_n)+\tfrac1n\mu(A_n).
\end{aligned}
$$

Since $\nu(A_n)$ is finite, $\mu(A_n)=0$. Taking the union gives $\mu(\{h_1>h_2\})=0$. Interchanging the densities shows that $h_1=h_2$ $\mu$-almost everywhere.

Now suppose $\mu,\nu$ are $\sigma$-finite and $\nu\ll\mu$. Choose $U_n\uparrow X$ and $V_n\uparrow X$ with $\mu(U_n)<\infty$ and $\nu(V_n)<\infty$. Put $E_0=\varnothing$ and for $n\ge1$ set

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

Since $\mathrm d\mu=f\,\mathrm d\rho$, writing $g\,\mathrm d\rho$ as $h\,\mathrm d\mu$ calls for dividing $g$ by $f$. Consider first the set where division fails. For $S=\{f=0\}$ we have $\mu(S)=\int_S f\,\mathrm d\rho=0$. Set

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

Let $\mu$ be a nonnegative measure and $\nu$ a finite signed measure. If $\nu\ll\mu$ but the bound fails, there are $\varepsilon>0$ and measurable sets $A_n$ such that

$$
\mu(A_n)<2^{-n},\qquad
|\nu|(A_n)\ge\varepsilon.
$$

Set $B_k=\bigcup_{n\ge k}A_n$ and $B=\bigcap_k B_k$. Since $\mu(B_k)\le\sum_{n\ge k}2^{-n}$, we have $\mu(B)=0$. On the other hand, $|\nu|(B_k)\ge\varepsilon$. Finiteness of $|\nu|$ allows us to take the limit along $B_k\downarrow B$, giving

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
