+++
order = 12
catalog_order = 462
related = ["brownian-motion", "filtration-and-stopping-time", "martingale", "markov-process", "quadratic-variation", "independence-and-borel-cantelli", "modes-of-convergence-and-limit-theorems", "risk-neutral-measure", "implied-volatility"]
aliases = ["Levy 过程", "Levy process", "列维过程", "莱维过程"]
keywords = [
  "勒维过程", "独立增量", "平稳增量", "stationary independent increments", "右连左极", "càdlàg", "right-continuous with left limits", "带跳随机过程",
  "Poisson 过程", "泊松过程", "复合 Poisson 过程", "复合泊松过程", "compound Poisson process",
  "Lévy 测度", "Lévy measure", "Levy measure", "Poisson 随机测度", "特征指数", "characteristic exponent",
  "Lévy–Khintchine 公式", "Lévy–Khinchin 公式", "Levy-Khintchine formula", "Lévy–Itô 分解", "Levy-Ito decomposition", "Lévy–Itô decomposition",
  "无穷可分分布", "infinitely divisible distribution", "对称稳定过程", "Cauchy 过程", "跳跃扩散", "Variance Gamma",
]
passages = [
  { url = "/learning/stochastic.pdf#page=95", order = 116, example = true },
  { url = "/learning/stochastic.pdf#page=96", order = 116, example = true },
  { url = "/learning/stochastic.pdf#page=97", order = 116, example = true },
  { url = "/learning/stochastic.pdf#page=122", order = 124, example = true },
]

[[sources]]
collection = "notes"
url = "/learning/stochastic.pdf#page=95"
zh = "随机过程与金融市场 PDF · 定义 3.37–3.38（计数过程与 Poisson 过程）"
en = "Stochastic Processes and Financial Markets PDF · Definitions 3.37–3.38 (counting and Poisson processes)"

[[sources]]
collection = "notes"
url = "/learning/stochastic.pdf#page=96"
zh = "随机过程与金融市场 PDF · 定义 3.38 续与定理 3.39（增量与等待时间）"
en = "Stochastic Processes and Financial Markets PDF · Definition 3.38 continued and Theorem 3.39 (increments and waiting times)"

[[sources]]
collection = "notes"
url = "/learning/stochastic.pdf#page=97"
zh = "随机过程与金融市场 PDF · 定理 3.40 与命题 3.41（叠加、稀疏化与补偿 Poisson 鞅）"
en = "Stochastic Processes and Financial Markets PDF · Theorem 3.40 and Proposition 3.41 (superposition, thinning and the compensated Poisson martingale)"

[[sources]]
collection = "notes"
url = "/learning/stochastic.pdf#page=122"
zh = "随机过程与金融市场 PDF · 补偿 Poisson 鞅的二次变差"
en = "Stochastic Processes and Financial Markets PDF · Quadratic variation of the compensated Poisson martingale"

[[references]]
title = "Advanced Probability"
author = "James Norris"
url = "https://www.statslab.cam.ac.uk/~jrn10/Lectures/ap.pdf"
lang = "en"
locators = [
  { page = 58, locator = "Theorem 8.2.1 (Poisson integrals)" },
  { page = 59, locator = "Theorem 8.2.3 (compensated integrals)" },
  { page = 61, locator = "§9.1 and Theorem 9.2.1 (truncation including jumps of size ±1)" },
]

[[references]]
title = "An Introduction to Lévy and Feller Processes"
author = "René L. Schilling"
url = "https://arxiv.org/pdf/1603.00251"
lang = "en"
locators = [
  { page = 14, locator = "Remark 2.2 (natural filtration)" },
  { page = 17, locator = "Corollary 2.6 (uniqueness in law)" },
  { page = 20, locator = "Theorem 3.4 (compound Poisson process)" },
  { page = 29, locator = "Lemma 4.8 (Feller property)" },
  { page = 40, locator = "Fractional Laplacian" },
  { page = 41, locator = "Theorem 6.8 (generator)" },
  { page = 48, locator = "Theorem 7.5 (existence)" },
  { page = 59, locator = "Theorem 9.7 (jump counts)" },
  { page = 63, locator = "Theorem 9.12 (Lévy–Itô decomposition)" },
  { page = 64, locator = "Equation (9.8) and independence of components" },
]

[[references]]
title = "An Introduction to Lévy Processes with Applications in Finance"
author = "Antonis Papapantoleon"
url = "https://arxiv.org/pdf/0804.0482"
lang = "en"
locators = [
  { page = 9, locator = "Theorem 4.7 (infinite divisibility)" },
  { page = 10, locator = "Theorem 4.9 (characteristic exponent)" },
  { page = 15, locator = "Propositions 7.1–7.2 (jump activity and variation)" },
  { page = 16, locator = "Proposition 7.3 (moments)" },
  { page = 23, locator = "Equation (11.4) (quadratic covariation)" },
  { page = 32, locator = "§15.3 (market incompleteness)" },
  { page = 34, locator = "§16.2 (Merton model)" },
]

[[references]]
title = "The Variance Gamma Process and Option Pricing"
author = "Dilip B. Madan, Peter P. Carr and Eric C. Chang"
url = "https://engineering.nyu.edu/sites/default/files/2018-09/CarrEuropeanFinReview1998.pdf"
lang = "en"
locators = [
  { page = 8, locator = "§3 (stock price dynamics)" },
  { page = 11, locator = "Implied volatility across strikes" },
  { page = 16, locator = "Jump activity and variation" },
]
+++

# Lévy 过程

设 $N$ 是强度为 $\lambda>0$ 的 Poisson 过程，$N_t$ 记录从时刻 $0$ 到 $t$ 的到达次数。在同样长的两段时间里，到达次数未必相等，却服从同一分布。只要几个时段互不相交，各段的到达次数就相互独立，时段长短可以不同。

把到达次数换成标准 [[brownian-motion|Brown 运动]] $W$ 的位移，这两条性质依然成立。在时段 $(s,t]$ 内，到达次数 $N_t-N_s$ 和位移 $W_t-W_s$ 分别是这两个过程的增量。Poisson 过程会跳跃，Brown 运动的路径连续，两者却都有平稳独立增量。它们都是 **Lévy 过程**。

如果除了过程本身的历史，还能观察到别的信息，就要说明新增量与哪些信息独立。为此，我们用[[filtration-and-stopping-time|滤流]]（也称滤过）指定各时刻已知的信息。

## 定义

