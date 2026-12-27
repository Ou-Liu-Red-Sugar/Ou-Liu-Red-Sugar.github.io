+++
order = 10
catalog_order = 348
related = ["limit", "coequalizer", "pullback-category", "kernel", "cech-nerve", "totalization"]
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
只有 $a$ 这一列的两个值相同，所以答案是 $\{a\}$。一般地，$f,g$ 在集合范畴中的**等化子**就是子集
$$
\operatorname{eq}(f,g)=\{x\in X\mid f(x)=g(x)\}.
$$

把集合看成静止生象，只有 $f(x)=g(x)$ 时，才有从 $f(x)$ 到 $g(x)$ 的路径，而且这时路径生象可缩。换成一般的[[anima|生象]]，要给出等化子的一个点，除了选定 $x\in X$，还要选一条从 $f(x)$ 到 $g(x)$ 的路径。即使这两个像重合，仍然可能有不同的环路可选。

## 定义

设 $f,g\colon X\rightrightarrows Y$ 是范畴 $\mathcal C$ 中的一对平行态射。若由这两个态射组成的图表有[[limit|极限]]，就称这个极限为 $f,g$ 的**等化子**，记作 $E=\operatorname{eq}(f,g)$。极限锥给出投影 $e\colon E\to X$ 和同伦 $\theta\colon fe\simeq ge$。

## 等价刻画

给定 $e\colon E\to X$ 和同伦 $\theta\colon fe\simeq ge$，怎样判定它们给出了等化子？对任意 $h\colon T\to X$，把 $h$ 提升到 $E$，就是要给出 $\tilde h\colon T\to E$ 和同伦 $e\tilde h\simeq h$。

