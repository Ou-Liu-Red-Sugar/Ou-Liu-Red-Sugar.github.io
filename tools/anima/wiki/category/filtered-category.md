+++
order = 31
catalog_order = 65
related = ["filtered-colimit", "diagram", "sifted-colimit", "accessible-category", "finite-presentation"]
glossary = ["I:filtered category"]
keywords = ["余滤过范畴", "cofiltered category", "有限图表", "finite diagram", "滤范畴", "共终", "共尾", "平行态射"]

[[references]]
author = "Rune Haugseng"
title = "Yet another introduction to ∞-categories"
url = "https://runegha.folk.ntnu.no/naivecat_web.pdf"
lang = "en"
locators = [{page = 170, locator = "Definition 9.2.1"}, {page = 172, locator = "Definition 9.3.1, Observation 9.3.5, Lemma 9.3.6"}, {page = 173, locator = "Fact 9.3.9, Proposition 9.3.11, Exercise 9.5, Theorem 9.3.14"}, {page = 174, locator = "Theorem 9.3.14 (continued)"}]

[[references]]
author = "Animarium"
title = "Stable Homotopy Theory and Higher Algebra"
url = "https://animarium.org/stable-homotopy-higher-algebra/section/adjunctions/filtered-and-sifted-categories/index.html"
lang = "en"
locators = [{locator = "Definition 22.6.1, Theorem 22.6.3, Corollary 22.6.4, Definition 22.6.6, Theorem 22.6.8, Proposition 22.6.10"}]
+++

# 滤过范畴

在一点附近，怎样比较定义在不同开集上的两个截面？设 $\mathcal F$ 是拓扑空间 $X$ 上的集合值预层，$U,V$ 是点 $x$ 的开邻域。把 $s\in\mathcal F(U)$ 和 $t\in\mathcal F(V)$ 都限制到 $U\cap V$，就可以比较它们了。$s,t$ 在[[stalk|茎]] $\mathcal F_x$ 中给出同一个元素，当且仅当存在 $x$ 的开邻域 $W\subseteq U\cap V$，使得 $s|_W=t|_W$。

例如，取交换环 $A$ 的[[prime-spectrum|素谱]] $X=\operatorname{Spec}A$，点 $x$ 对应于素理想 $\mathfrak p$。若 $f,g,h\notin\mathfrak p$，下图中的主开集都是 $x$ 的邻域。箭头按限制截面的方向画。