::: definition [Lévy 过程] {#def-levy-process}
设 $(\Omega,\mathcal F,P)$ 上的实值过程 $X=(X_t)_{t\ge0}$ 适应于滤流 $(\mathcal F_t)_{t\ge0}$。若 $X$ 满足以下条件，就称它是关于该滤流的 **Lévy 过程**。

- 几乎必然有 $X_0=0$，且路径在每个 $t\ge0$ 处右连续，在每个 $t>0$ 处都有有限的左极限 $X_{t-}$。这样的路径称为右连左极路径（càdlàg）。
- 对每个 $0\le s<t$，增量 $X_t-X_s$ 与 $X_{t-s}$ 同分布，且独立于 $\mathcal F_s$。

对 $t>0$，记 $\Delta X_t=X_t-X_{t-}$。当 $\Delta X_t\ne0$ 时，称 $t$ 为跳跃时刻，$\Delta X_t$ 为跳幅。
:::

## 例子

**平稳增量与独立增量.** 对开头的 Poisson 过程 $N$ 和标准 Brown 运动 $W$，各取自己的自然滤流。两者在 $(s,s+h]$ 上的增量都独立于各自截至 $s$ 的历史，分布也都只取决于时长 $h>0$。

$$
\begin{aligned}
N_{s+h}-N_s&\sim\operatorname{Poisson}(\lambda h),\\
W_{s+h}-W_s&\sim\mathcal N(0,h).
\end{aligned}
$$

改变时间刻度，令 $Y_t=N_{t^2}$。不交时段仍对应不交时段，因而增量仍然独立。但 $Y$ 在 $(0,1]$ 和 $(1,2]$ 上的增量分别是 $N$ 在 $(0,1]$ 和 $(1,4]$ 上的到达次数。两者的期望分别是 $\lambda$ 和 $3\lambda$，增量不再平稳。

也可以让增量平稳而不独立。出发时以相等的概率选取斜率 $Z=1$ 或 $-1$，此后沿直线 $X_t=tZ$ 运动。时长为 $h$ 的位移总是 $hZ$。观察到第一个单位时间内的位移后，就知道了第二个单位时间内的位移。

即使过程不变，换个滤流也可能使新增量与已有的信息不再独立。假如从一开始就知道 $N_1$，那么在时刻 $0$ 就知道了 $N_1-N_0$。这个增量不是常数，因而不可能独立于 $\mathcal F_0$。

**复合 Poisson 过程.** 设在第 $k$ 次到达时，过程的值加上一个可正可负的随机量 $J_k$。这些跳幅独立同分布，共同分布为 $\mathbb R\setminus\{0\}$ 上的概率测度 $\mu$，且整个序列 $(J_k)_{k\ge1}$ 独立于 $N$。到时刻 $t$ 为止，跳幅之和为

$$
C_t=\sum_{k=1}^{N_t}J_k.
$$

每个跳幅在到达时才揭晓。取由到达时刻及相应跳幅生成的滤流。给定截至 $s$ 已知的到达时刻和跳幅，$(s,s+h]$ 内的到达次数仍服从参数为 $\lambda h$ 的 Poisson 分布。若有 $n$ 次新到达，$C$ 的增量就是 $n$ 个新跳幅之和。由于跳幅序列独立于整个计数过程，且各个跳幅相互独立，这 $n$ 个跳幅仍独立地服从 $\mu$。因此增量的条件分布只取决于 $h$，$C$ 关于这个滤流是 Lévy 过程。

例如，每次到达时，向上跳 $1$ 和向下跳 $1/2$ 的概率各为 $1/2$。记前两次到达的时刻为 $\tau_1$ 和 $\tau_2$。下图画出一条先上跳、再下跳的路径。

![复合 Poisson 过程的路径从零出发。第一次到达时从零跳到一，第二次到达时从一跳到二分之一。各段水平线左端实心，跳跃前的右端空心。](#fig-1)
*在跳跃时刻，空心点表示左极限，实心点表示过程在这一刻的值。第二次跳跃时，$C_{\tau_2-}=1$，$C_{\tau_2}=1/2$，所以跳幅为 $-1/2$。*

两次到达之间，$C$ 保持不变。若加上独立的 Brown 运动 $\sigma W$，$\sigma>0$，得到的过程在这段时间里连续波动。由于 $W$ 在到达时刻也连续，跳幅原样保留。两个过程独立，故它们的和关于联合自然滤流仍是 Lévy 过程。

## 性质

**确定时刻与跳跃时刻.** 预先指定一个时刻 $t>0$，Lévy 过程 $X$ 恰好在 $t$ 跳跃的概率是多少？由增量的平稳性，只要 $t+h\ge0$，就有

$$
|X_{t+h}-X_t|\overset{d}{=}|X_{|h|}|.
$$

当 $h\to0$ 时，由于 $X_0=0$ 且路径在零点右连续，右边几乎必然趋于 $0$。因此 $X_{t+h}$ 依概率趋于 $X_t$，这称为依概率连续。若从左边趋近 $t$，$X_{t+h}$ 又几乎必然趋于 $X_{t-}$。由依概率极限的唯一性，$X_{t-}=X_t$ 几乎必然成立，故

$$
P(\Delta X_t\ne0)=0.
$$

这里是先选定 $t$，再看路径。若沿着 Poisson 过程的路径去找第一次跳跃的时刻 $\tau_1$，则 $P(\tau_1\le t)=1-\mathrm e^{-\lambda t}$，因为只有 $N_t=0$ 时才要等得更久。

**Lévy 测度.** 除了跳跃的时刻，还可以记录跳幅。令 $E=\mathbb R\setminus\{0\}$，对 Borel 集 $A\subseteq E$，用随机测度 $M$ 记录跳幅落在 $A$ 中的次数。

$$
\begin{aligned}
&M((0,t]\times A)\\
&\quad=\#\{0<s\le t:\Delta X_s\in A\}.
\end{aligned}
$$

Lévy 过程的跳跃测度是强度为 $\mathrm ds\,\nu(\mathrm dx)$ 的 Poisson 随机测度。这就是说，互不相交的有限强度集合上的计数相互独立，各服从以相应强度为均值的 Poisson 分布。这里的 $\nu$ 称为 **Lévy 测度**，它满足

$$
\int_E(1\wedge x^2)\,\nu(\mathrm dx)<\infty.
$$

若 $A$ 与 $0$ 相隔一段正距离，被积函数在 $A$ 上有正的下界，故 $\nu(A)<\infty$。在 $(0,t]$ 内，跳幅落在 $A$ 中的次数平均为 $t\nu(A)$。例如复合 Poisson 过程平均有 $\lambda t$ 次到达，每次跳幅落在 $A$ 中的概率为 $\mu(A)$，故 $\nu=\lambda\mu$。图中的例子给出

$$
\nu=\tfrac{\lambda}{2}(\delta_1+\delta_{-1/2}).
$$

**特征指数与无穷可分性.** 把 $X_{s+t}$ 写成 $X_s$ 与 $X_{s+t}-X_s$ 之和。两项独立，和的特征函数就是两项各自的特征函数之积。第二项与 $X_t$ 同分布，因此对 $u\in\mathbb R$，

$$
\begin{aligned}
\phi_t(u)&=\mathbb E[\mathrm e^{\mathrm iu X_t}],\\
\phi_{s+t}(u)&=\phi_s(u)\phi_t(u).
\end{aligned}
$$

由依概率连续性，$\phi_t(u)$ 关于 $t$ 连续。结合上面的乘法关系和 $\phi_0(u)=1$，就有 $\phi_t(u)=\mathrm e^{t\psi(u)}$，推导见补充。函数 $\psi$ 称为**特征指数**。

把 $(0,1]$ 等分为 $n$ 段，$X_1$ 就是 $n$ 个独立同分布的增量之和。对任意正整数 $n$ 都能这样分解，所以 $X_1$ 的分布无穷可分。反过来，实轴上每个无穷可分分布都是某个 Lévy 过程在时刻 $1$ 的分布，且这个过程依分布唯一。

**Lévy–Khintchine 公式.** 先求复合 Poisson 过程的特征指数。记跳幅的特征函数为 $m(u)=\mathbb E[\mathrm e^{\mathrm iuJ_1}]$。给定 $N_t=n$，跳幅之和的特征函数为 $m(u)^n$。再对次数取平均，得到

$$
\begin{aligned}
\mathbb E[\mathrm e^{\mathrm iu C_t}]
&=\mathrm e^{-\lambda t}\sum_{n=0}^\infty
 \frac{(\lambda t\,m(u))^n}{n!}\\
&=\mathrm e^{\lambda t(m(u)-1)}.
\end{aligned}
$$

由 $\nu=\lambda\mu$，特征指数 $\lambda(m(u)-1)$ 就是 $\mathrm e^{\mathrm iux}-1$ 对 $\nu$ 的积分。一般的 Lévy 测度在零点附近可以有无穷质量，这时被积函数的一次项 $\mathrm iux$ 未必可积。对小跳减去这一项，令

$$
\begin{aligned}
k(x)&=x\mathbf1_{\{|x|<1\}},\\
R_u(x)&=\mathrm e^{\mathrm iux}-1-\mathrm iu k(x).
\end{aligned}
$$

当 $x\to0$ 时，$R_u(x)=O(x^2)$，而在 $|x|\ge1$ 上它有界，所以积分收敛。Lévy–Khintchine 公式给出一般的特征指数

$$
\begin{aligned}
\psi(u)&=\mathrm i b u-\tfrac12\sigma^2u^2\\
&\quad+\int_E R_u(x)\,\nu(\mathrm dx).
\end{aligned}
$$

给定截断函数 $k$ 后，特征指数唯一确定三元组 $(b,\sigma^2,\nu)$，其中 $b\in\mathbb R$ 是漂移系数，$\sigma\ge0$。反过来，任意这样的三元组都给出一个 Lévy 过程。

复合 Poisson 过程没有 Brown 运动项，$\sigma=0$。要补回积分里减去的线性项，须取 $b=\int_E k(x)\,\nu(\mathrm dx)$。在图中的例子里，只有 $-1/2$ 算作小跳，所以 $b=-\lambda/4$。算均值时两种跳幅都要计入，$\mathbb E[C_1]=\lambda/4$。若改用 $|x|\le1$ 截断，$+1$ 也算小跳，$b$ 便变成 $\lambda/4$，过程的分布不变。

**Lévy–Itô 分解.** 如果小跳不能绝对求和，该怎样把它们加起来？先取 $0<\varepsilon<1$，只看跳幅落在 $A_\varepsilon=\{x:\varepsilon\le|x|<1\}$ 中的跳跃。有限时间内这样的跳跃几乎必然只有有限次。对这部分跳跃，在特征指数里减去一次项，就相当于从跳幅之和中扣除这个和的期望。记

$$
\begin{aligned}
Y_t^\varepsilon
&=\sum_{\substack{0<s\le t\\\Delta X_s\in A_\varepsilon}}\Delta X_s
  -t\!\int_{A_\varepsilon}\!x\,\nu(\mathrm dx).
\end{aligned}
$$

把下限从 $\varepsilon$ 降到 $\delta\in(0,\varepsilon)$，新计入的跳幅满足 $\delta\le |x|<\varepsilon$。这些跳幅的和扣除期望后，恰好是 $Y_t^\delta-Y_t^\varepsilon$。由 Poisson 积分的方差公式，

$$
\begin{aligned}
&\mathbb E|Y_t^\delta-Y_t^\varepsilon|^2\\
&\qquad=t\int_{\delta\le |x|<\varepsilon}x^2\,\nu(\mathrm dx).
\end{aligned}
$$

在 $0<|x|<1$ 上，$x^2$ 对 Lévy 测度 $\nu$ 可积。因此无论怎样取 $0<\delta<\varepsilon$，右边都随 $\varepsilon\downarrow0$ 趋于 $0$。这说明对每个 $t$，$Y_t^\varepsilon$ 在 $L^2$ 中有极限 $Y_t$。由补偿 Poisson 积分定理，极限过程有右连左极的鞅版本，记为

$$
\begin{aligned}
Y_t&=\int_{(0,t]\times A} x\,\widetilde M(\mathrm ds,\mathrm dx),\\
A&=\{x:0<|x|<1\}.
\end{aligned}
$$

这里 $\widetilde M$ 是补偿后的跳跃测度。在强度有限的集合上，它的值等于 $M$ 给出的计数减去这个计数的期望。

其余跳幅落在 $B=\{x:|x|\ge1\}$ 中。由 $\nu(B)<\infty$，有限时间内几乎必然只有有限个大跳，可以直接相加。把漂移、Brown 运动和这两部分跳跃合在一起，就得到 **Lévy–Itô 分解**

$$
\begin{aligned}
X_t&=bt+\sigma W_t+Y_t\\
&\quad+\sum_{\substack{0<s\le t\\\Delta X_s\in B}}\Delta X_s.
\end{aligned}
$$

当 $\sigma>0$ 时，$W$ 是与 $M$ 独立的标准 Brown 运动。$\sigma=0$ 时省去这一项。在图中的例子里，$bt$ 恰好补回了 $Y_t$ 中减去的小跳期望，剩下的就是两种跳幅的和。

**跳跃次数与路径变差.** 路径几乎必然连续当且仅当 $\nu=0$。若 $\nu(E)<\infty$，则在任意有界时间区间内几乎必然只有有限次跳跃。

若 $\nu(E)=\infty$，先在 $(0,t]$ 内只数跳幅绝对值至少为 $\varepsilon$ 的跳跃。计数服从均值为 $t\nu(\{|x|\ge\varepsilon\})$ 的 Poisson 分布。对任意 $t>0$，这个均值随 $\varepsilon\downarrow0$ 趋于无穷，计数也单调增加，因而几乎必然趋于无穷。任意正长度的时段都有同样的结论。

即使跳了无穷多次，跳幅的绝对值之和仍可能有限。Lévy 过程在有界时间区间上的路径几乎必然有有限变差，当且仅当

$$
\sigma=0,\qquad\int_A|x|\,\nu(\mathrm dx)<\infty.
$$

若把每次跳幅的平方相加，有限时间内这个和几乎必然有限。大跳只有有限次，小跳平方和的期望为 $t\int_A x^2\,\nu(\mathrm dx)<\infty$。再加上 Brown 运动项的贡献，得到[[quadratic-variation|二次变差]]

$$
[X]_t=\sigma^2 t+\sum_{0<s\le t}(\Delta X_s)^2.
$$

**对称稳定过程.** 设 $0<\alpha<2$，$c>0$。特征指数为 $\psi(u)=-c|u|^\alpha$ 的对称 $\alpha$-稳定过程没有 Brown 运动项。它的 Lévy 测度为

$$
\nu(\mathrm dx)=C_{\alpha,c}|x|^{-1-\alpha}\,\mathrm dx.
$$

零点附近的质量无穷，所以过程在每段正长度的时间里几乎必然跳无穷多次。小跳绝对值之和的判别积分正比于 $\int_0^1x^{-\alpha}\,\mathrm dx$，当且仅当 $\alpha<1$ 时有限。

取 $\alpha=1$ 就得到 Cauchy 过程。对每个 $t>0$，它在 $[0,t]$ 上的总变差几乎必然无穷，二次变差却几乎必然有限。尽管如此，$\mathbb E[X_t^2]=\infty$。补充中将说明大跳怎样影响二阶矩。

## 关联

**转移半群与生成元.** 给定 $\mathcal F_s$，将来的位置 $X_{s+t}$ 等于当前位置 $X_s$ 加上一个与 $X_t$ 同分布、独立于 $\mathcal F_s$ 的增量。因此 $X$ 是时间齐次的 [[markov-process|Markov 过程]]。从任意点 $y$ 出发，转移半群对有界可测函数 $f$ 的作用为

$$
P_t f(y)=\mathbb E[f(y+X_t)].
$$

平移起点只会把整个分布平移相同的距离。设 $f\in C_0(\mathbb R)$，即 $f$ 连续且在无穷远处趋于零。由有界收敛定理，$P_t f$ 仍在 $C_0(\mathbb R)$ 中。又因 $f$ 一致连续，且 $X_t$ 在 $t\downarrow0$ 时几乎必然趋于 $0$，下式右端的范数几乎必然趋于零。它以 $2\|f\|_\infty$ 为上界，故

$$
\begin{aligned}
\|P_t f-f\|_\infty
&\le\mathbb E\|f(\cdot+X_t)-f\|_\infty\\
&\longrightarrow0.
\end{aligned}
$$

因此 $(P_t)$ 是 Feller 半群。对光滑紧支集函数 $f$，从 $y$ 跳到 $y+x$ 时，函数值改变了 $f(y+x)-f(y)$。与计算特征指数时一样，对小跳减去一次项，记

$$
D_f(y,x)=f(y+x)-f(y)-k(x)f'(y).
$$

在 $x=0$ 附近，余项 $D_f(y,x)$ 为 $O(x^2)$，在 $|x|\ge1$ 上有界，因而可以对 $\nu$ 积分。生成元为

$$
\begin{aligned}
\mathcal L f(y)&=bf'(y)+\tfrac12\sigma^2 f''(y)\\
&\quad+\int_E D_f(y,x)\,\nu(\mathrm dx).
\end{aligned}
$$

取 Fourier 变换的核为 $\mathrm e^{-\mathrm iuy}$。平移 $f(y+x)$ 对应于乘以 $\mathrm e^{\mathrm iux}$，求导对应于乘以 $\mathrm iu$。因此

$$
\widehat{\mathcal L f}(u)=\psi(u)\widehat f(u).
$$

对上面的对称稳定过程，乘子是 $-c|u|^\alpha$，故 $\mathcal L=-c(-\Delta)^{\alpha/2}$。

**股价的跳跃.** 在 Merton 跳跃扩散模型中，对数股价的随机部分由 Brown 运动和复合 Poisson 过程构成，后者的跳幅服从正态分布。在 Variance Gamma 模型中，对数股价的随机部分是一个纯跳过程，在任意正长度的有限时段内几乎必然跳无穷多次，路径却有有限变差。固定到期日，这两种模型都能描述[[implied-volatility|隐含波动率]]随执行价变化的现象。

若对数股价的跳幅为 $j$，股价就从跳前的 $S$ 变为 $S\mathrm e^j$。记股价的改变量为 $z=S(\mathrm e^j-1)$。要用股票和无风险账户复制一份期权，组合在跳跃时的损益就得与期权价值的变化相同。无风险账户的价值连续，所以这笔损益全来自跳前持有的 $H$ 股股票。若期权的价值只取决于时刻 $t$ 和当时的股价，记为 $V(t,S)$，就有

$$
Hz=V(t,S+z)-V(t,S).
$$

持股数须由跳前的信息决定。给定这些信息，上式须对股价改变量 $z$ 的条件分布几乎处处成立。若股价在跳跃时只可能翻倍或减半，且两种变化的条件概率都为正，同一个 $H$ 就得同时满足两条等式。

若支付取决于股价路径，单凭当前股价可能连合约是否仍然有效都无法判断。仍让股价每次跳跃时翻倍或减半，并设它在两次跳跃之间保持不变。考虑一份合约，到期时若股价从未发生过跳跃，就支付 $1$，否则支付 $0$。股价先翻倍再减半，虽然又回到了起点，合约却已经失效。因此还得记录是否发生过跳跃。

设第一次跳跃前的股价为 $S$，合约价值为 $p>0$。无论上跳还是下跳，合约价值都会降到 $0$。要使组合的价值也减少 $p$，跳前的持股数应满足

$$
\begin{aligned}
HS=-p &\ \Longrightarrow\ H=-p/S,\\
-HS/2=-p &\ \Longrightarrow\ H=2p/S.
\end{aligned}
$$

两种情形所需的持股数连符号都不同，因而不能用同一持仓对冲。补充中用两个独立的 Poisson 过程描述这两种跳跃，并算出这份合约在不同[[risk-neutral-measure|风险中性测度]]下的价格。

## 补充

### 特征函数的指数形式

固定 $u$，令 $g(t)=\mathbb E[\mathrm e^{\mathrm iuX_t}]$。由增量的平稳性和独立性，$g(s+t)=g(s)g(t)$。要对这个等式求导，先得知道 $g$ 可微。由于 $g$ 连续且 $g(0)=1$，可以取足够小的 $h>0$ 使 $d=\int_0^h g(v)\,\mathrm dv\ne0$。将乘法关系中的 $s$ 从 $0$ 积到 $h$，得到

$$
d\,g(t)=\int_t^{t+h}g(v)\,\mathrm dv.
$$

右边可微，在 $0$ 处取右导数。因此

$$
\begin{aligned}
d\,g'(t)&=g(t+h)-g(t)\\
&=(g(h)-1)g(t).
\end{aligned}
$$

取 $\psi(u)=(g(h)-1)/d=g'(0+)$，解这个初值问题就得到 $g(t)=\mathrm e^{t\psi(u)}$。

### 对称稳定过程的小跳与大跳

取 $0<\alpha<2$、$C>0$，令 $\nu(\mathrm dx)=C|x|^{-1-\alpha}\,\mathrm dx$，$b=\sigma=0$。Lévy–Khintchine 公式中虚部的被积函数是可积的奇函数。当 $u\ne0$ 时，在实部的积分中作代换 $v=|u|x$，得到

$$
\begin{aligned}
\psi(u)&=-C|u|^\alpha I_\alpha,\\
I_\alpha&=\int_{\mathbb R}\frac{1-\cos v}{|v|^{1+\alpha}}\,\mathrm dv.
\end{aligned}
$$

分子在零点附近为 $O(v^2)$，在无穷远处有界，所以 $0<I_\alpha<\infty$。取 $C=C_{\alpha,c}=c/I_\alpha$，就得到指数 $-c|u|^\alpha$。

在小跳部分，分别取 $q=1$ 和 $q=2$，就能检验跳幅的绝对值之和与平方和是否有限。

$$
\int_{0<|x|<1}|x|^q\,\nu(\mathrm dx)
=2C\int_0^1 x^{q-1-\alpha}\,\mathrm dx.
$$

积分有限当且仅当 $q>\alpha$。若 $\alpha\ge1$，小跳不能绝对求和，但在每个对称截断区间 $\varepsilon\le|x|<1$ 上，正负跳幅的期望贡献相消，补偿项等于零。因此按这种方式截断，令 $\varepsilon\downarrow0$，小跳之和仍然有均方极限。

大跳的次数在有限时间内几乎必然有限，单次大跳的二阶矩却是无穷。事实上，

$$
\int_{|x|\ge1}x^2\,\nu(\mathrm dx)
=2C\int_1^\infty x^{1-\alpha}\,\mathrm dx=\infty.
$$

对任意 $t>0$，$(0,t]$ 内恰有一次大跳的概率为正。在这个条件下，将 $\nu$ 限制在 $|x|\ge1$ 上再归一化，就得到这次大跳的跳幅分布。小跳部分独立于这次大跳，二阶矩有限。把两部分相加，所得随机变量的二阶矩仍然无穷。由此可知 $\mathbb E[X_t^2]=\infty$。

### 两种跳幅与合约定价

设市场上只有一只不分红的股票和一个利率为零的账户，交易期限为 $[0,T]$，$0<T<\infty$。在概率测度 $Q_1$ 下，$N^+$ 和 $N^-$ 是两个独立的 Poisson 过程，强度分别为 $1$ 和 $2$。取它们的联合自然滤流 $(\mathcal F_t)$。这两个过程几乎必然不会同时跳跃。每当 $N^+$ 跳一次，股价就翻倍。每当 $N^-$ 跳一次，股价就减半。给定初始股价 $S_0$，便有

$$
S_t=S_0\,2^{N_t^+-N_t^-},\qquad S_0>0.
$$

记首次跳跃的时刻为 $\tau$。对 $0<t<T$，在 $t$ 之前没有跳跃的概率为 $\mathrm e^{-3t}$。将这个概率分别乘以上跳、下跳的强度，得到 $\tau$ 与跳跃方向的联合密度

$$
\begin{aligned}
Q_1(\tau\in\mathrm dt,\ \Delta S_\tau>0)&=\mathrm e^{-3t}\,\mathrm dt,\\
Q_1(\tau\in\mathrm dt,\ \Delta S_\tau<0)&=2\mathrm e^{-3t}\,\mathrm dt.
\end{aligned}
$$

因此，给定首次跳跃的时刻及此前的信息，上跳和下跳的条件概率分别为 $1/3$ 和 $2/3$。若把两种强度同时乘以 $a>0$，这两个概率不变，等待时间的分布则随 $a$ 变化。

保持两个计数过程独立，把强度改为 $a$ 和 $2a$，记此时的概率测度为 $Q_a$。在 $\mathcal F_T$ 上，

$$
\frac{\mathrm dQ_a}{\mathrm dQ_1}
=\mathrm e^{-3(a-1)T}\,a^{N_T^++N_T^-}.
$$

事实上，任取 $[0,T]$ 的一个有限分割。对两个计数过程，逐段取同一增量在两种测度下的概率之比，再把各项相乘。各段时长之和为 $T$，$a$ 的指数之和为总跳数。这就验证了上式对任意有限个观察时刻的计数所确定的事件成立。这样的事件生成 $\mathcal F_T$，所以上式在 $\mathcal F_T$ 上成立。右边严格为正，故 $Q_a$ 与 $Q_1$ 等价。

在 $Q_a$ 下，对 $0\le t<t+h\le T$，利用独立增量及 Poisson 分布的概率母函数，

$$
\begin{aligned}
\mathbb E_{Q_a}\!\left[\frac{S_{t+h}}{S_t}\,\middle|\,\mathcal F_t\right]
&=\mathrm e^{ah(2-1)}\mathrm e^{2ah(1/2-1)}\\
&=1.
\end{aligned}
$$

所以在每个 $Q_a$ 下，股价都是鞅。考虑一份合约，若股价在整个期限内都没有发生过跳跃，到期时就支付 $1$，否则支付 $0$。若到 $t$ 时已发生过跳跃，合约价值就是 $0$。否则只需算余下时间内两种跳跃都不发生的概率。记 $K_t=N_t^++N_t^-$，得到价格

$$
p_t^{(a)}=\mathbf1_{\{K_t=0\}}\mathrm e^{-3a(T-t)}.
$$

各个风险中性测度给出的初价 $\mathrm e^{-3aT}$ 不同。为什么这会妨碍复制？设自融资策略的持股过程 $H$ 可预测且对 $S$ 可积。因利率为零，财富过程为

$$
V_t=V_0+\int_0^t H_s\,\mathrm dS_s.
$$

只考虑财富有界的策略，即存在一个确定的常数 $L$，使得几乎必然对所有 $0\le t\le T$ 都有 $|V_t|\le L$。在每个 $Q_a$ 下，股价 $S$ 都是鞅，上式中对 $S$ 的随机积分是有界的局部鞅。于是财富过程 $V$ 也是有界局部鞅，因而是鞅。若这项策略能复制合约，$V_0$ 就应等于每个 $Q_a$ 下到期支付的期望，这不可能。因此在这类策略下市场不完备。

# Lévy process

Let $N_t$ count arrivals up to time $t$ in a Poisson process of rate $\lambda>0$. Two intervals of equal length need not have the same number of arrivals, but the counts have the same distribution. Counts on disjoint intervals are independent, even if the lengths differ.

The same statements hold for the displacements of a standard [[brownian-motion|Brownian motion]] $W$. Over $(s,t]$, the increments of the two processes are the count $N_t-N_s$ and the displacement $W_t-W_s$. One process jumps and the other has continuous paths, yet both have stationary independent increments. Both are **Lévy processes**.

If an observer has information beyond the history of the process, we need to specify what each new increment is independent of. A [[filtration-and-stopping-time|filtration]] describes the information available at each time.

## Definition

::: definition [Lévy process] {#def-levy-process}
Let $X=(X_t)_{t\ge0}$ be a real-valued process on $(\Omega,\mathcal F,P)$ adapted to a filtration $(\mathcal F_t)_{t\ge0}$. We call $X$ a **Lévy process** with respect to this filtration if the following conditions hold.

- Almost surely, $X_0=0$ and the path is right-continuous at every $t\ge0$ with a finite left limit $X_{t-}$ at every $t>0$. Such paths are called càdlàg.
- For every $0\le s<t$, the increment $X_t-X_s$ has the same law as $X_{t-s}$ and is independent of $\mathcal F_s$.

For $t>0$, write $\Delta X_t=X_t-X_{t-}$. If $\Delta X_t\ne0$, then $t$ is a jump time and $\Delta X_t$ is the signed jump size.
:::

## Examples

**Stationary and independent increments.** Consider the Poisson process $N$ and standard Brownian motion $W$, each with its natural filtration. In both cases the increment over $(s,s+h]$ is independent of the history up to $s$, and its law depends only on the length $h>0$.

$$
\begin{aligned}
N_{s+h}-N_s&\sim\operatorname{Poisson}(\lambda h),\\
W_{s+h}-W_s&\sim\mathcal N(0,h).
\end{aligned}
$$

Change the clock by setting $Y_t=N_{t^2}$. Disjoint intervals still map to disjoint intervals, so increments remain independent. But the increments of $Y$ over $(0,1]$ and $(1,2]$ now count arrivals of $N$ over $(0,1]$ and $(1,4]$. The means are $\lambda$ and $3\lambda$, so the increments are no longer stationary.

Increments can also be stationary without being independent. Choose a slope $Z$ once, taking the values $1$ and $-1$ with equal probability, and set $X_t=tZ$. Every displacement over an interval of length $h$ equals $hZ$. The displacement over the first unit of time determines the next.

Even if the process stays the same, changing the filtration can destroy independence from the past. If $N_1$ is revealed at time zero, then the nonconstant increment $N_1-N_0$ is already known and cannot be independent of the information available at zero.

**Compound Poisson process.** At the $k$th arrival add a random amount $J_k$, which may be positive or negative. Let the jump sizes be independent and identically distributed with law $\mu$ on the nonzero real numbers. The entire sequence $(J_k)_{k\ge1}$ is independent of $N$. The sum of the jump sizes up to time $t$ is

$$
C_t=\sum_{k=1}^{N_t}J_k.
$$

Use the filtration generated by the arrival times and the jump sizes, revealing each size only at its arrival. Given the information available at $s$, the number of arrivals in $(s,s+h]$ still has the Poisson distribution with mean $\lambda h$. If there are $n$ new arrivals, the increment of $C$ is the sum of $n$ new jump sizes. Since the sizes are mutually independent and the sequence is independent of the entire counting process, these $n$ sizes remain independent with common law $\mu$. Thus the conditional law of the increment depends only on $h$, so $C$ is a Lévy process with respect to this filtration.

For example, take jumps of $+1$ and $-1/2$ with probability $1/2$ each. Write $\tau_1$ and $\tau_2$ for the first two arrival times. The path below jumps up first and then down.

![A compound Poisson path starts at zero, jumps to one at the first arrival and falls to a half at the second. Each plateau begins with a filled point and ends just before a jump with an open point.](#fig-1)
*At each arrival the open circle marks the left limit and the filled circle the value at that time. At the second jump $C_{\tau_2-}=1$ and $C_{\tau_2}=1/2$, so the jump size is $-1/2$.*

Between arrivals $C$ is constant. Adding an independent Brownian motion $\sigma W$ with $\sigma>0$ introduces continuous fluctuations between arrivals. Continuity of $W$ at the arrival times leaves each jump size unchanged. By independence the sum is again a Lévy process in the joint natural filtration.

## Properties

**Fixed times and jump times.** What is the probability that a Lévy process $X$ jumps at a fixed time $t>0$? By stationarity of increments, for $t+h\ge0$,

$$
|X_{t+h}-X_t|\overset{d}{=}|X_{|h|}|.
$$

As $h\to0$, the right-hand side tends to zero almost surely since $X_0=0$ and the paths are right-continuous at zero. Thus $X_{t+h}$ converges in probability to $X_t$. This is stochastic continuity. Approaching $t$ from the left also gives almost sure convergence to $X_{t-}$. By uniqueness of the limit in probability, $X_{t-}=X_t$ almost surely, so

$$
P(\Delta X_t\ne0)=0.
$$

Here we fix $t$ before observing the path. If instead we look along a Poisson path for the first jump time $\tau_1$, then $P(\tau_1\le t)=1-\mathrm e^{-\lambda t}$, since $\tau_1>t$ exactly when $N_t=0$.

**Lévy measure.** We can record the size of each jump as well as its time. Put $E=\mathbb R\setminus\{0\}$. For a Borel set $A\subseteq E$, the jump measure $M$ counts jumps with sizes in $A$.

$$
\begin{aligned}
&M((0,t]\times A)\\
&\quad=\#\{0<s\le t:\Delta X_s\in A\}.
\end{aligned}
$$

For a Lévy process, $M$ is a Poisson random measure of intensity $\mathrm ds\,\nu(\mathrm dx)$. Counts on disjoint sets of finite intensity are independent Poisson variables with means equal to their respective intensities. The **Lévy measure** $\nu$ satisfies

$$
\int_E(1\wedge x^2)\,\nu(\mathrm dx)<\infty.
$$

If $A$ is bounded away from zero, the integrand has a positive lower bound on $A$, so $\nu(A)<\infty$. The expected count on $(0,t]$ is then $t\nu(A)$. For a compound Poisson process there are $\lambda t$ arrivals on average and each jump size lies in $A$ with probability $\mu(A)$. Thus $\nu=\lambda\mu$. In the illustrated example,

$$
\nu=\tfrac{\lambda}{2}(\delta_1+\delta_{-1/2}).
$$

**Characteristic exponent and infinite divisibility.** Write $X_{s+t}$ as the sum of $X_s$ and $X_{s+t}-X_s$. Since the two terms are independent, the characteristic function of their sum is the product of their characteristic functions. The second term has the law of $X_t$, so for $u\in\mathbb R$,

$$
\begin{aligned}
\phi_t(u)&=\mathbb E[\mathrm e^{\mathrm iu X_t}],\\
\phi_{s+t}(u)&=\phi_s(u)\phi_t(u).
\end{aligned}
$$

Stochastic continuity makes $\phi_t(u)$ continuous in $t$. Together with the multiplicative identity and $\phi_0(u)=1$, this gives $\phi_t(u)=\mathrm e^{t\psi(u)}$, as shown in the supplement. We call $\psi$ the **characteristic exponent**.

Dividing $(0,1]$ into $n$ equal intervals expresses $X_1$ as the sum of $n$ independent and identically distributed increments. This works for every positive integer $n$, so the law of $X_1$ is infinitely divisible. Conversely, every infinitely divisible law on the line is the time-one law of a Lévy process that is unique in distribution.

**Lévy–Khintchine formula.** First consider the compound Poisson process $C$. Let $m(u)=\mathbb E[\mathrm e^{\mathrm iuJ_1}]$ be the characteristic function of one jump. Given $N_t=n$, the sum has characteristic function $m(u)^n$. Averaging over the count gives

$$
\begin{aligned}
\mathbb E[\mathrm e^{\mathrm iu C_t}]
&=\mathrm e^{-\lambda t}\sum_{n=0}^\infty
 \frac{(\lambda t\,m(u))^n}{n!}\\
&=\mathrm e^{\lambda t(m(u)-1)}.
\end{aligned}
$$

Since $\nu=\lambda\mu$, the exponent $\lambda(m(u)-1)$ is the integral of $\mathrm e^{\mathrm iux}-1$ against $\nu$. A general Lévy measure can have infinite mass near zero, where the linear term $\mathrm iux$ need not be integrable. To subtract this term for small jumps, put

$$
\begin{aligned}
k(x)&=x\mathbf1_{\{|x|<1\}},\\
R_u(x)&=\mathrm e^{\mathrm iux}-1-\mathrm iu k(x).
\end{aligned}
$$

Now $R_u(x)=O(x^2)$ near zero and is bounded for $|x|\ge1$, so its integral converges. The Lévy–Khintchine formula gives the general exponent

$$
\begin{aligned}
\psi(u)&=\mathrm i b u-\tfrac12\sigma^2u^2\\
&\quad+\int_E R_u(x)\,\nu(\mathrm dx).
\end{aligned}
$$

Once the truncation function $k$ is fixed, the exponent determines a unique triplet $(b,\sigma^2,\nu)$, where $b\in\mathbb R$ is the drift coefficient and $\sigma\ge0$. Conversely, every such triplet defines a Lévy process.

For a compound Poisson process $\sigma=0$. To restore the linear term removed from the integral we need $b=\int_E k(x)\,\nu(\mathrm dx)$. In the example only $-1/2$ counts as a small jump, so $b=-\lambda/4$. Both sizes contribute to the mean, giving $\mathbb E[C_1]=\lambda/4$. Including $|x|=1$ in the truncation also counts $+1$ as a small jump. This changes $b$ to $\lambda/4$ without changing the law of the process.

**Lévy–Itô decomposition.** How can we sum the small jumps when they are not absolutely summable? First fix $0<\varepsilon<1$ and keep only jumps with sizes in $A_\varepsilon=\{x:\varepsilon\le|x|<1\}$. There are almost surely only finitely many such jumps in any bounded interval. For these jumps, subtracting the linear term in the exponent amounts to subtracting the expected sum from the actual sum. Write

$$
\begin{aligned}
Y_t^\varepsilon
&=\sum_{\substack{0<s\le t\\\Delta X_s\in A_\varepsilon}}\Delta X_s
  -t\!\int_{A_\varepsilon}\!x\,\nu(\mathrm dx).
\end{aligned}
$$

Lowering the cutoff to $\delta\in(0,\varepsilon)$ brings in the jumps with $\delta\le |x|<\varepsilon$. Their sum minus its expectation is $Y_t^\delta-Y_t^\varepsilon$. The variance formula for a Poisson integral gives

$$
\begin{aligned}
&\mathbb E|Y_t^\delta-Y_t^\varepsilon|^2\\
&\qquad=t\int_{\delta\le |x|<\varepsilon}x^2\,\nu(\mathrm dx).
\end{aligned}
$$

Since $x^2$ is integrable with respect to $\nu$ on $0<|x|<1$, the right-hand side tends to zero as $\varepsilon\downarrow0$, uniformly in $0<\delta<\varepsilon$. Thus $Y_t^\varepsilon$ has a limit $Y_t$ in $L^2$ for each $t$. The theorem on compensated Poisson integrals gives a càdlàg martingale version of the limiting process, written as

$$
\begin{aligned}
Y_t&=\int_{(0,t]\times A} x\,\widetilde M(\mathrm ds,\mathrm dx),\\
A&=\{x:0<|x|<1\}.
\end{aligned}
$$

Here $\widetilde M$ denotes the compensated jump measure. On a set of finite intensity it gives the count under $M$ minus its expectation.

The remaining jumps have sizes in $B=\{x:|x|\ge1\}$. Since $\nu(B)<\infty$, there are almost surely only finitely many large jumps on bounded intervals and we can sum them directly. Combining the drift and the Brownian term with the two jump components gives the **Lévy–Itô decomposition**

$$
\begin{aligned}
X_t&=bt+\sigma W_t+Y_t\\
&\quad+\sum_{\substack{0<s\le t\\\Delta X_s\in B}}\Delta X_s.
\end{aligned}
$$

For $\sigma>0$, $W$ is a standard Brownian motion independent of $M$. For $\sigma=0$ the Brownian term is absent. In the illustrated example $bt$ restores the expected sum subtracted in $Y_t$, leaving the sum of jumps of both sizes.

**Jump activity and path variation.** Paths are almost surely continuous if and only if $\nu=0$. If $\nu(E)<\infty$, there are almost surely only finitely many jumps on each bounded interval (finite activity).

If $\nu(E)=\infty$, count jumps of absolute size at least $\varepsilon$ in $(0,t]$. This count has a Poisson distribution with mean $t\nu(\{|x|\ge\varepsilon\})$. For $t>0$ the mean tends to infinity as $\varepsilon\downarrow0$. The counts are nondecreasing as the cutoff falls, so they tend to infinity almost surely. The same holds on any interval of positive length (infinite activity).

Even infinitely many jumps may be absolutely summable. A Lévy process has paths of finite variation on bounded intervals almost surely if and only if

$$
\sigma=0,\qquad\int_A|x|\,\nu(\mathrm dx)<\infty.
$$

The sum of squared jumps over a bounded interval is almost surely finite. There are only finitely many large jumps, and the expected sum of squared small jumps up to time $t$ is $t\int_A x^2\,\nu(\mathrm dx)<\infty$. Adding the contribution of the Brownian term gives the [[quadratic-variation|quadratic variation]]

$$
[X]_t=\sigma^2 t+\sum_{0<s\le t}(\Delta X_s)^2.
$$

**Symmetric stable processes.** For $0<\alpha<2$ and $c>0$, the symmetric $\alpha$-stable process with exponent $\psi(u)=-c|u|^\alpha$ has no Brownian component. Its Lévy measure is

$$
\nu(\mathrm dx)=C_{\alpha,c}|x|^{-1-\alpha}\,\mathrm dx.
$$

The measure has infinite mass near zero, so almost surely there are infinitely many jumps in every interval of positive length. The test for absolute summability reduces to $\int_0^1x^{-\alpha}\,\mathrm dx$, which is finite if and only if $\alpha<1$.

At $\alpha=1$ we get a Cauchy process. For each $t>0$ its paths on $[0,t]$ almost surely have infinite total variation and finite quadratic variation, even though $\mathbb E[X_t^2]=\infty$. The supplement explains how large jumps affect the second moment.

## Connections

**Transition semigroup and generator.** Given $\mathcal F_s$, the future position $X_{s+t}$ is the current position $X_s$ plus an increment independent of $\mathcal F_s$ with the law of $X_t$. Thus $X$ is a time-homogeneous [[markov-process|Markov process]]. For a bounded measurable function $f$ the transition semigroup acts at $y$ by

$$
P_t f(y)=\mathbb E[f(y+X_t)].
$$

Translating the starting point translates the whole distribution by the same amount. Let $f\in C_0(\mathbb R)$, so $f$ is continuous and vanishes at infinity. By bounded convergence $P_t f$ also belongs to $C_0(\mathbb R)$. Since $f$ is uniformly continuous and $X_t\to0$ almost surely as $t\downarrow0$, the norm inside the expectation below tends to zero almost surely. It is bounded by $2\|f\|_\infty$, so

$$
\begin{aligned}
\|P_t f-f\|_\infty
&\le\mathbb E\|f(\cdot+X_t)-f\|_\infty\\
&\longrightarrow0.
\end{aligned}
$$

This makes the semigroup Feller. For a smooth compactly supported function $f$, a jump from $y$ to $y+x$ changes the function value by $f(y+x)-f(y)$. As in the characteristic exponent, subtract the linear term for small jumps and put

$$
D_f(y,x)=f(y+x)-f(y)-k(x)f'(y).
$$

The remainder $D_f(y,x)$ is $O(x^2)$ near zero and bounded for $|x|\ge1$, so it is integrable with respect to $\nu$. The generator is

$$
\begin{aligned}
\mathcal L f(y)&=bf'(y)+\tfrac12\sigma^2 f''(y)\\
&\quad+\int_E D_f(y,x)\,\nu(\mathrm dx).
\end{aligned}
$$

With the Fourier kernel $\mathrm e^{-\mathrm iuy}$, the translation $f(y+x)$ contributes a factor $\mathrm e^{\mathrm iux}$ and differentiation contributes $\mathrm iu$. Thus

$$
\widehat{\mathcal L f}(u)=\psi(u)\widehat f(u).
$$

For the symmetric stable process above the multiplier is $-c|u|^\alpha$, giving $\mathcal L=-c(-\Delta)^{\alpha/2}$.

**Jumps in a stock price.** In Merton’s jump-diffusion model the random part of the log stock price combines Brownian motion with a compound Poisson process whose jumps are normally distributed. In the Variance Gamma model it is a pure-jump process with infinite activity and finite variation. Both models allow [[implied-volatility|implied volatility]] to vary with strike at a fixed maturity.

A jump of $j$ in the log price moves the stock from its pre-jump price $S$ to $S\mathrm e^j$. The change in the stock price is $z=S(\mathrm e^j-1)$. To replicate an option using the stock and a money market account, the portfolio must match the change in option value at the jump. The account value is continuous, so the entire gain or loss comes from the $H$ shares held just before the jump. If the option value depends only on time and the current stock price, we may write it as $V(t,S)$. Replication then requires

$$
Hz=V(t,S+z)-V(t,S).
$$

The position must be chosen using only pre-jump information. Given this information, the equality must hold almost surely under the conditional law of $z$. If the stock can only double or halve at a jump and each move has positive conditional probability, the same $H$ must work for both.

For a path-dependent claim the stock price alone may not even tell us whether the claim is still worth anything. Suppose the stock doubles or halves at each jump and stays constant between jumps. Consider a claim that pays $1$ at maturity if the stock has never jumped and zero otherwise. If the stock doubles and then halves, it returns to its starting price, but the claim is already worthless. We therefore need to know whether a jump has occurred.

Let $S$ be the stock price and $p>0$ the value of the claim just before the first jump. Either move reduces the claim’s value to zero. To match this loss of $p$, the stock holding would have to satisfy

$$
\begin{aligned}
HS=-p &\ \Longrightarrow\ H=-p/S,\\
-HS/2=-p &\ \Longrightarrow\ H=2p/S.
\end{aligned}
$$

The positions have opposite signs, so no single holding can hedge both jumps. The supplement uses two independent Poisson processes to model these moves and prices the claim under different [[risk-neutral-measure|risk-neutral measures]].

## Supplements

### Exponential form of the characteristic function

Fix $u$ and put $g(t)=\mathbb E[\mathrm e^{\mathrm iuX_t}]$. Stationary independent increments give $g(s+t)=g(s)g(t)$. Before differentiating we need to know that $g$ is differentiable. By continuity and $g(0)=1$, we can choose $h>0$ small enough that $d=\int_0^h g(v)\,\mathrm dv\ne0$. Integrating the multiplicative identity with respect to $s$ from zero to $h$ gives

$$
d\,g(t)=\int_t^{t+h}g(v)\,\mathrm dv.
$$

The right side is differentiable, with a right derivative at zero. Hence

$$
\begin{aligned}
d\,g'(t)&=g(t+h)-g(t)\\
&=(g(h)-1)g(t).
\end{aligned}
$$

With $\psi(u)=(g(h)-1)/d=g'(0+)$, the solution of this initial value problem is $g(t)=\mathrm e^{t\psi(u)}$.

### Small and large jumps of a symmetric stable process

Take $0<\alpha<2$ and $C>0$. Set $\nu(\mathrm dx)=C|x|^{-1-\alpha}\,\mathrm dx$ and $b=\sigma=0$. The imaginary part of the integrand in the Lévy–Khintchine formula is odd and integrable. In the real part, substitute $v=|u|x$ for $u\ne0$ to get

$$
\begin{aligned}
\psi(u)&=-C|u|^\alpha I_\alpha,\\
I_\alpha&=\int_{\mathbb R}\frac{1-\cos v}{|v|^{1+\alpha}}\,\mathrm dv.
\end{aligned}
$$

The numerator is $O(v^2)$ near zero and bounded at infinity, so $0<I_\alpha<\infty$. Choosing $C=C_{\alpha,c}=c/I_\alpha$ gives the exponent $-c|u|^\alpha$.

The tests for summing absolute jump sizes and squared jump sizes use $q=1$ and $q=2$, respectively, in

$$
\int_{0<|x|<1}|x|^q\,\nu(\mathrm dx)
=2C\int_0^1 x^{q-1-\alpha}\,\mathrm dx.
$$

The integral is finite exactly when $q>\alpha$. For $\alpha\ge1$ the small jumps are not absolutely summable. But at every symmetric cutoff $\varepsilon\le|x|<1$, the positive and negative contributions cancel in expectation. The compensator is zero, so the sums with these cutoffs still converge in mean square as $\varepsilon\downarrow0$.

There are almost surely only finitely many large jumps on a bounded interval, but the size of a single large jump has infinite second moment. Indeed,

$$
\int_{|x|\ge1}x^2\,\nu(\mathrm dx)
=2C\int_1^\infty x^{1-\alpha}\,\mathrm dx=\infty.
$$

For each $t>0$ there is a positive probability of exactly one large jump in $(0,t]$. Conditional on this event, the jump size has the normalized restriction of $\nu$ to $|x|\ge1$ as its law and is independent of the small jumps. The small-jump component has finite second moment, so adding it to the large jump leaves the second moment infinite. Thus $\mathbb E[X_t^2]=\infty$.

### Pricing a claim with two possible jump sizes

Consider a market with a non-dividend-paying stock and a zero-interest account on $[0,T]$, where $0<T<\infty$. Under $Q_1$, let $N^+$ and $N^-$ be independent Poisson processes of rates $1$ and $2$ with their joint natural filtration $(\mathcal F_t)$. Almost surely they never jump simultaneously. At each jump of $N^+$ the stock doubles, and at each jump of $N^-$ it halves. For a fixed initial price $S_0$, we have

$$
S_t=S_0\,2^{N_t^+-N_t^-},\qquad S_0>0.
$$

Let $\tau$ be the first jump time. For $0<t<T$, the probability of no jump before $t$ is $\mathrm e^{-3t}$. Multiplying this by each of the two rates gives the joint law of the first jump time and its direction on this interval.

$$
\begin{aligned}
Q_1(\tau\in\mathrm dt,\ \Delta S_\tau>0)&=\mathrm e^{-3t}\,\mathrm dt,\\
Q_1(\tau\in\mathrm dt,\ \Delta S_\tau<0)&=2\mathrm e^{-3t}\,\mathrm dt.
\end{aligned}
$$

Given the first jump time and the history before it, the conditional probabilities of an up move and a down move are therefore $1/3$ and $2/3$. Multiplying both rates by $a>0$ leaves these probabilities unchanged, while the distribution of the waiting time varies with $a$.

Let $Q_a$ be the law on the same path space under which the two processes remain independent with rates $a$ and $2a$. On $\mathcal F_T$ the likelihood ratio is

$$
\frac{\mathrm dQ_a}{\mathrm dQ_1}
=\mathrm e^{-3(a-1)T}\,a^{N_T^++N_T^-}.
$$

To see this, take any finite partition of $[0,T]$. For both processes, take the ratio of the probabilities of each increment under the two measures and multiply the ratios. The interval lengths add to $T$, and the exponents of $a$ add to the total jump count. This proves the formula for events determined by the counts at finitely many times. Such events generate $\mathcal F_T$, so the formula holds on $\mathcal F_T$. The density is strictly positive, so $Q_a$ and $Q_1$ are equivalent.

Under $Q_a$, independent increments and the Poisson probability generating function give, for $0\le t<t+h\le T$,

$$
\begin{aligned}
\mathbb E_{Q_a}\!\left[\frac{S_{t+h}}{S_t}\,\middle|\,\mathcal F_t\right]
&=\mathrm e^{ah(2-1)}\mathrm e^{2ah(1/2-1)}\\
&=1.
\end{aligned}
$$

Thus the stock is a martingale under every $Q_a$. Consider a claim paying $1$ at maturity if there has been no jump and zero otherwise. Once a jump has occurred the claim is worthless. Otherwise its price is the probability of no jump of either kind over the remaining time. With $K_t=N_t^++N_t^-$ this gives

$$
p_t^{(a)}=\mathbf1_{\{K_t=0\}}\mathrm e^{-3a(T-t)}.
$$

The risk-neutral measures give different initial prices $\mathrm e^{-3aT}$. Why does this prevent replication? Let $H$ be the predictable, $S$-integrable stock holding of a self-financing strategy. At zero interest its wealth is

$$
V_t=V_0+\int_0^t H_s\,\mathrm dS_s.
$$

Restrict attention to strategies for which a single deterministic constant $L$ bounds $|V_t|$ almost surely for all $0\le t\le T$. Under each $Q_a$, the stock price $S$ is a martingale and the stochastic integral with respect to $S$ in the wealth equation is a bounded local martingale. Thus $V$ is also a bounded local martingale and hence a martingale. If the strategy replicated the claim, $V_0$ would have to equal the expected payoff under every $Q_a$, which is impossible. The market is therefore incomplete for this class of strategies.

# 图源 / Figure sources

```tikz fig-1
\begin{tikzpicture}[line cap=round,line join=round,>=Stealth,xscale=0.94,every node/.style={font=\large}]
  \definecolor{sea}{HTML}{176455}
  \definecolor{rust}{HTML}{92351D}
  \draw[black!68,->] (0,-0.56) -- (6.35,-0.56) node[right] {$t$};
  \draw[black!68,->] (0,-0.56) -- (0,3.15) node[above] {$C_t$};
  \draw[black!45,dashed] (0,1.3) -- (4.6,1.3);
  \draw[black!45,dashed] (0,2.6) -- (1.9,2.6);
  \node[left=2pt] at (0,2.6) {$1$};
  \node[left=2pt] at (0,1.3) {$\tfrac12$};
  \node[left=2pt] at (0,0) {$0$};
  \draw[black!55,dashed] (1.9,-0.56) node[below,text=black] {$\tau_1$} -- (1.9,0);
  \draw[black!55,dashed] (4.6,-0.56) node[below,text=black] {$\tau_2$} -- (4.6,1.3);
  \draw[sea,line width=1.3pt] (0,0) -- (1.9,0) (1.9,2.6) -- (4.6,2.6) (4.6,1.3) -- (6.1,1.3);
  \draw[sea,fill=white,thick] (1.9,0) circle (2.65pt);
  \draw[sea,fill=white,thick] (4.6,2.6) circle (2.65pt);
  \fill[sea] (0,0) circle (2.65pt) (1.9,2.6) circle (2.65pt) (4.6,1.3) circle (2.65pt);
  \draw[rust,thick,->] (1.9,0.16) -- (1.9,2.44) node[midway,right=2pt,fill=white] {$+1$};
  \draw[rust,thick,->] (4.6,2.44) -- (4.6,1.46) node[midway,right=2pt] {$-\tfrac12$};
\end{tikzpicture}
```
