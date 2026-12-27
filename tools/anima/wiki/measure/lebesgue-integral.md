+++
order = 5
catalog_order = 467
related = ["lp-spaces", "convergence-theorems-of-integration", "conditional-expectation", "lebesgue-measure", "measurable-function", "measure-and-caratheodory-extension"]
keywords = [
  "可积函数", "按值域切片积分", "Riemann 与 Lebesgue 积分比较", "勒贝格积分", "Lebesgue 可积", "绝对可积",
  "广义 Riemann 积分", "反常积分",
  "Lebesgue integrable", "absolute integrability", "integrable function", "improper Riemann integral", "均方收敛", "mean-square convergence",
]
passages = [
  { url = "/notes/from-beta-to-conditional-expectation/#regression-line", order = 2 },
  { url = "/learning/stochastic.pdf#page=20", order = 86 },
  { url = "/learning/stochastic.pdf#page=21", order = 87 },
  { url = "/learning/stochastic.pdf#page=23", order = 88 },
  { url = "/learning/stochastic.pdf#page=38", order = 96 },
  { url = "/learning/stochastic.pdf#page=39", order = 98 },
  { url = "/learning/stochastic.pdf#page=66", order = 107 },
]

[[sources]]
collection = "notes"
url = "/learning/stochastic.pdf#page=20"
zh = "随机过程与金融市场 PDF · 定义 1.27–1.29（积分与可积性）"
en = "Stochastic Processes and Financial Markets PDF · Definitions 1.27–1.29 (integration and integrability)"

[[sources]]
collection = "notes"
url = "/learning/stochastic.pdf#page=21"
zh = "随机过程与金融市场 PDF · 积分的例子与命题 1.30"
en = "Stochastic Processes and Financial Markets PDF · Examples and Proposition 1.30"

[[sources]]
collection = "notes"
url = "/learning/stochastic.pdf#page=23"
zh = "随机过程与金融市场 PDF · 定理 1.33、命题 1.34（单调收敛与可加性）"
en = "Stochastic Processes and Financial Markets PDF · Theorem 1.33 and Proposition 1.34 (monotone convergence and additivity)"

[[sources]]
collection = "notes"
url = "/learning/stochastic.pdf#page=38"
zh = "随机过程与金融市场 PDF · 定理 1.59 前的截断方法"
en = "Stochastic Processes and Financial Markets PDF · Truncation method before Theorem 1.59"

[[sources]]
collection = "notes"
url = "/learning/stochastic.pdf#page=39"
zh = "随机过程与金融市场 PDF · 定义 1.60、定理 1.61（平方可积函数空间）"
en = "Stochastic Processes and Financial Markets PDF · Definition 1.60 and Theorem 1.61 (square-integrable functions)"

[[sources]]
collection = "notes"
url = "/learning/stochastic.pdf#page=66"
zh = "随机过程与金融市场 PDF · 命题 2.48（条件期望的均方投影）"
en = "Stochastic Processes and Financial Markets PDF · Proposition 2.48 (conditional expectation as an orthogonal projection)"

[[references]]
author = "John K. Hunter"
title = "Introduction to Analysis, Chapter 11: The Riemann Integral"
url = "https://www.math.ucdavis.edu/~hunter/intro_analysis_pdf/ch11.pdf"
lang = "en"
locators = [{ locator = "Theorem 11.61", page = 36 }]
+++

# Lebesgue 积分

设 $f$ 是有界闭区间上的可测函数，且 $0\le f\le M$，其中 $M>0$。要从下方估计 $f$ 的 **Lebesgue 积分**，可以把 $[0,M]$ 分成有限档。每个内部分点归入右边一档，最后一档包含右端点 $M$。

若 $f(x)$ 落在某一档，就用这一档的左端点作 $x$ 处的近似高度。由于 $f$ 可测，各档的原像都是可测集。把每档的近似高度乘以相应原像的总长度，再把所得乘积相加，就得到曲线下面积的一个下界。

用 Riemann 和估计面积时，先分割的是横轴上的区间。我们用同一条抛物线来比较这两种方法。在 $[0,8]$ 上取函数

$$
f(x)=x(8-x)=16-(x-4)^2.
$$

它在 $x=4$ 处取得最大值 $16$。上半幅图画的是 Riemann 和。我们把 $[0,8]$ 八等分，在每段的中点取函数值作矩形的高。下半幅图则把 $[0,16]$ 分成三档

$$
[0,7),\qquad [7,12),\qquad [12,16].
$$

