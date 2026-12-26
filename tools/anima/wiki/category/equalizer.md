+++
order = 10
catalog_order = 348
related = ["limit", "coequalizer", "pullback-category", "kernel"]
aliases = ["等子"]
keywords = ["左等子", "homotopy equalizer"]
tags = ["GZGM"]
use_order = { GZGM = 31 }

[[references]]
author = "The Stacks Project Authors"
title = "Equalizers"
url = "https://stacks.math.columbia.edu/tag/0027"
lang = "en"
locators = [{locator = "Definition 4.10.1"}]

[[references]]
author = "The Stacks Project Authors"
title = "Limits and colimits"
url = "https://stacks.math.columbia.edu/tag/002D"
lang = "en"
locators = [{locator = "Lemma 4.14.11"}]
+++

# 等化子

给定两个函数 $f,g\colon X\to Y$，在哪些 $x\in X$ 处，它们的取值相同？例如，设 $X=\{a,b,c\}$，$Y=\{0,1,2,3\}$，两个函数的取值如下。
$$
\begin{array}{c|ccc}
x&a&b&c\\ \hline
f(x)&0&1&2\\
g(x)&0&2&3
\end{array}
$$
只有 $a$ 这一列的两个值相同，所以答案是 $\{a\}$。一般地，所有使 $f(x)=g(x)$ 成立的 $x$ 组成的子集称为 $f,g$ 的**等化子**。

把集合换成生象，给定 $x$ 后，还要选一条从 $f(x)$ 到 $g(x)$ 的路径。即使两端相同，也有环路可选。

## 定义

设 $f,g\colon X\rightrightarrows Y$ 是范畴 $\mathcal C$ 中的一对平行态射。考虑形如 $a\rightrightarrows b$ 的图表，两条箭头分别取 $f,g$。若这个图表的[[limit|极限]]存在，就称它为 $f,g$ 的**等化子**，记作 $E=\operatorname{eq}(f,g)$。极限锥给出投影 $e\colon E\to X$ 和同伦 $\theta\colon fe\simeq ge$。

## 等价刻画

给定 $h\colon T\to X$，把 $h$ 提升到 $E$ 就相当于在映射生象 $\operatorname{Map}_{\mathcal C}(T,Y)$ 中选一条路径 $\alpha\colon fh\simeq gh$。

