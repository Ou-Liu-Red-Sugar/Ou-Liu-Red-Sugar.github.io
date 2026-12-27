+++
order = 29
catalog_order = 52
related = ["category", "functor", "natural-transformation", "limit", "colimit", "homotopy-coherent", "core", "geometric-realization-simplicial", "loop-space", "pullback-category", "pushout", "span"]
glossary = ["I:diagram"]
tags = ["GCN8", "GKGN", "GVEB", "GAQS"]
keywords = ["指标范畴", "图表范畴", "indexing category", "coinitial", "cofinal", "共首", "共尾", "共首函子", "共尾函子", "共始函子", "共终函子", "共始", "共终"]

[[references]]
author = "Rune Haugseng"
title = "Yet another introduction to ∞-categories"
url = "https://runegha.folk.ntnu.no/naivecat_web.pdf"
lang = "en"
locators = [{page = 125, locator = "Definition 6.5.2"}, {page = 127, locator = "Corollary 6.5.8"}, {page = 128, locator = "Proposition 6.5.10, Theorem 6.5.13"}]

[[references]]
author = "Allen Hatcher"
title = "Algebraic Topology, Chapter 1"
url = "https://pi.math.cornell.edu/~hatcher/AT/ATch1.pdf"
lang = "en"
locators = [{page = 18, locator = "§1.1, Exercise 6"}]

[[references]]
author = "Allen Hatcher"
title = "Algebraic Topology, Chapter 4"
url = "https://pi.math.cornell.edu/~hatcher/AT/ATch4.pdf"
lang = "en"
locators = [{page = 25, locator = "Corollary 4.25"}]
+++

# 图表

把四个函数画成方块，两条复合就一定相等吗？先看方块本身规定了哪些复合关系。下图是两种不同的指标范畴。

