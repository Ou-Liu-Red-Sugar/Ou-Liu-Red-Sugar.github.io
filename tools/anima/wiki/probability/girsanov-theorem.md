+++
order = 9
catalog_order = 459
related = ["brownian-motion", "martingale", "radon-nikodym-and-lebesgue-decomposition", "ito-integral", "ito-lemma", "risk-neutral-measure", "quadratic-variation", "stochastic-differential-equation", "filtration-and-stopping-time", "conditional-expectation"]
aliases = ["Cameron–Martin–Girsanov"]
keywords = [
  "测度变换", "换测度", "change of measure", "Cameron–Martin–Girsanov 定理", "Cameron-Martin-Girsanov theorem",
  "Doléans–Dade 随机指数", "stochastic exponential", "密度过程", "density process", "Novikov 条件", "Kazamaki 条件",
  "市场风险价格", "market price of risk", "首达时", "首次到达时刻", "逆 Gauss 分布", "逆高斯分布", "inverse Gaussian distribution",
  "变换计价单位", "change of numéraire", "重要性抽样", "importance sampling",
]
passages = [
  { url = "/learning/stochastic.pdf#page=118", order = 123 },
  { url = "/learning/stochastic.pdf#page=119", order = 123 },
  { url = "/learning/stochastic.pdf#page=117", order = 123, example = true },
  { url = "/learning/stochastic.pdf#page=136", order = 126, example = true },
  { url = "/learning/stochastic.pdf#page=101", order = 117, example = true },
]

[[sources]]
collection = "notes"
url = "/learning/stochastic.pdf#page=118"
zh = "随机过程与金融市场 PDF · 图 4.7 与定理 4.25、4.26（随机指数与换测度）"
en = "Stochastic Processes and Financial Markets PDF · Figure 4.7 and Theorems 4.25–4.26 (stochastic exponentials and changes of measure)"

[[sources]]
collection = "notes"
url = "/learning/stochastic.pdf#page=119"
zh = "随机过程与金融市场 PDF · 定理 4.26 的证明、例 4.27 与多维情形"
en = "Stochastic Processes and Financial Markets PDF · Proof of Theorem 4.26, Example 4.27 and the multidimensional case"

[[sources]]
collection = "notes"
url = "/learning/stochastic.pdf#page=117"
zh = "随机过程与金融市场 PDF · §4.6 二叉树上的概率比"
en = "Stochastic Processes and Financial Markets PDF · §4.6 (likelihood ratios on the tree)"

[[sources]]
collection = "notes"
url = "/learning/stochastic.pdf#page=136"
zh = "随机过程与金融市场 PDF · 市场风险价格与贴现股价"
en = "Stochastic Processes and Financial Markets PDF · Market price of risk and discounted stock price"

[[sources]]
collection = "notes"
url = "/learning/stochastic.pdf#page=101"
zh = "随机过程与金融市场 PDF · 定理 3.47（反射原理与首次到达时刻）"
en = "Stochastic Processes and Financial Markets PDF · Theorem 3.47 (reflection principle and first passage)"

[[sources]]
collection = "notes"
url = "/zh/notes/from-binomial-trees-to-black-scholes/"
url_en = "/en/notes/from-binomial-trees-to-black-scholes/"
zh = "从二叉树到 Black–Scholes 与波动率微笑"
en = "From Binomial Trees to Black–Scholes and the Volatility Smile"

[[references]]
author = "Michael R. Tehranchi"
title = "Stochastic Calculus"
url = "https://www.statslab.cam.ac.uk/~mrt31/StoCal/notes.pdf"
lang = "en"
locators = [{ locator = "Change of measure for continuous local martingales", page = 62 }, { locator = "Cameron–Martin–Girsanov theorem", page = 63 }, { locator = "Proof by Lévy’s characterization", page = 64 }]

[[references]]
author = "Benjamin Fehrman"
title = "Stochastic Differential Equations"
url = "https://people.maths.ox.ac.uk/fehrman/SDENotes.pdf"
lang = "en"
locators = [{ locator = "Propositions 6.10 and 6.11 (Kazamaki and Novikov)", page = 86 }]

[[references]]
author = "M. R. Grasselli and T. R. Hurd"
title = "Credit Risk Modeling"
url = "https://www.fields.utoronto.ca/programs/scientific/09-10/finance/courses/hurdnotes.pdf"
lang = "en"
locators = [{ locator = "Proposition A.10.1 (first passage with drift)", page = 125 }]

[[references]]
author = "Nicolas Privault"
title = "Change of Numéraire and Forward Measures"
url = "https://personal.ntu.edu.sg/nprivault/MA5182/change-of-numeraire-forward-measures.pdf"
lang = "en"
locators = [{ locator = "Definition 16.1", page = 4 }, { locator = "Proposition 16.5", page = 8 }]

[[references]]
author = "Phelim Boyle, Mark Broadie and Paul Glasserman"
title = "Monte Carlo Methods for Security Pricing"
url = "https://business.columbia.edu/sites/default/files-efs/pubfiles/4336/monte_carlo_methods_security_pricing.pdf"
lang = "en"
locators = [{ locator = "Importance sampling for rare events", page = 18 }]
+++

# Girsanov 定理

在逼近 [[brownian-motion|Brown 运动]]的二叉树上，只改变上行和下行的概率，能让随机游走产生漂移吗？先看一步。设这一步用时 $1/4$，位移 $\Delta X$ 为 $1/2$ 或 $-1/2$。在 $P$ 下，两个方向等可能，平均位移为零。若希望在 $Q$ 下平均位移为 $-1/4$，则上行概率 $q$ 应满足

$$
q\cdot\tfrac12-(1-q)\cdot\tfrac12=-\tfrac14,
\qquad q=\tfrac14.
$$

