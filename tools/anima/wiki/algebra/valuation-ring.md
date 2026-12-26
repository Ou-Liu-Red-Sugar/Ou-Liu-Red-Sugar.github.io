+++
order = 39
tags = ["GCM5", "GNMA", "GTKK", "GXHG"]
catalog_order = 217
related = ["discrete-valuation-ring-dvr", "valuative-criterion", "function-field", "residue-field", "normal-scheme", "prufer-pair", "valuative-dimension", "local-ring", "flatness", "noetherian", "quotient-line", "proper-morphism", "nakayama-lemma"]
glossary = ["I:valuation ring"]

[[references]]
author = "The Stacks Project Authors"
title = "Valuation rings"
url = "https://stacks.math.columbia.edu/tag/00I8"
lang = "en"
locators = [{ locator = "§10.50 (Tag 00I8)" }]

[[references]]
author = "The Stacks Project Authors"
title = "Noetherian valuative criterion"
url = "https://stacks.math.columbia.edu/tag/0CM1"
lang = "en"
locators = [{ locator = "§32.15 (Tag 0CM1)" }]
+++

# 赋值环

设 $k$ 是域。每个非零 Laurent 级数都可以写成
$$
x=t^n u,\qquad n\in\mathbb Z,\quad u\in k[[t]]^\times.
$$
这里 $n$ 是最低次项的指数。若 $n\geq 0$，则 $x$ 是幂级数。若 $n<0$，它的倒数 $t^{-n}u^{-1}$ 就是幂级数。特别地，$n=0$ 时，$x$ 和 $x^{-1}$ 都在 $k[[t]]$ 中。

Laurent 级数域 $k((t))$ 是 $k[[t]]$ 的分式域。对每个非零的 $x\in k((t))$，$x$ 和 $x^{-1}$ 至少有一个属于 $k[[t]]$，这正是**赋值环**的定义条件。

## 定义

设 $V$ 是整环，$K$ 是它的分式域。若对每个 $x\in K^\times$ 都有
$$
x\in V\qquad\text{或}\qquad x^{-1}\in V,
$$
则称 $V$ 为 $K$ 的**赋值环**。

## 等价刻画

**整除与理想.** 对非零元 $a,b\in V$，把定义用于 $x=b/a$，便得到
$$
a\mid b\quad\text{或}\quad b\mid a.
$$
反过来，每个非零分式都有这种写法，所以只需检验任意两个主理想都能比较大小。这也等价于所有理想按包含关系全序。事实上，若理想 $I,J$ 互不包含，从 $I\setminus J$ 和 $J\setminus I$ 各取一个元素，就会得到两个不可比的主理想。

**值群.** 两个非零 Laurent 级数的最低次数相同，恰好说明它们的商是幂级数环中的单位。对一般的赋值环 $V$，也把相差一个单位因子的元素归为一类。取商群并用加法记群运算，令
$$
\Gamma=K^\times/V^\times,\qquad v(x)=[x].
$$
用整除关系定义 $\Gamma$ 上的序。
$$
v(x)\le v(y)\quad\Longleftrightarrow\quad y/x\in V.
$$
这个条件不随代表元的选取而改变。若两个方向都成立，$y/x$ 就是单位。由赋值环的定义，任意两个值都能比较。同时乘以同一个非零元不改变比值，故 $\Gamma$ 是全序交换群，称为**值群**。

规定 $v(0)=+\infty$，它大于每个群元素，与任何值相加仍为 $+\infty$。当 $x\ne0$ 且 $v(x)\le v(y)$ 时，$(x+y)/x=1+y/x\in V$，故 $v(x+y)\ge v(x)$。这样得到的**赋值**满足
$$
\begin{aligned}
v(xy)&=v(x)+v(y),\\
v(x+y)&\geq\min\{v(x),v(y)\}.
\end{aligned}
$$
反过来，给定域 $K$ 上的赋值 $v$，由于 $v(x^{-1})=-v(x)$，下面的子环就是赋值环。值群取赋值的像 $v(K^\times)$。
$$
V=\{x\in K\mid v(x)\ge0\}.
$$