![上图每个矩形的高度取自对应小区间的中点。下图用虚线标出高度 7 和 12，横轴上标出的两段分别从 1 到 2 和从 6 到 7。](#fig-1)
*上半幅图的矩形有一部分伸到了曲线上方。下半幅图的矩形都在曲线下方。横轴上加粗的两段对应中间一档，实心点表示包含该端点，空心点表示不包含。*

为什么中间一档在横轴上对应两段？利用 $f(x)=16-(x-4)^2$，可得

$$
\begin{aligned}
7\le f(x)<12
&\iff 4<(x-4)^2\le9\\
&\iff 2<|x-4|\le3.
\end{aligned}
$$

这样的点在 $4$ 的两侧各占一段，合起来就是中间一档的原像

$$
E=[1,2)\cup(6,7].
$$

这两段的近似高度都是 $7$，可以把它们的长度合起来算，共长 $2$。最高一档的原像是 $[2,6]$，长为 $4$。最低一档的近似高度是零，对面积没有贡献。这样得到的[[measurable-function|简单函数]] $s$ 的积分为

$$
\int_0^8 s(x)\,dx=7\cdot2+12\cdot4=62.
$$

因为 $s\le f$，这个和是抛物线下面积的一个下界。把各档分得更细，能把下界提高到多少？

每一种这样的分档都给出一个不超过 $f$ 的非负简单函数。定义 Lebesgue 积分时，我们对所有满足 $0\le s\le f$ 的简单函数 $s$ 分别求积分，再取这些积分的上确界。计算每个 $s$ 的积分，只需知道它取哪些值，以及每个值所对应的点集有多长。把长度换成测度，同样的做法就适用于一般的测度空间。

## 定义

设 $(X,\mathcal F,\mu)$ 是[[measure-and-caratheodory-extension|测度空间]]。

**非负简单函数.** 设 $s$ 是 $X$ 上的非负简单函数，$c_1,\ldots,c_m$ 是它的全部互异取值，都是有限实数。记 $E_i=\{s=c_i\}$。定义 $s$ 的 **Lebesgue 积分**为

$$
\int_X s\,d\mu=\sum_{i=1}^m c_i\mu(E_i),
$$

其中约定 $0\cdot\infty=0$。

**非负可测函数.** 设 $f\colon X\to[0,\infty]$ 可测，用 $\mathcal S_f$ 表示所有满足 $0\le s\le f$ 的简单函数组成的集合。定义

$$
\int_X f\,d\mu=\sup_{s\in\mathcal S_f}\int_X s\,d\mu.
$$

这个积分可以是 $+\infty$。积分有限时称 $f$ **可积**。

**实值可测函数.** 设 $f\colon X\to\mathbb R$ 可测，记它的正部和负部为

$$
f^+=\max(f,0),\qquad f^-=\max(-f,0).
$$

若 $f^+$ 和 $f^-$ 的积分都有限，就称 $f$ **Lebesgue 可积**，简称**可积**。此时定义

$$
\int_X f\,d\mu=\int_X f^+\,d\mu-\int_X f^-\,d\mu.
$$

设 $A\in\mathcal F$，$f$ 是非负可测函数或可积函数。把 $f$ 在 $A$ 外的值改为零后再积分，所得结果称为 $f$ 在 $A$ 上的积分，记作

$$
\int_A f\,d\mu=\int_X f\mathbf1_A\,d\mu.
$$

## 等价刻画

对于实值可测函数 $f$，由 $|f|=f^++f^-$ 和非负函数积分的可加性可得

$$
\int_X |f|\,d\mu=\int_X f^+\,d\mu+\int_X f^-\,d\mu.
$$

因此 $f$ 可积当且仅当 $\int_X |f|\,d\mu<\infty$。

## 例子

**有理数集的指示函数.** 在 $[0,1]$ 上取 $f=\mathbf1_{\mathbb Q\cap[0,1]}$。这个简单函数只在有理点上取 $1$，而这些点的 [[lebesgue-measure|Lebesgue 测度]]为零，所以

$$
\int_0^1 f(x)\,dx=0.
$$

另一方面，每个长度为正的子区间都含有理数和无理数，因而 $f$ 在每段上的下确界是 $0$，上确界是 $1$。无论怎样分割 $[0,1]$，Darboux 下和都是 $0$，上和都是 $1$，所以 $f$ 没有 Riemann 积分。

一般地，有界闭区间上的有界实值函数 Riemann 可积，当且仅当它的间断点集是零测集。这时它也 Lebesgue 可积，两种积分相等。

**广义积分.** 在每个有限区间 $[1,R]$ 上，$f(x)=\sin x/x$ 连续，因而两种积分相等。令 $R\to\infty$，若广义 Riemann 积分收敛，能否断定 $f$ 在 $[1,\infty)$ 上 Lebesgue 可积？

分部积分得

$$
\begin{aligned}
\int_1^R \frac{\sin x}{x}\,dx
&=\cos 1-\frac{\cos R}{R}\\
&\quad-\int_1^R\frac{\cos x}{x^2}\,dx.
\end{aligned}
$$

当 $R\to\infty$ 时，$\cos R/R$ 趋于零。由于 $|\cos x|/x^2\le1/x^2$，右边最后一个积分绝对收敛。因此原来的广义 Riemann 积分收敛。

相邻两个半周期内，$\sin x$ 的符号相反，积分可以部分抵消。要判断 Lebesgue 可积性，还得把正部和负部分开来看。对每个整数 $k\ge1$，有

$$
\int_{k\pi}^{(k+1)\pi}\frac{|\sin x|}{x}\,dx
\ge\frac{2}{(k+1)\pi}.
$$

这一段上 $1/x$ 的最小值是 $1/((k+1)\pi)$，而 $|\sin x|$ 的积分是 $2$。当 $k$ 为偶数时，左边是 $f$ 的正部在这一段上的积分。当 $k$ 为奇数时，左边是负部的积分。

对奇数 $k=2j-1$，右边就是 $1/(j\pi)$。这些下界的和是调和级数的 $1/\pi$ 倍，因而发散。每个偶数 $k$ 对应的下界又大于紧随其后的奇数 $k+1$ 对应的下界，所以偶数项的和也发散。于是正部和负部的积分都是 $+\infty$，不能相减。广义积分虽收敛，按 Lebesgue 积分的定义，$f$ 在 $[1,\infty)$ 上仍不可积。

## 性质

**简单函数的积分与上确界.** 若 $f$ 本身是非负简单函数，按水平集求和与取上确界会得到相同的结果。任取 $s\in\mathcal S_f$，将 $s$ 的每个水平集与 $f$ 的每个水平集相交。在所得的每一块上，两个函数都取常值。由测度的有限可加性，按照这个更细的划分求和，两者的积分都不变。逐项比较得 $\int s\,d\mu\le\int f\,d\mu$，而取 $s=f$ 就能达到这个上界。

**单调逼近.** 对一般的非负可测函数 $f$，计算积分时也不必逐一比较所有简单函数。取一列逐点递增到 $f$ 的非负简单函数 $s_n$，由[[convergence-theorems-of-integration|单调收敛定理]]可得

$$
\int_X f\,d\mu=\lim_{n\to\infty}\int_X s_n\,d\mu.
$$

回到开头的抛物线。把图中的简单函数记作 $s_0$。从原来的三档出发，每次把各档二等分，仍用左端点作近似高度。这样做 $n$ 次，得到简单函数 $s_n$。

每次细分都保留原来的分点，所以近似高度不会降低。原来三档的宽度分别是 $7,5,4$，细分 $n$ 次后，最宽的一档宽 $7/2^n$。由于每档都用左端点作近似高度，各点的高度误差都不超过 $7/2^n$。整个区间长 $8$，故

$$
0\le\int_0^8(f-s_n)\,dx\le\frac{56}{2^n}.
$$

右边趋于零，所以从 $62$ 开始的这些面积下界逐步逼近抛物线下的面积。由于 $f$ 连续，可以用 Riemann 积分算出这个极限

$$
\begin{aligned}
\int_0^8 x(8-x)\,dx
&=\left[4x^2-\frac{x^3}{3}\right]_0^8\\
&=\frac{256}{3}.
\end{aligned}
$$

上半幅图里每个矩形的底长都是 $1$，相应的中点和为

$$
\sum_{k=0}^7 f\left(k+\frac12\right)=86.
$$

这个中点和比实际面积大 $2/3$。

**线性与估计.** 对实值可积函数 $f,g$ 和实数 $a,b$，函数 $af+bg$ 也可积，且

$$
\int(af+bg)\,d\mu=a\int f\,d\mu+b\int g\,d\mu.
$$

由 $-|f|\le f\le |f|$ 和积分的单调性得

$$
\left|\int f\,d\mu\right|\le\int |f|\,d\mu.
$$

**非负函数的零积分.** 非负可测函数 $f$ 的积分为零，当且仅当 $f$ 几乎处处为零。事实上，对每个正整数 $n$，在 $A_n=\{f\ge1/n\}$ 上用 $1/n$ 从下方估计 $f$，就有

$$
\frac1n\mu(A_n)\le\int_X f\,d\mu.
$$

若积分为零，则每个 $A_n$ 都是零测集，因而 $\{f>0\}=\bigcup_{n\ge1}A_n$ 也是零测集。反过来，若 $f$ 几乎处处为零，则每个满足 $0\le s\le f$ 的简单函数也几乎处处为零。它们的积分都为零，上确界也为零。

对于变号函数，积分为零就未必能推出函数几乎处处为零。例如，$f(x)=x$ 在 $[-1,1]$ 上的积分是零，函数却只在原点取零。要由积分判断两个实值可测函数 $f,g$ 是否几乎处处相等，可以对非负函数 $|f-g|^2$ 用上述判据。

## 关联

**积分所用的测度.** 只在一个点上改变函数值，积分会变吗？在 $[0,1]$ 上，把零函数在原点的值改为 $1$，得到 $h=\mathbf1_{\{0\}}$。用 Lebesgue 测度 $\lambda$ 和集中在原点的 Dirac 测度 $\delta_0$ 分别积分，得到

$$
\int h\,d\lambda=0,\qquad \int h\,d\delta_0=1.
$$

单点集 $\{0\}$ 对 $\lambda$ 是零测集，对 $\delta_0$ 却有测度 $1$。一般地，给定测度后，若实值可测函数与某个实值可积函数几乎处处相等，它也可积，且两者的积分相同。

在正整数集上取计数测度 $\nu$，每个点的测度都是 $1$。于是对非负实值函数 $f$，在 $\{1,\ldots,n\}$ 上积分就得到前 $n$ 项的和。令 $n\to\infty$，由单调收敛定理得

$$
\int_{\mathbb N_{>0}}f\,d\nu=\sum_{k=1}^{\infty}f(k).
$$

**期望与均方误差.** 设 $Y$ 是概率空间 $(\Omega,\mathcal F,P)$ 上的实值可积随机变量。它的期望是

$$
\mathbb E[Y]=\int_\Omega Y\,dP.
$$

再设 $Y$ 平方可积。若只能利用子 $\sigma$-代数 $\mathcal G\subseteq\mathcal F$ 中的信息来估计 $Y$，就要把估计量 $Z$ 限定为 $\mathcal G$-可测的随机变量。在所有这样的实值平方可积随机变量中，哪一个能使下列均方误差最小？

$$
\mathbb E[(Y-Z)^2]=\|Y-Z\|_2^2.
$$

在 [[lp-spaces|$L^2(P)$]] 中，几乎处处相等的函数代表同一个元素。所有允许选取的 $Z$ 构成闭子空间 $L^2(\mathcal G)$。均方误差是 $Y$ 与 $Z$ 的距离的平方，所以这个子空间中唯一使误差最小的元素就是 $Y$ 在其上的正交投影，即[[conditional-expectation|条件期望]] $\mathbb E[Y\mid\mathcal G]$。

## 补充

### 连续函数的均方极限

在 $[0,1]$ 上用 Lebesgue 测度计算均方误差，记

$$
\|h\|_2^2=\int_0^1 |h(x)|^2\,dx.
$$

若一列连续函数在均方意义下收敛，能否把极限选成连续函数？

取 $f(0)=0$，在 $0<x\le1$ 上令 $f(x)=x^{-1/3}$。对每个正整数 $n$，把曲线超过高度 $n$ 的部分截平。解 $x^{-1/3}=n$ 得到截断点 $x=n^{-3}$。令近似函数在 $x=0$ 处也取值 $n$，就得到连续函数

$$
f_n(x)=
\begin{cases}
n,&0\le x\le n^{-3},\\
x^{-1/3},&n^{-3}<x\le1.
\end{cases}
$$

![当 x 从右侧趋于 0 时，f(x) 趋于正无穷，但 f(0)=0。近似函数从 x=0 到 x=1/8 恒为 2，随后与 f 的图像重合。](#fig-2)
*取 $n=2$。纵轴上的两个实心点表示 $f(0)$ 和 $f_2(0)$。从 $x=1/8$ 起两条曲线重合。*

由 $\int_0^1 x^{-2/3}\,dx=3$ 知 $f\in L^2$。在 $[n^{-3},1]$ 上，$f_n$ 与 $f$ 相同，而单点集 $\{0\}$ 的测度为零，所以计算均方误差时只需考虑 $(0,n^{-3})$。展开平方并逐项积分得

$$
\begin{aligned}
\|f_n-f\|_2^2
&=\int_0^{n^{-3}}(x^{-1/3}-n)^2\,dx\\
&=\frac3n-\frac3n+\frac1n=\frac1n.
\end{aligned}
$$

因此 $f_n$ 在均方意义下收敛到 $f$，尽管 $f_n(0)=n$ 并不收敛到 $f(0)=0$。若 $f_n$ 还在均方意义下收敛到连续函数 $g$，则由三角不等式，

$$
\|f-g\|_2
\le\|f-f_n\|_2+\|f_n-g\|_2\to0.
$$

这就要求 $f=g$ 几乎处处成立。可是 $g$ 在 $[0,1]$ 上有界。取 $M>\max\{1,\|g\|_\infty\}$，在整个区间 $(0,M^{-3})$ 上都有 $f(x)>M>g(x)$。这段区间有正长度，故 $f$ 没有连续的代表元。

由于 $f_n$ 在 $L^2$ 中收敛，它在 $\|\cdot\|_2$ 下是 Cauchy 列。但它在 $C[0,1]$ 中没有极限，故 $C[0,1]$ 在这个范数下不完备。

# Lebesgue integral

Let $f$ be a measurable function on a compact interval and suppose $0\le f\le M$ for some $M>0$. To estimate the **Lebesgue integral** of $f$ from below, partition $[0,M]$ into finitely many intervals. Assign each interior division point to the interval on its right and include $M$ in the last interval.

At each point $x$, use the left endpoint of the interval containing $f(x)$ as the approximate height. Since $f$ is measurable, each interval has a measurable preimage. Multiply the height for each interval by the total length of its preimage and add the products to get a lower bound for the area under the graph.

A Riemann sum starts with a partition of the domain. To compare the two methods, consider the parabola given on $[0,8]$ by

$$
f(x)=x(8-x)=16-(x-4)^2.
$$

It attains its maximum of $16$ at $x=4$. To form the Riemann sum in the upper plot, divide $[0,8]$ into eight equal subintervals and take the value of $f$ at each midpoint as the height of the corresponding rectangle. In the lower plot we divide the range $[0,16]$ into three intervals,

$$
[0,7),\qquad [7,12),\qquad [12,16].
$$

![The upper plot uses the function value at the midpoint of each subinterval. In the lower plot dashed lines mark heights 7 and 12. Two segments on the horizontal axis run from 1 to 2 and from 6 to 7.](#fig-1)
*Parts of the rectangles in the upper plot extend above the curve. In the lower plot all the rectangles lie below it. The two highlighted segments correspond to the middle interval in the range. Filled dots mark included endpoints and open circles mark excluded endpoints.*

Why does the middle interval give two segments? Since $f(x)=16-(x-4)^2$, we have

$$
\begin{aligned}
7\le f(x)<12
&\iff 4<(x-4)^2\le9\\
&\iff 2<|x-4|\le3.
\end{aligned}
$$

The preimage of the middle interval therefore has one piece on each side of $4$,

$$
E=[1,2)\cup(6,7].
$$

Both pieces contribute at height $7$, so we can use their combined length of $2$. The top interval has preimage $[2,6]$, of length $4$. The lowest interval contributes nothing because its left endpoint is zero. The resulting [[measurable-function|simple function]] $s$ has integral

$$
\int_0^8 s(x)\,dx=7\cdot2+12\cdot4=62.
$$

Since $s\le f$, this sum is a lower bound for the area under the parabola. How far can we raise that bound by using finer subdivisions?

Each such partition gives a nonnegative simple function below $f$. To define the Lebesgue integral, we consider all simple functions $s$ with $0\le s\le f$ and take the supremum of their integrals. To integrate any one of them, we need only its distinct values and the lengths of the corresponding level sets. Replacing length by a measure gives an integral on any measure space.

## Definition

Let $(X,\mathcal F,\mu)$ be a [[measure-and-caratheodory-extension|measure space]].

**Nonnegative simple functions.** Let $s$ be a nonnegative simple function with finitely many distinct real values $c_1,\ldots,c_m$, and write $E_i=\{s=c_i\}$. The **Lebesgue integral** of $s$ is

$$
\int_X s\,d\mu=\sum_{i=1}^m c_i\mu(E_i),
$$

with the convention $0\cdot\infty=0$.

**Nonnegative measurable functions.** For a measurable function $f\colon X\to[0,\infty]$, let $\mathcal S_f$ be the set of all simple functions $s$ with $0\le s\le f$. Define

$$
\int_X f\,d\mu=\sup_{s\in\mathcal S_f}\int_X s\,d\mu.
$$

This integral can be $+\infty$. When it is finite we call $f$ **integrable**.

**Real-valued measurable functions.** For a measurable function $f\colon X\to\mathbb R$, write

$$
f^+=\max(f,0),\qquad f^-=\max(-f,0)
$$

for its positive and negative parts. If both parts have finite integrals, we call $f$ **Lebesgue integrable**, or simply **integrable**, and set

$$
\int_X f\,d\mu=\int_X f^+\,d\mu-\int_X f^-\,d\mu.
$$

For $A\in\mathcal F$ and $f$ either nonnegative measurable or integrable, we define the integral over $A$ by setting $f$ to zero outside $A$ before integrating,

$$
\int_A f\,d\mu=\int_X f\mathbf1_A\,d\mu.
$$

## Equivalent characterizations

For a real-valued measurable function $f$, the identity $|f|=f^++f^-$ and additivity of the integral for nonnegative functions give

$$
\int_X |f|\,d\mu=\int_X f^+\,d\mu+\int_X f^-\,d\mu.
$$

Thus $f$ is integrable if and only if $\int_X |f|\,d\mu<\infty$.

## Examples

**The indicator of the rationals.** On $[0,1]$ take $f=\mathbf1_{\mathbb Q\cap[0,1]}$. This simple function is $1$ only on the rationals, a set of [[lebesgue-measure|Lebesgue measure]] zero. Hence

$$
\int_0^1 f(x)\,dx=0.
$$

Every nontrivial subinterval contains both rational and irrational points, so the infimum on each subinterval is $0$ and the supremum is $1$. For every partition of $[0,1]$ the lower Darboux sum is therefore $0$ and the upper sum is $1$. The Riemann integral does not exist.

In general, a bounded real-valued function on a compact interval is Riemann integrable if and only if its set of discontinuities has measure zero. In that case it is also Lebesgue integrable, and the two integrals agree.

**An improper integral.** The function $f(x)=\sin x/x$ is continuous on each finite interval $[1,R]$, so its Riemann and Lebesgue integrals there agree. If the improper Riemann integral converges as $R\to\infty$, must $f$ be Lebesgue integrable on $[1,\infty)$?

Integration by parts gives

$$
\begin{aligned}
\int_1^R\frac{\sin x}{x}\,dx
&=\cos 1-\frac{\cos R}{R}\\
&\quad-\int_1^R\frac{\cos x}{x^2}\,dx.
\end{aligned}
$$

As $R$ tends to infinity, $\cos R/R$ tends to zero and the last integral converges absolutely because $|\cos x|/x^2\le 1/x^2$. Hence the original improper Riemann integral converges.

Since $\sin x$ changes sign every half-period, the contributions from successive half-periods can partially cancel. To test Lebesgue integrability, we need to consider the positive and negative parts separately. For every integer $k\ge1$,

$$
\int_{k\pi}^{(k+1)\pi}\frac{|\sin x|}{x}\,dx
\ge\frac{2}{(k+1)\pi}.
$$

Indeed, $1/x$ has minimum $1/((k+1)\pi)$ on this interval and $|\sin x|$ has integral $2$ there. For even $k$ the left side is the integral of the positive part of $f$ over this interval. For odd $k$ it is the integral of the negative part.

For odd $k=2j-1$, the lower bound is $1/(j\pi)$. Summing these bounds gives $1/\pi$ times the harmonic series, which diverges. For each even $k$, the bound is larger than the one for the next odd integer $k+1$, so the sum over even $k$ also diverges. Both parts have infinite integral, and their difference is undefined. Thus the improper integral converges even though $f$ is not Lebesgue integrable on $[1,\infty)$.

## Properties

**Level sets and the supremum.** When $f$ is a nonnegative simple function, summing over its level sets gives the same result as taking the supremum. To see this, take $s\in\mathcal S_f$ and intersect the level sets of $s$ with those of $f$. Both functions are constant on each piece of the resulting partition. Finite additivity of the measure leaves each integral unchanged under this refinement. Comparing the terms gives $\int s\,d\mu\le\int f\,d\mu$, and the supremum is attained at $s=f$.

**Approximation from below.** For a general nonnegative measurable function $f$, the definition considers every nonnegative simple function bounded above by $f$, but one sequence suffices for computation. If nonnegative simple functions $s_n$ increase pointwise to $f$, the [[convergence-theorems-of-integration|monotone convergence theorem]] gives

$$
\int_X f\,d\mu=\lim_{n\to\infty}\int_X s_n\,d\mu.
$$

Return to the parabola and write $s_0$ for the simple function in the lower plot. Starting with the original three intervals in the range, bisect each interval at every step. After $n$ steps, use the left endpoints of the resulting intervals as the heights of $s_n$.

Each subdivision retains all previous endpoints, so the approximation never decreases. The original widths were $7,5,4$. After $n$ rounds the widest interval has width $7/2^n$, which bounds the error in height at every point. Since the domain has length $8$,

$$
0\le\int_0^8(f-s_n)\,dx\le\frac{56}{2^n}.
$$

The error tends to zero, so the lower bounds, starting at $62$, converge to the area under the parabola. Since $f$ is continuous, we can evaluate this limit using the Riemann integral,

$$
\begin{aligned}
\int_0^8 x(8-x)\,dx
&=\left[4x^2-\frac{x^3}{3}\right]_0^8\\
&=\frac{256}{3}.
\end{aligned}
$$

The rectangles in the upper plot all have width $1$. Their midpoint sum is

$$
\sum_{k=0}^7 f\left(k+\frac12\right)=86,
$$

an overestimate of $2/3$.

**Linearity and bounds.** If $f,g$ are integrable real-valued functions and $a,b$ are real, then $af+bg$ is integrable and

$$
\int(af+bg)\,d\mu=a\int f\,d\mu+b\int g\,d\mu.
$$

Monotonicity of the integral applied to $-|f|\le f\le |f|$ yields

$$
\left|\int f\,d\mu\right|\le\int |f|\,d\mu.
$$

**A nonnegative function with zero integral.** A nonnegative measurable function $f$ has integral zero if and only if it vanishes almost everywhere. For each positive integer $n$, the function $f$ is at least $1/n$ on $A_n=\{f\ge1/n\}$, so

$$
\frac1n\mu(A_n)\le\int_X f\,d\mu.
$$

If the integral vanishes, each $A_n$ is null, so the union $\{f>0\}=\bigcup_{n\ge1} A_n$ is null as well. Conversely, if $f$ vanishes almost everywhere, so does every simple function $s$ with $0\le s\le f$. Their integrals are all zero, and so is the supremum.

The conclusion can fail for functions of both signs. On $[-1,1]$ the function $f(x)=x$ has integral zero but vanishes only at the origin. To test whether two real-valued measurable functions $f,g$ agree almost everywhere, we can apply the result to the nonnegative function $|f-g|^2$.

## Connections

**Changing the measure.** Does changing the value of a function at a single point affect its integral? Start with the zero function on $[0,1]$ and change its value at the origin to $1$. This gives $h=\mathbf1_{\{0\}}$. Integrating with respect to Lebesgue measure $\lambda$ and the Dirac measure $\delta_0$ at the origin gives

$$
\int h\,d\lambda=0,\qquad \int h\,d\delta_0=1.
$$

The singleton $\{0\}$ is null for $\lambda$ but has measure $1$ for $\delta_0$. More generally, for a fixed measure, a measurable real-valued function that agrees almost everywhere with an integrable real-valued function is itself integrable and has the same integral.

Counting measure $\nu$ assigns mass $1$ to each positive integer. Integrating a nonnegative real-valued function $f$ over $\{1,\ldots,n\}$ therefore gives the sum of its first $n$ values. Letting $n\to\infty$ and applying the monotone convergence theorem gives

$$
\int_{\mathbb N_{>0}} f\,d\nu=\sum_{k=1}^{\infty}f(k).
$$

**Expectation and mean-square error.** The expectation of an integrable real-valued random variable $Y$ on a probability space $(\Omega,\mathcal F,P)$ is

$$
\mathbb E[Y]=\int_\Omega Y\,dP.
$$

Suppose now that $Y$ is square-integrable. Given a sub-$\sigma$-algebra $\mathcal G\subseteq\mathcal F$, how well can we estimate $Y$ using only the information in $\mathcal G$? Among all square-integrable, $\mathcal G$-measurable real random variables $Z$, we seek one that minimizes the mean-square error

$$
\mathbb E[(Y-Z)^2]=\|Y-Z\|_2^2.
$$

In [[lp-spaces|$L^2(P)$]], functions that agree almost everywhere represent the same element. The admissible estimates $Z$ form the closed subspace $L^2(\mathcal G)$. Since the mean-square error is the squared distance from $Y$ to $Z$, the unique minimizer in this subspace is the orthogonal projection of $Y$ onto it, namely the [[conditional-expectation|conditional expectation]] $\mathbb E[Y\mid\mathcal G]$.

## Supplements

### Mean-square limits of continuous functions

On $[0,1]$ with Lebesgue measure, write

$$
\|h\|_2^2=\int_0^1 |h(x)|^2\,dx.
$$

If a sequence of continuous functions converges in mean square, must the limit have a continuous representative?

Let $f(0)=0$ and $f(x)=x^{-1/3}$ for $0<x\le1$. For each positive integer $n$, cap the curve at height $n$. Solving $x^{-1/3}=n$ gives the cutoff point $x=n^{-3}$. Setting the value at zero to $n$ as well gives the continuous function

$$
f_n(x)=
\begin{cases}
n,&0\le x\le n^{-3},\\
x^{-1/3},&n^{-3}<x\le1.
\end{cases}
$$

![As x approaches 0 from the right, f(x) tends to positive infinity, although f(0)=0. The approximation is constant at 2 from x=0 to x=1/8 and agrees with f thereafter.](#fig-2)
*For $n=2$, the two filled dots on the vertical axis show $f(0)$ and $f_2(0)$. The curves agree from $x=1/8$ onwards.*

Since $\int_0^1 x^{-2/3}\,dx=3$, we have $f\in L^2$. The two functions agree on $[n^{-3},1]$. The singleton $\{0\}$ has measure zero, so only $(0,n^{-3})$ contributes to the mean-square error. Expanding the square and integrating term by term gives

$$
\begin{aligned}
\|f_n-f\|_2^2
&=\int_0^{n^{-3}}(x^{-1/3}-n)^2\,dx\\
&=\frac3n-\frac3n+\frac1n=\frac1n.
\end{aligned}
$$

Thus $f_n$ converges in mean square to $f$, even though $f_n(0)=n$ does not converge to $f(0)=0$. If $f_n$ also converged in mean square to a continuous function $g$, the triangle inequality would give

$$
\|f-g\|_2
\le\|f-f_n\|_2+\|f_n-g\|_2\to0.
$$

It would follow that $f=g$ almost everywhere. But $g$ is bounded on $[0,1]$. For $M>\max\{1,\|g\|_\infty\}$, we have $f(x)>M>g(x)$ throughout $(0,M^{-3})$. This interval has positive length, so $f$ has no continuous representative.

Since $f_n$ converges in $L^2$, it is a Cauchy sequence in the norm $\|\cdot\|_2$. It has no limit in $C[0,1]$, so this space is incomplete in that norm.

# 图源 / Figure sources

```tikz fig-1
\begin{tikzpicture}[x=.76cm,y=.16cm,>=Stealth,font=\large,line join=round]
  \definecolor{sea}{HTML}{176455}
  \definecolor{rust}{HTML}{92351D}
  \foreach \ii/\offset in {1/0,2/-4.15} {
    \begin{scope}[yshift=\offset cm]
      \ifnum\ii=1
        \foreach \k in {0,...,7}{
          \pgfmathsetmacro{\h}{(\k+.5)*(7.5-\k)}
          \filldraw[fill=sea!10,draw=sea!70] (\k,0) rectangle (\k+1,\h);
          \fill[sea] (\k+.5,\h) circle[radius=1.55pt];
        }
        \node[anchor=south west,text=sea] at (.13,15.6) {Riemann};
      \else
        \fill[sea!11] (2,0) rectangle (6,12);
        \foreach \p in {1,6} {
          \fill[rust!18] (\p,0) rectangle (\p+1,7);
          \draw[rust!75,semithick] (\p,0)--(\p,7)--(\p+1,7)--(\p+1,0);
        }
        \draw[sea,thick] (2,0)--(2,12)--(6,12)--(6,0);
        \foreach \yy in {7,12} {
          \draw[densely dashed,rust!78] (0,\yy)--(8,\yy);
          \node[left,text=rust] at (0,\yy) {$\yy$};
        }
        \draw[rust!70,densely dotted] (1,0)--(1,7) (7,0)--(7,7);
        \foreach \xx in {1,2,6,7} \node[below=1.5pt,text=rust] at (\xx,0) {$\xx$};
        \node[anchor=south west,text=rust] at (.13,15.6) {Lebesgue};
      \fi
      \draw[->,black!70] (-.05,0) -- (8.55,0) node[right] {$x$};
      \draw[->,black!70] (0,-.4) -- (0,18.7);
      \draw[black!28,dotted] (0,16)--(4,16)--(4,0);
      \draw[thick,domain=0:8,samples=73] plot(\x,{\x*(8-\x)});
      \node[left] at (0,16) {$16$};
      \foreach \xx in {0,4,8} \node[below=1.5pt] at (\xx,0) {$\xx$};
      \ifnum\ii=2
        \draw[rust,line width=1.6pt] (1,0)--(2,0) (6,0)--(7,0);
        \foreach \xx in {1,7} \fill[rust] (\xx,0) circle[radius=1.7pt];
        \foreach \xx in {2,6} \draw[rust,fill=white,thick] (\xx,0) circle[radius=1.7pt];
      \fi
    \end{scope}
  }
\end{tikzpicture}
```

```tikz fig-2
\begin{tikzpicture}[x=.80cm,y=1.02cm,>=Stealth,line cap=round,line join=round,font=\large]
  \definecolor{sea}{HTML}{176455}
  \definecolor{rust}{HTML}{92351D}
  \draw[->,black!65] (-.10,0) -- (8.13,0) node[below] {$x$};
  \draw[->,black!65] (0,-.08) -- (0,4.15);
  \draw[dashed,black!30] (0,1) -- (7.6,1) -- (7.6,0);
  \foreach \y in {1,2} \draw (0,\y)--(-.08,\y) node[left] {$\y$};
  \foreach \x/\s in {0/0,.95/{1/8},7.6/1} \draw (\x,0) -- (\x,-.08) node[below=2pt] {$\s$};
  \draw[densely dashed,rust!65] (.95,2) -- (.95,0);
  \draw[rust,thick,->,domain=2:4.04,variable=\t,samples=75] plot ({7.6/(\t*\t*\t)},\t);
  \draw[sea,line width=1.25pt] (0,2)--(.95,2) plot[domain=.95:7.6,samples=80] (\x,{(7.6/\x)^(1/3)});
  \fill[sea] (0,2) circle (1.6pt);
  \fill[rust] (0,0) circle (1.6pt);
  \node[anchor=west,text=rust] at (1.06,3.48) {$f(x)=x^{-1/3}\quad (x>0)$};
  \draw[rust] (.97,3.48)--(.23,3.48);
  \node[text=sea] at (.47,1.60) {$f_2$};
  \node[text=sea] at (5.7,1.65) {$f_2=f$};
\end{tikzpicture}
```