![从 T 到 X 的实线为 h。待求的虚线从 T 到 E，再沿 e 到 X。平行态射 f 和 g 从 X 到 Y。](#fig-1)
*虚线给出分解 $h\simeq e\tilde h$，同伦 $\theta\tilde h$ 要与指定的 $\alpha$ 相容。*

确切地说，记 $M_Z=\operatorname{Map}_{\mathcal C}(T,Z)$。对每个 $T$，$e$ 和 $\theta$ 诱导等价
$$
M_E\xrightarrow{\sim}M_X\times_{M_Y\times M_Y}M_Y.
$$
右边用的是 $(f_*,g_*)$ 和对角线。固定 $h$ 后，右边在 $h$ 上方的纤维正是从 $fh$ 到 $gh$ 的路径生象。因而指定 $h$ 和 $\alpha$ 后，相容的分解组成可缩生象。

## 例子

**经典范畴.** 映射生象静止时，从 $fh$ 到 $gh$ 的路径恰在 $fh=gh$ 时存在，此时路径的选择可缩。因此满足 $fh=gh$ 的每个 $h$ 都有唯一的分解 $h=e\tilde h$。若 $ea=eb$，则 $a,b$ 给出同一个态射的两种分解，故 $a=b$。这就说明 $e$ 是单态射。

**圆周上的环路.** 在集合中，若 $f=g$，等化子就是整个 $X$。在[[anima|生象]]中，取两次同一个基点映射 $1\colon *\to S^1$。输入只有一个，连接它的两个像的路径却可以绕圆周任意多圈。
$$
\operatorname{eq}_{\mathsf{An}}(1,1)
\simeq\Omega_1 S^1\simeq\mathbb Z.
$$
沿 $t\mapsto e^{it}$ 从 $0$ 出发提升环路，终点 $2\pi n$ 决定环绕数 $n$。固定终点后，所有提升可用直线插值收缩到同一条路径。这里投影 $\mathbb Z\to *$ 的纤维有无穷多个路径分支，所以它不是单态射。

**方程 $t^2=0$ 的零点概形.** 设 $k$ 为域。考虑[[affine-line|仿射直线]] $\mathbb A^1_k$ 的平方映射和零映射。对每个交换 $k$-代数 $R$，它们的等化子 $E$ 满足
$$
\begin{aligned}
E(R)&=\{r\in R\mid r^2=0\}\\
&\cong\operatorname{Hom}_{k\text{-}\mathsf{Alg}}(k[t]/(t^2),R).
\end{aligned}
$$
同态由 $t$ 的像 $r$ 唯一确定，所以 $E=\operatorname{Spec}(k[t]/(t^2))$。在 $k$ 中只有 $0$ 满足方程，而在 $R=k[\varepsilon]/(\varepsilon^2)$ 中还可以取 $r=\varepsilon$。这个概形的底拓扑空间只有原点，坐标环却以 $1,t$ 为 $k$-基，因而原点的重数为二。

**经典范畴中的小极限.** 设 $I$ 是经典小范畴，$\mathcal C$ 是有小积和等化子的经典范畴。对图表 $D\colon I\to\mathcal C$，从积 $P=\prod_{i\in I}D_i$ 出发，记投影为 $p_i$。对每个态射 $u\colon i\to j$，有两种从 $P$ 映到 $D_j$ 的办法。把它们逐项配成一对态射
$$
\begin{aligned}
q,r&\colon P\rightrightarrows\prod_{u\colon i\to j} D_j,\\
q_u&=p_j,\qquad r_u=D(u)p_i.
\end{aligned}
$$
设 $h\colon T\to P$。条件 $qh=rh$ 恰好要求 $p_jh=D(u)p_ih$ 对每个 $u$ 都成立。因此，从 $T$ 映到 $\operatorname{eq}(q,r)$ 就是给出以 $T$ 为顶点的锥，所以这个等化子是 $D$ 的极限。

## 性质

**沿对角线拉回.** 当 $Y\times Y$ 存在时，可以在 $\mathcal C$ 中作下面的[[pullback-category|拉回]]来求等化子。

![方块右边是从 X 到 Y × Y 的配对映射，底边是 Y 的对角线，左上角为等化子。](#fig-2)
*从任意 $T$ 映入方块后，右边和底边正是 $(f_*,g_*)$ 和 $M_Y$ 的对角线。*

因而只要这个拉回存在，它就满足等化子的泛性质。[[adjunction|右伴随]]和函子 $\operatorname{Map}_{\mathcal C}(T,-)$ 都保持极限，特别地，它们保持等化子。

## 关联

在 [[abelian-category|Abel 范畴]]中，$fh=gh$ 等价于 $(f-g)h=0$，所以 $\operatorname{eq}(f,g)$ 就是差的[[kernel|核]]。把定义中的箭头反向就得到[[coequalizer|余等化子]]。

**层的下降.** 设 $U\to X$ 是覆盖，$p_1,p_2\colon U\times_X U\rightrightarrows U$ 是两个投影。集合值层 $\mathcal F$ 在 $U$ 上的截面能唯一地下降到 $X$，当且仅当沿两投影拉回后所得的截面相等。

![限制映射从 X 上的截面到 U 上的截面。再沿两个投影拉回，得到一对平行箭头。](#fig-descent)
*$\mathcal F(X)$ 是 $p_1^*,p_2^*$ 的等化子。*

对生象值层，给定 $s\in\mathcal F(U)$，在二重交上要选一条路径 $\alpha\colon p_1^*s\simeq p_2^*s$。在三重交上，记 $\alpha_{ij}$ 为沿第 $i,j$ 两个坐标的投影拉回的路径，还须指定同伦
$$
\alpha_{23}\circ\alpha_{12}\simeq\alpha_{13}.
$$
更高重交上还有相应的高阶同伦。因此要取整个 Čech 图表的[[totalization|整体化]]
$$
\mathcal F(X)\simeq\lim_{[n]\in\mathbb{\Delta}}\mathcal F(U^{\times_X(n+1)}).
$$

## 书中用法

### GZGM

两个函数 $f,g\colon X\to Y$ 的图像在 $X\times Y$ 中相交于满足 $y=f(x)=g(x)$ 的点 $(x,y)$。给定 $x$，公共值 $y$ 就确定了，所以投到第一坐标给出图像的交集与等化子之间的双射。

# equalizer

Given functions $f,g\colon X\to Y$, for which $x\in X$ do their values agree? For example, take $X=\{a,b,c\}$ and $Y=\{0,1,2,3\}$ with values as follows.
$$
\begin{array}{c|ccc}
x&a&b&c\\ \hline
f(x)&0&1&2\\
g(x)&0&2&3
\end{array}
$$
The values agree only in the column for $a$, so the answer is $\{a\}$. In general the subset of $X$ consisting of all $x$ such that $f(x)=g(x)$ is the **equalizer** of $f$ and $g$.

For maps of animae, once we have chosen $x$ we must also choose a path from $f(x)$ to $g(x)$. Even when the endpoints coincide, there may be different loops to choose from.

## Definition

Let $f,g\colon X\rightrightarrows Y$ be parallel morphisms in a category $\mathcal C$. The **equalizer** $E=\operatorname{eq}(f,g)$ is the [[limit|limit]] of the diagram of shape $a\rightrightarrows b$ with arrows $f$ and $g$, when this limit exists. The limit cone supplies a projection $e\colon E\to X$ and a homotopy $\theta\colon fe\simeq ge$.

## Equivalent characterizations

Given $h\colon T\to X$, lifting $h$ to $E$ amounts to choosing a path $\alpha\colon fh\simeq gh$ in the mapping anima $\operatorname{Map}_{\mathcal C}(T,Y)$.

![The solid arrow from T to X is h. The dashed lift goes from T to E, followed by e to X. The parallel arrows f and g go from X to Y.](#fig-1)
*The lift gives a factorization $h\simeq e\tilde h$ compatible with the chosen homotopy $\alpha$ via $\theta\tilde h$.*

More precisely, write $M_Z=\operatorname{Map}_{\mathcal C}(T,Z)$. For every $T$ the data $e,\theta$ induce an equivalence
$$
M_E\xrightarrow{\sim}M_X\times_{M_Y\times M_Y}M_Y.
$$
The pullback uses $(f_*,g_*)$ and the diagonal. Its fiber over $h$ is the anima of paths from $fh$ to $gh$. Once $h$ and $\alpha$ are fixed, the compatible factorizations therefore form a contractible anima.

## Examples

**Ordinary categories.** When mapping animae are static, a path from $fh$ to $gh$ exists exactly when $fh=gh$, and then the anima of paths is contractible. Every such $h$ has a unique factorization $h=e\tilde h$. If $ea=eb$, then $a$ and $b$ give two factorizations of the same map, so $a=b$. Thus $e$ is a monomorphism.

**Loops in the circle.** For sets, if $f=g$ the equalizer is all of $X$. In [[anima|animae]], take two copies of the basepoint map $1\colon *\to S^1$. There is only one input, but a path between its images can wind any number of times around the circle.
$$
\operatorname{eq}_{\mathsf{An}}(1,1)
\simeq\Omega_1 S^1\simeq\mathbb Z.
$$
Lift a loop along $t\mapsto e^{it}$ starting at $0$. Its endpoint $2\pi n$ determines the winding number $n$. For a fixed endpoint, linear interpolation contracts all the lifts to a single path. The projection $\mathbb Z\to *$ has a fiber with infinitely many components, so it is not a monomorphism.

**The zero scheme of $t^2$.** On the [[affine-line|affine line]] over a field $k$, consider the squaring map and the zero map. For every commutative $k$-algebra $R$ their equalizer $E$ satisfies
$$
\begin{aligned}
E(R)&=\{r\in R\mid r^2=0\}\\
&\cong\operatorname{Hom}_{k\text{-}\mathsf{Alg}}(k[t]/(t^2),R).
\end{aligned}
$$
The image $r$ of $t$ determines the homomorphism, so $E=\operatorname{Spec}(k[t]/(t^2))$. Over $k$ the only solution is $0$, whereas over $R=k[\varepsilon]/(\varepsilon^2)$ we can also take $r=\varepsilon$. The origin is the only point of the underlying topological space and has multiplicity two since $1,t$ form a $k$-basis of the coordinate ring.

**Small limits in ordinary categories.** Suppose an ordinary category $\mathcal C$ has small products and equalizers. Given a diagram $D\colon I\to\mathcal C$ indexed by a small ordinary category $I$, form $P=\prod_{i\in I}D_i$ with projections $p_i$. For each arrow $u\colon i\to j$ a cone must give the same map to $D_j$ whether we project directly or first project to $D_i$ and then apply $D(u)$. Collect these conditions into a pair of maps
$$
\begin{aligned}
q,r&\colon P\rightrightarrows\prod_{u\colon i\to j}D_j,\\
q_u&=p_j,\qquad r_u=D(u)p_i.
\end{aligned}
$$
A map from $T$ to $\operatorname{eq}(q,r)$ is precisely a cone with vertex $T$. Thus this equalizer is the limit of $D$.

## Properties

**Pullback along the diagonal.** When $Y\times Y$ exists we can compute the equalizer by the following [[pullback-category|pullback]] in $\mathcal C$.

![The right edge is the pair of maps from X to Y × Y. The bottom edge is the diagonal of Y. The equalizer sits at the upper left.](#fig-2)
*Applying $\operatorname{Map}_{\mathcal C}(T,-)$ turns the right and bottom edges into $(f_*,g_*)$ and the diagonal of $M_Y$.*

Thus whenever this pullback exists it has the universal property of the equalizer. [[adjunction|Right adjoints]] and the functors $\operatorname{Map}_{\mathcal C}(T,-)$ preserve limits and in particular equalizers.

## Connections

In an [[abelian-category|abelian category]], $fh=gh$ means $(f-g)h=0$, so $\operatorname{eq}(f,g)$ is the [[kernel|kernel]] of the difference. Reversing the arrows in the definition gives the [[coequalizer|coequalizer]].

**Descent for sheaves.** Let $U\to X$ be a cover with projections $p_1,p_2\colon U\times_X U\rightrightarrows U$. A section of a sheaf of sets $\mathcal F$ over $U$ descends uniquely to $X$ if and only if its two pullbacks agree.

![Restriction takes sections on X to sections on U. Pullback along the two projections gives a pair of parallel arrows.](#fig-descent)
*$\mathcal F(X)$ is the equalizer of $p_1^*$ and $p_2^*$.*

For a sheaf of animae, given $s\in\mathcal F(U)$, we choose a path $\alpha\colon p_1^*s\simeq p_2^*s$ on the double intersection. Pulling it back to the triple intersection along the projections onto coordinates $i,j$ gives paths $\alpha_{ij}$. There we must specify a homotopy
$$
\alpha_{23}\circ\alpha_{12}\simeq\alpha_{13}.
$$
Higher intersections require further coherent homotopies. We therefore take the [[totalization|totalization]] of the entire Čech diagram
$$
\mathcal F(X)\simeq\lim_{[n]\in\mathbb{\Delta}}\mathcal F(U^{\times_X(n+1)}).
$$

## Uses in the book

### GZGM

The graphs of functions $f,g\colon X\to Y$ intersect in the pairs $(x,y)$ satisfying $y=f(x)=g(x)$. Since $x$ determines the common value $y$, the first projection identifies the intersection of the graphs with the equalizer.

# 图源 / Figure sources

```tikz fig-1
\begin{tikzcd}[column sep=2.8em, row sep=2.3em]
T \arrow[dr, "h"] \arrow[d, dashed, "\tilde{h}"'] & & \\
\operatorname{eq}(f,g) \arrow[r, "e"'] & X \arrow[r, shift left=0.75ex, "f"] \arrow[r, shift right=0.75ex, "g"'] & Y
\end{tikzcd}
```

```tikz fig-2
\begin{tikzcd}[column sep=3.0em, row sep=2.3em]
\operatorname{eq}(f,g) \arrow[r, "e"] \arrow[d, "f\circ e"'] \arrow[dr, phantom, "\lrcorner", very near start] & X \arrow[d, "{(f,g)}"] \\
Y \arrow[r, "\Delta_Y"'] & Y \times Y
\end{tikzcd}
```

```tikz fig-descent
\begin{tikzcd}[column sep=3em]
\mathcal F(X)\arrow[r,"\mathrm{res}"]&\mathcal F(U)\arrow[r,shift left=0.85ex,"p_1^*"]\arrow[r,shift right=0.85ex,"p_2^*"']&\mathcal F(U\times_X U)
\end{tikzcd}
```
