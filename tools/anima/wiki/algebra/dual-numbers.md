+++
order = 21
catalog_order = 54
related = ["tangent-space", "cotangent-space", "derivation", "square-zero-extension", "fat-point"]
aliases = ["dual numbers"]
keywords = ["对偶数", "dual numbers, ring of"]
tags = ["GTYX", "G3VM", "GHRU"]
glossary = ["I:dual numbers, ring of"]

[[references]]
author = "The Stacks Project Authors"
title = "Tangent spaces"
url = "https://stacks.math.columbia.edu/tag/0B28"
lang = "en"
locators = [{ locator = "Definition 33.16.1 and Lemma 33.16.5 (Tag 0B28)" }]
+++

# 对偶数环

在抛物线 $y=x^2$ 上，把 $x$ 从 $2$ 改成 $2+\varepsilon$，$y$ 就从 $4$ 变成了 $4+4\varepsilon+\varepsilon^2$。若只想保留常数项和一次项，能不能一开始就令 $\varepsilon^2=0$？这样算下去，还能从结果中分别读出这两项吗？

## 定义

设 $R$ 是交换环。$R$ 上的**对偶数环**是商环
$$
R[\varepsilon]=R[T]/(T^2),\qquad \varepsilon=\bar T.
$$

## 例子

**常数项和一次项.** 用首一多项式 $T^2$ 除任意多项式，得到的余式 $a+bT$ 是唯一的。因此，对偶数环的每个元素都唯一写成 $a+b\varepsilon$，其中 $a,b\in R$。加法按分量计算。由于 $\varepsilon^2=0$，乘法为
$$
(a+b\varepsilon)(c+d\varepsilon)=ac+(ad+bc)\varepsilon.
$$

**抛物线的切线.** 回到开头的抛物线。刚才 $x$ 的一次项系数取了 $1$，算出 $y$ 的一次项系数是 $4$。若把这两个系数都留作未知数，它们要满足什么关系？

设 $k$ 是域。给点 $P=(2,4)$ 的两个坐标各添一个一次项，得到 $(2+a\varepsilon,4+b\varepsilon)$，其中 $a,b\in k$。要使这个 $k[\varepsilon]$-点仍在抛物线上，就得有
$$
4+b\varepsilon=(2+a\varepsilon)^2=4+4a\varepsilon.
$$
比较一次项得 $b=4a$。因此，$P$ 处的切向量 $(a,b)$ 组成的直线由 $(1,4)$ 张成。

