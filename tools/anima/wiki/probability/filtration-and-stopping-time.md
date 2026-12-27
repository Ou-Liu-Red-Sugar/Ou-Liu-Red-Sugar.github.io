+++
order = 4
catalog_order = 454
related = ["sigma-algebra-and-measurable-space", "conditional-expectation", "martingale", "brownian-motion", "ito-integral", "markov-process"]
aliases = ["滤过", "stopping time", "滤流", "停时", "filtration"]
keywords = [
  "信息流", "自然滤流", "自然滤过", "适应过程", "通常条件", "停时 σ-代数", "停止过程", "首次到达时刻", "可预测过程", "渐进可测", "可选抽样", "可选停时",
  "natural filtration", "adapted process", "usual conditions", "stopped process", "hitting time", "predictable process", "progressive measurability",
]
passages = [
  { url = "/learning/stochastic.pdf#page=86", order = 112 },
  { url = "/learning/stochastic.pdf#page=87", order = 112 },
  { url = "/learning/stochastic.pdf#page=88", order = 113 },
  { url = "/learning/stochastic.pdf#page=89", order = 113, example = true },
  { url = "/learning/stochastic.pdf#page=101", order = 117, example = true },
  { url = "/learning/stochastic.pdf#page=131", order = 126, example = true },
]

[[sources]]
collection = "notes"
url = "/learning/stochastic.pdf#page=86"
zh = "随机过程与金融市场 PDF · 定义 3.10–3.12 与图 3.4（滤流与适应过程）"
en = "Stochastic Processes and Financial Markets PDF · Definitions 3.10–3.12 and Figure 3.4 (filtrations and adapted processes)"

[[sources]]
collection = "notes"
url = "/learning/stochastic.pdf#page=87"
zh = "随机过程与金融市场 PDF · 定义 3.13、3.15 与注 3.16（可预测性与渐进可测性）"
en = "Stochastic Processes and Financial Markets PDF · Definitions 3.13 and 3.15 and Remark 3.16 (predictability and progressive measurability)"

[[sources]]
collection = "notes"
url = "/learning/stochastic.pdf#page=88"
zh = "随机过程与金融市场 PDF · 定义 3.17、例 3.18 与定义 3.19（停时、首次到达与停止过程）"
en = "Stochastic Processes and Financial Markets PDF · Definition 3.17, Example 3.18 and Definition 3.19 (stopping times, hitting times and stopped processes)"

[[sources]]
collection = "notes"
url = "/learning/stochastic.pdf#page=89"
zh = "随机过程与金融市场 PDF · 注 3.20（首次到达与最后一次到达）"
en = "Stochastic Processes and Financial Markets PDF · Remark 3.20 (first and last visits)"

[[sources]]
collection = "notes"
url = "/learning/stochastic.pdf#page=101"
zh = "随机过程与金融市场 PDF · 定理 3.47（反射原理）"
en = "Stochastic Processes and Financial Markets PDF · Theorem 3.47 (reflection principle)"

[[sources]]
collection = "notes"
url = "/learning/stochastic.pdf#page=131"
zh = "随机过程与金融市场 PDF · 第 5.3 节与例 5.9（两期树上的行权）"
en = "Stochastic Processes and Financial Markets PDF · Section 5.3 and Example 5.9 (exercise on a two-period tree)"

[[references]]
author = "Perla Sousi"
title = "Advanced Probability"
url = "https://www.statslab.cam.ac.uk/~ps422/lectures.pdf"
lang = "en"
locators = [{ locator = "Proposition 3.1", page = 30 }, { locator = "Propositions 3.3 and 3.5", page = 31 }, { locator = "Theorem 6.17", page = 57 }, { locator = "Remark 6.18 and Theorem 6.19", page = 58 }]

[[references]]
author = "Jean-Pierre Fouque, George Papanicolaou and K. Ronnie Sircar"
title = "From the Implied Volatility Skew to a Robust Correction to Black-Scholes American Option Prices"
url = "https://math.stanford.edu/~papanico/pubftp/AMERICANSV.pdf"
lang = "en"
locators = [{ locator = "§2.1, equation (2)", page = 5 }]
+++

# 滤流与停时

连掷两次硬币，每掷一次就看一次结果。假如第一掷就是正面，我们当场就知道这是第一次出现正面。它也是最后一次吗？这得等第二掷的结果出来才知道。

要在观察过程中决定何时停下，就得先说清楚每个时刻已经知道些什么。**滤流**（也称**滤过**）记录各个时刻能判定的事件。先前能判定的事件，往后也能判定。若在每个时刻都能凭当时的信息判断某个随机时刻是否已经到来，就称这个随机时刻为关于该滤流的**停时**。

## 定义