![左图的指标范畴由四条边自由生成，右图还要求下边与左边的复合等于右边与上边的复合。](#fig-index)
*左图的四条边自由生成一个范畴，其中 $hf,kg$ 是从 $a$ 到 $d$ 的两条不同态射。右图加上关系 $hf=kg$。*

现在给每个顶点指定一个集合，给每条边指定一个函数。左图中，$hf$ 和 $kg$ 可以对应不同的函数，也可以碰巧对应同一个函数。右图中，它们是同一条态射，因而只能对应同一个函数。图表的形状也包括指标范畴中的这些复合关系。

## 定义

设 $I$ 是小范畴。范畴 $\mathcal C$ 中形状为 $I$ 的**图表**是[[functor|函子]]
$$
D\colon I\longrightarrow\mathcal C.
$$
称 $I$ 为指标范畴。所有这样的图表及其[[natural-transformation|自然变换]]组成函子范畴 $\operatorname{Fun}(I,\mathcal C)$。

## 例子

**交换方块.** 开头右图的指标范畴是 $[1]\times[1]$。在一般的范畴 $\mathcal C$ 中，要给出这种形状的图表，除了四条边，还要指定两条复合之间的同伦。若 $\mathcal C$ 是经典范畴，映射生象都是静止的。此时两条复合相等才有这样的同伦，一旦相等，同伦的选择就组成可缩生象。

在生象范畴中，即使固定四条边，也可能有彼此不同伦的选法。取 $x_0\in S^2$。下图右上角和左下角都是单点，两个单点到球面的映射都选出 $x_0$。

![从圆周经任一单点到球面的复合都取常值 x₀。图中 h₀ 和 h₁ 表示两种不同的交换同伦。](#fig-2)
*$h_0$ 和 $h_1$ 都是从同一个常值映射到它自身的同伦。$h_0$ 在整个同伦过程中取常值 $x_0$。*

怎样区分这些同伦？固定 $z\in S^1$，沿同伦参数看 $z$ 的像，就得到一条从 $x_0$ 回到 $x_0$ 的环路。让 $z$ 在圆周上变化，便得到从圆周到[[loop-space|环路空间]] $\Omega_{x_0} S^2$ 的映射。反过来，这样的映射给出了所需的同伦。

这里没有为圆周指定基点，所以要把上面的映射按自由同伦分类。由于 $S^2$ 单连通，$\Omega_{x_0} S^2$ 道路连通，因而这些自由同伦类对应于其基本群的共轭类。这个群是 $\pi_2(S^2,x_0)$，它是交换群，每个共轭类只有一个元素。于是
$$
\pi_0\operatorname{Map}_{\mathsf{An}}(S^1,\Omega_{x_0}S^2)
\cong\pi_2(S^2,x_0)\cong\mathbb Z.
$$
常值同伦 $h_0$ 对应于 $0$。以球面的恒等映射所代表的类为生成元，从对应于 $1$ 的分支中选取 $h_1$。这样，固定四条边后，就不存在从 $h_0$ 到 $h_1$ 的同伦。

## 性质

**复合.** 给定可复合的 $\alpha\colon i\to j$ 和 $\beta\colon j\to k$，$D$ 把指标范畴中选定的复合三角形送到 $\mathcal C$ 中的复合三角形。特别地，它给出同伦
$$
D(\beta\alpha)\simeq D(\beta)D(\alpha).
$$
更长的复合还涉及这些同伦之间的[[homotopy-coherent|高阶相容性]]。

**图表间的态射.** 要给出从 $D$ 到 $D'$ 的自然变换 $\eta$，须给出函子 $I\times[1]\to\mathcal C$，并将它在两端的限制分别与 $D,D'$ 认同。对每条 $\alpha\colon i\to j$，沿 $\alpha\times\mathrm{id}_{[1]}$ 限制，就得到下面的方块。

![上边和下边分别是 D 和 D′ 在 α 上的值，两条竖边是自然变换在 i、j 处的分量。](#fig-nat)
*函子还给出这些方块与复合相容的高阶同伦。*

若只保留图表间的自然等价，就得到图表范畴的[[core|群胚核]]。若让两端的图表都变化，把所有自然变换作为对象，就得到图表范畴的箭头范畴。相应地，有
$$
\begin{aligned}
\operatorname{Fun}(I,\mathcal C)^\simeq
&\simeq\operatorname{Map}_{\mathsf{Cat}}(I,\mathcal C),\\
\operatorname{Fun}([1],\operatorname{Fun}(I,\mathcal C))
&\simeq\operatorname{Fun}(I\times[1],\mathcal C).
\end{aligned}
$$

**锥与余锥.** 记 $\Delta T$ 为常值图表。自然变换 $\Delta T\to D$ 是以 $T$ 为顶点的锥。把这个锥限制到 $\alpha,\beta$ 的复合三角形上，便得到下图。

![从 T 向 D 在三角形三个顶点处的值分别作映射。](#fig-1)
*底面的复合同伦要与三个侧面的自然性同伦相容。*

自然变换 $D\to\Delta T$ 则给出余锥。若 $D$ 的[[limit|极限]]存在，从 $T$ 映到这个极限就相当于给出以 $T$ 为顶点的锥。对偶地，若 $D$ 的[[colimit|余极限]]存在，从它映到 $T$ 就相当于给出以 $T$ 为顶点的余锥。
$$
\begin{aligned}
&\operatorname{Map}_{\mathcal C}(T,\lim_I D)\\
&\quad\simeq\operatorname{Map}_{\operatorname{Fun}(I,\mathcal C)}(\Delta T,D),\\
&\operatorname{Map}_{\mathcal C}(\operatorname{colim}_I D,T)\\
&\quad\simeq\operatorname{Map}_{\operatorname{Fun}(I,\mathcal C)}(D,\Delta T).
\end{aligned}
$$
若 $\mathcal C$ 有所有 $I$ 形极限和余极限，让 $D$ 也变化，就得到伴随
$$
\operatorname{colim}_I\dashv\Delta\dashv\lim_I.
$$

**逐点计算.** 设 $K$ 是小范畴，$F\colon K\to\operatorname{Fun}(I,\mathcal C)$ 是一张由 $I$ 形图表组成的 $K$ 形图表。固定 $i\in I$，把各张图表在 $i$ 处的值取出来，就得到 $K$ 形图表 $k\mapsto F(k)(i)$。若 $\mathcal C$ 有所有 $K$ 形极限，就可以这样逐点算极限。余极限也一样，只需假设 $\mathcal C$ 有所有 $K$ 形余极限。
$$
\begin{aligned}
(\lim_K F)(i)&\simeq\lim_{k\in K}F(k)(i),\\
(\operatorname{colim}_K F)(i)&\simeq\operatorname{colim}_{k\in K}F(k)(i).
\end{aligned}
$$
给定 $i\to i'$，两处算出的极限之间的态射从哪里来？这条箭头诱导两个 $K$ 形图表之间的自然变换，取极限就得到所求的态射。具体地，交换两个指标后再取极限，得到复合
$$
I\xrightarrow{\ \widetilde F\ }\operatorname{Fun}(K,\mathcal C)
\xrightarrow{\ \lim_K\ }\mathcal C.
$$
对伴随 $\Delta_K\dashv\lim_K$ 应用 $\operatorname{Fun}(I,-)$。交换两个指标后，$\operatorname{Fun}(I,\Delta_K)$ 正是图表范畴 $\operatorname{Fun}(I,\mathcal C)$ 上的常值 $K$ 形图表函子。它的右伴随逐点取极限，因此上面的复合就是 $F$ 的极限。

**限制图表.** 设 $D\colon [2]\to\mathcal C$。只保留最后一项 $D(2)$ 就能求出余极限，只保留第一项 $D(0)$ 就能求出极限。换一张图表，怎样判断哪些项可以略去？

一般地，给定小范畴之间的函子 $u\colon J\to I$，考虑沿 $u$ 把图表 $D\colon I\to\mathcal C$ 限制为 $Du$。记 $|-|$ 为范畴的[[geometric-realization-simplicial|几何实现]]。固定 $i\in I$，考虑两种方向的箭头。

**共尾（cofinal）.** $I_{i/}\times_I J$ 的对象是 $j\in J$ 连同一条 $i\to u(j)$。若对每个 $i$ 都有
$$
|I_{i/}\times_I J|\simeq *,
$$
就称 $u$ 共尾。此时沿 $u$ 限制不改变余极限。
$$
\operatorname{colim}_J Du\xrightarrow{\sim}\operatorname{colim}_I D.
$$

**共首（coinitial）.** $J\times_I I_{/i}$ 的对象是 $j\in J$ 连同一条 $u(j)\to i$。若对每个 $i$ 都有
$$
|J\times_I I_{/i}|\simeq *,
$$
就称 $u$ 共首，即 $u^{\mathrm{op}}$ 共尾。此时沿 $u$ 限制不改变极限。
$$
\lim_I D\xrightarrow{\sim}\lim_J Du.
$$

两式中只要有一边存在，另一边就存在，且比较映射是等价。回到 $[2]$，每个 $i$ 都有唯一的箭头 $i\to 2$ 和 $0\to i$，所以 $\{2\}$ 的包含函子共尾，$\{0\}$ 的包含函子共首。

如果删去余伸展 $I=\{1\to0\leftarrow2\}$ 中的 $0$，只保留离散子范畴 $J=\{1,2\}$，会怎样？这时 $J\times_I I_{/0}$ 中的两个对象分别是 $1\to0$ 和 $2\to0$，它们之间没有态射。因此这个包含函子不共首。下图让两个单点集分别映到 $S=\{a,b\}$ 中不同的点。

![删去二元集 S 后，原来的余伸展只剩两个单点集。](#fig-delete)
*在左图中，$a\ne b$，两个单点集在 $S$ 上的纤维积为空。删去 $S$ 后，右图只需求两个单点集的积，结果是单点。*

## 关联

**概形.** 上例中，余伸展的极限是[[pullback-category|拉回]]。在经典概形范畴中，沿 $Y\to S$ 对 $X\to S$ 作基变换也用到拉回。若要把同一概形的两个开子概形 $U,V$ 沿交集粘起来，所用的图表则是[[span|伸展]]，取的是[[pushout|推出]]。

![左图是基变换的拉回方块，右图是沿开子概形的交集粘合的推出方块。](#fig-schemes)
*左图的两个投影在 $S$ 上相容。右图中，两个包含映射在 $U\cap V$ 上的限制相同。*

给定测试概形 $T$，记 $u\colon T\to X$，$v\colon T\to Y$。左图的泛性质写成
$$
\begin{aligned}
&\operatorname{Hom}(T,X\times_S Y)\\
&\quad\cong\{(u,v)\mid pu=qv\}.
\end{aligned}
$$

**母题空间.** 设 $S$ 是拟紧拟分离概形。在母题空间范畴 $\mathsf H(S)$ 中，给定余伸展 $X\xrightarrow{p} Z\xleftarrow{q}Y$ 和母题空间 $T$。给出从 $T$ 到拉回 $X\times_Z Y$ 的态射，相当于给出 $u\colon T\to X$、$v\colon T\to Y$，以及映射生象 $\operatorname{Map}_{\mathsf H(S)}(T,Z)$ 中从 $pu$ 到 $qv$ 的一条路径。这和开头的生象方块一样，四条边给定后还需选定同伦。

# diagram

Suppose four functions between sets form the edges of a square. Must the two composites agree? First consider which relations the square imposes. Here are two possible indexing categories.

![The four edges freely generate the category on the left. The category on the right imposes equality of the two composites.](#fig-index)
*In the free category on the four edges on the left, $hf$ and $kg$ are distinct morphisms from $a$ to $d$. The category on the right imposes the relation $hf=kg$.*

Now assign a set to each vertex and a function to each edge. On the left, $hf$ and $kg$ can correspond to different functions, though they may happen to agree. On the right, they represent a single morphism and must therefore be assigned the same function. Such relations in the indexing category are part of the shape of a diagram.

## Definition

Let $I$ be a small category. An $I$-shaped **diagram** in a category $\mathcal C$ is a [[functor|functor]]
$$
D\colon I\longrightarrow\mathcal C.
$$
We call $I$ the indexing category. These diagrams and their [[natural-transformation|natural transformations]] form the functor category $\operatorname{Fun}(I,\mathcal C)$.

## Examples

**Commutative squares.** The indexing category on the right is $[1]\times[1]$. A diagram of this shape in a general category $\mathcal C$ specifies four edges and a homotopy between the two composites. In an ordinary category the mapping animae are static. Such a homotopy exists precisely when the composites are equal, and the anima of choices is then contractible.

In the category of animae, even fixing all four edges can leave several homotopy classes of choices. Choose $x_0\in S^2$. The upper right and lower left vertices in the square below are points, and both maps from a point to the sphere pick out $x_0$.

![Both composites from the circle through a point to the sphere are constant at x₀. Two possible homotopies are labeled h₀ and h₁.](#fig-2)
*Both $h_0$ and $h_1$ are homotopies from the same constant map to itself. The homotopy $h_0$ stays at $x_0$ throughout.*

How can we distinguish these homotopies? Fix $z\in S^1$. As the homotopy parameter varies, the image of $z$ traces a loop based at $x_0$. Varying $z$ gives a map from the circle to the [[loop-space|loop space]] $\Omega_{x_0}S^2$. Conversely, such a map specifies the homotopy.

There is no basepoint condition on the circle, so we classify these maps up to free homotopy. Since $S^2$ is simply connected, $\Omega_{x_0}S^2$ is path connected. These classes therefore correspond to conjugacy classes in its fundamental group $\pi_2(S^2,x_0)$. This group is abelian, so each conjugacy class is a singleton. Hence
$$
\pi_0\operatorname{Map}_{\mathsf{An}}(S^1,\Omega_{x_0}S^2)
\cong\pi_2(S^2,x_0)\cong\mathbb Z.
$$
The constant homotopy $h_0$ corresponds to $0$. Taking the class of the identity map of the sphere as generator, choose $h_1$ in the component corresponding to $1$. Thus no homotopy between $h_0$ and $h_1$ keeps all four edges fixed.

## Properties

**Composition.** Given $\alpha\colon i\to j$ and $\beta\colon j\to k$, the functor $D$ carries a chosen composition triangle in $I$ to one in $\mathcal C$. In particular it supplies a homotopy
$$
D(\beta\alpha)\simeq D(\beta)D(\alpha).
$$
Longer composites also involve [[homotopy-coherent|higher coherences]] among these homotopies.

**Maps of diagrams.** A natural transformation $\eta$ from $D$ to $D'$ is a functor $I\times[1]\to\mathcal C$ together with identifications of its two restrictions at the endpoints with $D$ and $D'$. For each $\alpha\colon i\to j$, restricting the functor along $\alpha\times\mathrm{id}_{[1]}$ gives a square.

![The horizontal maps are the values of D and D′ on α. The vertical maps are the components at i and j.](#fig-nat)
*The functor also supplies higher homotopies making the squares compatible with composition.*

Keeping only natural equivalences gives the [[core|core]] of the diagram category. The arrow category of $\operatorname{Fun}(I,\mathcal C)$ has all natural transformations as objects. We have
$$
\begin{aligned}
\operatorname{Fun}(I,\mathcal C)^\simeq
&\simeq\operatorname{Map}_{\mathsf{Cat}}(I,\mathcal C),\\
\operatorname{Fun}([1],\operatorname{Fun}(I,\mathcal C))
&\simeq\operatorname{Fun}(I\times[1],\mathcal C).
\end{aligned}
$$

**Cones and cocones.** Write $\Delta T$ for the constant diagram. A natural transformation $\Delta T\to D$ is a cone with vertex $T$. Restricting to a chosen composition triangle for $\alpha,\beta$ in $I$ gives the diagram below.

![The cone maps T to the three objects of the composition triangle under D.](#fig-1)
*The composition homotopy on the base must be coherent with the naturality homotopies on the three sides.*

A natural transformation $D\to\Delta T$ gives a cocone. When the [[limit|limit]] of $D$ exists, mapping $T$ into it amounts to giving a cone with vertex $T$. Dually, when the [[colimit|colimit]] exists, mapping it into $T$ amounts to giving a cocone with vertex $T$.
$$
\begin{aligned}
&\operatorname{Map}_{\mathcal C}(T,\lim_I D)\\
&\quad\simeq\operatorname{Map}_{\operatorname{Fun}(I,\mathcal C)}(\Delta T,D),\\
&\operatorname{Map}_{\mathcal C}(\operatorname{colim}_I D,T)\\
&\quad\simeq\operatorname{Map}_{\operatorname{Fun}(I,\mathcal C)}(D,\Delta T).
\end{aligned}
$$
If $\mathcal C$ admits all $I$-shaped limits and colimits, varying $D$ gives the adjunctions
$$
\operatorname{colim}_I\dashv\Delta\dashv\lim_I.
$$

**Pointwise computation.** Let $K$ be a small category and let $F\colon K\to\operatorname{Fun}(I,\mathcal C)$ be a diagram of diagrams. Fix $i\in I$ and evaluate each diagram at $i$ to get a $K$-shaped diagram $k\mapsto F(k)(i)$. If $\mathcal C$ admits all $K$-shaped limits, we can compute limits pointwise in this way. The same holds for colimits if $\mathcal C$ admits all $K$-shaped colimits.
$$
\begin{aligned}
(\lim_K F)(i)&\simeq\lim_{k\in K}F(k)(i),\\
(\operatorname{colim}_K F)(i)&\simeq\operatorname{colim}_{k\in K}F(k)(i).
\end{aligned}
$$
Given $i\to i'$, what gives the map between the two pointwise limits? The arrow induces a natural transformation between the two $K$-shaped diagrams. Taking limits gives the desired map. In other words, interchanging the two indices and then taking the limit gives the composite
$$
I\xrightarrow{\ \widetilde F\ }\operatorname{Fun}(K,\mathcal C)
\xrightarrow{\ \lim_K\ }\mathcal C.
$$
Apply $\operatorname{Fun}(I,-)$ to the adjunction $\Delta_K\dashv\lim_K$. After interchanging the indices, $\operatorname{Fun}(I,\Delta_K)$ is the constant $K$-shaped diagram functor on $\operatorname{Fun}(I,\mathcal C)$. Its right adjoint takes limits pointwise, so the composite above is the limit of $F$.

**Restricting a diagram.** For $D\colon[2]\to\mathcal C$, the last term $D(2)$ gives its colimit and the first term $D(0)$ gives its limit. For other diagrams, how can we tell which terms we can omit?

More generally, let $u\colon J\to I$ be a functor between small categories and restrict a diagram $D\colon I\to\mathcal C$ along $u$ to obtain $Du$. Write $|-|$ for the [[geometric-realization-simplicial|geometric realization]] of a category. For a fixed $i\in I$, consider arrows in the two possible directions.

**Cofinal functors.** An object of $I_{i/}\times_I J$ consists of $j\in J$ and an arrow $i\to u(j)$. We call $u$ **cofinal** if for every $i$ we have
$$
|I_{i/}\times_I J|\simeq *.
$$
Restriction along $u$ then preserves the colimit.
$$
\operatorname{colim}_J Du\xrightarrow{\sim}\operatorname{colim}_I D.
$$

**Coinitial functors.** An object of $J\times_I I_{/i}$ consists of $j\in J$ and an arrow $u(j)\to i$. We call $u$ **coinitial** if for every $i$ we have
$$
|J\times_I I_{/i}|\simeq *.
$$
Equivalently, $u^{\mathrm{op}}$ is cofinal. Restriction along $u$ then preserves the limit.
$$
\lim_I D\xrightarrow{\sim}\lim_J Du.
$$

In either comparison, if one side exists, so does the other, and the comparison map is an equivalence. For $[2]$ there is a unique arrow $i\to 2$ and a unique arrow $0\to i$ for each $i$. Thus the inclusion of $\{2\}$ is cofinal and the inclusion of $\{0\}$ is coinitial.

What happens if we remove $0$ from the cospan $I=\{1\to0\leftarrow2\}$, leaving the discrete subcategory $J=\{1,2\}$? The category $J\times_I I_{/0}$ has two objects, $1\to0$ and $2\to0$, with no morphisms between them. Thus the inclusion is not coinitial. In the diagram below the two singletons map to different elements of $S=\{a,b\}$.

![Removing S leaves just the two singletons.](#fig-delete)
*On the left, the two singletons have empty fiber product over $S$ because $a\ne b$. After removing $S$, the limit on the right is the product of two singletons, hence a singleton.*

## Connections

**Schemes.** In the preceding example the limit of the cospan is a [[pullback-category|pullback]]. In ordinary schemes, base change of $X\to S$ along $Y\to S$ is also a pullback. To glue two open subschemes $U,V$ of the same scheme along their intersection, we take the [[pushout|pushout]] of a [[span|span]].

![The square on the left is a pullback for base change. The one on the right is a pushout for gluing along an intersection.](#fig-schemes)
*The two projections on the left agree after composition with the maps to $S$. The two inclusions on the right agree on $U\cap V$.*

For a test scheme $T$, write $u\colon T\to X$ and $v\colon T\to Y$. The universal property of the left square reads
$$
\begin{aligned}
&\operatorname{Hom}(T,X\times_S Y)\\
&\quad\cong\{(u,v)\mid pu=qv\}.
\end{aligned}
$$

**Motivic spaces.** Let $S$ be a quasi-compact, quasi-separated scheme. Consider a cospan $X\xrightarrow{p} Z\xleftarrow{q}Y$ and a motivic space $T$ in $\mathsf H(S)$. Giving a map $T\to X\times_Z Y$ amounts to giving maps $u\colon T\to X$ and $v\colon T\to Y$ together with a path from $pu$ to $qv$ in $\operatorname{Map}_{\mathsf H(S)}(T,Z)$. As in the square of animae, the four edges come with a choice of homotopy.

# 图源 / Figure sources

```tikz fig-index
\begin{tikzcd}[row sep=3.2em,column sep=4em]
a\arrow[r,"f"]\arrow[d,"g"'] \arrow[dr,phantom,"{\scriptstyle hf\ne kg}"] & b\arrow[d,"h"] && a\arrow[r,"f"]\arrow[d,"g"'] \arrow[dr,phantom,"{\scriptstyle hf=kg}"] & b\arrow[d,"h"]\\
c\arrow[r,"k"']& d && c\arrow[r,"k"']&d
\end{tikzcd}
```

```tikz fig-nat
\begin{tikzcd}[row sep=2.2em,column sep=3.5em]
D(i)\arrow[r,"{D(\alpha)}"]\arrow[d,"\eta_i"'] \arrow[dr,phantom,"\simeq"]& D(j)\arrow[d,"\eta_j"]\\
D'(i)\arrow[r,"{D'(\alpha)}"']&D'(j)
\end{tikzcd}
```

```tikz fig-delete
\begin{tikzcd}[column sep=1.6em]
 &\varnothing\arrow[dl]\arrow[d]\arrow[dr]&&&& *\arrow[dl]\arrow[dr]&\\
*\arrow[r,"a"']&S&*\arrow[l,"b"]&&*&&*
\end{tikzcd}
```

```tikz fig-1
\begin{tikzcd}[row sep=2.4em, column sep=2.8em]
& T \arrow[dl, "\eta_i"'] \arrow[d, "\eta_j" description] \arrow[dr, "\eta_k"] & \\
D(i) \arrow[r, "{D(\alpha)}"] \arrow[rr, bend right=24, "{D(\beta \circ \alpha)}"'] & D(j) \arrow[r, "{D(\beta)}"] & D(k)
\end{tikzcd}
```

```tikz fig-2
\begin{tikzpicture}[>=stealth, scale=1.0]
  \fill[teal!8, rounded corners=3pt] (0.25,0.25) rectangle (3.75,2.55);
  \node (TL) at (0,2.8) {$S^1$};
  \node (TR) at (4,2.8) {$*$};
  \node (BL) at (0,0) {$*$};
  \node (BR) at (4,0) {$S^2$};
  \draw[->, thick] (TL) -- node[above, font=\small] {$!$} (TR);
  \draw[->, thick] (TL) -- node[left, font=\small] {$!$} (BL);
  \draw[->, thick] (TR) -- node[right, font=\small] {$x_0$} (BR);
  \draw[->, thick] (BL) -- node[below, font=\small] {$x_0$} (BR);
  \draw[->,double,thick,teal!65!black] (2.10,2.26) -- (0.95,1.13) node[midway,left=4pt,font=\small] {$h_0$};
  \draw[->,double,thick,red!62!black] (3.02,1.65) -- (1.87,0.52) node[midway,right=4pt,font=\small] {$h_1$};
\end{tikzpicture}
```

```tikz fig-schemes
\begin{tikzcd}[column sep=3em,row sep=2.5em]
X\times_S Y\arrow[r,"\operatorname{pr}_X"]\arrow[d,"\operatorname{pr}_Y"']\arrow[dr,phantom,"\lrcorner",very near start]& X\arrow[d,"p"] &[.55em]
U\cap V\arrow[r,hook]\arrow[d,hook] & U\arrow[d,hook]\\
Y\arrow[r,"q"']& S & V\arrow[r,hook] & U\cup V\arrow[ul,phantom,"\ulcorner",very near start]
\end{tikzcd}
```