![从主开邻域 D(f) 和 D(g) 都能限制到 D(fg)，再与 D(h) 相交得到 D(fgh)。](#fig-2)
*$D(f)\cap D(g)=D(fg)$，再与 $D(h)$ 相交就得到 $D(fgh)$。有限个主开邻域的交仍是主开邻域。*

按反向包含排列 $x$ 的开邻域，有限个邻域的交就是它们的共同上界。这几个邻域各有一条箭头指向交集。不同的限制次序给出相同的映射，因为两个邻域之间至多有一条箭头。

在一般范畴中，把图表里的每个对象都映到同一个对象 $i$，还要考虑这些映射是否与图表中的态射相容。例如，对图表 $F$ 中的一条箭头 $F(u)$，要让下面的三角形交换。

![从 F(a) 经 F(u) 到 F(b)，两个对象分别沿 λₐ 和 λᵦ 指向 i。](#fig-cocone)
*要给出同伦 $\lambda_b\circ F(u)\simeq\lambda_a$。*

把这样的映射、同伦和高阶相容数据一起给出，就得到了顶点为 $i$ 的余锥。滤过性要求每个有限图表都有这样的余锥。

## 定义

若范畴 $K$ 在 $\mathsf{Cat}$ 中可由空范畴 $\varnothing$、一点 $[0]$ 和一条箭头 $[1]$ 经有限次[[pushout|推出]]得到，就称 $K$ 为**有限范畴**。以这样的 $K$ 为指标的[[diagram|图表]]称为**有限图表**。

若范畴 $I$ 中每个有限图表 $F\colon K\to I$ 都有余锥，就称 $I$ 为**滤过范畴**。这里，$F$ 的余锥由对象 $i\in I$ 和自然变换 $F\to\operatorname{const}_i$ 给出，其中 $\operatorname{const}_i$ 是取值为 $i$ 的常值图表。

## 等价刻画

**余锥范畴.** 给 $K$ 添上一个终对象 $\infty$，得到[[join-and-cone|范畴联接]] $K^\rhd=K\star\{\infty\}$。给出余锥就相当于把 $F$ 延拓到 $K^\rhd$，新顶点 $\infty$ 的像就是余锥的顶点。

记 $I_{F/}$ 为 $F$ 的余锥范畴。按定义，只要求每个有限图表的 $I_{F/}$ 非空。一个等价的刻画是，每个有限图表的余锥范畴都有可缩的[[geometric-realization-simplicial|几何实现]]。
$$
|I_{F/}|\simeq *.
$$
从非空到可缩，用到 Haugseng 讲义中的一个事实。若某个范畴中每个有限图表都有余锥，则这个范畴的几何实现可缩。

要把它用于 $I_{F/}$，只需注意，$I_{F/}$ 中以 $L$ 为指标的图表相当于一个函子 $K\star L\to I$，它在 $K$ 上的限制是 $F$。若 $L$ 有限，则 $K\star L$ 也有限。由 $I$ 的滤过性，这个函子可以延拓到
$$
(K\star L)^\rhd\simeq K\star L^\rhd.
$$
因此原来的 $L$ 形图表也能延拓到 $L^\rhd$，即在 $I_{F/}$ 中有余锥。

**有限极限.** 小范畴 $I$ 滤过，当且仅当在[[anima|生象]]范畴中沿 $I$ 取余极限保持有限极限。换言之，对每个有限范畴 $K$ 和每个图表 $D\colon I\times K\to\mathsf{An}$，下列自然映射都是等价。
$$
\operatorname*{colim}_{i\in I}\lim_{k\in K}D(i,k)
\longrightarrow
\lim_{k\in K}\operatorname*{colim}_{i\in I}D(i,k).
$$

对每个 $i$，极限 $\lim_k D(i,k)$ 都有到各个 $D(i,k)$ 的投影。沿 $i$ 取余极限，这些投影便给出以左边为顶点的锥，从而诱导上面的比较映射。

## 例子

**经典范畴.** 在经典范畴 $I$ 中，映射生象都是静止的，余锥的相容条件化为等式。此时 $I$ 滤过，当且仅当它满足以下三条。

1. $I$ 非空。

2. 任意两个对象 $i,j$ 都能映到同一个对象 $k_1$。

3. 对任意两条平行态射 $u,v\colon k_1\rightrightarrows k_2$，存在 $w\colon k_2\to i_*$ 使 $wu=wv$。

![左边的两条箭头终点相同，右边的两条平行箭头与 w 复合后相等。](#fig-1)
*第二条用来选取共同的顶点，第三条用来使余锥满足相容条件。*

三条条件分别来自空图表、两个离散的点和一对平行箭头。最后一种形状也有限。把两份 $[1]$ 的起点与起点、终点与终点分别粘在一起，就得到
$$
[1]\sqcup_{[0]\sqcup[0]}[1].
$$
给这两条箭头取余锥时，从 $k_2$ 到顶点的态射就是所需的 $w$。反过来，三条条件怎样给出任意有限图表的余锥，见下方的补充证明。

**开邻域.** 开头的邻域范畴含有全空间 $X$。取交就满足第二条，第三条由偏序自动保证。

**两条平行箭头.** 只有前两条还不够。设 $J$ 只有两个对象 $i,j$ 和两条非恒等态射 $u,v\colon i\rightrightarrows j$。两个对象都能映到 $j$，但从 $j$ 出发只有恒等态射，不能使 $u,v$ 在复合后相等。所以 $J$ 不滤过。沿 $J$ 取余极限就是取[[coequalizer|余等化子]]。

## 性质

**几何实现.** 设 $I$ 是小滤过范畴。空图表的余锥只需选取顶点，因此它的余锥范畴就是 $I$。由余锥范畴的刻画，$I$ 的几何实现可缩。用常值图表的余极限来写，就是
$$
|I|\simeq \operatorname*{colim}_{i\in I}*\simeq *.
$$

**筛范畴.** 有限积是有限极限，故 $I$ 也是[[sifted-category|筛范畴]]，特别地，对角函子 $I\to I\times I$ [[diagram|共尾]]。反过来，$\mathbb{\Delta}^{\mathrm{op}}$ 是筛范畴，却不满足经典情形的第三条。把两条不同的箭头 $[1]\rightrightarrows[0]$ 与任意 $[0]\to[n]$ 复合，所得箭头在 $\mathbb{\Delta}$ 中对应两个不同的常值映射 $[n]\to[1]$。

**可数积.** 沿自然数的通常次序取余极限，能否与可数积交换？$\mathbb N$ 是滤过的，因为任意有限多个自然数都有共同上界。取 $A_m=\{0,\ldots,m\}$，过渡映射为包含。把这些集合看成静止生象，比较映射就是下面的包含映射。
$$
\operatorname*{colim}_m A_m^{\mathbb N}
\hookrightarrow
\left(\operatorname*{colim}_m A_m\right)^{\mathbb N}
=\mathbb N^{\mathbb N}.
$$
左边的每个数列都属于某个 $A_m^{\mathbb N}$，也就是说，数列里的每个数都不超过同一个 $m$。右边还含有数列 $(0,1,2,\ldots)$。因此不能把有限积换成可数积。

## 关联

**取茎.** 回到开头的预层。把 $x$ 的开邻域按反向包含排列，取茎就是取[[filtered-colimit|滤过余极限]]。
$$
\mathcal F_x=\operatorname*{colim}_{U\ni x}\mathcal F(U).
$$
预层的有限极限在每个开集上分别计算，而滤过余极限与有限极限交换，所以取茎保持有限极限。平展层在几何点处的茎也可这样计算，箭头从平展邻域指向它的细化。

**余滤过范畴.** 若 $J^{\mathrm{op}}$ 滤过，就称 $J$ 余滤过。此时每个有限图表 $F\colon K\to J$ 都有锥 $\operatorname{const}_j\to F$。例如，$p$-进整数由下列逆极限给出，其中 $p$ 是素数，指标范畴是 $\mathbb N_{\ge1}^{\mathrm{op}}$。
$$
\mathbb Z_p\simeq\lim\bigl(\mathbb Z/p\longleftarrow\mathbb Z/p^2\longleftarrow\mathbb Z/p^3\longleftarrow\cdots\bigr).
$$

**有限表现.** 设 $R$ 是交换环，$B$ 是[[finite-presentation|有限表现]]的交换 $R$-代数。给定交换 $R$-代数的滤过图表 $(A_i)$，每个同态 $B\to\operatorname{colim}_i A_i$ 都能经由某一项分解。先在同一项中选出有限个生成元的像，再往后使有限条关系同时成立。

**可达范畴.** 在小范畴 $\mathcal C_0$ 上自由添入小滤过余极限，得到[[accessible-category|可达范畴]] $\operatorname{Ind}(\mathcal C_0)$。当 $\mathcal C_0$ 有有限余极限时，这个范畴还是可表现的。

## 补充

### 经典情形中三条条件为何足够

设经典范畴 $I$ 满足三条条件。对有限范畴 $K$ 的构造作归纳，证明每个 $F\colon K\to I$ 都有余锥。空图表的情形用到第一条。若 $K=[0]$ 或 $[1]$，取其终对象的像作顶点即可。

现在设 $K$ 是下图在 $\mathsf{Cat}$ 中的推出，其中 $A,B,C$ 都已在前面的步骤中构造出来。

![B 映入 A 和 C，右下角 K 是这两个函子的推出。](#fig-glue)
*推出方块给出自然同构，把 $F$ 经由 $A$ 和 $C$ 限制到 $B$ 所得的两个图表认同起来。*

由归纳假设，$F$ 在 $A,C$ 上的限制都有余锥。用第二条把这两个顶点映到同一对象 $t$，得到两个顶点都为 $t$ 的余锥。要把它们拼起来，还需让它们在 $B$ 上一致。

为什么只需在 $B$ 中检查有限多个对象？每次作推出时，所得范畴中的对象都等价于从两边之一来的对象。事实上，在图中的 $K$ 里取由 $A,C$ 的像组成的[[full-subcategory|满子范畴]] $K'$。由推出的泛性质得到函子 $K\to K'$，它与包含函子 $K'\to K$ 的复合等价于 $\operatorname{id}_K$。从三种最初的范畴出发，归纳可知 $B$ 只有有限多个对象等价类。

每个等价类选一个代表 $b$。用图中的自然同构把两个限制在 $b$ 处的值认作同一个对象 $F_B(b)$，两个余锥在 $b$ 处便给出一对平行态射。

![从 F_B(b) 到 t 的两个余锥分量，后面接一条从 t 到 t′ 的箭头 w。](#fig-equalize)
*第三条给出 $w\colon t\to t'$，使得 $w\lambda_b=w\mu_b$。*

把两个余锥都与 $w$ 复合，再处理下一个代表。已成立的等式在继续复合后仍然成立。有限步后，两个余锥在所有代表处的分量都相等，由自然性可知它们在 $B$ 的每个对象处都相等。

由于 $I$ 是经典范畴，自然变换由各对象处的分量决定。对上面的推出方块应用 $\operatorname{Fun}(-,I)$，得到拉回方块。

![从 K 上的函子分别限制到 C 和 A，再限制到 B，四个函子范畴组成拉回方块。](#fig-fun)
*两个余锥在 $B$ 上一致，因此可以拼成 $F$ 的余锥。*

# filtered category

How can we compare two local sections defined on different open sets near a point? Let $\mathcal F$ be a presheaf of sets on a topological space $X$, and let $U,V$ be open neighborhoods of $x$. Restricting $s\in\mathcal F(U)$ and $t\in\mathcal F(V)$ to $U\cap V$ allows us to compare them. The sections $s$ and $t$ represent the same element of the [[stalk|stalk]] $\mathcal F_x$ if and only if $s|_W=t|_W$ for some open neighborhood $W\subseteq U\cap V$ of $x$.

For example, let $X=\operatorname{Spec}A$ be the [[prime-spectrum|spectrum]] of a commutative ring $A$, and let $x$ correspond to a prime ideal $\mathfrak p$. If $f,g,h\notin\mathfrak p$, all the principal opens in the diagram contain $x$. The arrows point in the direction of restriction.

![Sections on D(f) and D(g) restrict to D(fg). Intersecting with D(h) gives D(fgh).](#fig-2)
*We have $D(f)\cap D(g)=D(fg)$. Intersecting once more with $D(h)$ gives $D(fgh)$. A finite intersection of principal open neighborhoods is again a principal open neighborhood.*

Order the open neighborhoods of $x$ by reverse inclusion. The intersection of any finite family of neighborhoods is then an upper bound for that family. Each member has an arrow to the intersection. All ways of restricting to it agree because there is at most one arrow from one neighborhood to another.

In a general category, maps from the objects of a diagram to a common object $i$ must also be compatible with the morphisms in the diagram if they are to form a cocone. For instance, each arrow $F(u)$ of a diagram $F$ gives a triangle that must commute.

![An arrow F(u) goes from F(a) to F(b), and λₐ and λᵦ take the two objects to i.](#fig-cocone)
*We need a homotopy $\lambda_b\circ F(u)\simeq\lambda_a$.*

These maps, homotopies and higher coherences together form a cocone with vertex $i$. Filteredness asks that every finite diagram admit such a cocone.

## Definition

A category $K$ is **finite** if it can be obtained in $\mathsf{Cat}$ from $\varnothing$, the point $[0]$ and the arrow $[1]$ by finitely many [[pushout|pushouts]]. A [[diagram|diagram]] is finite if its indexing category is finite.

A category $I$ is **filtered** if every finite diagram $F\colon K\to I$ admits a cocone. A cocone on $F$ consists of an object $i\in I$ and a natural transformation $F\to\operatorname{const}_i$, where $\operatorname{const}_i$ is the constant diagram at $i$.

## Equivalent characterizations

**The category of cocones.** Adjoining a terminal object $\infty$ to $K$ gives the [[join-and-cone|categorical join]] $K^\rhd=K\star\{\infty\}$. A cocone amounts to an extension of $F$ to $K^\rhd$. The image of $\infty$ is its vertex.

Write $I_{F/}$ for the category of cocones on $F$. The definition only asks that $I_{F/}$ be nonempty for every finite diagram. Equivalently, for every finite diagram the [[geometric-realization-simplicial|geometric realization]] of its category of cocones is contractible.
$$
|I_{F/}|\simeq *.
$$
The implication from nonemptiness to contractibility uses a fact from Haugseng's notes. If every finite diagram in a category admits a cocone, then the geometric realization of that category is contractible.

To apply this to $I_{F/}$, observe that an $L$-shaped diagram in $I_{F/}$ amounts to a functor $K\star L\to I$ restricting to $F$ on $K$. If $L$ is finite, so is $K\star L$. Since $I$ is filtered, this functor extends to
$$
(K\star L)^\rhd\simeq K\star L^\rhd.
$$
Thus the original $L$-shaped diagram extends to $L^\rhd$, giving a cocone in $I_{F/}$.

**Finite limits.** A small category $I$ is filtered if and only if $I$-indexed colimits of [[anima|animae]] preserve finite limits. In other words, for every finite category $K$ and every diagram $D\colon I\times K\to\mathsf{An}$ the natural map below is an equivalence.
$$
\operatorname*{colim}_{i\in I}\lim_{k\in K}D(i,k)
\longrightarrow
\lim_{k\in K}\operatorname*{colim}_{i\in I}D(i,k).
$$

For each $i$, the limit $\lim_k D(i,k)$ has projections to each $D(i,k)$. Taking colimits over $i$ turns these projections into a cone with the left side as its vertex, inducing the comparison map above.

## Examples

**Ordinary categories.** In an ordinary category $I$, mapping animae are static, so the compatibility conditions for a cocone reduce to equalities. Such a category is filtered if and only if the following three conditions hold.

1. $I$ is nonempty.

2. Any two objects $i,j$ admit maps to a common object $k_1$.

3. For any parallel arrows $u,v\colon k_1\rightrightarrows k_2$ there is a map $w\colon k_2\to i_*$ such that $wu=wv$.

![On the left two arrows end at the same object. On the right postcomposition with w equalizes the parallel arrows.](#fig-1)
*The second condition supplies a common vertex. The third enforces compatibility.*

These conditions come from the empty diagram, two isolated points and a pair of parallel arrows, respectively. The last shape is finite as well. Glue two copies of $[1]$ together by identifying their initial vertices and their final vertices in pairs to get
$$
[1]\sqcup_{[0]\sqcup[0]}[1].
$$
In a cocone on the parallel arrows, the map from $k_2$ to the vertex is the required $w$. The proof that the three conditions suffice for all finite diagrams appears in the supplement below.

**Open neighborhoods.** The category of neighborhoods above contains $X$ itself. Intersections give the second condition, and the third holds automatically in a poset.

**Two parallel arrows.** The first two conditions alone do not suffice. Let $J$ have two objects $i,j$ and just two nonidentity maps $u,v\colon i\rightrightarrows j$. Both objects map to $j$, but the only map out of $j$ is the identity, which does not equalize $u$ and $v$. Thus $J$ is not filtered. Colimits over $J$ are [[coequalizer|coequalizers]].

## Properties

**Geometric realization.** Let $I$ be a small filtered category. A cocone on the empty diagram amounts to a choice of vertex, so the category of such cocones is $I$ itself. The characterization by cocones therefore implies that the geometric realization of $I$ is contractible. Expressing this realization as a colimit gives
$$
|I|\simeq \operatorname*{colim}_{i\in I}*\simeq *.
$$

**Sifted categories.** Since finite products are finite limits, $I$ is also [[sifted-category|sifted]]. In particular its diagonal $I\to I\times I$ is [[diagram|cofinal]]. The converse fails for $\mathbb{\Delta}^{\mathrm{op}}$, which is sifted. Postcomposing the two distinct arrows $[1]\rightrightarrows[0]$ with any $[0]\to[n]$ still gives distinct arrows, corresponding in $\mathbb{\Delta}$ to the two constant maps $[n]\to[1]$.

**Countable products.** Do colimits over the natural numbers commute with countable products? The poset $\mathbb N$ is filtered since every finite set of natural numbers has an upper bound. Take $A_m=\{0,\ldots,m\}$ with inclusions as transition maps. Viewing these sets as static animae, we obtain the comparison map
$$
\operatorname*{colim}_m A_m^{\mathbb N}
\hookrightarrow
\left(\operatorname*{colim}_m A_m\right)^{\mathbb N}
=\mathbb N^{\mathbb N}.
$$
Each sequence on the left belongs to some $A_m^{\mathbb N}$, so a single $m$ bounds all its terms. The right side also contains the sequence $(0,1,2,\ldots)$. Thus the result for finite products fails for countable products.

## Connections

**Stalks.** Returning to the presheaf above, order the open neighborhoods of $x$ by reverse inclusion. The stalk is the [[filtered-colimit|filtered colimit]]
$$
\mathcal F_x=\operatorname*{colim}_{U\ni x}\mathcal F(U).
$$
Finite limits of presheaves are computed on each open set, and filtered colimits commute with finite limits. Taking stalks therefore preserves finite limits. To compute the stalk of an étale sheaf at a geometric point, we likewise take the colimit over étale neighborhoods, with arrows pointing toward refinements.

**Cofiltered categories.** A category $J$ is cofiltered if $J^{\mathrm{op}}$ is filtered. Every finite diagram $F\colon K\to J$ then admits a cone $\operatorname{const}_j\to F$. For instance, for a prime $p$ the $p$-adic integers are given by the following limit indexed by $\mathbb N_{\ge1}^{\mathrm{op}}$.
$$
\mathbb Z_p\simeq\lim\bigl(\mathbb Z/p\longleftarrow\mathbb Z/p^2\longleftarrow\mathbb Z/p^3\longleftarrow\cdots\bigr).
$$

**Finite presentation.** Let $R$ be a commutative ring and $B$ a [[finite-presentation|finitely presented]] commutative $R$-algebra. For a filtered diagram $(A_i)$ of commutative $R$-algebras, every homomorphism $B\to\operatorname{colim}_i A_i$ factors through some stage. Choose images of finitely many generators at one stage, then pass to a later stage where all the finitely many relations hold.

**Accessible categories.** Freely adjoining small filtered colimits to a small category $\mathcal C_0$ gives the [[accessible-category|accessible category]] $\operatorname{Ind}(\mathcal C_0)$. If $\mathcal C_0$ has finite colimits, this category is also presentable.

## Supplements

### Why three conditions suffice for ordinary categories

Suppose an ordinary category $I$ satisfies the three conditions. We show by induction on the construction of the finite category $K$ that every diagram $F\colon K\to I$ has a cocone. The first condition handles the empty diagram. If $K=[0]$ or $[1]$, the image of its terminal object serves as the vertex.

Now suppose $K$ is the following pushout in $\mathsf{Cat}$, where $A,B,C$ were constructed in earlier steps.

![B maps to both A and C. Their pushout K appears at the bottom right.](#fig-glue)
*The pushout square gives a natural isomorphism identifying the two restrictions of $F$ to $B$ via $A$ and $C$.*

By induction the restrictions of $F$ to $A$ and $C$ both admit cocones. By the second condition their vertices map to a common object $t$. This gives two cocones with vertex $t$. To glue them together, we still need them to agree on $B$.

Why is it enough to check finitely many objects of $B$? Every object of a pushout comes from one of its two sides up to equivalence. Indeed, let $K'$ be the [[full-subcategory|full subcategory]] of $K$ on the images of $A$ and $C$. The universal property of the pushout gives a functor $K\to K'$ whose composite with the inclusion $K'\to K$ is equivalent to $\operatorname{id}_K$. Starting with the three basic shapes, it follows by induction that $B$ has only finitely many equivalence classes of objects.

Choose one representative $b$ of each class. Use the natural isomorphism in the square to identify the values of the two restrictions at $b$, writing $F_B(b)$ for the common value. The two cocones now give parallel morphisms at $b$.

![The two cocone components from F_B(b) to t are followed by w from t to t′.](#fig-equalize)
*The third condition gives $w\colon t\to t'$ such that $w\lambda_b=w\mu_b$.*

Postcompose both cocones with $w$ and proceed to the next representative. Each step preserves the equalities already obtained. After finitely many steps the components agree at all the representatives, hence by naturality at every object of $B$.

Since $I$ is ordinary, natural transformations are determined by their components. Applying $\operatorname{Fun}(-,I)$ to the pushout square above gives a pullback square.

![Restricting functors from K to C and A, then to B, gives a pullback of functor categories.](#fig-fun)
*Since the two cocones agree on $B$, they glue to a cocone on $F$.*

# 图源 / Figure sources

```tikz fig-1 zh
\begin{tikzpicture}[>=stealth, scale=1.0]
  \node (I) at (0,0.95) {$i$};
  \node (J) at (0,-0.95) {$j$};
  \node (K1) at (2.1,0) {$k_1$};
  \node (K2) at (4.3,0) {$k_2$};
  \fill[teal!8, draw=teal!65!black, thick, rounded corners=3pt] (6.15,-0.45) rectangle (7.05,0.45);
  \node[text=teal!65!black, font=\bfseries] (IS) at (6.6,0) {$i_*$};
  \draw[->, thick, teal!65!black] (I) -- node[above right, font=\scriptsize] {$\alpha$} (K1);
  \draw[->, thick, teal!65!black] (J) -- node[below right, font=\scriptsize] {$\beta$} (K1);
  \draw[->, thick, red!62!black] (K1) to[bend left=22] node[above, font=\scriptsize] {$u$} (K2);
  \draw[->, thick, red!62!black] (K1) to[bend right=22] node[below, font=\scriptsize] {$v$} (K2);
  \draw[->, very thick, teal!65!black] (K2) -- node[above, font=\scriptsize] {$w$} (6.15,0);
  \node[font=\scriptsize, text=black!75] at (1.05,-1.5) {$\text{共同顶点}$};
  \node[font=\scriptsize, text=teal!65!black] at (5.35,-0.85) {$w \circ u = w \circ v$};
\end{tikzpicture}
```

```tikz fig-1 en
\begin{tikzpicture}[>=stealth, scale=1.0]
  \node (I) at (0,0.95) {$i$};
  \node (J) at (0,-0.95) {$j$};
  \node (K1) at (2.1,0) {$k_1$};
  \node (K2) at (4.3,0) {$k_2$};
  \fill[teal!8, draw=teal!65!black, thick, rounded corners=3pt] (6.15,-0.45) rectangle (7.05,0.45);
  \node[text=teal!65!black, font=\bfseries] (IS) at (6.6,0) {$i_*$};
  \draw[->, thick, teal!65!black] (I) -- node[above right, font=\scriptsize] {$\alpha$} (K1);
  \draw[->, thick, teal!65!black] (J) -- node[below right, font=\scriptsize] {$\beta$} (K1);
  \draw[->, thick, red!62!black] (K1) to[bend left=22] node[above, font=\scriptsize] {$u$} (K2);
  \draw[->, thick, red!62!black] (K1) to[bend right=22] node[below, font=\scriptsize] {$v$} (K2);
  \draw[->, very thick, teal!65!black] (K2) -- node[above, font=\scriptsize] {$w$} (6.15,0);
  \node[font=\scriptsize, text=black!75] at (1.05,-1.5) {$\text{common vertex}$};
  \node[font=\scriptsize, text=teal!65!black] at (5.35,-0.85) {$w \circ u = w \circ v$};
\end{tikzpicture}
```

```tikz fig-2
\begin{tikzcd}[row sep=1.6em, column sep=2.4em]
& D(f) \arrow[dr, "\supseteq"] & & \\
D(1) \arrow[ur, "\supseteq"] \arrow[dr, "\supseteq"'] & & D(fg) \arrow[r, "\supseteq"] & D(fgh) \\
& D(g) \arrow[ur, "\supseteq"'] & D(h) \arrow[ur, "\supseteq"'] &
\end{tikzcd}
```

```tikz fig-glue
\begin{tikzcd}[column sep=3em,row sep=2.2em]
B \arrow[r] \arrow[d] & A \arrow[d] \\
C \arrow[r] & K \arrow[ul,phantom,"\ulcorner",very near start]
\end{tikzcd}
```

```tikz fig-cocone
\begin{tikzcd}[column sep=2.5em,row sep=2.6em]
F(a)\arrow[rr,"F(u)"]\arrow[dr,"\lambda_a"']&&F(b)\arrow[dl,"\lambda_b"]\\
&i&
\end{tikzcd}
```

```tikz fig-equalize
\begin{tikzcd}[column sep=3em]
F_B(b)\arrow[r,shift left=.85ex,"\lambda_b"]\arrow[r,shift right=.85ex,"\mu_b"'] & t\arrow[r,"w"] & t'
\end{tikzcd}
```

```tikz fig-fun
\begin{tikzcd}[column sep=3em,row sep=2.5em]
\operatorname{Fun}(K,I) \arrow[r,"\mathrm{res}"] \arrow[d,"\mathrm{res}"']\arrow[dr,phantom,"\lrcorner",very near start] & \operatorname{Fun}(C,I)\arrow[d,"\mathrm{res}"]\\
\operatorname{Fun}(A,I) \arrow[r,"\mathrm{res}"'] & \operatorname{Fun}(B,I)
\end{tikzcd}
```
