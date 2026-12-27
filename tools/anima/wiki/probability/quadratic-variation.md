+++
order = 6
catalog_order = 456
related = ["brownian-motion", "martingale", "ito-integral", "ito-lemma", "modes-of-convergence-and-limit-theorems", "option-greeks"]
keywords = [
  "协变差", "bracket process", "二次协变差", "可预测二次变差", "quadratic covariation", "predictable quadratic variation",
  "Dambis–Dubins–Schwarz 定理", "Kunita–Watanabe 不等式", "Dambis–Dubins–Schwarz theorem", "Kunita–Watanabe inequality",
]
passages = [
  { url = "/notes/from-binomial-trees-to-brownian-motion/#qv-and-roughness", order = 9 },
  { url = "/learning/stochastic.pdf#page=102", order = 117, example = true },
  { url = "/learning/stochastic.pdf#page=105", order = 118 },
  { url = "/learning/stochastic.pdf#page=106", order = 118 },
  { url = "/learning/stochastic.pdf#page=107", order = 118 },
  { url = "/learning/stochastic.pdf#page=122", order = 124, example = true },
]

[[sources]]
collection = "notes"
url = "/learning/stochastic.pdf#page=102"
zh = "随机过程与金融市场 PDF · 二叉树上的增量平方和"
en = "Stochastic Processes and Financial Markets PDF · Squared increments on a binomial tree"

[[sources]]
collection = "notes"
url = "/learning/stochastic.pdf#page=105"
zh = "随机过程与金融市场 PDF · 定义 4.3、4.4（二次变差与协变差）"
en = "Stochastic Processes and Financial Markets PDF · Definitions 4.3 and 4.4 (quadratic variation and covariation)"

[[sources]]
collection = "notes"
url = "/learning/stochastic.pdf#page=106"
zh = "随机过程与金融市场 PDF · 命题 4.5、定理 4.6（有限变差与 Brown 运动）"
en = "Stochastic Processes and Financial Markets PDF · Proposition 4.5 and Theorem 4.6 (finite variation and Brownian motion)"

[[sources]]
collection = "notes"
url = "/learning/stochastic.pdf#page=107"
zh = "随机过程与金融市场 PDF · 定理 4.9（连续半鞅）"
en = "Stochastic Processes and Financial Markets PDF · Theorem 4.9 (continuous semimartingales)"

[[sources]]
collection = "notes"
url = "/learning/stochastic.pdf#page=122"
zh = "随机过程与金融市场 PDF · 图 4.9（补偿 Poisson 鞅的两种二次变差）"
en = "Stochastic Processes and Financial Markets PDF · Figure 4.9 (the two brackets of a compensated Poisson martingale)"

[[sources]]
collection = "notes"
url = "/zh/notes/from-binomial-trees-to-brownian-motion/#qv-and-roughness"
url_en = "/en/notes/from-binomial-trees-to-brownian-motion/#qv-and-roughness"
zh = "从二叉树到 Brown 运动 · 二次变差与样本路径的粗糙性"
en = "From Binomial Trees to Brownian Motion · Quadratic variation and sample-path roughness"

[[references]]
author = "Timo Seppäläinen"
title = "Basics of Stochastic Analysis"
url = "https://people.math.wisc.edu/~tseppalainen/courses/735/notes2014.pdf"
lang = "en"
locators = [{ locator = "Corollary 3.32", page = 109 }, { locator = "Theorem 3.33", page = 111 }]

[[references]]
author = "Andreas Eberle"
title = "Stochastic Analysis"
url = "https://wt.iam.uni-bonn.de/fileadmin/WT/Inhalt/people/Andreas_Eberle/StoAn_19/StochasticAnalysis2019.pdf"
lang = "en"
locators = [{ locator = "Chapter 6, Definition 6.17 and covariation", page = 124 }]

[[references]]
author = "Michael R. Tehranchi"
title = "Stochastic Calculus"
url = "https://www.statslab.cam.ac.uk/~mrt31/StoCal/notes.pdf"
lang = "en"
locators = [{ locator = "Characterisation of quadratic variation", page = 38 }, { locator = "Kunita–Watanabe inequality", page = 49 }, { locator = "Dambis, Dubins–Schwarz theorem", page = 57 }]

[[references]]
author = "BBVA Corporate & Investment Banking"
title = "Equity Derivatives Flow Products"
url = "https://www.bbvacib.com/wp-content/uploads/2024/07/Equity-Derivatives-Flow-Products_ENG_Jul2024.pdf"
lang = "en"
locators = [{ locator = "§7.1 Long Variance Swap", page = 24 }]
+++

# 二次变差

向前走一步，再退回原处。两次位移相加恰好抵消，平方后再加却得到一个正数。如果把一段时间分得越来越细，各段位移的平方和会怎样变化？我们要找的**二次变差**就是这个和的极限。

在逼近 [[brownian-motion|Brown 运动]]的二叉树上，把单位时间等分成 $n$ 段，每步以相同的概率向上或向下走 $1/\sqrt n$，各步相互独立。无论走哪条路，在这 $n$ 段上算出的平方和都是 $1$。

先取一条四步游走，把相邻的位置连成折线。现在把每段时间再分成四等份。我们可以沿原来的折线取值，也可以在十六步的树上另走一条路。

