+++
order = 16
catalog_order = 366
related = ["terminal-object", "initial-object", "cofiber", "fiber", "stable-category"]
tags = ["GKMF", "GQ59", "G5H6"]
keywords = ["零态射", "zero morphism", "带基点范畴", "pointed category"]
+++

# 零对象

从任意集合 $X$ 到单点集 $*$ 都恰有一个映射。反过来，给出一个映射 $*\to X$ 就要在 $X$ 中选出一个元素。

若已经选定基点 $x_0\in X$，又要求映射保持基点，那么从 $*$ 到 $X$ 的映射也只有一个。它必须把唯一的点送到 $x_0$。因此，单点集在带基点集合范畴中既是始对象，又是终对象。兼有这两种性质的对象称为**零对象**。

## 定义

范畴 $\mathcal C$ 中的对象 $0$ 若同时是[[initial-object|始对象]]和[[terminal-object|终对象]]，就称为**零对象**。也就是说，对任意 $X,Y\in\mathcal C$ 都有
$$
\operatorname{Map}_{\mathcal C}(X,0)\simeq *
\simeq\operatorname{Map}_{\mathcal C}(0,Y).
$$
有零对象的范畴称为**带基点范畴**。

## 例子

**带基点对象.** 设 $\mathcal D$ 有终对象 $*$。给 $X$ 指定基点，就是给出态射 $x_0\colon *\to X$。这些带基点对象组成[[undercategory|仰范畴]] $\mathcal D_*=\mathcal D_{*/}$。

和引言中一样，单点对象 $\operatorname{id}_*\colon *\to *$ 是零对象。从它到 $(X,x_0)$ 的态射由一点 $x\colon *\to X$ 和映射生象 $\operatorname{Map}_{\mathcal D}(*,X)$ 中从 $x$ 到 $x_0$ 的一条路径组成。让 $x$ 沿这条路径移向 $x_0$，就把所有选法收缩到常值路径。

反过来，从 $(X,x_0)$ 映到单点对象时，先选态射 $p\colon X\to *$，再选同伦 $p x_0\simeq\operatorname{id}_*$。由于 $*$ 是终对象，两次选择所成的生象都可缩。

**经典范畴.** 映射生象是静止的，所以任意对象与零对象之间，两个方向都恰有一个态射。在开头的带基点集合中，$x$ 与 $x_0$ 之间有路径就意味着 $x=x_0$。例如对任意 $R$-模 $M$，同态 $0\to M$ 和 $M\to 0$ 都只能是零同态，故零模是零对象。

**复形.** 在[[derived-category|导出范畴]] $\mathcal D(R)$ 中，每个无圈复形 $C_\bullet$ 都是零对象。事实上，它的同调群全为零，故 $0\to C_\bullet$ 是拟同构，在导出范畴中成为等价。例如，两项复形
$$
0\longrightarrow R\xrightarrow{\operatorname{id}_R}R\longrightarrow 0
$$
在 $\mathcal D(R)$ 中等价于零复形。若 $R\ne 0$，它在链复形的经典范畴中却不同构于零复形。

**没有零对象的例子.** 在生象范畴中，始对象是 $\varnothing$，终对象是 $*$。从 $*$ 到 $\varnothing$ 连一个态射也没有，所以两者不等价。含幺交换环与保幺同态组成的范畴中，始对象 $\mathbb Z$ 与终对象零环也不同构。概形范畴中的空概形和 $\operatorname{Spec}\mathbb Z$ 同样如此。

## 性质

**唯一性.** 只要零对象存在，所有零对象就在[[core|群胚核]] $\mathcal C^\simeq$ 中组成可缩子生象。这可由始对象的唯一性得到，因为此时任一始对象都等价于零对象。

**零态射.** 有了零对象 $0$，对任意 $X,Y$ 都可以取经由 $0$ 的复合，得到**零态射** $0_{X,Y}$。

