+++
order = 8
catalog_order = 458
related = ["ito-integral", "ito-lemma", "brownian-motion", "filtration-and-stopping-time", "markov-process", "feynman-kac-formula", "girsanov-theorem", "quadratic-variation", "martingale"]
aliases = ["SDE"]
keywords = [
  "强解与弱解", "Lipschitz 适定性", "强解", "弱解", "路径唯一性", "分布唯一性", "strong solution", "weak solution",
  "pathwise uniqueness", "uniqueness in law", "几何 Brown 运动", "geometric Brownian motion", "GBM", "OU 过程", "Ornstein–Uhlenbeck process",
  "Cox–Ingersoll–Ross", "CIR 模型", "平方根扩散", "Feller 条件", "Tanaka 方程", "Tanaka equation", "Yamada–Watanabe 定理",
  "Euler–Maruyama", "Milstein", "有限时间爆破", "finite-time explosion", "Vasicek", "Heston", "Fokker–Planck 方程",
]
passages = [
  { url = "/learning/stochastic.pdf#page=115", order = 122 },
  { url = "/learning/stochastic.pdf#page=116", order = 122, example = true },
  { url = "/learning/stochastic.pdf#page=117", order = 122, example = true },
  { url = "/learning/stochastic.pdf#page=120", order = 124 },
  { url = "/learning/stochastic.pdf#page=121", order = 124 },
  { url = "/learning/stochastic.pdf#page=178", order = 137, example = true },
]

[[sources]]
collection = "notes"
url = "/learning/stochastic.pdf#page=115"
zh = "随机过程与金融市场 PDF · 定义 4.21–4.23 与定理 4.24（解、唯一性及 Picard 迭代）"
en = "Stochastic Processes and Financial Markets PDF · Definitions 4.21–4.23 and Theorem 4.24 (solutions, uniqueness and Picard iteration)"

[[sources]]
collection = "notes"
url = "/learning/stochastic.pdf#page=116"
zh = "随机过程与金融市场 PDF · 定理 4.24 的证明、图 4.6 与几何 Brown 运动"
en = "Stochastic Processes and Financial Markets PDF · Proof of Theorem 4.24, Figure 4.6 and geometric Brownian motion"

[[sources]]
collection = "notes"
url = "/learning/stochastic.pdf#page=117"
zh = "随机过程与金融市场 PDF · Ornstein–Uhlenbeck 过程、CIR 过程与 Feller 条件"
en = "Stochastic Processes and Financial Markets PDF · Ornstein–Uhlenbeck and CIR processes and the Feller condition"

[[sources]]
collection = "notes"
url = "/learning/stochastic.pdf#page=120"
zh = "随机过程与金融市场 PDF · 生成元与定理 4.29（Kolmogorov 后向方程）"
en = "Stochastic Processes and Financial Markets PDF · Generator and Theorem 4.29 (Kolmogorov backward equation)"

[[sources]]
collection = "notes"
url = "/learning/stochastic.pdf#page=121"
zh = "随机过程与金融市场 PDF · 形式伴随与 Kolmogorov 前向方程"
en = "Stochastic Processes and Financial Markets PDF · Formal adjoint and the Kolmogorov forward equation"

[[sources]]
collection = "notes"
url = "/learning/stochastic.pdf#page=178"
zh = "随机过程与金融市场 PDF · 短期利率模型与零息债券定价"
en = "Stochastic Processes and Financial Markets PDF · Short-rate models and zero-coupon bond pricing"

[[references]]
author = "Roland Bauerschmidt"
title = "Stochastic Calculus and Applications (Lent 2019)"
url = "https://cims.nyu.edu/~bauerschmidt/teaching/sc2019/notes.pdf"
lang = "en"
locators = [{ locator = "Yamada–Watanabe theorem and Tanaka’s example", page = 83 }]

[[references]]
author = "Michael R. Tehranchi"
title = "Stochastic Calculus"
url = "https://www.statslab.cam.ac.uk/~mrt31/StoCal/notes.pdf"
lang = "en"
locators = [{ locator = "Tanaka’s formula", page = 72 }, { locator = "Recovery of the driving Brownian motion", page = 75 }, { locator = "Failure of pathwise uniqueness", page = 76 }]

[[references]]
author = "Sühan Altay and Uwe Schmock"
title = "Lecture Notes on the Yamada–Watanabe Condition for the Pathwise Uniqueness of Solutions of Certain Stochastic Differential Equations"
url = "https://fam.tuwien.ac.at/~schmock/notes/Yamada-Watanabe.pdf"
lang = "en"
locators = [{ locator = "Corollary 2.19", page = 5 }]

[[references]]
author = "Rafael Mendoza-Arriaga and Vadim Linetsky"
title = "Time-changed CIR default intensities with two-sided mean-reverting jumps"
url = "https://arxiv.org/pdf/1403.5402"
lang = "en"
locators = [{ locator = "CIR diffusion and the boundary at zero", page = 5 }]

[[references]]
author = "Stig Larsson"
title = "Numerical Methods for Stochastic ODEs"
url = "https://www.math.chalmers.se/Stat/Grundutb/CTH/tms165/1819/NumericalLectures/NumericalLectureNotes.pdf"
lang = "en"
locators = [{ locator = "Estimate (26)", page = 6 }, { locator = "Theorem 7", page = 9 }, { locator = "The Milstein correction", page = 13 }]

[[references]]
author = "Andreas Eberle"
title = "Stochastic Analysis (2013)"
url = "https://wt.iam.uni-bonn.de/fileadmin/WT/Inhalt/people/Andreas_Eberle/StoAn1213/StochasticAnalysisNotes1213.pdf"
lang = "en"
locators = [{ locator = "Theorem 3.20 (strong orders in L²)", page = 148 }]

[[references]]
author = "Xi Geng"
title = "Stochastic Calculus"
url = "https://www.math.cmu.edu/~xig/Files/Teaching/Stochastic%20Calculus%20%28Fall%202017%29/Stochastic%20Calculus.pdf"
lang = "en"
locators = [{ locator = "Theorem 6.15 (strong Markov property)", page = 207 }]

[[references]]
author = "Steven L. Heston"
title = "A Closed-Form Solution for Options with Stochastic Volatility with Applications to Bond and Currency Options"
url = "https://finance.martinsewell.com/stylized-facts/volatility/Heston1993.pdf"
lang = "en"
locators = [{ locator = "Spot price, equation (1)", page = 3 }, { locator = "Variance, correlation and pricing, equations (4) and (6)", page = 4 }]

[[references]]
author = "Martin Keller-Ressel"
title = "Moment Explosions and Long-Term Behavior of Affine Stochastic Volatility Models"
url = "https://arxiv.org/pdf/0802.1823"
lang = "en"
locators = [{ locator = "§6.1 (risk-neutral Heston dynamics)", page = 16 }]
+++

# 随机微分方程

设 $S_t$ 是时刻 $t$ 的股价，用一维标准 [[brownian-motion|Brown 运动]] $W$ 描述随机扰动。假设股价的漂移系数和扩散系数都与股价成正比，比例常数分别为 $\mu$ 和 $\sigma$。先用 $S_t$ 算出这两个系数，再假定它们在短时间 $[t,t+h]$ 内保持不变，就可以估计段末的股价

$$
\begin{aligned}
S_{t+h}\approx S_t&+\mu S_t h\\
&+\sigma S_t(W_{t+h}-W_t).
\end{aligned}
$$