**剩余域.** 一个非零元与它的倒数都在 $V$ 中，恰好意味着它的赋值为零。由赋值不等式，环中的非单位元构成理想
$$
\mathfrak m_V=\{x\in K\mid v(x)>0\}.
$$
每个真理想都包含在 $\mathfrak m_V$ 中，故 $V$ 是[[local-ring|局部环]]，[[residue-field|剩余域]]为 $\kappa(V)=V/\mathfrak m_V$。

## 例子

**离散赋值.** 在开头的例子中，值群是 $\mathbb Z$。取 $x=t^{-2}(1+t)$，它的赋值是 $-2$。

![整数轴上负二和正二互为相反数，分别标出级数与倒数的赋值。](#fig-1)
*赋值为零的元素是单位，赋值为正整数的元素恰是极大理想 $(t)$ 内的非零元。*

将倒数展开，得到
$$
x^{-1}=t^2(1-t+t^2-\cdots)\in(t),\qquad v(x^{-1})=2.
$$

**稠密的值群.** 在 Puiseux 级数域 $K=\bigcup_{n\ge1}k((t^{1/n}))$ 中仍取最低次项的指数，值群变为 $\mathbb Q$。赋值环 $V$ 的极大理想 $\mathfrak m=(t^{1/n}\mid n\ge1)$ 满足 $\mathfrak m^2=\mathfrak m$，因为 $t^{1/n}=(t^{1/(2n)})^2$。若 $\mathfrak m$ 有限生成，[[nakayama-lemma|Nakayama 引理]]就会给出 $\mathfrak m=0$。因此 $V$ 不是 Noether 环。

## 性质

**支配.** 设 $A,B$ 是域 $K$ 的局部子环。若 $A\subseteq B$ 且 $\mathfrak m_A=\mathfrak m_B\cap A$，就说 $B$ 支配 $A$。$K$ 的赋值环恰是这个偏序下的极大元（Stacks Project，§10.50）。要看赋值环 $V$ 为什么极大，设 $B$ 支配 $V$。若 $x\in B\setminus V$，那么 $x^{-1}\in\mathfrak m_V\subseteq\mathfrak m_B$，这与 $x^{-1}$ 在 $B$ 中可逆矛盾。

**整闭性.** 赋值环在分式域中整闭。若 $x\in K\setminus V$ 满足 $V$-系数首一方程 $x^n+a_{n-1}x^{n-1}+\cdots+a_0=0$，则由 $x\notin V$ 得 $x^{-1}\in\mathfrak{m}_V\subseteq V$，两边同乘 $x^{1-n}$ 就得到矛盾。
$$
x = -(a_{n-1} + a_{n-2}x^{-1} + \cdots + a_0 x^{1-n}) \in V.
$$

**无挠与平坦.** 由值群的序可知，有限生成理想由赋值最小的生成元单独生成。
$$
(a_1,\ldots,a_r)=(a_j),\qquad v(a_j)=\min_i v(a_i).
$$
要检验 $V$-模 $M$ 是否[[flatness|平坦]]，只需检查对每个有限生成理想 $I$，映射 $I\otimes_V M\to M$ 是否单射。若 $I=(a)\ne0$，通过 $V\simeq I$，这条映射就是在 $M$ 上乘以 $a$。因此 $M$ 平坦当且仅当它无挠。

**Noether 条件.** 若赋值环 $V$ 不是域，则它是 [[noetherian|Noether 环]]当且仅当它是[[discrete-valuation-ring-dvr|离散赋值环]]，即值群与 $\mathbb Z$ 保序同构。

一般的 Noether 局部整环未必是赋值环。例如，$R=k[x,y]_{(x,y)}$ 既不含 $x/y$ 也不含 $y/x$。它的极大理想 $\mathfrak m=(x,y)$ 无挠，却不平坦。事实上，考虑自由消解
$$
0\to R\xrightarrow{(-y,x)^{\mathsf T}}R^2
\xrightarrow{(x,y)}\mathfrak m\to0.
$$
与 $k=R/\mathfrak m$ 作张量积后，左边的矩阵变为零，故 $\operatorname{Tor}_1^R(\mathfrak m,k)\simeq k$。

## 关联

**赋值判别法.** 要将射影空间的 $K$-点 $[x_0:\cdots:x_n]$ 延拓为 $V$-点，也可以选一个赋值最小的坐标 $x_j$ 作分母。这样每个 $x_i/x_j$ 都在 $V$ 中，且第 $j$ 个比值为 $1$。因此下式给出一条[[quotient-line|商线]]。
$$
V^{n+1}\twoheadrightarrow V,\qquad e_i\longmapsto x_i/x_j.
$$
扩张纯量到 $K$ 就得到原来的点。又因射影空间分离，延拓唯一。对一般的概形态射 $f\colon X\to Y$，[[valuative-criterion|赋值判别法]]也涉及这样的延拓问题。下图中 $j$ 由 $V\hookrightarrow K$ 诱导。给定实线所成的交换方块，$x$ 能否沿 $j$ 延拓为 $y$ 上方的 $V$-点？

![已知 X 的 K 点和 Y 的 V 点，虚线表示所求延拓。](#fig-2)
*虚线须满足 $\tilde y\circ j=x$ 和 $f\circ\tilde y=y$。*

设 $f$ 有限型且拟分离。它[[proper-morphism|紧合]]当且仅当对每个赋值环 $V$，每个这样的方块都有唯一的提升。若 $Y$ 局部 Noether，只检验离散赋值环就够了。

**赋值维数.** 还可以用赋值环之间的包含关系来量度概形 $X$ 的维数。固定仿射开集 $\operatorname{Spec}A\subseteq X$ 和素理想 $\mathfrak p\subset A$，令 $B=A/\mathfrak p$，考察赋值环的严格上升链
$$
B\subseteq V_0\subsetneq\cdots\subsetneq V_r\subseteq\operatorname{Frac}(B).
$$
让仿射开集和素理想都变化，所有这些长度 $r$ 的上确界就是 $X$ 的[[valuative-dimension|赋值维数]]。若 $X$ 拟紧、拟分离且赋值维数有限，这个数给出了 $X$ 上有限表现概形的 cdh 意象的同伦维数上界。

# valuation ring

Let $k$ be a field. Every nonzero Laurent series has the form
$$
x=t^n u,\qquad n\in\mathbb Z,\quad u\in k[[t]]^\times.
$$
Here $n$ is the lowest exponent with nonzero coefficient. If $n\geq 0$, then $x$ is a power series. If $n<0$, its inverse $t^{-n}u^{-1}$ is a power series. When $n=0$, both $x$ and $x^{-1}$ belong to $k[[t]]$.

The Laurent series field $k((t))$ is the fraction field of $k[[t]]$. For every nonzero element of this field, either the element or its inverse belongs to the ring. This is the defining property of a **valuation ring**.

## Definition

Let $V$ be an integral domain with fraction field $K$. We call $V$ a **valuation ring** of $K$ if, for every $x\in K^\times$,
$$
x\in V\qquad\text{or}\qquad x^{-1}\in V.
$$


## Equivalent characterizations

**Divisibility and ideals.** For nonzero $a,b\in V$, apply the definition to $x=b/a$ to obtain
$$
a\mid b\quad\text{or}\quad b\mid a.
$$
Conversely, every nonzero fraction has this form, so it suffices to check that any two principal ideals are comparable. Equivalently, all ideals are totally ordered by inclusion. Indeed, if $I,J$ were incomparable, an element of $I\setminus J$ and one of $J\setminus I$ would generate incomparable principal ideals.

**Value group.** Two nonzero Laurent series have the same lowest exponent precisely when their ratio is a unit in the power series ring. For a general valuation ring $V$, identify elements that differ by a unit in the same way. Write the quotient group additively and set
$$
\Gamma=K^\times/V^\times,\qquad v(x)=[x].
$$
Order $\Gamma$ by divisibility.
$$
v(x)\le v(y)\quad\Longleftrightarrow\quad y/x\in V.
$$
The condition is independent of representatives. If it holds in both directions, $y/x$ is a unit. Any two values are comparable by the valuation ring condition. Multiplication by a common nonzero factor leaves the ratio unchanged, so $\Gamma$ is a totally ordered abelian group, called the **value group**.

Put $v(0)=+\infty$, greater than every element of $\Gamma$ and absorbing under addition. If $x\ne0$ and $v(x)\le v(y)$, then $(x+y)/x=1+y/x\in V$, so $v(x+y)\ge v(x)$. Thus the resulting **valuation** satisfies
$$
\begin{aligned}
v(xy)&=v(x)+v(y),\\
v(x+y)&\geq\min\{v(x),v(y)\}.
\end{aligned}
$$
Conversely, for a valuation $v$ on a field $K$, the identity $v(x^{-1})=-v(x)$ makes the following subring a valuation ring. Its value group is the image $v(K^\times)$.
$$
V=\{x\in K\mid v(x)\ge0\}.
$$

**Residue field.** A nonzero element and its inverse both lie in $V$ exactly when its value is zero. By the valuation inequality, the nonunits form the ideal
$$
\mathfrak m_V=\{x\in K\mid v(x)>0\}.
$$
Every proper ideal lies in $\mathfrak m_V$, so $V$ is a [[local-ring|local ring]] with [[residue-field|residue field]] $\kappa(V)=V/\mathfrak m_V$.

## Examples

**Discrete valuation.** The opening example has value group $\mathbb Z$. Take $x=t^{-2}(1+t)$, of value $-2$.

![On the integer axis, the series and its inverse have opposite values, minus two and two.](#fig-1)
*Value zero corresponds to units. Positive values correspond to nonzero elements of the maximal ideal $(t)$.*

Expanding the inverse gives
$$
x^{-1}=t^2(1-t+t^2-\cdots)\in(t),\qquad v(x^{-1})=2.
$$

**A dense value group.** On the field of Puiseux series $K=\bigcup_{n\ge1}k((t^{1/n}))$, the same rule gives the value group $\mathbb Q$. The maximal ideal $\mathfrak m=(t^{1/n}\mid n\ge1)$ of the valuation ring $V$ satisfies $\mathfrak m^2=\mathfrak m$ since $t^{1/n}=(t^{1/(2n)})^2$. If $\mathfrak m$ were finitely generated, [[nakayama-lemma|Nakayama's lemma]] would give $\mathfrak m=0$. Thus $V$ is not Noetherian.

## Properties

**Domination.** For local subrings $A,B$ of a field $K$, we say that $B$ dominates $A$ if $A\subseteq B$ and $\mathfrak m_A=\mathfrak m_B\cap A$. The valuation rings of $K$ are exactly the maximal elements for this order (Stacks Project, §10.50). To see maximality, suppose $B$ dominates a valuation ring $V$ of $K$. If $x\in B\setminus V$, then $x^{-1}\in\mathfrak m_V\subseteq\mathfrak m_B$, contradicting its invertibility in $B$.

**Integral closure.** Every valuation ring is integrally closed in $K$. If $x\in K\setminus V$ satisfied $x^n+a_{n-1}x^{n-1}+\cdots+a_0=0$ with $a_i\in V$, then $x^{-1}\in\mathfrak{m}_V\subseteq V$ and multiplying by $x^{1-n}$ would yield the contradiction
$$
x = -(a_{n-1} + a_{n-2}x^{-1} + \cdots + a_0 x^{1-n}) \in V.
$$

**Torsion and flatness.** By the order on the value group, any generator of least value generates the whole ideal.
$$
(a_1,\ldots,a_r)=(a_j),\qquad v(a_j)=\min_i v(a_i).
$$
To test [[flatness|flatness]] of a $V$-module $M$, it suffices to check injectivity of $I\otimes_V M\to M$ for each finitely generated ideal $I$. If $I=(a)\ne0$, identifying $I$ with $V$ turns this map into multiplication by $a$ on $M$. Thus $M$ is flat if and only if it is torsion-free.

**The Noetherian condition.** A valuation ring that is not a field is [[noetherian|Noetherian]] if and only if it is a [[discrete-valuation-ring-dvr|discrete valuation ring]], with value group order-isomorphic to $\mathbb Z$.

A Noetherian local domain need not be a valuation ring. For instance, $R=k[x,y]_{(x,y)}$ contains neither $x/y$ nor $y/x$. Its maximal ideal $\mathfrak m=(x,y)$ is torsion-free but not flat. Indeed, take the free resolution
$$
0\to R\xrightarrow{(-y,x)^{\mathsf T}}R^2
\xrightarrow{(x,y)}\mathfrak m\to0.
$$
After tensoring with $k=R/\mathfrak m$, the left matrix becomes zero, so $\operatorname{Tor}_1^R(\mathfrak m,k)\simeq k$.

## Connections

**Valuative criterion.** To extend a point $[x_0:\cdots:x_n]\in\mathbb P^n(K)$ to a $V$-point, choose a coordinate $x_j$ of least value as denominator. Each ratio $x_i/x_j$ lies in $V$, and the $j$th is $1$. Hence the following map defines a [[quotient-line|quotient line]].
$$
V^{n+1}\twoheadrightarrow V,\qquad e_i\longmapsto x_i/x_j.
$$
Extending scalars to $K$ recovers the original point. Separatedness of projective space gives uniqueness. For a general morphism of schemes $f\colon X\to Y$, the [[valuative-criterion|valuative criterion]] asks a similar question. Let $j$ be induced by $V\hookrightarrow K$. Given the commutative square of solid arrows, does $x$ extend along $j$ to a $V$-point over $y$?

![The dashed lift extends the point over the fraction field while preserving the given map to the base.](#fig-2)
*The lift must satisfy $\tilde y\circ j=x$ and $f\circ\tilde y=y$.*

Suppose $f$ is of finite type and quasi-separated. It is [[proper-morphism|proper]] if and only if every such square has a unique lift for every valuation ring $V$. When $Y$ is locally Noetherian, testing discrete valuation rings suffices.

**Valuative dimension.** Inclusions of valuation rings give another notion of dimension for a scheme $X$. Fix an affine open $\operatorname{Spec}A\subseteq X$ and a prime $\mathfrak p\subset A$. Set $B=A/\mathfrak p$ and consider strict chains of valuation rings
$$
B\subseteq V_0\subsetneq\cdots\subsetneq V_r\subseteq\operatorname{Frac}(B).
$$
The supremum of the lengths $r$ over all such choices is the [[valuative-dimension|valuative dimension]] of $X$. If $X$ is quasi-compact and quasi-separated and this dimension is finite, it bounds the homotopy dimension of the cdh topos of finitely presented $X$-schemes.

# 图源 / Figure sources

```tikz fig-1
\begin{tikzpicture}[x=1.1cm,y=1cm,>=Latex]
\draw[->](-3.55,0)--(3.6,0)node[right]{$\mathbb Z$};
\foreach \a in {-3,...,3}{\draw(\a,0.06)--(\a,-0.07) node[below,font=\small]{$\a$};}
\fill[teal!65!black](0,0)circle(2pt)node[above=2pt]{$v(u)$};
\fill[red!65!black](-2,0)circle(2pt)node[above left]{$v(x)$};
\fill[red!65!black](2,0)circle(2pt)node[above right]{$v(x^{-1})$};
\draw[red!65!black,->,thick] (-1.95,0.1) .. controls (-0.95,1.7) and (0.95,1.7)..node[above]{$x\mapsto x^{-1}$}(1.95,0.1);
\end{tikzpicture}
```

```tikz fig-2
\begin{tikzcd}[column sep=3.6em, row sep=2.5em]
\operatorname{Spec} K \arrow[r, "x"] \arrow[d, "j"'] & X \arrow[d, "f"] \\
\operatorname{Spec} V \arrow[r, "y"'] \arrow[ur, dashed, draw=teal!65!black, text=teal!65!black, "{\tilde{y}}"] & Y
\end{tikzcd}
```
