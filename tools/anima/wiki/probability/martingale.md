+++
order = 5
catalog_order = 455
related = ["conditional-expectation", "filtration-and-stopping-time", "brownian-motion", "ito-integral", "girsanov-theorem", "risk-neutral-measure"]
keywords = [
  "下鞅", "上鞅", "局部鞅", "真鞅", "严格局部鞅", "一致可积", "Doob 可选抽样定理", "Doob 可选停时定理", "Doob 极大不等式", "Doob–Meyer 分解",
  "submartingale", "supermartingale", "local martingale", "strict local martingale", "optional sampling theorem", "optional stopping theorem", "uniform integrability", "Doob–Meyer decomposition",
]
passages = [
  { url = "/learning/stochastic.pdf#page=91", order = 115 },
  { url = "/learning/stochastic.pdf#page=92", order = 115 },
  { url = "/learning/stochastic.pdf#page=93", order = 115 },
  { url = "/learning/stochastic.pdf#page=94", order = 115 },
  { url = "/learning/stochastic.pdf#page=95", order = 115, example = true },
  { url = "/learning/stochastic.pdf#page=100", order = 117, example = true },
  { url = "/learning/stochastic.pdf#page=101", order = 117, example = true },
  { url = "/learning/stochastic.pdf#page=107", order = 118 },
  { url = "/learning/stochastic.pdf#page=131", order = 126, example = true },
  { url = "/learning/stochastic.pdf#page=135", order = 126, example = true },
]

[[sources]]
collection = "notes"
url = "/learning/stochastic.pdf#page=91"
zh = "随机过程与金融市场 PDF · 定义 3.28（离散时间鞅）"
en = "Stochastic Processes and Financial Markets PDF · Definition 3.28 (discrete-time martingales)"

[[sources]]
collection = "notes"
url = "/learning/stochastic.pdf#page=92"
zh = "随机过程与金融市场 PDF · 定义 3.29、命题 3.31"
en = "Stochastic Processes and Financial Markets PDF · Definition 3.29 and Proposition 3.31"

[[sources]]
collection = "notes"
url = "/learning/stochastic.pdf#page=93"
zh = "随机过程与金融市场 PDF · 定理 3.32（离散时间 Doob 分解）"
en = "Stochastic Processes and Financial Markets PDF · Theorem 3.32 (Doob decomposition)"

[[sources]]
collection = "notes"
url = "/learning/stochastic.pdf#page=94"
zh = "随机过程与金融市场 PDF · 定理 3.33（有界停时的可选抽样）"
en = "Stochastic Processes and Financial Markets PDF · Theorem 3.33 (bounded optional sampling)"

[[sources]]
collection = "notes"
url = "/learning/stochastic.pdf#page=95"
zh = "随机过程与金融市场 PDF · 注 3.36（翻倍下注）"
en = "Stochastic Processes and Financial Markets PDF · Remark 3.36 (doubling the stake)"

[[sources]]
collection = "notes"
url = "/learning/stochastic.pdf#page=100"
zh = "随机过程与金融市场 PDF · 命题 3.46（Brown 运动与鞅）"
en = "Stochastic Processes and Financial Markets PDF · Proposition 3.46 (Brownian martingales)"

[[sources]]
collection = "notes"
url = "/learning/stochastic.pdf#page=101"
zh = "随机过程与金融市场 PDF · 定理 3.47（反射原理）"
en = "Stochastic Processes and Financial Markets PDF · Theorem 3.47 (reflection principle)"

[[sources]]
collection = "notes"
url = "/learning/stochastic.pdf#page=107"
zh = "随机过程与金融市场 PDF · 定义 4.7（局部鞅）"
en = "Stochastic Processes and Financial Markets PDF · Definition 4.7 (local martingales)"

[[sources]]
collection = "notes"
url = "/learning/stochastic.pdf#page=131"
zh = "随机过程与金融市场 PDF · 注 5.8（从有限树到连续时间）"
en = "Stochastic Processes and Financial Markets PDF · Remark 5.8 (from finite trees to continuous time)"

[[sources]]
collection = "notes"
url = "/learning/stochastic.pdf#page=135"
zh = "随机过程与金融市场 PDF · §5.4.1（可容许策略）"
en = "Stochastic Processes and Financial Markets PDF · §5.4.1 (admissible strategies)"

[[references]]
author = "Harry van Zanten"
title = "An Introduction to Stochastic Processes in Continuous Time"
url = "https://public.econ.duke.edu/~get/browse/courses/883/Spr15/COURSE-MATERIALS/Z_Papers/sp_new.pdf"
lang = "en"
locators = [{ locator = "Corollary 2.3.6 and Theorem 2.3.7", page = 43 }]

[[references]]
author = "Perla Sousi"
title = "Advanced Probability"
url = "https://www.statslab.cam.ac.uk/~ps422/lectures.pdf"
lang = "en"
locators = [{ locator = "Theorem 2.13", page = 17 }, { locator = "Theorem 3.13", page = 36 }, { locator = "Theorem 3.15", page = 37 }, { locator = "Theorems 3.17 and 3.18", page = 38 }]

[[references]]
author = "Michael R. Tehranchi"
title = "Stochastic Calculus"
url = "https://www.statslab.cam.ac.uk/~mrt31/StoCal/notes.pdf"
lang = "en"
locators = [{ locator = "Stochastic integrals by localization", page = 44 }, { locator = "Exponential martingales", page = 65 }]

[[references]]
author = "Mathias Beiglböck, Walter Schachermayer and Bezirgen Veliyev"
title = "A Short Proof of the Doob–Meyer Theorem"
url = "https://arxiv.org/pdf/1012.5292"
lang = "en"
locators = [{ locator = "Theorem 1.1", page = 1 }]

[[references]]
author = "Soumik Pal and Philip Protter"
title = "Analysis of Continuous Strict Local Martingales via h-Transforms"
url = "https://arxiv.org/pdf/0711.1136"
lang = "en"
locators = [{ locator = "Example 1", page = 5 }, { locator = "§6", page = 22 }]

[[references]]
author = "Walter Schachermayer"
title = "The Fundamental Theorem of Asset Pricing"
url = "https://www.mat.univie.ac.at/~schachermayer/preprnts/prpr0141a.pdf"
lang = "en"
locators = [{ locator = "Definition 4", page = 10 }, { locator = "Definition 5", page = 11 }, { locator = "Theorem 6", page = 12 }]
+++

# 鞅

掷一枚公平硬币，正面赢一元，反面输一元。赢了就收手。输了就再掷一次，这次正面赢两元，反面输两元。两次投掷相互独立。已知第一局输了，到第二局结束时，两局合计的盈亏平均是多少？