![黑点依次位于高度零、二分之一、零、负二分之一和零。绿线把相邻黑点直接相连，每段的三个空心点把它四等分。红线经过相同的黑点，每小步上升或下降四分之一。](#fig-walk)
*绿线上的空心点是新加的观测点。为便于比较，图中特意选了一条经过原来五个黑点的十六步游走，用红线画出。*

沿绿线取值，每小段的位移大小只有 $1/8$，平方和降为 $16(1/8)^2=1/4$。沿红线走，每步的位移大小是 $1/4$，平方和仍是 $1$。

两条路径在原来的五个时刻取值相同，但红线来自另一次游走。求二次变差时，我们固定过程，只加细时间分割。例如，把绿线原来的四段各等分成 $k$ 份，平方和就是 $1/k$，极限为零。要算 Brown 运动本身的二次变差，还得考察它在短时间内的增量。

## 定义

::: definition [二次变差] {#def-quadratic-variation}
在概率空间 $(\Omega,\mathcal F,P)$ 上给定满足通常条件的[[filtration-and-stopping-time|滤流]]（也称滤过）$(\mathcal F_t)_{t\ge0}$。设实值适应过程 $X$ 的路径右连续且有左极限。

取有限区间 $[0,T]$ 的确定性分割 $\pi$，分点为 $0=t_0<\cdots<t_m=T$，记最大步长为 $|\pi|$。若 $t$ 落在某一段内，计算截至 $t$ 的增量平方和时，这一段只算到 $t$。对 $0\le t\le T$，令

$$
\begin{aligned}
\delta_j^t X&=X_{t\wedge t_{j+1}}-X_{t\wedge t_j},\\
Q_t^\pi(X)&=\sum_{j=0}^{m-1}(\delta_j^t X)^2.
\end{aligned}
$$

若存在从零出发、路径右连续的适应递增过程 $A$，使得对每个 $T>0$ 和 $[0,T]$ 上任意一列满足 $|\pi_n|\to0$ 的确定性分割 $\pi_n$，都有

$$
\sup_{0\le t\le T}|Q_t^{\pi_n}(X)-A_t|
  \xrightarrow{\;P\;}0,
$$

则称 $A$ 为 $X$ 的**二次变差**，记作 $[X]$。这种收敛称为在有限区间上一致依概率收敛。
:::

::: definition [协变差] {#def-quadratic-covariation}
设 $X,Y$ 是同一概率空间上的实值过程。若 $X,Y,X+Y,X-Y$ 的二次变差都存在，则称

$$
[X,Y]=\tfrac14\bigl([X+Y]-[X-Y]\bigr)
$$

为 $X$ 与 $Y$ 的**协变差**，也称二次协变差。
:::

::: definition [可预测二次变差] {#def-predictable-quadratic-variation}
给定满足通常条件的滤流（也称滤过）。设 $M$ 是关于这个滤流的局部平方可积鞅，从零出发，路径右连续且有左极限。局部平方可积是指存在一列几乎必然递增到无穷的停时，使 $M$ 在每个停时处停止后都成为平方可积鞅。

设 $A$ 是从零出发的右连续可预测递增过程。这里的可预测是指关于所有左连续适应过程生成的 $\sigma$-代数可测。若 $M^2-A$ 是局部鞅，就称 $A$ 为 $M$ 的**可预测二次变差**，记作 $\langle M\rangle$。
:::

## 例子

**连续有限变差过程与跳跃.** 图中的绿线原有四段，每段的位移大小都是 $1/2$，所以总变差为 $2$。一般地，设连续过程 $A$ 在 $[0,T]$ 上的总变差 $V_T(A)$ 有限。记路径的连续模为

$$
\omega_A(h)=\sup_{\substack{s,t\in[0,T]\\ |s-t|\le h}}|A_t-A_s|.
$$

对每一段，把增量的平方写成两个绝对值的乘积。第一个因子不超过 $\omega_A(|\pi|)$，各段的第二个因子之和不超过总变差。因此

$$
\sup_{t\le T}Q_t^\pi(A)
\le \omega_A(|\pi|)\,V_T(A).
$$

由路径的一致连续性，右端在 $|\pi|\to0$ 时趋于零，故 $[A]=0$。

再看一条有跳跃的路径。设 $A$ 仅在时刻 $u>0$ 有一次大小为 $a$ 的跳跃，其余时间保持不变。它的总变差仍然有限。只要 $t\ge u$，无论分割多细，总有一段计入整个跳幅。于是 $[A]_t=a^2\mathbf1_{\{t\ge u\}}$。

**Brown 运动.** 设 $W$ 是关于 $(\mathcal F_t)$ 的标准 Brown 运动。固定 $t>0$，把分割截到 $t$，记各段时长为 $h_j$。各段的增量相互独立，第 $j$ 个增量服从 $\mathcal N(0,h_j)$。这个增量的二阶矩和四阶矩分别是 $h_j$ 和 $3h_j^2$，所以增量平方的方差是 $2h_j^2$。由独立性可得

$$
\begin{aligned}
\mathbb E Q_t^\pi(W)&=t,\\
\operatorname{Var}(Q_t^\pi(W))
&=2\sum_j h_j^2\le 2t|\pi|.
\end{aligned}
$$

因此对每个固定的 $t$，$Q_t^\pi(W)$ 在 $L^2$ 中收敛到 $t$。要得到定义所要求的一致依概率收敛，先估计各分点上的最大误差，再用路径连续性控制最后一段只算到 $t$ 时的误差。由此得到 $[W]_t=t$，详细估计见补充。

若分割列还满足 $\sum_n|\pi_n|<\infty$，则对每个固定的 $t$ 和每个 $\varepsilon>0$，由 Chebyshev 不等式可知，误差绝对值超过 $\varepsilon$ 的概率之和有限。由第一 [[independence-and-borel-cantelli|Borel–Cantelli 引理]]，$Q_t^{\pi_n}(W)$ 几乎必然收敛到 $t$。

例如，逐次把每段对半分就满足这个条件。沿这列分割，若一条连续路径在 $[0,t]$ 上的总变差有限，平方和就只能趋于零。由于 $t>0$，可见 $W$ 在 $[0,t]$ 上的总变差几乎必然无穷。

**协变差与协方差.** 给 $W$ 加上它的时间积分，令

$$
Y_t=W_t+\int_0^t W_s\,\mathrm ds.
$$

这项时间积分的路径连续且在每个有限区间上都有有限变差。由连续半鞅分解中的交叉项估计，它与 $W$ 的协变差为零，所以 $[W,Y]_t=[W]_t=t$。

再看固定时刻的两个随机变量 $W_t$ 和 $Y_t$。它们的均值都是零，所以协方差等于乘积的期望。对 $0\le s\le t$ 有 $\mathbb E[W_tW_s]=s$ 且 $\mathbb E|W_tW_s|\le t$，因而可以交换积分与期望，得到

$$
\begin{aligned}
\operatorname{Cov}(W_t,Y_t)
&= t+\int_0^t s\,\mathrm ds\\
&=t+\tfrac12 t^2.
\end{aligned}
$$

**补偿 Poisson 鞅.** 对有跳跃的局部平方可积鞅 $M$，$[M]$ 与 $\langle M\rangle$ 可以不同。设 $N$ 是强度 $\lambda>0$ 的 Poisson 过程，$(\mathcal F_t)$ 为其自然滤流的通常增广。令 $M_t=N_t-\lambda t$。

$M$ 每次跳跃的大小都是 $1$。在有限区间 $[0,T]$ 内，几乎必然只有有限次跳跃。分割足够细时，每段至多有一次跳跃。展开增量的平方后，跳幅的平方和为 $N_t$，其余两项满足

$$
\begin{aligned}
\sup_{t\le T}|Q_t^\pi(M)-N_t|
&\le 2\lambda|\pi|N_T\\
&\quad+\lambda^2T|\pi|.
\end{aligned}
$$

其中第一项估计跳跃与漂移的交叉项，第二项估计漂移的增量平方和。由此可得 $[M]_t=N_t$。

再看 $\langle M\rangle$。对 $s<t$，给定 $\mathcal F_s$，增量 $M_t-M_s$ 的条件均值为零，条件方差为 $\lambda(t-s)$。展开 $M_t^2$ 可得

$$
\mathbb E[M_t^2\mid\mathcal F_s]
=M_s^2+\lambda(t-s).
$$

所以 $(M_t^2-\lambda t)_{t\ge0}$ 是鞅，$\langle M\rangle_t=\lambda t$。在相邻两次跳跃之间，$[M]$ 记录的实际跳数不变，$\langle M\rangle$ 对应的期望跳数仍在增加。

## 性质

**半鞅的二次变差.** 设 $X$ 是半鞅，即 $X$ 可分解为局部鞅与适应的有限变差过程之和，两者的路径都右连续且有左极限。这样的 $X$ 总有二次变差，且在不可区分的意义下唯一。对每一段用平方差公式，再求和可得

$$
Q_t^\pi(X)
=X_t^2-X_0^2-2\sum_j X_{t_j}\delta_j^t X.
$$

右边的和用各段左端点的值作系数。由半鞅随机积分的逼近定理，当 $|\pi|\to0$ 时，这个和在有限区间上一致依概率收敛到随机积分，其被积过程为 $X$ 的左极限 $X_{s-}$。于是

$$
[X]_t=X_t^2-X_0^2-2\int_0^t X_{s-}\,\mathrm dX_s.
$$

右端给出了一个右连续的极限过程。要说明它递增，先固定两个有理时刻，再选取一列分割，使每个分割都包含这两个时刻，且最大步长趋于零。较晚时刻的平方和只多出若干非负项。取极限后，不等式对这两个时刻几乎必然成立。有理数对只有可数多个，因而在同一个满概率事件上，所有有理时刻都满足上述单调性。由右连续性，结论对所有时刻成立。

在跳跃时刻 $s$，记 $\Delta X_s=X_s-X_{s-}$。积分的跳幅为 $X_{s-}\Delta X_s$，故

$$
\begin{aligned}
\Delta[X]_s
&=X_s^2-X_{s-}^2-2X_{s-}\Delta X_s\\
&=(\Delta X_s)^2.
\end{aligned}
$$

**连续局部鞅的二次变差.** 设 $M$ 是从零出发的连续[[martingale|局部鞅]]。在所有从零出发的连续适应递增过程 $A$ 中，恰有一个使 $M^2-A$ 为局部鞅，就是 $[M]$。

由跳幅公式可知，$M$ 连续时 $[M]$ 也连续。在半鞅二次变差的积分表示中取 $X=M$，其中的随机积分是局部鞅，因而 $M^2-[M]$ 也是局部鞅。

要证明唯一性，先看 $M$ 本身在每个有限区间上都有有限变差的情形。此时 $[M]=0$，所以 $M^2$ 是从零出发的非负局部鞅。局部化后取期望可知，对每个固定的 $t$，$M_t$ 几乎必然为零。先对所有非负有理时刻取共同的满概率事件，再用路径连续性，就得到 $M$ 几乎必然恒为零。

若有两个这样的 $A$，两者之差正是从零出发的连续有限变差局部鞅，因而几乎必然恒为零。

**两种二次变差.** 对从零出发的局部平方可积鞅 $M$，怎样构造 $\langle M\rangle$？设 $L$ 是局部化后得到的平方可积鞅。对取值于 $[0,T]$ 的任意停时 $\tau$，由可选抽样定理和条件 Jensen 不等式可得

$$
L_\tau^2\le \mathbb E[L_T^2\mid\mathcal F_\tau].
$$

右边随 $\tau$ 变化构成一致可积族，所以平方过程 $(L_t^2)_{0\le t\le T}$ 属于 $(D)$ 类。对这个下鞅作 Doob–Meyer 分解。由分解的唯一性，各次局部化得到的可预测递增项在共同的停止区间上一致，因而可以接成一个过程 $\langle M\rangle$。

若 $M$ 是从零出发的连续局部鞅，在 $\tau_n=\inf\{t:|M_t|\ge n\}\wedge n$ 处停止就得到有界鞅，故 $M$ 局部平方可积。此时 $[M]$ 连续且适应，因而可预测，所以 $[M]=\langle M\rangle$。

**连续半鞅的分解.** 设 $X=X_0+M+A$，其中 $M$ 是连续局部鞅，$A$ 是连续有限变差过程。展开增量的平方后，用 Cauchy–Schwarz 不等式估计增量乘积之和，得到

$$
\left|\sum_j\delta_j^t M\,\delta_j^t A\right|
\le\sqrt{Q_t^\pi(M)Q_t^\pi(A)}.
$$

在每个有限区间上，$Q^\pi(M)$ 一致依概率收敛到 $[M]$，$Q^\pi(A)$ 一致趋于零，所以交叉项也一致依概率趋于零。这就证明了 $[X]=[M]$。同样写出 $Y=Y_0+N+C$，对 $X+Y$ 和 $X-Y$ 分别应用这一结论，就得到 $[X,Y]=[M,N]$。

**定理（Dambis–Dubins–Schwarz）.** 设连续局部鞅 $M$ 从零出发，且 $[M]_t$ 在 $t\to\infty$ 时几乎必然趋于无穷。用累计二次变差计时，令

$$
\tau_u=\inf\{t\ge0:[M]_t>u\},
\qquad B_u=M_{\tau_u}.
$$

则 $B$ 关于滤流 $(\mathcal F_{\tau_u})_{u\ge0}$ 是标准 Brown 运动，而且几乎必然对所有 $t\ge0$ 都有 $M_t=B_{[M]_t}$。在 $[M]$ 保持不变的区间上，$M$ 也保持不变，所以取这个区间的右端点不会改变 $M$ 的值。

**等价测度.** 设 $Q\sim P$。由相互绝对连续性，若一列事件在一个测度下的概率趋于零，那么在另一个测度下也趋于零。对 $\varepsilon>0$，取事件

$$
\left\{\sup_{0\le t\le T}|Q_t^{\pi_n}(X)-[X]_t|>\varepsilon\right\}.
$$

若 $[X]$ 是 $X$ 在 $P$ 下的二次变差，这些事件在 $P$ 下的概率趋于零，在 $Q$ 下也一样。所以换成等价测度后，$X$ 的二次变差不变。

## 关联

**Itô 积分与二阶项.** 设 $M$ 为从零出发的连续局部鞅，$H$ 可预测，且 $\int_0^T H_s^2\,\mathrm d[M]_s$ 几乎必然有限。考虑 [[ito-integral|Itô 积分]] $I_t=\int_0^t H_s\,\mathrm dM_s$。

先看简单可预测过程 $H$。在 $H$ 取常值 $h$ 的一段上，$I$ 的增量等于 $M$ 的增量乘以 $h$，所以增量平方和也要乘以 $h^2$。再用简单可预测过程逼近一般的 $H$，必要时作局部化，可得

$$
[I]_t=\int_0^t H_s^2\,\mathrm d[M]_s,
\qquad 0\le t\le T.
$$

若右端的积分在 $t=T$ 时还有有限期望，则由 Itô 等距公式可得

$$
\mathbb E I_T^2=\mathbb E\int_0^T H_s^2\,\mathrm d[M]_s.
$$

对连续半鞅 $X$ 和 $f\in C^2$，[[ito-lemma|Itô 公式]]的二阶项来自 Taylor 展开中的增量平方，取极限得到 $\tfrac12 f''(X_t)\,\mathrm d[X]_t$。

**已实现方差与 Gamma.** 设股价 $S$ 严格为正，在 $[0,T]$ 上满足

$$
\frac{\mathrm dS_t}{S_t}=\mu_t\,\mathrm dt+\sigma_t\,\mathrm dW_t.
$$

这里 $W$ 是标准 Brown 运动，$\mu,\sigma$ 可预测，且 $\int_0^T(|\mu_t|+\sigma_t^2)\,\mathrm dt$ 几乎必然有限。

在观测时刻 $t_j$ 和 $t_{j+1}$ 之间，对数收益率为 $r_j=\log S_{t_{j+1}}-\log S_{t_j}$。对 $\log S$ 用 Itô 公式，所得随机积分的被积过程为 $\sigma$，漂移项的路径有有限变差。因此当 $|\pi|\to0$ 时，

$$
\sum_j r_j^2\xrightarrow{\;P\;}[\log S]_T
=\int_0^T\sigma_s^2\,\mathrm ds.
$$

若换成带跳的对数价格半鞅，除连续局部鞅部分的二次变差外，还要加上 $\sum_{0<s\le T}(\Delta\log S_s)^2$。

实际结算方差互换时，观测日期和年化方法由合约规定。在 BBVA 给出的合约示例中，先用日收益率的平方计算年化已实现方差，再减去约定的执行方差。把差额乘以方差单位数，就得到买方的净结算额。若结果为负，买方向卖方付款。

回到连续模型，设期权价格为 $V(t,S_t)$，$V$ 在考察区间上属于 $C^{1,2}$。如果到期支付函数有折点，就把 $T$ 取在到期日之前。记 [[option-greeks|Gamma]] 为 $\Gamma_t=\partial_{SS}V(t,S_t)$。

在每段的起点 $t_j$，按**股价增量**作 Taylor 展开，二阶项为

$$
\tfrac12\Gamma_{t_j}(S_{t_{j+1}}-S_{t_j})^2.
$$

要把这一项与对数收益率联系起来，可用等式

$$
\mathrm d[S]_t=S_t^2\sigma_t^2\,\mathrm dt
=S_t^2\,\mathrm d[\log S]_t.
$$

因此把各段的二阶项相加并令 $|\pi|\to0$，所得极限为

$$
\tfrac12\int_0^T\Gamma_t\,\mathrm d[S]_t
=\tfrac12\int_0^T\Gamma_t S_t^2\,\mathrm d[\log S]_t.
$$

## 补充

### Brown 运动的增量平方和在整个区间上的收敛

设 $\pi$ 把 $[0,T]$ 分成 $m$ 段。先看分点上的误差 $D_j=Q_{t_j}^\pi(W)-t_j$。给定 $\mathcal F_{t_j}$，$(W_{t_{j+1}}-W_{t_j})^2$ 的条件期望恰好是这一段的时长。因此 $D$ 是平方可积的离散时间鞅。由 Doob 极大不等式和终点的方差估计可得

$$
\mathbb E\max_{j\le m}|D_j|^2
\le4\mathbb E|D_m|^2\le8T|\pi|.
$$

若 $t_j\le t<t_{j+1}$，还要计入从 $t_j$ 到 $t$ 这一小段的误差。它满足

$$
\begin{aligned}
&\left|(W_t-W_{t_j})^2-(t-t_j)\right|\\
&\quad\le\omega_W(|\pi|)^2+|\pi|.
\end{aligned}
$$

由样本路径的一致连续性，这一上界几乎必然趋于零。结合分点上的估计，就得到整个区间上的一致依概率收敛。

### 协变差与 Kunita–Watanabe 不等式

对两个连续半鞅 $X,Y$，逐段应用极化恒等式可得

$$
\begin{aligned}
\sum_j\delta_j^t X\,\delta_j^t Y
&=\tfrac14\bigl(Q_t^\pi(X+Y)-Q_t^\pi(X-Y)\bigr).
\end{aligned}
$$

右端在有限区间上一致依概率收敛到 $[X,Y]_t$。左端对两个过程分别线性，所以协变差是双线性的，且 $[X,X]=[X]$。

记 $|[X,Y]|$ 为协变差过程的总变差。若 $H,K$ 可预测且不等式右端的两个因子几乎必然有限，则几乎必然有

$$
\begin{aligned}
&\int_0^t|H_sK_s|\,\mathrm d|[X,Y]|_s\\
&\quad\le\left(\int_0^t H_s^2\,\mathrm d[X]_s\right)^{1/2}
\\
&\qquad\times\left(\int_0^t K_s^2\,\mathrm d[Y]_s\right)^{1/2}.
\end{aligned}
$$

要估计协变差的总变差，先由双线性得到

$$
\mathrm d[aX+bY]=a^2\,\mathrm d[X]
+2ab\,\mathrm d[X,Y]+b^2\,\mathrm d[Y].
$$

由于有理数对只有可数多个，可以取一个满概率事件，使上式对所有有理数对 $(a,b)$ 同时成立。固定这个事件中的一条路径，令 $\nu=\mathrm d[X]+\mathrm d[Y]$。等式左边是非负测度。取 $(a,b)=(1,\pm1)$，得到 $\nu\pm2\,\mathrm d[X,Y]\ge0$，所以 $\mathrm d[X,Y]$ 对 $\nu$ 绝对连续。

记 $\mathrm d[X],\mathrm d[Y],\mathrm d[X,Y]$ 对 $\nu$ 的密度依次为 $p,q,r$。二次型

$$
a^2p+2ab\,r+b^2q
$$

对每个有理数对都 $\nu$-几乎处处非负。再用一次有理数对的可数性，就可以在同一个 $\nu$-零集之外，把这个结论由连续性推广到所有实数对。因此 $|r|\le\sqrt{pq}$。由于 $\mathrm d|[X,Y]|=|r|\,\mathrm d\nu$，对 $|H|\sqrt p$ 与 $|K|\sqrt q$ 应用 Cauchy–Schwarz 不等式，就得到所求的总变差估计。

# Quadratic variation

Take a step forward and then return to the starting point. The two displacements cancel, but their squares add up to a positive number. What happens to the sum of squared displacements as we divide a time interval into shorter and shorter pieces? The limit we seek is the **quadratic variation**.

On a binomial tree approximating [[brownian-motion|Brownian motion]], divide one unit of time into $n$ equal intervals. Each step moves up or down by $1/\sqrt n$ with equal probability, independently of the other steps. Whichever path we take, the squared increments over these $n$ intervals sum to $1$.

Choose a four-step walk and join successive positions by straight lines. Now divide each time interval into four equal parts. We could sample the same piecewise linear path at the new times, or we could take a new walk on a sixteen-step tree.

![The black dots are at heights zero, one half, zero, minus one half and zero. Three open circles divide each green segment into four equal parts. The red path passes through the same black dots, rising or falling by one quarter at each step.](#fig-walk)
*The open circles mark the new observations on the green path. For comparison, we have chosen a sixteen-step walk in red that visits all five black dots.*

On the green path each new increment has magnitude $1/8$, so the sum falls to $16(1/8)^2=1/4$. The red path has steps of size $1/4$, so its sum is still $1$.

Although the two paths agree at the original five times, the red path comes from a different walk. To compute quadratic variation we keep the process fixed and refine the time partition. Dividing each of the four original green segments into $k$ equal parts gives a sum of $1/k$, which tends to zero. For Brownian motion itself we need to examine its increments over short intervals.

## Definition

::: definition [Quadratic variation] {#def-quadratic-variation}
Let $(\mathcal F_t)_{t\ge0}$ be a [[filtration-and-stopping-time|filtration]] satisfying the usual conditions on a probability space $(\Omega,\mathcal F,P)$. Let $X$ be a real-valued adapted process with paths that are right-continuous with left limits.

Take a deterministic partition $\pi$ of $[0,T]$ with points $0=t_0<\cdots<t_m=T$. Write $|\pi|$ for the length of the longest subinterval. If $t$ falls inside a subinterval, count only the part up to $t$ when summing the squared increments. For $0\le t\le T$, set

$$
\begin{aligned}
\delta_j^t X&=X_{t\wedge t_{j+1}}-X_{t\wedge t_j},\\
Q_t^\pi(X)&=\sum_{j=0}^{m-1}(\delta_j^t X)^2.
\end{aligned}
$$

Suppose there is a right-continuous, adapted, nondecreasing process $A$ starting at zero such that for every $T>0$ and every sequence of deterministic partitions $\pi_n$ of $[0,T]$ with $|\pi_n|\to0$,

$$
\sup_{0\le t\le T}|Q_t^{\pi_n}(X)-A_t|
  \xrightarrow{\;P\;}0.
$$

Then $A$ is the **quadratic variation** of $X$, written $[X]$. This mode of convergence is called uniform convergence in probability on compact time intervals.
:::

::: definition [Quadratic covariation] {#def-quadratic-covariation}
Let $X,Y$ be real-valued processes on the same probability space. If $X,Y,X+Y,X-Y$ all have quadratic variation, the **quadratic covariation** of $X$ and $Y$ is

$$
[X,Y]=\tfrac14\bigl([X+Y]-[X-Y]\bigr).
$$
:::

::: definition [Predictable quadratic variation] {#def-predictable-quadratic-variation}
Fix a filtration satisfying the usual conditions. Let $M$ be a locally square-integrable martingale starting at zero, with paths that are right-continuous with left limits. Local square integrability means that there are stopping times increasing almost surely to infinity such that stopping $M$ at each of them gives a square-integrable martingale.

Let $A$ be a right-continuous, predictable, nondecreasing process starting at zero. Here predictability means measurability with respect to the $\sigma$-algebra generated by all left-continuous adapted processes. If $M^2-A$ is a local martingale, we call $A$ the **predictable quadratic variation** of $M$ and write it as $\langle M\rangle$.
:::

## Examples

**Finite variation and jumps.** The green path changes by $1/2$ in absolute value on each of its four segments, so its total variation is $2$. More generally, let $A$ be continuous with finite total variation $V_T(A)$ on $[0,T]$. Its modulus of continuity is

$$
\omega_A(h)=\sup_{\substack{s,t\in[0,T]\\ |s-t|\le h}}|A_t-A_s|.
$$

Each squared increment is the product of two absolute increments. Bound the first factor by $\omega_A(|\pi|)$ and sum the second factors to obtain

$$
\sup_{t\le T}Q_t^\pi(A)
\le \omega_A(|\pi|)\,V_T(A).
$$

By uniform continuity the bound tends to zero as $|\pi|\to0$, so $[A]=0$.

Now suppose $A$ is constant except for a single jump of size $a$ at time $u>0$. It still has finite variation. Once $t\ge u$, one interval always captures the entire jump, however fine the partition. Thus $[A]_t=a^2\mathbf1_{\{t\ge u\}}$.

**Brownian motion.** Fix $t>0$ and truncate the partition at $t$. Write $h_j$ for the resulting interval lengths. Let $W$ be a standard Brownian motion with respect to $(\mathcal F_t)$. Its increments over these intervals are independent, and the $j$th increment has distribution $\mathcal N(0,h_j)$. Its second and fourth moments are $h_j$ and $3h_j^2$, so the variance of its square is $2h_j^2$. Independence gives

$$
\begin{aligned}
\mathbb E Q_t^\pi(W)&=t,\\
\operatorname{Var}(Q_t^\pi(W))
&=2\sum_j h_j^2\le 2t|\pi|.
\end{aligned}
$$

Thus for each fixed $t$, $Q_t^\pi(W)$ converges to $t$ in $L^2$. To get uniform convergence in probability as required by the definition, we first bound the largest error at the partition points, then use path continuity on the last partial interval. The estimates in the supplement show that $[W]_t=t$.

Suppose in addition that $\sum_n|\pi_n|<\infty$. For any $\varepsilon>0$, Chebyshev’s inequality shows that the probabilities of an absolute error greater than $\varepsilon$ are summable. By the first [[independence-and-borel-cantelli|Borel–Cantelli lemma]], the sums at a fixed time converge almost surely to $t$.

Repeated bisection gives one such sequence of partitions. Along this sequence the sums would tend to zero on any continuous path of finite variation. Since $t>0$, Brownian motion almost surely has infinite total variation on $[0,t]$.

**Covariation and covariance.** Add the time integral of $W$ to $W$ itself and set

$$
Y_t=W_t+\int_0^t W_s\,\mathrm ds.
$$

The time integral has continuous paths of finite variation on compact intervals. By the cross-term estimate for continuous semimartingales, its covariation with $W$ vanishes. Thus $[W,Y]_t=[W]_t=t$.

Now consider the covariance of the two random variables $W_t$ and $Y_t$ at a fixed time. Both have mean zero, so their covariance is the expectation of their product. For $0\le s\le t$ we have $\mathbb E[W_tW_s]=s$ and $\mathbb E|W_tW_s|\le t$, so we can interchange integration and expectation to get

$$
\begin{aligned}
\operatorname{Cov}(W_t,Y_t)
&= t+\int_0^t s\,\mathrm ds\\
&=t+\tfrac12 t^2.
\end{aligned}
$$

**Compensated Poisson martingale.** For a locally square-integrable martingale $M$ with jumps, $[M]$ and $\langle M\rangle$ can differ. Let $N$ be a Poisson process of rate $\lambda>0$ and $(\mathcal F_t)$ the usual augmentation of its natural filtration. Set $M_t=N_t-\lambda t$.

Each jump of $M$ has size $1$. On $[0,T]$ there are almost surely only finitely many jumps. Once the partition is fine enough, each subinterval contains at most one. On expanding the squares, the squared jumps sum to $N_t$ and the remaining terms satisfy

$$
\begin{aligned}
\sup_{t\le T}|Q_t^\pi(M)-N_t|
&\le 2\lambda|\pi|N_T\\
&\quad+\lambda^2T|\pi|.
\end{aligned}
$$

The first term bounds the cross terms between jumps and drift, and the second bounds the sum of squared drift increments. Thus $[M]_t=N_t$.

To find $\langle M\rangle$, fix $s<t$. Given $\mathcal F_s$, the increment $M_t-M_s$ has conditional mean zero and conditional variance $\lambda(t-s)$. Expanding $M_t^2$ gives

$$
\mathbb E[M_t^2\mid\mathcal F_s]
=M_s^2+\lambda(t-s).
$$

Thus $(M_t^2-\lambda t)_{t\ge0}$ is a martingale and $\langle M\rangle_t=\lambda t$. Between jumps the actual count $[M]$ stays constant while the expected count $\langle M\rangle$ continues to grow.

## Properties

**Quadratic variation of a semimartingale.** A semimartingale $X$ is the sum of a local martingale and an adapted process of finite variation, both with right-continuous paths and left limits. Its quadratic variation exists and is unique up to indistinguishability. Taking differences of squares interval by interval gives

$$
Q_t^\pi(X)
=X_t^2-X_0^2-2\sum_j X_{t_j}\delta_j^t X.
$$

As $|\pi|\to0$, the sum on the right converges to the stochastic integral of the left limits $X_{s-}$ against $X$. By the approximation theorem for semimartingale integrals, convergence is uniform in probability on compact intervals. Hence

$$
[X]_t=X_t^2-X_0^2-2\int_0^t X_{s-}\,\mathrm dX_s.
$$

The right-hand side defines a right-continuous process. To see why it is nondecreasing, fix two rational times and choose a sequence of partitions containing both times, with mesh tending to zero. At the later time the sum includes only additional nonnegative terms. Passing to the limit gives the inequality almost surely for this pair. There are only countably many rational pairs, so the inequality holds for all of them on a single event of probability one. Right continuity extends it to all times.

At a jump time $s$, write $\Delta X_s=X_s-X_{s-}$. The integral jumps by $X_{s-}\Delta X_s$, giving

$$
\begin{aligned}
\Delta[X]_s
&=X_s^2-X_{s-}^2-2X_{s-}\Delta X_s\\
&=(\Delta X_s)^2.
\end{aligned}
$$

**Quadratic variation of a continuous local martingale.** Let $M$ be a continuous [[martingale|local martingale]] starting at zero. Then $[M]$ is the unique continuous, adapted, nondecreasing process $A$ starting at zero for which $M^2-A$ is a local martingale.

The jump formula shows that $[M]$ is continuous when $M$ is continuous. When $X=M$, the stochastic integral in the formula for $[X]$ is a local martingale, so $M^2-[M]$ is a local martingale.

For uniqueness, first suppose that $M$ itself has finite variation on every compact interval. Then $[M]=0$, so $M^2$ is a nonnegative local martingale starting at zero. After localization, taking expectations shows that $M$ vanishes almost surely at each fixed time. It therefore vanishes at all nonnegative rational times on a single event of probability one, and by continuity at all times on that event.

The difference of two candidates for $A$ is just such a continuous local martingale of finite variation starting at zero, so it vanishes.

**The two brackets.** How do we construct $\langle M\rangle$ for a locally square-integrable martingale $M$ starting at zero? Let $L$ be one of the square-integrable martingales obtained by localization. For any stopping time $\tau$ taking values in $[0,T]$, optional sampling and conditional Jensen’s inequality give

$$
L_\tau^2\le \mathbb E[L_T^2\mid\mathcal F_\tau].
$$

The right-hand sides form a uniformly integrable family as $\tau$ varies, so the squared process $(L_t^2)_{0\le t\le T}$ is of class $(D)$. Apply the Doob–Meyer decomposition to this submartingale. By uniqueness, the predictable increasing parts agree on overlapping stopped intervals and hence determine $\langle M\rangle$.

For a continuous local martingale $M$ starting at zero, stopping at $\tau_n=\inf\{t:|M_t|\ge n\}\wedge n$ gives a bounded martingale, so $M$ is locally square-integrable. In this case $[M]$ is continuous and adapted, hence predictable, so $[M]=\langle M\rangle$.

**Continuous semimartingales.** Write $X=X_0+M+A$, where $M$ is a continuous local martingale and $A$ is continuous and of finite variation. To control the cross term in the expansion of the squared increments, use Cauchy–Schwarz to obtain

$$
\left|\sum_j\delta_j^t M\,\delta_j^t A\right|
\le\sqrt{Q_t^\pi(M)Q_t^\pi(A)}.
$$

On each compact interval $Q^\pi(M)$ converges uniformly in probability to $[M]$, while $Q^\pi(A)$ converges uniformly to zero. The cross term therefore converges uniformly in probability to zero, giving $[X]=[M]$. Write $Y=Y_0+N+C$ in the same way. Applying this result to $X+Y$ and $X-Y$ gives $[X,Y]=[M,N]$.

**Dambis–Dubins–Schwarz theorem.** Let $M$ be a continuous local martingale starting at zero, and suppose $[M]_t\to\infty$ almost surely as $t\to\infty$. To measure time by accumulated quadratic variation, set

$$
\tau_u=\inf\{t\ge0:[M]_t>u\},
\qquad B_u=M_{\tau_u}.
$$

Then $B$ is a standard Brownian motion in the filtration $(\mathcal F_{\tau_u})_{u\ge0}$ and almost surely $M_t=B_{[M]_t}$ for all $t\ge0$. On intervals where $[M]$ is constant, $M$ is constant too, so choosing the right endpoint leaves its value unchanged.

**Equivalent measures.** If $Q\sim P$, mutual absolute continuity implies that a sequence of events whose probabilities tend to zero under one measure has the same property under the other. For $\varepsilon>0$, consider the events

$$
\left\{\sup_{0\le t\le T}|Q_t^{\pi_n}(X)-[X]_t|>\varepsilon\right\}.
$$

If $[X]$ is the quadratic variation of $X$ under $P$, the probabilities of these events tend to zero under $P$, hence also under $Q$. Thus $X$ has the same quadratic variation under both measures.

## Connections

**Itô integrals and second-order terms.** Let $M$ be a continuous local martingale starting at zero and $H$ a predictable process with $\int_0^T H_s^2\,\mathrm d[M]_s<\infty$ almost surely. Consider the [[ito-integral|Itô integral]] $I_t=\int_0^t H_s\,\mathrm dM_s$.

First suppose $H$ is a simple predictable process. On an interval where $H$ has constant value $h$, an increment of $I$ is $h$ times the corresponding increment of $M$. The squared increments therefore acquire a factor of $h^2$. For general $H$, approximation by simple predictable processes and localization yield

$$
[I]_t=\int_0^t H_s^2\,\mathrm d[M]_s,
\qquad 0\le t\le T.
$$

If the right-hand side at $T$ also has finite expectation, the Itô isometry gives

$$
\mathbb E I_T^2=\mathbb E\int_0^T H_s^2\,\mathrm d[M]_s.
$$

For a continuous semimartingale $X$ and $f\in C^2$, the squared increments in the second-order Taylor term give rise to the correction $\tfrac12 f''(X_t)\,\mathrm d[X]_t$ in [[ito-lemma|Itô's formula]].

**Realized variance and gamma.** Suppose a strictly positive stock price $S$ satisfies

$$
\frac{\mathrm dS_t}{S_t}=\mu_t\,\mathrm dt+\sigma_t\,\mathrm dW_t
$$

on $[0,T]$, where $W$ is standard Brownian motion, $\mu,\sigma$ are predictable and $\int_0^T(|\mu_t|+\sigma_t^2)\,\mathrm dt<\infty$ almost surely.

The log return between observation times $t_j$ and $t_{j+1}$ is $r_j=\log S_{t_{j+1}}-\log S_{t_j}$. By Itô’s formula, the stochastic integral in $\log S$ has integrand $\sigma$ and the drift term has finite variation. Hence as $|\pi|\to0$,

$$
\sum_j r_j^2\xrightarrow{\;P\;}[\log S]_T
=\int_0^T\sigma_s^2\,\mathrm ds.
$$

If the log price is a semimartingale with jumps, its quadratic variation at $T$ is that of its continuous local martingale part plus $\sum_{0<s\le T}(\Delta\log S_s)^2$.

In a variance swap the contract specifies the observation dates and the annualization rule. In BBVA’s example, realized variance is calculated from squared daily returns and annualized. The buyer’s net payoff is the annualized realized variance less the variance strike, all multiplied by the number of variance units. If realized variance falls short of the strike, the buyer pays the seller.

Return to the continuous model and consider an option with price $V(t,S_t)$, where $V$ is of class $C^{1,2}$ over the interval in question. If the payoff has a kink at maturity, take $T$ strictly before maturity. Write $\Gamma_t=\partial_{SS}V(t,S_t)$ for [[option-greeks|gamma]].

Expand the option price in powers of the **stock price increment** from the start of each interval. The second-order term is

$$
\tfrac12\Gamma_{t_j}(S_{t_{j+1}}-S_{t_j})^2.
$$

To relate this term to log returns, use the identity

$$
\mathrm d[S]_t=S_t^2\sigma_t^2\,\mathrm dt
=S_t^2\,\mathrm d[\log S]_t.
$$

Summing the second-order terms and letting $|\pi|\to0$ gives

$$
\tfrac12\int_0^T\Gamma_t\,\mathrm d[S]_t
=\tfrac12\int_0^T\Gamma_t S_t^2\,\mathrm d[\log S]_t.
$$

## Supplements

### Squared Brownian increments over the whole interval

Let $\pi$ divide $[0,T]$ into $m$ subintervals. At the partition points the errors are $D_j=Q_{t_j}^\pi(W)-t_j$. Given $\mathcal F_{t_j}$, the conditional mean of $(W_{t_{j+1}}-W_{t_j})^2$ is the length of the next interval. Thus $D$ is a square-integrable discrete-time martingale. Doob’s maximal inequality and the variance bound at $T$ give

$$
\mathbb E\max_{j\le m}|D_j|^2
\le4\mathbb E|D_m|^2\le8T|\pi|.
$$

For $t_j\le t<t_{j+1}$ we must also account for the error on the partial interval from $t_j$ to $t$. It satisfies

$$
\begin{aligned}
&\left|(W_t-W_{t_j})^2-(t-t_j)\right|\\
&\quad\le\omega_W(|\pi|)^2+|\pi|.
\end{aligned}
$$

By uniform continuity of the paths, this bound tends to zero almost surely. Together the two estimates give uniform convergence in probability on the whole interval.

### Covariation and the Kunita–Watanabe inequality

For continuous semimartingales $X,Y$, polarizing each squared increment gives

$$
\begin{aligned}
\sum_j\delta_j^t X\,\delta_j^t Y
&=\tfrac14\bigl(Q_t^\pi(X+Y)-Q_t^\pi(X-Y)\bigr).
\end{aligned}
$$

The right-hand side converges uniformly in probability on compact intervals to $[X,Y]_t$. The left-hand side is linear in each process, so covariation is bilinear. Also, $[X,X]=[X]$.

Write $|[X,Y]|$ for the total variation of the covariation process. If $H,K$ are predictable and both factors on the right are almost surely finite, then almost surely

$$
\begin{aligned}
&\int_0^t|H_sK_s|\,\mathrm d|[X,Y]|_s\\
&\quad\le\left(\int_0^t H_s^2\,\mathrm d[X]_s\right)^{1/2}
\\
&\qquad\times\left(\int_0^t K_s^2\,\mathrm d[Y]_s\right)^{1/2}.
\end{aligned}
$$

To estimate the total variation of the covariation process, we use bilinearity to write

$$
\mathrm d[aX+bY]=a^2\,\mathrm d[X]
+2ab\,\mathrm d[X,Y]+b^2\,\mathrm d[Y].
$$

Since there are only countably many rational pairs $(a,b)$, we can choose a single event of probability one on which the identity holds for all of them. Fix a path in this event and set $\nu=\mathrm d[X]+\mathrm d[Y]$. The left-hand side is a nonnegative measure. Taking $(a,b)=(1,\pm1)$ gives $\nu\pm2\,\mathrm d[X,Y]\ge0$, so $\mathrm d[X,Y]$ is absolutely continuous with respect to $\nu$.

Let $p,q,r$ be the respective densities of $\mathrm d[X],\mathrm d[Y],\mathrm d[X,Y]$ with respect to $\nu$. For each rational pair, the quadratic form

$$
a^2p+2ab\,r+b^2q
$$

is nonnegative $\nu$-almost everywhere. Again by countability, a single $\nu$-null set suffices for all rational pairs. Outside this set, continuity extends the inequality to all real pairs, so $|r|\le\sqrt{pq}$. Since $\mathrm d|[X,Y]|=|r|\,\mathrm d\nu$, applying Cauchy–Schwarz to $|H|\sqrt p$ and $|K|\sqrt q$ gives the claimed bound.

# 图源 / Figure sources

```tikz fig-walk
\begin{tikzpicture}[x=.42cm,y=.58cm,>=Stealth,line cap=round,line join=round,every node/.style={font=\small}]
  \definecolor{sea}{HTML}{12604E}
  \definecolor{rust}{HTML}{993A21}
  \foreach \x in {4,8,12,16} \draw[black!34,densely dotted] (\x,-2.65) -- (\x,3.25);
  \foreach \y in {-2,2} \draw[black!26,densely dotted] (0,\y) -- (16,\y);
  \draw[->,black!52] (0,0) -- (17.05,0) node[right,text=black] {$t$};
  \draw[->,black!52] (0,-2.65) -- (0,3.45);
  \foreach \y/\v in {2/{1/2},0/0,-2/{-1/2}} \node[left] at (0,\y) {$\v$};
  \foreach \x/\v in {0/0,4/{1/4},8/{1/2},12/{3/4},16/1} \node[below] at (\x,-2.8) {$\v$};
  \draw[sea,line width=1.2pt] (0,0)--(4,2)--(8,0)--(12,-2)--(16,0);
  \draw[rust,line width=1.0pt] (0,0)--(1,1)--(2,0)--(3,1)--(4,2)--(5,3)--(6,2)--(7,1)--(8,0)--(9,-1)--(10,-2)--(11,-1)--(12,-2)--(13,-1)--(14,0)--(15,1)--(16,0);
  \foreach \x/\y in {1/.5,2/1,3/1.5,5/1.5,6/1,7/.5,9/-.5,10/-1,11/-1.5,13/-1.5,14/-1,15/-.5}
    \draw[sea,fill=white,line width=.85pt] (\x,\y) circle[radius=1.7pt];
  \foreach \x/\y in {0/0,4/2,8/0,12/-2,16/0} \fill[black!90] (\x,\y) circle[radius=2.2pt];
\end{tikzpicture}
```