![实抛物线在点 P 处的切线和沿切线的一个向量。](#fig-1)
*在实平面中把向量 $(a,4a)$ 的起点放在 $P$，它的终点就落在虚线 $y-4=4(x-2)$ 上。*

**尖点处的二阶条件.** 对曲线 $y^2=x^3$，原点处的情形不同。代入 $(a\varepsilon,b\varepsilon)$ 后，两边自动为零，所以原点处的 [[tangent-space|Zariski 切空间]]是整个 $k^2$。若再保留二次项，哪些切向量还可以提升？

考虑把 $T$ 映到 $\varepsilon$ 的商映射 $k[T]/(T^3)\to k[\varepsilon]$。沿这个映射提升两个坐标，得到
$$
x=aT+a'T^2,\qquad y=bT+b'T^2.
$$
此时 $y^2-x^3=b^2T^2$。由于 $k$ 是域，要使这一项为零，就得有 $b=0$。反过来，若 $b=0$，取 $x=aT$、$y=0$ 就得到一个提升。

## 性质

**取常数项.** 在上面两个例子里，取常数项就回到了原先的点。记 $p\colon R[\varepsilon]\to R$ 为取常数项的同态，$i\colon R\to R[\varepsilon]$ 为常数的包含映射。由于 $p\circ i=\operatorname{id}_R$ 且 $\ker p=R\varepsilon$ 的平方为零，$p$ 给出分裂的[[square-zero-extension|平方为零扩张]]。每个素理想都含有 $\varepsilon$，所以 $p$ 诱导的闭浸入
$$
\operatorname{Spec}R\hookrightarrow\operatorname{Spec}R[\varepsilon]
$$
在底空间上是同胚。若 $R=k$ 是域，右边就是一个点的一阶加厚。环 $k[\varepsilon]$ 的极大理想 $\mathfrak m=k\varepsilon$ 满足 $\mathfrak m^2=0$，故 $\mathfrak m/\mathfrak m^2$ 及其对偶都是一维的。

**可逆元.** 元素 $a+b\varepsilon$ 可逆当且仅当 $a$ 可逆。必要性来自取常数项，充分性由逆元公式给出。
$$
(a+b\varepsilon)^{-1}=a^{-1}-a^{-2}b\varepsilon.
$$
每个可逆元都唯一写成 $a(1+c\varepsilon)$，其中 $c=a^{-1}b$。由于 $(1+c\varepsilon)(1+c'\varepsilon)=1+(c+c')\varepsilon$，便有群同构
$$
R^\times\times(R,+)\xrightarrow{\sim}R[\varepsilon]^\times,\qquad
(a,c)\longmapsto a(1+c\varepsilon).
$$

**一阶 Taylor 公式.** 取 $f\in R[T_1,\ldots,T_n]$ 和 $a,b\in R^n$。在每个单项式中代入 $T_j=a_j+b_j\varepsilon$。要得到一次项，恰好要从一个因子中选取 $b_j\varepsilon$，其余因子都取常数项。把所有选法的贡献相加，就得到
$$
f(a+\varepsilon b)=f(a)+\varepsilon\sum_{j=1}^n
\frac{\partial f}{\partial T_j}(a)b_j.
$$

计算时不必除以阶乘，因此这个公式在任意特征下都成立。

**提升与导子.** 给多项式环上的代入映射作提升时，可以给每个变量任意添上一个一次项。若代数中的元素还满足别的关系，一次项又该怎样选？

设 $A$ 是交换环，$B,R$ 是交换 $A$-代数。给定 $A$-代数同态 $u_0\colon B\to R$，考虑它沿 $p$ 的提升。

![给定 u₀，虚线提升 u 取常数项后回到 u₀。](#fig-2)
*条件 $p\circ u=u_0$ 只确定了 $u(x)=u_0(x)+D(x)\varepsilon$ 中的常数项。*

由于 $u$ 是 $A$-线性的，取一次项所得的 $D$ 也是 $A$-线性的。在等式 $u(xy)=u(x)u(y)$ 两边比较一次项得到
$$
D(xy)=u_0(x)D(y)+u_0(y)D(x).
$$
反过来，若 $A$-线性映射 $D\colon B\to R$ 满足此式，取 $x=y=1$ 得 $D(1)=2D(1)$，故 $D(1)=0$。于是 $u(x)=u_0(x)+D(x)\varepsilon$ 保持单位元和乘法，给出了所求的提升。这样，提升与[[derivation|导子]] $D\in\operatorname{Der}_A(B,R)$ 自然一一对应，其中 $B$ 通过 $u_0$ 作用在 $R$ 上。

## 关联

**切函子.** 对抛物线上的点 $P$，我们固定了两个坐标的常数项，再求所有允许的一次项。即使没有坐标，仍可借助取常数项的映射来表述这个条件。

设 $k$ 是域，$X$ 是从交换 $k$-代数到集合的函子，$x\in X(k)$。对每个 $k$-代数 $R$，记 $x_R$ 为 $x$ 沿 $k\to R$ 给出的点。下面的拉回方块定义了 $x$ 处的切函子。

![取常数项诱导的映射在 x_R 上方的纤维是切函子在 R 上的值。](#fig-3)
*固定 $x_R$ 后，$T_xX(R)=\{z\in X(R[\varepsilon])\mid X(p)(z)=x_R\}$。*

改变测试环时，用 $p_R,p_S$ 区分两个取常数项的同态。给定 $k$-代数同态 $\alpha\colon R\to S$，逐个系数应用 $\alpha$ 所得的同态 $\alpha[\varepsilon]$ 与取常数项相容。施以 $X$ 得到交换方块。

![横向由 R 到 S 的同态诱导，两边的纵向映射取常数项。](#fig-4)
*由于 $X(\alpha)(x_R)=x_S$，上方的映射把 $x_R$ 上方的纤维送到 $x_S$ 上方的纤维，给出 $T_xX(R)\to T_xX(S)$。*

记 $i_R\colon R\to R[\varepsilon]$ 为常数的包含映射。由于 $p_R\circ i_R=\operatorname{id}_R$，对任意 $X$，纤维 $T_xX(R)$ 都有典范基点 $X(i_R)(x_R)$。若 $X$ 是 $k$-概形，由于 $x$ 是 $k$-有理点，$T_xX(k)$ 就是[[cotangent-space|余切空间]] $\mathfrak m_x/\mathfrak m_x^2$ 的对偶，即 $x$ 处的 Zariski 切空间。

若 $G$ 是 $k$-群概形，取常数项诱导群同态 $G(p_k)$。它在单位元 $e$ 上方的纤维就是核，因而得到 Lie 代数的底向量空间
$$
\operatorname{Lie}(G)=T_eG(k)=\ker\big(G(k[\varepsilon])\to G(k)\big).
$$

**与积环的比较.** $k\times k$ 和 $k[\varepsilon]$ 在 $k$ 上都是二维的。积环的谱由两个不交的点组成，所以对 $k$-概形 $X$ 有
$$
X(k\times k)\cong X(k)\times X(k).
$$
这里可以独立选两个点。一个 $k[\varepsilon]$-点则给出一个点和该点处的切向量。

**导出的提升问题.** 设 $u_0\colon B\to R$ 是生象 $A$-代数的态射，$M$ 是连合 $R$-模，$n\ge0$。把对偶数环换成分裂扩张 $R\oplus M[n]$。此时提升由态射 $u\colon B\to R\oplus M[n]$ 和指定的同伦 $p_R\circ u\simeq u_0$ 组成，其中 $p_R$ 是下图右侧的投影。

![把右侧分裂扩张沿 u₀ 拉回，得到左侧分裂扩张。](#fig-5)
*左上角的 $M$ 经 $u_0$ 视为 $B$-模。*

由拉回的泛性质，给出这样的提升，等价于给出投影 $B\oplus M[n]\to B$ 的 $A$-代数截面。因此由[[cotangent-complex|余切复形]]的泛性质，提升所成的生象等价于
$$
\operatorname{Map}_{\mathsf D(B)}(\mathbb L_{B/A},M[n]).
$$
当 $A,B,R$ 是经典环，$M=R$ 且 $n=0$ 时，映射生象是静止的。此时相容条件就是等式 $p_R\circ u=u_0$，于是得到上面的导子集合。

# ring of dual numbers

On the parabola $y=x^2$, changing $x$ from $2$ to $2+\varepsilon$ changes $y$ from $4$ to $4+4\varepsilon+\varepsilon^2$. If we want only the constant and linear terms, can we set $\varepsilon^2=0$ at the outset and still recover both terms unambiguously?

## Definition

Let $R$ be a commutative ring. The **ring of dual numbers** over $R$ is the quotient
$$
R[\varepsilon]=R[T]/(T^2),\qquad \varepsilon=\bar T.
$$

## Examples

**Constant and linear terms.** Division by the monic polynomial $T^2$ gives a unique remainder $a+bT$. Thus each element of $R[\varepsilon]$ has a unique expression $a+b\varepsilon$ with $a,b\in R$. Addition is componentwise, and $\varepsilon^2=0$ gives
$$
(a+b\varepsilon)(c+d\varepsilon)=ac+(ad+bc)\varepsilon.
$$

**Tangent to a parabola.** In the opening example, the coefficient of $\varepsilon$ was $1$ in $x$ and $4$ in $y$. What relation must the coefficients satisfy if we let both vary?

Let $k$ be a field. Adding a linear term to each coordinate of $P=(2,4)$ gives $(2+a\varepsilon,4+b\varepsilon)$ with $a,b\in k$. For this $k[\varepsilon]$-point to lie on the parabola, we need
$$
4+b\varepsilon=(2+a\varepsilon)^2=4+4a\varepsilon.
$$
Comparing linear terms gives $b=4a$. Thus the tangent vectors $(a,b)$ at $P$ form the line spanned by $(1,4)$.

![The real parabola with its tangent at P and a vector along the tangent.](#fig-1)
*Over the reals, a vector $(a,4a)$ based at $P$ ends on the dashed line $y-4=4(x-2)$.*

**Second-order conditions at a cusp.** On the curve $y^2=x^3$ at the origin, substituting $(a\varepsilon,b\varepsilon)$ makes both sides vanish for every $a,b\in k$. Thus the [[tangent-space|Zariski tangent space]] there is all of $k^2$. Which tangent vectors still lift if we keep quadratic terms?

Consider the quotient map $k[T]/(T^3)\to k[\varepsilon]$ sending $T$ to $\varepsilon$. Any lift of the two coordinates along this map has the form
$$
x=aT+a'T^2,\qquad y=bT+b'T^2.
$$
Now $y^2-x^3=b^2T^2$. Since $k$ is a field, this can vanish only if $b=0$. Conversely, if $b=0$, we can take $x=aT$ and $y=0$.

## Properties

**Taking the constant term.** In both examples, taking constant terms recovers the original point. Write $p\colon R[\varepsilon]\to R$ for the constant term map and $i\colon R\to R[\varepsilon]$ for the inclusion of constants. Since $p\circ i=\operatorname{id}_R$ and $(\ker p)^2=(R\varepsilon)^2=0$, the map $p$ is a split [[square-zero-extension|square-zero extension]]. Every prime ideal contains $\varepsilon$, so the closed immersion induced by $p$
$$
\operatorname{Spec}R\hookrightarrow\operatorname{Spec}R[\varepsilon]
$$
is a homeomorphism on underlying spaces. Over a field $k$, the scheme on the right is a first-order thickening of a point. Its coordinate ring has maximal ideal $\mathfrak m=k\varepsilon$ with $\mathfrak m^2=0$, so $\mathfrak m/\mathfrak m^2$ and its dual are both one-dimensional.

**Units.** An element $a+b\varepsilon$ is invertible precisely when $a$ is. Necessity follows by taking constant terms, and sufficiency follows from the inverse formula
$$
(a+b\varepsilon)^{-1}=a^{-1}-a^{-2}b\varepsilon.
$$
Every unit factors uniquely as $a(1+c\varepsilon)$ with $c=a^{-1}b$. Since $(1+c\varepsilon)(1+c'\varepsilon)=1+(c+c')\varepsilon$, this gives a group isomorphism
$$
R^\times\times(R,+)\xrightarrow{\sim}R[\varepsilon]^\times,\qquad
(a,c)\longmapsto a(1+c\varepsilon).
$$

**First-order Taylor formula.** Take $f\in R[T_1,\ldots,T_n]$ and $a,b\in R^n$. Substitute $T_j=a_j+b_j\varepsilon$ in each monomial. A linear term arises by choosing $b_j\varepsilon$ from exactly one factor and the constant term from every other factor. Summing over all choices gives
$$
f(a+\varepsilon b)=f(a)+\varepsilon\sum_{j=1}^n
\frac{\partial f}{\partial T_j}(a)b_j.
$$

This calculation involves no division by factorials, so the formula holds in every characteristic.

**Lifts and derivations.** To lift an evaluation map on a polynomial ring, we can add an arbitrary linear term to the value of each variable. How much freedom do we have in an algebra with relations?

Let $A$ be a commutative ring and $B,R$ commutative $A$-algebras. Given an $A$-algebra map $u_0\colon B\to R$, consider its lifts along $p$.

![The dashed lift u recovers the given map u₀ on taking constant terms.](#fig-2)
*The condition $p\circ u=u_0$ fixes only the constant term of $u(x)=u_0(x)+D(x)\varepsilon$.*

Taking linear terms in the $A$-linear map $u$ gives an $A$-linear map $D$. Comparing linear terms in $u(xy)=u(x)u(y)$ gives
$$
D(xy)=u_0(x)D(y)+u_0(y)D(x).
$$
Conversely, if an $A$-linear map $D\colon B\to R$ satisfies this rule, taking $x=y=1$ gives $D(1)=2D(1)$, hence $D(1)=0$. Thus $u(x)=u_0(x)+D(x)\varepsilon$ preserves the unit and multiplication and defines a lift. Lifts therefore correspond naturally to [[derivation|derivations]] $D\in\operatorname{Der}_A(B,R)$, where $B$ acts on $R$ via $u_0$.

## Connections

**The tangent functor.** At the point $P$ of the parabola we fixed the constant terms of both coordinates and looked for all possible linear terms. The constant term map lets us impose the same condition without choosing coordinates.

Let $k$ be a field, $X$ a functor from commutative $k$-algebras to sets and $x\in X(k)$. For each $k$-algebra $R$ write $x_R$ for the point induced by $k\to R$. The following pullback defines the tangent functor at $x$.

![The fiber over x_R of the map induced by taking constant terms is the value of the tangent functor on R.](#fig-3)
*The fiber over $x_R$ is $T_xX(R)=\{z\in X(R[\varepsilon])\mid X(p)(z)=x_R\}$.*

To vary the test ring, write $p_R$ and $p_S$ for the two constant term maps. A $k$-algebra map $\alpha\colon R\to S$ acts on coefficients to give a map $\alpha[\varepsilon]$ commuting with these projections. Applying $X$ gives the following commutative square.

![The horizontal maps are induced by the map from R to S. Both vertical maps take constant terms.](#fig-4)
*Since $X(\alpha)(x_R)=x_S$, the top arrow sends the fiber over $x_R$ into the fiber over $x_S$, giving $T_xX(R)\to T_xX(S)$.*

Let $i_R\colon R\to R[\varepsilon]$ be the inclusion of constants. Since $p_R\circ i_R=\operatorname{id}_R$, the fiber $T_xX(R)$ has a canonical basepoint $X(i_R)(x_R)$ for any $X$. For a $k$-scheme $X$ and a $k$-rational point $x$, the Zariski tangent space $T_xX(k)$ is dual to the [[cotangent-space|cotangent space]] $\mathfrak m_x/\mathfrak m_x^2$.

For a group scheme $G$ over $k$, taking constant terms induces a group homomorphism $G(p_k)$. Its fiber over the identity $e$ is its kernel, giving the underlying vector space of the Lie algebra
$$
\operatorname{Lie}(G)=T_eG(k)=\ker\big(G(k[\varepsilon])\to G(k)\big).
$$

**Comparison with a product ring.** Both $k\times k$ and $k[\varepsilon]$ have dimension two over $k$. The spectrum of the product is a disjoint union of two points, so for a $k$-scheme $X$ we have
$$
X(k\times k)\cong X(k)\times X(k).
$$
Here the two points can be chosen independently. A $k[\varepsilon]$-point gives a single point together with a tangent vector there.

**Derived lifts.** Let $u_0\colon B\to R$ be a map of animated $A$-algebras, let $M$ be a connective $R$-module and take $n\ge0$. Replace the dual numbers by the split extension $R\oplus M[n]$. A lift now consists of a map $u\colon B\to R\oplus M[n]$ and a specified homotopy $p_R\circ u\simeq u_0$, where $p_R$ is the projection on the right below.

![The split extension on the left is the pullback along u₀ of the one on the right.](#fig-5)
*At the upper left, $M$ is viewed as a $B$-module via $u_0$.*

By the pullback property these data amount to a section of $B\oplus M[n]\to B$ in animated $A$-algebras. By the universal property of the [[cotangent-complex|cotangent complex]], the anima of lifts is equivalent to
$$
\operatorname{Map}_{\mathsf D(B)}(\mathbb L_{B/A},M[n]).
$$
For classical rings $A,B,R$, with $M=R$ and $n=0$, the mapping anima is discrete. Compatibility reduces to the equality $p_R\circ u=u_0$, and we recover the set of derivations above.

# 图源 / Figure sources

```tikz fig-1
\begin{tikzpicture}[x=1.92cm,y=.71cm,>=Latex]
\draw[->,gray] (-.14,0)--(3.03,0) node[right] {$x$};
\draw[->,gray] (0,-.14)--(0,6.86) node[above] {$y$};
\draw[teal!65!black,very thick,domain=-.08:2.52,samples=80] plot (\x,{\x*\x});
\draw[thin,dotted] (0,4) node[left] {$4$}--(2,4)--(2,0) node[below] {$2$};
\draw[teal!70!black,dashed,thick] (1,0)--(2.65,6.60);
\draw[->,red!65!black,very thick] (2,4)--(2.43,5.72);
\fill[red!65!black] (2,4) circle (2.1pt) node[below right] {$P$};
\node[teal!65!black] at (1.13,2.60) {$y=x^2$};
\node[red!65!black] at (2.91,5.28) {$(a,4a)$};
\end{tikzpicture}
```

```tikz fig-2
\begin{tikzcd}[column sep=3.5em,row sep=1.9em]
& R[\varepsilon]\arrow[d,"p"]\\
B\arrow[ur,dashed,"u"]\arrow[r,"u_0"']&R
\end{tikzcd}
```

```tikz fig-3
\begin{tikzcd}[column sep=3em,row sep=2.2em]
T_xX(R) \arrow[r,hook] \arrow[d] \arrow[dr,phantom,"\lrcorner",very near start] & X(R[\varepsilon]) \arrow[d,"X(p)"]\\
\{x_R\}\arrow[r,hook] & X(R)
\end{tikzcd}
```

```tikz fig-4
\begin{tikzcd}[column sep=3em,row sep=2.1em]
X(R[\varepsilon])\arrow[r,"{X(\alpha[\varepsilon])}"] \arrow[d,"{X(p_R)}"'] & X(S[\varepsilon])\arrow[d,"{X(p_S)}"]\\
X(R)\arrow[r,"{X(\alpha)}"'] & X(S)
\end{tikzcd}
```

```tikz fig-5
\begin{tikzcd}[column sep=3.8em,row sep=2.3em]
B\oplus M[n] \arrow[r,"{u_0\oplus 1}"] \arrow[d,"p_B"'] \arrow[dr,phantom,"\lrcorner",very near start] & R\oplus M[n]\arrow[d,"p_R"]\\
B\arrow[r,"u_0"']&R
\end{tikzcd}
```
