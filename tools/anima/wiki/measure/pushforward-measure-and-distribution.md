+++
order = 8
catalog_order = 470
related = ["sigma-algebra-and-measurable-space", "measurable-function", "lebesgue-measure", "lebesgue-integral", "radon-nikodym-and-lebesgue-decomposition", "modes-of-convergence-and-limit-theorems", "brownian-motion"]
aliases = ["像测度"]
keywords = [
  "前推测度", "概率分布", "pushforward measure", "image measure", "probability distribution",
  "分布函数", "累积分布函数", "CDF", "cumulative distribution function",
  "分位数函数", "广义逆分布函数", "quantile function", "Lebesgue–Stieltjes 测度",
  "积分换元公式", "逆变换抽样法", "inverse transform sampling",
  "路径分布", "path law", "Wiener 测度", "Wiener measure", "最优传输", "optimal transport",
]
passages = [
  { url = "/learning/stochastic.pdf#page=28", order = 90 },
  { url = "/learning/stochastic.pdf#page=46", order = 100 },
  { url = "/learning/stochastic.pdf#page=47", order = 101 },
  { url = "/learning/stochastic.pdf#page=48", order = 102 },
  { url = "/learning/stochastic.pdf#page=68", order = 108 },
  { url = "/learning/stochastic.pdf#page=80", order = 115 },
  { url = "/learning/stochastic.pdf#page=83", order = 116 },
  { url = "/learning/stochastic.pdf#page=85", order = 118 },
]

[[sources]]
collection = "notes"
url = "/learning/stochastic.pdf#page=28"
zh = "随机过程与金融市场 PDF · 定义 1.42、命题 1.43（前推测度与积分）"
en = "Stochastic Processes and Financial Markets PDF · Definition 1.42 and Proposition 1.43 (pushforward and integration)"

[[sources]]
collection = "notes"
url = "/learning/stochastic.pdf#page=46"
zh = "随机过程与金融市场 PDF · 定义 2.7（随机元素的分布）"
en = "Stochastic Processes and Financial Markets PDF · Definition 2.7 (law of a random element)"

[[sources]]
collection = "notes"
url = "/learning/stochastic.pdf#page=47"
zh = "随机过程与金融市场 PDF · 定义 2.10、2.11（同分布与分布函数）"
en = "Stochastic Processes and Financial Markets PDF · Definitions 2.10 and 2.11 (equality in law and distribution functions)"

[[sources]]
collection = "notes"
url = "/learning/stochastic.pdf#page=48"
zh = "随机过程与金融市场 PDF · 定理 2.13（由分布函数确定概率测度）"
en = "Stochastic Processes and Financial Markets PDF · Theorem 2.13 (probability measure determined by a distribution function)"

[[sources]]
collection = "notes"
url = "/learning/stochastic.pdf#page=68"
zh = "随机过程与金融市场 PDF · 定义 2.51（概率测度的弱收敛）"
en = "Stochastic Processes and Financial Markets PDF · Definition 2.51 (weak convergence of probability measures)"

[[sources]]
collection = "notes"
url = "/learning/stochastic.pdf#page=80"
zh = "随机过程与金融市场 PDF · 从随机变量到路径空间"
en = "Stochastic Processes and Financial Markets PDF · From random variables to path spaces"

[[sources]]
collection = "notes"
url = "/learning/stochastic.pdf#page=83"
zh = "随机过程与金融市场 PDF · 定义 3.3、定理 3.4（有限维分布与过程律）"
en = "Stochastic Processes and Financial Markets PDF · Definition 3.3 and Theorem 3.4 (finite-dimensional distributions and process laws)"

[[sources]]
collection = "notes"
url = "/learning/stochastic.pdf#page=85"
zh = "随机过程与金融市场 PDF · 例 3.8、命题 3.9（修正与不可区分）"
en = "Stochastic Processes and Financial Markets PDF · Example 3.8 and Proposition 3.9 (modifications and indistinguishability)"

[[references]]
author = "Jean-Marie Dufour"
title = "Distribution and quantile functions"
url = "https://jeanmariedufour.github.io/ResE/Dufour_1995_C_Distribution_Quantile_W.pdf"
lang = "en"
locators = [{ locator = "Definition 4.1 and Theorem 4.2", page = 10 }, { locator = "Theorem 6.3", page = 12 }]

[[references]]
author = "John K. Hunter"
title = "Notes on Partial Differential Equations"
url = "https://www.math.ucdavis.edu/~hunter/m218a_09/pde_notes.pdf"
lang = "en"
locators = [{ locator = "Theorem 1.38", page = 20 }]

[[references]]
author = "Jordan Bell"
title = "Wiener measure and Donsker’s theorem"
url = "https://jordanbell.info/LaTeX/mathematics/donsker/"
lang = "en"
locators = [{ locator = "§2, Theorems 4 and 5" }]

[[references]]
author = "Riccardo Cristoferi"
title = "Optimal Transport Lecture Notes"
url = "https://www.math.ru.nl/~cristoferi/pdf/LectureNotes/Cristoferi-Optimal%20Transport%20-%20Lecture%20Notes.pdf"
lang = "en"
locators = [{ locator = "Definition 3.2", page = 32 }, { locator = "Lemma 3.5", page = 33 }]
+++

# 前推测度与概率分布

把一枚公平硬币独立地抛两次，正面记为 $1$，反面记为 $0$。用 $S$ 表示正面出现的次数。如果只知道 $S=1$，还能分清哪一次抛出了正面吗？

