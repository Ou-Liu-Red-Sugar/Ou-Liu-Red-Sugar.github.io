+++
order = 2
catalog_order = 452
related = ["brownian-motion", "ito-integral", "quadratic-variation", "stochastic-differential-equation", "martingale", "option-greeks", "black-scholes-formula", "feynman-kac-formula"]
aliases = ["伊藤引理", "Itô formula", "Itô 链式法则", "Itô 公式"]
keywords = [
  "伊藤公式", "Ito 引理", "Ito 公式", "Ito's lemma", "Itô’s lemma", "Itô's formula", "Ito formula", "Itô correction",
  "随机链式法则", "stochastic chain rule", "连续 Itô 过程", "连续半鞅", "二阶修正项",
  "Itô–Tanaka 公式", "Tanaka 公式", "Tanaka's formula", "右局部时", "right local time", "乘积公式", "协变差",
]
passages = [
  { url = "/notes/from-binomial-trees-to-black-scholes/#curvature-and-gamma", order = 13 },
  { url = "/learning/stochastic.pdf#page=106", order = 118 },
  { url = "/learning/stochastic.pdf#page=110", order = 120 },
  { url = "/learning/stochastic.pdf#page=111", order = 120 },
  { url = "/learning/stochastic.pdf#page=112", order = 121 },
  { url = "/learning/stochastic.pdf#page=113", order = 121, example = true },
  { url = "/learning/stochastic.pdf#page=114", order = 121 },
  { url = "/learning/stochastic.pdf#page=121", order = 124 },
  { url = "/learning/stochastic.pdf#page=137", order = 127, example = true },
  { url = "/learning/stochastic.pdf#page=138", order = 127, example = true },
  { url = "/learning/stochastic.pdf#page=139", order = 127, example = true },
]

[[sources]]
collection = "notes"
url = "/learning/stochastic.pdf#page=106"
zh = "随机过程与金融市场 PDF · 命题 4.5、定理 4.6（二次变差）"
en = "Stochastic Processes and Financial Markets PDF · Proposition 4.5 and Theorem 4.6 (quadratic variation)"

[[sources]]
collection = "notes"
url = "/learning/stochastic.pdf#page=110"
zh = "随机过程与金融市场 PDF · 定理 4.13–4.14（Itô 等距与积分的二次变差）"
en = "Stochastic Processes and Financial Markets PDF · Theorems 4.13–4.14 (Itô isometry and quadratic variation of an integral)"

[[sources]]
collection = "notes"
url = "/learning/stochastic.pdf#page=111"
zh = "随机过程与金融市场 PDF · 局部化与原则 4.16（微分记号）"
en = "Stochastic Processes and Financial Markets PDF · Localization and Principle 4.16 (differential notation)"

[[sources]]
collection = "notes"
url = "/learning/stochastic.pdf#page=112"
zh = "随机过程与金融市场 PDF · 图 4.5 与定理 4.17（一维 Itô 公式）"
en = "Stochastic Processes and Financial Markets PDF · Figure 4.5 and Theorem 4.17 (one-dimensional Itô formula)"

[[sources]]
collection = "notes"
url = "/learning/stochastic.pdf#page=113"
zh = "随机过程与金融市场 PDF · 第 4.4 节（平方函数、几何 Brown 运动与对数）"
en = "Stochastic Processes and Financial Markets PDF · Section 4.4 (the square function, geometric Brownian motion and logarithms)"

[[sources]]
collection = "notes"
url = "/learning/stochastic.pdf#page=114"
zh = "随机过程与金融市场 PDF · 定理 4.19 与命题 4.20（多维公式与乘积公式）"
en = "Stochastic Processes and Financial Markets PDF · Theorem 4.19 and Proposition 4.20 (multivariate and product formulas)"

[[sources]]
collection = "notes"
url = "/learning/stochastic.pdf#page=121"
zh = "随机过程与金融市场 PDF · 定理 4.30（Feynman–Kac 公式）"
en = "Stochastic Processes and Financial Markets PDF · Theorem 4.30 (Feynman–Kac formula)"

[[sources]]
collection = "notes"
url = "/learning/stochastic.pdf#page=137"
zh = "随机过程与金融市场 PDF · 第 5.5 节（到期支付与自融资条件）"
en = "Stochastic Processes and Financial Markets PDF · Section 5.5 (terminal payoff and self-financing condition)"

[[sources]]
collection = "notes"
url = "/learning/stochastic.pdf#page=138"
zh = "随机过程与金融市场 PDF · 式 (5.1)–(5.2)（定价方程与风险中性期望）"
en = "Stochastic Processes and Financial Markets PDF · Equations (5.1)–(5.2) (pricing equation and risk-neutral expectation)"

[[sources]]
collection = "notes"
url = "/learning/stochastic.pdf#page=139"
zh = "随机过程与金融市场 PDF · 第 5.5.4 节（Delta 及复制组合）"
en = "Stochastic Processes and Financial Markets PDF · Section 5.5.4 (delta and the replicating portfolio)"

[[sources]]
collection = "notes"
url = "/zh/notes/from-binomial-trees-to-black-scholes/#curvature-and-gamma"
url_en = "/en/notes/from-binomial-trees-to-black-scholes/#curvature-and-gamma"
zh = "从二叉树到 Black–Scholes 与波动率微笑 · 曲率、时间衰减与定价方程"
en = "From Binomial Trees to Black–Scholes and the Volatility Smile · Curvature, time decay and the pricing equation"

[[references]]
author = "Michael R. Tehranchi"
title = "Stochastic Calculus"
url = "https://www.statslab.cam.ac.uk/~mrt31/StoCal/notes.pdf"
lang = "en"
locators = [{ locator = "Chapter 3, §7 (Itô’s formula)", page = 53 }, { locator = "Stochastic integration by parts", page = 55 }]

[[references]]
author = "Sergey Lototsky"
title = "A Summary of Local Time for Semimartingales"
url = "https://dornsife.usc.edu/sergey-lototsky/wp-content/uploads/sites/211/2023/06/LocalTime-summary.pdf"
lang = "en"
locators = [{ locator = "Equations (1), (2) and Basic facts (3) (Itô–Tanaka formula)", page = 1 }]
+++

# Itô 引理

Itô 引理是随机微积分中的链式法则。对 [[brownian-motion|Brown 运动]]取平方时，为什么只用平方函数的一阶导数还不够？

先看平方函数 $f(x)=x^2$。从 $x$ 向右走 $h>0$，用抛物线在 $x$ 处的切线估计，函数值的变化量为 $2xh$。实际的变化量是

$$
(x+h)^2-x^2=2xh+h^2.
$$

若仍从 $x$ 出发，向左走同样远呢？把 $h$ 换成 $-h$，切线给出的变化量反了号，两次估计却都少算了 $h^2$。

