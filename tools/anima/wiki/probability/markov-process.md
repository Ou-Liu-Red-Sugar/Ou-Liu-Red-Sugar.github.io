+++
order = 11
catalog_order = 461
related = ["conditional-expectation", "filtration-and-stopping-time", "brownian-motion", "stochastic-differential-equation", "feynman-kac-formula", "levy-process", "martingale", "ito-lemma", "risk-neutral-measure", "black-scholes-formula"]
aliases = ["马尔可夫过程"]
keywords = [
  "Markov 性", "Markov property", "马尔可夫性", "Markov 链", "Markov chain", "马尔可夫链",
  "转移核", "转移概率", "transition kernel", "时间齐次", "time-homogeneous", "Markov 半群", "transition semigroup",
  "Chapman–Kolmogorov 方程", "Chapman-Kolmogorov equation", "强 Markov 性", "strong Markov property",
  "Feller 半群", "Feller semigroup", "生成元", "infinitesimal generator", "Dynkin 公式", "Dynkin's formula",
  "鞅问题", "martingale problem", "平稳分布", "stationary distribution", "积分 Brown 运动", "integrated Brownian motion",
  "反射原理", "亚式期权", "回望期权",
]
passages = [
  { url = "/learning/stochastic.pdf#page=89", order = 114 },
  { url = "/learning/stochastic.pdf#page=90", order = 114 },
  { url = "/learning/stochastic.pdf#page=91", order = 114 },
  { url = "/learning/stochastic.pdf#page=100", order = 117, example = true },
  { url = "/learning/stochastic.pdf#page=101", order = 117, example = true },
  { url = "/learning/stochastic.pdf#page=120", order = 124, example = true },
]

[[sources]]
collection = "notes"
url = "/learning/stochastic.pdf#page=89"
zh = "随机过程与金融市场 PDF · 定义 3.21–3.22 与例 3.23（转移核、随机游走）"
en = "Stochastic Processes and Financial Markets PDF · Definitions 3.21–3.22 and Example 3.23 (transition kernels and random walks)"

[[sources]]
collection = "notes"
url = "/learning/stochastic.pdf#page=90"
zh = "随机过程与金融市场 PDF · 定理 3.24（Chapman–Kolmogorov 方程）"
en = "Stochastic Processes and Financial Markets PDF · Theorem 3.24 (Chapman–Kolmogorov equation)"

[[sources]]
collection = "notes"
url = "/learning/stochastic.pdf#page=91"
zh = "随机过程与金融市场 PDF · 定义 3.26 续与注 3.27（Markov 性与强 Markov 性）"
en = "Stochastic Processes and Financial Markets PDF · Definition 3.26 continued and Remark 3.27 (Markov and strong Markov properties)"

[[sources]]
collection = "notes"
url = "/learning/stochastic.pdf#page=100"
zh = "随机过程与金融市场 PDF · 命题 3.46（Brown 运动的转移核）"
en = "Stochastic Processes and Financial Markets PDF · Proposition 3.46 (Brownian transition kernel)"

[[sources]]
collection = "notes"
url = "/learning/stochastic.pdf#page=101"
zh = "随机过程与金融市场 PDF · 定理 3.47（反射原理）"
en = "Stochastic Processes and Financial Markets PDF · Theorem 3.47 (reflection principle)"

[[sources]]
collection = "notes"
url = "/learning/stochastic.pdf#page=120"
zh = "随机过程与金融市场 PDF · 扩散过程的生成元与鞅"
en = "Stochastic Processes and Financial Markets PDF · Diffusion generators and martingales"

[[references]]
author = "Andreas Eberle"
title = "Markov Processes (2020)"
url = "https://wt.iam.uni-bonn.de/fileadmin/WT/Inhalt/people/Andreas_Eberle/MarkovProcesses1920/MarkovProcesses1920.pdf"
lang = "en"
locators = [
  { locator = "Exercise on the strong Markov property", page = 18 },
  { locator = "Equation (4.1) (martingale problem)", page = 111 },
  { locator = "Theorem 4.7 (semigroup differentiation)", page = 116 },
  { locator = "Corollary 4.8 (generator martingale)", page = 117 },
  { locator = "Theorem 4.18 (invariance)", page = 126 },
  { locator = "Definition 4.21 (Feller semigroup)", page = 130 },
]

[[references]]
author = "Cosma Shalizi"
title = "Advanced Probability II or Almost None of the Theory of Stochastic Processes"
url = "https://www.stat.cmu.edu/~cshalizi/754/notes/all.pdf"
lang = "en"
locators = [
  { locator = "Definition 166 (strong Markov property)", page = 120 },
  { locator = "Theorem 194 (Feller processes)", page = 129 },
  { locator = "Theorem 195 (Dynkin’s formula)", page = 130 },
]

[[references]]
author = "Xi Geng"
title = "An Introductory Course on Stochastic Calculus"
url = "https://researchers.ms.unimelb.edu.au/~xgge%40unimelb/Files/Notes/An%20Introductory%20Course%20on%20Stochastic%20Calculus.pdf"
lang = "en"
locators = [{ locator = "Theorem 4.3 (Itô diffusions)", page = 127 }, { locator = "Proof of Theorem 4.3", page = 128 }]

[[references]]
author = "Perla Sousi"
title = "Advanced Probability"
url = "https://www.statslab.cam.ac.uk/~ps422/lectures.pdf"
lang = "en"
locators = [{ locator = "Theorem 6.17 (strong Markov property of Brownian motion)", page = 57 }, { locator = "Theorem 6.19 (reflection at a stopping time)", page = 58 }]

[[references]]
author = "Martin V. Day"
title = "Black-Scholes Option Pricing: PDEs, Probability, and Matlab"
url = "https://personal.math.vt.edu/day/class_homepages/5726/BSPDEbk.pdf"
lang = "en"
locators = [
  { locator = "§9.1 (running integral)", page = 93 },
  { locator = "Equation (9.2) (Asian option)", page = 94 },
  { locator = "Floating strike put", page = 105 },
  { locator = "§10.2 (boundary condition at the running maximum)", page = 106 },
  { locator = "§10.3 (conditioning on the price and maximum)", page = 107 },
]
+++

# Markov 过程

一个粒子从原点出发，每一步独立地向左或向右走一格，概率各为 $1/2$。假设走完两步后，粒子又回到了原点。要算它下一步向右的概率，还需要知道它第一步往哪儿走吗？