![从零出发，上下两个终点分别为正负二分之一。P 下两支等可能，Q 下上行概率为四分之一，下行概率为四分之三。虚线标出两个均值。](#fig-1)
*平均位移从 $0$ 降到 $-1/4$。无论向上还是向下，位移的平方都是 $1/4$。*

图中这一步用时 $1/4$，所以在 $Q$ 下，单位时间的平均位移为 $-1$。现在把每步的时长改为 $h$，位移改为 $\pm\sqrt h$，在 $P$ 下仍让两个方向等可能。若要使 $Q$ 下的漂移为常数 $-\theta$，每一步的平均位移就应当是 $-\theta h$。因此 $Q$ 下的上行概率 $q_h$ 满足

$$
\begin{aligned}
(2q_h-1)\sqrt h&=-\theta h,\\
q_h&=\tfrac12(1-\theta\sqrt h).
\end{aligned}
$$

取 $h$ 足够小，使 $|\theta|\sqrt h<1$。从 $P$ 换到 $Q$，上行概率变为原来的 $1-\theta\sqrt h$ 倍，下行概率变为原来的 $1+\theta\sqrt h$ 倍。记第 $k$ 步的位移为 $\Delta X_k$。无论这一步朝哪个方向走，相应的概率比都可以写成 $1-\theta\Delta X_k$。

整条路径的概率又变为原来的多少倍？设各步在 $P$ 下相互独立，在 $Q$ 下也相互独立。对同一条路径，将它在 $Q$ 下的概率除以在 $P$ 下的概率，就得到各步概率比的乘积

$$
\begin{aligned}
Z_T^{(n)}&=\prod_{k=1}^n(1-\theta\Delta X_k),\\
T&=nh.
\end{aligned}
$$

在树上，可以把 $Z_T^{(n)}$ 看作路径的权重。要计算一组路径在 $Q$ 下的总概率，只需把其中每条路径在 $P$ 下的概率乘以相应的权重，再求和。

到了连续时间，每条给定的 Brown 路径的概率都是零，无法再逐条相除。我们仍可以用一个随机变量 $Z_T$ 作权重，按 $P$ 取期望，算出事件 $A$ 在 $Q$ 下的概率

$$
Q(A)=\mathbb E_P[\mathbf1_A Z_T].
$$

**Girsanov 定理**用随机指数代替树上的乘积，说明怎样选取权重，使原来的标准 Brown 运动在新测度下具有指定的漂移。

## 陈述与证明

**定理（Girsanov）.** 固定 $0<T<\infty$。在概率空间 $(\Omega,\mathcal F,P)$ 上给定满足通常条件的[[filtration-and-stopping-time|滤流]]（也称滤过）$(\mathcal F_t)$。设 $W$ 是关于该滤流的 $d$ 维标准 Brown 运动，$\theta$ 是取值于 $\mathbb R^d$ 的可预测过程，且几乎必然有

$$
\int_0^T\|\theta_s\|^2\,\mathrm ds<\infty.
$$

对 $0\le t\le T$，记

$$
\begin{aligned}
M_t&=-\int_0^t\theta_s\cdot\mathrm dW_s,\\
[M]_t&=\int_0^t\|\theta_s\|^2\,\mathrm ds,\\
Z_t&=\exp\!\left(M_t-\tfrac12[M]_t\right).
\end{aligned}
$$

设 $M$ 的 Doléans–Dade 随机指数 $Z$ 在 $[0,T]$ 上是 $P$ 下的真鞅。在 $\mathcal F_T$ 上定义测度 $Q$，令它相对于 $P$ 的 [[radon-nikodym-and-lebesgue-decomposition|Radon–Nikodym 密度]]为

$$
\frac{\mathrm dQ}{\mathrm dP}=Z_T.
$$

则 $Q$ 是与 $P$ 等价的概率测度，过程

$$
\widetilde W_t=W_t+\int_0^t\theta_s\,\mathrm ds
$$

在 $Q$ 下是关于原滤流的 $d$ 维标准 Brown 运动。

**证明.** 由于 $Z_T>0$ 且 $\mathbb E_P Z_T=Z_0=1$，$Q$ 确为与 $P$ 等价的概率测度。限制在 $\mathcal F_t$ 上时，$Q$ 相对于 $P$ 的密度为 $Z_t=\mathbb E_P[Z_T\mid\mathcal F_t]$。因此要验证 $\widetilde W$ 在 $Q$ 下的局部鞅性，我们先在 $P$ 下考察乘积 $Z\widetilde W$。

固定一个分量 $i$。由 [[ito-lemma|Itô 公式]]和二次协变差的计算法则，

$$
\begin{aligned}
\mathrm dZ_t&=-Z_t\,\theta_t\cdot\mathrm dW_t,\\
\mathrm d[Z,\widetilde W^i]_t
&=-Z_t\theta_t^i\,\mathrm dt.
\end{aligned}
$$

在乘积公式中，二次协变差项恰好抵消 $Z_t\,\mathrm d\widetilde W_t^i$ 中的漂移项，留下

$$
\mathrm d(Z_t\widetilde W_t^i)
=Z_t\,\mathrm dW_t^i+\widetilde W_t^i\,\mathrm dZ_t.
$$

这只说明乘积是 $P$ 下的局部鞅。为了用鞅的条件期望等式，我们先把 $\widetilde W$ 停在有界范围内。对正整数 $n$，令

$$
\begin{aligned}
\tau_n&=\inf\{0\le t\le T:\|\widetilde W_t\|\ge n\}\wedge T,\\
Y_t&=\widetilde W_{t\wedge\tau_n}^i.
\end{aligned}
$$

这里仅停下 $\widetilde W$。到 $\tau_n$ 为止，乘积公式中的两项相互抵消。此后 $Y$ 保持不变，乘积 $Z_tY_t$ 用的仍是时刻 $t$ 的密度。因此 $ZY$ 仍是局部鞅。

对任意不超过 $T$ 的停时 $\rho$，由可选抽样定理有 $Z_\rho=\mathbb E_P[Z_T\mid\mathcal F_\rho]$。这些条件期望来自同一个可积随机变量，因而一致可积。由 $|Z_\rho Y_\rho|\le nZ_\rho$，$ZY$ 在这些停时处的取值也一致可积，所以 $ZY$ 是真鞅。

取 $0\le s\le t\le T$ 和 $A\in\mathcal F_s$。利用 $ZY$ 的鞅性，分别在时刻 $t$ 和 $s$ 用密度换算期望，得

$$
\begin{aligned}
\mathbb E_Q[\mathbf1_A Y_t]
&=\mathbb E_P[\mathbf1_A Z_t Y_t]\\
&=\mathbb E_P[\mathbf1_A Z_s Y_s]\\
&=\mathbb E_Q[\mathbf1_A Y_s].
\end{aligned}
$$

故 $Y$ 是 $Q$ 下的鞅。连续路径在 $[0,T]$ 上有界，所以对几乎每条路径，$n$ 足够大时都有 $\tau_n=T$。这就证明了 $\widetilde W$ 是 $Q$ 下从零出发的连续局部鞅。

连续的有限变差项不影响二次协变差。由于测度等价，按分割计算二次协变差时，依概率收敛的极限也不变。因此

$$
[\widetilde W^i,\widetilde W^j]_t
=[W^i,W^j]_t=\delta_{ij}t.
$$

由 Lévy 刻画，$\widetilde W$ 在 $Q$ 下是标准 Brown 运动。

## 例子

**常数漂移.** 设 $d=1$，$\theta$ 是常数。在 $P$ 下，对 $0\le s\le t\le T$，增量 $W_t-W_s$ 独立于 $\mathcal F_s$，服从 $\mathcal N(0,t-s)$，所以

$$
\mathbb E_P\big[\mathrm e^{-\theta(W_t-W_s)}\big]
=\mathrm e^{\theta^2(t-s)/2}.
$$

这个因子正好抵消随机指数在 $[s,t]$ 上的修正项，于是

$$
\begin{aligned}
Z_t&=\exp(-\theta W_t-\tfrac12\theta^2t),\\
\mathbb E_P[Z_t\mid\mathcal F_s]&=Z_s,\qquad s\le t.
\end{aligned}
$$

因此 $Z$ 是真鞅。由定理，$\widetilde W$ 在 $Q$ 下是标准 Brown 运动。由于 $W_t=\widetilde W_t-\theta t$，此时 $W_t$ 服从 $\mathcal N(-\theta t,t)$。

取 $\theta=1$，$t=1/4$，$W_t$ 的均值就是图中的 $-1/4$，方差为 $1/4$。在树上，$1/4$ 是一步位移的平方，计算方差还要减去均值的平方，得到 $1/4-(-1/4)^2=3/16$。

一般地，固定 $T$，取 $h=T/n$。各步在 $Q$ 下相互独立，所以总位移 $X_T^{(n)}=\sum_{k=1}^n\Delta X_k$ 的方差为 $n(h-\theta^2h^2)=T-\theta^2Th$。当 $h\to0$ 时，这个方差趋于 $T$，与连续时间模型在时刻 $T$ 的方差一致。

随机指数中的修正项又是怎样从树上的概率比中得到的？对开头的乘积取对数，作 Taylor 展开并利用 $(\Delta X_k)^2=h$，得到

$$
\begin{aligned}
\log Z_T^{(n)}
&=\sum_{k=1}^n\log(1-\theta\Delta X_k)\\
&=-\theta X_T^{(n)}-\tfrac12\theta^2T\\
&\quad+O(T\sqrt h).
\end{aligned}
$$

固定 $\theta$ 时，每步的余项为 $O(h^{3/2})$，在固定时间 $T$ 内累加后趋于零。各步的二次项之和恰好是 $-[M]_T/2$。在 $P$ 下，由中心极限定理，$X_T^{(n)}$ 依分布收敛到 $W_T$，因而 $Z_T^{(n)}$ 依分布收敛到 $Z_T$。

**市场风险价格.** 设股票不支付股息，初始价格 $S_0>0$，漂移率 $\mu$、波动率 $\sigma>0$ 和无风险利率 $r$ 都是常数。股价在现实测度 $P$ 下满足

$$
\frac{\mathrm dS_t}{S_t}=\mu\,\mathrm dt+\sigma\,\mathrm dW_t.
$$

代入 $\mathrm dW_t=\mathrm d\widetilde W_t-\theta\,\mathrm dt$，可知贴现股价 $\mathrm e^{-rt}S_t$ 在 $Q$ 下的漂移率为 $\mu-\sigma\theta-r$。要让贴现股价成为鞅，先令这个漂移率为零，得到

$$
\mu-\sigma\theta=r,
\qquad \theta=\frac{\mu-r}{\sigma}.
$$

这里的 $\theta$ 称为**市场风险价格**。在这个一维模型里，它就是股票的瞬时 Sharpe 比率。此时

$$
\begin{aligned}
\frac{\mathrm dS_t}{S_t}&=r\,\mathrm dt+\sigma\,\mathrm d\widetilde W_t,\\
\mathrm e^{-rt}S_t
&=S_0\exp\!\left(\sigma\widetilde W_t-\tfrac12\sigma^2t\right).
\end{aligned}
$$

和常数漂移的例子一样，利用 $\widetilde W$ 在 $Q$ 下的独立正态增量，就能验证贴现股价确为真鞅。

**严格局部鞅.** 随机指数严格为正就能用作概率密度吗？取三维标准 Brown 运动 $W$，令 $B_t=x+W_t$，其中 $a=\|x\|>0$。取

$$
\theta_t=\frac{B_t}{\|B_t\|^2}.
$$

若 $B_t=0$，约定 $\theta_t=0$。如补充中所证，$B$ 几乎必然不经过原点。由连续性，$\|B_t\|$ 在 $[0,T]$ 上的最小值几乎必然为正。因此 $\theta$ 沿几乎每条路径都有界，满足定理中的积分条件，但这个界随路径而变。对相应的随机指数，有

$$
\begin{aligned}
Z_t&=\frac{a}{\|B_t\|},\\
\mathbb E_P Z_T
&=\mathbb E_P\!\left[\frac{a}{\max(a,\|W_T\|)}\right]<1.
\end{aligned}
$$

因此 $Z$ 是[[martingale|严格局部鞅]]。$Z_T\,\mathrm dP$ 的总质量不足 $1$，不能直接作为定理中的 $Q$。

## 性质

**鞅性判据.** 如何排除候选密度总质量不足 $1$ 的情形？由 Itô 公式，定理中的随机指数 $Z$ 总是从 $1$ 出发的正局部鞅。它是真鞅当且仅当 $\mathbb E_P Z_T=1$。事实上，非负局部鞅是上鞅，故对 $s\le t\le T$，

$$
\begin{aligned}
1\ge\mathbb E_P Z_s\ge\mathbb E_P Z_t\ge\mathbb E_P Z_T,\\
Z_s-\mathbb E_P[Z_t\mid\mathcal F_s]\ge0.
\end{aligned}
$$

若终点期望为 $1$，上述非负差的期望就是零，故这个差几乎必然为零。反过来，真鞅的期望保持不变。

也可以直接检查 $\theta$。**Novikov 条件**

$$
\mathbb E_P\exp\!\left(\tfrac12\int_0^T
\|\theta_s\|^2\,\mathrm ds\right)<\infty
$$

足以保证 $Z$ 是真鞅。例如，若有一个与路径无关的常数 $K$ 使得 $\|\theta_s\|\le K$，则指数中的量至多为 $K^2T/2$。另一个充分条件是 **Kazamaki 条件**，即 $(\exp(M_t/2))_{0\le t\le T}$ 是一致可积的下鞅。

**可预测代表.** 定理要求 $\theta$ 可预测。若 $\theta$ 渐进可测，且几乎每条路径在 $[0,T]$ 上平方可积，我们可以用向后平均来构造一个可预测代表。由于 $T$ 有限，这些路径也都可积。令

$$
A^{(n)}_t=n\int_{(t-1/n)^+}^t\theta_s\,\mathrm ds.
$$

在路径不可积的零测集上，令这些过程恒为零。每个 $A^{(n)}$ 都连续且适应，因而可预测。逐点取极限，在极限不存在的地方置零，所得过程仍然可预测。由 Lebesgue 微分定理，它与 $\theta$ 关于 $\mathrm dt\otimes P$ 几乎处处相等。因此用这个可预测代表代替 $\theta$，定理中的时间积分和 Itô 积分都不变。

**漂移与扩散系数.** 对 $W$ 驱动的 $k$ 维过程 $X$，换测度会改变哪些系数？设 $b$ 是渐进可测的 $k$ 维向量过程，$\sigma$ 是可预测的 $k\times d$ 矩阵过程。矩阵取 Frobenius 范数，并假设几乎必然有

$$
\int_0^T\big(\|b_s\|+\|\sigma_s\|^2\big)\,\mathrm ds<\infty.
$$

由 Cauchy–Schwarz 不等式，$\sigma\theta$ 在时间上几乎必然可积。代入 $W$ 与 $\widetilde W$ 的关系，得到

$$
\begin{aligned}
\mathrm dX_t&=b_t\,\mathrm dt+\sigma_t\,\mathrm dW_t\\
&=(b_t-\sigma_t\theta_t)\,\mathrm dt\\
&\quad+\sigma_t\,\mathrm d\widetilde W_t.
\end{aligned}
$$

扩散系数保持不变，漂移的改变量则限于 $\sigma_t$ 的列空间。例如，若 $W$ 是一维的，且 $X$ 的两个分量有相同的扩散系数，它们的漂移之差就保持不变。

取一维标准 Brown 运动 $W$ 和两个不同的正常数 $\sigma_1,\sigma_2$。能否另选一个等价测度，使 $\sigma_1 W$ 在新测度下与 $\sigma_2 W$ 在 $P$ 下有相同的路径分布？要回答这个问题，可以考察一条路径的增量平方和。取 $h=T/2^n$，对路径 $x\in C([0,T])$ 沿二进分割定义

$$
\begin{aligned}
\Delta_k x&=x(kh)-x((k-1)h),\\
V_n(x)&=\sum_{k=1}^{2^n}(\Delta_k x)^2.
\end{aligned}
$$

固定 $i\in\{1,2\}$ 和 $n$，各段增量 $\sigma_i\Delta_k W$ 在 $P$ 下相互独立，都服从 $\mathcal N(0,\sigma_i^2 h)$，因此

$$
\begin{aligned}
\mathbb E_P V_n(\sigma_i W)&=\sigma_i^2T,\\
\operatorname{Var}_P V_n(\sigma_i W)&=2\sigma_i^4T^2\,2^{-n}.
\end{aligned}
$$

沿这列二进分割，方差对 $n$ 求和有限。由 Chebyshev 不等式和 Borel–Cantelli 引理，$V_n(\sigma_i W)$ 几乎必然收敛到[[quadratic-variation|二次变差]] $\sigma_i^2T$。这两个极限值不同，因而两种路径分布分别集中在两个不相交的 Borel 集上，互相奇异。换成等价测度会保留零测集，无法把一种分布变成另一种。

**换测度时的 Bayes 公式.** 怎样用 $P$ 下的条件期望计算 $Q$ 下的条件期望？设 $H$ 对 $\mathcal F_T$ 可测且在 $Q$ 下可积。对 $0\le s\le T$ 有

$$
\mathbb E_Q[H\mid\mathcal F_s]
=\frac{\mathbb E_P[Z_TH\mid\mathcal F_s]}{Z_s}.
$$

记右边为 $U$。它是 $\mathcal F_s$-可测的。由于 $Z_s U$ 在 $P$ 下可积，且 $Z_s$ 是时刻 $s$ 的密度，$U$ 在 $Q$ 下可积。对任意 $A\in\mathcal F_s$，有

$$
\begin{aligned}
\mathbb E_Q[\mathbf1_A U]
&=\mathbb E_P[\mathbf1_A Z_s U]\\
&=\mathbb E_P[\mathbf1_A Z_T H]\\
&=\mathbb E_Q[\mathbf1_A H].
\end{aligned}
$$

这就验证了[[conditional-expectation|条件期望]]的定义。

## 关联

**构造弱解.** 给定有界 Borel 函数 $b:[0,T]\times\mathbb R^d\to\mathbb R^d$ 和初值 $x\in\mathbb R^d$，在 $P$ 下令

$$
X_t=x+W_t,\qquad \theta_t=-b(t,X_t).
$$

过程 $(t,X_t)$ 连续且适应，故它与 Borel 函数 $-b$ 的复合 $\theta$ 可预测。由 $b$ 的有界性，Novikov 条件成立。在新测度 $Q$ 下，

$$
\mathrm dX_t=b(t,X_t)\,\mathrm dt+\mathrm d\widetilde W_t.
$$

于是 $X$ 和 $\widetilde W$ 在 $Q$ 下给出这个[[stochastic-differential-equation|随机微分方程]]的弱解，构造中不要求 $b$ 满足 Lipschitz 条件。

**首次到达时刻.** 设 $W$ 是 $P$ 下的一维标准 Brown 运动。取 $\theta=-\mu$，其中 $\mu>0$，则在 $Q$ 下，$W_t=\widetilde W_t+\mu t$。令 $\tau_a$ 为 $W$ 首次到达 $a>0$ 的时刻。先在有限时段 $[0,T]$ 内计算它的分布。为此，取有界停时 $\rho=\tau_a\wedge T$。

由可选抽样定理，$Q$ 在 $\mathcal F_\rho$ 上相对于 $P$ 的密度为 $Z_\rho=\mathbb E_P[Z_T\mid\mathcal F_\rho]$。在 $\{\tau_a\le T\}$ 上，连续性给出 $W_\rho=a$，所以

$$
Z_\rho=\exp(\mu a-\tfrac12\mu^2\tau_a).
$$

在 $P$ 下，反射原理给出 $P(\tau_a\le s)=2P(W_s\ge a)$。对 $s$ 求导就得到首次到达时刻的密度

$$
p_0(s)=\frac{a}{\sqrt{2\pi s^3}}\exp\!\left(-\frac{a^2}{2s}\right).
$$

对 $0<s\le T$，事件 $\{\tau_a\le s\}$ 属于 $\mathcal F_\rho$。用停时处的密度 $Z_\rho$ 换算这个事件的概率，得到

$$
\begin{aligned}
Q(\tau_a\le s)
&=\mathbb E_P[\mathbf 1_{\{\tau_a\le s\}} Z_\rho]\\
&=\int_0^s\mathrm e^{\mu a-\mu^2v/2}p_0(v)\,\mathrm dv.
\end{aligned}
$$

对 $s$ 求导，得到漂移为 $\mu$ 时首次到达时刻的密度

$$
\begin{aligned}
p_\mu(s)&=\mathrm e^{\mu a-\mu^2s/2}p_0(s)\\
&=\frac{a}{\sqrt{2\pi s^3}}
\exp\!\left(-\frac{(a-\mu s)^2}{2s}\right).
\end{aligned}
$$

以上计算对任意有限的 $T$ 都成立，所得的 $p_\mu(s)$ 与 $T$ 无关。现在取定义在 $[0,\infty)$ 上的标准 Brown 运动 $U$，令 $X_t=U_t+\mu t$。对每个 $T$，都在 $[0,T]$ 上按定理构造 $Q$。在这段时间内，$X$ 与 $Q$ 下的 $W$ 有相同的路径分布。这样，$X$ 首次到达 $a$ 的时刻在整个正半轴上的密度就由 $p_\mu$ 给出。

当 $t\to\infty$ 时，$U_t/t$ 几乎必然趋于零，故 $X_t/t$ 几乎必然趋于 $\mu>0$。由路径连续性，$X$ 几乎必然在有限时间内到达 $a$，所以 $p_\mu$ 的积分为 $1$。这个分布称为逆 Gauss 分布（inverse Gaussian distribution）。

**变换计价单位.** 以无风险账户 $B$ 为计价单位，记相应的[[risk-neutral-measure|风险中性测度]]为 $Q^B$。设 $N$ 是一个自融资组合的价值过程，始终严格为正，且初始相对价格 $N_0/B_0$ 是正常数。若 $N/B$ 在 $Q^B$ 下是真鞅，便可改用 $N$ 计价。相应测度 $Q^N$ 的密度过程为

$$
\left.\frac{\mathrm dQ^N}{\mathrm dQ^B}\right|_{\mathcal F_t}
=\frac{N_t/B_t}{N_0/B_0}.
$$

设 $S/B$ 也是 $Q^B$ 下的鞅。将相对价格 $S_t/N_t$ 乘以时刻 $t$ 的密度，所得的 $(S_t/B_t)/(N_0/B_0)$ 在 $Q^B$ 下可积，因为分母是正常数。因此 $S_t/N_t$ 在 $Q^N$ 下可积。对 $0\le s\le t\le T$ 应用 Bayes 公式，得

$$
\begin{aligned}
\mathbb E_{Q^N}\!\left[\frac{S_t}{N_t}\,\middle|\,\mathcal F_s\right]
&=\frac{B_s}{N_s}\,
\mathbb E_{Q^B}\!\left[\frac{S_t}{B_t}\,\middle|\,\mathcal F_s\right]\\
&=\frac{S_s}{N_s}.
\end{aligned}
$$

这说明用 $N$ 计价时，$S/N$ 是 $Q^N$ 下的鞅。例如，若用一只在 $T$ 到期的无违约零息债券计价，$Q^N$ 就是 $T$ 远期测度。若取 $N$ 为不支付股息的股票价格，就得到以该股票为计价单位的测度。

**重要性抽样.** 估计深度虚值的欧式看涨期权价格时，直接模拟可能很少遇到期末股价超过执行价的路径。仍以前面的常数波动率模型为例。我们要计算的是定价测度 $Q$ 下的期望，但为了让这类路径更常出现，可以另选一个测度 $R$ 来抽样。取 $\lambda>0$，令

$$
L_T=\frac{\mathrm dR}{\mathrm dQ}
=\exp\!\left(\lambda\widetilde W_T-\tfrac12\lambda^2T\right).
$$

在 $R$ 下，$\widetilde W_t-\lambda t$ 是标准 Brown 运动。股价的漂移率因而从 $r$ 增至 $r+\sigma\lambda$，期末股价更可能超过执行价 $K$。期权的贴现支付为

$$
H=\mathrm e^{-rT}(S_T-K)^+.
$$

从 $Q$ 换到 $R$ 时用的密度是 $L_T$。要从 $R$ 下的样本算回 $Q$ 下的价格，就用它的倒数 $1/L_T$ 给每次模拟得到的贴现支付加权，即

$$
\mathbb E_Q[H]=\mathbb E_R[H/L_T].
$$

在独立抽样次数相同的情况下，估计的方差是否减小，取决于 $H/L_T$ 在 $R$ 下的方差是否小于 $H$ 在 $Q$ 下的方差。

## 补充

### 严格局部鞅的期望

设 $W$ 是三维标准 Brown 运动，$B_t=x+W_t$，$a=\|x\|>0$。函数 $y\mapsto a/\|y\|$ 在原点以外调和。为避开原点处的奇性，取 $0<\varepsilon<a$，记 $\tau_\varepsilon$ 为 $B$ 到原点的距离首次达到 $\varepsilon$ 的时刻。在此之前，由 Itô 公式可得

$$
\mathrm d\frac{a}{\|B_t\|}
=-\frac{a}{\|B_t\|}\frac{B_t}{\|B_t\|^2}\cdot\mathrm dW_t.
$$

在 $\tau_\varepsilon$ 处停下后，$a/\|B\|$ 成为期望为 $1$ 的有界鞅。在 $\{\tau_\varepsilon\le T\}$ 上，停止时的值为 $a/\varepsilon$，所以 $P(\tau_\varepsilon\le T)\le\varepsilon/a$。要到达原点，$B$ 必须先经过半径为 $\varepsilon$ 的球面。令 $\varepsilon\downarrow0$，可知 $B$ 在 $[0,T]$ 上几乎必然不经过原点。于是上式在整个区间内成立。从 $1$ 出发的解正是例子中的随机指数 $Z$。

给定 $\|W_T\|=u>0$，$W_T$ 的方向在球面上均匀分布。以 $x$ 的方向为极轴，极角 $\varphi$ 的密度为 $\tfrac12\sin\varphi$，因此 $v=\cos\varphi$ 在 $[-1,1]$ 上均匀分布。对方向取平均，得到

$$
\begin{aligned}
&\mathbb E_P[Z_T\mid\|W_T\|=u]\\
&=\frac a2\int_{-1}^1
\frac{\mathrm dv}{\sqrt{a^2+u^2+2auv}}\\
&=\frac{a+u-|a-u|}{2u}\\
&=\frac{a}{\max(a,u)}.
\end{aligned}
$$

当 $u\le a$ 时这个平均值为 $1$，当 $u>a$ 时它小于 $1$。任取 $T>0$，都有 $P(\|W_T\|>a)>0$，因而 $\mathbb E_P Z_T<1$。

# Girsanov's theorem

Consider a binomial tree approximating [[brownian-motion|Brownian motion]]. Can we give the random walk a drift just by changing the branch probabilities? Take one step of duration $1/4$ with increment $\Delta X$ equal to $1/2$ or $-1/2$. Under $P$ the branches are equally likely, so the mean increment is zero. To obtain a mean increment of $-1/4$ under $Q$, we need an up probability $q$ satisfying

$$
q\cdot\tfrac12-(1-q)\cdot\tfrac12=-\tfrac14,
\qquad q=\tfrac14.
$$

![One step from zero ends at plus or minus one half. Both branches are equally likely under P. Under Q their probabilities are one quarter for up and three quarters for down. Dashed lines indicate the means.](#fig-1)
*The mean increment drops from $0$ to $-1/4$. The squared increment is $1/4$ on either branch.*

In the figure, the mean displacement per unit time under $Q$ is $-1$. Now let each step take time $h$ and have increment $\pm\sqrt h$. Keep the branches equally likely under $P$. For a given drift $-\theta$ under $Q$, the mean increment must be $-\theta h$. The probability $q_h$ of an up step under $Q$ therefore satisfies

$$
\begin{aligned}
(2q_h-1)\sqrt h&=-\theta h,\\
q_h&=\tfrac12(1-\theta\sqrt h).
\end{aligned}
$$

Take $h$ small enough that $|\theta|\sqrt h<1$. Changing from $P$ to $Q$ multiplies the probability of an up step by $1-\theta\sqrt h$ and that of a down step by $1+\theta\sqrt h$. If $\Delta X_k$ denotes the increment at step $k$, the ratio on either branch is $1-\theta\Delta X_k$.

By what factor does the probability of an entire path change? Suppose the steps are independent under both measures. Dividing the probability of a given path under $Q$ by its probability under $P$ gives the product of the one-step ratios

$$
\begin{aligned}
Z_T^{(n)}&=\prod_{k=1}^n(1-\theta\Delta X_k),\\
T&=nh.
\end{aligned}
$$

On the tree, $Z_T^{(n)}$ gives each path a weight. For a set of paths, adding up their weighted probabilities under $P$ gives the probability of that set under $Q$.

In continuous time, each individual Brownian path has probability zero, so we can no longer divide the probabilities path by path. We can still use a random variable $Z_T$ as a weight and compute the new probability of an event $A$ as

$$
Q(A)=\mathbb E_P[\mathbf1_A Z_T].
$$

**Girsanov's theorem** uses a stochastic exponential in place of the product on the tree and tells us how to choose the weight so that the original Brownian motion has a prescribed drift under the new measure.

## Statement and proof

**Theorem (Girsanov).** Fix $0<T<\infty$ and a [[filtration-and-stopping-time|filtration]] $(\mathcal F_t)$ satisfying the usual conditions on a probability space $(\Omega,\mathcal F,P)$. Let $W$ be a $d$-dimensional standard Brownian motion with respect to this filtration and $\theta$ a predictable $\mathbb R^d$-valued process such that almost surely

$$
\int_0^T\|\theta_s\|^2\,\mathrm ds<\infty.
$$

For $0\le t\le T$, put

$$
\begin{aligned}
M_t&=-\int_0^t\theta_s\cdot\mathrm dW_s,\\
[M]_t&=\int_0^t\|\theta_s\|^2\,\mathrm ds,\\
Z_t&=\exp\!\left(M_t-\tfrac12[M]_t\right).
\end{aligned}
$$

Suppose the Doléans–Dade stochastic exponential $Z$ of $M$ is a true $P$-martingale on $[0,T]$. Define $Q$ on $\mathcal F_T$ by the [[radon-nikodym-and-lebesgue-decomposition|Radon–Nikodym density]]

$$
\frac{\mathrm dQ}{\mathrm dP}=Z_T.
$$

Then $Q$ is a probability measure equivalent to $P$, and the process

$$
\widetilde W_t=W_t+\int_0^t\theta_s\,\mathrm ds
$$

is a $d$-dimensional standard Brownian motion under $Q$ with respect to the original filtration.

**Proof.** Since $Z_T>0$ and $\mathbb E_P Z_T=Z_0=1$, $Q$ is a probability measure equivalent to $P$. At time $t$ the density on $\mathcal F_t$ is $Z_t=\mathbb E_P[Z_T\mid\mathcal F_t]$. To show that $\widetilde W$ is a local martingale under $Q$, we therefore examine the product $Z\widetilde W$ under $P$.

Fix a component $i$. By [[ito-lemma|Itô's formula]] and the rules for quadratic covariation,

$$
\begin{aligned}
\mathrm dZ_t&=-Z_t\,\theta_t\cdot\mathrm dW_t,\\
\mathrm d[Z,\widetilde W^i]_t
&=-Z_t\theta_t^i\,\mathrm dt.
\end{aligned}
$$

In the product rule, the covariation cancels the drift term in $Z_t\,\mathrm d\widetilde W_t^i$, leaving

$$
\mathrm d(Z_t\widetilde W_t^i)
=Z_t\,\mathrm dW_t^i+\widetilde W_t^i\,\mathrm dZ_t.
$$

So far we know only that the product is a local martingale under $P$. To use the martingale identity for conditional expectations, we first stop $\widetilde W$ to keep it bounded. For each positive integer $n$, set

$$
\begin{aligned}
\tau_n&=\inf\{0\le t\le T:\|\widetilde W_t\|\ge n\}\wedge T,\\
Y_t&=\widetilde W_{t\wedge\tau_n}^i.
\end{aligned}
$$

Only $\widetilde W$ is stopped. The same cancellation holds up to $\tau_n$. After that, $Y$ is constant, while $Z_tY_t$ still uses the density at time $t$. Thus $ZY$ is a local martingale.

For any stopping time $\rho\le T$, optional sampling gives $Z_\rho=\mathbb E_P[Z_T\mid\mathcal F_\rho]$. These conditional expectations of a single integrable random variable are uniformly integrable. Since $|Z_\rho Y_\rho|\le nZ_\rho$, the stopped values of $ZY$ are uniformly integrable as well. Hence $ZY$ is a true martingale.

For $0\le s\le t\le T$ and $A\in\mathcal F_s$, use the densities at times $t$ and $s$ and the martingale property of $ZY$ to obtain

$$
\begin{aligned}
\mathbb E_Q[\mathbf1_A Y_t]
&=\mathbb E_P[\mathbf1_A Z_t Y_t]\\
&=\mathbb E_P[\mathbf1_A Z_s Y_s]\\
&=\mathbb E_Q[\mathbf1_A Y_s].
\end{aligned}
$$

Thus $Y$ is a $Q$-martingale. Continuous paths are bounded on $[0,T]$, so along almost every path we have $\tau_n=T$ for all sufficiently large $n$. It follows that $\widetilde W$ is a continuous local martingale under $Q$ starting at zero.

The continuous finite variation term contributes no quadratic covariation. Equivalent measures also give the same limits in probability for the sums of products of increments. Hence

$$
[\widetilde W^i,\widetilde W^j]_t
=[W^i,W^j]_t=\delta_{ij}t.
$$

Lévy's characterization now shows that $\widetilde W$ is standard Brownian motion under $Q$.

## Examples

**Constant drift.** Take $d=1$ and $\theta$ constant. For $0\le s\le t\le T$, the increment $W_t-W_s$ under $P$ is independent of $\mathcal F_s$ and has law $\mathcal N(0,t-s)$. Hence

$$
\mathbb E_P\big[\mathrm e^{-\theta(W_t-W_s)}\big]
=\mathrm e^{\theta^2(t-s)/2}.
$$

This factor cancels the exponential correction over $[s,t]$, giving

$$
\begin{aligned}
Z_t&=\exp(-\theta W_t-\tfrac12\theta^2t),\\
\mathbb E_P[Z_t\mid\mathcal F_s]&=Z_s,\qquad s\le t.
\end{aligned}
$$

Thus $Z$ is a true martingale. By the theorem, $\widetilde W$ is standard Brownian motion under $Q$. Since $W_t=\widetilde W_t-\theta t$, the law of $W_t$ under $Q$ is $\mathcal N(-\theta t,t)$.

For $\theta=1$ and $t=1/4$, the mean is $-1/4$, as in the figure, and the variance is $1/4$. On the tree, $1/4$ is the squared increment on either branch. To get the variance we must subtract the square of the mean, giving $1/4-(-1/4)^2=3/16$.

More generally, fix $T$ and take $h=T/n$. Since the steps are independent under $Q$, the total displacement $X_T^{(n)}=\sum_{k=1}^n\Delta X_k$ has variance $n(h-\theta^2h^2)=T-\theta^2Th$. As $h\to0$, this tends to $T$, the variance at time $T$ in the continuous-time model.

How does the correction term in the stochastic exponential arise from the path probability ratio? Take the logarithm of the product on the tree, expand each term in a Taylor series and use $(\Delta X_k)^2=h$ to obtain

$$
\begin{aligned}
\log Z_T^{(n)}
&=\sum_{k=1}^n\log(1-\theta\Delta X_k)\\
&=-\theta X_T^{(n)}-\tfrac12\theta^2T\\
&\quad+O(T\sqrt h).
\end{aligned}
$$

For fixed $\theta$, each remainder is $O(h^{3/2})$, so their sum tends to zero as $h\to0$ with $T$ fixed. The quadratic terms add up to $-[M]_T/2$. Under $P$ the central limit theorem gives convergence in distribution of $X_T^{(n)}$ to $W_T$, and hence of $Z_T^{(n)}$ to $Z_T$.

**Market price of risk.** Suppose a stock pays no dividends and has initial price $S_0>0$. Take a constant drift rate $\mu$, volatility $\sigma>0$ and risk-free rate $r$. Under the physical measure $P$ the stock price satisfies

$$
\frac{\mathrm dS_t}{S_t}=\mu\,\mathrm dt+\sigma\,\mathrm dW_t.
$$

Substituting $\mathrm dW_t=\mathrm d\widetilde W_t-\theta\,\mathrm dt$ gives the discounted price $\mathrm e^{-rt}S_t$ a drift rate of $\mu-\sigma\theta-r$ under $Q$. For the discounted price to be a martingale, this rate must vanish. Thus

$$
\mu-\sigma\theta=r,
\qquad \theta=\frac{\mu-r}{\sigma}.
$$

This $\theta$ is the **market price of risk**. In this one-dimensional model it coincides with the stock's instantaneous Sharpe ratio. We now have

$$
\begin{aligned}
\frac{\mathrm dS_t}{S_t}&=r\,\mathrm dt+\sigma\,\mathrm d\widetilde W_t,\\
\mathrm e^{-rt}S_t
&=S_0\exp\!\left(\sigma\widetilde W_t-\tfrac12\sigma^2t\right).
\end{aligned}
$$

As in the constant drift example, the independent Gaussian increments of $\widetilde W$ under $Q$ show that the discounted price is a true martingale.

**Strict local martingale.** Can every strictly positive stochastic exponential serve as a probability density? Let $W$ be three-dimensional standard Brownian motion and put $B_t=x+W_t$ with $a=\|x\|>0$. Take

$$
\theta_t=\frac{B_t}{\|B_t\|^2}.
$$

Set $\theta_t=0$ if $B_t=0$. As the supplement shows, $B$ almost surely avoids the origin. By continuity the minimum of $\|B_t\|$ over $[0,T]$ is then strictly positive. Thus $\theta$ is bounded along almost every path and satisfies the integrability assumption in the theorem, though the bound depends on the path. The corresponding stochastic exponential satisfies

$$
\begin{aligned}
Z_t&=\frac{a}{\|B_t\|},\\
\mathbb E_P Z_T
&=\mathbb E_P\!\left[\frac{a}{\max(a,\|W_T\|)}\right]<1.
\end{aligned}
$$

Thus $Z$ is a [[martingale|strict local martingale]]. The measure $Z_T\,\mathrm dP$ has mass less than one and cannot serve as $Q$ in the theorem.

## Properties

**Martingale criteria.** How can we rule out a loss of mass? By Itô's formula the stochastic exponential $Z$ in the theorem is always a positive local martingale starting at one. It is a true martingale if and only if $\mathbb E_P Z_T=1$. Indeed, every nonnegative local martingale is a supermartingale. Thus for $s\le t\le T$,

$$
\begin{aligned}
1\ge\mathbb E_P Z_s\ge\mathbb E_P Z_t\ge\mathbb E_P Z_T,\\
Z_s-\mathbb E_P[Z_t\mid\mathcal F_s]\ge0.
\end{aligned}
$$

If the terminal expectation is one, the nonnegative difference above has expectation zero and hence vanishes almost surely. Conversely, a true martingale has constant expectation.

One can also check the integrand directly. **Novikov's criterion**

$$
\mathbb E_P\exp\!\left(\tfrac12\int_0^T
\|\theta_s\|^2\,\mathrm ds\right)<\infty
$$

is sufficient for $Z$ to be a true martingale. For example, a deterministic bound $\|\theta_s\|\le K$ bounds the exponent by $K^2T/2$. Another sufficient condition is **Kazamaki's criterion**, which requires $(\exp(M_t/2))_{0\le t\le T}$ to be a uniformly integrable submartingale.

**Predictable representatives.** The theorem assumes $\theta$ is predictable. If $\theta$ is progressively measurable and satisfies the same pathwise square integrability condition, we can construct a predictable representative by averaging over the recent past. Since $T$ is finite, almost every path of $\theta$ is integrable on $[0,T]$. Set

$$
A^{(n)}_t=n\int_{(t-1/n)^+}^t\theta_s\,\mathrm ds.
$$

On the exceptional null set of nonintegrable paths, set all these processes to zero. Each $A^{(n)}$ is continuous and adapted, hence predictable. Take the pointwise limit where it exists and set it to zero elsewhere. By the Lebesgue differentiation theorem this predictable process agrees with $\theta$ almost everywhere with respect to $\mathrm dt\otimes P$. Substituting it for $\theta$ leaves the time integrals and the Itô integral in the theorem unchanged.

**Drift and diffusion.** Which coefficients of a $k$-dimensional process $X$ driven by $W$ change under $Q$? Let $b$ be a progressively measurable $k$-dimensional vector process and $\sigma$ a predictable $k\times d$ matrix process. Use the Frobenius norm for matrices and assume that almost surely

$$
\int_0^T\big(\|b_s\|+\|\sigma_s\|^2\big)\,\mathrm ds<\infty.
$$

By Cauchy–Schwarz, $\sigma\theta$ is almost surely integrable in time. Substituting for $W$ in terms of $\widetilde W$ gives

$$
\begin{aligned}
\mathrm dX_t&=b_t\,\mathrm dt+\sigma_t\,\mathrm dW_t\\
&=(b_t-\sigma_t\theta_t)\,\mathrm dt\\
&\quad+\sigma_t\,\mathrm d\widetilde W_t.
\end{aligned}
$$

The diffusion coefficient stays the same. Changes in the drift are confined to the column space of $\sigma_t$. For example, if $W$ is one-dimensional and two components of $X$ have the same diffusion coefficient, the difference of their drifts is unchanged.

Take a one-dimensional standard Brownian motion $W$ and distinct constants $\sigma_1,\sigma_2>0$. Could another equivalent measure give $\sigma_1 W$ the same path law as $\sigma_2 W$ under $P$? To distinguish the two laws, consider the sum of squared increments along a path. For $x\in C([0,T])$ and $h=T/2^n$, define the dyadic sums

$$
\begin{aligned}
\Delta_k x&=x(kh)-x((k-1)h),\\
V_n(x)&=\sum_{k=1}^{2^n}(\Delta_k x)^2.
\end{aligned}
$$

For fixed $i\in\{1,2\}$ and $n$, the increments $\sigma_i\Delta_k W$ are independent under $P$, each with law $\mathcal N(0,\sigma_i^2 h)$. Hence

$$
\begin{aligned}
\mathbb E_P V_n(\sigma_i W)&=\sigma_i^2T,\\
\operatorname{Var}_P V_n(\sigma_i W)&=2\sigma_i^4T^2\,2^{-n}.
\end{aligned}
$$

Along these dyadic partitions the variances are summable in $n$. By Chebyshev's inequality and the Borel–Cantelli lemma, $V_n(\sigma_i W)$ converges almost surely to the [[quadratic-variation|quadratic variation]] $\sigma_i^2T$. The two limits differ, so the path laws are concentrated on disjoint Borel sets and are mutually singular. An equivalent measure preserves null sets and hence cannot produce this change.

**Bayes' formula under a change of measure.** How can we compute a conditional expectation under $Q$ using one under $P$? For an $\mathcal F_T$-measurable $H$ integrable under $Q$ and $0\le s\le T$,

$$
\mathbb E_Q[H\mid\mathcal F_s]
=\frac{\mathbb E_P[Z_TH\mid\mathcal F_s]}{Z_s}.
$$

Write $U$ for the right-hand side. It is $\mathcal F_s$-measurable. Since $Z_s U$ is integrable under $P$ and $Z_s$ is the density at time $s$, $U$ is integrable under $Q$. For any $A\in\mathcal F_s$ we have

$$
\begin{aligned}
\mathbb E_Q[\mathbf1_A U]
&=\mathbb E_P[\mathbf1_A Z_s U]\\
&=\mathbb E_P[\mathbf1_A Z_T H]\\
&=\mathbb E_Q[\mathbf1_A H].
\end{aligned}
$$

This verifies the defining property of [[conditional-expectation|conditional expectation]].

## Connections

**Constructing a weak solution.** Given a bounded Borel function $b:[0,T]\times\mathbb R^d\to\mathbb R^d$ and $x\in\mathbb R^d$, set

$$
X_t=x+W_t,\qquad \theta_t=-b(t,X_t).
$$

The process $(t,X_t)$ is continuous and adapted, so composing it with the Borel function $-b$ gives a predictable process $\theta$. Boundedness of $b$ gives Novikov's condition. Under the new measure $Q$,

$$
\mathrm dX_t=b(t,X_t)\,\mathrm dt+\mathrm d\widetilde W_t.
$$

Thus $X$ and $\widetilde W$ under $Q$ give a weak solution of this [[stochastic-differential-equation|stochastic differential equation]]. The construction requires no Lipschitz condition on $b$.

**First passage.** Take a one-dimensional standard Brownian motion $W$ under $P$ and set $\theta=-\mu$ with $\mu>0$. Under $Q$ we have $W_t=\widetilde W_t+\mu t$. Let $\tau_a$ be the first time $W$ reaches $a>0$. To find its distribution up to a finite horizon $T$, take the bounded stopping time $\rho=\tau_a\wedge T$.

By optional sampling, the density of $Q$ relative to $P$ on $\mathcal F_\rho$ is $Z_\rho=\mathbb E_P[Z_T\mid\mathcal F_\rho]$. On $\{\tau_a\le T\}$, continuity gives $W_\rho=a$, so

$$
Z_\rho=\exp(\mu a-\tfrac12\mu^2\tau_a).
$$

Under $P$ the reflection principle gives $P(\tau_a\le s)=2P(W_s\ge a)$. Differentiating in $s$ gives the first-passage density

$$
p_0(s)=\frac{a}{\sqrt{2\pi s^3}}\exp\!\left(-\frac{a^2}{2s}\right).
$$

For $0<s\le T$ the event $\{\tau_a\le s\}$ belongs to $\mathcal F_\rho$. Using the density $Z_\rho$ at this stopping time gives

$$
\begin{aligned}
Q(\tau_a\le s)
&=\mathbb E_P[\mathbf 1_{\{\tau_a\le s\}} Z_\rho]\\
&=\int_0^s\mathrm e^{\mu a-\mu^2v/2}p_0(v)\,\mathrm dv.
\end{aligned}
$$

Differentiating in $s$ now gives the first-passage density for drift $\mu$,

$$
\begin{aligned}
p_\mu(s)&=\mathrm e^{\mu a-\mu^2s/2}p_0(s)\\
&=\frac{a}{\sqrt{2\pi s^3}}
\exp\!\left(-\frac{(a-\mu s)^2}{2s}\right).
\end{aligned}
$$

The calculation holds for every finite $T$, and the formula for $p_\mu(s)$ does not depend on $T$. Now take a standard Brownian motion $U$ on $[0,\infty)$ and let $X_t=U_t+\mu t$. On each interval $[0,T]$, $X$ has the same law as $W$ under the measure $Q$ constructed for that horizon. Thus $p_\mu$ gives the first-passage density of $X$ at level $a$ for all $s>0$.

As $t\to\infty$, $U_t/t$ tends to zero almost surely, so $X_t/t$ tends to $\mu>0$ almost surely. By continuity $X$ reaches $a$ in finite time almost surely, and the density integrates to one. This is the inverse Gaussian distribution.

**Change of numéraire.** Let $Q^B$ be the [[risk-neutral-measure|risk-neutral measure]] associated with the money market account $B$. Suppose the value $N$ of a self-financing portfolio is strictly positive and the initial relative price $N_0/B_0$ is a positive constant. If $N/B$ is a true $Q^B$-martingale, we can use $N$ as numéraire. The corresponding measure $Q^N$ has density process

$$
\left.\frac{\mathrm dQ^N}{\mathrm dQ^B}\right|_{\mathcal F_t}
=\frac{N_t/B_t}{N_0/B_0}.
$$

Suppose $S/B$ is also a $Q^B$-martingale. Multiplying $S_t/N_t$ by the density at time $t$ gives $(S_t/B_t)/(N_0/B_0)$, which is integrable under $Q^B$ because the denominator is a positive constant. Thus $S_t/N_t$ is integrable under $Q^N$. For $0\le s\le t\le T$, Bayes' formula gives

$$
\begin{aligned}
\mathbb E_{Q^N}\!\left[\frac{S_t}{N_t}\,\middle|\,\mathcal F_s\right]
&=\frac{B_s}{N_s}\,
\mathbb E_{Q^B}\!\left[\frac{S_t}{B_t}\,\middle|\,\mathcal F_s\right]\\
&=\frac{S_s}{N_s}.
\end{aligned}
$$

Thus $S/N$ is a martingale under $Q^N$. Taking $N$ to be the price of a default-free zero-coupon bond maturing at $T$ gives the $T$-forward measure. Using a non-dividend-paying stock as numéraire gives the share measure.

**Importance sampling.** When pricing a deep out-of-the-money European call, direct simulation may produce very few paths on which the stock finishes above the strike. Return to the stock model with constant volatility. Our aim is to compute an expectation under the pricing measure $Q$, but we can sample under a different measure $R$. For $\lambda>0$, set

$$
L_T=\frac{\mathrm dR}{\mathrm dQ}
=\exp\!\left(\lambda\widetilde W_T-\tfrac12\lambda^2T\right).
$$

Under $R$, $\widetilde W_t-\lambda t$ is standard Brownian motion. The stock's drift rate rises from $r$ to $r+\sigma\lambda$, making a positive payoff more likely. For strike $K$ the discounted payoff is

$$
H=\mathrm e^{-rT}(S_T-K)^+.
$$

We used $L_T$ to change from $Q$ to $R$. To recover the price under $Q$ from paths simulated under $R$, weight each discounted payoff by the reciprocal likelihood ratio $1/L_T$. This gives

$$
\mathbb E_Q[H]=\mathbb E_R[H/L_T].
$$

For the same number of independent samples, this reduces the variance of the estimate if and only if the variance of $H/L_T$ under $R$ is smaller than that of $H$ under $Q$.

## Supplements

### The mean of a strict local martingale

Let $W$ be three-dimensional standard Brownian motion and $B_t=x+W_t$ with $a=\|x\|>0$. The function $y\mapsto a/\|y\|$ is harmonic away from the origin. To avoid its singularity, take $0<\varepsilon<a$ and let $\tau_\varepsilon$ be the first time $B$ reaches the sphere of radius $\varepsilon$ centered at the origin. Up to this time, Itô's formula gives

$$
\mathrm d\frac{a}{\|B_t\|}
=-\frac{a}{\|B_t\|}\frac{B_t}{\|B_t\|^2}\cdot\mathrm dW_t.
$$

Stopping $a/\|B\|$ at $\tau_\varepsilon$ gives a bounded martingale of mean one. On $\{\tau_\varepsilon\le T\}$ its stopped value is $a/\varepsilon$, so $P(\tau_\varepsilon\le T)\le\varepsilon/a$. To reach the origin, $B$ must first hit this sphere. Letting $\varepsilon\downarrow0$ shows that $B$ almost surely avoids the origin on $[0,T]$. The identity thus holds throughout the interval, and the solution starting at one is the stochastic exponential $Z$ of the example.

Conditional on $\|W_T\|=u>0$, the direction of $W_T$ is uniform on the sphere. With $x$ as the polar axis, the polar angle $\varphi$ has density $\tfrac12\sin\varphi$, so $v=\cos\varphi$ is uniform on $[-1,1]$. Averaging over directions gives

$$
\begin{aligned}
&\mathbb E_P[Z_T\mid\|W_T\|=u]\\
&=\frac a2\int_{-1}^1
\frac{\mathrm dv}{\sqrt{a^2+u^2+2auv}}\\
&=\frac{a+u-|a-u|}{2u}\\
&=\frac{a}{\max(a,u)}.
\end{aligned}
$$

This average is one for $u\le a$ and strictly less than one for $u>a$. For every $T>0$ the event $\{\|W_T\|>a\}$ has positive probability, so $\mathbb E_P Z_T<1$.

# 图源 / Figure sources

```tikz fig-1
\begin{tikzpicture}[line cap=round, line join=round]
  \definecolor{sea}{HTML}{176455}
  \definecolor{rust}{HTML}{92351D}
  \draw[black!30,densely dotted] (3.65,-2.15)--(3.65,2.15);
  \draw[sea,very thick] (0,0)--(3.65,2.15) (0,0)--(3.65,-2.15);
  \draw[rust,thick,densely dashed] (0,0)--(3.65,0) (0,0)--(3.65,-1.075);
  \node[text=sea] at (1.38,1.78) {$P\!:\,1/2$};
  \node[text=sea] at (1.38,1.34) {$Q\!:\,1/4$};
  \node[text=sea] at (1.38,-1.34) {$P\!:\,1/2$};
  \node[text=sea] at (1.38,-1.78) {$Q\!:\,3/4$};
  \fill[sea] (0,0) circle (2pt) node[left] {$0$};
  \fill[sea] (3.65,2.15) circle (2pt) node[right=3pt] {$+1/2$};
  \fill[sea] (3.65,-2.15) circle (2pt) node[right=3pt] {$-1/2$};
  \fill[rust] (3.65,0) circle (2pt) node[right=3pt] {$\mathbb E_P[\Delta X]=0$};
  \fill[rust] (3.65,-1.075) circle (2pt) node[right=3pt] {$\mathbb E_Q[\Delta X]=-1/4$};
\end{tikzpicture}
```
