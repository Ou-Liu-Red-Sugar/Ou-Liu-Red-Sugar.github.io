+++
order = 16
catalog_order = 366
related = ["terminal-object", "initial-object", "cofiber", "fiber", "stable-category"]
tags = ["GKMF", "GR9P", "GQG5", "G9ZB", "GQ59", "GN9H", "G5H6", "GZJQ"]
keywords = ["零态射", "zero morphism", "带基点范畴", "pointed category"]

[[references]]
author = "Allen Hatcher"
title = "Algebraic Topology"
url = "https://pi.math.cornell.edu/~hatcher/AT/ATch0.pdf#page=12"
lang = "en"
locators = [{ locator = "Chapter 0, Example 0.10 (Reduced Suspension)" }]
+++

# 零对象

从任意集合 $X$ 到单点集 $*$ 都恰有一个映射。反过来，给出映射 $*\to X$ 就要在 $X$ 中选出一个元素。

现在给 $X$ 指定基点 $x_0$，并取单点集的唯一元素为基点。从 $X$ 到 $*$ 的映射自然保持基点。若要求反向的映射也保持基点，就只能把这个元素送到 $x_0$。因此，单点集在带基点集合范畴中既是始对象，又是终对象。兼有这两种性质的对象称为**零对象**。

## 定义

设 $0$ 是范畴 $\mathcal C$ 中的对象。若 $0$ 既是[[initial-object|始对象]]又是[[terminal-object|终对象]]，就称 $0$ 为 $\mathcal C$ 的**零对象**。用映射生象来写，条件是对任意 $X\in\mathcal C$ 都有
$$
\operatorname{Map}_{\mathcal C}(X,0)\simeq *
\simeq\operatorname{Map}_{\mathcal C}(0,X).
$$
这里 $*$ 表示单点生象。有零对象的范畴称为**带基点范畴**。

## 例子

**带基点对象.** 在集合中，选定 $x_0\in X$ 就是给出映射 $*\to X$。在有终对象 $*$ 的范畴 $\mathcal D$ 中，我们也把态射 $x_0\colon *\to X$ 称为 $X$ 的基点。带基点对象 $(X,x_0)$ 组成[[undercategory|仰范畴]] $\mathcal D_*=\mathcal D_{*/}$。

这时，映射 $u\colon X\to Y$ 怎样才算保持基点？要把 $u$ 看作从 $(X,x_0)$ 到 $(Y,y_0)$ 的态射，还要指定使下图交换的同伦。

