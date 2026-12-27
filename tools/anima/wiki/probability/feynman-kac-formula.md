+++
order = 10
catalog_order = 460
related = ["ito-lemma", "stochastic-differential-equation", "markov-process", "martingale", "black-scholes-formula", "option-greeks", "brownian-motion", "filtration-and-stopping-time", "convergence-theorems-of-integration", "risk-neutral-measure"]
keywords = [
  "Feynman-Kac formula", "Feynman-Kac 公式", "Feynman–Kac 定理", "线性抛物方程概率表示", "probabilistic representation",
  "后向热方程", "backward heat equation", "终值问题", "terminal-value problem", "折现因子", "贴现因子", "discount factor",
  "生成元", "infinitesimal generator", "源项", "黏性解", "粘性解", "viscosity solution", "Tychonoff 反例",
  "首出时", "首次离开时刻", "first exit time", "Dirichlet 边值问题", "Monte Carlo 模拟",
]
passages = [
  { url = "/learning/stochastic.pdf#page=121", order = 124 },
  { url = "/learning/stochastic.pdf#page=120", order = 124 },
  { url = "/learning/stochastic.pdf#page=122", order = 124, example = true },
  { url = "/learning/stochastic.pdf#page=138", order = 127, example = true },
]

[[sources]]
collection = "notes"
url = "/learning/stochastic.pdf#page=121"
zh = "随机过程与金融市场 PDF · 定理 4.30（带权期望与证明）"
en = "Stochastic Processes and Financial Markets PDF · Theorem 4.30 (weighted expectation and proof)"

[[sources]]
collection = "notes"
url = "/learning/stochastic.pdf#page=120"
zh = "随机过程与金融市场 PDF · 图 4.8、生成元与定理 4.29"
en = "Stochastic Processes and Financial Markets PDF · Figure 4.8, generator and Theorem 4.29"

[[sources]]
collection = "notes"
url = "/learning/stochastic.pdf#page=122"
zh = "随机过程与金融市场 PDF · 由期望求解时的正则性问题"
en = "Stochastic Processes and Financial Markets PDF · Regularity in the converse direction"

[[sources]]
collection = "notes"
url = "/learning/stochastic.pdf#page=138"
zh = "随机过程与金融市场 PDF · 式 (5.1)–(5.2)（Black–Scholes 方程与看涨期权定价）"
en = "Stochastic Processes and Financial Markets PDF · Equations (5.1)–(5.2) (the Black–Scholes equation and call pricing)"

[[references]]
author = "Xi Geng"
title = "An Introductory Course on Stochastic Calculus"
url = "https://researchers.ms.unimelb.edu.au/~xgge%40unimelb/Files/Notes/An%20Introductory%20Course%20on%20Stochastic%20Calculus.pdf"
lang = "en"
locators = [{ locator = "Theorem 4.7 (polynomial growth and uniqueness)", page = 146 }, { locator = "Remark 4.12 (regularity)", page = 147 }]

[[references]]
author = "James Nolen"
title = "Partial Differential Equations and Diffusion Processes"
url = "https://math.stanford.edu/~ryzhik/STANFORD/STANF227-12/notes227-09.pdf"
lang = "en"
locators = [{ locator = "Stopping before the terminal time", page = 54 }, { locator = "Stopping near the boundary", page = 57 }, { locator = "Theorem 4.2.1 (first exit and boundary data)", page = 58 }]

[[references]]
author = "John K. Hunter"
title = "The Heat and Schrödinger Equations"
url = "https://math.ucdavis.edu/~hunter/pdes/ch5.pdf"
lang = "en"
locators = [{ locator = "Example 5.7 (Tychonoff’s nonuniqueness example)", page = 8 }]

[[references]]
author = "Michael G. Crandall, Hitoshi Ishii and Pierre-Louis Lions"
title = "User’s Guide to Viscosity Solutions of Second Order Partial Differential Equations"
url = "https://www.math.stonybrook.edu/~blaine/UsersGuide.pdf"
lang = "en"
locators = [{ locator = "§8, equations (8.2)–(8.3)", page = 48 }]

[[references]]
author = "Martin Haugh"
title = "Black-Scholes and the Volatility Surface"
url = "https://www.columbia.edu/~mh2078/ContinuousFE/BlackScholesCtsTime.pdf"
lang = "en"
locators = [{ locator = "Dividends, equation (12)", page = 3 }]

[[references]]
author = "Author not listed"
title = "Barrier Options (draft)"
url = "https://people.maths.ox.ac.uk/howison/barriers.pdf"
lang = "en"
locators = [{ locator = "§0.6, rebate at knockout", page = 14 }, { locator = "Rebate at expiry", page = 15 }]

[[references]]
author = "Mike Giles"
title = "Introduction to Finite Difference Methods"
url = "https://people.maths.ox.ac.uk/~gilesm/AIMS/lec1.pdf"
lang = "en"
locators = [{ locator = "Black–Scholes equation on a two-dimensional grid", page = 18 }, { locator = "Spatial differences", page = 19 }]

[[references]]
author = "Mike Giles"
title = "Advanced Monte Carlo Methods I"
url = "https://people.maths.ox.ac.uk/gilesm/talks/giles_module6.pdf"
lang = "en"
locators = [{ locator = "Slide 21 (sampling variance and discretization bias)", page = 6 }]
+++

# Feynman–Kac 公式

一个粒子在时刻 $t$ 从位置 $x$ 出发，做一维 [[brownian-motion|Brown 运动]]。记它在时刻 $s$ 的位置为 $X_s$。给定终止时刻 $T>t$，$X_T^2$ 的期望是多少？

用 $W$ 表示从零出发的标准 Brown 运动。对 $t\le s\le T$，粒子的位置是

$$
X_s=x+(W_s-W_t).
$$

位移 $W_T-W_t$ 的均值为零，方差为 $T-t$。加上起点 $x$ 后，$X_T$ 的均值为 $x$，方差不变。因此

$$
\begin{aligned}
u(t,x)&=\mathbb E[X_T^2]\\
&=(\mathbb E X_T)^2+\operatorname{Var}(X_T)\\
&=x^2+T-t.
\end{aligned}
$$

固定 $T$ 后，出发越晚，剩余时间 $T-t$ 就越短。方差恰好等于这段时间的长度，所以 $\partial_tu=-1$。再对出发位置 $x$ 求两次导数，得到 $\partial_{xx}u=2$。由此可见，$u$ 满足后向热方程

$$
\begin{aligned}
\partial_tu+\tfrac12\partial_{xx}u&=0,\\
u(T,x)&=x^2.
\end{aligned}
$$