![在抛物线上横坐标为 x 的点作切线。从 x 向左或向右移 h，两处的竖箭头都从切线指向抛物线，长度都为 h 的平方。](#fig-1)
*在 $x$ 的两侧，曲线都高于同一条切线。向左和向右各试一次，两次估计的误差不会相互抵消。*

沿一条路径走，把一单位时间等分成 $n$ 段。每段都用起点处的切线估计函数值的变化量，少算的恰好是这一段位移的平方。把这些平方加起来，所得的总误差会随 $n$ 增大而趋于零吗？

若以单位速度向右走，每段走 $1/n$，总误差为 $n(1/n)^2=1/n$。换成二叉树上的对称随机游走，每步向左或向右走 $1/\sqrt n$。方向是随机的，每步增量的平方却都是 $1/n$，所以无论分多少步，总误差都等于 $1$。

再看标准 Brown 运动 $W$。固定 $t>0$，取 $[0,t]$ 的确定性分割 $\pi$。在每个小区间 $[u,v]$ 上，增量 $\Delta W=W_v-W_u$ 的平方本身也是随机的。当分割中最长一段的长度趋于零时，增量平方和却依概率收敛到一个常数，

$$
\sum_{[u,v]\in\pi}(W_v-W_u)^2
\xrightarrow{P}t.
$$

这个极限就是 $W$ 的[[quadratic-variation|二次变差]] $[W]_t$。所以对 Brown 运动取平方时，若只保留一阶项，就会少算 $t$。

换成一般的光滑函数 $f$，在每段起点 $W_u$ 处作 Taylor 展开，二阶项为 $\tfrac12 f''(W_u)(\Delta W)^2$。现在每段增量的平方都带有一个由起点位置决定的权重。Itô 引理给出了这些二阶项之和的极限。

## 陈述

在概率空间 $(\Omega,\mathcal F,P)$ 上，设[[filtration-and-stopping-time|滤流]]（也称滤过）$(\mathcal F_t)_{t\ge0}$ 完备且右连续，$W$ 是关于该滤流的一维标准 Brown 运动。对 $f\in C^2(\mathbb R)$，**Itô 引理**的一元形式为

$$
\begin{aligned}
f(W_t)-f(0)
&=\int_0^t f'(W_s)\,\mathrm dW_s\\
&\quad+\frac12\int_0^t f''(W_s)\,\mathrm ds.
\end{aligned}
$$

右边第一项是 [[ito-integral|Itô 积分]]，第二项是对时间的积分。取 Itô 积分的连续版本，等式就几乎必然对所有 $t\ge0$ 同时成立。这个积分等式也简记为

$$
\mathrm df(W_t)
=f'(W_t)\,\mathrm dW_t+\tfrac12 f''(W_t)\,\mathrm dt.
$$

## 例子

**平方函数.** 取 $f(x)=x^2$。由于 $f''=2$，二阶项的积分恰好是 $t$，于是

$$
W_t^2=2\int_0^t W_s\,\mathrm dW_s+t.
$$

移项就算出了 Brown 运动关于自身的积分，

$$
\int_0^t W_s\,\mathrm dW_s=\frac{W_t^2-t}{2}.
$$

可以用期望检验这个结果。被积过程满足

$$
\mathbb E\int_0^t W_s^2\,\mathrm ds
=\int_0^t s\,\mathrm ds=\frac{t^2}{2}<\infty.
$$

因此这个 Itô 积分的期望为零。由于 $\mathbb E[W_t^2]=t$，算出的 $(W_t^2-t)/2$ 确实有零期望。若漏掉二阶项，得到的 $W_t^2/2$ 在 $t>0$ 时却有正的期望 $t/2$。

**立方函数.** 平方函数的二阶导数是常数。改取 $f(x)=x^3$，二阶导数 $6x$ 就随位置而变。于是每个小区间 $[u,v]$ 上增量平方的权重为 $3W_u$。在极限中，这个权重仍留在时间积分里，

$$
W_t^3
=3\int_0^t W_s^2\,\mathrm dW_s
+3\int_0^t W_s\,\mathrm ds.
$$

## 性质

**连续 Itô 过程.** 仍用上面的滤流和 Brown 运动 $W$。现在考虑既有漂移又有随机波动的过程 $X$。固定 $0<T<\infty$，设 $X_0$ 是 $\mathcal F_0$-可测的实随机变量，实值过程 $\mu,\sigma$ 渐进可测，且几乎必然有

$$
\int_0^T(|\mu_s|+\sigma_s^2)\,\mathrm ds<\infty.
$$

在 $0\le t\le T$ 上，令

$$
X_t=X_0+\int_0^t\mu_s\,\mathrm ds
+\int_0^t\sigma_s\,\mathrm dW_s.
$$

这里可以选一个与 $\sigma$ 关于 $\mathrm dt\otimes P$ 几乎处处相等的可预测过程来定义随机积分。取随机积分的连续版本，就得到连续 Itô 过程 $X$。

漂移部分的路径连续，总变差有限，所以它自身的二次变差和它与随机积分的协变差都为零。因此 $X$ 的二次变差只来自随机积分，

$$
[X]_t=\int_0^t\sigma_s^2\,\mathrm ds.
$$

把 $f(W_t)$ 换成 $f(X_t)$，一阶项随 $X$ 的增量变化，二阶项则按 $[X]$ 的增量累积。现在再允许函数显含时间。即使固定位置 $x$，$f(t,x)$ 也可能随时间变化，这部分变化由时间偏导数给出。

**一般公式.** 设 $f\in C^{1,2}([0,T]\times\mathbb R)$，即 $f$ 及偏导数 $f_t,f_x,f_{xx}$ 都连续。下式中各偏导数均在 $(t,X_t)$ 处取值。Itô 公式为

$$
\begin{aligned}
\mathrm df(t,X_t)
&=f_t\,\mathrm dt+f_x\,\mathrm dX_t\\
&\quad+\tfrac12 f_{xx}\,\mathrm d[X]_t.
\end{aligned}
$$

代入 $X$ 和 $[X]$ 的积分表达式，按 $\mathrm dt$ 和 $\mathrm dW_t$ 合并，得到

$$
\begin{aligned}
\mathrm df(t,X_t)&=b_t\,\mathrm dt+a_t\,\mathrm dW_t,\\
b_t&=f_t+\mu_t f_x+\tfrac12\sigma_t^2 f_{xx},\\
a_t&=\sigma_t f_x.
\end{aligned}
$$

这里的微分式仍表示积分等式。取 $f(t,x)=x^2-t$，令 $X_t=cW_t$，其中 $c$ 为常数。若固定位置不变，经过时间 $\Delta t$，函数值就减少 $\Delta t$。二阶项能补回多少？先看二叉树上从零出发的一步。

![横轴表示走完一步后的位置，纵轴表示位置的平方减去这一步所用的时间。向左或向右走一步，函数值都为零。步幅加倍后，两侧的函数值都等于时间增量的三倍。](#fig-2)
*设 $h=\sqrt{\Delta t}$。在树上，从零走到 $\pm h$，正好抵消时间项。走到 $\pm2h$ 时，位置的平方增加到原来的四倍，多出 $3\Delta t$。*

回到连续过程 $X_t=cW_t$。由 $\mathrm d[X]_t=c^2\,\mathrm dt$，二阶项对漂移率的贡献为 $c^2$。结合时间项，得到

$$
\mathrm d(X_t^2-t)=2X_t\,\mathrm dX_t+(c^2-1)\,\mathrm dt.
$$

取 $c=1$，漂移率为零。把扩散系数加倍至 $c=2$，漂移率就变成 $3$。

**几何 Brown 运动.** 给定常数 $S_0>0$、$\mu\in\mathbb R$ 和 $\sigma>0$，令

$$
S_t=S_0\exp\big((\mu-\tfrac12\sigma^2)t+\sigma W_t\big).
$$

将 Itô 公式用于右边的指数函数，时间项中的 $-\tfrac12\sigma^2S_t\,\mathrm dt$ 与二阶项相消，得到[[stochastic-differential-equation|随机微分方程]]

$$
\mathrm dS_t=\mu S_t\,\mathrm dt+\sigma S_t\,\mathrm dW_t.
$$

再从这个方程求 $\log S_t$ 的变化。由于 $S$ 始终为正，可以在正半轴上对 $\log s$ 应用 Itô 公式。由 $(\log s)''=-1/s^2$，二阶项使 $\log S_t$ 的漂移率比 $S$ 的相对漂移率低 $\sigma^2/2$，

$$
\mathrm d\log S_t=(\mu-\tfrac12\sigma^2)\,\mathrm dt+\sigma\,\mathrm dW_t.
$$

若 $S$ 是股价，$\mu$ 是相对价格变化的漂移率。从 $0$ 到 $t$ 实际取得的对数收益率还取决于这一段的随机波动，

$$
\log\frac{S_t}{S_0}=(\mu-\tfrac12\sigma^2)t+\sigma W_t.
$$

**乘积公式.** 对平方函数，二阶项来自增量的平方。换成两个过程的乘积，就要看同一段时间内两个增量的乘积。设 $X,Y$ 是同一滤流下的连续半鞅，取 $[0,t]$ 的确定性分割。在每个小区间 $[u,v]$ 上记 $\Delta X=X_v-X_u$，$\Delta Y=Y_v-Y_u$，则

$$
\begin{aligned}
X_vY_v-X_uY_u
&=X_u\Delta Y+Y_u\Delta X\\
&\quad+\Delta X\Delta Y.
\end{aligned}
$$

把各段的等式相加。随着分割的网径趋于零，右边前两项的和分别给出两个随机积分，交叉项 $\Delta X\Delta Y$ 的和依概率收敛到**协变差** $[X,Y]_t$。因此随机分部积分公式中多出一项，

$$
\begin{aligned}
\mathrm d(X_tY_t)
&=X_t\,\mathrm dY_t+Y_t\,\mathrm dX_t\\
&\quad+\mathrm d[X,Y]_t.
\end{aligned}
$$

例如，若 $X,Y$ 是二维标准 Brown 运动的两个分量，则 $[X,Y]_t=0$。若两者都取同一个标准 Brown 运动 $W$，这一项就给出 $[W,W]_t=t$，乘积公式也就回到了平方函数的例子。

## 关联

**Delta 对冲与 Gamma.** 在无股息的 [[black-scholes-formula|Black–Scholes 模型]]中，设股价 $S$ 服从几何 Brown 运动，波动率 $\sigma>0$ 和无风险利率 $r$ 均为常数。给定初始股价 $S_0>0$ 和到期日 $0<T<\infty$。考虑一份欧式看涨期权，到期支付为 $(S_T-K)^+$，其中 $K>0$ 是行权价，$y^+=\max\{y,0\}$。

到期支付在 $K$ 处有折点，但在到期前，期权价格 $V(t,s)$ 关于时间连续可微，关于股价二次连续可微。令 $V_t,V_s,V_{ss}$ 表示偏导数，均在 $(t,S_t)$ 处取值。持有一份期权，同时把股票持仓调到 $-\Delta_t$ 股，其中

$$
\Delta_t=V_s,\qquad\Gamma_t=V_{ss}.
$$

由 Itô 公式，这两项持仓在 $t<T$ 时合计产生的交易收益为

$$
\begin{aligned}
&\mathrm dV(t,S_t)-\Delta_t\,\mathrm dS_t\\
&=\big(V_t+\tfrac12\sigma^2 S_t^2\Gamma_t\big)\,\mathrm dt.
\end{aligned}
$$

股票持仓抵消了切线给出的一阶变化，[[option-greeks|Gamma]] 则决定曲线偏离切线所带来的二阶修正。调仓还会引起现金收付，所以左边只计算期权和股票的持仓收益。自融资组合的总收益还包括现金账户的利息。

**定价方程与条件期望.** 若要用股票和现金复制这份期权，股票持仓就应是 $\Delta_t$ 股，现金账户余额为 $C_t=V(t,S_t)-\Delta_t S_t$。若 $C_t<0$，就按利率 $r$ 借入相应金额。在无摩擦、可连续调仓的市场中，自融资要求

$$
\mathrm dV(t,S_t)=\Delta_t\,\mathrm dS_t+rC_t\,\mathrm dt.
$$

把股票持仓的收益移到左边，就能与前面算出的交易收益比较。复制策略要能从任意时刻 $0\le t<T$、任意股价 $s>0$ 出发，因此在每个这样的 $(t,s)$ 处都有 Black–Scholes 方程

$$
V_t+\tfrac12\sigma^2s^2 V_{ss}=r(V-sV_s).
$$

到期时，复制组合应恰好支付 $(s-K)^+$，因此终值条件为 $V(T,s)=(s-K)^+$。

以现金账户为计价单位，在风险中性测度 $Q$ 下，股价的相对漂移率为 $r$。对贴现期权价格 $e^{-rt}V(t,S_t)$ 应用 Itô 公式，定价方程恰使漂移为零，因此贴现价格是局部鞅。要把它写成贴现到期支付的条件期望，还需验证它直到 $T$ 都是[[martingale|真鞅]]。

在 $t<T$ 时，看涨期权的 Delta 满足

$$
\begin{aligned}
\Delta_t&=\Phi(d_1),\qquad \tau=T-t,\\
d_1&=\frac{\log(S_t/K)+(r+\sigma^2/2)\tau}
{\sigma\sqrt\tau}.
\end{aligned}
$$

其中 $\Phi$ 是标准正态分布函数，故 $0\le\Delta_t\le1$。股价在 $Q$ 下的二阶矩为

$$
\mathbb E_Q[S_t^2]=S_0^2e^{(2r+\sigma^2)t},
$$

在 $[0,T]$ 上有界。因此贴现价格的扩散系数 $e^{-rt}\sigma S_t\Delta_t$ 在这段时间内平方可积，所得的随机积分也是平方可积鞅。期权价格在到期时连续趋于支付额，因而贴现价格的鞅性质一直成立到 $T$。由此得到

$$
\begin{aligned}
V(t,S_t)
&=e^{-r(T-t)}\\
&\quad\cdot\mathbb E_Q[(S_T-K)^+\mid\mathcal F_t].
\end{aligned}
$$

这就是 [[feynman-kac-formula|Feynman–Kac 公式]]在无中间支付、利率恒定时的一个例子。

## 补充

### 一元公式的证明

先设 $f$ 有紧支集。固定 $t>0$，取 $[0,t]$ 的确定性分割 $\pi$，记最长小区间的长度为 $|\pi|$。在每个 $[u,v]\in\pi$ 上，令 $\Delta W=W_v-W_u$。在 $W_u$ 处展开，

$$
\begin{aligned}
f(W_v)-f(W_u)
&=f'(W_u)\Delta W\\
&\quad+\tfrac12 f''(W_u)(\Delta W)^2\\
&\quad+r_{uv}.
\end{aligned}
$$

各段左边相加，只剩 $f(W_t)-f(0)$。以下让 $|\pi|\to0$。

**一阶项.** 令 $H_s^\pi=f'(W_u)$（$u<s\le v$），$H_0^\pi=f'(0)$。一阶项之和就是这个简单可预测过程的 Itô 积分。由于 $W$ 的路径几乎必然连续，$H_s^\pi$ 在网径趋于零时几乎必然趋于 $f'(W_s)$。又因 $f'$ 有界，由控制收敛定理得

$$
\mathbb E\int_0^t|H_s^\pi-f'(W_s)|^2\,\mathrm ds\to0.
$$

由 Itô 等距，一阶项之和在均方意义下收敛到 $\int_0^t f'(W_s)\,\mathrm dW_s$。

**二阶项.** 在二阶项的和中，能否把每段的 $(\Delta W)^2$ 换成 $v-u$ 而不改变极限？每段的权重都取决于 $W_u$，所以要估计加权后的总误差。先略去公因子 $\tfrac12$，令

$$
Z_{uv}=f''(W_u)\big((\Delta W)^2-(v-u)\big).
$$

给定 $\mathcal F_u$，权重已知，增量仍服从 $\mathcal N(0,v-u)$。因此 $Z_{uv}$ 的条件均值为零，条件二阶矩为 $2 f''(W_u)^2(v-u)^2$。前面各段的误差都是 $\mathcal F_u$-可测的，所以 $Z_{uv}$ 与前面任一段误差的乘积的期望为零。记 $M=\sup_x|f''(x)|$，则

$$
\begin{aligned}
\mathbb E\Big|\sum_{[u,v]\in\pi} Z_{uv}\Big|^2
&\le 2M^2\sum_{[u,v]\in\pi}(v-u)^2\\
&\le 2M^2t|\pi|.
\end{aligned}
$$

因此替换前后两个和的差在均方意义下趋于零。替换后的和是连续函数 $s\mapsto\tfrac12 f''(W_s)$ 的左端点 Riemann 和，故原二阶项之和依概率收敛到 $\tfrac12\int_0^t f''(W_s)\,\mathrm ds$。

**余项.** 用 $\omega$ 表示 $f''$ 的连续模，即

$$
\omega(\delta)=\sup_{|x-y|\le\delta}|f''(x)-f''(y)|.
$$

记 $m_\pi=\max_{[u,v]\in\pi}|W_v-W_u|$。由 Taylor 余项估计，

$$
\sum_{[u,v]\in\pi}|r_{uv}|
\le\tfrac12\omega(m_\pi)\sum_{[u,v]\in\pi}(\Delta W)^2.
$$

由路径的连续性，$m_\pi$ 几乎必然趋于零。又因 $f''$ 一致连续，$\omega(m_\pi)$ 也趋于零。增量平方和依概率趋于 $t$，故余项之和依概率趋于零。

合并三项就得到固定时刻的等式。先取所有非负有理时刻，除去可数个零概率事件，再利用两边的连续性，便得到所有时刻同时成立的等式。

**去掉紧支集假设.** 对每个正整数 $n$，取紧支集的 $C^2$ 函数 $f_n$，使它在 $[-n,n]$ 的某个邻域内等于 $f$。令

$$
\tau_n=\inf\{s\ge0:|W_s|\ge n\},
$$

约定空集的下确界为 $+\infty$。在 $t\wedge\tau_n$ 处应用 $f_n$ 的等式。到此时为止，$f_n$ 及前两阶导数沿路径都与 $f$ 及相应导数相同，停止后的积分也就相同。几乎每条路径在每个有限时间区间上都有界，所以 $\tau_n\uparrow\infty$ 几乎必然成立。这就给出一般情形。

### 连续半鞅的多维公式

设 $X=(X^1,\ldots,X^d)$ 的各分量是同一滤流下的连续半鞅。每个分量都可写成连续局部鞅与连续有限变差过程之和。对 $g\in C^2(\mathbb R^d)$，记 $g_i$ 和 $g_{ij}$ 分别为一阶和二阶偏导数，均在 $X_t$ 处取值。则

$$
\begin{aligned}
\mathrm dg(X_t)&=\sum_{i=1}^d g_i\,\mathrm dX_t^i\\
&\quad+\tfrac12\sum_{i,j=1}^d g_{ij}\,\mathrm d[X^i,X^j]_t.
\end{aligned}
$$

取 $d=2$，$g(x,y)=xy$。两项纯二阶导数都为零，两个混合偏导数都为 $1$。又因 $[X^1,X^2]=[X^2,X^1]$，两个带 $\tfrac12$ 的交叉项合起来正好得到乘积公式中的协变差。

### 折点与 Tanaka 公式

如果函数在一点连一阶导数都不存在，二阶修正项该怎样理解？以行权价为 $K$ 的看涨期权为例。它的到期支付函数 $g(x)=(x-K)^+=\max\{x-K,0\}$ 在 $K$ 处有折点。左导数 $g'_-(x)=\mathbf1_{\{x>K\}}$ 在 $K$ 处仍取 $0$，越过 $K$ 才变为 $1$。因此分布意义下的二阶导数是点质量 $\delta_K$。

要写出折点处的修正项，先引入局部时。设 $X$ 是实值连续半鞅，取关于水平 $a$ 右连续的**右局部时** $L_t^a(X)$。采用下式中的归一化约定，其中对每个固定的 $t,a$ 都取依概率极限。

$$
L_t^a(X)=\lim_{\varepsilon\downarrow0}
\frac1\varepsilon\int_0^t
\mathbf1_{\{a\le X_s<a+\varepsilon\}}\,\mathrm d[X]_s.
$$

积分记录 $X$ 位于 $[a,a+\varepsilon)$ 时累积的二次变差。**Tanaka 公式**给出

$$
\begin{aligned}
&(X_t-K)^+-(X_0-K)^+\\
&=\int_0^t\mathbf1_{\{X_s>K\}}\,\mathrm dX_s
+\tfrac12 L_t^K(X).
\end{aligned}
$$

一般地，对有限值凸函数 $g\colon\mathbb R\to\mathbb R$，其分布意义下的二阶导数是非负测度。Itô–Tanaka 公式为

$$
\begin{aligned}
g(X_t)-g(X_0)
&=\int_0^t g'_-(X_s)\,\mathrm dX_s\\
&\quad+\tfrac12\int_{\mathbb R} L_t^a(X)\,g''(\mathrm da).
\end{aligned}
$$

对看涨期权的支付函数，测度 $\delta_K$ 只取出 $K$ 处的局部时。若 $g$ 还二次连续可微，局部时满足以下积分关系，

$$
\int_{\mathbb R}L_t^a(X)g''(a)\,\mathrm da
=\int_0^t g''(X_s)\,\mathrm d[X]_s.
$$

这时就得到光滑函数的 Itô 公式。

# Itô's lemma

Itô’s lemma is the chain rule of stochastic calculus. Why is the first derivative alone insufficient when we square [[brownian-motion|Brownian motion]]?

Consider the parabola $y=x^2$. Move a distance $h>0$ to the right from $x$. The tangent at $x$ predicts a change of $2xh$, while the actual change is

$$
(x+h)^2-x^2=2xh+h^2.
$$

Now start again at $x$ and move the same distance to the left. Replacing $h$ by $-h$ reverses the sign of the linear term. In both directions the tangent underestimates the change by $h^2$.

![The tangent touches the parabola at the point with horizontal coordinate x. At x minus h and x plus h, arrows of length h squared point from the tangent to the curve.](#fig-1)
*The curve lies above the same tangent on both sides of $x$. The errors from the two possible moves have the same sign.*

Now follow a path over one unit of time, divided into $n$ equal intervals. On each interval use the tangent at the starting position to estimate the change in the square. The error on that interval is the square of the displacement. Does the sum of these errors tend to zero as $n$ increases?

If we move to the right at unit speed, each step is $1/n$ and the errors add up to $n(1/n)^2=1/n$. On a symmetric binomial tree the walk moves $1/\sqrt n$ to the left or right. Only the direction is random. Each squared increment is $1/n$, so the total error is $1$ for every $n$.

For standard Brownian motion $W$, even the square of the increment $\Delta W=W_v-W_u$ over $[u,v]$ is random. Fix $t>0$ and take a deterministic partition $\pi$ of $[0,t]$. As the length of its longest interval tends to zero, the sum of squared increments converges in probability to a constant,

$$
\sum_{[u,v]\in\pi}(W_v-W_u)^2
\xrightarrow{P}t.
$$

This limit is the [[quadratic-variation|quadratic variation]] $[W]_t$ of $W$. Keeping only the linear terms would therefore underestimate the change in the square by $t$.

For a general smooth function $f$, the quadratic term in the Taylor expansion about $W_u$ is $\tfrac12 f''(W_u)(\Delta W)^2$. Each squared increment now carries a weight determined by the position at the start of its interval. Itô’s lemma gives the limit of the sum of these terms.

## Statement

Let $(\Omega,\mathcal F,P)$ be a probability space with a complete, right-continuous [[filtration-and-stopping-time|filtration]] $(\mathcal F_t)_{t\ge0}$. Let $W$ be a one-dimensional standard Brownian motion with respect to this filtration. For $f\in C^2(\mathbb R)$, the one-variable form of **Itô’s lemma** is

$$
\begin{aligned}
f(W_t)-f(0)
&=\int_0^t f'(W_s)\,\mathrm dW_s\\
&\quad+\frac12\int_0^t f''(W_s)\,\mathrm ds.
\end{aligned}
$$

The first term on the right is an [[ito-integral|Itô integral]], and the second is an integral with respect to time. If we take the continuous version of the Itô integral, the identity holds almost surely for all $t\ge0$ simultaneously. In differential notation this same identity reads

$$
\mathrm df(W_t)
=f'(W_t)\,\mathrm dW_t+\tfrac12 f''(W_t)\,\mathrm dt.
$$

## Examples

**The square.** For $f(x)=x^2$ we have $f''=2$, so the second term is exactly $t$. Thus

$$
W_t^2=2\int_0^t W_s\,\mathrm dW_s+t.
$$

Solving for the integral of Brownian motion against itself gives

$$
\int_0^t W_s\,\mathrm dW_s=\frac{W_t^2-t}{2}.
$$

We can check this result by taking expectations. The integrand is square-integrable since

$$
\mathbb E\int_0^t W_s^2\,\mathrm ds
=\int_0^t s\,\mathrm ds=\frac{t^2}{2}<\infty.
$$

The Itô integral therefore has mean zero. Since $\mathbb E[W_t^2]=t$, the expression $(W_t^2-t)/2$ indeed has mean zero. Omitting the second-order term would give $W_t^2/2$, whose mean $t/2$ is positive for $t>0$.

**The cube.** For $f(x)=x^3$, the second derivative $6x$ varies with position. The squared increment on each interval $[u,v]$ carries the weight $3W_u$. In the limit this weight appears inside the time integral,

$$
W_t^3
=3\int_0^t W_s^2\,\mathrm dW_s
+3\int_0^t W_s\,\mathrm ds.
$$

## Properties

**Continuous Itô processes.** Keep the same filtration and Brownian motion $W$. Consider a process $X$ with a drift term and a stochastic integral. Fix $0<T<\infty$. Let $X_0$ be a real $\mathcal F_0$-measurable random variable and $\mu,\sigma$ progressively measurable real processes satisfying

$$
\int_0^T(|\mu_s|+\sigma_s^2)\,\mathrm ds<\infty
$$

almost surely. For $0\le t\le T$, put

$$
X_t=X_0+\int_0^t\mu_s\,\mathrm ds
+\int_0^t\sigma_s\,\mathrm dW_s.
$$

For the stochastic integral we may use a predictable process equal to $\sigma$ almost everywhere with respect to $\mathrm dt\otimes P$. Taking the continuous version of the integral gives a continuous Itô process $X$.

The drift part is continuous and of finite variation. Its quadratic variation and its covariation with the stochastic integral both vanish. Thus only the stochastic integral contributes to the quadratic variation of $X$,

$$
[X]_t=\int_0^t\sigma_s^2\,\mathrm ds.
$$

When we replace $f(W_t)$ by $f(X_t)$, the linear term depends on increments of $X$, while the second-order term accumulates against $[X]$. Now let the function also depend explicitly on time. Even at a fixed position $x$, the value of $f(t,x)$ can change with time. The partial derivative with respect to time accounts for this change.

**General formula.** Suppose $f\in C^{1,2}([0,T]\times\mathbb R)$, meaning that $f$ and its partial derivatives $f_t,f_x,f_{xx}$ are continuous. With all derivatives evaluated at $(t,X_t)$, Itô’s formula gives

$$
\begin{aligned}
\mathrm df(t,X_t)
&=f_t\,\mathrm dt+f_x\,\mathrm dX_t\\
&\quad+\tfrac12 f_{xx}\,\mathrm d[X]_t.
\end{aligned}
$$

Substitute the expressions for $X$ and $[X]$ and collect the terms in $\mathrm dt$ and $\mathrm dW_t$ to obtain

$$
\begin{aligned}
\mathrm df(t,X_t)&=b_t\,\mathrm dt+a_t\,\mathrm dW_t,\\
b_t&=f_t+\mu_t f_x+\tfrac12\sigma_t^2 f_{xx},\\
a_t&=\sigma_t f_x.
\end{aligned}
$$

These differentials still stand for integral identities. For example, take $f(t,x)=x^2-t$ and $X_t=cW_t$ for a constant $c$. Over a time step $\Delta t$ the function decreases by $\Delta t$ if the position is held fixed. How much of this decrease does the second-order term offset? First consider a single step from zero on the binomial tree.

![One step from zero on a binomial tree. The horizontal axis gives the new position and the vertical axis its square minus the time step. Both shorter moves give zero and both moves of twice the size give three times the time step.](#fig-2)
*Let $h=\sqrt{\Delta t}$. A step from zero to $\pm h$ exactly offsets the time term. Doubling the step to $\pm2h$ quadruples its square and leaves a net gain of $3\Delta t$.*

For the continuous process $X_t=cW_t$, we have $\mathrm d[X]_t=c^2\,\mathrm dt$. The second-order term therefore contributes $c^2$ to the drift rate. Combining it with the time derivative gives

$$
\mathrm d(X_t^2-t)=2X_t\,\mathrm dX_t+(c^2-1)\,\mathrm dt.
$$

The drift rate is zero for $c=1$. Doubling the diffusion coefficient to $c=2$ raises the drift rate to $3$.

**Geometric Brownian motion.** Fix constants $S_0>0$, $\mu\in\mathbb R$ and $\sigma>0$. Set

$$
S_t=S_0\exp\big((\mu-\tfrac12\sigma^2)t+\sigma W_t\big).
$$

Apply Itô’s formula to the exponential on the right. The term $-\tfrac12\sigma^2 S_t\,\mathrm dt$ from the time derivative cancels the second-order term, giving the [[stochastic-differential-equation|stochastic differential equation]]

$$
\mathrm dS_t=\mu S_t\,\mathrm dt+\sigma S_t\,\mathrm dW_t.
$$

We can also use this equation to find the change in $\log S_t$. Since $S$ stays positive, we may apply Itô’s formula to the logarithm on the positive half-line. The second derivative is $-1/s^2$, so the drift rate of $\log S_t$ is $\sigma^2/2$ below the relative drift rate of $S$. We obtain

$$
\mathrm d\log S_t=(\mu-\tfrac12\sigma^2)\,\mathrm dt+\sigma\,\mathrm dW_t.
$$

If $S$ is a stock price, $\mu$ is the drift rate of the relative price change. The realized log return over $[0,t]$ also depends on the random movement during that interval,

$$
\log\frac{S_t}{S_0}=(\mu-\tfrac12\sigma^2)t+\sigma W_t.
$$

**Product rule.** In the formula for the square, the correction comes from squared increments. For a product of two processes, it comes from products of increments over the same interval. Let $X,Y$ be continuous semimartingales with respect to the same filtration. Take a deterministic partition of $[0,t]$. For each subinterval $[u,v]$, write $\Delta X=X_v-X_u$ and $\Delta Y=Y_v-Y_u$. Then

$$
\begin{aligned}
X_vY_v-X_uY_u
&=X_u\Delta Y+Y_u\Delta X\\
&\quad+\Delta X\Delta Y.
\end{aligned}
$$

Sum over the partition and let the mesh tend to zero. The first two terms on the right give the two stochastic integrals. The sum of the cross terms $\Delta X\Delta Y$ converges in probability to the **quadratic covariation** $[X,Y]_t$. This gives the extra term in stochastic integration by parts,

$$
\begin{aligned}
\mathrm d(X_tY_t)
&=X_t\,\mathrm dY_t+Y_t\,\mathrm dX_t\\
&\quad+\mathrm d[X,Y]_t.
\end{aligned}
$$

For example, if $X,Y$ are the two components of a standard two-dimensional Brownian motion, $[X,Y]_t=0$. If both processes are the same standard Brownian motion $W$, then $[W,W]_t=t$ and the product rule recovers the formula for the square.

## Connections

**Delta hedging and gamma.** In the [[black-scholes-formula|Black–Scholes model]] without dividends, let the stock price $S$ follow a geometric Brownian motion with constant volatility $\sigma>0$ and constant risk-free rate $r$. Fix the initial price $S_0>0$ and a maturity $0<T<\infty$. Consider a European call with strike $K>0$. Its payoff at $T$ is $(S_T-K)^+$, where $y^+=\max\{y,0\}$.

The payoff has a kink at $K$, but the price $V(t,s)$ before maturity is once continuously differentiable in time and twice continuously differentiable in the stock price. Write $V_t,V_s,V_{ss}$ for partial derivatives evaluated at $(t,S_t)$. Hold one call and adjust the stock position to $-\Delta_t$ shares, where

$$
\Delta_t=V_s,\qquad\Gamma_t=V_{ss}.
$$

By Itô’s formula, the combined gain from the two positions for $t<T$ is

$$
\begin{aligned}
&\mathrm dV(t,S_t)-\Delta_t\,\mathrm dS_t\\
&=\big(V_t+\tfrac12\sigma^2 S_t^2\Gamma_t\big)\,\mathrm dt.
\end{aligned}
$$

The stock position offsets the change along the tangent. [[option-greeks|Gamma]] determines the second-order correction for the gap between the curve and its tangent. The left side measures the gain on the call and stock alone. Rebalancing moves money into or out of the cash account, and a self-financing portfolio also earns or pays interest on its cash balance.

**The pricing equation and conditional expectation.** To replicate the call using stock and cash, hold $\Delta_t$ shares and keep $C_t=V(t,S_t)-\Delta_t S_t$ in the cash account. A negative balance represents borrowing at rate $r$. With continuous trading and no frictions, self-financing requires

$$
\mathrm dV(t,S_t)=\Delta_t\,\mathrm dS_t+rC_t\,\mathrm dt.
$$

Subtract the gain on the stock from both sides and compare the result with the gain on the hedged call. Replication must work from any starting time $0\le t<T$ and price $s>0$. Thus at each such $(t,s)$ we obtain the Black–Scholes equation

$$
V_t+\tfrac12\sigma^2s^2 V_{ss}=r(V-sV_s).
$$

At maturity the replicating portfolio must pay $(s-K)^+$, giving the terminal condition $V(T,s)=(s-K)^+$.

Under the risk-neutral measure $Q$ associated with the cash account, the relative drift rate of the stock is $r$. Apply Itô’s formula to the discounted option price $e^{-rt}V(t,S_t)$. The pricing equation makes its drift vanish, so the discounted price is a local martingale. To identify it with the conditional expectation of the discounted payoff, we must verify that it is a true [[martingale|martingale]] up to and including $T$.

For $t<T$, the call delta is

$$
\begin{aligned}
\Delta_t&=\Phi(d_1),\qquad \tau=T-t,\\
d_1&=\frac{\log(S_t/K)+(r+\sigma^2/2)\tau}
{\sigma\sqrt\tau}.
\end{aligned}
$$

Here $\Phi$ is the standard normal distribution function, so $0\le\Delta_t\le1$. Under $Q$ the second moment

$$
\mathbb E_Q[S_t^2]=S_0^2e^{(2r+\sigma^2)t}
$$

is bounded on $[0,T]$. The diffusion coefficient $e^{-rt}\sigma S_t\Delta_t$ of the discounted price is therefore square-integrable over the full interval, so the stochastic integral is a square-integrable martingale. Since the option price tends to the payoff at maturity, the martingale property of the discounted price extends to $T$. Hence

$$
\begin{aligned}
V(t,S_t)
&=e^{-r(T-t)}\\
&\quad\cdot\mathbb E_Q[(S_T-K)^+\mid\mathcal F_t].
\end{aligned}
$$

This is an instance of the [[feynman-kac-formula|Feynman–Kac formula]] with a constant interest rate and no intermediate payments.

## Supplements

### Proof of the one-variable formula

First assume $f$ has compact support. Fix $t>0$ and a deterministic partition $\pi$ of $[0,t]$. Let $|\pi|$ be the length of the longest subinterval. On each $[u,v]\in\pi$, put $\Delta W=W_v-W_u$ and expand about $W_u$,

$$
\begin{aligned}
f(W_v)-f(W_u)
&=f'(W_u)\Delta W\\
&\quad+\tfrac12 f''(W_u)(\Delta W)^2\\
&\quad+r_{uv}.
\end{aligned}
$$

The left sides telescope to $f(W_t)-f(0)$. Let $|\pi|\to0$.

**Linear terms.** Set $H_s^\pi=f'(W_u)$ for $u<s\le v$ and $H_0^\pi=f'(0)$. The linear terms sum to the Itô integral of this simple predictable process. By continuity of the paths of $W$, $H_s^\pi$ tends to $f'(W_s)$ almost surely as the mesh tends to zero. Since $f'$ is bounded, dominated convergence gives

$$
\mathbb E\int_0^t|H_s^\pi-f'(W_s)|^2\,\mathrm ds\to0.
$$

By the Itô isometry the sum converges in mean square to $\int_0^t f'(W_s)\,\mathrm dW_s$.

**Quadratic terms.** Can we replace $(\Delta W)^2$ by $v-u$ in the sum without changing its limit? The weight depends on $W_u$, so we must estimate the total weighted error. Setting aside the common factor $\tfrac12$, write

$$
Z_{uv}=f''(W_u)\big((\Delta W)^2-(v-u)\big).
$$

Given $\mathcal F_u$, the weight is known and the increment still has law $\mathcal N(0,v-u)$. Thus $Z_{uv}$ has conditional mean zero and conditional second moment $2 f''(W_u)^2(v-u)^2$. Each earlier error is $\mathcal F_u$-measurable, so the product of any two distinct errors has mean zero. With $M=\sup_x|f''(x)|$,

$$
\begin{aligned}
\mathbb E\Big|\sum_{[u,v]\in\pi} Z_{uv}\Big|^2
&\le 2M^2\sum_{[u,v]\in\pi}(v-u)^2\\
&\le 2M^2t|\pi|.
\end{aligned}
$$

Thus the difference between the two sums tends to zero in mean square. The modified sum is a left Riemann sum for the continuous function $s\mapsto\tfrac12 f''(W_s)$. The original sum therefore converges in probability to $\tfrac12\int_0^t f''(W_s)\,\mathrm ds$.

**Remainders.** Let $\omega$ be the modulus of continuity of $f''$,

$$
\omega(\delta)=\sup_{|x-y|\le\delta}|f''(x)-f''(y)|.
$$

With $m_\pi=\max_{[u,v]\in\pi}|W_v-W_u|$, Taylor’s theorem gives

$$
\sum_{[u,v]\in\pi}|r_{uv}|
\le\tfrac12\omega(m_\pi)\sum_{[u,v]\in\pi}(\Delta W)^2.
$$

Path continuity gives $m_\pi\to0$ almost surely. By uniform continuity of $f''$, $\omega(m_\pi)$ tends to zero as well. The sum of squared increments converges in probability to $t$, so the sum of the remainders converges in probability to zero.

Combining the three limits proves the identity at a fixed time. Taking all nonnegative rational times first excludes only a countable union of null events. Continuity of both sides then gives the identity at every time on the same event of probability one.

**Removing the compact support assumption.** For each positive integer $n$, choose a compactly supported $C^2$ function $f_n$ that agrees with $f$ on a neighborhood of $[-n,n]$. Set

$$
\tau_n=\inf\{s\ge0:|W_s|\ge n\},
$$

with $\inf\varnothing=+\infty$. Apply the identity for $f_n$ at $t\wedge\tau_n$. Up to that time the functions and their first two derivatives agree along the path, so the stopped integrals agree as well. Almost every path is bounded on every compact time interval. Thus $\tau_n\uparrow\infty$ almost surely, giving the general result.

### Multivariate formula for continuous semimartingales

Let $X=(X^1,\ldots,X^d)$ have continuous semimartingale components with respect to the same filtration. Each is the sum of a continuous local martingale and a continuous finite variation process. For $g\in C^2(\mathbb R^d)$, write $g_i$ and $g_{ij}$ for first and second partial derivatives evaluated at $X_t$. Then

$$
\begin{aligned}
\mathrm dg(X_t)&=\sum_{i=1}^d g_i\,\mathrm dX_t^i\\
&\quad+\tfrac12\sum_{i,j=1}^d g_{ij}\,\mathrm d[X^i,X^j]_t.
\end{aligned}
$$

For $d=2$ and $g(x,y)=xy$, the two pure second derivatives vanish and both mixed derivatives equal $1$. Since $[X^1,X^2]=[X^2,X^1]$, the two factors of $\tfrac12$ combine to give precisely the covariation term in the product rule.

### A kink and Tanaka’s formula

What becomes of the second-order term at a point where even the first derivative fails to exist? A call with strike $K$ has payoff $g(x)=(x-K)^+=\max\{x-K,0\}$. It has a kink at $K$. The left derivative $g'_-(x)=\mathbf1_{\{x>K\}}$ is still zero at $K$ and equals one to its right. Thus the distributional second derivative is the point mass $\delta_K$.

For a real continuous semimartingale $X$, use the **right local time** $L_t^a(X)$, right-continuous in the level $a$. The normalization is given by the following limit in probability for each fixed $t,a$,

$$
L_t^a(X)=\lim_{\varepsilon\downarrow0}
\frac1\varepsilon\int_0^t
\mathbf1_{\{a\le X_s<a+\varepsilon\}}\,\mathrm d[X]_s.
$$

The integral measures the quadratic variation accumulated while $X$ lies in $[a,a+\varepsilon)$. The correction at the strike appears in **Tanaka’s formula**,

$$
\begin{aligned}
&(X_t-K)^+-(X_0-K)^+\\
&=\int_0^t\mathbf1_{\{X_s>K\}}\,\mathrm dX_s
+\tfrac12 L_t^K(X).
\end{aligned}
$$

More generally, the distributional second derivative of a finite convex function $g\colon\mathbb R\to\mathbb R$ is a nonnegative measure. The Itô–Tanaka formula is

$$
\begin{aligned}
g(X_t)-g(X_0)
&=\int_0^t g'_-(X_s)\,\mathrm dX_s\\
&\quad+\tfrac12\int_{\mathbb R} L_t^a(X)\,g''(\mathrm da).
\end{aligned}
$$

For the call payoff the measure $\delta_K$ picks out the local time at $K$. When $g$ is also twice continuously differentiable, the occupation time formula gives

$$
\int_{\mathbb R}L_t^a(X)g''(a)\,\mathrm da
=\int_0^t g''(X_s)\,\mathrm d[X]_s.
$$

This recovers Itô’s formula for smooth functions.

# 图源 / Figure sources

```tikz fig-1 zh
\begin{tikzpicture}[line cap=round,line join=round,>=stealth,font=\large]
  \definecolor{sea}{HTML}{176455}
  \definecolor{rust}{HTML}{92351D}
  \foreach \u/\l in {-2/{x-h},0/x,2/{x+h}}{
    \draw[black!42,densely dashed] (\u,-1.68)--(\u,{.325*(\u)^2+.57*\u});
    \node[below] at (\u,-1.68) {$\l$};
  }
  \draw[black!70,dashed,domain=-2.65:2.65] plot (\x,{.57*\x});
  \node[below right] at (2,1.13) {切线};
  \draw[sea,line width=1.12pt,samples=75,domain=-2.65:2.22] plot (\x,{.325*(\x)^2+.57*\x});
  \node[text=sea] at (-.55,2.04) {$f(u)=u^2$};
  \fill[sea] (0,0) circle(2pt);
  \foreach \u in {-2,2} {
    \draw[->,rust,very thick] (\u,{.57*\u})--(\u,{.325*(\u)^2+.57*\u});
    \fill[rust] (\u,{.325*(\u)^2+.57*\u}) circle(1.75pt) (\u,{.57*\u}) circle(1.55pt);
  }
  \node[left,text=rust] at (-2,-.49) {$h^2$};
  \node[right,text=rust] at (2,1.79) {$h^2$};
\end{tikzpicture}
```

```tikz fig-1 en
\begin{tikzpicture}[line cap=round,line join=round,>=stealth,font=\large]
  \definecolor{sea}{HTML}{176455}
  \definecolor{rust}{HTML}{92351D}
  \foreach \u/\l in {-2/{x-h},0/x,2/{x+h}}{
    \draw[black!42,densely dashed] (\u,-1.68)--(\u,{.325*(\u)^2+.57*\u});
    \node[below] at (\u,-1.68) {$\l$};
  }
  \draw[black!70,dashed,domain=-2.65:2.65] plot (\x,{.57*\x});
  \node[below right] at (2,1.13) {Tangent};
  \draw[sea,line width=1.12pt,samples=75,domain=-2.65:2.22] plot (\x,{.325*(\x)^2+.57*\x});
  \node[text=sea] at (-.55,2.04) {$f(u)=u^2$};
  \fill[sea] (0,0) circle(2pt);
  \foreach \u in {-2,2} {
    \draw[->,rust,very thick] (\u,{.57*\u})--(\u,{.325*(\u)^2+.57*\u});
    \fill[rust] (\u,{.325*(\u)^2+.57*\u}) circle(1.75pt) (\u,{.57*\u}) circle(1.55pt);
  }
  \node[left,text=rust] at (-2,-.49) {$h^2$};
  \node[right,text=rust] at (2,1.79) {$h^2$};
\end{tikzpicture}
```

```tikz fig-2
\begin{tikzpicture}[line cap=round,line join=round,>=stealth,font=\large]
  \definecolor{sea}{HTML}{176455}
  \definecolor{rust}{HTML}{92351D}
  \draw[->,black!70] (-2.75,0)--(3.04,0) node[right] {$x$};
  \draw[->,black!70] (0,-1.16)--(0,3.3) node[above] {$x^2-\Delta t$};
  \draw[black!50,densely dashed] (-2.4,2.55)--(2.4,2.55);
  \node[above left,text=rust] at (-.05,2.55) {$3\Delta t$};
  \foreach \x/\l in {-2/{-2h},-1/{-h},1/h,2/{2h}}{
    \draw[black!36,densely dotted] ({1.2*\x},-1.2)--({1.2*\x},{.85*((\x)^2-1)});
    \node[below] at ({1.2*\x},-1.2) {$\l$};
  }
  \draw[sea,line width=1.1pt,samples=75,domain=-2.08:2.08] plot ({1.2*\x},{.85*((\x)^2-1)});
  \foreach \x in {1,-1}{
    \fill[sea] ({1.2*\x},0) circle(2.6pt);
    \fill[rust] ({2.4*\x},2.55) circle(2.6pt);
  }
  \node[above left] at (0,0) {$0$};
  \node[below right,inner sep=1.5pt] at (0,-.85) {$-\Delta t$};
\end{tikzpicture}
```