![从 T 到 X 的实线为 h。待求的虚线从 T 到 E，再沿 e 到 X。平行态射 f 和 g 从 X 到 Y。](#fig-1)
*若 $E$ 是等化子，选取这样的提升就相当于指定一条路径 $\alpha\colon fh\simeq gh$。在 $e\tilde h\simeq h$ 的认同下，$\theta\tilde h$ 对应于 $\alpha$。*

为什么给定 $h$ 以后，只需再选一条路径？以 $T$ 为顶点的锥还要给出 $k\colon T\to Y$ 和两条路径
$$
fh\xrightarrow{\ \beta\ }k\xleftarrow{\ \gamma\ }gh.
$$
把 $\beta$ 和 $\gamma$ 的逆接起来，就得到 $\alpha$。反过来，可以取 $k=gh$、$\beta=\alpha$，并让 $\gamma$ 为常值路径。

从原来的任意一对路径 $\beta,\gamma$ 出发，逐渐缩短 $\gamma$，同时把从它末端截去的部分反向接到 $\beta$ 的末端，使两条路径始终有共同的终点。等到 $\gamma$ 缩为常值路径时，共同终点就移到了 $gh$，而 $\beta$ 也变成了 $\alpha$。

记 $M_Z=\operatorname{Map}_{\mathcal C}(T,Z)$。$(E,e,\theta)$ 给出等化子，当且仅当对每个 $T$，由 $e,\theta$ 诱导的下列映射是等价。
$$
M_E\xrightarrow{\sim}M_X\times_{M_Y\times M_Y}M_Y.
$$
右边沿 $(f_*,g_*)$ 和 $M_Y$ 的对角线作拉回。它在 $h\in M_X$ 上方的纤维是 $M_Y$ 中从 $fh$ 到 $gh$ 的路径生象。因此，等化子的泛性质恰好是说，指定 $h$ 和 $\alpha$ 后，图中所有相容的分解组成可缩生象。

## 例子

**经典范畴.** 在经典范畴中，映射生象都是静止的。从 $fh$ 到 $gh$ 的路径恰在 $fh=gh$ 时存在，此时路径生象可缩。因此满足 $fh=gh$ 的每个 $h$ 都有唯一的分解 $h=e\tilde h$。若 $ea=eb$，则 $a,b$ 给出同一个态射的两种分解，故 $a=b$。这就说明 $e$ 是单态射。

**圆周上的环路.** 在集合中，若 $f=g$，等化子就是整个 $X$。在生象范畴中把同一个基点映射 $\iota\colon *\to S^1$ 取两次。它选出圆周上的点 $1$。因此，等化子的一个点就是一条从 $1$ 回到 $1$ 的环路。这样的环路可以绕圆周任意多圈。
$$
\operatorname{eq}_{\mathsf{An}}(\iota,\iota)
\simeq\Omega_1 S^1\simeq\mathbb Z.
$$
沿万有覆叠 $t\mapsto e^{it}$ 提升环路，令提升的起点为 $0$。终点必为 $2\pi n$，其中 $n$ 就是环绕数。固定 $n$ 后，每条提升都可以用直线插值收缩到路径 $t\mapsto 2\pi nt$（$0\le t\le1$）。所以每个环绕数对应一个可缩的分支。投影 $\mathbb Z\to *$ 的纤维有无穷多个分支，因而这个投影不是单态射。

**方程 $t^2=0$ 的零点概形.** 设 $k$ 为域，考虑[[affine-line|仿射直线]] $\mathbb A^1_k$ 的平方映射和零映射。在 $k$ 上，这两个映射只在原点取值相同。它们在经典 $k$-概形范畴中的等化子 $E$ 就是原点 $\operatorname{Spec}k$ 吗？

对任意交换 $k$-代数 $R$，有
$$
\begin{aligned}
E(R)&=\{r\in R\mid r^2=0\}\\
&\cong\operatorname{Hom}_{k\text{-}\mathsf{Alg}}(k[t]/(t^2),R).
\end{aligned}
$$
这里的双射把同态与 $t$ 的像对应起来。因此 $E\cong\operatorname{Spec}(k[t]/(t^2))$。取 $R=k[\varepsilon]/(\varepsilon^2)$，除了 $0$，还有 $\varepsilon$ 满足方程，而 $\operatorname{Spec}k$ 只有一个 $R$-点。$E$ 的底拓扑空间只有原点，坐标环却以 $1,t$ 为 $k$-基，因而原点的重数为二。

**经典范畴中的小极限.** 设 $I$ 是经典小范畴，$\mathcal C$ 是有小积和等化子的经典范畴。给定图表 $D\colon I\to\mathcal C$，先取积 $P=\prod_{i\in\operatorname{Ob} I}D_i$，记投影为 $p_i$。给出 $h\colon T\to P$ 就给出了所有分量 $p_i h$。这些分量何时组成锥？

先看一条态射 $u\colon i\to j$。

![从 T 分别经投影分量到 Dᵢ 和 Dⱼ，底边是从 Dᵢ 到 Dⱼ 的 D(u)。](#fig-components)
*三角形交换的条件是 $p_jh=D(u)p_i h$。*

要同时满足所有这些等式，可以把每个三角形中要比较的两个映射写成 $q_uh$ 和 $r_uh$，其中
$$
\begin{aligned}
q,r&\colon P\rightrightarrows\prod_{u\colon i\to j} D_j,\\
q_u&=p_j,\qquad r_u=D(u)p_i.
\end{aligned}
$$
这样，所有三角形交换就等价于 $qh=rh$。因此从 $T$ 映到 $\operatorname{eq}(q,r)$ 就是给出以 $T$ 为顶点的锥，这个等化子便是 $D$ 的极限。

## 性质

**沿对角线拉回.** 当 $Y\times Y$ 存在时，可以在 $\mathcal C$ 中作下面的[[pullback-category|拉回]]来求等化子。

![方块右边是从 X 到 Y × Y 的配对映射，底边是 Y 的对角线，左上角为等化子。](#fig-2)
*方块的交换同伦是 $(\theta,\mathrm{id}_{ge})\colon(fe,ge)\simeq(ge,ge)$。从任意 $T$ 映入方块后，右边和底边正是 $(f_*,g_*)$ 和 $M_Y$ 的对角线。*

因而只要这个拉回存在，它就满足等化子的泛性质。[[adjunction|右伴随]]和函子 $\operatorname{Map}_{\mathcal C}(T,-)$ 都保持极限，特别地，它们保持等化子。

## 关联

在 [[abelian-category|Abel 范畴]]中，$fh=gh$ 等价于 $(f-g)h=0$，所以 $\operatorname{eq}(f,g)$ 就是差的[[kernel|核]]。把定义中的箭头反向就得到[[coequalizer|余等化子]]。

**层的下降.** 设 $U\to X$ 是覆盖，各重纤维积都存在。记 $p_1,p_2\colon U\times_X U\rightrightarrows U$ 为两个投影。给定集合值层 $\mathcal F$ 和截面 $s\in\mathcal F(U)$，$s$ 能唯一地下降到 $X$，当且仅当它沿两个投影的拉回相等。

![限制映射从 X 上的截面到 U 上的截面。再沿两个投影拉回，得到一对平行箭头。](#fig-descent)
*$\mathcal F(X)$ 是 $p_1^*,p_2^*$ 的等化子。*

对生象值层，二重交叠上要指定一条路径 $\alpha\colon p_1^*s\simeq p_2^*s$。到了三重交叠，沿第 $i$ 个投影拉回 $s$，得到 $s_i$。只保留第 $i,j$ 两个坐标就得到从三重交叠到二重交叠的投影，沿它拉回 $\alpha$，得到路径 $\alpha_{ij}$。

![在三重交叠上，从 s₁ 经 s₂ 到 s₃ 的路径与直接从 s₁ 到 s₃ 的路径由同伦相连。](#fig-triple)
*还需给出同伦 $\alpha_{23}\circ\alpha_{12}\simeq\alpha_{13}$。*

更高重交叠上还有相应的高阶相容条件。因此要对覆盖的整个 [[cech-nerve|Čech 脉]]取 $\mathcal F$ 的值，再取所得余单纯对象的[[totalization|整体化]]。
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
Only the column for $a$ has matching entries, so the answer is $\{a\}$. In general the **equalizer** of $f$ and $g$ in sets is the subset
$$
\operatorname{eq}(f,g)=\{x\in X\mid f(x)=g(x)\}.
$$

If we view sets as static animae, a path from $f(x)$ to $g(x)$ exists precisely when the values agree, and then the anima of paths is contractible. For maps of arbitrary [[anima|animae]], a point of the equalizer consists of a point $x\in X$ together with a path from $f(x)$ to $g(x)$. Even if the endpoints coincide, there may be different loops to choose from.

## Definition

Let $f,g\colon X\rightrightarrows Y$ be parallel morphisms in a category $\mathcal C$. The **equalizer** $E=\operatorname{eq}(f,g)$ is the [[limit|limit]] of the diagram of shape $a\rightrightarrows b$ with arrows $f$ and $g$, when this limit exists. The limit cone supplies a projection $e\colon E\to X$ and a homotopy $\theta\colon fe\simeq ge$.

## Equivalent characterizations

When do a map $e\colon E\to X$ and a homotopy $\theta\colon fe\simeq ge$ exhibit $E$ as the equalizer? For any $h\colon T\to X$, a lift of $h$ to $E$ consists of a map $\tilde h\colon T\to E$ and a homotopy $e\tilde h\simeq h$.

![The solid arrow from T to X is h. The dashed lift goes from T to E, followed by e to X. The parallel arrows f and g go from X to Y.](#fig-1)
*If $E$ is the equalizer, choosing a lift amounts to choosing a path $\alpha\colon fh\simeq gh$. Under the identification $e\tilde h\simeq h$, the path $\theta\tilde h$ corresponds to $\alpha$.*

Once we have fixed $h$, why does a single path suffice? To complete a cone with vertex $T$, we need a map $k\colon T\to Y$ and two paths
$$
fh\xrightarrow{\ \beta\ }k\xleftarrow{\ \gamma\ }gh.
$$
Following $\beta$ and then the reverse of $\gamma$ gives $\alpha$. Conversely, take $k=gh$, let $\beta=\alpha$, and take $\gamma$ to be constant.

Starting with any pair of paths $\beta,\gamma$ as above, gradually shorten $\gamma$ from its endpoint and append the removed segment in reverse to $\beta$, keeping their endpoints together. By the time $\gamma$ becomes constant, the common endpoint has moved to $gh$ and $\beta$ has become $\alpha$.

Write $M_Z=\operatorname{Map}_{\mathcal C}(T,Z)$. The triple $(E,e,\theta)$ is an equalizer if and only if, for every $T$, the following map induced by $e$ and $\theta$ is an equivalence.
$$
M_E\xrightarrow{\sim}M_X\times_{M_Y\times M_Y}M_Y.
$$
The pullback uses $(f_*,g_*)$ and the diagonal. Its fiber over $h$ is the anima of paths from $fh$ to $gh$. Once $h$ and $\alpha$ are fixed, the compatible factorizations therefore form a contractible anima.

## Examples

**Ordinary categories.** When mapping animae are static, a path from $fh$ to $gh$ exists exactly when $fh=gh$, and then the anima of paths is contractible. Every such $h$ has a unique factorization $h=e\tilde h$. If $ea=eb$, then $a$ and $b$ give two factorizations of the same map, so $a=b$. Thus $e$ is a monomorphism.

**Loops in the circle.** For sets, if $f=g$ the equalizer is all of $X$. In animae, take two copies of the map $\iota\colon *\to S^1$ picking out the basepoint $1$. A point of the equalizer is therefore a loop based at $1$, which can wind around the circle any number of times.
$$
\operatorname{eq}_{\mathsf{An}}(\iota,\iota)
\simeq\Omega_1 S^1\simeq\mathbb Z.
$$
Lift a loop along the universal cover $t\mapsto e^{it}$ starting at $0$. The lift ends at $2\pi n$, where $n$ is the winding number. For fixed $n$, linear interpolation contracts the space of lifts to the path $t\mapsto 2\pi nt$ for $0\le t\le1$. Thus each winding number gives one contractible component. The projection $\mathbb Z\to *$ has a fiber with infinitely many components, so it is not a monomorphism.

**The zero scheme of $t^2$.** Consider the squaring map and the zero map on the [[affine-line|affine line]] over a field $k$. The origin is the only $k$-point where these maps agree. Is their equalizer $E$ in the ordinary category of $k$-schemes just the origin $\operatorname{Spec}k$?

For every commutative $k$-algebra $R$ we have
$$
\begin{aligned}
E(R)&=\{r\in R\mid r^2=0\}\\
&\cong\operatorname{Hom}_{k\text{-}\mathsf{Alg}}(k[t]/(t^2),R).
\end{aligned}
$$
The bijection identifies each homomorphism with the image of $t$. Thus $E\cong\operatorname{Spec}(k[t]/(t^2))$. For $R=k[\varepsilon]/(\varepsilon^2)$, both $0$ and $\varepsilon$ satisfy the equation, whereas $\operatorname{Spec}k$ has just one $R$-point. The origin is the only point of $E$ and has multiplicity two since $1,t$ form a $k$-basis of the coordinate ring.

**Small limits in ordinary categories.** Suppose an ordinary category $\mathcal C$ has small products and equalizers. Given a diagram $D\colon I\to\mathcal C$ indexed by a small ordinary category $I$, form $P=\prod_{i\in\operatorname{Ob} I}D_i$ with projections $p_i$. A map $h\colon T\to P$ specifies all the components $p_i h$. When do they form a cone?

Consider one morphism $u\colon i\to j$.

![The maps from T to Dᵢ and Dⱼ are the components of h. The bottom arrow goes from Dᵢ to Dⱼ via D(u).](#fig-components)
*The triangle commutes if and only if $p_jh=D(u)p_i h$.*

To impose all these conditions at once, write the two maps in each comparison as $q_uh$ and $r_uh$, where
$$
\begin{aligned}
q,r&\colon P\rightrightarrows\prod_{u\colon i\to j}D_j,\\
q_u&=p_j,\qquad r_u=D(u)p_i.
\end{aligned}
$$
All the triangles commute precisely when $qh=rh$. Thus a map from $T$ to $\operatorname{eq}(q,r)$ is precisely a cone with vertex $T$, and this equalizer is the limit of $D$.

## Properties

**Pullback along the diagonal.** When $Y\times Y$ exists we can compute the equalizer by the following [[pullback-category|pullback]] in $\mathcal C$.

![The right edge is the pair of maps from X to Y × Y. The bottom edge is the diagonal of Y. The equalizer sits at the upper left.](#fig-2)
*The homotopy making the square commute is $(\theta,\mathrm{id}_{ge})\colon(fe,ge)\simeq(ge,ge)$. Applying $\operatorname{Map}_{\mathcal C}(T,-)$ turns the right and bottom edges into $(f_*,g_*)$ and the diagonal of $M_Y$.*

Thus whenever this pullback exists it has the universal property of the equalizer. [[adjunction|Right adjoints]] and the functors $\operatorname{Map}_{\mathcal C}(T,-)$ preserve limits and in particular equalizers.

## Connections

In an [[abelian-category|abelian category]], $fh=gh$ means $(f-g)h=0$, so $\operatorname{eq}(f,g)$ is the [[kernel|kernel]] of the difference. Reversing the arrows in the definition gives the [[coequalizer|coequalizer]].

**Descent for sheaves.** Let $U\to X$ be a cover for which all the iterated fiber products exist. Write $p_1,p_2\colon U\times_X U\rightrightarrows U$ for the projections. Given a sheaf of sets $\mathcal F$, a section $s\in\mathcal F(U)$ descends uniquely to $X$ if and only if its two pullbacks agree.

![Restriction takes sections on X to sections on U. Pullback along the two projections gives a pair of parallel arrows.](#fig-descent)
*$\mathcal F(X)$ is the equalizer of $p_1^*$ and $p_2^*$.*

For a sheaf of animae we choose a path $\alpha\colon p_1^*s\simeq p_2^*s$ on the double overlap. On the triple overlap, let $s_i$ be the pullback of $s$ along the $i$th projection. Projection onto coordinates $i,j$ pulls $\alpha$ back to a path $\alpha_{ij}$.

![On the triple overlap the path from s₁ through s₂ to s₃ is homotopic to the direct path from s₁ to s₃.](#fig-triple)
*The descent data must also specify a homotopy $\alpha_{23}\circ\alpha_{12}\simeq\alpha_{13}$.*

Higher overlaps require further coherences. We therefore evaluate $\mathcal F$ on the entire [[cech-nerve|Čech nerve]] of the cover and take the [[totalization|totalization]] of the resulting cosimplicial object.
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
\operatorname{eq}(f,g) \arrow[r, "e"] \arrow[d, "g\circ e"'] \arrow[dr, phantom, "\lrcorner", very near start] & X \arrow[d, "{(f,g)}"] \\
Y \arrow[r, "\Delta_Y"'] & Y \times Y
\end{tikzcd}
```

```tikz fig-descent
\begin{tikzcd}[column sep=3em]
\mathcal F(X)\arrow[r,"\mathrm{res}"]&\mathcal F(U)\arrow[r,shift left=0.85ex,"p_1^*"]\arrow[r,shift right=0.85ex,"p_2^*"']&\mathcal F(U\times_X U)
\end{tikzcd}
```

```tikz fig-components
\begin{tikzcd}[column sep=2.3em,row sep=2.6em]
 & T\arrow[dl,"p_i h"']\arrow[dr,"p_j h"] &\\
D_i\arrow[rr,"D(u)"']&&D_j
\end{tikzcd}
```

```tikz fig-triple
\begin{tikzcd}[column sep=2.3em,row sep=2.6em]
 & s_2\arrow[dr,"\alpha_{23}"]\arrow[d,phantom,"\simeq" description] &\\
s_1\arrow[ur,"\alpha_{12}"]\arrow[rr,"\alpha_{13}"']&{}&s_3
\end{tikzcd}
```