![零态射沿三角形的两腰分解为从 X 到 0，再从 0 到 Y 的态射。](#fig-1)
*两条虚线的选择各自组成可缩生象。它们的复合在 $\operatorname{Map}_{\mathcal C}(X,Y)$ 中选出基点。*

在带基点集合中，零态射就是取值为基点的常值映射。在带基点生象中，还配上基点处的常值路径。一般地，若有 $g\colon W\to X$ 和 $h\colon Y\to Z$，下式左边仍经由 $0$ 分解，故
$$
h\circ 0_{X,Y}\circ g\simeq 0_{W,Z}.
$$

**判别零对象.** 在带基点范畴中，
$$
X\simeq 0\quad\Longleftrightarrow\quad
\operatorname{id}_X\simeq 0_{X,X}.
$$
若 $X$ 是零对象，它的自映射生象可缩。反过来，若 $\operatorname{id}_X\simeq 0_{X,X}$，则 $X\to 0\to X$ 同伦于恒等态射。另一个复合 $0\to X\to 0$ 也同伦于恒等态射，因为 $\operatorname{Map}_{\mathcal C}(0,0)$ 可缩。

## 关联

**纤维与余纤维.** 设 $f\colon X\to Y$ 是带基点范畴中的态射。若下图左侧的拉回与右侧的推出存在，它们分别给出 $f$ 的[[fiber|纤维]]和[[cofiber|余纤维]]。

![左边沿从零对象到 Y 的态射拉回 f，右边沿从 X 到零对象的态射推出 f。](#fig-2)
*两个方块分别给出零同伦 $fp\simeq 0$ 和 $qf\simeq 0$。在 Abel 范畴中，$p$ 是 $f$ 的核，$q$ 是它的余核。*

**稳定性.** 在右边的方块中，若 $q$ 的纤维存在，它是否等价于原来的 $X$？当 $Y=0$ 时，$f$ 的余纤维是[[suspension|纬悬]] $\Sigma X$，而 $q$ 的纤维是[[loop-space|环路空间]] $\Omega\Sigma X$。

在带基点生象中取 $X=S^0=\{*,a\}$。它的纬悬是圆周。圆周上环路的路径分支由环绕数分类，因而
$$
\pi_0(S^0)=\{*,a\},\qquad
\pi_0(\Omega S^1)\cong\mathbb Z.
$$
所以这里 $\operatorname{fib}(q)$ 与 $X$ 不等价。

在[[stable-category|稳定范畴]]中，推出方块也都是拉回方块。因此右图中的 $X$ 正是 $q$ 的纤维。反过来，每个拉回方块也都是推出方块。于是纤维序列与余纤维序列重合，$\Omega$ 与 $\Sigma$ 互为逆等价。例如谱范畴 $\mathsf{Sp}$、导出范畴 $\mathcal D(R)$ 和稳定母题同伦范畴 $\mathsf{SH}(S)$ 都有这个性质。

# zero object

There is exactly one map from any set $X$ to the singleton $*$. A map in the opposite direction, $*\to X$, amounts to a choice of element of $X$.

If we have chosen a basepoint $x_0\in X$ and require maps to preserve basepoints, there is just one map from $*$ to $X$ as well. It must send the only point to $x_0$. Thus the singleton is both initial and terminal among pointed sets. An object with both properties is called a **zero object**.

## Definition

An object $0$ of a category $\mathcal C$ is a **zero object** if it is both [[initial-object|initial]] and [[terminal-object|terminal]]. This means that for all $X,Y\in\mathcal C$,
$$
\operatorname{Map}_{\mathcal C}(X,0)\simeq *
\simeq\operatorname{Map}_{\mathcal C}(0,Y).
$$
A category with a zero object is **pointed**.

## Examples

**Pointed objects.** Suppose $\mathcal D$ has a terminal object $*$. A basepoint of $X$ is a map $x_0\colon *\to X$. Pointed objects form the [[undercategory|undercategory]] $\mathcal D_*=\mathcal D_{*/}$.

As in the introduction, $\operatorname{id}_*\colon *\to *$ is a zero object. A map from it to $(X,x_0)$ consists of a point $x\colon *\to X$ and a path in $\operatorname{Map}_{\mathcal D}(*,X)$ from $x$ to $x_0$. Moving $x$ along this path contracts the anima of choices to the constant path at $x_0$.

In the other direction, choose a map $p\colon X\to *$ and a homotopy $p x_0\simeq\operatorname{id}_*$. Each choice ranges over a contractible anima because $*$ is terminal.

**Ordinary categories.** The mapping animae are static, so there is exactly one morphism in each direction between the zero object and any given object. For the pointed sets of the introduction, a path from $x$ to $x_0$ amounts to the equality $x=x_0$. Among $R$-modules, every map to or from the zero module must be the zero homomorphism, making the zero module a zero object.

**Complexes.** In the [[derived-category|derived category]] $\mathcal D(R)$, every acyclic complex $C_\bullet$ is a zero object. Its homology groups vanish, so $0\to C_\bullet$ is a quasi-isomorphism and becomes an equivalence in the derived category. For example, the two-term complex
$$
0\longrightarrow R\xrightarrow{\operatorname{id}_R}R\longrightarrow 0
$$
is equivalent to zero in $\mathcal D(R)$. For $R\ne 0$, it is not isomorphic to zero in the ordinary category of chain complexes.

**Categories without zero objects.** In the category of animae the initial object is $\varnothing$ and the terminal object is $*$. There is no map $*\to\varnothing$, so the two cannot be equivalent. In commutative rings with unital maps, the initial ring $\mathbb Z$ and the terminal zero ring are not isomorphic. The same holds for the empty scheme and $\operatorname{Spec}\mathbb Z$ among schemes.

## Properties

**Uniqueness.** If a zero object exists, the zero objects span a contractible subanima of the [[core|core]] $\mathcal C^\simeq$. This follows from uniqueness of initial objects, since every initial object is then equivalent to a zero object.

**Zero morphisms.** Given a zero object $0$, we can compose through $0$ to obtain the **zero morphism** $0_{X,Y}$ for any $X,Y$.

![The zero morphism factors along the two sides of the triangle from X to 0 and from 0 to Y.](#fig-1)
*Each dashed arrow has a contractible anima of choices. Their composite gives a basepoint of $\operatorname{Map}_{\mathcal C}(X,Y)$.*

For pointed sets the zero morphism is the constant map at the basepoint. For pointed animae we equip this map with the constant path at the basepoint. More generally, for $g\colon W\to X$ and $h\colon Y\to Z$, the composite on the left below still factors through $0$, so
$$
h\circ 0_{X,Y}\circ g\simeq 0_{W,Z}.
$$

**Recognizing zero objects.** In a pointed category,
$$
X\simeq 0\quad\Longleftrightarrow\quad
\operatorname{id}_X\simeq 0_{X,X}.
$$
If $X$ is zero, its endomorphism anima is contractible. Conversely, if $\operatorname{id}_X\simeq 0_{X,X}$, the composite $X\to 0\to X$ is homotopic to the identity. So is $0\to X\to 0$, since $\operatorname{Map}_{\mathcal C}(0,0)$ is contractible.

## Connections

**Fibers and cofibers.** Let $f\colon X\to Y$ be a map in a pointed category. The pullback on the left and the pushout on the right, when they exist, give the [[fiber|fiber]] and [[cofiber|cofiber]] of $f$, respectively.

![On the left f is pulled back along the map from zero to Y. On the right f is pushed out along the map from X to zero.](#fig-2)
*The squares specify nullhomotopies $fp\simeq 0$ and $qf\simeq 0$, respectively. In an abelian category $p$ is the kernel of $f$ and $q$ is its cokernel.*

**Stability.** If $q$ in the right square has a fiber, does it recover $X$? When $Y=0$, the cofiber of $f$ is the [[suspension|suspension]] $\Sigma X$ and the fiber of $q$ is the [[loop-space|loop object]] $\Omega\Sigma X$.

Take $X=S^0=\{*,a\}$ in pointed animae. Its suspension is the circle, and winding number classifies the components of its loop space. Thus
$$
\pi_0(S^0)=\{*,a\},\qquad
\pi_0(\Omega S^1)\cong\mathbb Z.
$$
In this case $\operatorname{fib}(q)$ is not equivalent to $X$.

In a [[stable-category|stable category]] every pushout square is a pullback, so $X$ is the fiber of $q$ in the right square. Conversely, every pullback square is a pushout. Thus fiber and cofiber sequences coincide, and $\Omega$ and $\Sigma$ are inverse equivalences. Examples include spectra $\mathsf{Sp}$, the derived category $\mathcal D(R)$ and the stable motivic homotopy category $\mathsf{SH}(S)$.

# 图源 / Figure sources

```tikz fig-1 zh
\begin{tikzcd}[row sep=2.5em, column sep=3.4em]
X \arrow[dr, "{\text{到终对象}}"', dashed] \arrow[rr, "{0_{X,Y}}"] & & Y \\
& 0 \arrow[ur, "{\text{从始对象出发}}"', dashed] &
\end{tikzcd}
```

```tikz fig-1 en
\begin{tikzcd}[row sep=2.5em, column sep=3.4em]
X \arrow[dr, "{\text{to the terminal object}}"', dashed] \arrow[rr, "{0_{X,Y}}"] & & Y \\
& 0 \arrow[ur, "{\text{from the initial object}}"', dashed] &
\end{tikzcd}
```

```tikz fig-2
\begin{tikzcd}[row sep=2.6em, column sep=3.4em]
\operatorname{fib}(f) \arrow[r, "p"] \arrow[d, dashed] \arrow[dr, phantom, "\lrcorner", very near start] & X \arrow[r, dashed] \arrow[d, "f"] & 0 \arrow[d, dashed] \\
0 \arrow[r, dashed] & Y \arrow[r, "q"'] & \operatorname{cofib}(f) \arrow[ul, phantom, "\ulcorner", very near start]
\end{tikzcd}
```
