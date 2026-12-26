+++
order = 21
catalog_order = 54
related = ["tangent-space", "cotangent-space", "derivation", "square-zero-extension", "fat-point"]
aliases = ["dual numbers"]
keywords = ["dual numbers, ring of"]
glossary = ["I:dual numbers, ring of"]

[[references]]
author = "The Stacks Project Authors"
title = "Tangent spaces"
url = "https://stacks.math.columbia.edu/tag/0B28"
lang = "en"
locators = [{ locator = "§33.16 (Tag 0B28)" }]
+++

# 对偶数环

把 $2$ 换成 $2+h$，它的平方就从 $4$ 变成了 $4+4h+h^2$。若只关心一次项，可以规定 $h^2=0$。这样做以后，怎样保证还能唯一读出 $h$ 的系数？

## 定义

设 $R$ 是交换环。$R$ 上的**对偶数环**是商环
$$
R[\varepsilon]=R[T]/(T^2),\qquad \varepsilon=\bar T.
$$
这里 $\varepsilon$ 起着刚才 $h$ 的作用。除以首一多项式 $T^2$ 得到的余式是唯一的，所以每个元素都唯一写成 $a+b\varepsilon$，其中 $a,b\in R$。加法按分量计算。由于 $\varepsilon^2=0$，乘法为
$$
(a+b\varepsilon)(c+d\varepsilon)=ac+(ad+bc)\varepsilon.
$$

## 例子

**抛物线的切线.** 设 $k$ 是域。给抛物线 $y=x^2$ 上的点 $P=(2,4)$ 的两个坐标各添一个一次项，得到 $(2+a\varepsilon,4+b\varepsilon)$。要使它仍满足方程，就得有
$$
4+b\varepsilon=(2+a\varepsilon)^2=4+4a\varepsilon.
$$
比较系数可知 $b=4a$。因此所有允许的一阶变化 $(a,b)$ 恰好构成一条直线。

