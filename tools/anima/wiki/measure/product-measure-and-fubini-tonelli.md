+++
order = 7
catalog_order = 469
related = ["sigma-algebra-and-measurable-space", "measure-and-caratheodory-extension", "lebesgue-integral", "convergence-theorems-of-integration", "independence-and-borel-cantelli", "markov-process"]
keywords = [
  "累次积分交换", "交换积分次序", "Tonelli 定理", "Fubini 定理", "乘积 σ-代数",
  "乘积测度", "product measure", "product sigma-algebra", "iterated integral",
  "Fubini's theorem", "Tonelli's theorem", "product measure and Fubini–Tonelli theorem",
  "分层积分", "layer-cake formula",
]
passages = [
  { url = "/learning/stochastic.pdf#page=25", order = 88 },
  { url = "/learning/stochastic.pdf#page=26", order = 89 },
  { url = "/learning/stochastic.pdf#page=27", order = 90 },
  { url = "/learning/stochastic.pdf#page=59", order = 102, example = true },
  { url = "/learning/stochastic.pdf#page=61", order = 104, example = true },
]

[[sources]]
collection = "notes"
url = "/learning/stochastic.pdf#page=25"
zh = "随机过程与金融市场 PDF · 定义 1.38（乘积可测空间）"
en = "Stochastic Processes and Financial Markets PDF · Definition 1.38 (product measurable spaces)"

[[sources]]
collection = "notes"
url = "/learning/stochastic.pdf#page=26"
zh = "随机过程与金融市场 PDF · 定义 1.39、定理 1.40（乘积测度与 Tonelli 定理）"
en = "Stochastic Processes and Financial Markets PDF · Definition 1.39 and Theorem 1.40 (product measures and Tonelli's theorem)"

[[sources]]
collection = "notes"
url = "/learning/stochastic.pdf#page=27"
zh = "随机过程与金融市场 PDF · 定理 1.41（Fubini 定理）"
en = "Stochastic Processes and Financial Markets PDF · Theorem 1.41 (Fubini's theorem)"

[[sources]]
collection = "notes"
url = "/learning/stochastic.pdf#page=59"
zh = "随机过程与金融市场 PDF · 用尾概率计算绝对矩"
en = "Stochastic Processes and Financial Markets PDF · Absolute moments from tail probabilities"

[[sources]]
collection = "notes"
url = "/learning/stochastic.pdf#page=61"
zh = "随机过程与金融市场 PDF · 独立随机变量的乘积期望"
en = "Stochastic Processes and Financial Markets PDF · Expectation of a product of independent random variables"

[[references]]
author = "John K. Hunter"
title = "Measure Theory, Chapter 5. Product Measures"
url = "https://www.math.ucdavis.edu/~hunter/measure_theory/measure_notes_ch5.pdf"
lang = "en"
locators = [
  { locator = "Proposition 5.11", page = 6 },
  { locator = "Theorem 5.14", page = 7 },
  { locator = "Theorem 5.18", page = 8 },
  { locator = "Example 5.20 and Theorem 5.21", page = 9 },
]

[[references]]
author = "Gabe Khan"
title = "Math 515 Lecture Notes"
url = "https://faculty.sites.iastate.edu/gkhan/files/inline-files/Math%20515%20lecture%20notes%20Fall%202021.pdf"
lang = "en"
locators = [{ locator = "§8.3", page = 138 }, { locator = "§8.3, Example 8", page = 139 }]
+++

# 乘积测度与 Fubini–Tonelli 定理

取一个底边为 $[0,w]$、高为 $h$ 的矩形。对每个 $x\in[0,w]$，竖截面的长度都是 $h$。沿底边对这个常数积分，就得到熟悉的面积公式

$$
\int_0^w h\,\mathrm dx=wh.
$$

现在沿对角线 $y=x$ 切开单位正方形，取下方的三角形

$$
T=\{(x,y)\in[0,1]^2:y\le x\}.
$$

这时竖截面的长度随位置而变。把这些长度沿横轴积分，能算出三角形的面积吗？改用横截面呢？