![左边四个等可能的结果中，(0,0) 指向 0，(0,1) 和 (1,0) 都指向 1，(1,1) 指向 2。右边三个次数的概率依次是四分之一、二分之一、四分之一。](#fig-1)
*若两次抛掷的结果依次是 $i,j$，正面的次数就是 $S(i,j)=i+j$。图中指向 $1$ 的两条箭头对应两种不同的先后次序。*

只凭次数分不清这两种结果。可是要算恰好出现一次正面的概率，就得把两种结果都算进去。它们组成的事件正是 $\{1\}$ 在 $S$ 下的原像

$$
S^{-1}(\{1\})=\{(0,1),(1,0)\}.
$$

这两个样本点的概率各为 $1/4$，所以 $P(S=1)=1/2$。现在任选 $B\subseteq\{0,1,2\}$。要算 $S$ 落在 $B$ 里的概率，仍然要找出所有使 $S\in B$ 的抛掷结果。把这个事件的概率记为 $\mu_S(B)$，即

$$
\mu_S(B)=P(S\in B)=P\bigl(S^{-1}(B)\bigr).
$$

这样就从四个样本点上的概率测度 $P$ 得到了 $\{0,1,2\}$ 上的概率测度 $\mu_S$，也就是 $S$ 的**分布**。这里 $S^{-1}(B)$ 表示集合的原像。即使 $S$ 没有逆映射，这个原像也有意义。

在这个例子里，样本空间的每个子集都是事件。一般的测度只在给定的 $\sigma$-代数上有定义，所以还得看原像是否可测。若映射 $f\colon X\to Y$ 可测，$Y$ 中每个可测集 $B$ 的原像 $f^{-1}(B)$ 就是 $X$ 中的可测集。把这个原像在 $X$ 中的测度赋给 $B$，就得到 $Y$ 上的**前推测度**。

## 定义

设 $(X,\mathcal F,\mu)$ 是测度空间，$f\colon(X,\mathcal F)\to(Y,\mathcal G)$ 是[[measurable-function|可测映射]]。$\mu$ 沿 $f$ 的**前推测度**（也称像测度）是 $(Y,\mathcal G)$ 上的测度 $f_*\mu$，对每个 $B\in\mathcal G$ 定义为

$$
(f_*\mu)(B)=\mu\bigl(f^{-1}(B)\bigr).
$$

设 $(\Omega,\mathcal F,P)$ 是概率空间，$(E,\mathcal E)$ 是可测空间。取值于 $E$ 的**随机元素**是可测映射 $Z\colon\Omega\to E$。称 $E$ 上的概率测度

$$
\mu_Z=Z_*P
$$

为 $Z$ 的**概率分布**，简称**分布**。若 $\mu_Z=\nu$，就说 $Z$ 服从分布 $\nu$，记作 $Z\sim\nu$。

## 例子

**按分布求期望.** 设 $S$ 是独立抛两次公平硬币时正面出现的次数。要算 $\mathbb E[S^2]$，可以对四种等可能的结果分别算出 $S^2$ 再取平均。正面次数相同的结果给出同一个平方值，所以也可以先把这些结果的概率相加，再按 $S$ 的分布求平均。两种算法给出

$$
\begin{aligned}
\mathbb E[S^2]
&=\frac{0^2+1^2+1^2+2^2}4\\
&=0^2\cdot\frac14+1^2\cdot\frac12+2^2\cdot\frac14\\
&=\frac32.
\end{aligned}
$$

随机向量 $Z\colon\Omega\to\mathbb R^d$ 可以有无穷多个取值。要按它的分布求平均，就把加权和写成积分。若 Borel 函数 $g$ 非负或关于 $\mu_Z$ 可积，由积分换元公式可得

$$
\begin{aligned}
\mathbb E[g(Z)]&=\int_\Omega g(Z(\omega))\,\mathrm dP(\omega)\\
&=\int_{\mathbb R^d}g(z)\,\mathrm d\mu_Z(z).
\end{aligned}
$$

**长度的伸缩.** 设 $\lambda$ 是实轴上的 [[lebesgue-measure|Lebesgue 测度]]，$f(x)=2x$。固定区间 $I=(a,b]$，其中 $a<b$。映射 $f$ 把 $I$ 的长度放大到原来的两倍，为什么 $f_*\lambda$ 给 $I$ 的测度却只有原来的一半？前者量的是像，后者量的是原像。

$$
\begin{aligned}
\lambda(f(I))&=\lambda\bigl((2a,2b]\bigr)\\
&=2(b-a),\\
(f_*\lambda)(I)
&=\lambda(f^{-1}(I))\\
&=\lambda\bigl((a/2,b/2]\bigr)\\
&=(b-a)/2.
\end{aligned}
$$

在代换 $y=2x$ 中，$\mathrm dy=2\,\mathrm dx$ 的因子 $2$ 正是像 $f(I)$ 与原区间 $I$ 的长度之比。要用前推测度表示像的长度，可以沿逆映射 $f^{-1}$ 前推 $\lambda$。因为 $I$ 在 $f^{-1}$ 下的原像正是 $f(I)$，所以

$$
\bigl((f^{-1})_*\lambda\bigr)(I)=\lambda(f(I)).
$$

## 性质

**命题（前推与复合）.** 空集的原像是空集。若一列集合两两不交，它们的原像也两两不交，且并集的原像是各个原像的并。因此 $\mu$ 的可数可加性保证了 $f_*\mu$ 也是测度。又因为 $f^{-1}(Y)=X$，前推保持总质量。

若 $h\colon(Y,\mathcal G)\to(Z,\mathcal H)$ 也可测，则

$$
(h\circ f)_*\mu=h_*(f_*\mu).
$$

事实上，对每个 $C\in\mathcal H$，两边计算的都是集合 $f^{-1}(h^{-1}(C))$ 的 $\mu$ 测度。

**命题（积分换元）.** 在求 $\mathbb E[S^2]$ 时，按 $S$ 的分布对 $g(s)=s^2$ 求平均，等于在样本空间上对 $g\circ S$ 求平均。一般地，对 $Y$ 上的非负可测函数 $g$，有

$$
\int_Y g\,\mathrm d(f_*\mu)=\int_X(g\circ f)\,\mathrm d\mu.
$$

先取可测集 $B\in\mathcal G$，令 $g=\mathbf1_B$。由于 $\mathbf1_B\circ f=\mathbf1_{f^{-1}(B)}$，上式就是前推测度的定义。取非负线性组合，等式对非负简单函数也成立。再用非负简单函数从下方递增逼近 $g$，由[[convergence-theorems-of-integration|单调收敛定理]]即得结论。

若 $g$ 是实值可测函数，对 $|g|$ 用换元公式就得到

$$
g\in L^1(f_*\mu)\iff g\circ f\in L^1(\mu).
$$

当 $g$ 可积时，分别对正部和负部用换元公式，再将两个等式相减即可。

若 $g_1,g_2$ 代表同一个 $L^1(f_*\mu)$ 元素，$g_1\circ f$ 与 $g_2\circ f$ 是否也代表同一个 $L^1(\mu)$ 元素？由于 $g_1,g_2$ 关于 $f_*\mu$ 几乎处处相等，$|g_1-g_2|$ 的积分为零。对它用换元公式可知，$g_1\circ f$ 与 $g_2\circ f$ 关于 $\mu$ 也几乎处处相等。

因此拉回 $f^*g=g\circ f$ 在 $L^1$ 等价类上有定义。将换元公式用于 $|g|$，又可知拉回保持 $L^1$ 范数。用 $I_\rho$ 表示对测度 $\rho$ 积分，换元公式便给出下图中的交换三角形。

![上方的可测映射 f 从 X 到 Y，测度沿 f 前推。下方从 Y 上的可积函数出发，既可直接对前推测度积分，也可先与 f 复合，再在 X 上对 μ 积分。](#fig-2)
*测度前推和函数拉回的方向相反。三角形的两条路径给出相同的积分值。*

**命题（分布函数）.** 要确定实轴上的 Borel 概率测度 $\nu$，只须知道各条半直线 $(-\infty,x]$ 的概率。这些概率定义了 $\nu$ 的**分布函数**

$$
F(x)=\nu((-\infty,x]).
$$

事实上，这些半直线构成生成 Borel $\sigma$-代数的 $\pi$-系。若两个概率测度在这些半直线上取值相同，由 [[sigma-algebra-and-measurable-space|$\pi$-$\lambda$ 定理]]，它们在所有 Borel 集上也取值相同。

半直线随 $x$ 增大而扩大，故 $F$ 单调不减。若 $x_n\downarrow x$，相应半直线的交是 $(-\infty,x]$。由有限测度的从上连续性，$F(x_n)\to F(x)$，即 $F$ 右连续。当 $x$ 趋于 $-\infty$ 或 $+\infty$ 时，半直线分别缩减到空集或扩张到整条实轴，因此

$$
\lim_{x\to-\infty}F(x)=0,\qquad
\lim_{x\to+\infty}F(x)=1.
$$

分布函数的增量给出区间的概率。要算单点的概率，注意 $F(x-)=\lim_{t\uparrow x}F(t)$ 恰好是开半直线 $(-\infty,x)$ 的概率。于是

$$
\begin{aligned}
\nu((a,b])&=F(b)-F(a)\quad(a<b),\\
\nu(\{x\})&=F(x)-F(x-).
\end{aligned}
$$

例如，正面次数 $S$ 的分布函数 $F_S(x)=P(S\le x)$ 只在 $0,1,2$ 处有跳跃。

![正面次数的分布函数在 0 左侧为零，在区间 [0,1)、[1,2) 上分别为四分之一、四分之三，从 2 起为 1。高度二分之一的虚线穿过 1 处的跳跃间隙。](#fig-3)
*实心点表示该处的函数值，空心点表示左极限。在 $x=1$ 处，两点的高度差是 $P(S=1)=1/2$。*

**分位数函数与逆变换抽样.** 给定阈值 $x$，从图中可以读出概率 $F_S(x)$。反过来，给定概率水平 $u$，能不能解出 $F_S(x)=u$？在高度 $1/4$ 处，图上有一整段水平线，$[0,1)$ 中的每一点都是解。高度 $1/2$ 处的虚线却与函数图像没有交点，方程无解。

换个问法，$x$ 至少取多大，$F_S(x)$ 才能达到或超过 $u$？这时两种情形都有确定的答案。对 $u=1/4$，最小阈值是 $0$。对 $u=1/2$，最小阈值是 $1$。

一般地，设 $F\colon\mathbb R\to[0,1]$ 单调不减、右连续，在 $-\infty$ 和 $+\infty$ 处的极限分别为 $0$ 和 $1$。对 $0<u<1$，定义**分位数函数**（也称广义逆分布函数）

$$
Q_F(u)=\inf\{x\in\mathbb R:F(x)\ge u\}.
$$

两端的极限保证这个集合非空且有下界。设 $q=Q_F(u)$。若 $x>q$，集合中就有比 $x$ 小的点，由单调性可知 $F(x)\ge u$。令 $x$ 从右侧趋于 $q$，由右连续性得到 $F(q)\ge u$。因此 $q$ 就是满足 $F(x)\ge u$ 的最小阈值，且

$$
Q_F(u)\le x\iff u\le F(x).
$$

现在固定 $x$，看哪些 $u\in(0,1)$ 满足 $Q_F(u)\le x$。由这个等价关系可得

$$
Q_F^{-1}((-\infty,x])=(0,1)\cap(0,F(x)].
$$

这些原像都是 Borel 集，因而 $Q_F$ 可测。每个原像的长度恰好是 $F(x)$。要把这个长度解释成概率，我们取 $\Omega=(0,1)$，在它的 Borel 集上用 Lebesgue 测度定义均匀概率测度 $P=\lambda|_{(0,1)}$。令 $U(\omega)=\omega$，则 $U$ 在 $(0,1)$ 上均匀分布，而且

$$
\begin{aligned}
P(Q_F(U)\le x)&=P(U\le F(x))\\
&=F(x).
\end{aligned}
$$

于是 $Q_F(U)$ 的分布函数正是 $F$，这就证明了满足上述条件的每个 $F$ 都是分布函数。沿 $Q_F$ 前推均匀分布，得到相应的 **Lebesgue–Stieltjes 概率测度**

$$
\mu_F=(Q_F)_*(\lambda|_{(0,1)}).
$$

用 $Q_F(U)$ 抽取服从 $\mu_F$ 的样本，称为**逆变换抽样法**。例如，要抽取与正面次数 $S$ 同分布的样本，根据图中三个跳跃的位置和高度取

$$
Q_{F_S}(u)=
\begin{cases}
0,&0<u\le 1/4,\\
1,&1/4<u\le 3/4,\\
2,&3/4<u<1.
\end{cases}
$$

三个区间的长度分别就是 $S$ 取 $0,1,2$ 的概率。

**路径分布.** 实值随机变量 $X$ 的分布由各个阈值 $x$ 处的概率 $P(X\le x)$ 确定。对于实值随机过程，知道每个时刻的分布，能确定整条路径的分布吗？

设 $Z=(Z_t)_{0\le t\le T}$ 是概率空间 $(\Omega,\mathcal F,P)$ 上的实值过程，$0<T<\infty$。先假定每条样本路径都连续。

给 $\mathcal C_T=C([0,T],\mathbb R)$ 配备一致范数和相应的 Borel $\sigma$-代数。将每个样本点送到相应的路径，得到映射

$$
\begin{aligned}
\Gamma\colon\Omega&\longrightarrow\mathcal C_T,\\
\omega&\longmapsto(t\mapsto Z_t(\omega)).
\end{aligned}
$$

这个映射可测，因而是取值于 $\mathcal C_T$ 的随机元素。它的分布 $\Gamma_*P$ 称为**路径分布**。例如，标准 [[brownian-motion|Brown 运动]]在 $[0,T]$ 上的路径分布称为 **Wiener 测度**。

要从整条路径读出时刻 $t\in[0,T]$ 的值，只需用取值映射 $\mathrm{ev}_t(\gamma)=\gamma(t)$。该映射连续，且 $\mathrm{ev}_t\circ\Gamma=Z_t$。

![从样本空间 Ω 到实轴，可以直接取 Z_t，也可以先用 Γ 记录整条连续路径，再在时刻 t 取值。两条路径都把概率测度前推到 Z_t 的分布。](#fig-4)
*由前推与复合的关系，时刻 $t$ 的分布满足 $\mu_{Z_t}=(\mathrm{ev}_t)_*(\Gamma_*P)$。*

反过来，只知道每个时刻的分布，一般还不能确定不同时刻的取值怎样相互依赖。例如，设 $\varepsilon$ 等概率地取 $1$ 或 $-1$，在 $[0,1]$ 上考虑两个连续过程

$$
X_t=\varepsilon(2t-1),\qquad
Y_t=\varepsilon|2t-1|.
$$

对每个固定的 $t$，由于 $\varepsilon$ 与 $-\varepsilon$ 同分布，$X_t$ 与 $Y_t$ 也同分布。但 $X_0X_1=-1$，$Y_0Y_1=1$，所以只看两个端点的联合分布就能区分这两个过程。

一般地，任取有限个时刻，把过程在这些时刻的取值一同记录下来，所得随机向量的分布称为**有限维分布**。取 $[0,T]$ 的一个可数稠密子集 $D$。对于连续路径，只要知道 $D$ 上所有的有限维分布，就能确定路径分布。

构造路径映射 $\Gamma$ 时，我们假定了每条路径都连续。如果原过程 $X$ 有几乎必然连续的修正 $\widetilde X$，就可以在一个满概率事件上保留 $\widetilde X$ 的连续路径，在这个事件之外改用零路径。所得过程 $Z$ 的每条路径都连续，而且对每个固定的 $t$，仍有 $P(Z_t=X_t)=1$。这样定义的路径分布与连续修正的选取无关。

## 关联

**依分布收敛.** 实值随机变量 $Z_n$ [[modes-of-convergence-and-limit-theorems|依分布收敛]]到 $Z$，是指对每个有界连续函数 $g\colon\mathbb R\to\mathbb R$ 都有

$$
\int g\,\mathrm d\mu_{Z_n}\longrightarrow\int g\,\mathrm d\mu_Z.
$$

由前推测度的换元公式，这就相当于 $\mathbb E[g(Z_n)]\to\mathbb E[g(Z)]$。这里比较的只是分布，随机变量可以定义在不同的概率空间上。

**最优传输.** 沿分位数函数前推均匀分布，可以得到实轴上任意指定的概率分布。如果出发时的分布也已指定呢？给定可测空间 $X,Y$ 上的概率测度 $\mu,\nu$，能否选一个可测映射 $T\colon X\to Y$，使 $T_*\mu=\nu$？若有多个选择，还可以比较它们的代价。

设从 $x$ 到 $y$ 的单位运输代价为 $c(x,y)$，其中 $c\colon X\times Y\to[0,\infty]$ 关于乘积 $\sigma$-代数可测。Monge 问题求的是总代价的下确界

$$
\inf_{T_*\mu=\nu}\int_X c(x,T(x))\,\mathrm d\mu(x).
$$

若不存在这样的 $T$，约定下确界为 $+\infty$。Kantorovich 问题允许把一个点的质量分到多处，用联合分布 $\pi$ 描述质量从哪里出发、送到哪里。用 $\Pi(\mu,\nu)$ 表示所有边缘分布分别为 $\mu,\nu$ 的联合分布，所求代价为

$$
\inf_{\pi\in\Pi(\mu,\nu)}
\int_{X\times Y}c\,\mathrm d\pi.
$$

每个可行的 $T$ 都给出联合分布 $\pi=(\mathrm{id},T)_*\mu$。它的两个边缘分布分别是 $\mu$ 和 $T_*\mu=\nu$。由换元公式，$\pi$ 和 $T$ 对应的运输代价相同。

$$
\int_{X\times Y}c\,\mathrm d\pi
=\int_X c(x,T(x))\,\mathrm d\mu(x).
$$

因此 Kantorovich 问题的下确界不超过 Monge 问题的下确界。

取 $X=Y=\{0,1,2\}$，所有子集都可测。仍以开头正面次数的分布 $\mu_S$ 为目标，这次把出发时的全部质量集中在 $1$ 上，即取 $\mu=\delta_1$。任何映射 $T$ 都只能把 $\delta_1$ 前推为 $\delta_{T(1)}$，而 $\mu_S$ 在三点上都有正的质量。因此 Monge 问题没有可行解。

在 Kantorovich 问题中，第一个边缘分布 $\delta_1$ 要求全部质量集中在 $x=1$ 上，第二个边缘分布 $\mu_S$ 则规定了这些质量的去向。因此对每个可测集 $B$ 都有

$$
\pi(\{1\}\times B)=\mu_S(B).
$$

唯一可行的联合分布就是 $\delta_1\otimes\mu_S$。取 $c(x,y)=(x-y)^2$，只有送到 $0$ 和 $2$ 的两部分质量产生代价，总代价为 $1/4+1/4=1/2$。

## 补充

### 多元换元公式中的测度

设 $\Phi\colon U\to V$ 是 $\mathbb R^d$ 中两个开集间的 $C^1$ 微分同胚。这里把 $d$ 维 Lebesgue 测度 $\lambda_d$ 限制在 Borel $\sigma$-代数上。取 $U$ 中的 Borel 集 $A$，要计算 $\Phi(A)$ 的体积，与伸缩的例子一样，应把 $V$ 上的测度沿 $\Phi^{-1}$ 前推。

多元换元定理给出体积公式

$$
\begin{aligned}
&((\Phi^{-1})_*(\lambda_d|_V))(A)\\
&\quad=\lambda_d(\Phi(A))\\
&\quad=\int_A|\det D\Phi(x)|\,\mathrm d\lambda_d(x).
\end{aligned}
$$

因此这个前推测度关于 $\lambda_d|_U$ 的密度是 $|\det D\Phi|$。对 $V$ 上非负或可积的 Borel 函数 $g$，将前推测度的积分换元公式用于 $g\circ\Phi$ 和映射 $\Phi^{-1}$，便得

$$
\begin{aligned}
&\int_V g(y)\,\mathrm d\lambda_d(y)\\
&\quad=\int_U g(\Phi(x))\,|\det D\Phi(x)|\,\mathrm d\lambda_d(x).
\end{aligned}
$$

若沿 $\Phi$ 前推 $U$ 上的 Lebesgue 测度，交换 $U,V$ 的角色就得到它在 $V$ 上的密度 $|\det D\Phi^{-1}(y)|$。

### 路径映射的可测性与路径分布的唯一性

设 $Z=(Z_t)_{0\le t\le T}$ 是实值随机过程，$0<T<\infty$，每条样本路径都连续。记 $\mathcal C_T=C([0,T],\mathbb R)$，给它配备一致范数和相应的 Borel $\sigma$-代数。要证明路径映射 $\Gamma(\omega)=(t\mapsto Z_t(\omega))$ 可测，先看开球的原像。

取 $[0,T]$ 的可数稠密子集 $D$。给定 $\eta\in\mathcal C_T$，由于 $t\mapsto|Z_t(\omega)-\eta(t)|$ 连续，在 $D$ 上取上确界就得到两条路径之间的距离

$$
\begin{aligned}
&\|\Gamma(\omega)-\eta\|_\infty\\
&\qquad=\sup_{t\in D}|Z_t(\omega)-\eta(t)|.
\end{aligned}
$$

每个 $Z_t$ 都是随机变量，所以右边是可数多个可测函数的上确界，仍然可测。这就说明每个开球在 $\Gamma$ 下的原像都是可测集。

开集是开球的并，但并集里可能用到不可数多个开球。要用 $\sigma$-代数对可数并封闭这一点，我们得先找出可数多个开球，使每个开集都能写成其中一些球的并。

在 $[0,T]$ 上作等分，在分点上取有理数值并作线性插值。让等分的份数取遍正整数，所得折线只有可数条。闭区间上的连续函数一致连续。只要把区间分得足够细，再用有理数逼近各分点处的函数值，就能用这些折线一致逼近任一连续函数。

因此 $\mathcal C_T$ 可分。以这些折线为球心、以正有理数为半径的开球构成可数基。每个开集都是可数个这样的开球的并，因而 $\Gamma$ 可测。

若原过程 $X$ 有连续修正 $\widetilde X$，则对每个固定的 $t$ 都有 $P(\widetilde X_t=X_t)=1$，而且存在事件 $A\in\mathcal F$，使得 $P(A)=1$，$\widetilde X$ 的路径在 $A$ 上都连续。令

$$
Z_t(\omega)=
\begin{cases}
\widetilde X_t(\omega),&\omega\in A,\\
0,&\omega\notin A.
\end{cases}
$$

这样每条路径都连续，$Z$ 仍是 $X$ 的修正。

对同一过程 $X$ 作两次这样的选择。对每个固定的 $t\in D$，两个过程在时刻 $t$ 的取值几乎必然相等。由于 $D$ 可数，将这些事件取交就得到一个满概率事件。在这个事件上，两条路径在 $D$ 上处处相等。两条路径都连续，故在整个 $[0,T]$ 上相等，两种选择给出的路径分布也就相同。

为什么 $D$ 上的有限维分布能确定路径分布？由一致距离的上确界公式可知，每个开球都属于 $D$ 中各时刻的取值映射 $\gamma\mapsto\gamma(t)$ 生成的 $\sigma$-代数。每个开集都是上述可数基中一些开球的并，因而也属于这个 $\sigma$-代数。反过来，每个取值映射又都是连续的。因此这些取值映射生成的正是 $\mathcal C_T$ 的 Borel $\sigma$-代数。

给定 $t_1,\ldots,t_n\in D$ 和 Borel 集 $B\subseteq\mathbb R^n$，同时在这些时刻取值就给出映射 $e$。$B$ 在 $e$ 下的原像是柱集 $C$，它的概率由相应的有限维分布给出。

$$
\begin{aligned}
e(\gamma)&=(\gamma(t_1),\ldots,\gamma(t_n)),\\
C&=e^{-1}(B),\\
(\Gamma_*P)(C)&=P((Z_{t_1},\ldots,Z_{t_n})\in B).
\end{aligned}
$$

把两组时刻合并，就能把两个柱集的交也写成柱集。这些柱集因此构成生成上述 $\sigma$-代数的 $\pi$-系。由 $\pi$-$\lambda$ 定理，$D$ 上所有有限维分布唯一确定路径分布。

# pushforward measure and probability law

Toss a fair coin twice independently, recording heads as $1$ and tails as $0$. Let $S$ be the number of heads. If all we know is that $S=1$, can we tell which toss came up heads?

![The four equally likely outcomes are mapped to head counts. The pair (0,0) maps to 0, both (0,1) and (1,0) map to 1, and (1,1) maps to 2. The counts have probabilities one quarter, one half and one quarter, respectively.](#fig-1)
*If the two tosses give $i$ and $j$ in that order, then $S(i,j)=i+j$. The two arrows pointing to $1$ correspond to the two possible orders of heads and tails.*

The count alone cannot distinguish these outcomes. To find the probability of exactly one head, however, we need both. Together they form the preimage of $\{1\}$ under $S$.

$$
S^{-1}(\{1\})=\{(0,1),(1,0)\}.
$$

Each of these outcomes has probability $1/4$, so $P(S=1)=1/2$. More generally, for $B\subseteq\{0,1,2\}$, collect all the outcomes for which $S$ lies in $B$ and take the probability of that event. Write

$$
\mu_S(B)=P(S\in B)=P\bigl(S^{-1}(B)\bigr).
$$

The probability measure $P$ on the four outcomes thus gives a probability measure $\mu_S$ on $\{0,1,2\}$, the **law** of $S$. Here $S^{-1}(B)$ denotes a preimage, which makes sense even though $S$ has no inverse map.

In the coin experiment every subset of the sample space is an event. A general measure on $X$ is defined on a specified $\sigma$-algebra. To repeat the construction with a map $f\colon X\to Y$, we need the preimage of every measurable set in $Y$ to be measurable in $X$. This is precisely what measurability of $f$ guarantees. Assigning each measurable set in $Y$ the measure of its preimage gives the **pushforward measure**.

## Definition

Let $(X,\mathcal F,\mu)$ be a measure space and $f\colon(X,\mathcal F)\to(Y,\mathcal G)$ a [[measurable-function|measurable map]]. The **pushforward measure** (or **image measure**) of $\mu$ along $f$ is the measure $f_*\mu$ on $(Y,\mathcal G)$ given, for each $B\in\mathcal G$, by

$$
(f_*\mu)(B)=\mu\bigl(f^{-1}(B)\bigr).
$$

Let $(\Omega,\mathcal F,P)$ be a probability space and $(E,\mathcal E)$ a measurable space. A **random element** with values in $E$ is a measurable map $Z\colon\Omega\to E$. The **distribution** or **law** of $Z$ is the probability measure on $E$ given by

$$
\mu_Z=Z_*P.
$$

If $\mu_Z=\nu$, we say that $Z$ has law $\nu$ and write $Z\sim\nu$.

## Examples

**Computing expectations from a distribution.** Let $S$ count the heads in two independent tosses of a fair coin. To find $\mathbb E[S^2]$, average the squared counts over the four equally likely outcomes. Outcomes with the same count give the same square, so we can also add their probabilities first and average with respect to the law of $S$. The two calculations give

$$
\begin{aligned}
\mathbb E[S^2]
&=\frac{0^2+1^2+1^2+2^2}4\\
&=0^2\cdot\frac14+1^2\cdot\frac12+2^2\cdot\frac14\\
&=\frac32.
\end{aligned}
$$

A random vector $Z\colon\Omega\to\mathbb R^d$ may take infinitely many values. To average over its law, replace the weighted sum by an integral. For a nonnegative or $\mu_Z$-integrable Borel function $g$, the change of variables formula gives

$$
\begin{aligned}
\mathbb E[g(Z)]&=\int_\Omega g(Z(\omega))\,\mathrm dP(\omega)\\
&=\int_{\mathbb R^d}g(z)\,\mathrm d\mu_Z(z).
\end{aligned}
$$

**Scaling.** Let $\lambda$ denote [[lebesgue-measure|Lebesgue measure]] on the line and set $f(x)=2x$. Fix an interval $I=(a,b]$ with $a<b$. The image $f(I)$ is twice as long as $I$. Why, then, is $(f_*\lambda)(I)$ only half the length of $I$? To compute $(f_*\lambda)(I)$, we use $\lambda$ to measure the preimage of $I$.

$$
\begin{aligned}
\lambda(f(I))&=\lambda\bigl((2a,2b]\bigr)\\
&=2(b-a),\\
(f_*\lambda)(I)
&=\lambda(f^{-1}(I))\\
&=\lambda\bigl((a/2,b/2]\bigr)\\
&=(b-a)/2.
\end{aligned}
$$

In the substitution $y=2x$, the factor $2$ in $\mathrm dy=2\,\mathrm dx$ is the ratio of the length of $f(I)$ to that of $I$. To express the length of the image as a pushforward, use the inverse map. The preimage of $I$ under $f^{-1}$ is $f(I)$, so

$$
\bigl((f^{-1})_*\lambda\bigr)(I)=\lambda(f(I)).
$$

## Properties

**Proposition (composition of pushforwards).** The preimage of the empty set is empty, and the preimage of a countable disjoint union is the disjoint union of the preimages. Countable additivity of $\mu$ therefore makes $f_*\mu$ a measure. Since $f^{-1}(Y)=X$, taking the pushforward preserves total mass.

If $h\colon(Y,\mathcal G)\to(Z,\mathcal H)$ is also measurable, then

$$
(h\circ f)_*\mu=h_*(f_*\mu).
$$

Indeed, both measures assign to each $C\in\mathcal H$ the $\mu$-measure of $f^{-1}(h^{-1}(C))$.

**Proposition (change of variables).** In our two calculations of $\mathbb E[S^2]$, averaging $g(s)=s^2$ with respect to the law of $S$ gave the same result as averaging $g\circ S$ over the sample space. More generally, for any nonnegative measurable function $g$ on $Y$,

$$
\int_Y g\,\mathrm d(f_*\mu)=\int_X(g\circ f)\,\mathrm d\mu.
$$

First take $g=\mathbf1_B$ for $B\in\mathcal G$. The identity $\mathbf1_B\circ f=\mathbf1_{f^{-1}(B)}$ reduces the formula to the definition of the pushforward. Taking nonnegative linear combinations proves it for nonnegative simple functions. Now approximate any nonnegative measurable $g$ from below by an increasing sequence of such functions and apply the [[convergence-theorems-of-integration|monotone convergence theorem]].

For a real measurable function $g$, the formula applied to $|g|$ shows that

$$
g\in L^1(f_*\mu)\iff g\circ f\in L^1(\mu).
$$

When $g$ is integrable, apply the formula to its positive and negative parts and subtract.

Does the $L^1$ class of $g\circ f$ depend on the choice of representative for $g$? If $g_1$ and $g_2$ agree $f_*\mu$-almost everywhere, the integral of $|g_1-g_2|$ is zero. Applying the formula to $|g_1-g_2|$ shows that $g_1\circ f$ and $g_2\circ f$ agree $\mu$-almost everywhere.

Thus the pullback $f^*g=g\circ f$ is well defined on $L^1$ equivalence classes. The formula for $|g|$ also shows that pullback preserves the $L^1$ norm. Write $I_\rho$ for integration against $\rho$. The change of variables formula gives the commutative triangle below.

![The measurable map f sends X to Y and pushes the measure forward. Starting from an integrable function on Y, we can integrate it against the pushforward measure or compose it with f and integrate against μ on X.](#fig-2)
*Pushforward of measures and pullback of functions go in opposite directions. The two paths in the triangle give the same integral.*

**Proposition (distribution functions).** A Borel probability measure $\nu$ on the line is uniquely determined by its **cumulative distribution function** (CDF)

$$
F(x)=\nu((-\infty,x]).
$$

Indeed, the half-lines $(-\infty,x]$ form a $\pi$-system generating the Borel $\sigma$-algebra. By the [[sigma-algebra-and-measurable-space|$\pi$-$\lambda$ theorem]], two probability measures that agree on these half-lines agree on all Borel sets.

The half-lines grow as $x$ increases, so $F$ is nondecreasing. If $x_n\downarrow x$, the half-lines $(-\infty,x_n]$ decrease to $(-\infty,x]$. Continuity from above gives $F(x_n)\to F(x)$, so $F$ is right-continuous. As $x$ tends to $-\infty$ or $+\infty$, the half-lines shrink to the empty set or expand to the whole line, respectively. Hence

$$
\lim_{x\to-\infty}F(x)=0,\qquad
\lim_{x\to+\infty}F(x)=1.
$$

Increments of the CDF give interval probabilities. To find the probability of a single point, note that the left limit $F(x-)=\lim_{t\uparrow x}F(t)$ is the probability of the open half-line $(-\infty,x)$. Thus

$$
\begin{aligned}
\nu((a,b])&=F(b)-F(a)\quad(a<b),\\
\nu(\{x\})&=F(x)-F(x-).
\end{aligned}
$$

For example, the distribution function $F_S(x)=P(S\le x)$ of the head count jumps only at $0,1,2$.

![The CDF is zero to the left of 0, one quarter on [0,1), three quarters on [1,2), and one from 2 onwards. A dashed line at one half runs through the gap at the jump at 1.](#fig-3)
*Filled dots give the values of the function. Open dots mark its left limits. At $x=1$ the vertical distance between the dots is $P(S=1)=1/2$.*

**Quantiles and inverse transform sampling.** Given a threshold $x$, we can read $F_S(x)$ from the graph. Can we reverse the procedure and solve $F_S(x)=u$ for a given probability level $u$? At height $1/4$ there is a horizontal segment, so every point of $[0,1)$ is a solution. At height $1/2$ the dashed line misses the graph entirely. There is no solution.

Both cases have a unique answer if we ask for the smallest threshold at which $F_S$ reaches or exceeds $u$. This threshold is $0$ for $u=1/4$ and $1$ for $u=1/2$.

More generally, let $F\colon\mathbb R\to[0,1]$ be nondecreasing and right-continuous with limits $0$ at $-\infty$ and $1$ at $+\infty$. For $0<u<1$, define the **quantile function**, also called the generalized inverse of $F$, by

$$
Q_F(u)=\inf\{x\in\mathbb R:F(x)\ge u\}.
$$

The limits ensure that the set is nonempty and bounded below. Let $q=Q_F(u)$. For each $x>q$, the set contains a point smaller than $x$, so monotonicity gives $F(x)\ge u$. Letting $x$ decrease to $q$ and using right continuity gives $F(q)\ge u$. Thus $q$ is the smallest qualifying threshold, and

$$
Q_F(u)\le x\iff u\le F(x).
$$

Now fix $x$. Which $u\in(0,1)$ satisfy $Q_F(u)\le x$? The equivalence gives

$$
Q_F^{-1}((-\infty,x])=(0,1)\cap(0,F(x)].
$$

These preimages are Borel sets, so $Q_F$ is measurable. Each has length $F(x)$. To interpret this length as a probability, take $\Omega=(0,1)$ with Lebesgue measure $P=\lambda|_{(0,1)}$ on its Borel sets. Then $U(\omega)=\omega$ is uniform on $(0,1)$ and

$$
\begin{aligned}
P(Q_F(U)\le x)&=P(U\le F(x))\\
&=F(x).
\end{aligned}
$$

Thus $Q_F(U)$ has CDF $F$, proving that every such $F$ is a CDF. Pushing the uniform law forward along $Q_F$ gives the corresponding **Lebesgue–Stieltjes probability measure**

$$
\mu_F=(Q_F)_*(\lambda|_{(0,1)}).
$$

To sample from $\mu_F$, draw $U$ uniformly from $(0,1)$ and return $Q_F(U)$. This is called **inverse transform sampling**. For instance, the jumps in the graph of $F_S$ give the following rule for sampling from the law of the number of heads.

$$
Q_{F_S}(u)=
\begin{cases}
0,&0<u\le 1/4,\\
1,&1/4<u\le 3/4,\\
2,&3/4<u<1.
\end{cases}
$$

The lengths of the three intervals are precisely the probabilities that $S$ takes the values $0,1,2$, respectively.

**Path laws.** For a real random variable $X$, the probabilities $P(X\le x)$ for all $x$ determine its law. For a real-valued stochastic process, do the laws at individual times determine the law of the entire path?

Let $Z=(Z_t)_{0\le t\le T}$ be a real-valued process on $(\Omega,\mathcal F,P)$, where $0<T<\infty$. First suppose that every sample path is continuous.

Equip $\mathcal C_T=C([0,T],\mathbb R)$ with the uniform norm and its Borel $\sigma$-algebra. The map sending each outcome to its path is

$$
\begin{aligned}
\Gamma\colon\Omega&\longrightarrow\mathcal C_T,\\
\omega&\longmapsto(t\mapsto Z_t(\omega)).
\end{aligned}
$$

The map $\Gamma$ is measurable, so it is a random element of $\mathcal C_T$. Its distribution $\Gamma_*P$ is the **path law**. The path law of standard [[brownian-motion|Brownian motion]] on $[0,T]$ is **Wiener measure**.

For $t\in[0,T]$, evaluation at time $t$ is the continuous map $\mathrm{ev}_t(\gamma)=\gamma(t)$, and $\mathrm{ev}_t\circ\Gamma=Z_t$.

![From the sample space to the line, take Z_t directly or use Γ to record the entire continuous path and then evaluate it at t. Both routes push the probability measure forward to the law of Z_t.](#fig-4)
*By composition of pushforwards, the law at time $t$ is $\mu_{Z_t}=(\mathrm{ev}_t)_*(\Gamma_*P)$.*

Conversely, the laws at individual times do not in general tell us how values at different times depend on one another. For example, let $\varepsilon$ take the values $1,-1$ with equal probability. On $[0,1]$ consider the continuous processes

$$
X_t=\varepsilon(2t-1),\qquad
Y_t=\varepsilon|2t-1|.
$$

For each fixed $t$, the variables $X_t$ and $Y_t$ have the same law because $\varepsilon$ and $-\varepsilon$ do. But $X_0X_1=-1$ and $Y_0Y_1=1$. The joint law of the two endpoint values already distinguishes these processes.

More generally, the joint law of the values of a process at finitely many times is a **finite-dimensional distribution**. For a process with continuous paths, fix a countable dense subset $D$ of $[0,T]$. The finite-dimensional distributions at all finite collections of times in $D$ determine the path law.

In defining $\Gamma$ we assumed that every path was continuous. Now suppose that $X$ has a modification $\widetilde X$ with almost surely continuous paths. Keep the continuous paths of $\widetilde X$ on an event of probability one and use the zero path elsewhere. Every path of the resulting process $Z$ is continuous, and for each fixed $t$ we have $Z_t=X_t$ almost surely. The path law of $Z$ does not depend on the choice of continuous modification.

## Connections

**Convergence in distribution.** Real random variables $Z_n$ [[modes-of-convergence-and-limit-theorems|converge in distribution]] to $Z$ if, for every bounded continuous function $g\colon\mathbb R\to\mathbb R$,

$$
\int g\,\mathrm d\mu_{Z_n}\longrightarrow\int g\,\mathrm d\mu_Z.
$$

By change of variables this is equivalent to $\mathbb E[g(Z_n)]\to\mathbb E[g(Z)]$ for all such $g$. Only the laws enter the comparison. The variables may live on different probability spaces.

**Optimal transport.** A quantile function pushes the uniform law forward to any prescribed probability law on the line. What if the initial law is prescribed as well? Given probability measures $\mu$ on $X$ and $\nu$ on $Y$, can we find a measurable map $T\colon X\to Y$ such that $T_*\mu=\nu$? If several maps work, we can compare their costs.

Let $c(x,y)$ be the cost of moving one unit of mass from $x$ to $y$, where $c\colon X\times Y\to[0,\infty]$ is measurable with respect to the product $\sigma$-algebra. The Monge problem asks for the infimum of the total cost over all admissible maps.

$$
\inf_{T_*\mu=\nu}\int_X c(x,T(x))\,\mathrm d\mu(x).
$$

If there is no such map, the infimum is $+\infty$ by convention. The Kantorovich problem allows the mass at a point to be split among several destinations. A joint law $\pi$ describes where the mass starts and where it goes. Let $\Pi(\mu,\nu)$ be the set of joint laws with marginals $\mu,\nu$. The optimal cost is

$$
\inf_{\pi\in\Pi(\mu,\nu)}
\int_{X\times Y}c\,\mathrm d\pi.
$$

Each admissible $T$ induces the joint law $\pi=(\mathrm{id},T)_*\mu$ with marginals $\mu$ and $T_*\mu=\nu$. By change of variables, $\pi$ has the same cost as $T$.

$$
\int_{X\times Y}c\,\mathrm d\pi
=\int_X c(x,T(x))\,\mathrm d\mu(x).
$$

The Kantorovich infimum therefore cannot exceed the Monge infimum.

Take $X=Y=\{0,1,2\}$ with all subsets measurable. Keep the law $\mu_S$ of the number of heads as the target. This time take $\mu=\delta_1$ as the initial law, so all the mass starts at $1$. Every map $T$ pushes $\delta_1$ forward to $\delta_{T(1)}$, whereas $\mu_S$ assigns positive mass to all three points. Thus the Monge problem has no admissible map.

In the Kantorovich problem the first marginal $\delta_1$ concentrates all the mass on $x=1$. The second marginal determines where it goes. For every measurable set $B$,

$$
\pi(\{1\}\times B)=\mu_S(B).
$$

This leaves exactly one admissible joint law, $\delta_1\otimes\mu_S$. For $c(x,y)=(x-y)^2$, only the mass sent to $0$ and $2$ incurs a cost, giving a total of $1/4+1/4=1/2$.

## Supplements

### The measure in the multivariable change of variables formula

Let $\Phi\colon U\to V$ be a $C^1$ diffeomorphism between open subsets of $\mathbb R^d$, and let $\lambda_d$ denote $d$-dimensional Lebesgue measure restricted to the Borel $\sigma$-algebra. To compute the volume of $\Phi(A)$ for a Borel set $A\subseteq U$, push the measure on $V$ forward along $\Phi^{-1}$, just as in the scaling example.

The multivariable change of variables theorem gives the volume formula

$$
\begin{aligned}
&((\Phi^{-1})_*(\lambda_d|_V))(A)\\
&\quad=\lambda_d(\Phi(A))\\
&\quad=\int_A|\det D\Phi(x)|\,\mathrm d\lambda_d(x).
\end{aligned}
$$

Thus this pushforward has density $|\det D\Phi|$ with respect to $\lambda_d|_U$. For any nonnegative or integrable Borel function $g$ on $V$, apply the integration formula for pushforwards to the function $g\circ\Phi$ and the map $\Phi^{-1}$. We obtain

$$
\begin{aligned}
&\int_V g(y)\,\mathrm d\lambda_d(y)\\
&\quad=\int_U g(\Phi(x))\,|\det D\Phi(x)|\,\mathrm d\lambda_d(x).
\end{aligned}
$$

Interchanging $U$ and $V$ gives the density $|\det D\Phi^{-1}(y)|$ on $V$ for the pushforward of Lebesgue measure on $U$ along $\Phi$.

### Measurability of the path map and uniqueness of the path law

Let $Z=(Z_t)_{0\le t\le T}$ be a real-valued stochastic process with all paths continuous, where $0<T<\infty$. Equip $\mathcal C_T=C([0,T],\mathbb R)$ with the uniform norm and its Borel $\sigma$-algebra. To show that the path map $\Gamma(\omega)=(t\mapsto Z_t(\omega))$ is measurable, first consider preimages of open balls.

Fix a countable dense subset $D$ of $[0,T]$. For any $\eta\in\mathcal C_T$, the function $t\mapsto|Z_t(\omega)-\eta(t)|$ is continuous, so the supremum over $D$ gives the distance between the two paths.

$$
\begin{aligned}
&\|\Gamma(\omega)-\eta\|_\infty\\
&\qquad=\sup_{t\in D}|Z_t(\omega)-\eta(t)|.
\end{aligned}
$$

Each $Z_t$ is a random variable, so the right side is a countable supremum of measurable functions and hence measurable. It follows that the preimage of every open ball under $\Gamma$ is measurable.

An open set can be a union of uncountably many balls. To use closure under countable unions, we need a countable family of balls from which to form every open set.

Divide $[0,T]$ into equal intervals, prescribe rational values at the grid points and interpolate linearly. Letting the number of intervals range over the positive integers gives a countable family of paths. By uniform continuity, we can approximate any continuous function uniformly by choosing a sufficiently fine grid and approximating its values at the grid points by rational numbers.

Thus $\mathcal C_T$ is separable. Open balls centered at these piecewise linear paths with positive rational radii form a countable base. Every open set is a countable union of such balls, so $\Gamma$ is measurable.

Suppose a process $X$ admits a continuous modification $\widetilde X$. For each fixed $t$ we have $P(\widetilde X_t=X_t)=1$, and there is an event $A\in\mathcal F$ of probability one on which the paths of $\widetilde X$ are continuous. Set

$$
Z_t(\omega)=
\begin{cases}
\widetilde X_t(\omega),&\omega\in A,\\
0,&\omega\notin A.
\end{cases}
$$

Every path of $Z$ is now continuous, and $Z$ is still a modification of $X$.

Any two processes obtained in this way from the same $X$ agree almost surely at each fixed time in $D$. Since $D$ is countable, we can intersect these events to obtain a single event of probability one on which the paths agree throughout $D$ and hence, by continuity, on all of $[0,T]$. The path law is therefore independent of these choices.

To see why the finite-dimensional distributions on $D$ determine the path law, recall the formula for the uniform distance. It shows that the open balls belong to the $\sigma$-algebra generated by the evaluation maps $\gamma\mapsto\gamma(t)$ for $t\in D$. Every open set belongs to this $\sigma$-algebra as well, since it is a countable union of balls from the base. Conversely, every evaluation map is continuous. Thus these maps generate the Borel $\sigma$-algebra of $\mathcal C_T$.

Fix $t_1,\ldots,t_n\in D$ and a Borel set $B\subseteq\mathbb R^n$. Evaluating a path at these times gives a map $e$. The preimage of $B$ is a cylinder set $C$ whose probability is given by the corresponding finite-dimensional distribution.

$$
\begin{aligned}
e(\gamma)&=(\gamma(t_1),\ldots,\gamma(t_n)),\\
C&=e^{-1}(B),\\
(\Gamma_*P)(C)&=P((Z_{t_1},\ldots,Z_{t_n})\in B).
\end{aligned}
$$

The intersection of two such cylinders is again a cylinder, as we see by combining the two lists of times. The cylinders thus form a generating $\pi$-system. By the $\pi$-$\lambda$ theorem, the finite-dimensional distributions on $D$ determine the path law uniquely.

# 图源 / Figure sources

```tikz fig-1
\begin{tikzpicture}[x=1cm,y=1cm,font=\large,>=stealth]
  \node at (0,3.56) {$\omega$};
  \node at (1.45,3.56) {$P(\{\omega\})$};
  \node at (4.1,3.56) {$k$};
  \node at (5.66,3.56) {$P(S=k)$};
  \draw[gray!50,thin] (-.65,3.2)--(6.55,3.2);
  \foreach \y/\a/\b in {2.78/0/0,1.87/0/1,.96/1/0,.05/1/1}{
    \node at (0,\y) {$(\a,\b)$};
    \node at (1.45,\y) {$1/4$};
  }
  \node at (4.1,2.78) {$0$};
  \node[teal!75!black] at (4.1,1.415) {$1$};
  \node at (4.1,.05) {$2$};
  \node at (5.66,2.78) {$1/4$};
  \node[teal!75!black] at (5.66,1.415) {$1/2$};
  \node at (5.66,.05) {$1/4$};
  \draw[->,thick] (1.98,2.78)--(3.75,2.78);
  \draw[->,thick] (1.98,.05)--(3.75,.05);
  \draw[->,very thick,teal!75!black] (1.98,1.87)--(3.75,1.46);
  \draw[->,very thick,teal!75!black] (1.98,.96)--(3.75,1.37);
\end{tikzpicture}
```

```tikz fig-2
\begin{tikzcd}[column sep=1.55em,row sep=1.9em,labels={font=\normalsize}]
(X,\mu) \arrow[rr,"f"] & & (Y,f_*\mu) \\
L^1(\mu) \arrow[dr,"{I_\mu}"'] & & L^1(f_*\mu) \arrow[ll,"{f^*}"',draw=teal!65!black,text=teal!65!black] \arrow[dl,"{I_{f_*\mu}}"] \\
& \mathbb R &
\end{tikzcd}
```

```tikz fig-3
\begin{tikzpicture}[x=1.75cm,y=3.7cm,font=\large,>=stealth,line cap=round]
 \draw[->,thin] (-.9,0)--(3.12,0) node[right] {$x$};
 \draw[->,thin] (0,-.023)--(0,1.22) node[above] {$F_S(x)$};
 \foreach \x in {0,1,2}{
   \draw[thin] (\x,0)--(\x,-.023) node[below] {$\x$};
 }
 \draw[gray!55,densely dotted] (1,0)--(1,.75)--(0,.75);
 \draw[gray!55,densely dotted] (2,0)--(2,1)--(0,1);
 \foreach \y/\v in {.25/1,.75/3}{
   \node[left=1.2pt] at (0,\y) {$\v/4$};
 }
 \node[left] at (0,1) {$1$};
 \draw[orange!80!black,dashed,thick] (0,.5) node[left] {$1/2$}--(2.88,.5);
 \draw[teal!75!black,very thick] (-.85,0)--(0,0) (0,.25)--(1,.25) (1,.75)--(2,.75) (2,1)--(2.94,1);
 \foreach \p in {(0,0),(1,.25),(2,.75)}{
   \draw[teal!75!black,thick,fill=white] \p circle[radius=2.05pt];
 }
 \foreach \p in {(0,.25),(1,.75),(2,1)}{
   \fill[teal!75!black] \p circle[radius=2.35pt];
 }
\end{tikzpicture}
```

```tikz fig-4
\begin{tikzcd}[column sep=1.9em, row sep=2.8em,labels={font=\normalsize}]
(\Omega,P) \arrow[rr,"{\Gamma}"] \arrow[dr,"{Z_t}"'] & & {(\mathcal C_T,\Gamma_*P)} \arrow[dl,"{\mathrm{ev}_t}",draw=teal!65!black,text=teal!65!black] \\
& {(\mathbb R,\mu_{Z_t})} &
\end{tikzcd}
```