![三条路径从时刻 t 的位置 x 出发，到 T 时分别到达 y₁、y₂、y₃。上箭头由 t 指向 T，下箭头从终值 u(T,y) 指回 u(t,x)。](#fig-1)
*一条路径若在 $T$ 时到达 $y$，参与平均的就是 $y^2$。求解方程时，先给定时刻 $T$ 的终值函数，再求较早时刻的 $u(t,x)$。*

这里我们先算出期望，再验证它满足方程。现在把平方换成一般的终值函数 $g$，再让粒子的漂移和扩散系数随时间、位置而变。能否反过来，从相应的终值问题出发，把方程的解写成期望？

**Feynman–Kac 公式**把一类线性抛物方程的解表示为期望。除了终点的函数值 $g(X_T)$，期望中还可以计入沿途累积的量。时刻 $s$ 计入的那一项，其权重只取决于从 $t$ 到 $s$ 的这段路径。

## 陈述与证明

**定理（Feynman–Kac）.** 固定 $0<T<\infty$。设 $(\mathcal F_s)_{0\le s\le T}$ 是满足通常条件的[[filtration-and-stopping-time|滤流]]（也称滤过），$W$ 是关于这个滤流的 $m$ 维标准 Brown 运动。对任意 $0\le t<T$ 和 $x\in\mathbb R^d$，考虑 $[t,T]$ 上的[[stochastic-differential-equation|随机微分方程]]

$$
\begin{aligned}
\mathrm dX_s&=b(s,X_s)\,\mathrm ds\\
&\quad+\sigma(s,X_s)\,\mathrm dW_s,\\
X_t&=x.
\end{aligned}
$$

设 $b,\sigma$ 在 $[0,T]\times\mathbb R^d$ 上连续，分别取值于 $\mathbb R^d$ 和 $\mathbb R^{d\times m}$。两者对空间变量都满足全局 Lipschitz 条件，常数与时间无关。此时方程有唯一强解 $X$。记从 $(t,x)$ 出发时的概率和期望为 $\mathbb P_{t,x}$ 和 $\mathbb E_{t,x}$。

令 $a=\sigma\sigma^\top$。扩散过程的生成元 $\mathcal L_t$ 只对空间变量求导，其作用为

$$
\begin{aligned}
(\mathcal L_t u)(t,x)
&=b(t,x)\cdot\nabla_x u(t,x)\\
&\quad+\tfrac12\operatorname{tr}
\big(a(t,x)\nabla_x^2u(t,x)\big).
\end{aligned}
$$

设 $r,f$ 是 $[0,T]\times\mathbb R^d$ 上的连续实函数，$g$ 是 $\mathbb R^d$ 上的连续实函数。假设 $r$ 有下界，$f,g$ 关于空间变量至多按多项式增长。这里和下文的增长界都与时间无关。考虑终值问题

$$
\begin{aligned}
\partial_tu+\mathcal L_tu-ru+f&=0,\quad t<T,\\
u(T,x)&=g(x).
\end{aligned}
$$

设 $u$ 是这个终值问题的经典解。这里要求 $u$ 在 $0\le t<T$ 时属于 $C^{1,2}$，即有连续的一阶时间导数和一、二阶空间导数，在 $t=0$ 处取时间的右导数。它逐点满足方程，并连续延伸到终值 $g$。假设 $u$ 关于空间变量也至多按多项式增长。对 $t\le s\le T$，沿每条路径记

$$
D_{t,s}=\exp\!\left(-\int_t^s r(v,X_v)\,\mathrm dv\right).
$$

则

$$
\begin{aligned}
u(t,x)
&=\mathbb E_{t,x}\big[D_{t,T}g(X_T)\big]\\
&\quad+\mathbb E_{t,x}\!\int_t^T
D_{t,s}f(s,X_s)\,\mathrm ds.
\end{aligned}
$$

计算源项 $f(s,X_s)$ 的权重时，只需沿路径把 $r$ 从 $t$ 积到 $s$。计算终值 $g(X_T)$ 的权重时，则要一直积到 $T$。

**证明.** 固定起点 $(t,x)$，沿着路径考察 $U_s=u(s,X_s)$。为简化记号，对 $t\le s<T$ 记

$$
\begin{aligned}
r_s&=r(s,X_s),\qquad f_s=f(s,X_s),\\
H_s&=\nabla_xu(s,X_s)^\top\sigma(s,X_s).
\end{aligned}
$$

由 [[ito-lemma|Itô 公式]]和方程得到

$$
\begin{aligned}
\mathrm dU_s
&=(\partial_su+\mathcal L_su)(s,X_s)\,\mathrm ds\\
&\quad+H_s\,\mathrm dW_s\\
&=(r_s U_s-f_s)\,\mathrm ds+H_s\,\mathrm dW_s.
\end{aligned}
$$

为了消去 $r_sU_s$，把 $U_s$ 乘以 $D_{t,s}$。由于 $\mathrm dD_{t,s}=-r_sD_{t,s}\,\mathrm ds$，且 $D_{t,s}$ 关于 $s$ 连续、具有有限变差，乘积公式中的二次协变差项为零。因此

$$
\begin{aligned}
\mathrm d(D_{t,s}U_s)
&=-D_{t,s}f_s\,\mathrm ds\\
&\quad+D_{t,s}H_s\,\mathrm dW_s.
\end{aligned}
$$

余下的漂移恰好是加权源项的负值。加上从 $t$ 到 $s$ 累积的加权源项，便得到过程

$$
Y_s=D_{t,s}U_s+\int_t^s D_{t,v}f_v\,\mathrm dv.
$$

于是 $\mathrm dY_s=D_{t,s}H_s\,\mathrm dW_s$。这只说明 $Y$ 在 $[t,T)$ 上是[[martingale|局部鞅]]。为了取期望，先固定 $t\le s<T$，对 $n>\|x\|$ 令

$$
\tau_n=\inf\{v\in[t,T]:\|X_v\|\ge n\}.
$$

约定 $\inf\varnothing=+\infty$。到 $s\wedge\tau_n$ 为止，$(v,X_v)$ 始终在一个紧集内，且 $v\le s<T$。于是被积过程 $D_{t,v}H_v$ 有界，随机积分的期望为零，故

$$
\mathbb E_{t,x}Y_{s\wedge\tau_n}=Y_t=u(t,x).
$$

若 $r\ge -K$，其中 $K\ge0$，则 $D_{t,v}\le \mathrm e^{KT}$。由 $u,f$ 的增长条件，存在常数 $C,p>0$ 使

$$
\begin{aligned}
\sup_{t\le v\le T}|Y_v|&\le C(1+M^p),\\
M&=\sup_{t\le v\le T}\|X_v\|.
\end{aligned}
$$

系数条件保证 $M$ 的各阶正矩都有限，证明见补充。所以上式给出了一个与 $n$ 和 $s$ 都无关的可积上界。几乎每条路径在 $[t,T]$ 上连续，因而有界。对这样的路径，当 $n$ 足够大时，$s\wedge\tau_n=s$。由[[convergence-theorems-of-integration|控制收敛定理]]，令 $n\to\infty$ 就得到 $\mathbb E_{t,x}Y_s=u(t,x)$。

再令 $s\uparrow T$。由于 $u$ 连续延伸到 $T$，权重和沿途的积分也都连续，故 $Y_s\to Y_T$。用同一个上界再次应用控制收敛定理，得到

$$
u(t,x)=\lim_{s\uparrow T}\mathbb E_{t,x}Y_s=\mathbb E_{t,x}Y_T.
$$

把 $U_T=g(X_T)$ 代入 $Y_T$ 就得到所求公式。

## 例子

**后向热方程.** 回到开头的粒子，取 $b=r=f=0$，$\sigma=1$。把平方换成任意连续且至多按多项式增长的 $g$。记剩余时间为 $\tau=T-t>0$。由于 $X_T$ 服从 $\mathcal N(x,\tau)$，公式右边可以写成

$$
\begin{aligned}
u(t,x)&=\int_{\mathbb R}g(y)p_\tau(y-x)\,\mathrm dy,\\
p_\tau(z)&=\frac{1}{\sqrt{2\pi\tau}}\,
\mathrm e^{-z^2/(2\tau)}.
\end{aligned}
$$

这个积分确实给出经典解。积分中只有正态密度依赖于 $t,x$。固定 $\tau>0$ 和 $x$，在它们的一个小邻域内，所需的密度导数乘以 $g(y)$ 后，绝对值都能用某个多项式乘 $\mathrm e^{-c y^2}$ 控制，其中 $c>0$。因此可以在积分号下求导。由

$$
\partial_\tau p_\tau(z)=\tfrac12\partial_{zz}p_\tau(z)
$$

及 $\partial_t\tau=-1$，便得 $\partial_tu+\tfrac12\partial_{xx}u=0$。

为检验终值，取 $G\sim\mathcal N(0,1)$。当 $(t,x)\to(T,x_0)$ 时，$x+\sqrt{\tau}G$ 几乎必然趋于 $x_0$。由增长条件，在 $(T,x_0)$ 附近，$|g(x+\sqrt{\tau}G)|$ 有一个关于 $|G|$ 的多项式上界。正态分布的各阶矩都有限，故由 $g$ 的连续性和控制收敛定理可得

$$
u(t,x)=\mathbb E\,g(x+\sqrt{\tau}G)\longrightarrow g(x_0).
$$

例如 $g(x)=|x|$ 在原点有尖角，$u(t,\cdot)$ 在 $t<T$ 时却处处可微。

**连续支付.** 在定价问题中，$r$ 表示短期利率，$D_{t,s}$ 是把时刻 $s$ 的支付折算到 $t$ 的贴现因子。设 $r>0$ 是常数。一份合约在 $[t,T]$ 上连续支付，每单位时间支付 $c>0$，到期没有额外支付。此时 $f=c$，$g=0$。将每笔支付分别贴现，得到合约在 $t$ 时的价值

$$
\int_t^T c\,\mathrm e^{-r(s-t)}\,\mathrm ds
=\frac{c}{r}\big(1-\mathrm e^{-r(T-t)}\big).
$$

若把同样多的钱留到 $T$ 一次付清，现值就只有 $c(T-t)\mathrm e^{-r(T-t)}$。它比上面的积分小，因为凡是 $s<T$，都有 $D_{t,s}>D_{t,T}$。

**Black–Scholes 定价方程.** 考虑一份只在到期时支付 $g(S_T)$ 的欧式期权。设当前股价为 $S_t=S>0$，$g$ 在 $[0,\infty)$ 上连续且至多按多项式增长。无风险利率 $r$、波动率 $\sigma>0$ 和股票的连续股息率 $q\ge0$ 均为常数。

以无风险账户为计价单位，记相应的[[risk-neutral-measure|风险中性测度]]为 $Q$。设 $W^Q$ 是 $Q$ 下的标准 Brown 运动。模型中的除息股价满足

$$
\frac{\mathrm dS_s}{S_s}
=(r-q)\,\mathrm ds+\sigma\,\mathrm dW_s^Q.
$$

股息率 $q$ 出现在除息股价的漂移率中。股息付给股东，期权持有人只在到期时收到约定的支付，所以期权本身的连续支付率为 $f=0$。将到期支付贴现后在 $Q$ 下取期望，得到期权价格

$$
V(t,S)=\mathrm e^{-r(T-t)}\mathbb E^Q_{t,S}[g(S_T)].
$$

我们来验证，在 $S>0$ 时，这个价格是下列 [[black-scholes-formula|Black–Scholes 方程]]的经典解。

$$
\begin{aligned}
0&=\partial_tV+(r-q)S\,\partial_S V\\
&\quad+\tfrac12\sigma^2 S^2\,\partial_{SS}V-rV,\\
V(T,S)&=g(S).
\end{aligned}
$$

令 $\alpha=r-q-\sigma^2/2$，$\tau=T-t>0$。对股价的对数应用 Itô 公式，得到

$$
\begin{aligned}
\log S_T&=\log S+\alpha\tau+\sigma\sqrt\tau\,G_t,\\
G_t&=\frac{W_T^Q-W_t^Q}{\sqrt\tau}\sim\mathcal N(0,1).
\end{aligned}
$$

虽然 $G_t$ 随 $t$ 而变，它在 $Q$ 下的分布始终是标准正态分布。计算期望时可以用同一个标准正态随机变量 $Z$ 代替各个 $G_t$。这样，期权价格可以写成

$$
\begin{aligned}
F(\tau,y)&=\mathbb E\big[g(\mathrm e^{y+\sigma\sqrt\tau\,Z})\big],\\
V(t,S)&=\mathrm e^{-r\tau}F(\tau,\log S+\alpha\tau).
\end{aligned}
$$

将 $F$ 写成正态积分时，被积函数为 $g(\mathrm e^z)p_{\sigma^2\tau}(z-y)$。由于 $g(\mathrm e^z)$ 至多按指数增长，而正态密度及其导数衰减得更快，$\tau>0$ 时仍可在积分号下对密度求导。和热方程例一样，得到

$$
\partial_\tau F=\tfrac12\sigma^2\partial_{yy}F.
$$

再看终值。当 $(\tau,y)\to(0,y_0)$ 时，$\mathrm e^{y+\sigma\sqrt\tau\,Z}$ 几乎必然趋于 $\mathrm e^{y_0}$。在 $(0,y_0)$ 附近，$|g(\mathrm e^{y+\sigma\sqrt\tau\,Z})|$ 有形如 $C\mathrm e^{c|Z|}$ 的上界，其中 $C,c>0$。正态分布的指数矩有限，故这个上界可积。由控制收敛定理，$F$ 连续延伸到 $F(0,y)=g(\mathrm e^y)$，从而 $V(T,S)=g(S)$。

把 $V$ 代入定价方程。由于 $y=\log S+\alpha\tau$，有 $S\partial_S=\partial_y$，$S^2\partial_{SS}=\partial_{yy}-\partial_y$。再用 $\partial_t\tau=-1$ 和 $\partial_ty=-\alpha$，方程右端化为

$$
\mathrm e^{-r\tau}\big(-\partial_\tau F+\tfrac12\sigma^2\partial_{yy}F\big)=0.
$$

## 性质

**唯一性与增长条件.** 若有两个满足定理条件的经典解，它们在每个起点都等于同一个期望，因而相等。证明中，增长条件给出了交换极限与期望所需的可积上界。若完全不限制解的空间增长，连实轴上终值为零的后向热方程也可能有非零解，见补充中的 Tychonoff 反例。

**从期望到方程.** 沿用定理中对系数及 $r,f,g$ 的假设，直接用公式右边的期望定义 $u$。如果已经知道 $u$ 在 $t<T$ 时属于 $C^{1,2}$，并连续延伸到终点，就能推回方程。固定起点 $(t,x)$，记 $f_v=f(v,X_v)$。终点与沿途各项加权后的总和为

$$
A=D_{t,T}g(X_T)+\int_t^T D_{t,v} f_v\,\mathrm dv.
$$

由路径最大值的矩估计可知 $A$ 可积。固定 $s\in[t,T]$，从 $s$ 开始的路径由 $X_s$ 和此后的 Brown 增量决定。这些增量独立于 $\mathcal F_s$，因此给定 $\mathcal F_s$ 后，未来路径的条件分布就是从 $(s,X_s)$ 出发的扩散过程的分布。这是扩散过程的 [[markov-process|Markov 性]]。

现在求 $A$ 关于 $\mathcal F_s$ 的条件期望。从 $t$ 到 $s$ 的积分已经确定。由于 $v\ge s$ 时有 $D_{t,v}=D_{t,s}D_{s,v}$，可以从终值项和余下的积分中提出公因子 $D_{t,s}$。由 Markov 性，剩下部分的条件期望就是 $u(s,X_s)$。这样便得到了证明中的过程 $Y$。

$$
\begin{aligned}
\mathbb E_{t,x}[A\mid\mathcal F_s]
&=\int_t^s D_{t,v} f_v\,\mathrm dv\\
&\quad+D_{t,s}u(s,X_s)=Y_s.
\end{aligned}
$$

因此 $Y$ 是鞅。在 $s<T$ 时对 $Y$ 应用 Itô 公式，减去初值和随机积分，余下的有限变差部分也是连续局部鞅。它从零出发，因而恒为零。把这一部分写成时间积分，其被积函数为

$$
D_{t,s}(\partial_su+\mathcal L_su-ru+f)(s,X_s).
$$

这个积分对每个上限都为零，而被积函数在 $s<T$ 时连续，故被积函数处处为零。特别在起点 $s=t$，由 $D_{t,t}=1$ 和 $X_t=x$ 得到方程。终值由期望的定义直接给出。

**退化的情形.** 上一步所需的可微性未必成立。仍取 $g(x)=|x|$ 和 $b=r=f=0$，只把 $\sigma$ 从 $1$ 改为 $0$。此时粒子始终停在 $x$，期望就是 $u(t,x)=|x|$，对任意 $t<T$ 都在原点不可微。

这个函数仍是退化方程的**黏性解**。把时间换成 $\tau=T-t$，方程简化为 $\partial_\tau v=0$，其中 $v(\tau,x)=|x|$。我们可以用光滑函数在接触点的导数检验这个方程。

设 $C^{1,2}$ 函数 $\phi$ 在内部一点从上方接触 $v$，即 $\phi$ 在该点等于 $v$，在附近满足 $\phi\ge v$。黏性解的条件要求该点有 $\partial_\tau\phi\le0$。从下方接触时，两个不等号都反向。固定接触点的空间坐标，$v$ 不随时间变化，所以 $\phi$ 在该时刻取得局部极值，两种情形都有 $\partial_\tau\phi=0$。

## 关联

**首出时与 Dirichlet 边值问题.** 若方程只在有界区域 $D\subset\mathbb R^d$ 内成立，从 $x\in D$ 出发的路径可能在 $T$ 之前触及边界。设解在内部具有定理所需的正则性，并连续延伸到 $[0,T]\times\overline D$。在边界上给定 $u(s,y)=h(s,y)$，在终点给定 $u(T,y)=g(y)$，并要求 $h(T,y)=g(y)$ 对 $y\in\partial D$ 成立。

沿用定理中的系数条件。若路径在 $T$ 前就离开 $D$，我们在首次离开时停下，否则等到 $T$。记首出时、停止时刻和停止时的函数值分别为 $\tau_D,\rho,J$。

$$
\begin{aligned}
\tau_D&=\inf\{s\in[t,T]:X_s\notin D\},\\
\rho&=\tau_D\wedge T,\\
J&=\begin{cases}
h(\rho,X_\rho),&\tau_D<T,\\
g(X_T),&\tau_D\ge T.
\end{cases}
\end{aligned}
$$

约定 $\inf\varnothing=+\infty$。若路径在 $T$ 前首次离开 $D$，由连续性可知此时它就在边界上。若恰在 $T$ 时离开，相容条件保证两种取值相同。把证明中的过程 $Y$ 停在 $\rho$，便有

$$
\begin{aligned}
u(t,x)&=\mathbb E_{t,x}\big[D_{t,\rho}J\big]\\
&\quad+\mathbb E_{t,x}\int_t^\rho D_{t,s}f_s\,\mathrm ds.
\end{aligned}
$$

为避免在边界上求导，可先在路径与边界的距离首次不超过 $1/n$ 时停下，最迟停在 $T-(T-t)/n$。当 $n\to\infty$ 时，停时趋于 $\rho$。由于解和源项在 $[0,T]\times\overline D$ 上连续有界，权重也有界，仍可用控制收敛定理取极限。

例如，一份连续监测的双障碍敲出期权在股价触及任一障碍时终止。若约定在触及时刻 $s$ 立即支付返还金 $R$，边界值就是 $R$。若同一笔返还金到期才付，在常利率 $r$ 下，边界值为 $R\mathrm e^{-r(T-s)}$。在上面的连续性假设下，未敲出时的到期支付函数在两个端点的极限都应等于 $R$。

**有限差分与 Monte Carlo 模拟.** 要同时求许多起点的值，可以在网格上用有限差分解方程。以期权为例，在同一时刻比较相邻股价处的期权价值，还能估计一、二阶[[option-greeks|敏感度]] Delta 和 Gamma，即 $\partial_S V$ 与 $\partial_{SS}V$。若每个状态变量取 $k$ 个网格点，$d$ 维空间在每个时刻就有 $k^d$ 个网格点。

若只想求一个起点的值，可以像图中那样从同一点模拟多条路径。对每条路径，把加权的终值与沿途的加权积分相加，得到随机变量 $A$ 的一个样本。取 $N$ 个独立样本 $A_1,\ldots,A_N$，样本均值和它的标准误分别为

$$
\begin{aligned}
\overline A_N&=\frac1N\sum_{j=1}^N A_j,\\
\operatorname{SE}(\overline A_N)
&=\sqrt{\operatorname{Var}(A)/N}.
\end{aligned}
$$

定理中的增长条件和路径最大值的矩保证 $A$ 的二阶矩有限。维数仍会影响方差和每条路径的计算量。

若以步长 $h$ 离散时间，模拟的就是近似值 $A^{(h)}$。只要它的方差有限，增加独立路径数可以降低样本均值的标准误。但固定 $h$ 时，离散化引起的偏差 $\mathbb E[A^{(h)}]-\mathbb E[A]$ 不随路径数改变。

## 补充

### 路径最大值的矩

设 $X$ 是定理中从 $(t,x)$ 出发的扩散过程，记 $M=\sup_{t\le s\le T}\|X_s\|$。为估计 $M$ 的矩，注意到 $b(s,0),\sigma(s,0)$ 在有限闭区间上连续有界。由全局 Lipschitz 条件，存在常数 $C$ 使

$$
\|b(s,x)\|+\|\sigma(s,x)\|\le C(1+\|x\|).
$$

取正整数 $k$，令 $V(x)=(1+\|x\|^2)^k$。它的一阶和二阶空间导数都是多项式，次数分别至多为 $2k-1$ 和 $2k-2$。生成元中，一阶导数乘以 $b$，二阶导数乘以 $a=\sigma\sigma^\top$，所以两项都至多按 $2k$ 次增长。因此存在常数 $C_k\ge0$ 使

$$
(\mathcal L_s V)(x)\le C_k V(x).
$$

由 Itô 公式，$\mathrm e^{-C_k(s-t)}V(X_s)$ 的漂移非正。把它停在 $\tau_n\wedge T$，其中 $\tau_n$ 是证明中首次达到半径 $n$ 的时刻。停下前随机积分的被积过程有界，故停下时的期望至多为 $V(x)$。在 $\{M\ge n\}$ 上，停下时 $\|X_{\tau_n}\|=n$，所以

$$
\mathbb P_{t,x}(M\ge n)
\le\frac{\mathrm e^{C_k(T-t)}V(x)}{(1+n^2)^k}.
$$

对任意 $p>0$，取 $2k>p$。上式对所有实数 $n>\|x\|$ 成立。代入尾积分公式，得

$$
\mathbb E_{t,x}M^p
=\int_0^\infty p z^{p-1}\mathbb P_{t,x}(M>z)\,\mathrm dz
<\infty.
$$

### Tychonoff 反例

令 $\psi(v)=\exp(-1/v^2)$，$v>0$。考虑幂级数

$$
w(v,x)=\sum_{j=0}^\infty
\psi^{(j)}(v)\frac{x^{2j}}{(2j)!}.
$$

在复平面上取圆周 $|z-v|=v/4$。其上 $|\arg z|<\pi/6$ 且 $|z|\le5v/4$，故 $\operatorname{Re}(1/z^2)\ge c/v^2$，其中 $c>0$ 与 $v$ 无关。由 Cauchy 估计，

$$
|\psi^{(j)}(v)|
\le j!\,(4/v)^j\,\mathrm e^{-c/v^2}.
$$

由 $(2j)!\ge(j!)^2$，原级数的各项可用指数级数的项控制。对 $v$ 求导后，估计中的 $j! (4/v)^j$ 变成 $(j+1)! (4/v)^{j+1}$，只多出因子 $4(j+1)/v$。因此在 $v$ 远离零、$x$ 有界时，导数级数仍一致收敛，可以逐项求导。对 $x$ 求两次导数后移动求和指标，得到的恰好是对 $v$ 求一次导数的级数，即 $\partial_vw=\partial_{xx}w$。对原级数逐项估计再求和，得

$$
|w(v,x)|\le\exp\!\left(-\frac{c}{v^2}+\frac{4x^2}{v}\right).
$$

所以当 $v\downarrow0$ 时，$w$ 在每个有界的 $x$ 区间上一致趋于零。令 $u(t,x)=w((T-t)/2,x)$。这是后向热方程的解，连续延伸到零终值，但 $t<T$ 时 $u(t,0)=\psi((T-t)/2)>0$。

# Feynman–Kac formula

A particle starts at position $x$ at time $t$ and follows a one-dimensional [[brownian-motion|Brownian motion]]. Write $X_s$ for its position at time $s$. For a fixed $T>t$, what is the expected value of $X_T^2$?

Let $W$ be a standard Brownian motion starting at zero. For $t\le s\le T$ the particle's position is

$$
X_s=x+(W_s-W_t).
$$

The displacement $W_T-W_t$ has mean zero and variance $T-t$. Adding the starting position $x$ shifts the mean to $x$ and leaves the variance unchanged. Hence

$$
\begin{aligned}
u(t,x)&=\mathbb E[X_T^2]\\
&=(\mathbb E X_T)^2+\operatorname{Var}(X_T)\\
&=x^2+T-t.
\end{aligned}
$$

With $T$ fixed, the later the particle starts, the less time it has to move. The variance of its position at $T$ equals the time remaining, so $\partial_tu=-1$. Differentiating twice with respect to the starting position gives $\partial_{xx}u=2$. Thus $u$ satisfies the backward heat equation

$$
\begin{aligned}
\partial_tu+\tfrac12\partial_{xx}u&=0,\\
u(T,x)&=x^2.
\end{aligned}
$$

![Three paths start at x at time t and reach y₁, y₂ and y₃ at T. The top arrow points from t to T. The lower arrow runs from the terminal data back to the value at the starting point.](#fig-1)
*A path that reaches $y$ at time $T$ contributes $y^2$ to the average. To solve the equation, we start with the terminal data at $T$ and work back to $u(t,x)$ at the earlier time.*

We computed an expectation and then checked that it solved the equation. Now replace the square by a function $g$ and let the drift and diffusion coefficients depend on time and position. Starting from the corresponding terminal-value problem, can we express its solution as an expectation?

The **Feynman–Kac formula** gives such a representation for a class of linear parabolic equations. In addition to the terminal value $g(X_T)$, the expectation can include contributions along the way. The weight of each contribution depends only on the path up to the time it occurs.

## Statement and proof

**Theorem (Feynman–Kac).** Fix $0<T<\infty$ and let $W$ be an $m$-dimensional standard Brownian motion with respect to a [[filtration-and-stopping-time|filtration]] $(\mathcal F_s)_{0\le s\le T}$ satisfying the usual conditions. For $0\le t<T$ and $x\in\mathbb R^d$, consider the [[stochastic-differential-equation|stochastic differential equation]] on $[t,T]$

$$
\begin{aligned}
\mathrm dX_s&=b(s,X_s)\,\mathrm ds\\
&\quad+\sigma(s,X_s)\,\mathrm dW_s,\\
X_t&=x.
\end{aligned}
$$

Assume $b$ and $\sigma$ are continuous on $[0,T]\times\mathbb R^d$, with values in $\mathbb R^d$ and $\mathbb R^{d\times m}$, respectively. Both are globally Lipschitz in the spatial variable, uniformly in time. The equation then has a unique strong solution $X$. Write $\mathbb P_{t,x}$ and $\mathbb E_{t,x}$ for probability and expectation starting from $(t,x)$.

Set $a=\sigma\sigma^\top$. The generator $\mathcal L_t$ of the diffusion acts only on the spatial variables. Its action on $u$ is given by

$$
\begin{aligned}
(\mathcal L_t u)(t,x)
&=b(t,x)\cdot\nabla_x u(t,x)\\
&\quad+\tfrac12\operatorname{tr}
\big(a(t,x)\nabla_x^2u(t,x)\big).
\end{aligned}
$$

Let $r,f$ be continuous real functions on $[0,T]\times\mathbb R^d$ and $g$ a continuous real function on $\mathbb R^d$. Suppose $r$ is bounded below and $f,g$ have at most polynomial growth in space. All growth bounds are uniform in time. Consider the terminal-value problem

$$
\begin{aligned}
\partial_tu+\mathcal L_tu-ru+f&=0,\quad t<T,\\
u(T,x)&=g(x).
\end{aligned}
$$

Suppose $u$ is a classical solution. We require $u$ to be $C^{1,2}$ for $0\le t<T$, with one continuous time derivative (from the right at $0$) and two continuous spatial derivatives. It satisfies the equation pointwise and extends continuously to the terminal data $g$. Assume $u$ also has at most polynomial growth in space. Along each path, for $t\le s\le T$, set

$$
D_{t,s}=\exp\!\left(-\int_t^s r(v,X_v)\,\mathrm dv\right).
$$

Then

$$
\begin{aligned}
u(t,x)
&=\mathbb E_{t,x}\big[D_{t,T}g(X_T)\big]\\
&\quad+\mathbb E_{t,x}\!\int_t^T
D_{t,s}f(s,X_s)\,\mathrm ds.
\end{aligned}
$$

The weight on the source term $f(s,X_s)$ involves the integral of $r$ along the path only up to $s$. For the terminal value $g(X_T)$, the integral runs all the way to $T$.

**Proof.** Fix a starting point $(t,x)$ and consider $U_s=u(s,X_s)$ along the path. For $t\le s<T$, write

$$
\begin{aligned}
r_s&=r(s,X_s),\qquad f_s=f(s,X_s),\\
H_s&=\nabla_xu(s,X_s)^\top\sigma(s,X_s).
\end{aligned}
$$

By [[ito-lemma|Itô's formula]] and the equation,

$$
\begin{aligned}
\mathrm dU_s
&=(\partial_su+\mathcal L_su)(s,X_s)\,\mathrm ds\\
&\quad+H_s\,\mathrm dW_s\\
&=(r_s U_s-f_s)\,\mathrm ds+H_s\,\mathrm dW_s.
\end{aligned}
$$

To cancel $r_sU_s$, multiply $U_s$ by $D_{t,s}$. We have $\mathrm dD_{t,s}=-r_sD_{t,s}\,\mathrm ds$. Since the weight is continuous and of finite variation in $s$, the covariation term in the product rule vanishes. Thus

$$
\begin{aligned}
\mathrm d(D_{t,s}U_s)
&=-D_{t,s}f_s\,\mathrm ds\\
&\quad+D_{t,s}H_s\,\mathrm dW_s.
\end{aligned}
$$

To cancel the remaining drift, add back the contribution of the weighted source term accumulated from $t$ to $s$. Set

$$
Y_s=D_{t,s}U_s+\int_t^s D_{t,v}f_v\,\mathrm dv.
$$

Then $\mathrm dY_s=D_{t,s}H_s\,\mathrm dW_s$. So far we know only that $Y$ is a [[martingale|local martingale]] on $[t,T)$. To take expectations, fix $t\le s<T$ and, for $n>\|x\|$, let

$$
\tau_n=\inf\{v\in[t,T]:\|X_v\|\ge n\}.
$$

We take $\inf\varnothing=+\infty$. Up to $s\wedge\tau_n$, the pair $(v,X_v)$ stays in a compact set with $v\le s<T$. The integrand $D_{t,v}H_v$ is therefore bounded, and the stochastic integral has mean zero. Hence

$$
\mathbb E_{t,x}Y_{s\wedge\tau_n}=Y_t=u(t,x).
$$

If $r\ge-K$ for some $K\ge0$, then $D_{t,v}\le\mathrm e^{KT}$. By the growth bounds on $u,f$ there are constants $C,p>0$ such that

$$
\begin{aligned}
\sup_{t\le v\le T}|Y_v|&\le C(1+M^p),\\
M&=\sup_{t\le v\le T}\|X_v\|.
\end{aligned}
$$

Under our assumptions $M$ has finite moments of every positive order, as shown in the supplement. The bound is therefore integrable and independent of both $n$ and $s$. Almost every path is continuous on $[t,T]$ and hence bounded. On each such path, $s\wedge\tau_n=s$ for all sufficiently large $n$. By [[convergence-theorems-of-integration|dominated convergence]], letting $n\to\infty$ gives $\mathbb E_{t,x}Y_s=u(t,x)$.

Next let $s\uparrow T$. Since $u$ extends continuously to $T$ and both the weight and the accumulated integral are continuous, $Y_s\to Y_T$. Applying dominated convergence again with the same bound gives

$$
u(t,x)=\lim_{s\uparrow T}\mathbb E_{t,x}Y_s=\mathbb E_{t,x}Y_T.
$$

Substituting $U_T=g(X_T)$ in $Y_T$ gives the formula.

## Examples

**Backward heat equation.** Return to the particle in the opening example, with $b=r=f=0$ and $\sigma=1$. Replace the square by any continuous function $g$ of at most polynomial growth. Write $\tau=T-t>0$ for the time remaining. Since $X_T$ has law $\mathcal N(x,\tau)$, the right-hand side of the formula is

$$
\begin{aligned}
u(t,x)&=\int_{\mathbb R}g(y)p_\tau(y-x)\,\mathrm dy,\\
p_\tau(z)&=\frac{1}{\sqrt{2\pi\tau}}\,
\mathrm e^{-z^2/(2\tau)}.
\end{aligned}
$$

This integral does give a classical solution. Only the normal density depends on $t$ and $x$. In a neighborhood of any point $(\tau,x)$ with $\tau>0$, the required derivatives of the density multiplied by $g(y)$ are bounded in absolute value by a polynomial in $|y|$ times $\mathrm e^{-c y^2}$ for some $c>0$. We may therefore differentiate under the integral. The identity

$$
\partial_\tau p_\tau(z)=\tfrac12\partial_{zz}p_\tau(z)
$$

together with $\partial_t\tau=-1$ gives $\partial_tu+\tfrac12\partial_{xx}u=0$.

To check the terminal condition, let $G\sim\mathcal N(0,1)$. As $(t,x)\to(T,x_0)$, $x+\sqrt{\tau}G$ tends to $x_0$ almost surely. Near $(T,x_0)$ the growth condition bounds $|g(x+\sqrt{\tau}G)|$ by a polynomial in $|G|$, which is integrable since $G$ has moments of all orders. By continuity of $g$ and dominated convergence,

$$
u(t,x)=\mathbb E\,g(x+\sqrt{\tau}G)\longrightarrow g(x_0).
$$

For example, $g(x)=|x|$ has a corner at zero, yet $u(t,\cdot)$ is differentiable everywhere for $t<T$.

**Running payments.** In pricing applications $r$ is the short rate and $D_{t,s}$ discounts a payment at $s$ back to $t$. Suppose $r>0$ is constant. A contract pays continuously at a constant rate $c>0$ on $[t,T]$, with no additional payment at maturity. Thus $f=c$ and $g=0$. Its value at $t$ is

$$
\int_t^T c\,\mathrm e^{-r(s-t)}\,\mathrm ds
=\frac{c}{r}\big(1-\mathrm e^{-r(T-t)}\big).
$$

If the same total amount were paid in a lump sum at $T$, its present value would be $c(T-t)\mathrm e^{-r(T-t)}$. This is smaller because $D_{t,s}>D_{t,T}$ whenever $s<T$.

**Black–Scholes pricing equation.** Consider a European option that pays $g(S_T)$ at maturity and nothing before then. Let $S_t=S>0$ be the current stock price and $g$ a continuous function on $[0,\infty)$ of at most polynomial growth. Assume the risk-free rate $r$, the volatility $\sigma>0$ and the continuous dividend yield $q\ge0$ are constant.

Under the [[risk-neutral-measure|risk-neutral measure]] $Q$ associated with the money market account, the ex-dividend stock price is driven by a standard Brownian motion $W^Q$ and satisfies

$$
\frac{\mathrm dS_s}{S_s}
=(r-q)\,\mathrm ds+\sigma\,\mathrm dW_s^Q.
$$

The dividend yield $q$ enters the drift of the ex-dividend stock price. Shareholders receive the dividends, while the option holder receives only the terminal payoff. The running payment rate on the option is therefore $f=0$. Taking the expectation of the discounted payoff under $Q$ gives the option price

$$
V(t,S)=\mathrm e^{-r(T-t)}\mathbb E^Q_{t,S}[g(S_T)].
$$

We verify that for $S>0$ this price is a classical solution of the [[black-scholes-formula|Black–Scholes equation]]

$$
\begin{aligned}
0&=\partial_tV+(r-q)S\,\partial_S V\\
&\quad+\tfrac12\sigma^2 S^2\,\partial_{SS}V-rV,\\
V(T,S)&=g(S).
\end{aligned}
$$

Put $\alpha=r-q-\sigma^2/2$ and $\tau=T-t>0$. Applying Itô's formula to the logarithm of the stock price gives

$$
\begin{aligned}
\log S_T&=\log S+\alpha\tau+\sigma\sqrt\tau\,G_t,\\
G_t&=\frac{W_T^Q-W_t^Q}{\sqrt\tau}\sim\mathcal N(0,1).
\end{aligned}
$$

Although $G_t$ varies with $t$, its law under $Q$ is always standard normal. We can therefore use a single standard normal variable $Z$ to evaluate the expectation for every starting time $t$. Write

$$
\begin{aligned}
F(\tau,y)&=\mathbb E\big[g(\mathrm e^{y+\sigma\sqrt\tau\,Z})\big],\\
V(t,S)&=\mathrm e^{-r\tau}F(\tau,\log S+\alpha\tau).
\end{aligned}
$$

In the Gaussian integral for $F$, the integrand is $g(\mathrm e^z)p_{\sigma^2\tau}(z-y)$. The function $g(\mathrm e^z)$ grows at most exponentially. For $\tau>0$ the Gaussian density and its derivatives decay fast enough to justify differentiating under the integral. As in the heat equation example, this gives

$$
\partial_\tau F=\tfrac12\sigma^2\partial_{yy}F.
$$

To check the terminal condition, let $(\tau,y)\to(0,y_0)$. Then $\mathrm e^{y+\sigma\sqrt\tau\,Z}\to\mathrm e^{y_0}$ almost surely. Near $(0,y_0)$, $|g(\mathrm e^{y+\sigma\sqrt\tau\,Z})|$ is bounded by $C\mathrm e^{c|Z|}$ for some $C,c>0$. This bound is integrable since a normal variable has finite exponential moments. Dominated convergence gives a continuous extension with $F(0,y)=g(\mathrm e^y)$, hence $V(T,S)=g(S)$.

Now substitute $V$ into the pricing equation. With $y=\log S+\alpha\tau$ we have $S\partial_S=\partial_y$ and $S^2\partial_{SS}=\partial_{yy}-\partial_y$. Using $\partial_t\tau=-1$ and $\partial_ty=-\alpha$ reduces the right-hand side to

$$
\mathrm e^{-r\tau}\big(-\partial_\tau F+\tfrac12\sigma^2\partial_{yy}F\big)=0.
$$

## Properties

**Uniqueness and growth.** Two classical solutions satisfying the hypotheses must agree because they equal the same expectation at every starting point. The growth condition allows us to pass to the limit in the expectations of the stopped processes. Without any restriction on growth in space, even the backward heat equation on the line with zero terminal data admits nonzero solutions. See Tychonoff's example in the supplement.

**From expectation to equation.** Keep the assumptions on the coefficients and $r,f,g$ in the theorem. Define $u$ by the expectation on the right-hand side of the formula. If $u$ is known to be $C^{1,2}$ for $t<T$ and continuous up to $T$, we can recover the equation. For a fixed starting point $(t,x)$ let $f_v=f(v,X_v)$ and write the total weighted value as

$$
A=D_{t,T}g(X_T)+\int_t^T D_{t,v} f_v\,\mathrm dv.
$$

As in the proof of the theorem, the moment bounds on the path maximum ensure that $A$ is integrable. Fix $s\in[t,T]$. The path from $s$ onward is determined by $X_s$ and the subsequent Brownian increments. These increments are independent of $\mathcal F_s$, so the conditional law of the future path given $\mathcal F_s$ is the law of the diffusion started at $(s,X_s)$. This is the [[markov-process|Markov property]].

Now take the conditional expectation of $A$ given $\mathcal F_s$. The integral up to $s$ is already known. Since $D_{t,v}=D_{t,s}D_{s,v}$ for $v\ge s$, we can factor $D_{t,s}$ out of both the terminal term and the remaining integral. By the Markov property, what remains has conditional expectation $u(s,X_s)$. This recovers the process $Y$ from the proof.

$$
\begin{aligned}
\mathbb E_{t,x}[A\mid\mathcal F_s]
&=\int_t^s D_{t,v} f_v\,\mathrm dv\\
&\quad+D_{t,s}u(s,X_s)=Y_s.
\end{aligned}
$$

Thus $Y$ is a martingale. Apply Itô's formula to $Y$ for $s<T$ and subtract the initial value and the stochastic integral. The remaining finite variation term is a continuous local martingale starting at zero and hence vanishes identically. This term is the time integral of

$$
D_{t,s}(\partial_su+\mathcal L_su-ru+f)(s,X_s).
$$

The integral is zero for every upper limit. Its integrand is continuous for $s<T$, so it vanishes everywhere on $[t,T)$. In particular, at $s=t$ we have $D_{t,t}=1$ and $X_t=x$, which gives the equation at $(t,x)$. The terminal condition follows directly from the expectation.

**A degenerate case.** The required differentiability can fail. Keep $g(x)=|x|$ and $b=r=f=0$, but change $\sigma$ from $1$ to $0$. The particle now stays at $x$. The expectation is $u(t,x)=|x|$, which fails to be differentiable at the origin for every $t<T$.

The function is still a **viscosity solution** of the degenerate equation. In the time variable $\tau=T-t$ this equation is $\partial_\tau v=0$, where $v(\tau,x)=|x|$. We test the equation using derivatives of smooth functions at points of contact.

Suppose a $C^{1,2}$ function $\phi$ touches $v$ from above at an interior point, so $\phi=v$ there and $\phi\ge v$ nearby. The viscosity solution condition requires $\partial_\tau\phi\le0$ at that point. For contact from below both inequalities are reversed. With the spatial coordinate fixed at the contact point, $v$ is constant in time. Thus $\phi$ has a local extremum in time, so $\partial_\tau\phi=0$ in either case.

## Connections

**First exit and Dirichlet boundary data.** If the equation holds only in a bounded domain $D\subset\mathbb R^d$, a path starting at $x\in D$ may reach the boundary before $T$. Suppose the solution has the regularity required in the theorem in the interior and extends continuously to $[0,T]\times\overline D$. Prescribe $u(s,y)=h(s,y)$ on the boundary and $u(T,y)=g(y)$ at the terminal time, with $h(T,y)=g(y)$ for $y\in\partial D$.

Keep the coefficient assumptions of the theorem. Stop at first exit if the path leaves $D$ before $T$, and at $T$ otherwise. Denote the first exit time by $\tau_D$, the stopping time by $\rho$ and the value of the solution at that time by $J$.

$$
\begin{aligned}
\tau_D&=\inf\{s\in[t,T]:X_s\notin D\},\\
\rho&=\tau_D\wedge T,\\
J&=\begin{cases}
h(\rho,X_\rho),&\tau_D<T,\\
g(X_T),&\tau_D\ge T.
\end{cases}
\end{aligned}
$$

We take $\inf\varnothing=+\infty$. By continuity a path that exits before $T$ is on the boundary at first exit. If the first exit occurs exactly at $T$, the two prescriptions agree by compatibility. Stopping $Y$ from the proof at $\rho$ gives

$$
\begin{aligned}
u(t,x)&=\mathbb E_{t,x}\big[D_{t,\rho}J\big]\\
&\quad+\mathbb E_{t,x}\int_t^\rho D_{t,s}f_s\,\mathrm ds.
\end{aligned}
$$

To avoid differentiating at the boundary, first stop when the path comes within $1/n$ of the boundary or at $T-(T-t)/n$, whichever comes first. The stopping times tend to $\rho$. The solution and the source term are continuous and bounded on $[0,T]\times\overline D$. The weight is also bounded, so dominated convergence still applies.

For example, a continuously monitored double knock-out option terminates when the stock reaches either barrier. If a rebate $R$ is paid immediately at the hitting time $s$, the boundary value is $R$. If the same rebate is paid at maturity, the boundary value at a constant rate $r$ is $R\mathrm e^{-r(T-s)}$. Under the continuity assumption above, the terminal payoff on survival must tend to $R$ at each endpoint.

**Finite differences and Monte Carlo simulation.** To compute values for many starting points we can solve the equation by finite differences on a grid. For an option, comparing values at neighboring stock prices at a given time also gives estimates of the [[option-greeks|sensitivities]] delta ($\partial_S V$) and gamma ($\partial_{SS}V$). With $k$ grid points per state variable in $d$ dimensions, each time level contains $k^d$ points.

For a single starting point, simulate many paths from that point as in the figure. On each path, add the weighted terminal value to the integral of the weighted source term to get one sample of $A$. Let $A_1,\ldots,A_N$ be independent samples. The sample mean and its standard error are

$$
\begin{aligned}
\overline A_N&=\frac1N\sum_{j=1}^N A_j,\\
\operatorname{SE}(\overline A_N)
&=\sqrt{\operatorname{Var}(A)/N}.
\end{aligned}
$$

The growth assumptions and the moment bounds on the path maximum ensure that $A$ has a finite second moment. The dimension can still affect the variance and the cost per path.

A scheme with time step $h$ samples an approximation $A^{(h)}$. If its variance is finite, increasing the number of independent paths can reduce the standard error of the sample mean. At fixed $h$ the discretization bias $\mathbb E[A^{(h)}]-\mathbb E[A]$ remains unchanged.

## Supplements

### Moments of the path maximum

Let $X$ be the diffusion in the theorem started at $(t,x)$ and put $M=\sup_{t\le s\le T}\|X_s\|$. To bound the moments of $M$, note that $b(s,0)$ and $\sigma(s,0)$ are continuous in time, hence bounded on the compact interval. The global Lipschitz condition gives a constant $C$ such that

$$
\|b(s,x)\|+\|\sigma(s,x)\|\le C(1+\|x\|).
$$

For a positive integer $k$ set $V(x)=(1+\|x\|^2)^k$. The first and second spatial derivatives are polynomials of degree at most $2k-1$ and $2k-2$, respectively. After multiplication by $b$ and $a=\sigma\sigma^\top$, both terms in the generator grow at most as the $2k$-th power of $\|x\|$. Thus for some $C_k\ge0$,

$$
(\mathcal L_s V)(x)\le C_k V(x).
$$

By Itô's formula the drift of $\mathrm e^{-C_k(s-t)}V(X_s)$ is nonpositive. Stop at $\tau_n\wedge T$, where $\tau_n$ is the first hitting time of radius $n$ used in the proof. The integrand of the stopped stochastic integral is bounded, so the expected stopped value is at most $V(x)$. On $\{M\ge n\}$ we have $\|X_{\tau_n}\|=n$. Consequently,

$$
\mathbb P_{t,x}(M\ge n)
\le\frac{\mathrm e^{C_k(T-t)}V(x)}{(1+n^2)^k}.
$$

For any $p>0$, choose $2k>p$. The bound holds for all real $n>\|x\|$. The tail integral formula now gives

$$
\mathbb E_{t,x}M^p
=\int_0^\infty p z^{p-1}\mathbb P_{t,x}(M>z)\,\mathrm dz
<\infty.
$$

### Tychonoff's example

Set $\psi(v)=\exp(-1/v^2)$ for $v>0$ and consider the power series

$$
w(v,x)=\sum_{j=0}^\infty
\psi^{(j)}(v)\frac{x^{2j}}{(2j)!}.
$$

On the circle $|z-v|=v/4$ in the complex plane we have $|\arg z|<\pi/6$ and $|z|\le5v/4$. Thus $\operatorname{Re}(1/z^2)\ge c/v^2$ for a constant $c>0$ independent of $v$. Cauchy's estimate gives

$$
|\psi^{(j)}(v)|
\le j!\,(4/v)^j\,\mathrm e^{-c/v^2}.
$$

Since $(2j)!\ge(j!)^2$, the terms of an exponential series bound the original terms in absolute value. Differentiating in $v$ replaces $j! (4/v)^j$ in the estimate by $(j+1)! (4/v)^{j+1}$, introducing only the extra factor $4(j+1)/v$. The derivative series therefore converges uniformly for $v$ bounded away from zero and $x$ bounded, which justifies termwise differentiation. Differentiating twice in $x$ and shifting the index gives the same series, so $\partial_vw=\partial_{xx}w$. Summing the bounds for the original series gives

$$
|w(v,x)|\le\exp\!\left(-\frac{c}{v^2}+\frac{4x^2}{v}\right).
$$

Thus $w$ tends uniformly to zero on bounded intervals of $x$ as $v\downarrow0$. Setting $u(t,x)=w((T-t)/2,x)$ gives a solution of the backward heat equation that extends continuously to zero terminal data. Yet $u(t,0)=\psi((T-t)/2)>0$ for $t<T$.

# 图源 / Figure sources

```tikz fig-1
\begin{tikzpicture}[line cap=round,line join=round,>=Stealth]
  \definecolor{sea}{HTML}{176455}
  \definecolor{rust}{HTML}{92351D}
  \fill[sea!5,rounded corners=3pt] (0.09,-1.52) rectangle (4.55,1.52);
  \draw[black!37] (0,-1.55)--(0,1.55) (4.64,-1.55)--(4.64,1.55);
  \draw[->,sea,very thick] (0,2.04) node[left] {$t$} --node[above,midway] {$X_s$} (4.64,2.04) node[right] {$T$};
  \coordinate (S) at (0,0.08);
  \draw[sea,thick] (S)--(.43,.38)--(.69,.32)--(.99,.46)--(1.21,.31)--(1.57,.82)--(1.91,.72)--(2.05,.94)--(2.32,.75)--(2.73,1.08)--(3.06,1.03)--(3.41,.69)--(3.68,.91)--(4.06,.86)--(4.28,1.24)--(4.64,1.13);
  \draw[sea,thick] (S)--(.36,-.12)--(.62,.08)--(.99,-.12)--(1.21,.22)--(1.68,-.06)--(2.03,.04)--(2.25,-.19)--(2.73,-.02)--(2.99,-.16)--(3.27,.04)--(3.64,.13)--(4.08,-.09)--(4.42,.13)--(4.64,0);
  \draw[sea,thick] (S)--(.28,-.32)--(.59,-.27)--(.99,-.65)--(1.15,-.52)--(1.48,-.77)--(1.85,-.57)--(2.21,-.85)--(2.59,-.78)--(2.88,-1.13)--(3.22,-1.25)--(3.53,-.89)--(3.94,-1.05)--(4.21,-.86)--(4.64,-1.19);
  \fill[sea] (S) circle (2.3pt) node[left=2pt] {$x$};
  \foreach \y/\ix in {1.13/1,0/2,-1.19/3}{
    \fill[sea] (4.64,\y) circle (2pt) node[right=2pt] {$y_{\ix}$};
  }
  \draw[<-,rust,very thick] (-.12,-1.99)--(4.76,-1.99);
  \node[rust,anchor=west] at (-.9,-2.5) {$u(t,x)$};
  \node[rust,anchor=east] at (5.55,-2.5) {$u(T,y)=y^2$};
\end{tikzpicture}
```