![实抛物线在点 P 处的切线和沿切线的一个向量。](#fig-1)
*在实平面中把向量 $(a,4a)$ 的起点放在 $P$，它的终点就落在虚线 $y-4=4(x-2)$ 上。*

**尖点处的二阶条件.** 对曲线 $y^2=x^3$，原点处的情形不同。代入 $(a\varepsilon,b\varepsilon)$ 后，两边自动为零，所以原点处的 [[tangent-space|Zariski 切空间]]是整个 $k^2$。若再保留二次项，哪些切向量还可以提升？

在 $k[T]/(T^3)$ 中，任何提升都具有以下形式。
$$
x=aT+a'T^2,\qquad y=bT+b'T^2.
$$
这时 $y^2-x^3=b^2T^2$。由于 $k$ 是域，恰好是 $b=0$ 的切向量能提升。

## 性质

**取常数项.** 记 $i\colon R\to R[\varepsilon]$ 为常数的包含映射，$p(a+b\varepsilon)=a$。由于 $p\circ i=\operatorname{id}_R$ 且 $\ker p=R\varepsilon$ 的平方为零，$p$ 给出分裂的[[square-zero-extension|平方为零扩张]]。每个素理想都含 $\varepsilon$，所以 $p$ 诱导的闭浸入
$$
\operatorname{Spec}R\hookrightarrow\operatorname{Spec}R[\varepsilon],
$$
在底空间上是同胚。若 $R=k$ 是域，右边就是一个点的一阶加厚。它的极大理想是以 $\varepsilon$ 为基的一维 $k$-向量空间，且平方为零，因而切空间是一维的。

元素 $a+b\varepsilon$ 可逆当且仅当 $a$ 可逆。必要性来自取常数项，充分性由逆元公式给出。
$$
(a+b\varepsilon)^{-1}=a^{-1}-a^{-2}b\varepsilon.
$$
把单位写成 $a(1+c\varepsilon)$ 就得到群同构
$$
R^\times\times(R,+)\xrightarrow{\sim}R[\varepsilon]^\times,\qquad
(a,c)\longmapsto a(1+c\varepsilon).
$$

**一阶 Taylor 公式.** 取 $f\in R[T_1,\ldots,T_n]$ 和 $a,b\in R^n$。展开每个单项式时，含两个或更多 $\varepsilon$ 的项都为零。因此不必除以阶乘，在任意特征下都有
$$
f(a+\varepsilon b)=f(a)+\varepsilon\sum_{j=1}^n
\frac{\partial f}{\partial T_j}(a)b_j.
$$

**提升与导子.** 把多项式环换成任意 $A$-代数 $B$。给定 $A$-代数同态 $u_0\colon B\to R$，要把它提升到对偶数环，就要为每个 $x\in B$ 指定一次项。

![给定 u₀，虚线提升 u 取常数项后回到 u₀。](#fig-2)
*条件 $p\circ u=u_0$ 只确定了 $u(x)=u_0(x)+D(x)\varepsilon$ 中的常数项。*

由于 $u$ 是 $A$-线性的，取一次项所得的 $D$ 也是 $A$-线性的。在等式 $u(xy)=u(x)u(y)$ 两边比较一次项得到
$$
D(xy)=u_0(x)D(y)+u_0(y)D(x).
$$
反过来，每个满足此式的 $A$-线性映射都给出一个提升。于是提升与[[derivation|导子]] $D\in\operatorname{Der}_A(B,R)$ 自然一一对应，其中 $B$ 通过 $u_0$ 作用在 $R$ 上。

## 关联

**切函子.** 在抛物线的例子里，取常数项就回到了指定的点 $P$。一般地，设 $X$ 是从 $k$-代数到集合的函子，$x\in X(k)$。对每个 $k$-代数 $R$，记 $x_R$ 为 $x$ 在 $R$ 上给出的点。下面的拉回方块定义了 $x$ 处的切函子。

![取常数项诱导的映射在 x_R 上方的纤维是切函子在 R 上的值。](#fig-3)
*固定 $x_R$ 后，$T_xX(R)=\{z\in X(R[\varepsilon])\mid X(p)(z)=x_R\}$。*

若 $\alpha\colon R\to S$ 是 $k$-代数同态，则按系数作用的映射 $\alpha[\varepsilon]$ 与取常数项相容。对它们施以 $X$ 就得到交换图。

![横向由 R 到 S 的同态诱导，两边的纵向映射取常数项。](#fig-4)
*由于 $X(\alpha)(x_R)=x_S$，上方的映射把 $x_R$ 上方的纤维送到 $x_S$ 上方的纤维，给出 $T_xX(R)\to T_xX(S)$。*

一般地 $T_xX$ 取值于集合。当 $X$ 是 $k$-概形时，$T_xX(k)$ 是 $x$ 处的 Zariski 切空间，即[[cotangent-space|余切空间]] $\mathfrak m_x/\mathfrak m_x^2$ 的对偶。若 $X=G$ 是群概形，单位元 $e$ 处的切空间给出 Lie 代数的底向量空间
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

由拉回的泛性质，给出这样的提升，等价于给出投影 $B\oplus M[n]\to B$ 的截面。因此由[[cotangent-complex|余切复形]]的泛性质，提升所成的生象等价于
$$
\operatorname{Map}_{\mathsf D(B)}(\mathbb L_{B/A},M[n]).
$$
当 $A,B,R$ 是经典环，$M=R$ 且 $n=0$ 时，映射生象是静止的。此时相容条件就是等式 $p_R\circ u=u_0$，于是得到上面的导子集合。

# ring of dual numbers

Replacing $2$ by $2+h$ changes its square from $4$ to $4+4h+h^2$. To keep just the constant and linear terms, we can impose $h^2=0$. Can we still recover the coefficient of $h$ uniquely?

## Definition

Let $R$ be a commutative ring. The **ring of dual numbers** over $R$ is the quotient
$$
R[\varepsilon]=R[T]/(T^2),\qquad \varepsilon=\bar T.
$$
The class $\varepsilon$ of $T$ plays the role of $h$. Division by the monic polynomial $T^2$ gives a unique remainder, so every element has a unique expression $a+b\varepsilon$ with $a,b\in R$. Addition is componentwise, and $\varepsilon^2=0$ gives
$$
(a+b\varepsilon)(c+d\varepsilon)=ac+(ad+bc)\varepsilon.
$$

## Examples

**Tangent to a parabola.** Let $k$ be a field. Add a linear term to each coordinate of $P=(2,4)$ on the parabola $y=x^2$. For $(2+a\varepsilon,4+b\varepsilon)$ to satisfy the equation we need
$$
4+b\varepsilon=(2+a\varepsilon)^2=4+4a\varepsilon.
$$
Comparing coefficients gives $b=4a$. Thus the allowed first-order changes $(a,b)$ form a line.

![The real parabola with its tangent at P and a vector along the tangent.](#fig-1)
*Over the reals, a vector $(a,4a)$ based at $P$ ends on the dashed line $y-4=4(x-2)$.*

**Second-order conditions at a cusp.** On the curve $y^2=x^3$ at the origin, substituting $(a\varepsilon,b\varepsilon)$ makes both sides vanish for every $a,b\in k$. Thus the [[tangent-space|Zariski tangent space]] there is all of $k^2$. Which tangent vectors still lift if we keep quadratic terms?

Over $k[T]/(T^3)$ any lift has the form
$$
x=aT+a'T^2,\qquad y=bT+b'T^2.
$$
Now $y^2-x^3=b^2T^2$. Since $k$ is a field, a lift exists exactly when $b=0$.

## Properties

**Taking the constant term.** Let $i\colon R\to R[\varepsilon]$ be the inclusion of constants and put $p(a+b\varepsilon)=a$. The map $p$ is a split [[square-zero-extension|square-zero extension]] since $p\circ i=\operatorname{id}_R$ and $(\ker p)^2=(R\varepsilon)^2=0$. Every prime ideal contains $\varepsilon$, so the closed immersion induced by $p$,
$$
\operatorname{Spec}R\hookrightarrow\operatorname{Spec}R[\varepsilon],
$$
is a homeomorphism on underlying spaces. Over a field $k$, the scheme on the right is a first-order thickening of a point. Its maximal ideal has $k$-basis $\{\varepsilon\}$ and square zero, so its tangent space is one-dimensional.

An element $a+b\varepsilon$ is invertible precisely when $a$ is. Necessity follows by taking constant terms, and sufficiency follows from the inverse formula
$$
(a+b\varepsilon)^{-1}=a^{-1}-a^{-2}b\varepsilon.
$$
Factoring out the constant term gives a group isomorphism
$$
R^\times\times(R,+)\xrightarrow{\sim}R[\varepsilon]^\times,\qquad
(a,c)\longmapsto a(1+c\varepsilon).
$$

**First-order Taylor formula.** Take $f\in R[T_1,\ldots,T_n]$ and $a,b\in R^n$. In the expansion of each monomial every term with two or more factors of $\varepsilon$ vanishes. Without dividing by factorials we obtain, in any characteristic,
$$
f(a+\varepsilon b)=f(a)+\varepsilon\sum_{j=1}^n
\frac{\partial f}{\partial T_j}(a)b_j.
$$

**Lifts and derivations.** Replace the polynomial ring by any $A$-algebra $B$. To lift an $A$-algebra map $u_0\colon B\to R$ to the dual numbers we must specify a linear term for each $x\in B$.

![The dashed lift u recovers the given map u₀ on taking constant terms.](#fig-2)
*The condition $p\circ u=u_0$ fixes only the constant term of $u(x)=u_0(x)+D(x)\varepsilon$.*

Taking linear terms in the $A$-linear map $u$ gives an $A$-linear map $D$. Comparing linear terms in $u(xy)=u(x)u(y)$ gives
$$
D(xy)=u_0(x)D(y)+u_0(y)D(x).
$$
Conversely, every $A$-linear map satisfying this rule gives a lift. Lifts therefore correspond naturally to [[derivation|derivations]] $D\in\operatorname{Der}_A(B,R)$, where $B$ acts on $R$ via $u_0$.

## Connections

**The tangent functor.** On the parabola, taking constant terms recovers the specified point $P$. In general let $X$ be a functor from $k$-algebras to sets and $x\in X(k)$. For each $k$-algebra $R$ let $x_R$ be the induced point. The following pullback defines the tangent functor at $x$.

![The fiber over x_R of the map induced by taking constant terms is the value of the tangent functor on R.](#fig-3)
*For the fixed point $x_R$ we get $T_xX(R)=\{z\in X(R[\varepsilon])\mid X(p)(z)=x_R\}$.*

A $k$-algebra map $\alpha\colon R\to S$ acts on coefficients to give $\alpha[\varepsilon]$. This commutes with taking constant terms. Applying $X$ gives the commutative square below.

![The horizontal maps are induced by the map from R to S. Both vertical maps take constant terms.](#fig-4)
*Since $X(\alpha)(x_R)=x_S$, the top arrow sends the fiber over $x_R$ into the fiber over $x_S$, giving $T_xX(R)\to T_xX(S)$.*

In general $T_xX$ is set-valued. For a $k$-scheme $X$, $T_xX(k)$ is the Zariski tangent space at $x$, dual to the [[cotangent-space|cotangent space]] $\mathfrak m_x/\mathfrak m_x^2$. For a group scheme $G$ with identity $e$ this gives the vector space underlying its Lie algebra,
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

By the pullback property these data amount to a section of $B\oplus M[n]\to B$. By the universal property of the [[cotangent-complex|cotangent complex]], the anima of lifts is equivalent to
$$
\operatorname{Map}_{\mathsf D(B)}(\mathbb L_{B/A},M[n]).
$$
For classical rings $A,B,R$, with $M=R$ and $n=0$, the mapping anima are discrete. Compatibility reduces to the equality $p_R\circ u=u_0$, and we recover the set of derivations above.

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