![横轴从第零步到第三步。先右后左、先左后右两条路径在第二步回到原点。此后以相等概率到达正一或负一。](#fig-1)
*只画出两步后回到原点的走法。不论粒子怎样回来，下一步向右的概率都是 $1/2$。*

第三步的方向独立于前两步，所以不必知道粒子是怎么回到原点的。再往后看，粒子的位置等于当前位置加上此后各步的位移之和。由于这些位移独立于已经走过的各步，知道当前位置就足以确定将来任一时刻位置的条件分布。

这里我们只观察了粒子已经走过的各步。如果还提前知道下一步的方向，单凭当前位置作预测就不够了。我们用[[filtration-and-stopping-time|滤流]]（也称滤过）记录各时刻已知的信息。给定当前状态后，若此刻已知的其他信息都不改变将来任一时刻状态的条件分布，就称这个过程为关于该滤流的 **Markov 过程**。

## 定义

::: definition [转移核] {#def-transition-kernel}
设 $(E,\mathcal E)$ 为可测空间。对 $s\le t$，用 $P_{s,t}(x,A)$ 表示从时刻 $s$ 的状态 $x$ 出发，到时刻 $t$ 落在 $A$ 中的概率。若映射

$$
P_{s,t}\colon E\times\mathcal E\longrightarrow [0,1]
$$

在固定 $x$ 时是关于 $A$ 的概率测度，在固定 $A$ 时是关于 $x$ 的可测函数，就称它为**转移核**。对有界可测函数 $f\colon E\to\mathbb R$，记

$$
(P_{s,t}f)(x)=\int_E f(y)\,P_{s,t}(x,\mathrm dy).
$$
:::

::: definition [Markov 过程] {#def-markov-process}
设过程 $X$ 取值于可测空间 $(E,\mathcal E)$，时间集为 $\{0,1,\ldots\}$ 或 $[0,\infty)$。设 $X$ 适应于滤流 $(\mathcal F_t)$。若存在一族转移核 $P_{s,t}$，使得对任意两个确定时刻 $s\le t$ 和任意有界可测函数 $f\colon E\to\mathbb R$，几乎必然有

$$
\mathbb E[f(X_t)\mid\mathcal F_s]=(P_{s,t}f)(X_s),
$$

则称 $X$ 关于这个滤流具有 **Markov 性**，也称 $X$ 为关于这个滤流的 **Markov 过程**。约定 $P_{s,s}(x,\cdot)=\delta_x$，其中 $\delta_x$ 为集中在 $x$ 的单位质量。
:::

::: definition [时间齐次性] {#def-time-homogeneity}
若可以选取转移核，使 $P_{s,t}$ 只依赖于时间差 $t-s$，就称这个 Markov 过程是**时间齐次的**。此时记 $P_{s,s+h}=P_h$。
:::

## 例子

**随机游走与滤流.** 记开头的粒子走完 $n$ 步后的位置为 $X_n$，第 $k$ 步的位移为 $\xi_k$。只观察走过的各步，就得到自然滤流 $\mathcal F_n^X=\sigma(X_0,\ldots,X_n)$。对整数 $h\ge0$，有

$$
X_{n+h}=X_n+\sum_{j=1}^h\xi_{n+j}.
$$

给定 $\mathcal F_n^X$，右边第一项已知，第二项独立于 $\mathcal F_n^X$，且与前 $h$ 步位移之和 $X_h$ 同分布。因此这个随机游走是时间齐次的 Markov 过程，转移核为

$$
P_h(x,A)=\mathbb P(x+X_h\in A).
$$

如果在每个时刻 $n$ 还提前知道下一步的方向，相应的滤流就是 $\mathcal G_n=\mathcal F_{n+1}^X$。在事件 $\{X_2=0\}$ 上，

$$
\begin{aligned}
\mathbb P(X_3=1\mid\mathcal F_2^X)&=\tfrac12,\\
\mathbb P(X_3=1\mid\mathcal G_2)&=\mathbf 1_{\{\xi_3=1\}}.
\end{aligned}
$$

同样是 $X_2=0$，第二个条件概率却可以是 $0$，也可以是 $1$，且这两种情形出现的概率都为正。因此它无法写成 $X_2$ 的函数，随机游走关于较大的滤流 $(\mathcal G_n)$ 没有 Markov 性。

**时间齐次性.** 回到自然滤流。让各步保持独立，只把第三步向右的概率改为 $3/4$。知道当前时刻和位置，仍能确定未来位置的条件分布。但同样在原点，出发时向右的概率是 $1/2$，走完两步后向右的概率是 $3/4$。这个过程有 Markov 性，转移概率却随出发时刻而变，因而不再是时间齐次的。

**连续时间的转移.** [[levy-process|Lévy 过程]] $L$ 从零出发，具有平稳独立增量。和最初的随机游走一样，它关于自然滤流是时间齐次的 Markov 过程，转移核为 $P_h(x,A)=\mathbb P(x+L_h\in A)$。

Markov 性并不要求增量独立于当前位置。例如，设 $W$ 是关于滤流 $(\mathcal F_t)$ 的一维标准 Brown 运动，$X$ 从给定点出发，满足自治[[stochastic-differential-equation|随机微分方程]]

$$
\mathrm dX_t=b(X_t)\,\mathrm dt+\sigma(X_t)\,\mathrm dW_t.
$$

若 $b,\sigma$ 满足全局 Lipschitz 条件且至多线性增长，方程的强解唯一。从时刻 $s$ 重新求解时只用到 $X_s$ 和此后的 Brown 增量。这些增量独立于 $\mathcal F_s$，且系数不显含时间，故 $X$ 关于这个滤流具有时间齐次的 Markov 性。

例如取 $b(x)=-x$，$\sigma(x)=1$。用积分因子 $\mathrm e^t$ 求解可得

$$
\begin{aligned}
X_{s+h}&=\mathrm e^{-h}X_s\\
&\quad+\int_s^{s+h}\mathrm e^{v-s-h}\,\mathrm dW_v.
\end{aligned}
$$

给定 $\mathcal F_s$ 后，随机积分的条件均值为零。因此当 $s,h>0$ 时，增量 $X_{s+h}-X_s$ 的条件均值为 $(\mathrm e^{-h}-1)X_s$，随当前位置而变。

**Brown 运动的时间积分.** 设 $W$ 为一维标准 [[brownian-motion|Brown 运动]]，记它的时间积分为

$$
I_t=\int_0^t W_v\,\mathrm dv.
$$

固定 $s>0$。要预测 $I$ 此后的变化，只知道 $I_s$ 就够了吗？如果知道 $I$ 到时刻 $s$ 为止的整段历史，就可以取左差商。由于 Brown 路径几乎必然连续，$I$ 在 $s$ 处的左导数几乎必然等于 $W_s$。

$$
W_s=\lim_{n\to\infty}n(I_s-I_{s-1/n}).
$$

因此 $W_s$ 有一个关于 $\mathcal F_s^I=\sigma(I_v:0\le v\le s)$ 可测的版本。要看 $W_s$ 怎样影响下一段积分，记 $B_v=W_{s+v}-W_s$。由于 $I$ 的过去由 $W$ 的过去决定，$B$ 是独立于 $\mathcal F_s^I$ 的标准 Brown 运动。对 $h>0$ 有

$$
\begin{aligned}
I_{s+h}-I_s&=hW_s+\int_0^h B_v\,\mathrm dv,\\
\mathbb E[I_{s+h}-I_s\mid\mathcal F_s^I]&=hW_s.
\end{aligned}
$$

若 $I$ 关于自身的自然滤流具有 Markov 性，这个条件均值就只能是 $I_s$ 的函数。定义虽然只用到有界函数，但 $I_{s+h}$ 可积。对它的正部和负部分别截断，应用定义后再由条件单调收敛定理去掉截断，最后减去 $I_s$ 即可。然而给定 $I_s$ 后，$W_s$ 仍有正的条件方差。

$$
\operatorname{Var}(W_s\mid I_s)=s/4.
$$

所以单凭 $I_s$ 无法确定 $hW_s$，$I$ 关于自身的自然滤流没有 Markov 性。条件方差的计算见补充。

既然缺少的是 $W_s$，就把它也记在状态里。由 $W_{s+h}=W_s+B_h$ 和上面的增量公式，$(W_{s+h},I_{s+h})$ 只取决于 $(W_s,I_s)$ 和独立于过去的 $B$。因此这个二维过程是时间齐次的 Markov 过程。

## 性质

**等价刻画.** 在定义的[[conditional-expectation|条件期望]]中取 $f=\mathbf 1_A$，对任意确定时刻 $s\le t$ 和 $A\in\mathcal E$，几乎必然有

$$
\mathbb P(X_t\in A\mid\mathcal F_s)=P_{s,t}(X_s,A).
$$

反过来，若对每一对这样的时刻和每个 $A\in\mathcal E$ 都有此式，先对示性函数作线性组合，再用简单函数一致逼近任意有界可测函数，就得到定义中的等式。

**Chapman–Kolmogorov 方程.** 给定一个概率测度，条件期望只在 $X_s$ 的分布下几乎处处确定 $(P_{s,t}f)(x)$。要对每个起点 $x$ 比较转移，以下考虑时间齐次的 **Markov 族** $(\mathbb P_x)_{x\in E}$。在 $\mathbb P_x$ 下，$X$ 的初始分布为 $\delta_x$，相应的期望记为 $\mathbb E_x$。所有起点共用同一族转移核 $P_t$。

从 $x$ 出发，求 $f(X_{t+u})$ 的期望，可以一次算完，也可以先在中间时刻 $t$ 取条件期望。

![时间轴从零经 t 到 t 加 u。终点函数 f 先经 P_u 再经 P_t 变成 P_t(P_u f)，与直接对 f 作用 P_{t+u} 相同。](#fig-2)
*时间向右推进，先经过时长 $t$，再经过时长 $u$。期望从右往左算，先给定中间状态求 $f(X_{t+u})$ 的条件期望，再对中间状态取平均。*

由条件期望的塔性质和 Markov 性，

$$
\begin{aligned}
(P_{t+u}f)(x)&=\mathbb E_x f(X_{t+u})\\
&=\mathbb E_x[(P_u f)(X_t)]\\
&=P_t(P_u f)(x).
\end{aligned}
$$

取 $f=\mathbf 1_A$，便得 **Chapman–Kolmogorov 方程**

$$
P_{t+u}(x,A)=\int_E P_u(y,A)\,P_t(x,\mathrm dy).
$$

由算子的复合公式和 $P_0f=f$ 可知，$(P_t)$ 构成**转移半群**。

**强 Markov 性.** 上面用的中间时刻 $t$ 是预先选定的。若等到路径第一次到达某一点时才作观察，还能从当时的状态按同一转移核计算吗？

在连续时间下，设 $E$ 是配备 Borel $\sigma$-代数的度量空间，$X$ 有右连续路径。对每个起点 $x$，在 $\mathbb P_x$ 下考虑几乎必然有限的[[filtration-and-stopping-time|停时]] $\tau$。若对每个这样的 $\tau$、每个 $h\ge0$ 和每个有界 Borel 函数 $f$，几乎必然有

$$
\mathbb E_x[f(X_{\tau+h})\mid\mathcal F_\tau]=(P_h f)(X_\tau),
$$

就称这个 Markov 族具有**强 Markov 性**。这里 $\mathcal F_\tau$ 记录到 $\tau$ 为止的信息。适应性与路径右连续性保证 $X_\tau$ 在 $\{\tau<\infty\}$ 上是 $\mathcal F_\tau$-可测的。

例如，在实直线上规定两种运动规则。从 $x\ne0$ 出发时，粒子做 Brown 运动，即使到过零点也照常走。从 $0$ 出发时，粒子则始终停在零点。取坐标过程的自然滤流。

从非零点出发，在每个预先给定的时刻，粒子恰好位于零点的概率都是零。因此改变从零点出发的规则不影响在这一时刻对未来所作的预测。从零点出发的粒子又始终遵循新规则，所以这族过程在确定时刻仍有 Markov 性。

现在从 $x\ne0$ 出发，令 $\tau$ 为首次到达零点的时刻。一维 Brown 运动几乎必然会到达零点，此后仍从零开始做 Brown 运动，见补充。可是在这族过程的转移核中，零点是吸收态。对 $h>0$，几乎必然有

$$
\begin{aligned}
\mathbb P_x(X_{\tau+h}=0\mid\mathcal F_\tau)&=0,\\
P_h(X_\tau,\{0\})&=1.
\end{aligned}
$$

可见这族过程没有强 Markov 性。

**Feller 半群.** 上例中，若把起点移向零点，转移后的分布会趋于从零点出发时的分布吗？取 $f(x)=x^2\mathrm e^{-x^2}$，固定 $h>0$。从零点出发有 $P_h f(0)=0$，从非零点 $x$ 出发则有 $P_h f(x)=\mathbb E[f(x+W_h)]$。由有界收敛定理，

$$
\lim_{x\to0,\ x\ne0}P_h f(x)
=\mathbb E[f(W_h)]>0.
$$

可见 $P_h$ 把连续函数 $f$ 映成了在零点不连续的函数。下面用网格上的停时逼近一般停时，取极限时就要用到 $P_h f$ 对起点的连续性。

设 $E$ 为局部紧可分度量空间。记 $C_0(E)$ 为在无穷远处趋于零的连续实函数组成的空间，即对每个 $\varepsilon>0$，函数的绝对值在某个紧集之外小于 $\varepsilon$。若对每个 $f\in C_0(E)$ 有

$$
\begin{aligned}
P_h f&\in C_0(E) &&(h\ge0),\\
\lim_{h\downarrow0}\|P_h f-f\|_\infty&=0,
\end{aligned}
$$

就称 $(P_h)$ 为 **Feller 半群**。这里 $\|\cdot\|_\infty$ 表示一致范数。

**命题（强 Markov 性的充分条件）.** 设 $X$ 关于 $(\mathcal F_t)$ 具有时间齐次的 Markov 性，路径右连续，转移半群是 Feller 半群。则 $X$ 关于这个滤流具有强 Markov 性。

**证明.** 若停时 $\tau$ 只取可数多个值，对 $A\in\mathcal F_\tau$，在每个事件 $A\cap\{\tau=s\}\in\mathcal F_s$ 上用确定时刻的 Markov 性，再对 $s$ 求和即可。这也说明离散时间的齐次 Markov 链有强 Markov 性。

对一般的几乎必然有限的停时 $\tau$，取网格停时 $\tau_n=2^{-n}\lceil 2^n\tau\rceil$。由于 $\tau_n\ge\tau$，每个 $A\in\mathcal F_\tau$ 也都属于 $\mathcal F_{\tau_n}$。取 $f\in C_0(E)$，把刚才的结论用于 $\tau_n$，得到

$$
\begin{aligned}
&\mathbb E_x[\mathbf 1_A f(X_{\tau_n+h})]\\
&\qquad=\mathbb E_x[\mathbf 1_A (P_h f)(X_{\tau_n})].
\end{aligned}
$$

当 $\tau_n\downarrow\tau$ 时，由路径的右连续性和 $f$、$P_h f$ 的连续性，两边的被积函数都几乎必然收敛。由有界收敛定理，两边的 $\tau_n$ 都能换成 $\tau$。这就给出了停时处的条件期望等式。

在局部紧可分度量空间上，每个开集都是可数个形如 $\{g\ne0\}$ 的集合之并，其中 $g$ 是紧支集连续函数。因此 $C_0(E)$ 生成 Borel $\sigma$-代数。它还对乘法封闭，添上常数后用单调类定理就能把等式推广到所有有界 Borel 函数。

**生成元与 Dynkin 公式.** 仍考虑上述 Feller 半群。若 $f\in C_0(E)$ 且极限

$$
\mathcal L f=\lim_{h\downarrow0}\frac{P_h f-f}{h}
$$

在一致范数下存在，就称 $f$ 属于**生成元** $\mathcal L$ 的定义域 $\mathcal D(\mathcal L)$。在状态 $x$ 处，$(\mathcal L f)(x)$ 给出从 $x$ 出发时 $f(X_h)$ 的期望在 $h=0$ 处的右导数。

对 $f\in\mathcal D(\mathcal L)$，由半群性质，

$$
\frac{P_{t+h}f-P_t f}{h}=P_t\frac{P_h f-f}{h}.
$$

取平均不会增大一致范数，所以当 $h\downarrow0$ 时，右边趋于 $P_t\mathcal L f$。在 $t>0$ 处求左差商，只需把上式右边的 $P_t$ 换成 $P_{t-h}$。对 $g\in C_0(E)$，由半群性质和 Feller 条件，

$$
\begin{aligned}
\|P_t g-P_{t-h}g\|_\infty
&\le\|P_h g-g\|_\infty\\
&\longrightarrow 0.
\end{aligned}
$$

取 $g=\mathcal L f$，可知 $P_t\mathcal L f$ 关于 $t$ 左连续，因而 $P_t f$ 的左导数与右导数相同。用同样的估计可得 $P_t\mathcal L f$ 的右连续性。把这个连续的导数从 $0$ 积到 $h$，便得

$$
P_h f-f=\int_0^h P_v\mathcal L f\,\mathrm dv.
$$

这说明从 $f(X_t)$ 的改变量中扣去生成元的时间积分，就能得到[[martingale|鞅]]

$$
M_t^f=f(X_t)-f(X_0)-\int_0^t(\mathcal L f)(X_v)\,\mathrm dv.
$$

事实上，$f,\mathcal L f$ 有界，故可交换条件期望与时间积分。用 Markov 性计算下一段的条件均值，得到

$$
\begin{aligned}
&\mathbb E_x[M_{t+h}^f-M_t^f\mid\mathcal F_t]\\
&=\left(P_h f-f-\int_0^h P_v\mathcal L f\,\mathrm dv\right)(X_t)\\
&=0.
\end{aligned}
$$

若停时 $\tau$ 满足 $\mathbb E_x\tau<\infty$，对 $\tau\wedge n$ 用可选抽样定理，得 $\mathbb E_x M_{\tau\wedge n}^f=0$。由于

$$
|M_{\tau\wedge n}^f|\le 2\|f\|_\infty+\tau\|\mathcal L f\|_\infty,
$$

可用控制收敛定理令 $n\to\infty$，得到 **Dynkin 公式**

$$
\begin{aligned}
\mathbb E_x[f(X_\tau)]&=f(x)\\
&\quad+\mathbb E_x\int_0^\tau(\mathcal L f)(X_v)\,\mathrm dv.
\end{aligned}
$$

以先前扩充状态得到的二维过程 $(W_t,I_t)$ 为例。由于 $\mathrm dI_t=W_t\,\mathrm dt$，对光滑紧支集函数 $f$ 应用 [[ito-lemma|Itô 公式]]，从漂移项可读出

$$
\mathcal L f(w,i)=\tfrac12\partial_{ww}f(w,i)+w\partial_i f(w,i).
$$

这里的漂移项确实给出一致范数下的生成元，见补充。

## 关联

**Stroock–Varadhan 鞅问题.** 已知转移半群，可以用生成元构造鞅 $M^f$。反过来，只给定初始分布、算子 $\mathcal L$ 和一族测试函数，能用鞅条件确定过程的分布吗？

例如对扩散过程，在连续路径空间上取坐标过程 $X_t(\omega)=\omega(t)$。要找一个概率测度，使 $X_0$ 服从给定的分布，而且对每个测试函数 $f$，用给定的 $\mathcal L$ 写出的 $M^f$ 关于自然滤流是鞅。若这样的测度存在且唯一，就确定了整个过程的分布，无须预先指定驱动它的噪声。

**平稳分布.** 从分布 $\pi$ 出发，若经过任意时间 $t\ge0$，状态的分布仍为 $\pi$，就称 $\pi$ 为**平稳分布**。用转移半群表示，对所有有界可测函数 $f$ 都有

$$
\int_E P_t f\,\mathrm d\pi=\int_E f\,\mathrm d\pi.
$$

若半群是 Feller 半群，取 $f\in\mathcal D(\mathcal L)$。把上式两边相减后除以 $t$，再令 $t\downarrow0$，由一致收敛得

$$
\int_E\mathcal L f\,\mathrm d\pi=0.
$$

不过，从固定状态出发时，$X_t$ 的分布未必趋于平稳分布 $\pi$。例如在圆周 $\mathbb R/\mathbb Z$ 上令 $X_t=x+t\pmod 1$。旋转保持均匀分布，故均匀分布是平稳的。但若从固定的 $x$ 出发，过程在每个整数时刻都回到 $x$，再过半个单位时间又到达对面。这两列时刻的分布分别是集中在不同点上的单位质量。

**路径依赖期权.** 给期权定价时，单凭当前股价是否足够，取决于合约怎样规定到期支付。设在[[risk-neutral-measure|风险中性测度]] $Q$ 下，不分红股票的价格满足

$$
\mathrm dS_t=rS_t\,\mathrm dt+\sigma S_t\,\mathrm dW_t^Q,
$$

其中初始股价 $S_0>0$、无风险利率 $r$ 和波动率 $\sigma>0$ 均为常数。设 $W^Q$ 在 $Q$ 下是关于定价所用滤流 $(\mathcal F_t)$ 的标准 Brown 运动。以下两份合约都在 $[0,T]$ 上连续观察股价，只在 $T>0$ 时支付。记到期支付为 $H$。在 $0\le t<T$ 时，期权价格为

$$
V_t=\mathrm e^{-r(T-t)}\mathbb E^Q[H\mid\mathcal F_t].
$$

执行价为 $K>0$ 的算术平均亚式看涨期权按整个期间的平均价结算。记 $z^+=\max(z,0)$，股价的累计积分和到期支付分别为

$$
\begin{aligned}
A_t&=\int_0^t S_v\,\mathrm dv,\\
H&=(A_T/T-K)^+.
\end{aligned}
$$

对 $0\le h\le T-t$，股价之比 $S_{t+h}/S_t$ 只取决于 $t$ 之后的 Brown 增量。这些增量独立于 $\mathcal F_t$，所以给定 $S_t$ 就能确定未来股价路径的条件分布。

要算整个期间的平均价，还得计入 $t$ 以前的股价。把积分在 $t$ 处分开，便有

$$
A_{t+h}=A_t+\int_t^{t+h}S_v\,\mathrm dv.
$$

因此，除了 $S_t$，还要记下 $A_t$。这两个量就能确定未来股价和累计积分的联合条件分布，所以 $(S_t,A_t)$ 是 Markov 过程，期权价格可以写成 $V_t=V(t,S_t,A_t)$。

若 $V$ 足够光滑，由 $\mathrm dA_t=S_t\,\mathrm dt$ 可知，[[feynman-kac-formula|定价方程]]比通常的 [[black-scholes-formula|Black–Scholes 方程]]多出 $S\partial_A V$ 这一项。

$$
\begin{aligned}
0&=\partial_t V+r S\partial_S V+S\partial_A V\\
 &\quad+\tfrac12\sigma^2 S^2\partial_{SS}V-rV,\\
 &V(T,S,A)=(A/T-K)^+.
\end{aligned}
$$

浮动执行价的回望看跌期权以观察期内的最高股价为执行价。记截至 $t$ 的最高价为 $M_t$，则

$$
M_t=\max_{0\le v\le t}S_v,\qquad H=M_T-S_T.
$$

要计算此后的最高价，同样可以把观察区间在 $t$ 处分开。对 $0\le h\le T-t$ 有

$$
M_{t+h}=\max\left(M_t,\max_{t\le v\le t+h}S_v\right).
$$

右边只用到了过去的最高价 $M_t$ 和从 $t$ 开始的股价路径。后者的条件分布由 $S_t$ 决定，所以 $(S_t,M_t)$ 是 Markov 过程，期权价格可以写成 $V_t=U(t,S_t,M_t)$。

设 $U$ 足够光滑。只要 $S_t<M_t$，最高价在这个时刻附近就保持不变。因此在 $0<S<M$ 内，$U$ 满足通常的 Black–Scholes 方程，终值为 $U(T,S,M)=M-S$。

最高价连续且单调不减，只有在 $S_t=M_t$ 时才可能增加。若到期前 $U$ 在边界 $S=M$ 处也足够光滑，Itô 公式中来自最高价的项就是 $\partial_M U\,\mathrm dM_t$。为使这项为零，连续监测时取边界条件

$$
\partial_M U(t,S,S)=0,\qquad 0\le t<T.
$$

这里固定当前股价 $S$，从 $M\ge S$ 一侧对 $M$ 求偏导。

## 补充

### 只给定一个时刻的积分值

设 $W$ 为一维标准 Brown 运动，$s>0$，$I_s=\int_0^s W_v\,\mathrm dv$。逼近 $I_s$ 的 Riemann 和都是 Brown 运动在有限多个时刻取值的线性组合。由均方连续性，这些和在均方意义下收敛到 $I_s$，故 $(W_s,I_s)$ 联合正态。由 $\mathbb E[W_uW_v]=\min(u,v)$，

$$
\begin{aligned}
\operatorname{Cov}(W_s,I_s)&=\int_0^s v\,\mathrm dv=s^2/2,\\
\operatorname{Var}(I_s)&=2\int_0^s\int_0^v u\,\mathrm du\,\mathrm dv\\
&=s^3/3.
\end{aligned}
$$

取 $R=W_s-\tfrac{3}{2s}I_s$，则 $R$ 和 $I_s$ 的协方差为零。它们联合正态，因而独立。给定 $I_s$ 后，$W_s$ 中仍有 $R$ 这一项是随机的，故

$$
\begin{aligned}
\operatorname{Var}(W_s\mid I_s)&=\operatorname{Var}(R)\\
&=s-\frac{(s^2/2)^2}{s^3/3}=\frac{s}{4}.
\end{aligned}
$$

### 扩充状态后的生成元

令 $W$ 为从零出发的标准 Brown 运动。从任意 $(w,i)$ 出发，二维过程在时刻 $h$ 的状态为

$$
\left(w+W_h,\ i+hw+\int_0^h W_v\,\mathrm dv\right).
$$

固定一条连续的 Brown 路径，这个变换是可逆仿射映射，既连续，又把趋于无穷远的点列映到趋于无穷远的点列。故对 $f\in C_0(\mathbb R^2)$，先把 $f$ 作用在变换后的点上，再由有界收敛取期望，就得到 $P_h f\in C_0(\mathbb R^2)$。

当 $h\downarrow0$ 时，这些变换及其逆在每个紧集上一致趋于恒等映射。固定一条连续路径，若 $f$ 有紧支集，则 $h$ 充分小时，复合函数的支集都包含在同一个有界集内。由 $f$ 的一致连续性，复合函数一致趋于 $f$。用 $2\|f\|_\infty$ 控制一致误差再取期望，得 $\|P_h f-f\|_\infty\to0$。由紧支集连续函数在 $C_0$ 中稠密且 $P_h$ 是压缩算子，结论对所有 $f\in C_0$ 成立。

对光滑紧支集函数 $f$，记 $g(w,i)=\tfrac12\partial_{ww}f(w,i)+w\partial_i f(w,i)$。在 Itô 公式中，随机积分的被积函数是沿路径取值的 $\partial_w f$。它有界，所以随机积分的期望为零。取期望后得到

$$
\frac{P_h f-f}{h}=\frac1h\int_0^h P_v g\,\mathrm dv.
$$

由于 $g\in C_0$，右端在一致范数下趋于 $g$，故 $f\in\mathcal D(\mathcal L)$ 且 $\mathcal L f=g$。

### 反射原理与区间上的最后一个零点

设 $W$ 为一维标准 Brown 运动，取其通常增广的自然滤流 $(\mathcal F_t)$。由强 Markov 性，在任意几乎必然有限的停时 $\tau$ 之后，过程 $(W_{\tau+h}-W_\tau)_{h\ge0}$ 是标准 Brown 运动，并且独立于 $\mathcal F_\tau$。

固定 $a,t>0$，令 $\tau_a=\inf\{s\ge0:W_s=a\}$。在有界停时 $\tau_a\wedge t$ 之后把所有增量变号，由对称性，路径的分布不变。这个变换把在 $t$ 前到过 $a$ 且终点低于 $a$ 的路径与终点高于 $a$ 的路径一一配对。又因 $\mathbb P(W_t=a)=0$，得到**反射原理**

$$
\begin{aligned}
\mathbb P(\tau_a\le t)
&=\mathbb P\left(\max_{0\le s\le t} W_s\ge a\right)\\
&=2\mathbb P(W_t\ge a).
\end{aligned}
$$

由于 $W_t/\sqrt t$ 服从标准正态分布，固定 $a$，令 $t\to\infty$，右边就趋于 $1$。由平移和对称性，从非零点出发的 Brown 运动几乎必然到达零点。

反过来固定 $t>0$，令 $a\downarrow0$，可见 $W$ 在 $[0,t]$ 上的最大值几乎必然为正。对 $-W$ 作同样的计算，可知最小值几乎必然为负。分别取 $t=1/n$，$n=1,2,\ldots$，所得满概率事件的可数交仍有概率一。在这个事件上，$W$ 在每个 $[0,1/n]$ 上都取到正值和负值。由路径连续性，对任意 $h>0$，$W$ 在 $(0,h)$ 内都有零点。

设 $\rho=\max\{s\in[0,1]:W_s=0\}$。由于 $\mathbb P(W_1=0)=0$，几乎必然有 $\rho<1$。若 $\rho$ 是停时，由强 Markov 性，$W$ 在 $\rho$ 后任意短的时间内又会取到零，特别是在 $(\rho,1)$ 内。这与 $\rho$ 是最后一个零点矛盾。

# Markov process

A particle starts at zero. At each step it moves one unit to the left or right with equal probability, independently of all previous steps. Suppose it is back at zero after two steps. Does knowing which way it went first change the probability that it moves right next?

![The two paths, right then left and left then right, meet at zero after two steps. Each can then reach either one or minus one with equal probability.](#fig-1)
*Only paths that return to zero after two steps are shown. Whichever path the particle took, the probability of moving right next is $1/2$.*

The third step is independent of the first two, so the answer is no. The position at any later step is the current position plus the sum of the intervening displacements. Since those displacements are independent of the steps taken so far, the current position alone determines the conditional law of the position at any later step.

Here we observe only the steps the particle has taken. If we also knew the direction of the next step in advance, the current position alone would no longer suffice for prediction. A [[filtration-and-stopping-time|filtration]] records what we know at each time. We call a process a **Markov process** with respect to a given filtration if, once we know the current state, the other information available at that time does not change the conditional law of the state at any later time.

## Definition

::: definition [Transition kernel] {#def-transition-kernel}
Let $(E,\mathcal E)$ be a measurable space. For $s\le t$, write $P_{s,t}(x,A)$ for the probability of being in $A$ at time $t$ starting from state $x$ at time $s$. A **transition kernel** is a map

$$
P_{s,t}\colon E\times\mathcal E\longrightarrow [0,1]
$$

such that $P_{s,t}(x,\cdot)$ is a probability measure for each $x$ and $P_{s,t}(\cdot,A)$ is measurable for each $A$. For a bounded measurable function $f\colon E\to\mathbb R$, put

$$
(P_{s,t}f)(x)=\int_E f(y)\,P_{s,t}(x,\mathrm dy).
$$
:::

::: definition [Markov process] {#def-markov-process}
Let $X$ be a process with values in a measurable space $(E,\mathcal E)$, indexed by $\{0,1,\ldots\}$ or $[0,\infty)$ and adapted to a filtration $(\mathcal F_t)$. Suppose that there are transition kernels $P_{s,t}$ such that for every pair of deterministic times $s\le t$ and every bounded measurable $f\colon E\to\mathbb R$, the following equality holds almost surely.

$$
\mathbb E[f(X_t)\mid\mathcal F_s]=(P_{s,t}f)(X_s).
$$

Then $X$ has the **Markov property** with respect to this filtration and is called a **Markov process**. We take $P_{s,s}(x,\cdot)=\delta_x$, the unit mass at $x$.
:::

::: definition [Time homogeneity] {#def-time-homogeneity}
A Markov process is **time-homogeneous** if its transition kernels can be chosen to depend only on the time difference $t-s$. We then write $P_{s,s+h}=P_h$.
:::

## Examples

**Random walk and filtration.** Write $X_n$ for the position of the particle after $n$ steps and $\xi_k$ for the displacement on step $k$. Observing just the steps taken so far gives the natural filtration $\mathcal F_n^X=\sigma(X_0,\ldots,X_n)$. For any integer $h\ge0$,

$$
X_{n+h}=X_n+\sum_{j=1}^h\xi_{n+j}.
$$

Given $\mathcal F_n^X$, the first term on the right is known. The sum is independent of $\mathcal F_n^X$ and has the same law as $X_h$, the displacement over the first $h$ steps. Thus the walk is time-homogeneous and Markov, with transition kernel

$$
P_h(x,A)=\mathbb P(x+X_h\in A).
$$

Now suppose that at each time $n$ we also know the direction of the next step. This gives the filtration $\mathcal G_n=\mathcal F_{n+1}^X$. On $\{X_2=0\}$,

$$
\begin{aligned}
\mathbb P(X_3=1\mid\mathcal F_2^X)&=\tfrac12,\\
\mathbb P(X_3=1\mid\mathcal G_2)&=\mathbf 1_{\{\xi_3=1\}}.
\end{aligned}
$$

On $\{X_2=0\}$ the second conditional probability takes both values zero and one, each with positive probability. It cannot be a function of $X_2$. The walk is therefore not Markov with respect to the larger filtration $(\mathcal G_n)$.

**Time homogeneity.** Return to observing just the steps already taken. Keep the steps independent, but change the probability of moving right on the third step to $3/4$. The time and position still suffice to predict the law of any later position. At zero, however, the probability of moving right is $1/2$ at the start and $3/4$ after two steps. The walk is Markov but no longer time-homogeneous.

**Transitions in continuous time.** A [[levy-process|Lévy process]] $L$ starts at zero and has stationary independent increments. Like the original random walk, it is time-homogeneous and Markov in its natural filtration, with $P_h(x,A)=\mathbb P(x+L_h\in A)$.

A Markov process can also have increments that depend on the current state. For example, let $W$ be a standard one-dimensional Brownian motion with respect to $(\mathcal F_t)$. Suppose $X$ starts at a given point and solves the autonomous [[stochastic-differential-equation|stochastic differential equation]]

$$
\mathrm dX_t=b(X_t)\,\mathrm dt+\sigma(X_t)\,\mathrm dW_t.
$$

If $b$ and $\sigma$ are globally Lipschitz and grow at most linearly, the unique strong solution from time $s$ onward depends only on $X_s$ and the subsequent Brownian increments. Those increments are independent of $\mathcal F_s$, and the coefficients do not depend explicitly on time. Hence $X$ is time-homogeneous and Markov with respect to this filtration.

Take $b(x)=-x$ and $\sigma(x)=1$. Using the integrating factor $\mathrm e^t$ gives

$$
\begin{aligned}
X_{s+h}&=\mathrm e^{-h}X_s\\
&\quad+\int_s^{s+h}\mathrm e^{v-s-h}\,\mathrm dW_v.
\end{aligned}
$$

Given $\mathcal F_s$, the stochastic integral has conditional mean zero. Thus for $s,h>0$, the conditional mean of $X_{s+h}-X_s$ is $(\mathrm e^{-h}-1)X_s$, which depends on the current state.

**Integrated Brownian motion.** Let $W$ be a standard one-dimensional [[brownian-motion|Brownian motion]] and consider its time integral

$$
I_t=\int_0^t W_v\,\mathrm dv.
$$

Fix $s>0$. Does $I_s$ alone tell us as much about future increments of $I$ as the entire history of $I$ up to time $s$? From this history we can form left difference quotients. Since Brownian paths are almost surely continuous, the left derivative of $I$ at $s$ almost surely equals $W_s$.

$$
W_s=\lim_{n\to\infty}n(I_s-I_{s-1/n}).
$$

Thus $W_s$ has a version measurable with respect to $\mathcal F_s^I=\sigma(I_v:0\le v\le s)$. To see how $W_s$ enters the next increment, write $B_v=W_{s+v}-W_s$. Since the history of $I$ is determined by that of $W$, the Brownian motion $B$ is independent of $\mathcal F_s^I$. For $h>0$,

$$
\begin{aligned}
I_{s+h}-I_s&=hW_s+\int_0^h B_v\,\mathrm dv,\\
\mathbb E[I_{s+h}-I_s\mid\mathcal F_s^I]&=hW_s.
\end{aligned}
$$

If $I$ were Markov in its own filtration, this conditional mean would be a function of $I_s$ alone. The definition uses bounded functions, but $I_{s+h}$ is integrable. Apply the definition to truncations of its positive and negative parts, pass to the limit by conditional monotone convergence, and subtract $I_s$. Yet $W_s$ still has positive conditional variance given $I_s$.

$$
\operatorname{Var}(W_s\mid I_s)=s/4.
$$

So $I_s$ alone cannot determine $hW_s$, and $I$ is not Markov in its own filtration. The calculation of the conditional variance is given in the supplement.

To include the missing information, take $(W_s,I_s)$ as the state. By $W_{s+h}=W_s+B_h$ and the increment formula above, $(W_{s+h},I_{s+h})$ depends only on this pair and on $B$, which is independent of the past. Thus the two-dimensional process is time-homogeneous and Markov.

## Properties

**Equivalent formulation.** Take $f=\mathbf 1_A$ in the [[conditional-expectation|conditional expectation]] in the definition. For each pair of deterministic times $s\le t$ and each $A\in\mathcal E$, we have almost surely

$$
\mathbb P(X_t\in A\mid\mathcal F_s)=P_{s,t}(X_s,A).
$$

Conversely, suppose this identity holds for each such pair of times and every $A\in\mathcal E$. Take linear combinations of indicators and then approximate any bounded measurable function uniformly by simple functions. This recovers the equality in the definition.

**Chapman–Kolmogorov equation.** Under a single probability law, conditional expectation determines $(P_{s,t}f)(x)$ only almost everywhere with respect to the law of $X_s$. To compare transitions at every $x$, suppose from now on that we have a time-homogeneous **Markov family** $(\mathbb P_x)_{x\in E}$. Under $\mathbb P_x$, the initial distribution is $\delta_x$, and the transition kernels $P_t$ are common to all starting points. Write $\mathbb E_x$ for the corresponding expectation.

Starting at $x$, we can evaluate the expectation of $f(X_{t+u})$ directly or first condition at the intermediate time $t$.

![Time runs from zero through t to t plus u. The terminal function f is mapped first by P_u and then by P_t, with the same result as applying P_{t+u} directly.](#fig-2)
*The process runs for $t$ units of time and then for $u$ more. Working back from the end, first take the conditional expectation over the last $u$ units, then average over the intermediate state.*

By the tower property of conditional expectation and the Markov property,

$$
\begin{aligned}
(P_{t+u}f)(x)&=\mathbb E_x f(X_{t+u})\\
&=\mathbb E_x[(P_u f)(X_t)]\\
&=P_t(P_u f)(x).
\end{aligned}
$$

With $f=\mathbf 1_A$ we obtain the **Chapman–Kolmogorov equation**

$$
P_{t+u}(x,A)=\int_E P_u(y,A)\,P_t(x,\mathrm dy).
$$

Together with $P_0 f=f$, the composition identity makes $(P_t)$ a **transition semigroup**.

**Strong Markov property.** The intermediate time $t$ was chosen in advance. Can we use the same transition kernel if we wait until the path first hits a particular point?

In continuous time, let $E$ be a metric space with its Borel $\sigma$-algebra and suppose $X$ has right-continuous paths. For each $x$, consider any [[filtration-and-stopping-time|stopping time]] $\tau$ that is almost surely finite under $\mathbb P_x$. The family has the **strong Markov property** if, for every such $x$ and $\tau$, every $h\ge0$ and every bounded Borel function $f$,

$$
\mathbb E_x[f(X_{\tau+h})\mid\mathcal F_\tau]=(P_h f)(X_\tau)
$$

almost surely under $\mathbb P_x$. Here $\mathcal F_\tau$ records what is known by time $\tau$. Adaptedness and right continuity ensure that $X_\tau$ is $\mathcal F_\tau$-measurable on $\{\tau<\infty\}$.

The two properties can differ. On the real line, take the coordinate process with its natural filtration. From any $x\ne0$ the particle follows Brownian motion and continues to do so after hitting zero. A particle started at zero stays there forever.

From a nonzero starting point, the probability of being at zero at any fixed time is zero. Changing the transition rule at zero therefore has no effect on predictions made at such a time. A particle started at zero always follows the new rule. Thus the family still has the Markov property at deterministic times.

Now start at $x\ne0$ and let $\tau$ be the first hitting time of zero. One-dimensional Brownian motion almost surely hits zero and then continues as Brownian motion from zero, as explained in the supplement. Yet zero is absorbing for our transition kernel. For $h>0$, almost surely,

$$
\begin{aligned}
\mathbb P_x(X_{\tau+h}=0\mid\mathcal F_\tau)&=0,\\
P_h(X_\tau,\{0\})&=1.
\end{aligned}
$$

Thus the family does not have the strong Markov property.

**Feller semigroups.** As the starting point approaches zero, does the law of the process at a fixed later time approach the law we obtain by starting at zero? Take $f(x)=x^2\mathrm e^{-x^2}$ and fix $h>0$. We have $P_h f(0)=0$, whereas $P_h f(x)=\mathbb E[f(x+W_h)]$ for $x\ne0$. By bounded convergence,

$$
\lim_{x\to0,\ x\ne0}P_h f(x)
=\mathbb E[f(W_h)]>0.
$$

So $P_h f$ is discontinuous at zero even though $f$ is continuous. We will need continuity of $P_h f$ in the starting point when we approximate a stopping time on finer and finer grids.

Let $E$ now be a locally compact separable metric space. Write $C_0(E)$ for the continuous real functions vanishing at infinity. For each $\varepsilon>0$ such a function has absolute value less than $\varepsilon$ outside some compact set. We call $(P_h)$ a **Feller semigroup** if for every $f\in C_0(E)$,

$$
\begin{aligned}
P_h f&\in C_0(E) &&(h\ge0),\\
\lim_{h\downarrow0}\|P_h f-f\|_\infty&=0.
\end{aligned}
$$

Here $\|\cdot\|_\infty$ denotes the supremum norm.

**Proposition (a sufficient condition for the strong Markov property).** Suppose $X$ is time-homogeneous and Markov with respect to $(\mathcal F_t)$. If its paths are right-continuous and its transition semigroup is Feller, then $X$ has the strong Markov property with respect to the same filtration.

**Proof.** Suppose first that $\tau$ takes only countably many values. For $A\in\mathcal F_\tau$, apply the Markov property at time $s$ on each event $A\cap\{\tau=s\}\in\mathcal F_s$ and sum over $s$. This also proves the strong Markov property of a time-homogeneous Markov chain in discrete time.

For a general almost surely finite stopping time $\tau$, put $\tau_n=2^{-n}\lceil 2^n\tau\rceil$. Since $\tau_n\ge\tau$, each $A\in\mathcal F_\tau$ also belongs to $\mathcal F_{\tau_n}$. Applying the countable case to the grid-valued stopping times $\tau_n$ gives, for $f\in C_0(E)$,

$$
\begin{aligned}
&\mathbb E_x[\mathbf 1_A f(X_{\tau_n+h})]\\
&\qquad=\mathbb E_x[\mathbf 1_A (P_h f)(X_{\tau_n})].
\end{aligned}
$$

As $\tau_n\downarrow\tau$, right continuity of paths and continuity of both $f$ and $P_h f$ give almost sure convergence of both integrands. By bounded convergence we can replace $\tau_n$ by $\tau$ on both sides. This proves the conditional expectation identity at $\tau$.

In a locally compact separable metric space, every open set is a countable union of sets of the form $\{g\ne0\}$ with $g$ continuous and compactly supported. Hence $C_0(E)$ generates the Borel $\sigma$-algebra. It is closed under products, so adjoining constants and applying the monotone class theorem extends the identity to all bounded Borel functions.

**Generator and Dynkin's formula.** For the Feller semigroup above consider the limit

$$
\mathcal L f=\lim_{h\downarrow0}\frac{P_h f-f}{h}
$$

in the supremum norm. The domain $\mathcal D(\mathcal L)$ of the **generator** consists of the $f\in C_0(E)$ for which this limit exists. At state $x$, $(\mathcal L f)(x)$ is the right derivative at $h=0$ of the expectation of $f(X_h)$ starting from $x$.

For $f\in\mathcal D(\mathcal L)$ the semigroup property gives

$$
\frac{P_{t+h}f-P_t f}{h}=P_t\frac{P_h f-f}{h}.
$$

Averaging is a contraction in the supremum norm, so the right-hand side tends to $P_t\mathcal L f$. For the left difference quotient at $t>0$, replace $P_t$ on the right by $P_{t-h}$. For any $g\in C_0(E)$ the semigroup property and the Feller conditions give

$$
\begin{aligned}
\|P_t g-P_{t-h}g\|_\infty
&\le\|P_h g-g\|_\infty\\
&\longrightarrow 0.
\end{aligned}
$$

Taking $g=\mathcal L f$ shows that the two derivatives agree and that $P_t\mathcal L f$ is left-continuous in $t$. The analogous estimate gives right continuity. Integrating the continuous derivative $P_t\mathcal L f$ from $0$ to $h$ gives

$$
P_h f-f=\int_0^h P_v\mathcal L f\,\mathrm dv.
$$

This identity leads to the [[martingale|martingale]]

$$
M_t^f=f(X_t)-f(X_0)-\int_0^t(\mathcal L f)(X_v)\,\mathrm dv.
$$

Indeed, $f$ and $\mathcal L f$ are bounded, so we can interchange conditional expectation and time integration. By the Markov property,

$$
\begin{aligned}
&\mathbb E_x[M_{t+h}^f-M_t^f\mid\mathcal F_t]\\
&=\left(P_h f-f-\int_0^h P_v\mathcal L f\,\mathrm dv\right)(X_t)\\
&=0.
\end{aligned}
$$

For a stopping time $\tau$ with $\mathbb E_x\tau<\infty$, optional sampling gives $\mathbb E_x M_{\tau\wedge n}^f=0$. Since

$$
|M_{\tau\wedge n}^f|\le 2\|f\|_\infty+\tau\|\mathcal L f\|_\infty,
$$

dominated convergence as $n\to\infty$ gives **Dynkin's formula**

$$
\begin{aligned}
\mathbb E_x[f(X_\tau)]&=f(x)\\
&\quad+\mathbb E_x\int_0^\tau(\mathcal L f)(X_v)\,\mathrm dv.
\end{aligned}
$$

For example, consider the augmented process $(W_t,I_t)$, where $\mathrm dI_t=W_t\,\mathrm dt$. For smooth compactly supported $f$, the drift term in [[ito-lemma|Itô's formula]] gives

$$
\mathcal L f(w,i)=\tfrac12\partial_{ww}f(w,i)+w\partial_i f(w,i).
$$

This operator agrees with the generator in the supremum norm, as shown in the supplement.

## Connections

**The Stroock–Varadhan martingale problem.** Given the transition semigroup, we can use its generator to construct the martingales $M^f$. Conversely, can a martingale condition determine the law of the process from an initial distribution, an operator $\mathcal L$ and a class of test functions?

For a diffusion, for instance, take the coordinate process $X_t(\omega)=\omega(t)$ on continuous path space. We seek a probability measure under which $X_0$ has the prescribed law and each $M^f$ formed with the given operator is a martingale in the natural filtration. If such a measure exists and is unique, the law of the entire process is determined without our having to choose a driving noise.

**Stationary distributions.** A probability measure $\pi$ is **stationary** if $X_t$ has law $\pi$ for every $t\ge0$ whenever $X_0$ has law $\pi$. In terms of the transition semigroup, for every bounded measurable $f$ we have

$$
\int_E P_t f\,\mathrm d\pi=\int_E f\,\mathrm d\pi.
$$

For a Feller semigroup and $f\in\mathcal D(\mathcal L)$, subtract the right-hand side, divide by $t$ and let $t\downarrow0$. Uniform convergence gives

$$
\int_E\mathcal L f\,\mathrm d\pi=0.
$$

Even if $\pi$ is stationary, the law of $X_t$ starting from a fixed state need not converge to $\pi$. On the circle $\mathbb R/\mathbb Z$, let $X_t=x+t\pmod 1$. Rotation preserves the uniform law, so that law is stationary. From a fixed $x$, however, the process returns to $x$ at every integer time and is at the opposite point half a unit later. The laws along these two sequences are point masses at different points.

**Path-dependent options.** Whether the current stock price suffices for pricing an option depends on its payoff. Suppose that under the [[risk-neutral-measure|risk-neutral measure]] $Q$, the price of a stock paying no dividends satisfies

$$
\mathrm dS_t=rS_t\,\mathrm dt+\sigma S_t\,\mathrm dW_t^Q,
$$

where the initial price $S_0>0$, the risk-free rate $r$ and the volatility $\sigma>0$ are constants. Under $Q$, $W^Q$ is a standard Brownian motion with respect to the pricing filtration $(\mathcal F_t)$. Consider two contracts that monitor the stock price continuously on $[0,T]$ and make a single payment $H$ at $T>0$. For $0\le t<T$ the option price is

$$
V_t=\mathrm e^{-r(T-t)}\mathbb E^Q[H\mid\mathcal F_t].
$$

An arithmetic-average Asian call with strike $K>0$ pays the amount by which the average stock price over $[0,T]$ exceeds the strike, if positive. With $z^+=\max(z,0)$ the running integral and payoff are

$$
\begin{aligned}
A_t&=\int_0^t S_v\,\mathrm dv,\\
H&=(A_T/T-K)^+.
\end{aligned}
$$

For $0\le h\le T-t$, the ratio $S_{t+h}/S_t$ depends only on Brownian increments after $t$. These increments are independent of $\mathcal F_t$, so $S_t$ determines the conditional law of the future price path.

The average over $[0,T]$ also takes account of past prices. Splitting the integral at $t$ gives

$$
A_{t+h}=A_t+\int_t^{t+h}S_v\,\mathrm dv.
$$

The pair $(S_t,A_t)$ therefore determines the joint conditional law of future stock prices and running integrals. This pair is Markov, and we can write the option price as $V_t=V(t,S_t,A_t)$.

Suppose $V$ is sufficiently smooth. Since $\mathrm dA_t=S_t\,\mathrm dt$, the [[feynman-kac-formula|pricing equation]] has an extra term $S\partial_A V$ compared with the usual [[black-scholes-formula|Black–Scholes equation]].

$$
\begin{aligned}
0&=\partial_t V+r S\partial_S V+S\partial_A V\\
 &\quad+\tfrac12\sigma^2 S^2\partial_{SS}V-rV,\\
 &V(T,S,A)=(A/T-K)^+.
\end{aligned}
$$

A floating-strike lookback put uses the maximum stock price over $[0,T]$ as its strike. With $M_t$ denoting the running maximum, we have

$$
M_t=\max_{0\le v\le t}S_v,\qquad H=M_T-S_T.
$$

To update the running maximum, we can again split the observation interval at $t$. For $0\le h\le T-t$,

$$
M_{t+h}=\max\left(M_t,\max_{t\le v\le t+h}S_v\right).
$$

The right-hand side uses only $M_t$ and the stock price path from $t$ onward. Since the conditional law of that path is determined by $S_t$, the pair $(S_t,M_t)$ is Markov. We can therefore write the option price as $V_t=U(t,S_t,M_t)$.

Suppose $U$ is sufficiently smooth. While $S_t<M_t$ the running maximum is locally constant, so the usual Black–Scholes equation applies in $0<S<M$, with terminal value $U(T,S,M)=M-S$.

The running maximum is continuous and nondecreasing. It can increase only when $S_t=M_t$. If $U$ is sufficiently smooth up to this boundary before expiry, the term in Itô's formula due to the maximum is $\partial_M U\,\mathrm dM_t$. To eliminate this term under continuous monitoring, impose the boundary condition

$$
\partial_M U(t,S,S)=0,\qquad 0\le t<T.
$$

Here we hold the current price $S$ fixed and differentiate with respect to $M$ from the side $M\ge S$.

## Supplements

### Conditioning on the integral at a single time

Let $W$ be a standard one-dimensional Brownian motion and $I_s=\int_0^s W_v\,\mathrm dv$ for $s>0$. The Riemann sums for $I_s$ are linear combinations of Brownian values. Mean-square continuity of $W$ gives convergence of the sums to $I_s$ in mean square, so the limiting pair $(W_s,I_s)$ is jointly Gaussian. Since $\mathbb E[W_uW_v]=\min(u,v)$,

$$
\begin{aligned}
\operatorname{Cov}(W_s,I_s)&=\int_0^s v\,\mathrm dv=s^2/2,\\
\operatorname{Var}(I_s)&=2\int_0^s\int_0^v u\,\mathrm du\,\mathrm dv\\
&=s^3/3.
\end{aligned}
$$

Put $R=W_s-\tfrac{3}{2s}I_s$. Its covariance with $I_s$ is zero. Joint normality then gives independence. After we condition on $I_s$, the random part of $W_s$ is still $R$, so

$$
\begin{aligned}
\operatorname{Var}(W_s\mid I_s)&=\operatorname{Var}(R)\\
&=s-\frac{(s^2/2)^2}{s^3/3}=\frac{s}{4}.
\end{aligned}
$$

### Generator of the augmented process

Let $W$ be standard Brownian motion starting at zero. From any initial state $(w,i)$, the two-dimensional process has state

$$
\left(w+W_h,\ i+hw+\int_0^h W_v\,\mathrm dv\right)
$$

at time $h$. For each continuous Brownian path this is an invertible affine transformation of $(w,i)$. It is continuous and takes points tending to infinity to points tending to infinity. Hence bounded convergence gives $P_h f\in C_0(\mathbb R^2)$ for $f\in C_0(\mathbb R^2)$.

As $h\downarrow0$ the maps and their inverses converge uniformly on compact sets to the identity. If $f$ has compact support, the supports of the compositions stay in a common bounded set for each fixed continuous path. Thus the compositions converge uniformly to $f$. The uniform error is bounded by $2\|f\|_\infty$, so taking expectations gives $\|P_h f-f\|_\infty\to0$. By density of continuous functions of compact support and contractivity of $P_h$, the result extends to all $f\in C_0$.

For smooth compactly supported $f$ put $g(w,i)=\tfrac12\partial_{ww}f(w,i)+w\partial_i f(w,i)$. The stochastic integral in Itô's formula has integrand $\partial_w f$ evaluated along the path. This derivative is bounded, so the integral has mean zero. Taking expectations gives

$$
\frac{P_h f-f}{h}=\frac1h\int_0^h P_v g\,\mathrm dv.
$$

Since $g\in C_0$, the right-hand side converges uniformly to $g$. Thus $f\in\mathcal D(\mathcal L)$ and $\mathcal L f=g$.

### Reflection and the last zero on an interval

Let $W$ be a standard one-dimensional Brownian motion and $(\mathcal F_t)$ its natural filtration with the usual augmentation. By the strong Markov property, after any almost surely finite stopping time $\tau$ the process $(W_{\tau+h}-W_\tau)_{h\ge0}$ is a standard Brownian motion independent of $\mathcal F_\tau$.

Fix $a,t>0$ and set $\tau_a=\inf\{s\ge0:W_s=a\}$. Reverse the signs of all increments after the bounded stopping time $\tau_a\wedge t$. By symmetry this preserves the law of the path. It pairs paths that hit $a$ by time $t$ and have $W_t<a$ with those for which $W_t>a$. As $\mathbb P(W_t=a)=0$, this gives the **reflection principle**

$$
\begin{aligned}
\mathbb P(\tau_a\le t)
&=\mathbb P\left(\max_{0\le s\le t} W_s\ge a\right)\\
&=2\mathbb P(W_t\ge a).
\end{aligned}
$$

Since $W_t/\sqrt t$ has the standard normal distribution, the right-hand side tends to one as $t\to\infty$ with $a$ fixed. By translation and symmetry, Brownian motion started away from zero hits zero almost surely.

Instead fix $t>0$ and let $a\downarrow0$. The maximum on $[0,t]$ is almost surely positive. Apply the same argument to $-W$ and take $t=1/n$ for $n=1,2,\ldots$. Intersecting these countably many events of probability one, we see that almost surely $W$ takes both signs on every $[0,1/n]$. By continuity it has a zero in every interval $(0,h)$ with $h>0$.

Let $\rho=\max\{s\in[0,1]:W_s=0\}$. Since $\mathbb P(W_1=0)=0$, we have $\rho<1$ almost surely. If $\rho$ were a stopping time, the strong Markov property would imply that $W$ had zeros arbitrarily soon after $\rho$, in particular in $(\rho,1)$. This contradicts the choice of $\rho$ as the last zero.

# 图源 / Figure sources

```tikz fig-1
\begin{tikzpicture}[>=Stealth,line cap=round,line join=round]
  \definecolor{sea}{HTML}{176455}
  \definecolor{rust}{HTML}{92351D}
  \draw[->,black!60] (-.12,1.88)--(5.98,1.88);
  \foreach \x/\n in {0/0,1.73/1,3.46/2,5.46/3}{
    \fill[black!65] (\x,1.88) circle (1.5pt) node[above=2pt] {$\n$};
    \draw[black!22,densely dotted] (\x,1.79)--(\x,-1.53);
  }
  \draw[->,sea,thick] (0,0)--(1.73,1.02)--(3.46,0);
  \draw[->,sea,thick] (0,0)--(1.73,-1.02)--(3.46,0);
  \draw[->,rust,thick] (3.46,0)--node[pos=.56,above left=-1pt] {$\frac12$}(5.46,1.02);
  \draw[->,rust,thick] (3.46,0)--node[pos=.56,below left=-1pt] {$\frac12$}(5.46,-1.02);
  \fill[sea] (0,0) circle (2pt) node[left] {$0$}
             (1.73,1.02) circle (2pt) node[above] {$1$}
             (1.73,-1.02) circle (2pt) node[below] {$-1$}
             (3.46,0) circle (2.3pt) node[above=2pt] {$0$};
  \fill[rust] (5.46,1.02) circle (2pt) node[right] {$1$}
              (5.46,-1.02) circle (2pt) node[right] {$-1$};
\end{tikzpicture}
```

```tikz fig-2
\begin{tikzpicture}[>=Stealth,line cap=round]
  \definecolor{sea}{HTML}{176455}
  \definecolor{rust}{HTML}{92351D}
  \draw[->,black!60] (-.51,1.39)--(6.34,1.39);
  \foreach \x/\ts in {0/0,3.25/t,5.85/{t+u}}{
    \fill[black!65] (\x,1.39) circle (1.7pt) node[above=2pt] {$\ts$};
    \draw[black!35,densely dotted] (\x,1.33)--(\x,.43);
  }
  \node[draw=sea,fill=sea!5,rounded corners=3pt,minimum height=0.77cm] (leftval) at (0,0) {$P_t(P_u f)$};
  \node[draw=sea,fill=sea!5,rounded corners=3pt,minimum height=0.77cm,minimum width=1.14cm] (midval) at (3.25,0) {$P_u f$};
  \node[draw=sea,fill=sea!5,rounded corners=3pt,minimum height=0.77cm,minimum width=.83cm] (endval) at (5.85,0) {$f$};
  \draw[->,thick,sea] (endval)--(midval) node[midway,above=1pt] {$P_u$};
  \draw[->,thick,sea] (midval)--(leftval) node[midway,above=1pt] {$P_t$};
  \draw[->,thick,rust] (endval.south) .. controls (5.48,-1.83) and (.42,-1.83) .. (leftval.south) node[midway,below=2pt] {$P_{t+u}$};
\end{tikzpicture}
```