![从终对象出发的两条箭头分别选出 X 和 Y 的基点，沿 u 复合第一条箭头得到与第二条同伦的态射。](#fig-pointed)
*同伦 $u x_0\simeq y_0$ 是映射生象 $\operatorname{Map}_{\mathcal D}(*,Y)$ 中的一条路径。*

取 $P=(*,\operatorname{id}_*)$。从 $P$ 到 $(X,x_0)$ 的态射由一点 $x\colon *\to X$ 和一条从 $x$ 到 $x_0$ 的路径给出。路径的起点可以变化。让起点沿路径移向 $x_0$，每次只保留余下的一段，就把整个映射生象收缩到 $x_0$ 处的常值路径。因此 $P$ 是始对象。

反过来，从 $(X,x_0)$ 映到 $P$，要选一个态射 $p\colon X\to *$ 和一个同伦 $p x_0\simeq\operatorname{id}_*$。由于 $*$ 是终对象，$p$ 的所有选法组成可缩生象。固定 $p$ 后，同伦的所有选法也组成可缩生象，因为 $\operatorname{Map}_{\mathcal D}(*,*)$ 可缩。所以 $P$ 也是终对象，从而是零对象。

**经典范畴.** 在经典范畴中，映射生象都[[static-anima|静止]]。这时零对象的条件就是对每个 $X$，从 $0$ 到 $X$ 和从 $X$ 到 $0$ 都恰有一个态射。回到开头的带基点集合，从 $x$ 到 $x_0$ 有路径就意味着 $x=x_0$。

设 $R$ 是环。在 $R$-模范畴中，零模是零对象。事实上，对任意 $R$-模 $M$，同态 $0\to M$ 和 $M\to 0$ 都只能是零同态。

**复形.** 把零模放在每一项，就得到零复形。在链复形的经典范畴中，它是零对象，因为两个方向上的链映射都只有一种选法。再看两项复形
$$
C_\bullet\colon\quad 0\longrightarrow R\xrightarrow{\operatorname{id}_R}R\longrightarrow 0.
$$
链复形之间的同构逐项都是同构。若 $R\ne 0$，$C_\bullet$ 就不可能与零复形同构。

在[[derived-category|导出范畴]] $\mathsf D(R)$ 中，$C_\bullet$ 却是零对象。恒等映射的核和余核都为零，所以 $C_\bullet$ 的同调群全为零。于是 $0\to C_\bullet$ 是拟同构，在导出范畴中成为等价。同样的理由说明，每个无圈复形在 $\mathsf D(R)$ 中都是零对象。

**没有零对象的例子.** 有了始对象和终对象，还要看它们是否等价。在生象范畴中，始对象是 $\varnothing$，终对象是 $*$。从 $*$ 到 $\varnothing$ 连一个态射也没有，所以这里没有零对象。

在含幺交换环与保幺同态组成的范畴中，始对象是 $\mathbb Z$，终对象是零环 $0$。零环中 $1=0$，所以不存在保幺同态 $0\to\mathbb Z$。由于取谱给出交换环与仿射概形的反等价，
$$
\begin{gathered}
\operatorname{Hom}_{\mathsf{Sch}}(\operatorname{Spec}\mathbb Z,\operatorname{Spec}0)\\
\cong\operatorname{Hom}_{\mathsf{CAlg}}(0,\mathbb Z)=\varnothing.
\end{gathered}
$$
因此在概形范畴中，从终对象 $\operatorname{Spec}\mathbb Z$ 到始对象 $\operatorname{Spec}0=\varnothing$ 也没有态射。这两个范畴都没有零对象。

## 性质

**唯一性.** 设 $\mathcal C$ 有零对象 $0$。任一始对象都等价于 $0$，因而也是终对象。所以零对象和始对象在[[core|群胚核]] $\mathcal C^\simeq$ 中张成同一个子生象。由始对象的唯一性，这个子生象可缩。

**零态射.** 给定 $X,Y\in\mathcal C$，零对象 $0$ 作为终对象给出态射 $p_X\colon X\to 0$，作为始对象给出态射 $i_Y\colon 0\to Y$。它们的复合称为从 $X$ 到 $Y$ 的**零态射**。

![零态射从 X 到 Y，沿三角形的两腰分解为 p_X 和 i_Y。](#fig-1)
*$p_X$ 和 $i_Y$ 的选法各自组成可缩生象。复合 $0_{X,Y}=i_Yp_X$ 给映射生象 $\operatorname{Map}_{\mathcal C}(X,Y)$ 指定了基点。*

在带基点集合中，零态射把 $X$ 的每个元素都送到 $Y$ 的基点。在带基点生象中，零态射可取这个常值映射，配上 $Y$ 的基点处的常值路径。

零态射与其他态射复合，所得的态射仍同伦于零态射。事实上，若 $g\colon W\to X$ 和 $h\colon Y\to Z$，则 $p_X g$ 与 $p_W$ 都映到终对象，$h i_Y$ 与 $i_Z$ 都从始对象出发，故
$$
\begin{aligned}
h\circ 0_{X,Y}\circ g &\simeq (h i_Y)(p_X g)\\
&\simeq i_Z p_W=0_{W,Z}.
\end{aligned}
$$

**判别零对象.** 在带基点范畴中，
$$
X\simeq 0\quad\Longleftrightarrow\quad
\operatorname{id}_X\simeq 0_{X,X}.
$$
若 $X$ 是零对象，它的自映射生象可缩，所以恒等态射同伦于零态射。反过来，若 $i_Xp_X\simeq\operatorname{id}_X$，再由 $\operatorname{Map}_{\mathcal C}(0,0)$ 可缩得到 $p_Xi_X\simeq\operatorname{id}_0$。这就说明 $p_X$ 和 $i_X$ 互为逆等价。

## 关联

**纤维与余纤维.** 设 $f\colon X\to Y$ 是带基点范畴中的态射。若下图左边的拉回存在，它就给出 $f$ 的[[fiber|纤维]]。若右边的推出存在，它就给出 $f$ 的[[cofiber|余纤维]]。

![左边沿从零对象到 Y 的态射拉回 f，右边沿从 X 到零对象的态射推出 f。](#fig-2)
*两个方块分别指定了零同伦 $fp\simeq 0$ 和 $qf\simeq 0$。*

在 [[abelian-category|Abel 范畴]]中，零同伦的条件化为等式 $fp=0$ 和 $qf=0$。由拉回和推出的泛性质，$p$ 就是 $f$ 的核，$q$ 就是它的余核。

**从余纤维再取纤维.** 假设 $f$ 有余纤维 $Q$，且 $q\colon Y\to Q$ 有纤维。要把 $f$ 提升到 $q$ 的纤维，还得指定一个零同伦 $qf\simeq 0$。上图右边的推出方块恰好给出了这个同伦。由拉回的泛性质，得到下图中的虚线态射。

![从 X 到 Y 与到零对象的态射，连同外框的零同伦，诱导从 X 到 q 的纤维的虚线态射。](#fig-lift)
*右下方是拉回方块。由 $\eta_f$ 得到 $r\eta_f\simeq f$，外框所带的零同伦就是余纤维方块给出的那一个。*

$\eta_f$ 一定是等价吗？取 $Y=0$，此时 $Q$ 是 $X$ 的[[suspension|纬悬]]，而 $q$ 的纤维是 $Q$ 的[[loop-space|环路空间]]，
$$
\begin{aligned}
Q&\simeq 0\sqcup_X 0=\Sigma X,\\
\operatorname{fib}(q)&\simeq 0\times_Q 0\simeq\Omega\Sigma X.
\end{aligned}
$$

在带基点生象中取 $X=S^0=\{*,a\}$。用两条线段 $S^0\times[0,1]$ 构造约化纬悬，把基点对应的整条线段和另一条线段的两个端点压成同一点。取 $[a,t]\mapsto e^{2\pi i t}$ 将这个商空间与单位圆周 $S^1$ 等同。

![基点对应的线段和另一线段的两端都压到圆周的基点 1，a 对应的线段逆时针绕圆周一周。](#fig-circle)
*红色部分压到 $1$。从 $qf$ 到零态射的指定同伦在 $x$ 处给出路径 $t\mapsto[x,t]$。这条路径的两端都是 $1$，因而得到环路 $\eta_f(x)$。*

因此 $\eta_f(*)$ 是常值环路，$\eta_f(a)$ 逆时针绕圆周一周，环绕数为 $+1$。环绕数把以 $1$ 为基点的环路分成不同的同伦类，故 $\eta_f$ 在路径分支上诱导的映射是
$$
\begin{aligned}
\pi_0(S^0)&\longrightarrow \pi_0(\Omega S^1)\cong\mathbb Z,\\
*&\longmapsto 0,\\
a&\longmapsto 1.
\end{aligned}
$$
环绕数为 $2$ 的环路就不在这两个分支中，所以 $\eta_f$ 不是等价。

**稳定性.** 在[[stable-category|稳定范畴]]中，推出方块也是拉回方块。此时余纤维方块本身就说明 $X$ 是 $q$ 的纤维，因而 $\eta_f$ 总是等价。反过来，拉回方块也都是推出方块，所以纤维序列与余纤维序列重合。

再取 $Y=0$。这时同一个方块同时给出了纬悬和环路空间。

![左上角是 X，右下角是 Q，其余两角是零对象。方块既是推出又是拉回。](#fig-stable)
*从 $X$ 出发作推出，得到 $Q\simeq\Sigma X$。从 $Q$ 出发作拉回，得到 $X\simeq\Omega Q$。*

先作推出再作拉回，或先作拉回再作推出，就分别得到自然等价
$$
X\simeq\Omega\Sigma X,\qquad \Sigma\Omega Q\simeq Q.
$$
因此 $\Sigma$ 与 $\Omega$ 互为逆等价。谱范畴 $\mathsf{Sp}$、导出范畴 $\mathsf D(R)$ 和拟紧拟分离概形 $S$ 上的[[stable-motivic-homotopy-category|稳定母题同伦范畴]] $\mathsf{SH}(S)$ 都有这个性质。

# zero object

There is exactly one map from any set $X$ to the singleton $*$. A map in the opposite direction, $*\to X$, amounts to choosing an element of $X$.

Choose a basepoint $x_0$ in $X$ and take the unique point of $*$ as its basepoint. The map $X\to *$ automatically preserves basepoints. If we require a map $*\to X$ to preserve basepoints as well, it must send the unique point to $x_0$. Thus the singleton is both initial and terminal among pointed sets. An object with both properties is called a **zero object**.

## Definition

An object $0$ of a category $\mathcal C$ is a **zero object** if it is both [[initial-object|initial]] and [[terminal-object|terminal]]. In terms of mapping animae, this means that for every $X\in\mathcal C$,
$$
\operatorname{Map}_{\mathcal C}(X,0)\simeq *
\simeq\operatorname{Map}_{\mathcal C}(0,X).
$$
Here $*$ denotes a point. A category with a zero object is **pointed**.

## Examples

**Pointed objects.** Choosing a basepoint $x_0$ in a set $X$ amounts to giving a map $*\to X$. Likewise, in a category $\mathcal D$ with terminal object $*$, a basepoint of $X$ is a map $x_0\colon *\to X$. The pointed objects $(X,x_0)$ form the [[undercategory|undercategory]] $\mathcal D_*=\mathcal D_{*/}$.

What does it mean for a map $u\colon X\to Y$ to preserve basepoints? To give a morphism from $(X,x_0)$ to $(Y,y_0)$, we must also specify a homotopy making the triangle commute.

![The maps from the terminal object pick out the two basepoints. Composing the first with u gives a map homotopic to the second.](#fig-pointed)
*The homotopy $u x_0\simeq y_0$ is a path in the mapping anima $\operatorname{Map}_{\mathcal D}(*,Y)$.*

Let $P=(*,\operatorname{id}_*)$. A map from $P$ to $(X,x_0)$ consists of a point $x\colon *\to X$ and a path from $x$ to $x_0$. The starting point is free to vary. Moving it along the path towards $x_0$ and keeping just the remaining segment contracts the entire mapping anima to the constant path at $x_0$. Thus $P$ is initial.

In the other direction, a map from $(X,x_0)$ to $P$ consists of a map $p\colon X\to *$ and a homotopy $p x_0\simeq\operatorname{id}_*$. Since $*$ is terminal, the anima of choices of $p$ is contractible. For each $p$, the possible homotopies form a contractible anima as well, since they are paths between two fixed points of the contractible anima $\operatorname{Map}_{\mathcal D}(*,*)$. Hence $P$ is terminal as well, making it a zero object.

**Ordinary categories.** In an ordinary category the mapping animae are [[static-anima|static]]. Thus $0$ is a zero object if and only if, for every $X$, there is exactly one morphism in each direction between $0$ and $X$. For the pointed sets of the introduction, a path from $x$ to $x_0$ amounts to the equality $x=x_0$.

Let $R$ be a ring. The zero module is a zero object in the category of $R$-modules. Indeed, for any $R$-module $M$, the only homomorphisms $0\to M$ and $M\to 0$ are the zero homomorphisms.

**Complexes.** Taking the zero module in each degree yields the zero complex. It is a zero object in the ordinary category of chain complexes, since there is only one choice of chain map in either direction. Now consider the two-term complex
$$
C_\bullet\colon\quad 0\longrightarrow R\xrightarrow{\operatorname{id}_R}R\longrightarrow 0.
$$
An isomorphism of complexes is an isomorphism in each degree. If $R\ne 0$, the complex $C_\bullet$ therefore cannot be isomorphic to the zero complex.

In the [[derived-category|derived category]] $\mathsf D(R)$, however, $C_\bullet$ is a zero object. Both the kernel and the cokernel of the identity vanish, so all the homology groups of $C_\bullet$ vanish. Thus $0\to C_\bullet$ is a quasi-isomorphism and becomes an equivalence in the derived category. The same argument shows that every acyclic complex is a zero object in $\mathsf D(R)$.

**Categories without zero objects.** Even if a category has both an initial object and a terminal object, the two need not be equivalent. In the category of animae the initial object is $\varnothing$ and the terminal object is $*$. There is no map $*\to\varnothing$, so this category has no zero object.

In the category of commutative rings with unital homomorphisms, $\mathbb Z$ is initial and the zero ring $0$ is terminal. Since $1=0$ in the zero ring, there is no unital homomorphism $0\to\mathbb Z$. The anti-equivalence between commutative rings and affine schemes gives
$$
\begin{gathered}
\operatorname{Hom}_{\mathsf{Sch}}(\operatorname{Spec}\mathbb Z,\operatorname{Spec}0)\\
\cong\operatorname{Hom}_{\mathsf{CAlg}}(0,\mathbb Z)=\varnothing.
\end{gathered}
$$
Thus in the category of schemes there is no map from the terminal object $\operatorname{Spec}\mathbb Z$ to the initial object $\operatorname{Spec}0=\varnothing$ either. Neither category has a zero object.

## Properties

**Uniqueness.** Suppose $\mathcal C$ has a zero object $0$. Every initial object is equivalent to $0$ and is therefore terminal. Hence the zero objects and the initial objects span the same subanima of the [[core|core]] $\mathcal C^\simeq$. This subanima is contractible by uniqueness of initial objects.

**Zero morphisms.** Let $X,Y\in\mathcal C$. Since $0$ is terminal, we have a map $p_X\colon X\to 0$. Since $0$ is also initial, we have a map $i_Y\colon 0\to Y$. Their composite is the **zero morphism** from $X$ to $Y$.

![The zero morphism from X to Y factors as p_X followed by i_Y along the sides of the triangle.](#fig-1)
*Each of $p_X$ and $i_Y$ has a contractible anima of choices. Their composite $0_{X,Y}=i_Yp_X$ gives a basepoint of $\operatorname{Map}_{\mathcal C}(X,Y)$.*

For pointed sets the zero morphism sends every element of $X$ to the basepoint of $Y$. For pointed animae, we may take this constant map together with the constant path at the basepoint of $Y$.

Composing a zero morphism on either side gives a map homotopic to the zero morphism. Indeed, given $g\colon W\to X$ and $h\colon Y\to Z$, both $p_X g$ and $p_W$ map to the terminal object, while $h i_Y$ and $i_Z$ both start at the initial object. Hence
$$
\begin{aligned}
h\circ 0_{X,Y}\circ g &\simeq (h i_Y)(p_X g)\\
&\simeq i_Z p_W=0_{W,Z}.
\end{aligned}
$$

**Recognizing zero objects.** In a pointed category,
$$
X\simeq 0\quad\Longleftrightarrow\quad
\operatorname{id}_X\simeq 0_{X,X}.
$$
If $X$ is zero, its endomorphism anima is contractible, so the identity is homotopic to the zero morphism. Conversely, suppose $i_Xp_X\simeq\operatorname{id}_X$. We also have $p_Xi_X\simeq\operatorname{id}_0$ since $\operatorname{Map}_{\mathcal C}(0,0)$ is contractible. Thus $p_X$ and $i_X$ are inverse equivalences.

## Connections

**Fibers and cofibers.** Let $f\colon X\to Y$ be a map in a pointed category. The pullback on the left, if it exists, gives the [[fiber|fiber]] of $f$. The pushout on the right, if it exists, gives its [[cofiber|cofiber]].

![On the left f is pulled back along the map from zero to Y. On the right f is pushed out along the map from X to zero.](#fig-2)
*The two squares specify nullhomotopies $fp\simeq 0$ and $qf\simeq 0$, respectively.*

In an [[abelian-category|abelian category]] these conditions reduce to the equalities $fp=0$ and $qf=0$. By the universal properties of the pullback and pushout, $p$ is the kernel of $f$ and $q$ is its cokernel.

**Taking the fiber after the cofiber.** Suppose $f$ has a cofiber $Q$ and $q\colon Y\to Q$ has a fiber. Lifting $f$ to the fiber of $q$ requires a nullhomotopy $qf\simeq 0$. The pushout square on the right supplies just such a homotopy. The universal property of the pullback gives the dashed arrow below.

![The maps from X to Y and to zero, together with the nullhomotopy in the outer square, induce the dashed arrow from X to the fiber of q.](#fig-lift)
*The lower right square is a pullback. The lift satisfies $r\eta_f\simeq f$, and the outer square carries the nullhomotopy specified by the cofiber square.*

Is $\eta_f$ always an equivalence? Take $Y=0$. Then $Q$ is the [[suspension|suspension]] of $X$ and the fiber of $q$ is the [[loop-space|loop object]] of $Q$,
$$
\begin{aligned}
Q&\simeq 0\sqcup_X 0=\Sigma X,\\
\operatorname{fib}(q)&\simeq 0\times_Q 0\simeq\Omega\Sigma X.
\end{aligned}
$$

Take $X=S^0=\{*,a\}$ in pointed animae. To form its reduced suspension, start with the two intervals $S^0\times[0,1]$. Collapse the entire interval over the basepoint and both endpoints of the other interval to a single point. Identify the quotient with the unit circle $S^1$ by sending $[a,t]$ to $e^{2\pi i t}$.

![The interval over the basepoint and both ends of the other interval collapse to the point 1 on the circle. The interval over a runs once counterclockwise around the circle.](#fig-circle)
*The red portions collapse to $1$. At $x$, the specified homotopy from $qf$ to the zero morphism gives the path $t\mapsto[x,t]$. Both endpoints are $1$, so this path is the loop $\eta_f(x)$.*

Thus $\eta_f(*)$ is constant, while $\eta_f(a)$ goes once counterclockwise around the circle and has winding number $+1$. Since winding number classifies based loops up to based homotopy, the map induced by $\eta_f$ on path components is
$$
\begin{aligned}
\pi_0(S^0)&\longrightarrow \pi_0(\Omega S^1)\cong\mathbb Z,\\
*&\longmapsto 0,\\
a&\longmapsto 1.
\end{aligned}
$$
A loop of winding number $2$ lies in neither of these components, so $\eta_f$ is not an equivalence.

**Stability.** In a [[stable-category|stable category]] every pushout square is a pullback. The cofiber square itself therefore exhibits $X$ as the fiber of $q$, so $\eta_f$ is always an equivalence. Conversely, every pullback square is a pushout, so fiber and cofiber sequences coincide.

Take $Y=0$ again. The same square now computes both a suspension and a loop object.

![The upper left vertex is X and the lower right vertex is Q. Both other vertices are zero. The square is both a pushout and a pullback.](#fig-stable)
*Taking the pushout starting from $X$ gives $Q\simeq\Sigma X$. Taking the pullback starting from $Q$ gives $X\simeq\Omega Q$.*

Taking the pushout and then the pullback, or the pullback and then the pushout, gives natural equivalences
$$
X\simeq\Omega\Sigma X,\qquad \Sigma\Omega Q\simeq Q.
$$
Thus $\Sigma$ and $\Omega$ are inverse equivalences. Examples of stable categories include the category of spectra $\mathsf{Sp}$, the derived category $\mathsf D(R)$ and the [[stable-motivic-homotopy-category|stable motivic homotopy category]] $\mathsf{SH}(S)$ over a quasi-compact, quasi-separated scheme $S$.

# 图源 / Figure sources

```tikz fig-pointed
\begin{tikzcd}[row sep=2.4em,column sep=2.7em]
& * \arrow[dl,"x_0"']\arrow[dr,"y_0"]\arrow[d,phantom,"\simeq" description] &\\
X\arrow[rr,"u"'] & {} & Y
\end{tikzcd}
```

```tikz fig-1
\begin{tikzcd}[row sep=2.3em, column sep=3.1em]
X \arrow[dr,"p_X"',dashed] \arrow[rr,"{0_{X,Y}}"] & & Y \\
& 0 \arrow[ur,"i_Y"',dashed] &
\end{tikzcd}
```

```tikz fig-2
\begin{tikzcd}[row sep=2.6em, column sep=3.4em]
\operatorname{fib}(f) \arrow[r, "p"] \arrow[d, dashed] \arrow[dr, phantom, "\lrcorner", very near start] & X \arrow[r, dashed] \arrow[d, "f"] & 0 \arrow[d, dashed] \\
0 \arrow[r, dashed] & Y \arrow[r, "q"'] & \operatorname{cofib}(f) \arrow[ul, phantom, "\ulcorner", very near start]
\end{tikzcd}
```

```tikz fig-lift
\begin{tikzcd}[row sep=2.4em,column sep=3.1em]
X\arrow[drr,"f",bend left=23]\arrow[ddr,"0"',bend right=25]\arrow[dr,dashed,"\eta_f" description] &&\\
&\operatorname{fib}(q)\arrow[r,"r"']\arrow[d]\arrow[dr,phantom,"\lrcorner",very near start]&Y\arrow[d,"q"]\\
&0\arrow[r] &Q
\end{tikzcd}
```

```tikz fig-circle
\begin{tikzpicture}[>=Latex]
\node at (1.24,1.45) {$S^0\times [0,1]$};
\node at (5.12,1.45) {$\Sigma S^0$};
\node[left] at (-.08,.64) {$a$};
\node[left] at (-.08,-.64) {$*$};
\node[below] at (0,-.76) {$t=0$};
\node[below] at (2.48,-.76) {$t=1$};
\draw[very thick,teal!75!black] (0,.64)--(2.48,.64);
\draw[->,very thick,teal!75!black] (.6,.64)--(1.34,.64);
\draw[very thick,red!70!black] (0,-.64)--(2.48,-.64);
\foreach \x in {0,2.48} \foreach \y in {-.64,.64} \fill[red!70!black] (\x,\y) circle(2.3pt);
\draw[->,thick] (2.94,0)--(3.75,0);
\draw[very thick,teal!75!black] (5.12,0) circle(1);
\draw[->,very thick,teal!75!black] (6.12,0) arc(0:99:1);
\fill[red!70!black] (6.12,0) circle(2.3pt) node[right,text=black] {$1$};
\end{tikzpicture}
```

```tikz fig-stable
\begin{tikzcd}[row sep=2.5em,column sep=3.3em]
X\arrow[r]\arrow[d]\arrow[dr,phantom,"\lrcorner",very near start] & 0\arrow[d]\\
0\arrow[r] & Q\arrow[ul,phantom,"\ulcorner",very near start]
\end{tikzcd}
```