![单位正方形中对角线下方的闭三角形。固定横坐标 a，竖截面从 (a,0) 到 (a,a)。固定纵坐标 b，横截面从 (b,b) 到 (1,b)。](#fig-1)
*在 $x=a$ 处，$y$ 从 $0$ 取到 $a$。在 $y=b$ 处，$x$ 从 $b$ 取到 $1$。两条截线各有一个端点落在对角线上。*

固定 $x$ 时，竖截面的长度是 $x$。固定 $y$ 时，横截面的长度是 $1-y$。把前者沿横轴积分，把后者沿纵轴积分，恰好都得到三角形的面积

$$
\int_0^1 x\,\mathrm dx
=\int_0^1(1-y)\,\mathrm dy
=\frac12.
$$

截面的长度本身也可以写成积分。用 $\mathbf1_T$ 表示三角形的指示函数，固定 $x$ 时，竖截面的长度就是 $\int_0^1\mathbf1_T(x,y)\,\mathrm dy$。因此，两种算法都在对 $\mathbf1_T$ 积分，只是积分次序不同。

要把这两种算法推广到一般的测度空间，先得说明用什么来代替面积。回到矩形的面积公式，把两条邻边换成可测集 $A,B$，把边长换成相应的测度 $\mu(A),\nu(B)$。这样，**乘积测度**在矩形 $A\times B$ 上就应取值 $\mu(A)\nu(B)$。

如果把三角形的指示函数换成一般的可测函数，什么时候还能按任一次序计算它对乘积测度的积分？当 $\mu,\nu$ 都是 $\sigma$-有限测度时，**Tonelli 定理**适用于非负可测函数，**Fubini 定理**适用于可积函数。

## 定义

设 $(X,\mathcal F,\mu)$ 与 $(Y,\mathcal G,\nu)$ 为测度空间。若 $A\in\mathcal F$，$B\in\mathcal G$，就称 $A\times B$ 为**可测矩形**。这些矩形在 $X\times Y$ 上生成的 $\sigma$-代数称为**乘积 $\sigma$-代数**，记为

$$
\mathcal F\otimes\mathcal G
=\sigma\{A\times B:A\in\mathcal F,\ B\in\mathcal G\}.
$$

设 $m$ 是 $\mathcal F\otimes\mathcal G$ 上的测度。若对每个可测矩形都有

$$
m(A\times B)=\mu(A)\nu(B),
$$

就称 $m$ 为 $\mu$ 与 $\nu$ 的**乘积测度**。若这样的测度唯一，记作 $\mu\otimes\nu$。这里约定 $0\cdot\infty=\infty\cdot0=0$。

给定 $E\subseteq X\times Y$，固定 $x\in X$ 或 $y\in Y$，分别得到 $E$ 的两类**截面**

$$
\begin{aligned}
E_x&=\{y\in Y:(x,y)\in E\},\\
E^y&=\{x\in X:(x,y)\in E\}.
\end{aligned}
$$

类似地，$X\times Y$ 上的函数 $f$ 有两类截面，分别是 $Y$ 上的函数 $f_x$ 和 $X$ 上的函数 $f^y$，其中

$$
f_x(y)=f(x,y),\qquad f^y(x)=f(x,y).
$$

## 例子

**矩形与三角形.** 设 $E=A\times B$ 是可测矩形。若 $x\in A$，则 $E_x=B$，否则 $E_x=\varnothing$。所以

$$
\begin{aligned}
\int_X\nu(E_x)\,\mathrm d\mu(x)
&=\int_A\nu(B)\,\mathrm d\mu\\
&=\mu(A)\nu(B).
\end{aligned}
$$

换成开头的三角形 $T$，竖截面 $T_x=[0,x]$ 随 $x\in[0,1]$ 改变。用 $\lambda$ 表示一维 [[lebesgue-measure|Lebesgue 测度]]，则 $\lambda(T_x)=x$。开头正是把这个长度沿横轴积分，得到了三角形的面积。

**可积函数的例外截面.** 仍在 $[0,1]^2$ 上考虑三角形 $T$。怎样让每个长度不为零的竖截面上的积分都等于 $1$？当 $x>0$ 时，$T_x$ 的长度是 $x$，在这段上取常值 $1/x$ 即可。其余各点都取零，得到

$$
h(x,y)=
\begin{cases}
1/x,&0<x\le1,\ 0\le y\le x,\\
0,&\text{其余情形}.
\end{cases}
$$

固定 $0<x\le1$，先对 $y$ 积分得

$$
\int_0^1 h(x,y)\,\mathrm dy=\int_0^x\frac{\mathrm dy}{x}=1.
$$

在 $x=0$ 处，内层积分为零。由于 $h$ 非负可测，可以用 Tonelli 定理。再对 $x$ 积分，便知 $h$ 对 $\lambda\otimes\lambda$ 的积分是 $1$。

改为固定 $y$。当 $y>0$ 时，只需在横截面 $[y,1]$ 上对 $1/x$ 积分。当 $y=0$ 时，$h(x,0)$ 在整个 $(0,1]$ 上都等于 $1/x$。于是

$$
\int_0^1 h(x,y)\,\mathrm dx
=\begin{cases}
-\log y,&0<y\le1,\\
+\infty,&y=0.
\end{cases}
$$

因此 $h$ 可积，它在 $y=0$ 处的横截面 $h^0$ 却不可积。由于 $\lambda(\{0\})=0$，这一个无穷值不影响外层积分，所得结果仍是 $1$。

## 性质

**命题（截面的可测性）.** 若 $E\in\mathcal F\otimes\mathcal G$，则每个 $E_x$ 属于 $\mathcal G$，每个 $E^y$ 属于 $\mathcal F$。若 $f$ 关于乘积 $\sigma$-代数可测，则它的每个截面都可测。

固定 $x$，考虑映射 $i_x\colon Y\to X\times Y$，$y\mapsto(x,y)$。可测矩形 $A\times B$ 在 $i_x$ 下的原像是 $B$ 或 $\varnothing$。由于可测矩形生成乘积 $\sigma$-代数，$i_x$ 可测。于是 $E_x=i_x^{-1}(E)$ 是可测集，$f_x=f\circ i_x$ 是可测函数。固定 $y$ 时同理。

**命题（存在性与唯一性）.** 乘积测度总是存在。若 $\mu,\nu$ 都是 $\sigma$-有限测度，则乘积测度唯一，且为 $\sigma$-有限测度。

**Tonelli 定理.** 设 $\mu,\nu$ 都是 $\sigma$-有限测度，$f\colon X\times Y\to[0,\infty]$ 关于乘积 $\sigma$-代数可测。对每个 $x$，可以对可测函数 $f_x$ 积分。所得的积分又是 $x$ 的可测函数。交换 $x,y$ 后也一样，且

$$
\begin{aligned}
&\int_{X\times Y} f\,\mathrm d(\mu\otimes\nu)\\
&\quad=\int_X\!\left(\int_Y f_x\,\mathrm d\nu\right)\mathrm d\mu(x)\\
&\quad=\int_Y\!\left(\int_X f^y\,\mathrm d\mu\right)\mathrm d\nu(y).
\end{aligned}
$$

三个积分可以同为 $+\infty$。若 $E\in\mathcal F\otimes\mathcal G$，取 $f=\mathbf1_E$，就得到用截面测度计算 $(\mu\otimes\nu)(E)$ 的公式。

**Fubini 定理.** 设 $\mu,\nu$ 都是 $\sigma$-有限测度，实值或复值函数 $f$ 关于乘积 $\sigma$-代数可测，且

$$
\int_{X\times Y}|f|\,\mathrm d(\mu\otimes\nu)<\infty.
$$

则对 $\mu$-几乎所有 $x$，$f_x$ 可积。对 $\nu$-几乎所有 $y$，$f^y$ 可积。在各自的例外集上把内层积分记为零，所得的两个函数都可积，Tonelli 定理中的三个积分仍然相等，且都有限。

实际计算时，可以选较容易的次序先求 $|f|$ 的累次积分。若结果有限，Tonelli 定理就保证了 $f$ 绝对可积。这时可以用 Fubini 定理交换 $f$ 的积分次序。

**$L^1$ 上的积分映射.** 沿用 Fubini 定理的假设和例外集上的约定。对实值可积函数 $f$，先对一个变量积分，结果仍是另一个变量的函数。把这两种映射记为

$$
\begin{aligned}
(T_\nu f)(x)&=\int_Y f_x\,\mathrm d\nu,\\
(T_\mu f)(y)&=\int_X f^y\,\mathrm d\mu.
\end{aligned}
$$

若 $f,g$ 代表同一个 $L^1(\mu\otimes\nu)$ 元素，则 $\int |f-g|\,\mathrm d(\mu\otimes\nu)=0$。对 $|f-g|$ 用 Tonelli 定理可知，不论先对哪个变量积分，所得的非负函数都几乎处处为零。因此，换代表元至多改变零测集上的内层积分，$T_\nu,T_\mu$ 都可以定义在等价类上。

用 $I_\rho$ 表示对测度 $\rho$ 积分，就得到交换图

![从乘积测度下的实 L¹ 空间出发，沿上路先用 Tν 得到 x 的函数，再用 Iμ 积分。沿下路先用 Tμ 得到 y 的函数，再用 Iν 积分。中间直接对乘积测度积分，三路终点都是实数域。](#fig-2)
*两条折线分别表示两种次序的累次积分。Fubini 定理说明，两条折线和中间的直线给出同一个线性泛函。*

**反例（缺少 $\sigma$-有限性）.** 在单位正方形中，横轴上取 Lebesgue 测度 $\lambda$，纵轴上取计数测度 $\#$，两者都定义在 $[0,1]$ 的 Borel $\sigma$-代数上。计数测度下只有有限集的测度有限，而可数个有限集不能覆盖 $[0,1]$。因此计数测度不是 $\sigma$-有限的。

取单位正方形的对角线 $\Delta=\{(x,x):0\le x\le1\}$。它是闭集，属于乘积 Borel $\sigma$-代数。竖截面和横截面都是单点集，前者的计数测度是 $1$，后者的 Lebesgue 测度是 $0$。于是非负函数 $\mathbf1_\Delta$ 的两个累次积分不同，

$$
\begin{aligned}
\int_{[0,1]}\#(\{x\})\,\mathrm d\lambda(x)&=1,\\
\int_{[0,1]}\lambda(\{y\})\,\mathrm d\#(y)&=0.
\end{aligned}
$$

**反例（两个累次积分都有限）.** 两个方向都用 Lebesgue 测度时，若变号函数的两个累次积分都有限，它们就一定相等吗？在 $(0,1)^2$ 上取

$$
\begin{aligned}
f(x,y)&=\frac{x^2-y^2}{(x^2+y^2)^2}\\
&=\frac{\partial}{\partial y}\left(\frac{y}{x^2+y^2}\right).
\end{aligned}
$$

先对 $y$ 积分得 $1/(1+x^2)$。由 $f(y,x)=-f(x,y)$，先对 $x$ 积分就得到 $-1/(1+y^2)$。因此

$$
\begin{aligned}
\int_0^1\!\int_0^1 f(x,y)\,\mathrm dy\,\mathrm dx&=\frac\pi4,\\
\int_0^1\!\int_0^1 f(x,y)\,\mathrm dx\,\mathrm dy&=-\frac\pi4.
\end{aligned}
$$

问题出在原点附近。为了给 $|f|$ 的积分找一个下界，只看第一象限内半径为 $1$ 的四分之一圆盘。改用极坐标，$|f|=|\cos(2\theta)|/r^2$，面积元为 $r\,\mathrm dr\,\mathrm d\theta$，于是

$$
\begin{aligned}
&\int_{(0,1)^2}|f|\,\mathrm d(\lambda\otimes\lambda)\\
&\quad\ge\int_0^1\!\int_0^{\pi/2}
|\cos(2\theta)|\,\mathrm d\theta\,\frac{\mathrm dr}{r}\\
&\quad=\int_0^1\frac{\mathrm dr}{r}=\infty.
\end{aligned}
$$

所以 $f$ 不满足 Fubini 定理的可积性条件。

**完备化与截面.** 截面可测性的命题要求集合属于乘积 $\sigma$-代数。以欧氏空间为例，$\mathbb R^{m+n}$ 有一组由开矩形组成的可数基，所以每个开集都是可数个开矩形的并。反过来，坐标投影连续，因而 Borel 矩形都是 Borel 集。这就证明了

$$
\mathcal B(\mathbb R^m)\otimes\mathcal B(\mathbb R^n)
=\mathcal B(\mathbb R^{m+n}).
$$

若把 Borel $\sigma$-代数都换成 Lebesgue $\sigma$-代数 $\mathcal L$，等式就不再成立。以平面为例，取一个 Lebesgue 不可测集 $V\subseteq\mathbb R$。集合 $V\times\{0\}$ 包含在零测直线 $\mathbb R\times\{0\}$ 中，因而是平面上的 Lebesgue 可测集。但它在 $y=0$ 处的截面是 $V$。由截面可测性的命题可知

$$
V\times\{0\}\notin\mathcal L(\mathbb R)\otimes\mathcal L(\mathbb R).
$$

这里取一维 Lebesgue 测度 $\lambda$，将 $\lambda\otimes\lambda$ 完备化就得到平面上的 Lebesgue 测度。完备化允许在乘积零测集上任意改动一个可测集。由 Tonelli 定理，乘积零测集的截面几乎处处都是零测集。由于一维 Lebesgue 测度完备，在这些截面上任意改动仍保持可测性。因此完备化后仍能保证几乎每个截面可测。

## 关联

**独立随机变量的乘积.** 设实值随机变量 $U,V$ 的分布分别为 $P_U,P_V$，联合分布为 $P_{(U,V)}$。$U,V$ [[independence-and-borel-cantelli|相互独立]]，当且仅当对每个 Borel 矩形 $A\times B$ 都有 $P_{(U,V)}(A\times B)=P_U(A)P_V(B)$。由乘积测度的唯一性，独立性等价于

$$
P_{(U,V)}=P_U\otimes P_V.
$$

若 $U,V$ 相互独立且都可积，在联合分布下先对 $|uv|$ 用 Tonelli 定理，再对 $uv$ 用 Fubini 定理，得到

$$
\begin{aligned}
\mathbb E|UV|&=\mathbb E|U|\,\mathbb E|V|<\infty,\\
\mathbb E[UV]&=\mathbb E[U]\,\mathbb E[V].
\end{aligned}
$$

**卷积.** 给定 $f,g\in L^1(\mathbb R^d)$，各取一个 Borel 可测的代表元。这样 $(x,y)\mapsto f(x-y)g(y)$ 就关于乘积 Borel $\sigma$-代数可测。在下式的积分绝对收敛的地方，定义卷积

$$
(f*g)(x)=\int_{\mathbb R^d}f(x-y)g(y)\,\mathrm dy.
$$

这个积分对哪些 $x$ 绝对收敛？为了回答这个问题，我们对被积函数取绝对值，改为先对 $x$ 积分。对每个固定的 $y$，平移都不改变 $|f|$ 的积分，于是

$$
\begin{aligned}
&\int_{\mathbb R^d}\!\int_{\mathbb R^d}
|f(x-y)g(y)|\,\mathrm dx\,\mathrm dy\\
&\qquad=\|f\|_1\|g\|_1.
\end{aligned}
$$

由 Tonelli 定理，$(x,y)\mapsto f(x-y)g(y)$ 绝对可积。再由 Fubini 定理，$f*g$ 几乎处处有定义，在例外集上取零便得到可测函数。对内层积分用三角不等式后再对 $x$ 积分，得

$$
\|f*g\|_1\le\|f\|_1\|g\|_1.
$$

**分层积分.** 把开头三角形的斜边换成非负可测函数 $f$ 的图像。设 $f$ 定义在 $\sigma$-有限测度空间 $(X,\mathcal F,\mu)$ 上。考虑 $X\times(0,\infty)$ 中图像下方的区域 $0<t<f(x)$。固定 $x$，截面是长为 $f(x)$ 的区间。固定 $t$，截面则是集合 $\{f>t\}$。

这个区域是可测集。事实上，只要 $0<t<f(x)$，就能在 $t$ 和 $f(x)$ 之间取一个有理数 $q$。所以这个区域是可测矩形 $\{f>q\}\times(0,q)$ 对所有正有理数 $q$ 的可数并。

给高度 $t>0$ 处的截面赋权 $pt^{p-1}$，其中 $p>0$。由 Tonelli 定理，

$$
\begin{aligned}
&\int_X f^p\,\mathrm d\mu\\
&\quad=\int_X\!\left(\int_0^{f(x)}pt^{p-1}\,\mathrm dt\right)\mathrm d\mu(x)\\
&\quad=p\int_0^\infty t^{p-1}\mu(\{f>t\})\,\mathrm dt.
\end{aligned}
$$

在概率空间上，这就把矩写成了尾概率的积分。取 $X=[0,1]$、$\mu=\lambda$、$f(x)=x$ 和 $p=1$，两种次序又给出开头的两条面积公式。区间是否包含端点不影响它的长度。

## 补充

### 从矩形到乘积测度

可测矩形的有限并构成代数 $\mathcal A$。事实上，给定有限个可测矩形 $A_i\times B_i$，把 $X$ 中的点按它们属于哪些 $A_i$ 分组，把 $Y$ 中的点按它们属于哪些 $B_i$ 分组。两边都只分成有限个可测集。从两边各取一组作乘积，所有这样得到的小矩形两两不交，且它们的并是 $X\times Y$。原来的每个矩形及其补集都是其中一些小矩形的并。

若 $R\in\mathcal A$，把它写成有限个两两不交的可测矩形 $A_i\times B_i$ 的并，则

$$
\nu(R_x)=\sum_i\mathbf1_{A_i}(x)\nu(B_i)
$$

是 $x$ 的可测函数。定义

$$
m_0(R)=\int_X\nu(R_x)\,\mathrm d\mu(x).
$$

右边只用到 $R$ 自身的截面，所以不依赖于怎样把 $R$ 分成矩形。由例子中对单个矩形的计算可知，$m_0$ 满足乘积测度的矩形公式。

要用 [[measure-and-caratheodory-extension|Carathéodory 延拓定理]]，还须验证可数可加性。设 $R_n\in\mathcal A$ 两两不交，且 $R=\bigcup_nR_n\in\mathcal A$。每个 $R_x$ 也是 $(R_n)_x$ 的不交并，故 $\nu(R_x)=\sum_n\nu((R_n)_x)$。由 [[convergence-theorems-of-integration|单调收敛定理]]，

$$
\begin{aligned}
m_0(R)&=\int_X\sum_n\nu((R_n)_x)\,\mathrm d\mu(x)\\
&=\sum_n m_0(R_n).
\end{aligned}
$$

因此 $m_0$ 是预测度，可以延拓为 $\sigma(\mathcal A)=\mathcal F\otimes\mathcal G$ 上的测度。反过来，任何乘积测度在单个矩形上都与 $m_0$ 一致，由有限可加性可知在整个 $\mathcal A$ 上也一致。

若 $\mu,\nu$ 都 $\sigma$-有限，可取 $X_n\uparrow X$、$Y_n\uparrow Y$，使 $\mu(X_n),\nu(Y_n)<\infty$。矩形 $X_n\times Y_n$ 递增到整个乘积空间，且各自的 $m_0$ 值都有限。因此 $m_0$ 是 $\sigma$-有限的，延拓唯一，乘积测度也就唯一。

### 从截面到累次积分

设 $E\in\mathcal F\otimes\mathcal G$。每个 $E_x$ 可测，保证了 $\nu(E_x)$ 有定义。要再对 $x$ 积分，还得知道 $x\mapsto\nu(E_x)$ 可测。

先设 $\mu,\nu$ 都是有限测度。对 $E\in\mathcal F\otimes\mathcal G$，若 $x\mapsto\nu(E_x)$ 可测且满足

$$
\int_X\nu(E_x)\,\mathrm d\mu(x)
=(\mu\otimes\nu)(E),
$$

就把 $E$ 归入集族 $\mathcal D$。

可测矩形都属于 $\mathcal D$。若 $E\in\mathcal D$，补集的截面测度为 $\nu(Y)-\nu(E_x)$，仍是可测函数。由于总测度有限，从 $\mu(X)\nu(Y)$ 中分别减去上式两边，就得到补集的等式。对 $\mathcal D$ 中可数个两两不交的集合，截面测度逐项相加，等式由单调收敛定理保持。

因此 $\mathcal D$ 是包含可测矩形的 $\lambda$-系。可测矩形构成 $\pi$-系，由 $\pi$-$\lambda$ 定理，$\mathcal D=\mathcal F\otimes\mathcal G$。

对指示函数 $\mathbf1_E$，先对 $y$ 积分得到的正是 $\nu(E_x)$。因此，定义 $\mathcal D$ 时的等式就是指示函数的累次积分公式。取非负线性组合，公式就推广到非负简单函数。

对非负可测函数 $f$，取非负简单函数 $f_n\uparrow f$。在每个截面上用单调收敛定理，可知 $f$ 的内层积分是可测函数列的逐点极限，因而也可测。再对外层积分和乘积空间上的积分各用一次单调收敛定理，便得到所需等式。交换 $X,Y$ 同理。

一般地，若 $\mu,\nu$ 都 $\sigma$-有限，取有限测度的可测集 $X_n\uparrow X$、$Y_n\uparrow Y$。在 $X_n\times Y_n$ 上，乘积测度的限制与两个限制测度的乘积在可测矩形上一致，由唯一性可知二者相同。因此可以在每个 $X_n\times Y_n$ 上用有限测度的结论，在矩形外将函数延为零。由于 $f\mathbf1_{X_n\times Y_n}\uparrow f$，再次用单调收敛定理就得到 Tonelli 定理。

最后，设 $f$ 是实值或复值可测函数，且 $\int|f|\,\mathrm d(\mu\otimes\nu)<\infty$。对 $|f|$ 用 Tonelli 定理可知，无论先对哪个变量积分，所得函数都几乎处处有限，且关于外层变量可积。由三角不等式，$f$ 的内层积分的绝对值几乎处处不超过这个可积函数。

对实值 $f$，分别对正部和负部用 Tonelli 定理，在例外集外将相应的内层积分相减即可。复值时分别处理实部和虚部，得到 Fubini 定理。

# product measure and the Fubini–Tonelli theorem

Take a rectangle of height $h$ with base $[0,w]$ on the horizontal axis. At every $x\in[0,w]$, the vertical section has length $h$. Integrating this constant over the base gives the familiar area formula

$$
\int_0^w h\,\mathrm dx=wh.
$$

Now cut the unit square along the diagonal $y=x$ and take the lower triangle

$$
T=\{(x,y)\in[0,1]^2:y\le x\}.
$$

The lengths of the vertical sections now vary with $x$. Can we recover the area by integrating these lengths along the horizontal axis? What if we use horizontal sections instead?

![The closed triangle below the diagonal of the unit square. The vertical section at x = a runs from (a, 0) to (a, a). The horizontal section at y = b runs from (b, b) to (1, b).](#fig-1)
*At $x=a$, the values of $y$ range from $0$ to $a$. At $y=b$, the values of $x$ range from $b$ to $1$. Each section joins a leg of the triangle to the diagonal.*

At a fixed $x$, the vertical section has length $x$. At a fixed $y$, the horizontal section has length $1-y$. Integrating the first length with respect to $x$ or the second with respect to $y$ gives the same area,

$$
\int_0^1 x\,\mathrm dx
=\int_0^1(1-y)\,\mathrm dy
=\frac12.
$$

Each length is itself an integral. For instance, the vertical section has length $\int_0^1\mathbf1_T(x,y)\,\mathrm dy$. The two calculations thus integrate the indicator of $T$ in opposite orders.

To carry these calculations over to general measure spaces, we need a counterpart of area. Replace the sides of a rectangle by measurable sets $A,B$ and their lengths by $\mu(A),\nu(B)$. The area formula then tells us what value a **product measure** should assign to $A\times B$, namely $\mu(A)\nu(B)$.

If we replace the indicator of the triangle by a general measurable function, when can we integrate it against product measure in either order? For $\sigma$-finite $\mu$ and $\nu$, **Tonelli's theorem** answers this question for nonnegative measurable functions and **Fubini's theorem** for integrable functions.

## Definition

Let $(X,\mathcal F,\mu)$ and $(Y,\mathcal G,\nu)$ be measure spaces. A **measurable rectangle** is a set $A\times B$ with $A\in\mathcal F$ and $B\in\mathcal G$. These rectangles generate the **product $\sigma$-algebra** on $X\times Y$,

$$
\mathcal F\otimes\mathcal G
=\sigma\{A\times B:A\in\mathcal F,\ B\in\mathcal G\}.
$$

A measure $m$ on $\mathcal F\otimes\mathcal G$ is a **product measure** of $\mu$ and $\nu$ if it satisfies

$$
m(A\times B)=\mu(A)\nu(B)
$$

for every measurable rectangle. When unique, it is denoted by $\mu\otimes\nu$. We take $0\cdot\infty=\infty\cdot0=0$.

For $E\subseteq X\times Y$, fixing $x\in X$ or $y\in Y$ gives the two kinds of **sections** of $E$,

$$
\begin{aligned}
E_x&=\{y\in Y:(x,y)\in E\},\\
E^y&=\{x\in X:(x,y)\in E\}.
\end{aligned}
$$

The corresponding sections of a function $f$ on $X\times Y$ are the functions $f_x$ on $Y$ and $f^y$ on $X$ given by

$$
f_x(y)=f(x,y),\qquad f^y(x)=f(x,y).
$$

## Examples

**Rectangles and triangles.** For a measurable rectangle $E=A\times B$, the section $E_x$ is $B$ if $x\in A$ and is empty otherwise. Thus

$$
\begin{aligned}
\int_X\nu(E_x)\,\mathrm d\mu(x)
&=\int_A\nu(B)\,\mathrm d\mu\\
&=\mu(A)\nu(B).
\end{aligned}
$$

For the triangle $T$ in the unit square, the vertical section $T_x=[0,x]$ varies with $x\in[0,1]$. Its one-dimensional [[lebesgue-measure|Lebesgue measure]] $\lambda(T_x)=x$ is the integrand in the first calculation of the area of $T$.

**An integrable function with an exceptional section.** How can we make the integral along each vertical section of $T$ equal to $1$ whenever the section has positive length? For $x>0$, the section has length $x$, so it suffices to use the constant value $1/x$ there. Setting the function to zero elsewhere gives

$$
h(x,y)=
\begin{cases}
1/x,&0<x\le1,\ 0\le y\le x,\\
0,&\text{otherwise}.
\end{cases}
$$

For each fixed $0<x\le1$, integrating first in $y$ gives

$$
\int_0^1 h(x,y)\,\mathrm dy=\int_0^x\frac{\mathrm dy}{x}=1.
$$

At $x=0$ the inner integral is zero. Integrating in $x$ now gives $1$. Since $h$ is nonnegative and measurable, Tonelli's theorem identifies this value with the integral of $h$ against $\lambda\otimes\lambda$.

Now fix $y$. For $y>0$, we integrate $1/x$ over $[y,1]$. For $y=0$, we must integrate it over the entire interval $(0,1]$. Thus

$$
\int_0^1 h(x,y)\,\mathrm dx
=\begin{cases}
-\log y,&0<y\le1,\\
+\infty,&y=0.
\end{cases}
$$

Although $h$ is integrable, its horizontal section $h^0$ at $y=0$ is not. Since $\lambda(\{0\})=0$, this one infinite value has no effect on the outer integral, which is still $1$.

## Properties

**Proposition (measurability of sections).** If $E\in\mathcal F\otimes\mathcal G$, then every $E_x$ belongs to $\mathcal G$ and every $E^y$ to $\mathcal F$. Every section of a function measurable with respect to the product $\sigma$-algebra is measurable.

For fixed $x$, define $i_x\colon Y\to X\times Y$ by $i_x(y)=(x,y)$. The preimage of any measurable rectangle $A\times B$ under $i_x$ is either $B$ or $\varnothing$. Since the rectangles generate the product $\sigma$-algebra, $i_x$ is measurable. Thus $E_x=i_x^{-1}(E)$ is a measurable set and $f_x=f\circ i_x$ is a measurable function. The argument with $y$ fixed is the same.

**Proposition (existence and uniqueness).** A product measure always exists. If $\mu$ and $\nu$ are both $\sigma$-finite, the product measure is unique and $\sigma$-finite.

**Tonelli's theorem.** Let $\mu$ and $\nu$ be $\sigma$-finite and let $f\colon X\times Y\to[0,\infty]$ be measurable with respect to the product $\sigma$-algebra. For each $x$ we can integrate the measurable section $f_x$. The result is a measurable function of $x$. The same holds with $x$ and $y$ interchanged, and

$$
\begin{aligned}
&\int_{X\times Y} f\,\mathrm d(\mu\otimes\nu)\\
&\quad=\int_X\!\left(\int_Y f_x\,\mathrm d\nu\right)\mathrm d\mu(x)\\
&\quad=\int_Y\!\left(\int_X f^y\,\mathrm d\mu\right)\mathrm d\nu(y).
\end{aligned}
$$

All three integrals may equal $+\infty$. For $E\in\mathcal F\otimes\mathcal G$, taking $f=\mathbf1_E$ gives the formula for $(\mu\otimes\nu)(E)$ in terms of the measures of its sections.

**Fubini's theorem.** Let $\mu$ and $\nu$ be $\sigma$-finite. Suppose a real or complex function $f$ is measurable with respect to the product $\sigma$-algebra and

$$
\int_{X\times Y}|f|\,\mathrm d(\mu\otimes\nu)<\infty.
$$

Then $f_x$ is integrable for $\mu$-almost every $x$, and $f^y$ is integrable for $\nu$-almost every $y$. Set each inner integral to zero on its exceptional set. Both resulting functions are integrable, and the three integrals in Tonelli's formula are finite and equal.

One order may make the calculation easier. Evaluate the iterated integral of $|f|$ in that order. If it is finite, Tonelli's theorem verifies the integrability hypothesis, so Fubini's theorem applies to $f$.

**Integration on $L^1$.** Retain the hypotheses of Fubini's theorem and the convention on exceptional sets. For a real-valued integrable function $f$, integrating out one variable leaves a function of the other. Write

$$
\begin{aligned}
(T_\nu f)(x)&=\int_Y f_x\,\mathrm d\nu,\\
(T_\mu f)(y)&=\int_X f^y\,\mathrm d\mu.
\end{aligned}
$$

If $f,g$ represent the same element of $L^1(\mu\otimes\nu)$, then $\int |f-g|\,\mathrm d(\mu\otimes\nu)=0$. By Tonelli's theorem, integrating $|f-g|$ in either variable gives a nonnegative function that vanishes almost everywhere. Thus changing representatives affects each inner integral only on a null set, and $T_\nu$ and $T_\mu$ are well defined on equivalence classes.

Writing $I_\rho$ for integration against $\rho$, we obtain the commutative diagram

![The upper path applies Tν to get a function of x and then integrates it against μ. The lower path applies Tμ to get a function of y and then integrates it against ν. The middle path integrates directly against the product measure. All three go from the real L¹ space of the product measure to the real numbers.](#fig-2)
*The upper and lower paths give the two orders of integration. By Fubini's theorem, they define the same linear functional as the middle arrow.*

**Counterexample without $\sigma$-finiteness.** Take Lebesgue measure $\lambda$ on the horizontal axis of the unit square and counting measure $\#$ on the vertical axis, both on the Borel sets of $[0,1]$. Only finite sets have finite counting measure, and countably many such sets cannot cover $[0,1]$. Thus counting measure here is not $\sigma$-finite.

The diagonal $\Delta=\{(x,x):0\le x\le1\}$ is closed and belongs to the product Borel $\sigma$-algebra. Its sections in both directions are singletons. Each vertical section has counting measure $1$, while each horizontal section has Lebesgue measure $0$. Thus the nonnegative function $\mathbf1_\Delta$ has two different iterated integrals,

$$
\begin{aligned}
\int_{[0,1]}\#(\{x\})\,\mathrm d\lambda(x)&=1,\\
\int_{[0,1]}\lambda(\{y\})\,\mathrm d\#(y)&=0.
\end{aligned}
$$

**Counterexample with two finite iterated integrals.** Now take Lebesgue measure on both axes. For a sign-changing function, does finiteness of both iterated integrals imply equality? On $(0,1)^2$ take

$$
\begin{aligned}
f(x,y)&=\frac{x^2-y^2}{(x^2+y^2)^2}\\
&=\frac{\partial}{\partial y}\left(\frac{y}{x^2+y^2}\right).
\end{aligned}
$$

Integrating first in $y$ gives $1/(1+x^2)$. Since $f(y,x)=-f(x,y)$, integrating first in $x$ gives $-1/(1+y^2)$. Thus

$$
\begin{aligned}
\int_0^1\!\int_0^1 f(x,y)\,\mathrm dy\,\mathrm dx&=\frac\pi4,\\
\int_0^1\!\int_0^1 f(x,y)\,\mathrm dx\,\mathrm dy&=-\frac\pi4.
\end{aligned}
$$

The problem arises near the origin. To obtain a lower bound for the integral of $|f|$, restrict it to the quarter unit disk in the first quadrant. In polar coordinates, $|f|=|\cos(2\theta)|/r^2$ and the area element is $r\,\mathrm dr\,\mathrm d\theta$. Thus

$$
\begin{aligned}
&\int_{(0,1)^2}|f|\,\mathrm d(\lambda\otimes\lambda)\\
&\quad\ge\int_0^1\!\int_0^{\pi/2}
|\cos(2\theta)|\,\mathrm d\theta\,\frac{\mathrm dr}{r}\\
&\quad=\int_0^1\frac{\mathrm dr}{r}=\infty.
\end{aligned}
$$

The integrability hypothesis of Fubini's theorem therefore fails.

**Completion and sections.** The proposition on measurability of sections requires the set to belong to the product $\sigma$-algebra. In $\mathbb R^{m+n}$ there is a countable basis of open rectangles, so every open set is a countable union of such rectangles. Conversely, Borel rectangles are Borel sets since the coordinate projections are continuous. Hence

$$
\mathcal B(\mathbb R^m)\otimes\mathcal B(\mathbb R^n)
=\mathcal B(\mathbb R^{m+n}).
$$

The analogous identity fails if we replace the Borel $\sigma$-algebras by the Lebesgue $\sigma$-algebras $\mathcal L$. For example, take a set $V\subseteq\mathbb R$ that is not Lebesgue measurable. The set $V\times\{0\}$ is Lebesgue measurable in the plane because it lies on the null line $\mathbb R\times\{0\}$. Its section at $y=0$ is $V$, so the proposition on measurability of sections gives

$$
V\times\{0\}\notin\mathcal L(\mathbb R)\otimes\mathcal L(\mathbb R).
$$

Here $\lambda$ denotes one-dimensional Lebesgue measure. Completing $\lambda\otimes\lambda$ gives planar Lebesgue measure. Completion allows arbitrary changes to a measurable set within a null set for the product measure. By Tonelli's theorem, almost every section of that null set has measure zero. On those sections, arbitrary changes preserve measurability because one-dimensional Lebesgue measure is complete. Thus almost every section remains measurable after completion.

## Connections

**Products of independent random variables.** Let $P_U,P_V$ denote the laws of real random variables $U,V$, and let $P_{(U,V)}$ denote their joint law. The variables are [[independence-and-borel-cantelli|independent]] precisely when their joint law assigns each Borel rectangle $A\times B$ the probability $P_U(A)P_V(B)$. By uniqueness of product measure, independence is equivalent to

$$
P_{(U,V)}=P_U\otimes P_V.
$$

If $U$ and $V$ are independent and integrable, apply Tonelli's theorem to $|uv|$ and then Fubini's theorem to $uv$ under their joint law. This gives

$$
\begin{aligned}
\mathbb E|UV|&=\mathbb E|U|\,\mathbb E|V|<\infty,\\
\mathbb E[UV]&=\mathbb E[U]\,\mathbb E[V].
\end{aligned}
$$

**Convolution.** Choose Borel measurable representatives of $f,g\in L^1(\mathbb R^d)$. Then $(x,y)\mapsto f(x-y)g(y)$ is measurable with respect to the product Borel $\sigma$-algebra. Wherever the following integral converges absolutely, define the convolution by

$$
(f*g)(x)=\int_{\mathbb R^d}f(x-y)g(y)\,\mathrm dy.
$$

For which $x$ does this integral converge absolutely? Take the absolute value of the integrand and integrate first in $x$. For each fixed $y$, translation leaves the integral of $|f|$ unchanged, so

$$
\begin{aligned}
&\int_{\mathbb R^d}\!\int_{\mathbb R^d}
|f(x-y)g(y)|\,\mathrm dx\,\mathrm dy\\
&\qquad=\|f\|_1\|g\|_1.
\end{aligned}
$$

By Tonelli's theorem, $(x,y)\mapsto f(x-y)g(y)$ is absolutely integrable. Fubini's theorem now gives a measurable function $f*g$, defined almost everywhere and set to zero on the exceptional set. Applying the triangle inequality to the inner integral and then integrating in $x$ gives

$$
\|f*g\|_1\le\|f\|_1\|g\|_1.
$$

**Layer-cake formula.** Replace the sloping side of the triangle by the graph of a nonnegative measurable function $f$ on a $\sigma$-finite measure space $(X,\mathcal F,\mu)$. Consider the region $0<t<f(x)$ in $X\times(0,\infty)$. Fixing $x$ gives an interval of length $f(x)$, while fixing $t$ gives the set $\{f>t\}$.

The region is measurable. Whenever $0<t<f(x)$, there is a rational number $q$ between $t$ and $f(x)$. Thus the region is the union of the rectangles $\{f>q\}\times(0,q)$ over all positive rationals $q$.

Weight the section at height $t>0$ by $pt^{p-1}$, where $p>0$. By Tonelli's theorem,

$$
\begin{aligned}
&\int_X f^p\,\mathrm d\mu\\
&\quad=\int_X\!\left(\int_0^{f(x)}pt^{p-1}\,\mathrm dt\right)\mathrm d\mu(x)\\
&\quad=p\int_0^\infty t^{p-1}\mu(\{f>t\})\,\mathrm dt.
\end{aligned}
$$

On a probability space this expresses a moment as an integral of tail probabilities. Taking $X=[0,1]$, $\mu=\lambda$, $f(x)=x$ and $p=1$ recovers the two area calculations for the triangle. The endpoints of an interval do not affect its length.

## Supplements

### From rectangles to product measure

Finite unions of measurable rectangles form an algebra $\mathcal A$. Indeed, given finitely many rectangles $A_i\times B_i$, partition $X$ according to which sets $A_i$ contain each point, and partition $Y$ similarly using the sets $B_i$. Taking products of the pieces gives a finite partition of $X\times Y$ into measurable rectangles. Each original rectangle and its complement are unions of some of these smaller rectangles.

Write $R\in\mathcal A$ as a finite disjoint union of measurable rectangles $A_i\times B_i$. Then

$$
\nu(R_x)=\sum_i\mathbf1_{A_i}(x)\nu(B_i)
$$

is a measurable function of $x$. Define

$$
m_0(R)=\int_X\nu(R_x)\,\mathrm d\mu(x).
$$

The right side depends only on the sections of $R$, so it is independent of the decomposition. The rectangle calculation in the examples gives the product rule for $m_0$.

To apply [[measure-and-caratheodory-extension|Carathéodory's extension theorem]], we still need countable additivity. Suppose $R_n\in\mathcal A$ are pairwise disjoint and $R=\bigcup_nR_n\in\mathcal A$. Each $R_x$ is the disjoint union of the sections $(R_n)_x$, so $\nu(R_x)=\sum_n\nu((R_n)_x)$. By the [[convergence-theorems-of-integration|monotone convergence theorem]],

$$
\begin{aligned}
m_0(R)&=\int_X\sum_n\nu((R_n)_x)\,\mathrm d\mu(x)\\
&=\sum_n m_0(R_n).
\end{aligned}
$$

Thus $m_0$ is a premeasure and extends to a measure on $\sigma(\mathcal A)=\mathcal F\otimes\mathcal G$. Conversely, every product measure agrees with $m_0$ on rectangles and hence, by finite additivity, on all of $\mathcal A$.

If $\mu$ and $\nu$ are $\sigma$-finite, choose $X_n\uparrow X$ and $Y_n\uparrow Y$ with $\mu(X_n),\nu(Y_n)<\infty$. The rectangles $X_n\times Y_n$ increase to the whole space and each has finite $m_0$-measure. The premeasure is therefore $\sigma$-finite, so its extension is unique and hence so is the product measure.

### From sections to iterated integrals

Let $E\in\mathcal F\otimes\mathcal G$. Measurability of each $E_x$ ensures that $\nu(E_x)$ is defined. To integrate in $x$, we also need $x\mapsto\nu(E_x)$ to be measurable.

First suppose $\mu,\nu$ are finite. Let $\mathcal D$ consist of those $E\in\mathcal F\otimes\mathcal G$ for which $x\mapsto\nu(E_x)$ is measurable and

$$
\int_X\nu(E_x)\,\mathrm d\mu(x)
=(\mu\otimes\nu)(E).
$$

All measurable rectangles belong to $\mathcal D$. If $E\in\mathcal D$, the measure of the section of its complement at $x$ is $\nu(Y)-\nu(E_x)$, a measurable function of $x$. Since the total measure is finite, subtracting each side of the identity from $\mu(X)\nu(Y)$ gives the identity for the complement. For countable disjoint unions of sets in $\mathcal D$, the section measures add and monotone convergence preserves the identity.

Thus $\mathcal D$ is a $\lambda$-system containing the $\pi$-system of measurable rectangles. The $\pi$-$\lambda$ theorem gives $\mathcal D=\mathcal F\otimes\mathcal G$.

For the indicator $\mathbf1_E$, the inner integral is precisely $\nu(E_x)$. We have therefore proved the result for indicators and, by taking nonnegative linear combinations, for nonnegative simple functions.

Given a nonnegative measurable function $f$, take nonnegative simple functions $f_n\uparrow f$. By monotone convergence on each section, the inner integral of $f$ is a pointwise limit of measurable functions and hence measurable. Applying monotone convergence to the outer integral and to the integral on the product space gives the equality. Interchanging $X$ and $Y$ gives the other order.

For $\sigma$-finite measures, choose measurable sets $X_n\uparrow X$ and $Y_n\uparrow Y$ of finite measure. The restriction of the product measure to $X_n\times Y_n$ agrees with the product of the two restricted measures on all measurable rectangles. By uniqueness these measures coincide. Apply the finite case on $X_n\times Y_n$ and extend the function by zero outside the rectangle. Since $f\mathbf1_{X_n\times Y_n}\uparrow f$, another application of monotone convergence proves Tonelli's theorem.

Finally, let $f$ be a real or complex measurable function with $\int|f|\,\mathrm d(\mu\otimes\nu)<\infty$. By Tonelli's theorem both inner integrals of $|f|$ are finite almost everywhere and integrable in the outer variable. By the triangle inequality, each bounds the absolute value of the corresponding inner integral of $f$ almost everywhere.

For real $f$, apply Tonelli's theorem to the positive and negative parts separately and subtract the resulting inner integrals outside the exceptional sets. For complex $f$, treat the real and imaginary parts separately. This proves Fubini's theorem.

# 图源 / Figure sources

```tikz fig-1
\begin{tikzpicture}[x=5.3cm,y=5.3cm,font=\large,line cap=round,line join=round]
\fill[teal!8] (0,0)--(1,0)--(1,1)--cycle;
\draw[gray!65, thin] (0,1)--(1,1)--(1,0);
\draw[gray!85!black, thick] (0,0)--(1,1) node[pos=.88,above left] {$y=x$};
\draw[->,thick] (-.035,0)--(1.12,0) node[right] {$x$};
\draw[->,thick] (0,-.035)--(0,1.12) node[above] {$y$};
\node[below left] at (0,0) {$0$};
\node[below] at (1,0) {$1$};
\node[left] at (0,1) {$1$};
\draw[orange!80!black,densely dashed] (0,.45)--(.45,.45);
\draw[teal!75!black,line width=1.9pt] (.68,0)--(.68,.68);
\draw[orange!80!black,line width=1.9pt] (.45,.45)--(1,.45);
\foreach \p in {(.68,0),(.68,.68)}{\fill[teal!75!black] \p circle[radius=1.85pt];}
\foreach \p in {(.45,.45),(1,.45)}{\fill[orange!80!black] \p circle[radius=1.85pt];}
\node[below,teal!75!black] at (.68,0) {$a$};
\node[above left,teal!75!black] at (.68,.68) {$(a,a)$};
\node[left,orange!80!black] at (0,.45) {$b$};
\node[above left,orange!80!black] at (.45,.45) {$(b,b)$};
\node at (.85,.22) {$T$};
\end{tikzpicture}
```

```tikz fig-2
\begin{tikzcd}[column sep=2.15em,row sep=2.25em,labels={font=\normalsize}]
& L^1(\mu) \arrow[dr,"I_\mu"] & \\
L^1(\mu\otimes\nu) \arrow[ur,"T_\nu"] \arrow[dr,"T_\mu"'] \arrow[rr,"{I_{\mu\otimes\nu}}" description,draw=teal!65!black,text=teal!65!black] & & \mathbb R \\
& L^1(\nu) \arrow[ur,"I_\nu"'] &
\end{tikzcd}
```