::: definition [滤流] {#def-filtration}
设 $(\Omega,\mathcal F,P)$ 是概率空间。对每个 $t\ge0$，用 $\mathcal F$ 的子 $\sigma$-代数 $\mathcal F_t$ 表示截至时刻 $t$ 能判定的全体事件。若

$$
s\le t\implies\mathcal F_s\subseteq\mathcal F_t,
$$

则称 $(\mathcal F_t)_{t\ge0}$ 为**滤流**。
:::

::: definition [通常条件] {#def-usual-conditions}
若 $\mathcal F_0$ 包含 $\mathcal F$ 中每个 $P$-零测集及其所有子集，且滤流右连续，即对每个 $t\ge0$ 都有

$$
\mathcal F_t=\mathcal F_{t+}
:=\bigcap_{u>t}\mathcal F_u,
$$

就称滤流满足**通常条件**。
:::

::: definition [适应过程] {#def-adapted-process}
给定滤流 $(\mathcal F_t)_{t\ge0}$。若对每个 $t\ge0$，随机变量 $X_t$ 都是 $\mathcal F_t$-可测的，就称过程 $X$ **适应于**这个滤流。
:::

::: definition [自然滤流] {#def-natural-filtration}
只观察过程 $X$ 本身，所得的滤流称为 $X$ 的**自然滤流**，记作

$$
\mathcal F_t^X=\sigma(X_s:0\le s\le t).
$$
:::

::: definition [停时] {#def-stopping-time}
给定滤流 $(\mathcal F_t)_{t\ge0}$，设 $\tau$ 是取值于 $[0,\infty]$ 的随机变量。若对每个 $t\ge0$ 都有

$$
\{\tau\le t\}\in\mathcal F_t,
$$

就称 $\tau$ 为关于这个滤流的**停时**。取值 $\infty$ 表示始终没有停下。
:::

::: definition [停时 σ-代数] {#def-stopping-sigma-algebra}
设 $\tau$ 是关于滤流 $(\mathcal F_t)$ 的停时。事件 $A\in\mathcal F$ 属于**停时 $\sigma$-代数** $\mathcal F_\tau$，是指对每个 $t\ge0$ 都有

$$
A\cap\{\tau\le t\}\in\mathcal F_t.
$$
:::

这个交集把问题限制在截至 $t$ 已经停下的样本上。在这些样本上，若停下时就能判定 $A$，到了 $t$ 当然也能判定。至于还没停下的样本，无论 $A$ 是否发生，都不属于这个交集。

## 例子

**两次掷硬币.** 用 $H,T$ 分别表示正面、反面。在时刻 $1,2$ 依次揭晓两次结果，其他时刻没有新信息。四种可能的结果构成样本空间

$$
\Omega=\{HH,HT,TH,TT\}.
$$

记第一次和最后一次出现正面的时刻分别为 $\tau$ 和 $\rho$。若两次都是反面，就约定两者都等于 $2$。在第一掷之前，两者都还没到。到第二掷揭晓时，两者都已到来。两次揭晓之间没有新信息，因而只需检查第一掷揭晓时能否判定下面两个事件。

$$
\begin{aligned}
\{\tau\le1\}&=\{HH,HT\},\\
\{\rho\le1\}&=\{HT\}.
\end{aligned}
$$

第一掷的结果足以判定 $\tau\le1$。可是，若第一掷是正面，我们还分不清 $HH$ 和 $HT$，也就无法判定 $\rho\le1$。所以 $\tau$ 是停时，$\rho$ 不是。若改在时刻 $1$ 同时揭晓两次结果，$\rho$ 也就成了停时。

仍按原来的次序揭晓结果。在 $\tau$ 停下时，能知道第二掷的结果吗？若第一掷是正面，我们当场就停，还不知道第二掷的结果。若第一掷是反面，无论第二掷是哪一面，都要等到它揭晓才停。

![同一行的方框将分不清的结果分在一起。第一掷后有两组。到停时，首掷正面的仍在一组，首掷反面的已分开。第二掷后四种结果各成一组。](#fig-coins)
*同一框内的结果还分不清。停下时能判定的事件，恰好是中间一行各框所示集合的并，包括空并。*

用定义也能看出这一点。要使 $A$ 属于 $\mathcal F_\tau$，交集 $A\cap\{HH,HT\}$ 就得属于 $\mathcal F_1$。它只能是空集或整个 $\{HH,HT\}$。至于 $TH$ 和 $TT$，到时刻 $2$ 已经能分清，因而可以单独选入 $A$。

**首次到达闭集.** 设 $X$ 是实值适应过程，每条路径都连续。要判断路径是否已触及某个水平 $a$，可以看它到 $a$ 的距离是否曾经为零。把单点 $\{a\}$ 换成非空闭集 $F\subseteq\mathbb R$，同样可以用距离来判断。记

$$
\tau_F=\inf\{s\ge0:X_s\in F\},
$$

约定 $\inf\varnothing=\infty$。沿每条路径，$X_s$ 落在 $F$ 中的时刻构成闭集，因为这是闭集 $F$ 在连续映射 $s\mapsto X_s$ 下的原像。只要 $\tau_F$ 有限，路径在 $\tau_F$ 就已到达 $F$。

固定 $t\ge0$。距离函数 $s\mapsto\operatorname{dist}(X_s,F)$ 在 $[0,t]$ 上连续，能取到最小值。记 $D_t=\mathbb Q\cap[0,t]$。只取有理时刻也能逼近这个最小值，所以

$$
\begin{aligned}
d_t&=\inf_{q\in D_t}\operatorname{dist}(X_q,F),\\
\{\tau_F\le t\}&=\{d_t=0\}.
\end{aligned}
$$

对每个 $q\in D_t$，由适应性和 $\mathcal F_q\subseteq\mathcal F_t$ 可知，$X_q$ 对 $\mathcal F_t$ 可测。到 $F$ 的距离是位置的连续函数，所以 $\operatorname{dist}(X_q,F)$ 也对 $\mathcal F_t$ 可测。对可数个这样的距离取下确界仍然可测，故 $\tau_F$ 是停时。

**进入开集.** 仍设 $X$ 是每条路径都连续的实值适应过程。对开集 $U\subseteq\mathbb R$，记

$$
\tau_U=\inf\{s\ge0:X_s\in U\}.
$$

即使 $\tau_U$ 有限，也可能有 $X_{\tau_U}\notin U$。我们先问在 $t$ 以前是否进入过 $U$。只要进入过，由连续性就能在 $t$ 以前找到一个有理时刻，过程仍在 $U$ 中。因此

$$
\{\tau_U<t\}
=\bigcup_{q\in\mathbb Q\cap[0,t)}\{X_q\in U\}
\in\mathcal F_t.
$$

要把 $\tau_U=t$ 的情形也算进去，可以从右侧逼近 $t$。对任意正整数 $N$，都有

$$
\{\tau_U\le t\}
=\bigcap_{n\ge N}\{\tau_U<t+1/n\}.
$$

右边每一项都属于 $\mathcal F_{t+1/N}$，交集也属于它。任给 $u>t$，总能取 $N$ 使 $t+1/N<u$，所以左边的事件属于每个这样的 $\mathcal F_u$，也就属于 $\mathcal F_{t+}$。若滤流右连续，就有 $\mathcal F_{t+}=\mathcal F_t$，于是 $\tau_U$ 是停时。

没有右连续性时，即使路径连续，结论也可能不成立。取事件 $A$，使 $0<P(A)<1$，令

$$
\begin{aligned}
\mathcal F_0&=\{\varnothing,\Omega\},\\
\mathcal F_s&=\sigma(A)\quad(s>0),\\
X_s&=s\mathbf1_A\quad(s\ge0).
\end{aligned}
$$

过程 $X$ 适应于这个滤流。取 $U=(0,\infty)$。在 $A$ 上，虽然 $X_0=0$，但每个 $s>0$ 都有 $X_s>0$，所以 $\tau_U=0$。在 $A$ 外，过程恒为零，$\tau_U=\infty$。因此 $\{\tau_U\le0\}=A\notin\mathcal F_0$。

**全程最高点与最后一个零点.** 取从零出发、每条路径都连续的标准 [[brownian-motion|Brown 运动]] $W$，配以自然滤流。固定 $T>0$，记 $M_t$ 为 $W$ 在 $[0,t]$ 上的最大值。记首次达到全程最大值的时刻为 $\rho$，最后一个零点为 $\lambda$，即

$$
\begin{aligned}
\rho&=\min\{s\in[0,T]:W_s=M_T\},\\
\lambda&=\max\{s\in[0,T]:W_s=0\}.
\end{aligned}
$$

记 $\tau_a$ 为首次触及指定水平 $a$ 的时刻。到时刻 $t$，我们知道 $\tau_a$ 是否已经到来。但要判断 $M_t$ 是否已是全程最大值，还得看以后会不会出现更高的值。即使把水平固定在零，要确定最后一个零点是否已经出现，也得看以后会不会再回到零。

![实线先触及 a，达到截至 t 的最高点后降到零以下。两条虚线从同一位置出发，一条始终在零以下，另一条穿过零又超过此前的最高点。](#fig-path)
*两条路径直到时刻 $t$ 都完全相同。沿上方虚线继续，$\rho$ 和 $\lambda$ 都在 $t$ 之后。沿下方虚线继续，两者都已经过去。*

固定 $0<t<T$。图中 $W_t<0$，而标准 Brown 运动在时刻 $t$ 取负值的概率为 $1/2$。在 $\{W_t<0\}$ 上，给定 $\mathcal F_t$，余下时间内再创新高的条件概率严格介于 $0$ 和 $1$ 之间，回到零的条件概率也一样。这两件事分别对应 $\{\rho>t\}$ 和 $\{\lambda>t\}$。若其中一个事件能在 $t$ 时判定，它的条件概率就只能取 $0$ 或 $1$。因此 $\rho$ 和 $\lambda$ 都不是停时。

## 性质

**先后次序.** 若 $\sigma,\tau$ 都是停时，且 $\sigma\le\tau$，则 $\mathcal F_\sigma\subseteq\mathcal F_\tau$。事实上，对 $A\in\mathcal F_\sigma$，

$$
\begin{aligned}
&A\cap\{\tau\le t\}\\
&=(A\cap\{\sigma\le t\})\cap\{\tau\le t\}.
\end{aligned}
$$

等号右边相交的两个事件都属于 $\mathcal F_t$。停时 $\tau$ 自身也对 $\mathcal F_\tau$ 可测，因为对任意 $s,t\ge0$，

$$
\{\tau\le s\}\cap\{\tau\le t\}
=\{\tau\le s\wedge t\}\in\mathcal F_t.
$$

**停时的运算.** 设 $\sigma,\tau$ 是两个停时。两者的最小值和最大值仍是停时，因为对每个 $t\ge0$ 都有

$$
\begin{aligned}
\{\sigma\wedge\tau\le t\}
&=\{\sigma\le t\}\cup\{\tau\le t\},\\
\{\sigma\vee\tau\le t\}
&=\{\sigma\le t\}\cap\{\tau\le t\}.
\end{aligned}
$$

两者的和也是停时。到 $t$ 时，截断值 $\sigma\wedge t$ 和 $\tau\wedge t$ 都已知。单看截断值 $t$，分不清停时恰好等于 $t$ 还是晚于 $t$。因此先要求两个停时都已到来，再用截断值判断和的大小。

$$
\begin{aligned}
&\{\sigma+\tau\le t\}\\
&=\{\sigma\vee\tau\le t\}\\
&\quad\cap\{(\sigma\wedge t)+(\tau\wedge t)\le t\}.
\end{aligned}
$$

**在停时取值.** 停下时能知道 $\tau$，能否也知道过程在此时的值 $X_\tau$？适应性只逐个检验固定时刻的可测性。代入 $\tau$ 时，取值的时刻也随样本变化，因此我们要把时间与样本放在一起考虑。

若对每个 $t\ge0$，映射

$$
(s,\omega)\longmapsto X_s(\omega)
$$

在 $[0,t]\times\Omega$ 上对 $\mathcal B([0,t])\otimes\mathcal F_t$ 可测，称实值过程 $X$ **渐进可测**。此时在 $\{\tau<\infty\}$ 上取 $X_\tau$、其余地方取零，所得随机变量对 $\mathcal F_\tau$ 可测。在 $\tau$ 之后保持取值不变，得到的**停止过程**

$$
X^\tau_t=X_{t\wedge\tau}
$$

仍适应于 $(\mathcal F_t)$。

**可预测性.** 设 $S_n$ 是第 $n$ 期末的股价，$H_n$ 是这一期内持有的股数。这期的盈亏为

$$
H_n(S_n-S_{n-1}).
$$

持仓 $H_n$ 在上一期末就要定下，因而必须对 $\mathcal F_{n-1}$ 可测。若等涨跌揭晓再选择做多或做空一股，就能使上式等于 $|S_n-S_{n-1}|$。在事先不知道涨跌时，无法按这样的规则交易。

连续时间里，股价跳跃带来的盈亏同样取决于跳跃前已经持有的股数。例如，在时刻 $s$ 根据事件 $A\in\mathcal F_s$ 是否发生来决定持仓，在 $(s,t]$ 内保持不变。把持仓区间和相应的事件配在一起，再计入时刻 $0$ 的信息，得到下列集合

$$
\begin{aligned}
&\{0\}\times A,\quad A\in\mathcal F_0,\\
&(s,t]\times A,\quad A\in\mathcal F_s,\quad 0\le s<t.
\end{aligned}
$$

这些集合生成的 $\sigma$-代数称为**可预测 $\sigma$-代数**，记作 $\mathcal P$。对 $\mathcal P$ 可测的过程称为**可预测过程**。可预测过程都渐进可测，渐进可测过程都适应于原滤流。

## 关联

**局部化.** 设 $X$ 是从零出发的实值适应过程，每条路径都连续。给定正整数 $n$，当 $|X|$ 首次达到 $n$ 时就把过程停下。记

$$
\tau_n=\inf\{t\ge0:|X_t|\ge n\}.
$$

这是连续适应过程 $|X|$ 首次到达闭集 $[n,\infty)$ 的时刻，因而是停时。由连续性，$|X_{t\wedge\tau_n}|\le n$。又因为每条路径在每个有限闭区间上都有界，所以 $\tau_n\uparrow\infty$。这样可以先研究有界的停止过程，再逐步放宽限制。研究[[martingale|局部鞅]]和构造 [[ito-integral|Itô 积分]]时都用到这种方法。

**强 Markov 性.** 我们也可以从停时起重新观察过程。设 $W$ 是从零出发、每条路径都连续的标准 Brown 运动，$\tau$ 是关于其自然滤流的停时，且几乎必然有限。在 $\{\tau<\infty\}$ 上，从 $\tau$ 重新计时，以 $W_\tau$ 为起点计算位移。所得过程

$$
B_s=W_{\tau+s}-W_\tau,\qquad s\ge0,
$$

仍是标准 Brown 运动，且独立于 $\mathcal F_\tau$。这里把在确定时刻成立的 [[markov-process|Markov 性]]推广到了停时，称为**强 Markov 性**。

**障碍与行权.** 假设股价和公司资产价值都能连续观察，两个过程均适应于所用的滤流，且每条路径都连续。障碍期权可以约定，股价一触及障碍，期权就敲出。在首次通过模型中，也可以把公司资产价值首次降到给定下限的时刻定为违约时刻。这两个时刻都是首次到达给定水平的停时。

美式期权则由持有人选择行权时刻。以标准 Black–Scholes 模型中的美式看跌期权为例。设初始股价 $S_0>0$ 已知，行权价为 $K>0$，到期日为 $0<T<\infty$，无风险利率 $r\ge0$ 为常数。设 $W$ 是驱动股价 $S$ 的 Brown 运动。对 $W$ 的自然滤流作通常增广，得到市场滤流。

记 $Q$ 为风险中性测度，$\mathcal T_{0,T}$ 为关于市场滤流、取值于 $[0,T]$ 的所有停时组成的集合。设 $Y_t$ 为在 $t$ 行权所得支付贴现到时刻 $0$ 的值，$V_0$ 为期权的初始价值，则

$$
\begin{aligned}
Y_t&=\mathrm e^{-rt}(K-S_t)^+,\\
V_0&=\sup_{\tau\in\mathcal T_{0,T}}\mathbb E_Q[Y_\tau].
\end{aligned}
$$

对这份看跌期权，$0\le Y_t\le K$，所以贴现支付在 $[0,T]$ 上的上确界对 $Q$ 可积。更一般地，给定非负连续的支付函数 $g$，令 $Y_t=\mathrm e^{-rt}g(S_t)$。只要贴现支付满足同一可积条件，$V_0$ 的公式仍然成立。

计算 $V_0$ 时，比较的是各条行权规则下贴现支付的期望。若先看完全程，再逐条路径挑出贴现支付最高的时刻，就用到了行权时还没有的信息。

## 补充

### 最高点与最后一个零点的条件概率

设 $W$ 是从零出发、每条路径都连续的标准 Brown 运动，$(\mathcal F_t)$ 是它的自然滤流。固定 $0<t<T$，记

$$
Z=\max_{0\le u\le T-t}(W_{t+u}-W_t).
$$

由独立增量性，$Z$ 独立于 $\mathcal F_t$。设 $\Phi$ 为标准正态分布函数。对 $d>0$，反射原理给出

$$
P(Z\ge d)=2\left(1-\Phi\left(\frac d{\sqrt{T-t}}\right)\right).
$$

右边关于 $d$ 连续，所以 $P(Z=d)=0$。记 $M_t$ 为截至 $t$ 的最大值，$\rho$ 为首次达到 $M_T$ 的时刻，$\lambda$ 为 $[0,T]$ 内最后一个零点。在概率为 $1/2$ 的事件 $\{W_t<0\}$ 上，$M_t-W_t$ 和 $-W_t$ 都为正，且在 $t$ 时已经知道。由路径连续性，在这个事件上有

$$
\begin{aligned}
\{\rho>t\}&=\{Z>M_t-W_t\},\\
\{\lambda>t\}&=\{Z\ge -W_t\}.
\end{aligned}
$$

第一行要求超过旧的最高值，第二行只需达到零。由于 $Z$ 独立于 $\mathcal F_t$，给定 $\mathcal F_t$ 后，可以把这两个距离分别代入反射原理给出的概率公式。对第一行，还用到了 $Z$ 取任一给定正值的概率为零。所得的两个条件概率都严格介于 $0$ 和 $1$ 之间。

### 随机时刻的可测性

设 $\tau$ 是停时，$X$ 渐进可测。令 $Y$ 在 $\{\tau<\infty\}$ 上等于 $X_\tau$，在 $\{\tau=\infty\}$ 上等于零。对每个 $t\ge0$，$\tau\wedge t$ 对 $\mathcal F_t$ 可测。因此映射

$$
\omega\longmapsto(\tau(\omega)\wedge t,\omega)
$$

从 $(\Omega,\mathcal F_t)$ 到带有乘积 $\sigma$-代数 $\mathcal B([0,t])\otimes\mathcal F_t$ 的 $[0,t]\times\Omega$ 可测。再复合 $(s,\omega)\mapsto X_s(\omega)$，可知 $X_{\tau\wedge t}$ 对 $\mathcal F_t$ 可测，故停止过程适应。

在 $\{\tau\le t\}$ 上，$Y=X_{\tau\wedge t}$。因此对任意 Borel 集 $C$，

$$
\begin{aligned}
&\{Y\in C\}\cap\{\tau\le t\}\\
&=\{X_{\tau\wedge t}\in C\}\cap\{\tau\le t\}
\in\mathcal F_t.
\end{aligned}
$$

让 $t$ 依次取正整数，对左边的事件取并，得到 $\{Y\in C\}\cap\{\tau<\infty\}\in\mathcal F$。若 $0\in C$，还要并入 $\{\tau=\infty\}$。这样就有 $\{Y\in C\}\in\mathcal F$，结合上面的交集条件可知 $Y$ 对 $\mathcal F_\tau$ 可测。

### 左连续与可预测性

可预测 $\sigma$-代数也由所有左连续适应过程生成。事实上，定义 $\mathcal P$ 时用的两类集合的示性过程都左连续且适应。反过来，给定左连续适应过程 $H$，在每个区间 $(k/2^n,(k+1)/2^n]$ 上用左端点的值 $H_{k/2^n}$ 逼近，零时刻保留 $H_0$。每个逼近过程都可预测。由左连续性，这些过程逐点收敛到 $H$。

把每个生成集限制到 $[0,t]\times\Omega$，所得集合都属于 $\mathcal B([0,t])\otimes\mathcal F_t$。这说明可预测过程渐进可测。再固定时间 $t$ 取截面，便得到适应性。

# Filtration and stopping time

Toss a coin twice, revealing one result at a time. If the first toss is heads, we know at once that we have seen the first head. Have we also seen the last? That depends on the second toss.

To decide when to stop as the results come in, we need to specify what we know at each time. A **filtration** records which events we can determine as time passes. Information we have acquired remains available. A random time is a **stopping time** for this filtration if, at each time, we can tell from the information available so far whether we have already stopped.

## Definition

::: definition [Filtration] {#def-filtration}
On a probability space $(\Omega,\mathcal F,P)$, let $\mathcal F_t$ be the sub-$\sigma$-algebra of $\mathcal F$ representing the information available by time $t$. The family $(\mathcal F_t)_{t\ge0}$ is a **filtration** if

$$
s\le t\implies\mathcal F_s\subseteq\mathcal F_t.
$$
:::

::: definition [Usual conditions] {#def-usual-conditions}
A filtration satisfies the **usual conditions** if $\mathcal F_0$ contains every subset of every $P$-null set in $\mathcal F$ and the filtration is right-continuous, meaning that for every $t\ge0$,

$$
\mathcal F_t=\mathcal F_{t+}
:=\bigcap_{u>t}\mathcal F_u.
$$
:::

::: definition [Adapted process] {#def-adapted-process}
A process $X$ is **adapted** to a filtration $(\mathcal F_t)_{t\ge0}$ if $X_t$ is $\mathcal F_t$-measurable for every $t\ge0$.
:::

::: definition [Natural filtration] {#def-natural-filtration}
Observing the process $X$ alone gives its **natural filtration**

$$
\mathcal F_t^X=\sigma(X_s:0\le s\le t).
$$
:::

::: definition [Stopping time] {#def-stopping-time}
A random variable $\tau$ taking values in $[0,\infty]$ is a **stopping time** for $(\mathcal F_t)$ if for every $t\ge0$,

$$
\{\tau\le t\}\in\mathcal F_t.
$$

The value $\infty$ means that we never stop.
:::

::: definition [Stopping-time σ-algebra] {#def-stopping-sigma-algebra}
Let $\tau$ be a stopping time for $(\mathcal F_t)$. An event $A\in\mathcal F$ belongs to the **stopping-time $\sigma$-algebra** $\mathcal F_\tau$ if for every $t\ge0$,

$$
A\cap\{\tau\le t\}\in\mathcal F_t.
$$
:::

The intersection restricts attention to outcomes on which we have stopped by $t$. For these outcomes, anything we could tell when we stopped is still known at $t$. If we have yet to stop, the outcome lies outside the intersection regardless of whether $A$ occurs.

## Examples

**Two coin tosses.** Write $H$ for heads and $T$ for tails. We learn the results at times $1$ and $2$, respectively, and receive no other information. The sample space is

$$
\Omega=\{HH,HT,TH,TT\}.
$$

Let $\tau$ and $\rho$ be the times of the first and last head, respectively. If both tosses are tails, set both times equal to $2$. Neither time has arrived before the first toss, and both have arrived by the second. Since we learn nothing between tosses, it suffices to check what we can tell just after the first toss.

$$
\begin{aligned}
\{\tau\le1\}&=\{HH,HT\},\\
\{\rho\le1\}&=\{HT\}.
\end{aligned}
$$

The first toss tells us whether $\tau\le1$. If it is heads, we cannot yet distinguish $HH$ from $HT$, so we cannot tell whether $\rho\le1$. Thus $\tau$ is a stopping time and $\rho$ is not. If we reveal both results at time $1$, then $\rho$ becomes a stopping time as well.

Return to the original filtration. Do we know the outcome of the second toss when we stop at $\tau$? If the first toss is heads, we stop before we learn the second result. If it is tails, we wait until the second result comes in.

![Each row groups outcomes that cannot be distinguished. At the stopping time we can distinguish TH from TT, but HH and HT still form a single block.](#fig-coins)
*Each block groups outcomes that are indistinguishable given the information in that row. The events in $\mathcal F_\tau$ are exactly the unions of blocks in the middle row, including the empty union.*

Indeed, for $A$ to belong to $\mathcal F_\tau$, the intersection $A\cap\{HH,HT\}$ must belong to $\mathcal F_1$. It must therefore be empty or all of $\{HH,HT\}$. We can include $TH$ and $TT$ separately since we can distinguish them by time $2$.

**Hitting a closed set.** Let $X$ be an adapted real-valued process with continuous paths. To check whether a path has hit a fixed level $a$, we can ask whether its distance from $a$ has ever been zero. The same test works for any nonempty closed set $F\subseteq\mathbb R$. Put

$$
\tau_F=\inf\{s\ge0:X_s\in F\},
$$

with $\inf\varnothing=\infty$. Since the paths are continuous and $F$ is closed, the set of times at which a given path lies in $F$ is closed. Thus if $\tau_F$ is finite, the path is in $F$ at $\tau_F$.

Fix $t\ge0$. The distance is continuous on $[0,t]$ and attains its minimum there. We can approximate that minimum using only times in $D_t=\mathbb Q\cap[0,t]$. Thus

$$
\begin{aligned}
d_t&=\inf_{q\in D_t}\operatorname{dist}(X_q,F),\\
\{\tau_F\le t\}&=\{d_t=0\}.
\end{aligned}
$$

For each $q\in D_t$, $X_q$ is $\mathcal F_t$-measurable by adaptedness and the inclusion $\mathcal F_q\subseteq\mathcal F_t$. Distance to $F$ is a continuous function of position, so the distances are $\mathcal F_t$-measurable, as is their countable infimum. Thus $\tau_F$ is a stopping time.

**Entering an open set.** Again let $X$ be an adapted real-valued process with continuous paths. For an open set $U\subseteq\mathbb R$, put

$$
\tau_U=\inf\{s\ge0:X_s\in U\}.
$$

Even when $\tau_U$ is finite, we may have $X_{\tau_U}\notin U$. First ask whether the path has visited $U$ strictly before $t$. If it has, continuity gives a rational time before $t$ at which the path is still in $U$. Thus

$$
\{\tau_U<t\}
=\bigcup_{q\in\mathbb Q\cap[0,t)}\{X_q\in U\}
\in\mathcal F_t.
$$

To include the case $\tau_U=t$, approach $t$ from the right. For every positive integer $N$,

$$
\{\tau_U\le t\}
=\bigcap_{n\ge N}\{\tau_U<t+1/n\}.
$$

Every event on the right belongs to $\mathcal F_{t+1/N}$, so their intersection does too. For any $u>t$, we can choose $N$ large enough that $t+1/N<u$. Thus the event on the left belongs to every such $\mathcal F_u$ and hence to $\mathcal F_{t+}$. If the filtration is right-continuous, $\mathcal F_{t+}=\mathcal F_t$, so $\tau_U$ is a stopping time.

Without right-continuity the conclusion can fail even for continuous paths. Choose an event $A$ with $0<P(A)<1$ and put

$$
\begin{aligned}
\mathcal F_0&=\{\varnothing,\Omega\},\\
\mathcal F_s&=\sigma(A)\quad(s>0),\\
X_s&=s\mathbf1_A\quad(s\ge0).
\end{aligned}
$$

The process $X$ is adapted to this filtration. Take $U=(0,\infty)$. On $A$, the path starts at zero but is positive at every positive time, so $\tau_U=0$. Outside $A$ the path stays at zero, so $\tau_U=\infty$. Hence $\{\tau_U\le0\}=A\notin\mathcal F_0$.

**The maximum and the last zero.** Let $W$ be a standard [[brownian-motion|Brownian motion]] whose paths are all continuous and start at zero. Use its natural filtration. Fix $T>0$ and write $M_t$ for the maximum of $W$ on $[0,t]$. Let $\rho$ be the first time the path attains its maximum over $[0,T]$ and $\lambda$ the time of its last zero on that interval. Thus

$$
\begin{aligned}
\rho&=\min\{s\in[0,T]:W_s=M_T\},\\
\lambda&=\max\{s\in[0,T]:W_s=0\}.
\end{aligned}
$$

Let $\tau_a$ be the first hitting time of a prescribed level $a$. By time $t$ we know whether $\tau_a$ has occurred. To decide whether $M_t$ is the maximum over the whole interval, we would have to know whether the path will rise any higher. Even for a fixed level such as zero, deciding whether we have seen the last visit requires knowing whether the path will ever return by $T$.

![The solid path hits a and falls below zero after reaching its running maximum. One dashed continuation stays below zero. The other crosses zero and exceeds the previous maximum.](#fig-path)
*The paths agree up to time $t$. Along the upper continuation, both $\rho$ and $\lambda$ lie after $t$. Along the lower one, both have already passed.*

Fix $0<t<T$. The figure shows the case $W_t<0$, an event of probability $1/2$. On this event, given $\mathcal F_t$, the probability of a new high by $T$ lies strictly between zero and one. So does the probability of a return to zero by $T$. The two events are $\{\rho>t\}$ and $\{\lambda>t\}$, respectively. If we could decide either event at time $t$, its conditional probability could take only the values zero and one. Thus neither $\rho$ nor $\lambda$ is a stopping time.

## Properties

**Ordering.** If $\sigma$ and $\tau$ are stopping times with $\sigma\le\tau$, then $\mathcal F_\sigma\subseteq\mathcal F_\tau$. Indeed, for $A\in\mathcal F_\sigma$,

$$
\begin{aligned}
&A\cap\{\tau\le t\}\\
&=(A\cap\{\sigma\le t\})\cap\{\tau\le t\}.
\end{aligned}
$$

Both events on the right belong to $\mathcal F_t$. The stopping time $\tau$ itself is $\mathcal F_\tau$-measurable since for all $s,t\ge0$,

$$
\{\tau\le s\}\cap\{\tau\le t\}
=\{\tau\le s\wedge t\}\in\mathcal F_t.
$$

**Operations on stopping times.** If $\sigma$ and $\tau$ are stopping times, so are their minimum and maximum. Indeed, for every $t\ge0$,

$$
\begin{aligned}
\{\sigma\wedge\tau\le t\}
&=\{\sigma\le t\}\cup\{\tau\le t\},\\
\{\sigma\vee\tau\le t\}
&=\{\sigma\le t\}\cap\{\tau\le t\}.
\end{aligned}
$$

Their sum is also a stopping time. At time $t$ we know the truncated values $\sigma\wedge t$ and $\tau\wedge t$. A truncated value of $t$ by itself cannot tell us whether the original time equals $t$ or comes later. We therefore check that both times have arrived before using the truncated values to test the sum.

$$
\begin{aligned}
&\{\sigma+\tau\le t\}\\
&=\{\sigma\vee\tau\le t\}\\
&\quad\cap\{(\sigma\wedge t)+(\tau\wedge t)\le t\}.
\end{aligned}
$$

**Sampling a process.** We know $\tau$ when we stop. Can we also determine $X_\tau$? Adaptedness tests measurability at each fixed time separately. When we evaluate $X$ at $\tau$, the time itself varies with the outcome. This leads us to consider measurability in time and outcome jointly.

A real-valued process $X$ is **progressively measurable** if for each $t\ge0$ the map

$$
(s,\omega)\longmapsto X_s(\omega)
$$

on $[0,t]\times\Omega$ is measurable with respect to $\mathcal B([0,t])\otimes\mathcal F_t$. The random variable equal to $X_\tau$ on $\{\tau<\infty\}$ and zero elsewhere is then $\mathcal F_\tau$-measurable. Holding the process constant after $\tau$ gives the **stopped process**

$$
X^\tau_t=X_{t\wedge\tau},
$$

which is adapted to $(\mathcal F_t)$.

**Predictability.** Let $S_n$ be the stock price at the end of period $n$ and $H_n$ the number of shares held throughout that period. The trading gain is

$$
H_n(S_n-S_{n-1}).
$$

The position $H_n$ must be chosen at the end of the previous period, so we require it to be $\mathcal F_{n-1}$-measurable. Choosing the sign of a one-share position after observing the price change would give $|S_n-S_{n-1}|$. That choice is unavailable if the direction of the change is unknown at the start of the period.

In continuous time, the gain from a price jump likewise depends on the position already in place. For example, we can choose a position at time $s$ according to whether an event $A\in\mathcal F_s$ occurs and hold it over $(s,t]$. Including the information available at time zero, we obtain the following generators of the **predictable $\sigma$-algebra** $\mathcal P$.

$$
\begin{aligned}
&\{0\}\times A,\quad A\in\mathcal F_0,\\
&(s,t]\times A,\quad A\in\mathcal F_s,\quad 0\le s<t.
\end{aligned}
$$

A process measurable with respect to $\mathcal P$ is **predictable**. Every predictable process is progressively measurable, and every progressively measurable process is adapted.

## Connections

**Localization.** Let $X$ be an adapted real-valued process whose paths are all continuous and start at zero. For each positive integer $n$, stop the process when its absolute value first reaches $n$. Put

$$
\tau_n=\inf\{t\ge0:|X_t|\ge n\}.
$$

Each $\tau_n$ is a stopping time because it is the first time the continuous adapted process $|X|$ hits the closed set $[n,\infty)$. Continuity gives $|X_{t\wedge\tau_n}|\le n$. Each path is bounded on every compact time interval, so $\tau_n\uparrow\infty$. We can therefore work with bounded stopped processes and then let the bound increase. This method is useful when studying a [[martingale|local martingale]] or constructing an [[ito-integral|Itô integral]].

**The strong Markov property.** We can also start observing a process afresh at a stopping time. Let $W$ be a standard Brownian motion whose paths are all continuous and start at zero. Let $\tau$ be an almost surely finite stopping time for its natural filtration. On $\{\tau<\infty\}$, restart the clock at $\tau$ and measure displacements from $W_\tau$. The process

$$
B_s=W_{\tau+s}-W_\tau,\qquad s\ge0,
$$

is a standard Brownian motion independent of $\mathcal F_\tau$. This extension of the [[markov-process|Markov property]] from fixed times to stopping times is the **strong Markov property**.

**Barriers and exercise.** Suppose the stock price and the value of a firm’s assets are both observed continuously. Assume that both processes are adapted to the given filtration and have continuous paths. A barrier option may be knocked out when the stock price first hits its barrier. In a first-passage credit model, default may occur when the asset value first reaches a given lower threshold. Both times are stopping times for this filtration.

The holder of an American option chooses when to exercise. Consider an American put in the standard Black–Scholes model. Let $S$ denote the stock price, with a given initial value $S_0>0$. Fix a strike $K>0$, maturity $0<T<\infty$ and constant risk-free rate $r\ge0$. Take the usual augmentation of the natural filtration of the driving Brownian motion as the market filtration.

Let $Q$ be the risk-neutral measure and $\mathcal T_{0,T}$ the set of all stopping times for this filtration taking values in $[0,T]$. With $Y_t$ denoting the discounted payoff from exercise at $t$, the initial price $V_0$ is given by

$$
\begin{aligned}
Y_t&=\mathrm e^{-rt}(K-S_t)^+,\\
V_0&=\sup_{\tau\in\mathcal T_{0,T}}\mathbb E_Q[Y_\tau].
\end{aligned}
$$

For the put, $0\le Y_t\le K$, so the supremum of $Y$ over $[0,T]$ is $Q$-integrable. More generally, for a nonnegative continuous payoff function $g$, the same formula for $V_0$ holds with $Y_t=\mathrm e^{-rt}g(S_t)$ provided this integrability condition still holds.

The supremum in the formula for $V_0$ compares expected discounted payoffs across exercise rules. Picking the time with the highest discounted payoff on each path in hindsight would use information unavailable at exercise.

## Supplements

### Conditional probabilities for the maximum and the last zero

Let $W$ be a standard Brownian motion whose paths are all continuous and start at zero. Write $(\mathcal F_t)$ for its natural filtration. Fix $0<t<T$ and put

$$
Z=\max_{0\le u\le T-t}(W_{t+u}-W_t).
$$

Independent increments make $Z$ independent of $\mathcal F_t$. Write $\Phi$ for the standard normal distribution function. For $d>0$ the reflection principle gives

$$
P(Z\ge d)=2\left(1-\Phi\left(\frac d{\sqrt{T-t}}\right)\right).
$$

The right-hand side is continuous in $d$, so $P(Z=d)=0$. Write $M_t$ for the maximum up to $t$, $\rho$ for the first time the path reaches $M_T$ and $\lambda$ for its last zero on $[0,T]$. On the event $\{W_t<0\}$, which has probability $1/2$, both $M_t-W_t$ and $-W_t$ are positive and known at time $t$. By continuity of the paths, on this event

$$
\begin{aligned}
\{\rho>t\}&=\{Z>M_t-W_t\},\\
\{\lambda>t\}&=\{Z\ge -W_t\}.
\end{aligned}
$$

A new high requires exceeding the previous maximum, whereas a return to zero only requires reaching zero. Since $Z$ is independent of $\mathcal F_t$ and has no atoms at positive levels, we can substitute the two distances for $d$ in the reflection formula to obtain the conditional probabilities given $\mathcal F_t$. Both lie strictly between zero and one.

### Measurability at a random time

Let $\tau$ be a stopping time and $X$ progressively measurable. Let $Y$ equal $X_\tau$ when $\tau<\infty$ and zero otherwise. For each $t\ge0$, the time $\tau\wedge t$ is $\mathcal F_t$-measurable. Thus the map

$$
\omega\longmapsto(\tau(\omega)\wedge t,\omega)
$$

is measurable from $(\Omega,\mathcal F_t)$ to $[0,t]\times\Omega$ with the product $\sigma$-algebra $\mathcal B([0,t])\otimes\mathcal F_t$. Composing with $(s,\omega)\mapsto X_s(\omega)$ gives an $\mathcal F_t$-measurable variable $X_{\tau\wedge t}$, so the stopped process is adapted.

On $\{\tau\le t\}$ we have $Y=X_{\tau\wedge t}$. Thus for any Borel set $C$,

$$
\begin{aligned}
&\{Y\in C\}\cap\{\tau\le t\}\\
&=\{X_{\tau\wedge t}\in C\}\cap\{\tau\le t\}
\in\mathcal F_t.
\end{aligned}
$$

Taking the union over all positive integers $t$ shows that $\{Y\in C\}\cap\{\tau<\infty\}$ belongs to $\mathcal F$. If $0\in C$, we also include $\{\tau=\infty\}$. Thus $\{Y\in C\}\in\mathcal F$. Together with the intersection test above, this proves that $Y$ is $\mathcal F_\tau$-measurable.

### Left continuity and predictability

The predictable $\sigma$-algebra is also generated by all left-continuous adapted processes. Indeed, the indicators of the two types of sets used to define $\mathcal P$ are left-continuous and adapted. Conversely, given a left-continuous adapted process $H$, approximate it on $(k/2^n,(k+1)/2^n]$ by its value $H_{k/2^n}$ at the left endpoint, retaining $H_0$ at zero. These approximations are predictable and converge pointwise to $H$ by left continuity.

Restricting each generating set to $[0,t]\times\Omega$ gives a set in $\mathcal B([0,t])\otimes\mathcal F_t$. This proves that every predictable process is progressively measurable. Taking the section at time $t$ then gives adaptedness.

# 图源 / Figure sources

```tikz fig-coins
\begin{tikzpicture}[x=1.23cm,y=1.06cm,every node/.style={font=\large},line width=0.95pt]
  \definecolor{sea}{HTML}{176455}
  \definecolor{clay}{HTML}{92351D}
  \tikzset{pair/.style={rounded corners=4pt,draw=sea,fill=sea!8},ONE/.style={rounded corners=4pt,draw=clay,fill=clay!5}}
  \foreach \row/\lab in {2/1,1/\tau,0/2}{
    \node at (-0.98,\row) {$\mathcal F_{\lab}$};
  }
  \foreach \row in {1,2}{
    \draw[pair] (-.46,\row-.37) rectangle (1.46,\row+.37);
  }
  \draw[pair] (1.54,1.63) rectangle (3.46,2.37);
  \foreach \x in {2,3}{\draw[ONE] (\x-.46,.63) rectangle (\x+.46,1.37);}
  \foreach \x in {0,1,2,3}{\draw[ONE] (\x-.46,-.37) rectangle (\x+.46,.37);}
  \foreach \row in {0,1,2}{
    \foreach \x/\val in {0/HH,1/HT,2/TH,3/TT}{\node at (\x,\row) {$\mathrm{\val}$};}
  }
\end{tikzpicture}
```

```tikz fig-path
\begin{tikzpicture}[x=1cm,y=1cm,>=Stealth,every node/.style={font=\large},line join=round,line cap=round]
  \definecolor{sea}{HTML}{176455}
  \definecolor{clay}{HTML}{973718}
  \definecolor{slate}{HTML}{3F477E}
  \fill[sea!6] (0,-1.28) rectangle (3.65,2.63);
  \draw[black!65,->] (0,0) -- (6.6,0) node[right] {$s$};
  \draw[black!65,->] (0,-1.28) -- (0,2.7) node[above] {$W_s$};
  \draw[black!55,dashed] (3.65,-1.28) -- (3.65,2.63) node[above,text=black] {$t$};
  \draw[black!55,dashed] (6.22,-1.28) -- (6.22,2.63) node[above,text=black] {$T$};
  \draw[sea!80,dashed] (0,0.84) node[left,text=sea] {$a$} -- (3.65,0.84);
  \draw[sea!80,dotted,thick] (0,1.71) node[left,text=sea] {$M_t$} -- (6.22,1.71);
  \draw[sea,very thick] (0,0)--(.28,.38)--(.58,.14)--(.84,.58)--(1.08,.45)--(1.39,.84)--(1.71,1.23)--(1.91,1.01)--(2.29,1.71)--(2.6,1.16)--(2.78,1.3)--(3.03,.45)--(3.22,.6)--(3.46,-.29)--(3.65,-.57);
  \draw[clay,very thick,dashed] (3.65,-.57)--(4.13,.27)--(4.37,.16)--(4.88,1.12)--(5.2,.88)--(5.81,2.34)--(6.22,1.98);
  \draw[slate,very thick,dash pattern=on 4pt off 2pt on 1pt off 2pt] (3.65,-.57)--(4.09,-.9)--(4.52,-.48)--(4.78,-.77)--(5.2,-.6)--(5.72,-1.10)--(6.22,-.6);
  \draw[sea,dotted,thick] (1.39,.84) -- (1.39,0) node[below,text=sea] {$\tau_a$};
  \foreach \x/\y in {1.39/.84,2.29/1.71,3.65/-.57}{\fill[sea] (\x,\y) circle (2pt);}
\end{tikzpicture}
```