![起初盈亏为零。第一局赢一元就保留这一元。若第一局输一元，第二局结束时有一半的机会净赚一元，另一半的机会净亏三元。](#fig-gains)
*各列记下第 $n$ 局结束时的累计盈亏 $M_n$，以元为单位。箭头旁的数是从该处走到下一处的条件概率。*

第一局已经亏了一元。从图中 $-1$ 这个节点往后看，两局累计盈亏的条件期望是

$$
\tfrac12\cdot 1+\tfrac12\cdot(-3)=-1.
$$

若第一局赢了，手里的一元就一直留到最后。这样，第一局结束时，无论输赢，两局累计盈亏的条件期望都等于当时的盈亏。回到开局前，对这两种情形取平均，恰好又得到初值零。

在每个时刻，已知的投掷结果生成一个 $\sigma$-代数。这些 $\sigma$-代数随时间递增，组成一个[[filtration-and-stopping-time|滤流]]（也称滤过）。一般地，如果在每个时刻，根据已有信息对过程的未来值求[[conditional-expectation|条件期望]]，得到的总是过程的当前值，就称这个过程为**鞅**。

## 定义

::: definition [鞅] {#def-martingale}
在概率空间 $(\Omega,\mathcal F,P)$ 上给定滤流（也称滤过）$(\mathcal F_t)$。时间可取非负整数或非负实数。设实值过程 $M$ 适应于这个滤流，即每个 $M_t$ 都是 $\mathcal F_t$-可测的。再假定每个时刻都有 $\mathbb E|M_t|<\infty$。

若对任意两个时刻 $s\le t$，几乎必然有

$$
\mathbb E[M_t\mid\mathcal F_s]=M_s,
$$

就称 $M$ 为关于 $(\mathcal F_t)$ 和 $P$ 的**鞅**。
:::

::: definition [下鞅] {#def-submartingale}
设 $M$ 适应于滤流 $(\mathcal F_t)$，每个 $M_t$ 都可积。若对任意 $s\le t$，几乎必然有

$$
\mathbb E[M_t\mid\mathcal F_s]\ge M_s,
$$

就称 $M$ 为**下鞅**。
:::

::: definition [上鞅] {#def-supermartingale}
设 $M$ 适应于滤流 $(\mathcal F_t)$，每个 $M_t$ 都可积。若对任意 $s\le t$，几乎必然有

$$
\mathbb E[M_t\mid\mathcal F_s]\le M_s,
$$

就称 $M$ 为**上鞅**。
:::

以下在连续时间中取满足通常条件的滤流，只考虑路径右连续且有左极限（càdlàg）的过程。

::: definition [局部鞅] {#def-local-martingale}
设 $M$ 是连续时间的适应过程，路径右连续且有左极限。若有一列递增的停时 $\tau_n$ 几乎必然趋于无穷，且对每个 $n$，停止过程

$$
M^{\tau_n}_t=M_{t\wedge\tau_n}
$$

都是鞅，就称 $M$ 为**局部鞅**。在有限区间 $[0,T]$ 上，仍要求每个停止过程都是鞅，但对停时序列改为要求 $\tau_n\le T$、$\tau_n$ 递增且 $P(\tau_n=T)\to1$。

若 $M$ 本身是鞅，也称它为**真鞅**。若 $M$ 是局部鞅却不是真鞅，就称它为**严格局部鞅**。
:::

## 例子

**均值不变.** 对鞅的定义式两边取期望，就有 $\mathbb E M_t=\mathbb E M_s$。单凭均值不变能判定一个过程是鞅吗？

仍取开头两局的盈亏过程 $M$，只把末值改为第一局盈亏的两倍，得到

$$
N_0=0,\quad N_1=M_1,\quad N_2=2M_1.
$$

这三个随机变量的期望都是零。可是第一局一结束，$N_2$ 就已经确定了。例如第一局输了一元，$N_1=-1$，而 $N_2$ 的条件期望是 $-2$。因此 $N$ 不是鞅。

**逐次估计同一个随机变量.** 给定可积随机变量 $X$，每次有了新信息，就用它重新估计 $X$。令

$$
M_t=\mathbb E[X\mid\mathcal F_t].
$$

每个 $M_t$ 都是 $\mathcal F_t$-可测的，且 $\mathbb E|M_t|\le\mathbb E|X|$。当 $s\le t$ 时，由条件期望的塔性质，

$$
\begin{aligned}
\mathbb E[M_t\mid\mathcal F_s]
&=\mathbb E[\mathbb E[X\mid\mathcal F_t]\mid\mathcal F_s]\\
&=\mathbb E[X\mid\mathcal F_s]=M_s.
\end{aligned}
$$

因此 $M$ 是鞅。在连续时间中，若滤流满足通常条件，这个鞅就有路径右连续且有左极限的修正。

**Brown 运动.** 设 $W$ 是关于 $(\mathcal F_t)$ 的一维标准 [[brownian-motion|Brown 运动]]。当 $s<t$ 时，增量 $D=W_t-W_s$ 独立于 $\mathcal F_s$，服从 $N(0,t-s)$。把 $W_t$ 写成 $W_s+D$，由 $\mathbb E D=0$ 可知 $W$ 是鞅。

把 $W_s+D$ 平方，再对 $\mathcal F_s$ 取条件期望。交叉项的条件期望为零，$D^2$ 的条件期望则是增量的方差。因此

$$
\mathbb E[W_t^2\mid\mathcal F_s]=W_s^2+t-s.
$$

两边减去 $t$，可知 $W_t^2-t$ 也是鞅。若考察 $e^{\theta W_t}$，增量 $D$ 就对应一个因子 $e^{\theta D}$。对任意常数 $\theta\in\mathbb R$，由正态分布的矩母函数可得

$$
\mathbb E[e^{\theta D}]=e^{\theta^2(t-s)/2}.
$$

给定 $\mathcal F_s$，增量 $D$ 仍服从原来的正态分布。因此

$$
\begin{aligned}
\mathbb E[e^{\theta W_t}\mid\mathcal F_s]
&=e^{\theta W_s}\mathbb E[e^{\theta D}]\\
&=e^{\theta W_s}e^{\theta^2(t-s)/2}.
\end{aligned}
$$

两边同除以 $e^{\theta^2t/2}$，右边化为 $e^{\theta W_s-\theta^2s/2}$。这样得到指数鞅

$$
Z_t=\exp(\theta W_t-\tfrac12\theta^2t).
$$

**终点的跳跃.** 定义 $[0,T]$ 上的局部鞅时，为什么要让 $P(\tau_n=T)\to1$？考虑 $[0,1]$ 上的确定性过程 $M_t=\mathbf1_{\{t=1\}}$。若在 $1-1/n$ 停下，每个停止过程都恒为零。停时虽然递增到 $1$，却都漏掉了终点的跳跃。

对任意停时 $\rho\le1$，都有 $\mathbb E M_\rho=P(\rho=1)$。若停止过程是鞅，这个概率就只能等于初值零。因此找不到满足终点条件的局部化序列，$M$ 不是局部鞅。

## 性质

**一致可积与收敛.** 鞅在各个时刻的期望都相同。若它几乎必然收敛，极限的期望也相同吗？为此要考察 $|M_t|$ 很大时对积分的贡献能否在所有时刻同时控制。若

$$
\lim_{K\to\infty}\sup_t
\mathbb E[|M_t|\mathbf1_{\{|M_t|>K\}}]=0,
$$

就称这族随机变量**一致可积**。

**等价刻画.** 定义在整个非负时间轴上的鞅 $M$ 一致可积，当且仅当 $t\to\infty$ 时，$M_t$ 几乎必然且在 $L^1$ 中收敛到某个可积随机变量 $M_\infty$。此时

$$
M_t=\mathbb E[M_\infty\mid\mathcal F_t].
$$

这就回到了逐次估计的例子。反过来，只要各时刻都对同一个可积随机变量取条件期望，所得的鞅就一致可积。

**Doob 可选抽样定理.** 鞅的定义比较两个预先给定的时刻。若根据已经看到的结果决定何时停下，能否作同样的比较？

设 $M$ 是鞅，$\sigma\le\tau$ 是两个停时。若 $\tau$ 有界，或 $M$ 一致可积，则几乎必然有

$$
\mathbb E[M_\tau\mid\mathcal F_\sigma]=M_\sigma.
$$

这个结论也称为**可选停时定理**。在一致可积的情形，停时还可以取无穷，此时用极限 $M_\infty$ 作为停止值。

**一直押到第一次赢.** 取消开头两局的限制。每局独立掷一次公平硬币，首局押一元，以后每输一局就将赌注翻倍，直到第一次赢为止。每局的赌注在掷币前已经定好，输赢的机会各半，因而累计盈亏 $M$ 仍是鞅。收手后盈亏保持不变。

设第一次赢是在第 $\tau$ 局。若最多只玩 $n$ 局，$\tau\wedge n$ 就是有界停时。赢的那一局能补回先前的损失，还多出一元。若连输 $n$ 局，就损失了 $1+2+\cdots+2^{n-1}=2^n-1$ 元。因此

$$
\begin{aligned}
\mathbb E M_{\tau\wedge n}
&=(1-2^{-n})\cdot1\\
&\quad+2^{-n}(1-2^n)=0.
\end{aligned}
$$

由于 $P(\tau>n)=2^{-n}\to0$，一直玩下去几乎必然能赢一次，$M_{\tau\wedge n}$ 也就几乎必然趋于 $M_\tau=1$。连输 $n$ 局的概率虽然趋于零，损失却越来越大，对期望的贡献趋于 $-1$。这族停止值不一致可积，不能交换极限与期望。

**Brown 运动的首次到达时刻.** 从零出发的一维标准 Brown 运动 $W$ 也有类似的例子。记 $\tau=\inf\{t\ge0:W_t=1\}$。由反射原理，当 $t\to\infty$ 时，

$$
P(\tau\le t)=2P(W_t\ge1)\longrightarrow1.
$$

这个概率在任何有限时刻都小于一。因而 $\tau$ 几乎必然有限，却没有确定的上界。对每个有限的 $t$，可选抽样定理给出 $\mathbb E W_{t\wedge\tau}=0$，而由路径连续性，停止值几乎必然趋于 $W_\tau=1$。这里也不能交换极限和期望。

**非负局部鞅.** 前面已知原过程是鞅，问能否在停时处抽样。现在只知道局部化后得到的每个停止过程都是鞅，能对原过程说些什么？

设 $L$ 是非负局部鞅，$(\tau_n)$ 为局部化序列。对每个固定的 $t$，几乎必然有 $L_{t\wedge\tau_n}\to L_t$。在有限区间 $[0,T]$ 上，这对 $t=T$ 也成立。由于 $\tau_n$ 递增且 $P(\tau_n=T)\to1$，几乎必然从某一项起就有 $\tau_n=T$。

由 Fatou 引理，$\mathbb E L_t\le\mathbb E L_0<\infty$。当 $s\le t$ 时，对非负的停止值用条件 Fatou 引理，得到

$$
\begin{aligned}
\mathbb E[L_t\mid\mathcal F_s]
&\le\liminf_n\mathbb E[L_{t\wedge\tau_n}\mid\mathcal F_s]\\
&=\lim_n L_{s\wedge\tau_n}=L_s.
\end{aligned}
$$

所以 $L$ 是上鞅。若 $\mathbb E L_t=\mathbb E L_0$ 对所有 $t$ 成立，则 $L_s-\mathbb E[L_t\mid\mathcal F_s]$ 非负且期望为零，故几乎必然为零。于是非负局部鞅是真鞅，当且仅当它的期望不变。

例如，从非零点出发的三维 Brown 运动到原点的距离是三维 Bessel 过程。它的倒数是正的局部鞅，但在每个 $t>0$，期望都小于初值。补充中给出计算。

**Doob 极大不等式.** 如何用鞅的终值估计它在整个区间上的绝对值上确界？设 $0<T<\infty$，$1<p<\infty$，$M$ 是鞅且 $M_T\in L^p$。记 $M_T^*=\sup_{0\le t\le T}|M_t|$，则

$$
\|M_T^*\|_p\le\frac p{p-1}\|M_T\|_p.
$$

**上鞅收敛定理.** 要使上鞅 $X$ 几乎必然收敛，只需控制它的负部 $X_t^-=\max(-X_t,0)$。若 $\sup_{t\ge0}\mathbb E X_t^-<\infty$，就有

$$
\begin{aligned}
\mathbb E|X_t|&=\mathbb E X_t+2\mathbb E X_t^-\\
&\le \mathbb E X_0+2\mathbb E X_t^-.
\end{aligned}
$$

因此 $X$ 在 $L^1$ 中有界。由上鞅收敛定理，$X_t$ 在 $t\to\infty$ 时几乎必然收敛到一个可积随机变量。非负局部鞅是上鞅，负部又恒为零，因而也有这个收敛结论。

不过，$L^1$ 有界还不能保证 $L^1$ 收敛。翻倍下注时，$\mathbb E|M_{\tau\wedge n}|=2(1-2^{-n})$，这族停止值在 $L^1$ 中有界。它们的期望都是零，极限的期望却是一。

**Doob–Meyer 分解.** 先看离散时间的 Doob 分解。对下鞅 $X$，每一步的条件平均增量都非负。令 $A_0=0$，取

$$
A_k-A_{k-1}=\mathbb E[X_k-X_{k-1}\mid\mathcal F_{k-1}].
$$

在第 $k$ 步开始前，$A$ 的这一步增量就已确定，所以 $A$ 可预测且递增。从 $X$ 中扣除 $A$，余下的过程就是鞅。

在连续时间区间 $[0,T]$ 上，若下鞅 $X$ 在所有停时 $\tau\le T$ 处的取值 $X_\tau$ 组成一致可积族，就称 $X$ 属于 $(D)$ 类。此时有分解

$$
X_t=X_0+M_t+A_t,
$$

其中 $M$ 为鞅，$A$ 是可预测、可积的递增过程，$M_0=A_0=0$。两者的路径都右连续且有左极限，分解在不可区分的意义下唯一。

## 关联

**随机积分.** 设 $M$ 为连续局部鞅，$[M]$ 为它的[[quadratic-variation|二次变差]]。若 $H$ 可预测，且对每个有限的 $t$，几乎必然有

$$
\int_0^t H_s^2\,\mathrm d[M]_s<\infty,
$$

则 [[ito-integral|Itô 积分]] $\int_0^t H_s\,\mathrm dM_s$ 是连续局部鞅。

**测度变换.** 在 [[girsanov-theorem|Girsanov 定理]]中，常用随机积分的随机指数作候选密度过程。设局部鞅 $Z$ 从 $1$ 出发，取值严格为正。要在 $\mathcal F_T$ 上定义概率测度

$$
Q(A)=\mathbb E_P[Z_T\mathbf1_A],
$$

还得有 $Q(\Omega)=\mathbb E_P Z_T=1$。因为 $Z$ 是上鞅，期望不会随时间增加。初值和终值的期望相同，就保证了 $Z$ 在 $[0,T]$ 上期望不变，因而是真鞅。又因为 $Z_T$ 严格为正，$Q$ 与 $P$ 等价。

**资产定价.** 能否选择一个与 $P$ 等价的概率测度，使贴现股价在这个测度下成为局部鞅？

考虑有限期限的无摩擦市场，除银行账户外，只交易一只不付股息的股票。设以银行账户贴现的股价 $\widetilde S$ 是非负的局部有界半鞅。设一个自融资策略的持仓 $H$ 可预测，且关于 $\widetilde S$ 可积。若有常数 $c$ 使整个期间的贴现交易增益满足

$$
\int_0^t H_s\,\mathrm d\widetilde S_s\ge -c,
$$

就称这个策略可容许。若不设局数上限，翻倍下注的累计盈亏就没有这样的下界。

资产定价基本定理说明，采用这些策略时，不存在风险趋于零的免费午餐（no free lunch with vanishing risk，NFLVR），当且仅当存在与 $P$ 等价的概率测度 $Q$，使 $\widetilde S$ 在 $Q$ 下是局部鞅。这样的 $Q$ 称为**等价局部鞅测度**。

由于 $\widetilde S$ 非负，它在 $Q$ 下是上鞅。若它还是真鞅，$Q$ 就是这个市场的[[risk-neutral-measure|等价鞅测度]]。若它是严格局部鞅，则存在 $s<t$，使得

$$
\widetilde S_s>\mathbb E_Q[\widetilde S_t\mid\mathcal F_s]
$$

在正概率的事件上成立。有些资产价格泡沫模型研究的正是当前贴现股价与这项条件期望之间的差额。

## 补充

### 一致可积与可选抽样

给定 $X\in L^1$ 和 $K>0$。对任意子 $\sigma$-代数 $\mathcal G$，令 $Y=\mathbb E[X\mid\mathcal G]$，$A=\{|Y|>K\}$。由 $|Y|\le\mathbb E[|X|\mid\mathcal G]$，再分别利用 Markov 不等式和 $A\in\mathcal G$，可得

$$
\begin{aligned}
P(A)&\le\mathbb E|X|/K,\\
\mathbb E[|Y|\mathbf1_A]&\le\mathbb E[|X|\mathbf1_A].
\end{aligned}
$$

第一式中的上界与 $\mathcal G$ 无关，随 $K\to\infty$ 趋于零。由于 $|X|$ 可积，它在概率很小的集合上的积分也很小。由第二式，所有这样的 $Y$ 构成一致可积族。

若鞅 $M$ 一致可积，则它在 $L^1$ 中有界，由鞅收敛定理几乎必然收敛。再由一致可积性得到 $L^1$ 收敛。在鞅等式中固定 $s$，令 $t\to\infty$，由条件期望在 $L^1$ 中的连续性得到 $M_s=\mathbb E[M_\infty\mid\mathcal F_s]$。这也说明，只要有 $L^1$ 极限，就可用上段的估计推出一致可积性。

要证明可选抽样定理，先把鞅写成同一个随机变量 $X$ 在不同时刻的条件期望。若较晚的停时 $\tau$ 有界，取常数 $T$ 使 $\tau\le T$，令 $X=M_T$。若 $\tau$ 无界而 $M$ 一致可积，令 $X=M_\infty$。两种情形下，在所考察的时间内都有 $M_t=\mathbb E[X\mid\mathcal F_t]$。

若取 $X=M_T$，就考虑任意停时 $\rho\le T$。若取 $X=M_\infty$，则 $\rho$ 可以是任意停时。

连续时间中，适应且右连续的过程渐进可测，因而在 $\{\rho<\infty\}$ 上，$M_\rho$ 对 $\mathcal F_\rho$ 可测。离散时间中，按 $\rho$ 的取值分开考察即可。在 $\{\rho=\infty\}$ 上取 $M_\infty$ 仍然可测，因为这个事件与 $\mathcal F$ 中任一事件的交都属于 $\mathcal F_\rho$。

先设 $\rho$ 有界且只取有限多个值。给定 $A\in\mathcal F_\rho$，按 $\rho$ 的取值把 $A$ 拆开。每个 $A\cap\{\rho=t\}$ 都在 $\mathcal F_t$ 中，因此

$$
\begin{aligned}
\mathbb E[M_\rho\mathbf1_A]
&=\sum_t\mathbb E[M_t\mathbf1_{A\cap\{\rho=t\}}]\\
&=\mathbb E[X\mathbf1_A].
\end{aligned}
$$

这就证明了 $M_\rho=\mathbb E[X\mid\mathcal F_\rho]$。离散时间的有界停时本来就只取有限多个值。

在连续时间中，对一般的有界停时 $\rho$，沿逐次二等分的时间网格向上取整，必要时以 $T$ 为上限。所得停时 $\rho_n$ 递减到 $\rho$，且 $A\in\mathcal F_{\rho_n}$。由路径右连续性，$M_{\rho_n}$ 几乎必然趋于 $M_\rho$。这些停止值都是同一个 $X$ 的条件期望，因而一致可积，所以在 $L^1$ 中也收敛。这样就能在积分等式中取极限。

若 $\rho$ 无界，则 $X=M_\infty$。先在 $\rho\wedge n$ 处停下。由于 $M_{\rho\wedge n}$ 几乎必然收敛到 $M_\rho$，且这些停止值一致可积，收敛也在 $L^1$ 中成立。

给定 $A\in\mathcal F_\rho$，对事件 $A\cap\{\rho\le n\}\in\mathcal F_{\rho\wedge n}$ 用上面的积分等式。令 $n\to\infty$，就得到 $A\cap\{\rho<\infty\}$ 上的积分等式。在余下的 $A\cap\{\rho=\infty\}$ 上，$M_\rho=M_\infty=X$。综上，

$$
M_\rho=\mathbb E[X\mid\mathcal F_\rho].
$$

分别取 $\rho=\sigma,\tau$，再对 $\mathcal F_\sigma\subseteq\mathcal F_\tau$ 用塔性质，就得到可选抽样等式。

### 三维 Bessel 过程的倒数

设 $B$ 为从 $x\ne0$ 出发的三维 Brown 运动，$r=\|x\|$。研究 $L_t=1/\|B_t\|$ 时，先在离原点还有 $1/n$ 远时停下。对 $n>1/r$，令

$$
\tau_n=\inf\{t\ge0:\|B_t\|\le1/n\}.
$$

函数 $y\mapsto1/\|y\|$ 在原点以外调和，所以 [[ito-lemma|Itô 引理]]中的二阶项为零。在停下前有

$$
\mathrm dL_t=-\|B_t\|^{-3}B_t\cdot\mathrm dB_t.
$$

此时被积过程的模不超过 $n^2$，故停止过程在每个有限时段都是鞅。首次触及半径为 $1/n$ 的球面时，$L_{\tau_n}=n$，于是

$$
nP(\tau_n\le t)\le\mathbb E L_{t\wedge\tau_n}=1/r.
$$

对每个正整数 $t$，令 $n\to\infty$，可见 $P(\lim_n\tau_n\le t)=0$。对这些零概率事件作可数并，就得到 $\tau_n\uparrow\infty$ 几乎必然成立。因此 $B$ 几乎必然不经过原点，$L$ 是正的局部鞅。

为求期望，取 $t>0$，记 $\phi_t$ 为 $N(0,t)$ 的密度。选 $x$ 的方向为极轴，令 $u$ 为极角的余弦。在半径 $\rho>0$ 的球面上，三维正态密度的指数部分为

$$
\exp\left(-\frac{\rho^2+r^2-2r\rho u}{2t}\right).
$$

对方位角积分得到 $2\pi$，再对 $u$ 积分，得到 $\|B_t\|$ 的密度

$$
\begin{aligned}
p_t(\rho)
&=\frac{2\pi\rho^2}{(2\pi t)^{3/2}}\int_{-1}^1
e^{-\frac{\rho^2+r^2-2r\rho u}{2t}}\,\mathrm du\\
&=\frac{\rho}{r}\bigl(\phi_t(\rho-r)-\phi_t(\rho+r)\bigr).
\end{aligned}
$$

用 $1/\rho$ 乘以密度再积分。两项分别作代换 $v=\rho-r$ 和 $v=\rho+r$，积分区间分别为 $[-r,\infty)$ 和 $[r,\infty)$，重叠部分恰好相消。以 $\Phi$ 表示标准正态分布函数，就有

$$
\begin{aligned}
\mathbb E L_t
&=\frac1r\int_{-r}^{r}\phi_t(v)\,\mathrm dv\\
&=\frac{2\Phi(r/\sqrt t)-1}{r}<\frac1r.
\end{aligned}
$$

因此 $L$ 是严格局部鞅。

# Martingale

Toss a fair coin. You win a dollar on heads and lose a dollar on tails. Stop if you win. If you lose, toss the coin once more, independently, this time for two dollars. Given that you lost the first round, what is your expected net gain over both rounds?

![Starting from zero, a first win leaves the player a dollar ahead for the rest of the game. After a first loss, the player is equally likely to finish a dollar ahead or three dollars down.](#fig-gains)
*Each column shows the cumulative gain $M_n$ in dollars after $n$ rounds. Each arrow carries the conditional probability of that transition.*

You are already a dollar down, so the conditional mean of your net gain over both rounds is

$$
\tfrac12\cdot1+\tfrac12\cdot(-3)=-1.
$$

Had you won the first round, you would have kept the dollar. At either node after the first round, the conditional mean of the final gain equals the gain so far. Before the first toss, averaging over the two possibilities gives the initial value, zero.

At each stage the tosses observed so far generate a $\sigma$-algebra. These $\sigma$-algebras form a filtration. A process is a **martingale** if the [[conditional-expectation|conditional expectation]] of its value at any later time, given the information available now, always equals its current value.

## Definition

::: definition [Martingale] {#def-martingale}
Let $(\mathcal F_t)$ be a [[filtration-and-stopping-time|filtration]] on a probability space $(\Omega,\mathcal F,P)$, indexed by the nonnegative integers or the nonnegative reals. Let $M$ be a real-valued adapted process, so that $M_t$ is $\mathcal F_t$-measurable for each $t$. Suppose $\mathbb E|M_t|<\infty$ for each $t$.

We call $M$ a **martingale** with respect to $(\mathcal F_t)$ and $P$ if, for each pair $s\le t$, the following identity holds almost surely.

$$
\mathbb E[M_t\mid\mathcal F_s]=M_s.
$$
:::

::: definition [Submartingale] {#def-submartingale}
Let $M$ be adapted to $(\mathcal F_t)$, with each $M_t$ integrable. We call $M$ a **submartingale** if, for each pair $s\le t$, the following inequality holds almost surely.

$$
\mathbb E[M_t\mid\mathcal F_s]\ge M_s.
$$
:::

::: definition [Supermartingale] {#def-supermartingale}
Let $M$ be adapted to $(\mathcal F_t)$, with each $M_t$ integrable. We call $M$ a **supermartingale** if, for each pair $s\le t$, the following inequality holds almost surely.

$$
\mathbb E[M_t\mid\mathcal F_s]\le M_s.
$$
:::

In continuous time we assume the usual conditions on the filtration and restrict attention to processes whose paths are right-continuous with left limits (càdlàg).

::: definition [Local martingale] {#def-local-martingale}
A càdlàg adapted process $M$ in continuous time is a **local martingale** if there are stopping times $\tau_n$ increasing to infinity almost surely such that each stopped process

$$
M^{\tau_n}_t=M_{t\wedge\tau_n}
$$

is a martingale. On a finite interval $[0,T]$, each stopped process must still be a martingale, but we replace the condition on the stopping times by requiring $\tau_n\le T$, with $\tau_n$ nondecreasing and $P(\tau_n=T)\to1$.

If $M$ itself is a martingale, we also call it a **true martingale**. A local martingale that fails to be a martingale is a **strict local martingale**.
:::

## Examples

**Constant mean.** Taking expectations in the martingale identity gives $\mathbb E M_t=\mathbb E M_s$. Does a constant mean suffice?

In the coin game, change only the terminal gain to twice the gain after the first toss. The new process is

$$
N_0=0,\quad N_1=M_1,\quad N_2=2M_1.
$$

All three variables have mean zero. But the first toss already determines $N_2$. On tails, for instance, $N_1=-1$ while the conditional expectation of $N_2$ is $-2$. Thus $N$ is not a martingale.

**Successive estimates.** Given an integrable random variable $X$, update its estimate each time new information arrives. Set

$$
M_t=\mathbb E[X\mid\mathcal F_t].
$$

Each $M_t$ is $\mathcal F_t$-measurable and $\mathbb E|M_t|\le\mathbb E|X|$. For $s\le t$, the tower property gives

$$
\begin{aligned}
\mathbb E[M_t\mid\mathcal F_s]
&=\mathbb E[\mathbb E[X\mid\mathcal F_t]\mid\mathcal F_s]\\
&=\mathbb E[X\mid\mathcal F_s]=M_s.
\end{aligned}
$$

Thus $M$ is a martingale. In continuous time it has a càdlàg modification under the usual conditions.

**Brownian motion.** Let $W$ be a standard one-dimensional [[brownian-motion|Brownian motion]] with respect to $(\mathcal F_t)$. For $s<t$, the increment $D=W_t-W_s$ is independent of $\mathcal F_s$ and has law $N(0,t-s)$. Writing $W_t=W_s+D$ and using $\mathbb E D=0$ shows that $W$ is a martingale.

Squaring $W_s+D$ and conditioning on $\mathcal F_s$, we find that the cross term has conditional mean zero while $D^2$ contributes the variance of the increment. Thus

$$
\mathbb E[W_t^2\mid\mathcal F_s]=W_s^2+t-s.
$$

Subtracting $t$ from both sides shows that $W_t^2-t$ is also a martingale. In $e^{\theta W_t}$ the increment contributes a factor of $e^{\theta D}$. For any fixed $\theta\in\mathbb R$, the moment generating function of the normal distribution gives

$$
\mathbb E[e^{\theta D}]=e^{\theta^2(t-s)/2}.
$$

Conditioning on $\mathcal F_s$ leaves the distribution of $D$ unchanged, so

$$
\begin{aligned}
\mathbb E[e^{\theta W_t}\mid\mathcal F_s]
&=e^{\theta W_s}\mathbb E[e^{\theta D}]\\
&=e^{\theta W_s}e^{\theta^2(t-s)/2}.
\end{aligned}
$$

Dividing both sides by $e^{\theta^2t/2}$ leaves $e^{\theta W_s-\theta^2s/2}$ on the right. This gives the exponential martingale

$$
Z_t=\exp(\theta W_t-\tfrac12\theta^2t).
$$

**A jump at the endpoint.** Why require $P(\tau_n=T)\to1$ when defining a local martingale on $[0,T]$? Consider the deterministic process $M_t=\mathbf1_{\{t=1\}}$ on $[0,1]$. Stopping at $1-1/n$ gives the zero process for every $n$. The stopping times approach $1$, but they all miss the final jump.

For any stopping time $\rho\le1$, we have $\mathbb E M_\rho=P(\rho=1)$. If the stopped process is a martingale, this probability must equal the initial value, zero. No sequence of such stopping times can satisfy the endpoint condition, so $M$ is not a local martingale.

## Properties

**Uniform integrability and convergence.** Suppose a martingale converges almost surely. Does its limit have the same mean as the martingale at each finite time? Consider how much large values of $|M_t|$ contribute to the integral, uniformly over time. The family $(M_t)$ is **uniformly integrable** if

$$
\lim_{K\to\infty}\sup_t
\mathbb E[|M_t|\mathbf1_{\{|M_t|>K\}}]=0.
$$

**Characterization.** A martingale $M$ on the whole nonnegative time axis is uniformly integrable if and only if it converges almost surely and in $L^1$ to an integrable random variable $M_\infty$ as $t\to\infty$. In that case,

$$
M_t=\mathbb E[M_\infty\mid\mathcal F_t].
$$

This brings us back to successive estimates. Conversely, the conditional expectations of any one integrable random variable along a filtration form a uniformly integrable martingale.

**Doob’s optional sampling theorem.** The martingale identity compares two fixed times. Can we make the same comparison if we decide when to stop as we go?

Let $M$ be a martingale and $\sigma\le\tau$ two stopping times. If $\tau$ is bounded or $M$ is uniformly integrable, then almost surely

$$
\mathbb E[M_\tau\mid\mathcal F_\sigma]=M_\sigma.
$$

This is also called the **optional stopping theorem**. In the uniformly integrable case the stopping times may take the value infinity, with $M_\infty$ as the stopped value.

**Waiting for the first win.** Remove the two-round limit. Toss a fair coin independently in each round. Bet a dollar on the first toss, double the stake after each loss and stop at the first win. The stake is known before each toss, and a win and a loss are equally likely. Thus the cumulative gain $M$ is still a martingale. It stays constant after a win.

Let $\tau$ be the round of the first win. With a limit of $n$ rounds, $\tau\wedge n$ is a bounded stopping time. A win covers all previous losses and leaves a dollar to spare. Losing all $n$ rounds costs $1+2+\cdots+2^{n-1}=2^n-1$ dollars. Hence

$$
\begin{aligned}
\mathbb E M_{\tau\wedge n}
&=(1-2^{-n})\cdot1\\
&\quad+2^{-n}(1-2^n)=0.
\end{aligned}
$$

Since $P(\tau>n)=2^{-n}\to0$, we have $\tau<\infty$ and $M_{\tau\wedge n}\to M_\tau=1$ almost surely. Yet the increasingly rare losing streak contributes a term tending to $-1$ to the mean. The stopped values are not uniformly integrable, and expectation and limit do not commute.

**A Brownian hitting time.** A similar problem arises with a standard one-dimensional Brownian motion $W$ starting at zero. Let $\tau=\inf\{t\ge0:W_t=1\}$. As $t\to\infty$, the reflection principle gives

$$
P(\tau\le t)=2P(W_t\ge1)\longrightarrow1.
$$

This probability is less than one at every finite time. Thus $\tau$ is almost surely finite but unbounded. By optional sampling $\mathbb E W_{t\wedge\tau}=0$ for each finite $t$, yet continuity gives $W_{t\wedge\tau}\to W_\tau=1$ almost surely. Here too, we cannot interchange expectation and limit.

**Nonnegative local martingales.** So far we have started with a martingale and asked what happens when we stop it. Suppose instead that each process obtained by localization is a martingale. What can we say about the original process?

Let $L$ be a nonnegative local martingale with localizing sequence $(\tau_n)$. At each fixed time $t$ we have $L_{t\wedge\tau_n}\to L_t$ almost surely. On a finite interval $[0,T]$, this holds even at $T$. Since the sequence is nondecreasing and $P(\tau_n=T)\to1$, almost surely $\tau_n=T$ for all sufficiently large $n$.

Fatou’s lemma gives $\mathbb E L_t\le\mathbb E L_0<\infty$. For $s\le t$, applying conditional Fatou to the nonnegative stopped values gives

$$
\begin{aligned}
\mathbb E[L_t\mid\mathcal F_s]
&\le\liminf_n\mathbb E[L_{t\wedge\tau_n}\mid\mathcal F_s]\\
&=\lim_n L_{s\wedge\tau_n}=L_s.
\end{aligned}
$$

Thus $L$ is a supermartingale. If $\mathbb E L_t=\mathbb E L_0$ at every time, the gap between the two sides is nonnegative with mean zero, so it vanishes almost surely. A nonnegative local martingale is therefore a true martingale if and only if its mean stays constant.

For example, start a three-dimensional Brownian motion away from the origin. Its distance from the origin is a three-dimensional Bessel process. The reciprocal of this distance is a positive local martingale whose mean is strictly below its initial value at every $t>0$. The calculation is in the supplement on Bessel processes.

**Doob’s maximal inequality.** How can we use the terminal value of a martingale to estimate the supremum of its absolute value over the whole interval? Fix $0<T<\infty$ and suppose $M$ is a martingale with $M_T\in L^p$ for some $1<p<\infty$. With $M_T^*=\sup_{0\le t\le T}|M_t|$ we have

$$
\|M_T^*\|_p\le\frac p{p-1}\|M_T\|_p.
$$

**Supermartingale convergence.** For almost sure convergence of a supermartingale $X$ it suffices to control its negative part $X_t^-=\max(-X_t,0)$. If $\sup_{t\ge0}\mathbb E X_t^-<\infty$, then

$$
\begin{aligned}
\mathbb E|X_t|&=\mathbb E X_t+2\mathbb E X_t^-\\
&\le \mathbb E X_0+2\mathbb E X_t^-.
\end{aligned}
$$

Thus $X$ is bounded in $L^1$. By the supermartingale convergence theorem, $X_t$ converges almost surely to an integrable limit as $t\to\infty$. Every nonnegative local martingale is a supermartingale with zero negative part, so the conclusion applies to it as well.

Boundedness in $L^1$ alone does not guarantee convergence in $L^1$. In the doubling game, $\mathbb E|M_{\tau\wedge n}|=2(1-2^{-n})$, so the stopped values are bounded in $L^1$. Each has mean zero, but the limit has mean one.

**Doob–Meyer decomposition.** Start with the discrete-time Doob decomposition. For a submartingale $X$, the conditional mean of each increment is nonnegative. Set $A_0=0$ and take

$$
A_k-A_{k-1}=\mathbb E[X_k-X_{k-1}\mid\mathcal F_{k-1}].
$$

The increment of $A$ at step $k$ is known before the step begins. Thus $A$ is predictable and increasing, and subtracting $A$ from $X$ leaves a martingale.

In continuous time a submartingale $X$ on $[0,T]$ is of class $(D)$ if the variables $X_\tau$ over all stopping times $\tau\le T$ form a uniformly integrable family. It then admits the decomposition

$$
X_t=X_0+M_t+A_t,
$$

where $M$ is a martingale, $A$ is predictable, integrable and increasing, and $M_0=A_0=0$. Both processes are càdlàg. The decomposition is unique up to indistinguishability.

## Connections

**Stochastic integration.** Let $M$ be a continuous local martingale with [[quadratic-variation|quadratic variation]] $[M]$. Suppose $H$ is predictable and, for each finite $t$, the following bound holds almost surely.

$$
\int_0^t H_s^2\,\mathrm d[M]_s<\infty.
$$

Then the [[ito-integral|Itô integral]] $\int_0^t H_s\,\mathrm dM_s$ is a continuous local martingale.

**Change of measure.** In [[girsanov-theorem|Girsanov's theorem]], a candidate density process is often the stochastic exponential of a stochastic integral. Let $Z$ be a strictly positive local martingale starting at $1$. To define a probability measure on $\mathcal F_T$ by

$$
Q(A)=\mathbb E_P[Z_T\mathbf1_A],
$$

we need $Q(\Omega)=\mathbb E_P Z_T=1$. As a supermartingale, $Z$ has nonincreasing mean. Since the means at $0$ and $T$ agree, the mean stays constant on $[0,T]$, so $Z$ is a true martingale on this interval. Strict positivity of $Z_T$ makes $Q$ equivalent to $P$.

**Asset pricing.** When can we choose a probability measure equivalent to $P$ under which the discounted stock price is a local martingale?

Consider a frictionless market over a finite horizon with a bank account and a single stock paying no dividends. Suppose the stock price $\widetilde S$ discounted by the bank account is a nonnegative locally bounded semimartingale. A self-financing strategy with predictable, $\widetilde S$-integrable holdings $H$ is admissible if there is a constant $c$ such that the discounted trading gains satisfy

$$
\int_0^t H_s\,\mathrm d\widetilde S_s\ge -c
$$

throughout the trading period. Without a cap on the number of rounds, the cumulative gains in the doubling game admit no such lower bound.

For these strategies, the fundamental theorem of asset pricing states that no free lunch with vanishing risk (NFLVR) is equivalent to the existence of a probability measure $Q$ equivalent to $P$ under which $\widetilde S$ is a local martingale. Such a $Q$ is called an **equivalent local martingale measure**.

Since $\widetilde S$ is nonnegative, it is a supermartingale under $Q$. If it is a true martingale, $Q$ is an [[risk-neutral-measure|equivalent martingale measure]] for this market. If it is a strict local martingale, there exist $s<t$ such that

$$
\widetilde S_s>\mathbb E_Q[\widetilde S_t\mid\mathcal F_s]
$$

on an event of positive probability. Some models of asset price bubbles study precisely this gap between the current discounted price and the conditional expectation.

## Supplements

### Uniform integrability and optional sampling

Fix $X\in L^1$ and $K>0$. For any sub-$\sigma$-algebra $\mathcal G$, let $Y=\mathbb E[X\mid\mathcal G]$ and $A=\{|Y|>K\}$. Since $|Y|\le\mathbb E[|X|\mid\mathcal G]$, Markov’s inequality gives the first bound below, and $A\in\mathcal G$ gives the second.

$$
\begin{aligned}
P(A)&\le\mathbb E|X|/K,\\
\mathbb E[|Y|\mathbf1_A]&\le\mathbb E[|X|\mathbf1_A].
\end{aligned}
$$

The first bound tends to zero as $K\to\infty$, uniformly in $\mathcal G$, and the integral of $|X|$ is small on sets of small probability. Thus all such $Y$ form a uniformly integrable family.

A uniformly integrable martingale $M$ is bounded in $L^1$ and hence converges almost surely by the martingale convergence theorem. Uniform integrability then gives convergence in $L^1$. Fix $s$ in the martingale identity and let $t\to\infty$. Continuity of conditional expectation in $L^1$ gives $M_s=\mathbb E[M_\infty\mid\mathcal F_s]$. In particular, the existence of an $L^1$ limit suffices to recover uniform integrability by the preceding estimate.

To prove optional sampling, first write $M_t$ as the conditional expectation of a single random variable $X$. If the later stopping time $\tau$ is bounded, take $T$ with $\tau\le T$ and set $X=M_T$. If $\tau$ is unbounded and $M$ is uniformly integrable, take $X=M_\infty$. In either case $M_t=\mathbb E[X\mid\mathcal F_t]$ over the time interval in question.

When $X=M_T$, let $\rho$ be any stopping time bounded by $T$. When $X=M_\infty$, we may take any stopping time $\rho$.

In continuous time, an adapted right-continuous process is progressively measurable, so $M_\rho$ is $\mathcal F_\rho$-measurable on $\{\rho<\infty\}$. In discrete time we can check this separately for each finite value of $\rho$. On $\{\rho=\infty\}$ we can use $M_\infty$ because the intersection of this event with any event in $\mathcal F$ belongs to $\mathcal F_\rho$.

First assume $\rho$ is bounded and takes only finitely many values. Split any $A\in\mathcal F_\rho$ according to the value of $\rho$. Each $A\cap\{\rho=t\}$ belongs to $\mathcal F_t$, so

$$
\begin{aligned}
\mathbb E[M_\rho\mathbf1_A]
&=\sum_t\mathbb E[M_t\mathbf1_{A\cap\{\rho=t\}}]\\
&=\mathbb E[X\mathbf1_A].
\end{aligned}
$$

This proves $M_\rho=\mathbb E[X\mid\mathcal F_\rho]$ in this case. In discrete time a bounded stopping time already takes only finitely many values.

In continuous time, approximate a bounded stopping time $\rho$ by rounding up on successively finer dyadic grids. Cap the resulting stopping times $\rho_n$ at $T$ if necessary. Then $\rho_n\downarrow\rho$ and $A\in\mathcal F_{\rho_n}$. By right continuity, $M_{\rho_n}\to M_\rho$ almost surely. The stopped values are conditional expectations of the same $X$, so they are uniformly integrable. We therefore have convergence in $L^1$ and can pass to the limit in the integral identity.

If $\rho$ is unbounded, we have $X=M_\infty$. First stop at $\rho\wedge n$. The variables $M_{\rho\wedge n}$ converge almost surely to $M_\rho$ and form a uniformly integrable family, so convergence also holds in $L^1$.

For each $A\in\mathcal F_\rho$, the event $A\cap\{\rho\le n\}$ belongs to $\mathcal F_{\rho\wedge n}$. Apply the integral identity on this event and let $n\to\infty$ to obtain the identity on $A\cap\{\rho<\infty\}$. On the remaining event $A\cap\{\rho=\infty\}$ we have $M_\rho=M_\infty=X$. Thus in all cases

$$
M_\rho=\mathbb E[X\mid\mathcal F_\rho].
$$

Take $\rho=\sigma,\tau$ in turn and use the tower property for $\mathcal F_\sigma\subseteq\mathcal F_\tau$ to obtain the optional sampling identity.

### The reciprocal of a three-dimensional Bessel process

Let $B$ be a three-dimensional Brownian motion started at $x\ne0$, and write $r=\|x\|$. To study $L_t=1/\|B_t\|$, first stop at distance $1/n$ from the origin. For $n>1/r$, set

$$
\tau_n=\inf\{t\ge0:\|B_t\|\le1/n\}.
$$

The function $y\mapsto1/\|y\|$ is harmonic away from zero, so the second-order term in [[ito-lemma|Itô's formula]] vanishes. Up to the stopping time we get

$$
\mathrm dL_t=-\|B_t\|^{-3}B_t\cdot\mathrm dB_t.
$$

The norm of the integrand is bounded by $n^2$, so the stopped process is a martingale on each finite interval. On reaching the small sphere, $L_{\tau_n}=n$, and hence

$$
nP(\tau_n\le t)\le\mathbb E L_{t\wedge\tau_n}=1/r.
$$

Letting $n\to\infty$ gives $P(\lim_n\tau_n\le t)=0$ for each positive integer $t$. Taking the countable union of these null events shows that $\tau_n\uparrow\infty$ almost surely. Thus $B$ almost surely avoids the origin and $L$ is a positive local martingale.

To compute its mean, fix $t>0$ and let $\phi_t$ be the $N(0,t)$ density. Take the polar axis along $x$ and let $u$ be the cosine of the polar angle. On the sphere of radius $\rho>0$, the exponential factor in the Gaussian density is

$$
\exp\left(-\frac{\rho^2+r^2-2r\rho u}{2t}\right).
$$

Integration over the azimuth gives $2\pi$. Integrating over $u$ then gives the density of $\|B_t\|$,

$$
\begin{aligned}
p_t(\rho)
&=\frac{2\pi\rho^2}{(2\pi t)^{3/2}}\int_{-1}^1
e^{-\frac{\rho^2+r^2-2r\rho u}{2t}}\,\mathrm du\\
&=\frac{\rho}{r}\bigl(\phi_t(\rho-r)-\phi_t(\rho+r)\bigr).
\end{aligned}
$$

Multiply the density by $1/\rho$ and integrate. Substituting $v=\rho-r$ in the first integral and $v=\rho+r$ in the second gives the intervals $[-r,\infty)$ and $[r,\infty)$. The integrals cancel on their overlap. Writing $\Phi$ for the standard normal distribution function gives

$$
\begin{aligned}
\mathbb E L_t
&=\frac1r\int_{-r}^{r}\phi_t(v)\,\mathrm dv\\
&=\frac{2\Phi(r/\sqrt t)-1}{r}<\frac1r.
\end{aligned}
$$

Thus $L$ is a strict local martingale.

# 图源 / Figure sources

```tikz fig-gains
\begin{tikzpicture}[>=Stealth,every node/.style={font=\large},cash/.style={circle,draw,very thick,inner sep=2pt,minimum size=8.2mm},gain/.style={cash,draw=sea,fill=sea!7,text=sea},loss/.style={cash,draw=rust,fill=rust!7,text=rust},prob/.style={fill=white,inner sep=1.1pt,font=\normalsize}]
  \definecolor{sea}{HTML}{176455}
  \definecolor{rust}{HTML}{92351D}
  \definecolor{ink}{HTML}{374E5B}
  \foreach \x/\n in {0/0,2.35/1,4.85/2}{
    \node[ink] at (\x,2.10) {$n=\n$};
  }
  \node[cash,draw=ink,fill=ink!4] (a) at (0,0) {$0$};
  \node[gain] (b) at (2.35,1.18) {$1$};
  \node[loss] (c) at (2.35,-.86) {$-1$};
  \node[gain] (d) at (4.85,1.18) {$1$};
  \node[gain] (e) at (4.85,-.16) {$1$};
  \node[loss] (f) at (4.85,-1.65) {$-3$};
  \foreach \from/\to in {a/b,a/c,c/e,c/f}{
    \draw[->,thick,ink] (\from) -- node[prob] {$1/2$} (\to);
  }
  \draw[->,thick,ink] (b) -- node[prob] {$1$} (d);
\end{tikzpicture}
```