把 $S_{t+h}$ 的近似值作为下一步的起点，就可以逐段估计股价。在连续时间模型中，我们始终用当时的股价计算两个系数。从时刻 $0$ 到 $t$，漂移由时间积分给出，随机扰动则由 [[ito-integral|Itô 积分]]给出。于是股价满足

$$
S_t=S_0+\int_0^t\mu S_s\,\mathrm ds
+\int_0^t\sigma S_s\,\mathrm dW_s.
$$

右边的两个被积过程都含有待求的股价过程 $S$。给定 $S_0$ 和 $W$，找出满足这个等式的过程 $S$，就是在求解一个**随机微分方程**（SDE）。一般地，漂移系数和扩散系数可以同时依赖时间和当前状态。这里讨论由 Brown 运动驱动的 Itô 型方程。

## 定义

::: definition [随机微分方程的解] {#def-stochastic-differential-equation}
固定 $0<T<\infty$。在概率空间 $(\Omega,\mathcal F,P)$ 上给定满足通常条件的[[filtration-and-stopping-time|滤流]]（也称滤过）$(\mathcal F_t)$。设 $W$ 是关于该滤流的 $m$ 维标准 Brown 运动，初值 $\xi$ 是 $\mathcal F_0$-可测的 $\mathbb R^d$ 值随机变量。漂移系数 $b$ 与扩散系数 $\sigma$ 是 Borel 可测函数，

$$
\begin{aligned}
b&:[0,T]\times\mathbb R^d\to\mathbb R^d,\\
\sigma&:[0,T]\times\mathbb R^d\to\mathbb R^{d\times m}.
\end{aligned}
$$

考虑初值问题

$$
\begin{aligned}
\mathrm dX_t&=b(t,X_t)\,\mathrm dt\\
&\quad+\sigma(t,X_t)\,\mathrm dW_t,\\
X_0&=\xi.
\end{aligned}
$$

设 $X$ 是连续适应的 $\mathbb R^d$ 值过程，且几乎必然有

$$
\begin{aligned}
&\int_0^T |b(s,X_s)|\,\mathrm ds<\infty,\\
&\int_0^T\|\sigma(s,X_s)\|^2\,\mathrm ds<\infty.
\end{aligned}
$$

这里 $\|\cdot\|$ 为矩阵的 Frobenius 范数。若在同一个概率为一的事件上，对所有 $t\in[0,T]$ 都有

$$
\begin{aligned}
X_t&=\xi+\int_0^t b(s,X_s)\,\mathrm ds\\
&\quad+\int_0^t\sigma(s,X_s)\,\mathrm dW_s,
\end{aligned}
$$

就称 $X$ 为这个**随机微分方程的解**。其中 Itô 积分取连续版本。
:::

::: definition [强解和弱解] {#def-strong-and-weak-solutions}
求**强解**时，给定系数、带滤流的概率空间、关于该滤流的 Brown 运动 $W$ 和初值 $\xi$。解 $X$ 在时刻 $t$ 只能用到初值和截至 $t$ 的 Brown 运动。具体说，对每个 $t$，$X_t$ 都要关于下列 $\sigma$-代数可测

$$
\sigma(\xi,W_s:0\le s\le t)\vee\mathcal N_P.
$$

这里 $\mathcal N_P$ 由 $\mathcal F$ 中所有 $P$-零集及其子集组成。

求**弱解**时，只给定系数和初始分布 $\nu$。这时可以同时选取概率空间、满足通常条件的滤流、关于该滤流的 Brown 运动 $W$ 和连续适应过程 $X$。要求 $X_0$ 服从 $\nu$，且 $X$ 与 $W$ 满足方程的可积条件和积分等式。
:::

::: definition [路径唯一性与分布唯一性] {#def-pathwise-uniqueness-and-uniqueness-in-law}
固定方程的系数和初始分布。在同一个带滤流的概率空间上，取由同一 Brown 运动驱动的两个解 $X,Y$，并要求二者的初值几乎必然相同。若任意这样的 $X,Y$ 都满足

$$
P\!\left(\sup_{0\le t\le T}|X_t-Y_t|=0\right)=1,
$$

即两个过程不可区分，就称方程具有**路径唯一性**。

若任意两个弱解的状态过程在路径空间 $C([0,T],\mathbb R^d)$ 上的分布相同，就称方程具有**分布唯一性**。这两个解可以定义在不同的概率空间上。
:::

## 例子

**几何 Brown 运动.** 回到开头的例子。设 $S_0>0$、$\mu\in\mathbb R$ 和 $\sigma>0$ 都是常数，$W$ 为一维标准 Brown 运动。方程

$$
\mathrm dS_t=\mu S_t\,\mathrm dt+\sigma S_t\,\mathrm dW_t
$$

的一个强解是**几何 Brown 运动**（GBM），

$$
\begin{aligned}
S_t&=S_0\exp(Z_t),\\
Z_t&=(\mu-\tfrac12\sigma^2)t+\sigma W_t.
\end{aligned}
$$

由 [[ito-lemma|Itô 公式]]，

$$
\begin{aligned}
\mathrm dS_t&=S_t\,\mathrm dZ_t+\tfrac12 S_t\,\mathrm d[Z]_t,\\
\mathrm d[Z]_t&=\sigma^2\,\mathrm dt.
\end{aligned}
$$

代入 $\mathrm dZ_t$ 和 $\mathrm d[Z]_t$，两个含 $\sigma^2/2$ 的漂移项相消，余下的正是原方程。这个解在时刻 $t$ 只用到 $S_0$ 和 $W_t$，因而是强解。由指数表达式可知，股价始终为正。对 $t>0$，$\log S_t$ 服从正态分布，故 $S_t$ 服从对数正态分布。

**Ornstein–Uhlenbeck 过程.** 若状态偏离某个水平 $\theta$ 时漂移总指向 $\theta$，而扩散系数保持不变，可以取

$$
\mathrm dX_t=\kappa(\theta-X_t)\,\mathrm dt+\sigma\,\mathrm dW_t,
$$

其中 $\kappa,\sigma>0$，$\theta\in\mathbb R$，初值 $X_0=x$ 固定。这个方程的解称为 **Ornstein–Uhlenbeck 过程**（OU）。将 $X_t-\theta$ 乘以 $\mathrm e^{\kappa t}$，乘积公式中的两个漂移项就会相消，得到

$$
\mathrm d\big(\mathrm e^{\kappa t}(X_t-\theta)\big)
=\sigma\mathrm e^{\kappa t}\,\mathrm dW_t.
$$

积分后可得

$$
\begin{aligned}
X_t&=\theta+(x-\theta)\mathrm e^{-\kappa t}\\
&\quad+\sigma\int_0^t\mathrm e^{-\kappa(t-s)}\,\mathrm dW_s.
\end{aligned}
$$

被积函数是确定性的，故最后一项服从均值为零的正态分布。由 Itô 等距公式，

$$
\begin{aligned}
\operatorname{Var}(X_t)
&=\sigma^2\int_0^t\mathrm e^{-2\kappa(t-s)}\,\mathrm ds\\
&=\tfrac{\sigma^2}{2\kappa}(1-\mathrm e^{-2\kappa t}).
\end{aligned}
$$

这个解在任意有限时间区间上都有定义。令 $t\to\infty$，初值的影响逐渐消失，$X_t$ 依分布收敛到 $\mathcal N(\theta,\sigma^2/(2\kappa))$。

若让 $X_0$ 服从这个极限分布，且与 $W$ 独立，初值项 $(X_0-\theta)\mathrm e^{-\kappa t}$ 就与随机积分独立，给 $X_t$ 的方差补上了 $\mathrm e^{-2\kappa t}\sigma^2/(2\kappa)$。于是每个 $X_t$ 都服从与 $X_0$ 相同的正态分布，故该分布是 OU 过程的不变分布。

**平方根扩散.** 在 OU 模型中，若初值固定，则对每个 $t>0$，$X_t$ 都服从方差为正的正态分布。因此即使初值为正，$X_t$ 也有正概率取负值。要保留均值回复，又要求过程非负，可以把常数扩散系数改为与状态的平方根成正比。这就得到 Cox–Ingersoll–Ross（CIR）模型

$$
\mathrm dR_t=\kappa(\theta-R_t)\,\mathrm dt
+\sigma\sqrt{R_t}\,\mathrm dW_t.
$$

当 $\kappa,\theta,\sigma>0$、$R_0\ge0$ 时，方程有唯一的非负强解。从 $R_0>0$ 出发，若满足 Feller 条件 $2\kappa\theta\ge\sigma^2$，则几乎必然永不触及零。若 $2\kappa\theta<\sigma^2$，则有正概率触及零。

三种模型的扩散系数怎样随状态变化？股价和短期利率的量纲不同，我们可以在每个模型中各选一个正的参考值 $c$，比较状态和扩散系数相对于各自参考值的倍数。记扩散系数为 $a(x)$，图中横轴取 $z=x/c$，纵轴取 $a(cz)/a(c)$。

![横轴是状态与参考值的比，纵轴是扩散系数与参考状态下扩散系数的比。GBM 是过原点的直线，CIR 是平方根曲线，OU 是高度为一的水平线。](#fig-1)
*当状态从 $c$ 变为 $4c$，GBM 的扩散系数变为原来的四倍，CIR 的变为两倍，OU 的保持不变。*

**Tanaka 方程.** 在股价例子中，给定初值和 Brown 运动就能写出强解。若只知道弱解存在且分布唯一，是否也能用给定的初值和 Brown 运动构造出强解？考虑

$$
\begin{aligned}
\mathrm dX_t&=g(X_t)\,\mathrm dW_t,\qquad X_0=0,\\
g(x)&=\begin{cases}
1,&x>0,\\
-1,&x\le0.
\end{cases}
\end{aligned}
$$

先构造一个弱解。选一维标准 Brown 运动 $X$，令

$$
W_t=\int_0^t g(X_s)\,\mathrm dX_s.
$$

由于 $g^2=1$，连续[[martingale|局部鞅]] $W$ 的[[quadratic-variation|二次变差]]为 $[W]_t=t$。由 Lévy 刻画，$W$ 也是 Brown 运动。再对 $W$ 积分，

$$
\int_0^t g(X_s)\,\mathrm dW_s
=\int_0^t g(X_s)^2\,\mathrm dX_s=X_t.
$$

反过来，在任一弱解中，$X$ 都是从零出发的连续局部鞅，满足 $[X]_t=t$。由 Lévy 刻画，$X$ 必为 Brown 运动，因而方程具有分布唯一性。

要判断是否有强解，先看驱动过程 $W$ 保留了 $X$ 的哪些信息。再用一次 $g^2=1$，并对 $X$ 应用 Tanaka 公式，得到

$$
\begin{aligned}
W_t&=\int_0^t g(X_s)\,\mathrm dX_s\\
&=|X_t|-L_t^0(X).
\end{aligned}
$$

这里 $L_t^a(X)$ 表示 $X$ 在 $a$ 处的局部时，取关于 $(t,a)$ 联合连续的版本。由于 $[X]_s=s$，局部时的积分公式表明，$L_t^a(X)$ 在 $-\varepsilon<a<\varepsilon$ 上的平均值等于截至 $t$ 时 $X$ 在这个区间内停留的时间除以区间长度。令 $\varepsilon$ 趋于零，几乎必然有

$$
L_t^0(X)=\lim_{\varepsilon\downarrow0}
\frac{1}{2\varepsilon}
\int_0^t\mathbf1_{\{|X_s|<\varepsilon\}}\,\mathrm ds.
$$

可见，知道 $|X|$ 到时刻 $t$ 的整段路径，就能确定这段时间内的局部时 $L^0(X)$，从而恢复 $W$ 的路径。

固定 $t>0$，记 $\mathcal A_t=\sigma(|X_s|:0\le s\le t)$。把 $X$ 换成 $-X$，Brown 运动的分布和整段绝对值路径都不变，$X_t$ 的正负却互换了。又因为 $P(X_t=0)=0$，所以几乎必然有

$$
\begin{aligned}
P(X_t>0\mid\mathcal A_t)
&=P(X_t<0\mid\mathcal A_t)\\
&=\tfrac12.
\end{aligned}
$$

初值为零，若有强解，单凭 $W$ 截至 $t$ 的路径就能确定 $X_t$ 的符号。这样一来，知道 $|X|$ 截至 $t$ 的路径也能确定这个符号，与上式矛盾。因此方程没有强解。

再看路径唯一性。在零点之外有 $g(-x)=-g(x)$，所以要验证 $-X$ 也满足同一个 $W$ 驱动的方程，只需看零点处的取值是否会影响随机积分。注意到

$$
\begin{aligned}
\mathbb E\int_0^T\mathbf1_{\{X_s=0\}}\,\mathrm ds
&=\int_0^T P(X_s=0)\,\mathrm ds\\
&=0.
\end{aligned}
$$

这说明两个被积过程 $g(-X_s)$ 与 $-g(X_s)$ 关于 $\mathrm ds\otimes P$ 几乎处处相等。由 Itô 等距公式，它们对 $W$ 的随机积分相同。因此 $X$ 与 $-X$ 是由同一个 $W$ 驱动的两个不同的解，方程不具有路径唯一性。

**有限时间爆破.** 即使系数光滑，解也未必能延续到给定的终点。考虑

$$
\mathrm dX_t=X_t^3\,\mathrm dt+\mathrm dW_t,\qquad X_0=2.
$$

系数局部 Lipschitz，所以有唯一的局部解，记其最大生存时间为 $\zeta$。由反射原理，Brown 运动在 $[0,1]$ 上始终高于 $-1$ 的概率为 $2\Phi(1)-1>0$，其中 $\Phi$ 是标准正态分布函数。在这个事件上，对 $0\le t<1\wedge\zeta$ 有

$$
\begin{aligned}
X_t&=2+W_t+\int_0^t X_s^3\,\mathrm ds\\
&\ge 1+\int_0^t X_s^3\,\mathrm ds=:F(t).
\end{aligned}
$$

于是 $F(0)=1$，$F'(t)=X_t^3\ge F(t)^3$。只要 $F$ 为正，它就递增，因此始终为正。对 $F^{-2}$ 求导可得

$$
\begin{aligned}
(F^{-2})'(t)&\le -2,\\
0<F(t)^{-2}&\le 1-2t.
\end{aligned}
$$

这个不等式不可能在 $t=1/2$ 成立，所以在上述事件上，解至迟在 $1/2$ 时就会爆破。

## 性质

**定理（强解的存在与唯一性）.** 设 $\mathbb E|\xi|^2<\infty$，$b,\sigma$ 对状态变量满足全局 Lipschitz 条件和线性增长条件，且两项条件中的常数均与时间无关。具体说，存在常数 $K$，使得对所有 $t\in[0,T]$ 和 $x,y\in\mathbb R^d$ 都有

$$
\begin{aligned}
&|b(t,x)-b(t,y)|\\
&\quad+\|\sigma(t,x)-\sigma(t,y)\|\\
&\qquad\le K|x-y|,\\
&|b(t,x)|+\|\sigma(t,x)\|\\
&\qquad\le K(1+|x|).
\end{aligned}
$$

在这些条件下，方程在 $[0,T]$ 上有强解 $X$，满足路径唯一性，且

$$
\mathbb E\sup_{0\le t\le T}|X_t|^2<\infty.
$$

从常值过程 $\xi$ 出发，把上一次求得的过程代回积分方程右边，得到 Picard 迭代。线性增长条件保证每一步的二阶矩有限，全局 Lipschitz 条件用来估计相邻两次迭代的差。补充中据此证明收敛和路径唯一性。爆破例中的漂移 $x^3$ 不满足线性增长条件。

**Yamada–Watanabe 定理.** 对给定的系数和初始分布，若弱解存在且方程具有路径唯一性，则强解存在，方程也具有分布唯一性。

在一维情形下，验证路径唯一性还可以用下面的判据。若漂移对状态变量满足 Lipschitz 条件，扩散系数只需对状态变量满足 $1/2$ 阶 Hölder 条件，两者的常数均与 $t$ 无关。后一条件写成

$$
|\sigma(t,x)-\sigma(t,y)|\le K\sqrt{|x-y|}.
$$

在 CIR 模型中，可以把扩散系数延拓为 $\sigma\sqrt{x^+}$，其中 $x^+=\max(x,0)$。平方根函数在零点附近不满足 Lipschitz 条件，但有 $|\sqrt{x^+}-\sqrt{y^+}|\le\sqrt{|x-y|}$。这就给出了路径唯一性。再结合 CIR 模型非负弱解的存在性，便能用 Yamada–Watanabe 定理得到非负强解。

**Euler–Maruyama 与 Milstein 格式.** 没有显式解时，可以回到开头的逐步近似。设状态和驱动它的 Brown 运动都是一维的，考虑自治方程

$$
\mathrm dX_t=b(X_t)\,\mathrm dt+\sigma(X_t)\,\mathrm dW_t.
$$

设初值 $X_0=x$ 固定，$b,\sigma$ 及其各阶导数都连续有界。令 $h=T/n$，$t_k=kh$，$\Delta W_k=W_{t_{k+1}}-W_{t_k}$。每一步都用起点的近似值计算两个系数，就得到 Euler–Maruyama 格式

$$
\begin{aligned}
Y_0&=x,\\
Y_{k+1}&=Y_k+b(Y_k)h+\sigma(Y_k)\Delta W_k.
\end{aligned}
$$

强解和弱解的区别在于求解时给定哪些数据，强误差和弱误差的区别则在于怎样比较近似解和真解。让近似解和真解使用同一条 Brown 路径，考察两者在终点的均方根误差，就有强误差估计

$$
\|Y_n-X_T\|_{L^2(P)}=O(\sqrt h).
$$

若把同一测试函数 $\varphi$ 分别作用于两个终值，再比较所得随机变量的期望，就得到弱误差。设 $\varphi$ 及其各阶导数连续有界，则有

$$
|\mathbb E\varphi(Y_n)-\mathbb E\varphi(X_T)|=O(h).
$$

要减小强误差，可以计入一步内扩散系数的变化。设这一步从 $y$ 出发。在 $y$ 处将 $\sigma(X_s)$ 作一阶展开，用 $\sigma(y)(W_s-W_{t_k})$ 近似 $X_s-y$ 中的随机项。把展开所得的一阶项对 $W$ 积分时，用到

$$
\begin{aligned}
&\int_{t_k}^{t_{k+1}}(W_s-W_{t_k})\,\mathrm dW_s\\
&\qquad=\tfrac12\big((\Delta W_k)^2-h\big).
\end{aligned}
$$

于是得到一维 Milstein 格式。从 $Z_0=x$ 出发，令

$$
\begin{aligned}
Z_{k+1}&=Z_k+b(Z_k)h\\
&\quad+\sigma(Z_k)\Delta W_k\\
&\quad+\tfrac12\sigma(Z_k)\sigma'(Z_k)\\
&\qquad{}\cdot\big((\Delta W_k)^2-h\big).
\end{aligned}
$$

在上述条件下，Milstein 格式的强误差满足 $\|Z_n-X_T\|_{L^2(P)}=O(h)$。这些阶数给出的是误差上界。例如，若扩散系数为常数，则导数为零，两种格式完全相同。

## 关联

**生成元与 Kolmogorov 方程.** 若要计算 $\mathbb E[g(X_T)]$，除了模拟路径，也可以从方程的系数推导偏微分方程。设 $b,\sigma$ 不显含时间，满足上面的全局 Lipschitz 条件和线性增长条件。此时从各个初值出发的解构成强 [[markov-process|Markov 过程]]。记 $a=\sigma\sigma^\top$。对光滑紧支撑函数 $f$，把 Itô 公式用于 $f(X_t)$，其中 $\mathrm dt$ 的系数就是生成元作用在 $f$ 上的结果

$$
\mathcal L f=b\cdot\nabla f+\tfrac12\operatorname{tr}(a\nabla^2 f).
$$

固定终点时间 $T$，记从时刻 $t$、状态 $x$ 出发的解为 $X^{t,x}$。设 $g$ 有界连续，记 $u(t,x)=\mathbb E[g(X_T^{t,x})]$。由 Markov 性，对 $t\le s\le T$ 有

$$
u(s,X_s^{t,x})=\mathbb E[g(X_T^{t,x})\mid\mathcal F_s].
$$

因此左边是关于 $s$ 的鞅。若 $u$ 在 $t<T$ 时属于 $C^{1,2}$ 且连续延至终点，对左边用 Itô 公式，所得的有限变差项必须恒为零。由于漂移率连续，它在起点 $(t,x)$ 处也为零。这就得到 Kolmogorov 后向方程

$$
\partial_t u+\mathcal Lu=0,\qquad u(T,x)=g(x).
$$

带权期望的情形见 [[feynman-kac-formula|Feynman–Kac 公式]]。

现在固定时刻 $0$ 的初始状态 $x$，考察终点时间 $s$ 和终点位置 $y$。设 $X_s^{0,x}$ 在 $s>0$ 时有密度 $p(s,y)$。对测试函数应用 Itô 公式后取期望，再用分部积分将导数移到密度与系数的乘积上，就得到前向方程（Fokker–Planck 方程）。若 $p$ 关于 $s$ 连续可微，$b_i p$ 关于 $y$ 连续可微，$a_{ij}p$ 关于 $y$ 二次连续可微，方程可写成

$$
\begin{aligned}
\partial_s p&=\mathcal L^*p\\
&=-\sum_i\partial_{y_i}(b_i p)\\
&\quad+\tfrac12\sum_{i,j}
\partial_{y_i y_j}(a_{ij}p).
\end{aligned}
$$

**短期利率与随机波动率.** Vasicek 模型用 OU 过程描述短期利率 $r$，CIR 模型则用平方根扩散。在以无风险账户为计价单位的风险中性测度 $Q$ 下，到期支付一单位货币的无违约零息债券价格为

$$
P(t,T)=\mathbb E_Q\!\left[
\mathrm e^{-\int_t^T r_s\,\mathrm ds}
\mid\mathcal F_t\right].
$$

固定 $t$，让 $T$ 变化，就能从债券价格算出[[yield-curve-and-duration|收益率曲线]]。

在 Heston 模型中，平方根扩散用来描述股票收益的瞬时方差 $V_t$，相应的瞬时波动率为 $\sqrt{V_t}$。假设股票不支付股息，利率 $r$ 为常数。选定风险中性测度，用 $\kappa,\theta$ 分别表示该测度下方差的均值回复速度和长期均值。在这个测度下，股价与方差满足

$$
\begin{aligned}
\frac{\mathrm dS_t}{S_t}
&=r\,\mathrm dt+\sqrt{V_t}\,\mathrm dW_t^1,\\
\mathrm dV_t&=\kappa(\theta-V_t)\,\mathrm dt\\
&\quad+\eta\sqrt{V_t}\,\mathrm dW_t^2,\\
[W^1,W^2]_t&=\rho t.
\end{aligned}
$$

取 $S_0>0$、$V_0\ge0$、$\kappa,\theta,\eta>0$。这里 $W^1,W^2$ 分别是驱动股价和方差的标准 Brown 运动，两者的相关系数为 $\rho\in[-1,1]$。调节 $\rho$ 可以改变对数收益分布的不对称程度，从而刻画同一期限的[[implied-volatility|隐含波动率]]随执行价的变化。

## 补充

### Picard 迭代与路径唯一性

在强解存在与唯一性定理的假设下，令 $X_t^{(0)}=\xi$，对 $n\ge0$ 取

$$
\begin{aligned}
X_t^{(n+1)}&=\xi+\int_0^t b(s,X_s^{(n)})\,\mathrm ds\\
&\quad+\int_0^t\sigma(s,X_s^{(n)})\,\mathrm dW_s.
\end{aligned}
$$

每次迭代都得到连续过程，它适应于由 $\xi$ 和 $W$ 生成的完备化滤流。假设 $X^{(n)}$ 的上确界范数平方可积。利用线性增长条件，对时间积分用 Cauchy–Schwarz 不等式，对随机积分用 Doob 最大不等式和 Itô 等距公式，就可知 $X^{(n+1)}$ 的上确界范数也平方可积。初值 $\xi$ 平方可积，故归纳可知每一步都有这个性质。

为估计相邻两次迭代的差，令

$$
D_n(t)=\mathbb E\sup_{s\le t}|X_s^{(n+1)}-X_s^{(n)}|^2.
$$

对两次迭代之差作同样的估计，用 Lipschitz 条件分别控制漂移系数和扩散系数的差，便得到对所有 $n\ge1$ 都成立的不等式

$$
D_n(t)\le (2T+8)K^2\int_0^t D_{n-1}(s)\,\mathrm ds.
$$

记 $C=(2T+8)K^2$。反复代入得到

$$
D_n(T)\le D_0(T)\frac{(CT)^n}{n!}.
$$

因此 $\sum_n\sqrt{D_n(T)}<\infty$，迭代列在 $L^2(\Omega;C([0,T],\mathbb R^d))$ 中收敛。Lipschitz 条件使两项积分都能在同一范数下取极限，极限过程仍适应于初值和 $W$ 生成的完备化滤流，因而给出强解。

再取初值相同且由同一 Brown 运动驱动的两个解。在其中任一解的模首次达到或超过 $R$ 时，将两者同时停下。若都未达到，就停在 $T$。把 $D_n(t)$ 中的两次迭代换成这两个停止过程，记所得的量为 $D(t)$。同样的估计给出

$$
D(t)\le C\int_0^t D(s)\,\mathrm ds.
$$

由 Gronwall 不等式，$D(t)=0$。连续路径在 $[0,T]$ 上有界，令 $R\to\infty$ 就得到两个解不可区分。

# Stochastic differential equation

Let $S_t$ be the price of a stock at time $t$ and let $W$ be a one-dimensional standard [[brownian-motion|Brownian motion]] modeling random shocks. Suppose the drift and diffusion coefficients are proportional to the stock price, with constants of proportionality $\mu$ and $\sigma$. To estimate the price a short time $h$ later, evaluate both coefficients at $S_t$ and hold them fixed over the interval. This gives

$$
\begin{aligned}
S_{t+h}\approx S_t&+\mu S_t h\\
&+\sigma S_t(W_{t+h}-W_t).
\end{aligned}
$$

The estimate of $S_{t+h}$ becomes the starting price for the next step. In the continuous-time model, we evaluate both coefficients at the current price throughout the interval. The drift accumulates through a time integral and the random shocks through an [[ito-integral|Itô integral]], giving

$$
S_t=S_0+\int_0^t\mu S_s\,\mathrm ds
+\int_0^t\sigma S_s\,\mathrm dW_s.
$$

The unknown price process $S$ appears in both integrands. Given $S_0$ and $W$, finding a process $S$ that satisfies this identity means solving a **stochastic differential equation** (SDE). In general, the drift and diffusion coefficients may depend on both time and the current state. We consider Itô equations driven by Brownian motion.

## Definition

::: definition [Solution of a stochastic differential equation] {#def-stochastic-differential-equation}
Fix $0<T<\infty$. Let $(\mathcal F_t)$ be a [[filtration-and-stopping-time|filtration]] satisfying the usual conditions on a probability space $(\Omega,\mathcal F,P)$. Let $W$ be an $m$-dimensional standard Brownian motion with respect to this filtration and $\xi$ an $\mathcal F_0$-measurable $\mathbb R^d$-valued initial condition. The drift $b$ and diffusion coefficient $\sigma$ are Borel functions

$$
\begin{aligned}
b&:[0,T]\times\mathbb R^d\to\mathbb R^d,\\
\sigma&:[0,T]\times\mathbb R^d\to\mathbb R^{d\times m}.
\end{aligned}
$$

Consider the initial value problem

$$
\begin{aligned}
\mathrm dX_t&=b(t,X_t)\,\mathrm dt\\
&\quad+\sigma(t,X_t)\,\mathrm dW_t,\\
X_0&=\xi.
\end{aligned}
$$

Let $X$ be a continuous adapted $\mathbb R^d$-valued process. Suppose that almost surely

$$
\begin{aligned}
&\int_0^T |b(s,X_s)|\,\mathrm ds<\infty,\\
&\int_0^T\|\sigma(s,X_s)\|^2\,\mathrm ds<\infty.
\end{aligned}
$$

Here $\|\cdot\|$ denotes the Frobenius norm. We call $X$ a **solution** if, on a single event of probability one, we have for every $t\in[0,T]$

$$
\begin{aligned}
X_t&=\xi+\int_0^t b(s,X_s)\,\mathrm ds\\
&\quad+\int_0^t\sigma(s,X_s)\,\mathrm dW_s.
\end{aligned}
$$

We use the continuous version of the Itô integral.
:::

::: definition [Strong and weak solutions] {#def-strong-and-weak-solutions}
For a **strong solution**, the coefficients, filtered probability space, Brownian motion $W$ in that filtration and initial value $\xi$ are given. At each time $t$ the solution may use only $\xi$ and the Brownian motion up to that time. That is, $X_t$ must be measurable with respect to

$$
\sigma(\xi,W_s:0\le s\le t)\vee\mathcal N_P.
$$

Here $\mathcal N_P$ consists of all $P$-null sets in $\mathcal F$ and their subsets.

For a **weak solution**, only the coefficients and the initial law $\nu$ are prescribed. We may choose a probability space with a filtration satisfying the usual conditions, together with a Brownian motion $W$ in that filtration and a continuous adapted process $X$. The initial value $X_0$ must have law $\nu$, and $X$ and $W$ must satisfy the integrability conditions and the integral equation.
:::

::: definition [Pathwise uniqueness and uniqueness in law] {#def-pathwise-uniqueness-and-uniqueness-in-law}
Fix the coefficients and the initial law. **Pathwise uniqueness** holds if any two solutions $X,Y$ on the same filtered space, with the same driving Brownian motion and almost surely equal initial values, satisfy

$$
P\!\left(\sup_{0\le t\le T}|X_t-Y_t|=0\right)=1,
$$

that is, the two processes are indistinguishable.

**Uniqueness in law** holds if the state processes of any two weak solutions have the same law on the path space $C([0,T],\mathbb R^d)$. The two solutions may live on different probability spaces.
:::

## Examples

**Geometric Brownian motion.** Return to the stock price example. Take constants $S_0>0$, $\mu\in\mathbb R$ and $\sigma>0$, and let $W$ be a one-dimensional standard Brownian motion. The equation

$$
\mathrm dS_t=\mu S_t\,\mathrm dt+\sigma S_t\,\mathrm dW_t
$$

has the strong solution known as **geometric Brownian motion** (GBM),

$$
\begin{aligned}
S_t&=S_0\exp(Z_t),\\
Z_t&=(\mu-\tfrac12\sigma^2)t+\sigma W_t.
\end{aligned}
$$

By [[ito-lemma|Itô's formula]],

$$
\begin{aligned}
\mathrm dS_t&=S_t\,\mathrm dZ_t+\tfrac12 S_t\,\mathrm d[Z]_t,\\
\mathrm d[Z]_t&=\sigma^2\,\mathrm dt.
\end{aligned}
$$

Substituting for $\mathrm dZ_t$ and $\mathrm d[Z]_t$ cancels the two drift terms involving $\sigma^2/2$, leaving the original equation. At time $t$ the solution uses only $S_0$ and $W_t$, so it is a strong solution. The exponential keeps the price positive. For $t>0$, $\log S_t$ is normal, so $S_t$ is lognormal.

**Ornstein–Uhlenbeck process.** To model a drift toward a level $\theta$ with a constant diffusion coefficient, take

$$
\mathrm dX_t=\kappa(\theta-X_t)\,\mathrm dt+\sigma\,\mathrm dW_t,
$$

where $\kappa,\sigma>0$, $\theta\in\mathbb R$ and $X_0=x$ is fixed. The solution is an **Ornstein–Uhlenbeck process** (OU). Applying the product rule to $\mathrm e^{\kappa t}(X_t-\theta)$ gives two drift terms that cancel, leaving

$$
\mathrm d\big(\mathrm e^{\kappa t}(X_t-\theta)\big)
=\sigma\mathrm e^{\kappa t}\,\mathrm dW_t.
$$

Integrating gives

$$
\begin{aligned}
X_t&=\theta+(x-\theta)\mathrm e^{-\kappa t}\\
&\quad+\sigma\int_0^t\mathrm e^{-\kappa(t-s)}\,\mathrm dW_s.
\end{aligned}
$$

The integrand is deterministic, so the last term is centered Gaussian. By the Itô isometry,

$$
\begin{aligned}
\operatorname{Var}(X_t)
&=\sigma^2\int_0^t\mathrm e^{-2\kappa(t-s)}\,\mathrm ds\\
&=\tfrac{\sigma^2}{2\kappa}(1-\mathrm e^{-2\kappa t}).
\end{aligned}
$$

The solution is defined on every finite interval. As $t\to\infty$ the effect of $x$ vanishes and $X_t$ converges in law to $\mathcal N(\theta,\sigma^2/(2\kappa))$.

Now draw $X_0$ from this limiting distribution independently of $W$. The term $(X_0-\theta)\mathrm e^{-\kappa t}$ is then independent of the stochastic integral and contributes $\mathrm e^{-2\kappa t}\sigma^2/(2\kappa)$ to the variance. Thus $X_t$ has the same Gaussian law as $X_0$ at every time $t$, so this law is invariant.

**Square-root diffusion.** For $t>0$ the OU process with a fixed initial value has positive variance. Its Gaussian law therefore gives positive probability to negative values even when it starts above zero. To retain mean reversion while keeping the state nonnegative, replace the constant diffusion coefficient by one proportional to the square root of the state. This gives the Cox–Ingersoll–Ross (CIR) model

$$
\mathrm dR_t=\kappa(\theta-R_t)\,\mathrm dt
+\sigma\sqrt{R_t}\,\mathrm dW_t.
$$

For $\kappa,\theta,\sigma>0$ and $R_0\ge0$ there is a unique nonnegative strong solution. Starting at $R_0>0$, the process almost surely never hits zero under the Feller condition $2\kappa\theta\ge\sigma^2$. If $2\kappa\theta<\sigma^2$, it hits zero with positive probability.

How does the diffusion coefficient change with the state in each model? Stock prices and interest rates have different units. To compare the three models, choose a positive reference level $c$ in each and write $a(x)$ for the diffusion coefficient. Plot the ratio $a(cz)/a(c)$ against the relative state $z=x/c$.

![The axes show state and diffusion coefficient relative to their reference values. GBM is a straight line through zero, CIR a square-root curve, and OU a horizontal line at one.](#fig-1)
*As the state rises from $c$ to $4c$, the diffusion coefficient quadruples for GBM, doubles for CIR and stays constant for OU.*

**Tanaka's equation.** In the stock price example, the initial value and the Brownian motion determine a strong solution. If a weak solution exists and its law is unique, can we always construct a strong solution from a given initial value and Brownian motion? Consider

$$
\begin{aligned}
\mathrm dX_t&=g(X_t)\,\mathrm dW_t,\qquad X_0=0,\\
g(x)&=\begin{cases}
1,&x>0,\\
-1,&x\le0.
\end{cases}
\end{aligned}
$$

To construct a weak solution, start with a one-dimensional standard Brownian motion $X$ and set

$$
W_t=\int_0^t g(X_s)\,\mathrm dX_s.
$$

Since $g^2=1$, the continuous [[martingale|local martingale]] $W$ has [[quadratic-variation|quadratic variation]] $[W]_t=t$. By Lévy's characterization, $W$ is a Brownian motion. Integrating against $W$ gives

$$
\int_0^t g(X_s)\,\mathrm dW_s
=\int_0^t g(X_s)^2\,\mathrm dX_s=X_t.
$$

Conversely, in any weak solution, $X$ is a continuous local martingale starting at zero with $[X]_t=t$. By Lévy's characterization, $X$ must be a Brownian motion. This proves uniqueness in law.

To see whether a strong solution exists, first express the driving process $W$ in terms of $|X|$. Using $g^2=1$ again and applying Tanaka's formula gives

$$
\begin{aligned}
W_t&=\int_0^t g(X_s)\,\mathrm dX_s\\
&=|X_t|-L_t^0(X).
\end{aligned}
$$

Here $L_t^a(X)$ denotes the local time of $X$ at level $a$. Take a version jointly continuous in $(t,a)$. Since $[X]_s=s$, the occupation time formula identifies the average of $L_t^a(X)$ over $a\in(-\varepsilon,\varepsilon)$ with the time $X$ spends in that interval up to $t$ divided by its length. Letting $\varepsilon$ tend to zero gives almost surely

$$
L_t^0(X)=\lim_{\varepsilon\downarrow0}
\frac{1}{2\varepsilon}
\int_0^t\mathbf1_{\{|X_s|<\varepsilon\}}\,\mathrm ds.
$$

The path of $|X|$ up to time $t$ therefore determines the local time at zero up to $t$ and hence the driving path over the same interval.

Fix $t>0$ and let $\mathcal A_t=\sigma(|X_s|:0\le s\le t)$. Replacing $X$ by $-X$ leaves its law and the entire path of $|X|$ unchanged, but interchanges the two signs of $X_t$. Since $P(X_t=0)=0$, we have almost surely

$$
\begin{aligned}
P(X_t>0\mid\mathcal A_t)
&=P(X_t<0\mid\mathcal A_t)\\
&=\tfrac12.
\end{aligned}
$$

The initial value is zero, so for a strong solution the path of $W$ up to $t$ would determine the sign of $X_t$. The path of $|X|$ would then also determine that sign, contradicting the conditional probabilities above. Thus there is no strong solution.

To test pathwise uniqueness, consider $-X$ with the same driving Brownian motion $W$. The identity $g(-x)=-g(x)$ fails only at zero. To see why this does not affect the stochastic integral, note that

$$
\begin{aligned}
\mathbb E\int_0^T\mathbf1_{\{X_s=0\}}\,\mathrm ds
&=\int_0^T P(X_s=0)\,\mathrm ds\\
&=0.
\end{aligned}
$$

Thus $g(-X_s)$ and $-g(X_s)$ agree $\mathrm ds\otimes P$-almost everywhere. By the Itô isometry, their stochastic integrals against $W$ coincide. Since $X$ and $-X$ are distinct solutions driven by the same $W$, pathwise uniqueness fails.

**Finite-time explosion.** Even smooth coefficients need not give a solution all the way to the prescribed terminal time. Consider

$$
\mathrm dX_t=X_t^3\,\mathrm dt+\mathrm dW_t,\qquad X_0=2.
$$

The coefficients are locally Lipschitz, so there is a unique local solution. Write $\zeta$ for its lifetime. By the reflection principle, the probability that $W$ stays above $-1$ on $[0,1]$ is $2\Phi(1)-1>0$, where $\Phi$ is the standard normal distribution function. On this event, for $0\le t<1\wedge\zeta$,

$$
\begin{aligned}
X_t&=2+W_t+\int_0^t X_s^3\,\mathrm ds\\
&\ge 1+\int_0^t X_s^3\,\mathrm ds=:F(t).
\end{aligned}
$$

Thus $F(0)=1$ and $F'(t)=X_t^3\ge F(t)^3$. While positive, $F$ is increasing and hence stays positive. Differentiating $F^{-2}$ gives

$$
\begin{aligned}
(F^{-2})'(t)&\le -2,\\
0<F(t)^{-2}&\le 1-2t.
\end{aligned}
$$

The inequality cannot hold at $t=1/2$. On this event, the solution therefore explodes by time $1/2$.

## Properties

**Theorem (existence and uniqueness of a strong solution).** On $[0,T]$, suppose that $\mathbb E|\xi|^2<\infty$ and that $b,\sigma$ are globally Lipschitz in the state variable and grow at most linearly, uniformly in time. That is, there is a constant $K$ such that for all $t,x,y$,

$$
\begin{aligned}
&|b(t,x)-b(t,y)|\\
&\quad+\|\sigma(t,x)-\sigma(t,y)\|\\
&\qquad\le K|x-y|,\\
&|b(t,x)|+\|\sigma(t,x)\|\\
&\qquad\le K(1+|x|).
\end{aligned}
$$

Then the equation has a strong solution on $[0,T]$, pathwise uniqueness holds, and

$$
\mathbb E\sup_{0\le t\le T}|X_t|^2<\infty.
$$

Starting with the constant process $\xi$, substitute the last iterate into the right side of the integral equation to obtain the next Picard iterate. Linear growth gives finite second moments at every step. The Lipschitz condition controls differences of successive iterates. The supplement gives the convergence and uniqueness arguments. The drift $x^3$ in the explosion example violates linear growth.

**Yamada–Watanabe theorem.** For given coefficients and initial law, weak existence and pathwise uniqueness imply strong existence and uniqueness in law.

In one dimension the following criterion also gives pathwise uniqueness. Assume the drift is Lipschitz in the state variable. For the diffusion coefficient it suffices to impose a Hölder condition of order $1/2$ in that variable. Both bounds must hold uniformly in $t$. The Hölder condition reads

$$
|\sigma(t,x)-\sigma(t,y)|\le K\sqrt{|x-y|}.
$$

For the CIR model, extend the diffusion coefficient to $\sigma\sqrt{x^+}$, where $x^+=\max(x,0)$. The square root fails to be Lipschitz near zero but satisfies $|\sqrt{x^+}-\sqrt{y^+}|\le\sqrt{|x-y|}$. This proves pathwise uniqueness. Given the existence of a nonnegative weak solution of the CIR equation, the Yamada–Watanabe theorem now gives a nonnegative strong solution.

**Euler–Maruyama and Milstein schemes.** Without an explicit solution, we can return to the stepwise approximation in the opening example. Take both the state and the driving Brownian motion to be one-dimensional and consider the autonomous equation

$$
\mathrm dX_t=b(X_t)\,\mathrm dt+\sigma(X_t)\,\mathrm dW_t.
$$

Fix $X_0=x$ and suppose $b,\sigma$ and all their derivatives are continuous and bounded. Let $h=T/n$, $t_k=kh$ and $\Delta W_k=W_{t_{k+1}}-W_{t_k}$. Evaluating both coefficients at the approximate state at the start of each step gives the Euler–Maruyama scheme

$$
\begin{aligned}
Y_0&=x,\\
Y_{k+1}&=Y_k+b(Y_k)h+\sigma(Y_k)\Delta W_k.
\end{aligned}
$$

For solutions, the terms “strong” and “weak” distinguish what is given when solving the equation. For numerical errors, they distinguish what we compare. To measure strong error, drive the approximation and the exact solution with the same Brownian motion. The root mean square error at the terminal time then satisfies

$$
\|Y_n-X_T\|_{L^2(P)}=O(\sqrt h).
$$

For weak error, we compare the expectations of a test function $\varphi$ evaluated at the two terminal values. If $\varphi$ and all its derivatives are continuous and bounded, we have

$$
|\mathbb E\varphi(Y_n)-\mathbb E\varphi(X_T)|=O(h).
$$

To reduce the strong error, account for variation in the diffusion coefficient during each step. For a step starting at $y$, expand $\sigma(X_s)$ to first order about $y$ and approximate the random part of $X_s-y$ by $\sigma(y)(W_s-W_{t_k})$. To integrate the first-order term against $W$, use the identity

$$
\begin{aligned}
&\int_{t_k}^{t_{k+1}}(W_s-W_{t_k})\,\mathrm dW_s\\
&\qquad=\tfrac12\big((\Delta W_k)^2-h\big).
\end{aligned}
$$

This gives the scalar Milstein scheme. Starting from $Z_0=x$, set

$$
\begin{aligned}
Z_{k+1}&=Z_k+b(Z_k)h\\
&\quad+\sigma(Z_k)\Delta W_k\\
&\quad+\tfrac12\sigma(Z_k)\sigma'(Z_k)\\
&\qquad{}\cdot\big((\Delta W_k)^2-h\big).
\end{aligned}
$$

Under the stated assumptions, the Milstein scheme has strong error $\|Z_n-X_T\|_{L^2(P)}=O(h)$. These orders are upper bounds on the errors. For instance, a constant diffusion coefficient has zero derivative, so the two schemes coincide.

## Connections

**Generator and Kolmogorov equations.** To estimate $\mathbb E[g(X_T)]$, we can simulate paths or solve a partial differential equation derived from the coefficients. Suppose $b,\sigma$ are time independent and satisfy the global Lipschitz and linear growth bounds above. The solutions starting from each state form a strong [[markov-process|Markov process]]. Write $a=\sigma\sigma^\top$. For a smooth compactly supported function $f$, the coefficient of $\mathrm dt$ in Itô's formula for $f(X_t)$ gives the generator applied to $f$,

$$
\mathcal L f=b\cdot\nabla f+\tfrac12\operatorname{tr}(a\nabla^2 f).
$$

Fix the terminal time $T$ and write $X^{t,x}$ for the solution starting at state $x$ at time $t$. For a bounded continuous function $g$, let $u(t,x)=\mathbb E[g(X_T^{t,x})]$. By the Markov property, for $t\le s\le T$,

$$
u(s,X_s^{t,x})=\mathbb E[g(X_T^{t,x})\mid\mathcal F_s].
$$

Thus the left side is a martingale in $s$. Suppose $u$ belongs to $C^{1,2}$ for $t<T$ and extends continuously to the terminal time. Applying Itô's formula to this martingale gives a finite variation term that must vanish identically. By continuity, its drift rate vanishes even at the starting point $(t,x)$. This gives the Kolmogorov backward equation

$$
\partial_t u+\mathcal Lu=0,\qquad u(T,x)=g(x).
$$

For weighted expectations see the [[feynman-kac-formula|Feynman–Kac formula]].

Now fix the initial state $x$ at time zero and suppose the transition law has a density $p(s,y)$ at time $s>0$. Taking expectations in Itô's formula for a test function and integrating by parts moves the derivatives onto products of the coefficients with the density. This gives the forward or Fokker–Planck equation. If $p$ is continuously differentiable in $s$ and $b_i p$ and $a_{ij}p$ are respectively once and twice continuously differentiable in $y$, it reads

$$
\begin{aligned}
\partial_s p&=\mathcal L^*p\\
&=-\sum_i\partial_{y_i}(b_i p)\\
&\quad+\tfrac12\sum_{i,j}
\partial_{y_i y_j}(a_{ij}p).
\end{aligned}
$$

**Short rates and stochastic volatility.** The Vasicek model uses an OU process for the short rate $r$, whereas the CIR model uses a square-root diffusion. Under the risk-neutral measure $Q$ associated with the money market account, a default-free zero-coupon bond paying one unit at maturity has price

$$
P(t,T)=\mathbb E_Q\!\left[
\mathrm e^{-\int_t^T r_s\,\mathrm ds}
\mid\mathcal F_t\right].
$$

Holding $t$ fixed and varying $T$ gives bond prices from which we can compute the [[yield-curve-and-duration|yield curve]].

In the Heston model a square-root diffusion describes the instantaneous variance $V_t$ of stock returns. The instantaneous volatility is $\sqrt{V_t}$. Suppose the stock pays no dividends and the interest rate $r$ is constant. Under a chosen risk-neutral measure, write $\kappa$ for the speed of mean reversion and $\theta$ for the long-run mean of $V$. The dynamics under this measure are

$$
\begin{aligned}
\frac{\mathrm dS_t}{S_t}
&=r\,\mathrm dt+\sqrt{V_t}\,\mathrm dW_t^1,\\
\mathrm dV_t&=\kappa(\theta-V_t)\,\mathrm dt\\
&\quad+\eta\sqrt{V_t}\,\mathrm dW_t^2,\\
[W^1,W^2]_t&=\rho t.
\end{aligned}
$$

Take $S_0>0$, $V_0\ge0$ and $\kappa,\theta,\eta>0$. The standard Brownian motions $W^1,W^2$ driving the stock price and variance, respectively, have correlation $\rho\in[-1,1]$. Changing $\rho$ can affect the asymmetry of log returns and helps model how [[implied-volatility|implied volatility]] varies with strike at a given maturity.

## Supplements

### Picard iteration and pathwise uniqueness

Under the hypotheses of the strong existence and uniqueness theorem, let $X_t^{(0)}=\xi$ and, for $n\ge0$, set

$$
\begin{aligned}
X_t^{(n+1)}&=\xi+\int_0^t b(s,X_s^{(n)})\,\mathrm ds\\
&\quad+\int_0^t\sigma(s,X_s^{(n)})\,\mathrm dW_s.
\end{aligned}
$$

Each iterate is continuous and adapted to the completed filtration generated by $\xi$ and $W$. Suppose the supremum norm of $X^{(n)}$ has a finite second moment. Under the linear growth condition, we use Cauchy–Schwarz for the time integral and Doob's maximal inequality together with the Itô isometry for the stochastic integral. These estimates give the same finiteness property for $X^{(n+1)}$. Since $\xi$ is square-integrable, the claim follows by induction.

To compare successive iterates, put

$$
D_n(t)=\mathbb E\sup_{s\le t}|X_s^{(n+1)}-X_s^{(n)}|^2.
$$

Apply the same estimates to the difference between successive iterates, using the Lipschitz bounds for both coefficients. For $n\ge1$ this gives

$$
D_n(t)\le (2T+8)K^2\int_0^t D_{n-1}(s)\,\mathrm ds.
$$

Writing $C=(2T+8)K^2$ and iterating yields

$$
D_n(T)\le D_0(T)\frac{(CT)^n}{n!}.
$$

Thus $\sum_n\sqrt{D_n(T)}<\infty$, so the iterates converge in $L^2(\Omega;C([0,T],\mathbb R^d))$. The Lipschitz bounds allow passage to the limit in both integrals in this same norm. The limit is still adapted to the completed filtration generated by $\xi$ and $W$, so it is a strong solution.

For two solutions with the same initial value and driving Brownian motion, stop both as soon as either has norm at least $R$, or at $T$ if neither does. Let $D(t)$ be the expected squared supremum norm of their stopped difference over $[0,t]$. The same estimate gives

$$
D(t)\le C\int_0^t D(s)\,\mathrm ds.
$$

Gronwall's inequality gives $D(t)=0$. Continuous paths are bounded on $[0,T]$, so letting $R\to\infty$ shows that the two solutions are indistinguishable.

# 图源 / Figure sources

```tikz fig-1
\begin{tikzpicture}[>=Stealth,line join=round,line cap=round]
  \definecolor{sea}{HTML}{176455}
  \definecolor{rust}{HTML}{92351D}
  \definecolor{inky}{HTML}{3D4B86}
  \begin{scope}[x=1.48cm,y=1.04cm]
  \draw[black!23,densely dashed] (1,0)--(1,1) (4,0)--(4,4) (0,2)--(4,2) (0,4)--(4,4);
  \draw[black!70,->] (0,0)--(4.67,0) node[right] {$z$};
  \draw[black!70,->] (0,0)--(0,4.61) node[above right=-2pt] {$a(cz)/a(c)$};
  \foreach \v in {1,2,4}{
    \draw[black!60] (\v,0)--(\v,-.055) node[below,text=black] {$\v$};
    \draw[black!60] (0,\v)--(-.045,\v) node[left,text=black] {$\v$};
  }
  \node[below left] at (0,0) {$0$};
  \draw[sea,very thick] (0,0)--(4,4) node[right] {\textsf{GBM}};
  \draw[rust,very thick] (0,0) .. controls (0,.666667) and (1.333333,1.333333) .. (4,2) node[right] {\textsf{CIR}};
  \draw[inky,very thick] (0,1)--(4,1) node[right] {\textsf{OU}};
  \fill[black!80] (1,1) circle (2pt);
  \fill[sea] (4,4) circle (2pt);
  \fill[rust] (4,2) circle (2pt);
  \fill[inky] (4,1) circle (2pt);
  \end{scope}
\end{tikzpicture}
```
