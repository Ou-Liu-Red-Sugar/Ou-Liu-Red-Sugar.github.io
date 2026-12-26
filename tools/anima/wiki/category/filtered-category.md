+++
order = 31
catalog_order = 65
related = ["filtered-colimit", "diagram", "sifted-colimit", "accessible-category", "finite-presentation"]
glossary = ["I:filtered category"]
keywords = ["余滤过范畴", "cofiltered category", "有限图表", "finite diagram", "共终", "共尾", "平行态射"]

[[references]]
author = "Rune Haugseng"
title = "Yet another introduction to ∞-categories"
url = "https://runegha.folk.ntnu.no/naivecat_web.pdf"
lang = "en"
locators = [{page = 170, locator = "Definition 9.2.1"}, {page = 172, locator = "Definition 9.3.1"}, {page = 173, locator = "Proposition 9.3.11, Exercise 9.5, Theorem 9.3.14"}]

[[references]]
author = "Animarium"
title = "Stable Homotopy Theory and Higher Algebra"
url = "https://animarium.org/stable-homotopy-higher-algebra/section/adjunctions/filtered-and-sifted-categories/index.html"
lang = "en"
locators = [{locator = "Definition 22.6.1, Theorem 22.6.3, Corollary 22.6.4, §22.6.2, Proposition 22.6.10"}]
+++

# 滤过范畴

设 $\mathcal F$ 是拓扑空间 $X$ 上的集合值预层，$x\in X$。两个局部截面在茎 $\mathcal F_x$ 中是否给出同一元素，要看它们限制到 $x$ 的某个共同开邻域后是否相等。若截面分别定义在 $U,V$ 上，就可以先限制到 $U\cap V$，再按需要缩小邻域。

例如，取交换环 $A$ 的素理想 $\mathfrak p$。只要 $f,g,h\notin\mathfrak p$，下图中的主开集就都是 $\mathfrak p$ 的邻域。图中箭头按限制截面的方向画。

![从主开邻域 D(f) 和 D(g) 都能限制到 D(fg)，再与 D(h) 相交得到 D(fgh)。](#fig-2)
*有限个主开邻域的交仍是主开邻域。*

按反向包含排列邻域，从一个邻域到另一个邻域至多有一条箭头。在一般范畴里，同一对对象之间却可能有两条不同的态射。滤过性要求对每个有限图表，都能把图中的对象映到同一个对象，且所选的映射与图中的态射相容。

## 定义

若范畴 $K$ 在 $\mathsf{Cat}$ 中可由 $\varnothing,[0],[1]$ 经有限次[[pushout|推出]]得到，就称 $K$ 为有限范畴。这里 $[0]$ 是一点，$[1]$ 是一条箭头。以有限范畴为指标的[[diagram|图表]]称为有限图表。

若范畴 $I$ 中每个有限图表 $F\colon K\to I$ 都有余锥，就称 $I$ 为**滤过范畴**。余锥由对象 $i\in I$ 和到常值图表的自然变换
$$
F\longrightarrow\operatorname{const}_i
$$
给出。其中包括使各个三角形交换的同伦，以及这些同伦之间的高阶相容数据。

## 等价刻画

**余锥.** 取[[join-and-cone|范畴联接]] $K^\rhd=K\star\{\infty\}$。给出余锥，等价于把 $F$ 延拓到 $K^\rhd$，其中新添的顶点 $\infty$ 映到 $i$。Haugseng 用了看似更强的条件，要求每个有限图表的余锥范畴的几何实现可缩。这也等价于滤过性。

**有限极限.** 小范畴 $I$ 滤过，当且仅当在[[anima|生象]]范畴中沿 $I$ 取余极限保持有限极限。换言之，对每个有限范畴 $K$ 和每个图表 $D\colon I\times K\to\mathsf{An}$，下列自然映射都是等价。
$$
\operatorname*{colim}_{i\in I}\lim_{k\in K}D(i,k)
\longrightarrow
\lim_{k\in K}\operatorname*{colim}_{i\in I}D(i,k).
$$

## 例子

**经典范畴.** 设 $I$ 是经典范畴。由于映射生象是静止的，余锥的相容条件化为等式。此时只要检查三件事。

1. $I$ 非空。

2. 任意两个对象 $i,j$ 都能映到同一个对象 $k_1$。

3. 对任意两条平行态射 $u,v\colon k_1\rightrightarrows k_2$，存在 $w\colon k_2\to i_*$ 使 $wu=wv$。

![左边的两条箭头终点相同，右边的两条平行箭头与 w 复合后相等。](#fig-1)
*第二条用来选取共同的顶点，第三条用来使余锥满足相容条件。*

这三条分别来自空图表、两个点和两条平行箭头。开头的邻域中有全空间，取交就满足第二条，第三条则自动成立。

**两条平行箭头.** 设 $J$ 只有两个对象 $i,j$ 和两条非恒等态射 $u,v\colon i\rightrightarrows j$。两个对象都能映到 $j$，但从 $j$ 出发只有恒等态射，不能使 $u,v$ 在复合后相等。所以 $J$ 不滤过。沿 $J$ 取余极限就是取[[coequalizer|余等化子]]。

## 性质

**几何实现.** 设 $I$ 是小滤过范畴。取空图表的极限就得到终对象。由于沿 $I$ 取余极限保持终对象，$I$ 的几何实现可缩。
$$
|I|\simeq \operatorname*{colim}_{i\in I}*\simeq *.
$$

**筛范畴.** 有限积是有限极限，故 $I$ 也是[[sifted-category|筛范畴]]，特别地，对角函子 $I\to I\times I$ [[diagram|共尾]]。反过来，$\mathbb{\Delta}^{\mathrm{op}}$ 是筛范畴，却不滤过。把两条不同的箭头 $[1]\rightrightarrows[0]$ 与任意 $[0]\to[n]$ 复合，所得箭头在 $\mathbb{\Delta}$ 中对应两个不同的常值映射 $[n]\to[1]$。

**可数积.** 令 $A_m=\{0,\ldots,m\}$，过渡映射为包含。把这些集合看成静止生象，比较映射就是下面的包含映射。
$$
\operatorname*{colim}_m A_m^{\mathbb N}
\hookrightarrow
\left(\operatorname*{colim}_m A_m\right)^{\mathbb N}
=\mathbb N^{\mathbb N}.
$$
左边只含有界数列，右边还含有 $(0,1,2,\ldots)$。因此不能把有限积换成可数积。

## 关联

**取茎.** 回到开头的预层。把 $x$ 的开邻域按反向包含排列，取茎就是取[[filtered-colimit|滤过余极限]]。
$$
\mathcal F_x=\operatorname*{colim}_{U\ni x}\mathcal F(U).
$$
取茎因而保持有限极限。平展层在几何点处的茎也可这样计算，此时按细化取平展邻域。

**余滤过范畴.** 若 $J^{\mathrm{op}}$ 滤过，就称 $J$ 余滤过。此时每个有限图表 $F\colon K\to J$ 都有锥 $\operatorname{const}_j\to F$。例如，$p$-进整数由下列逆极限给出，其中 $p$ 是素数，指标范畴是 $\mathbb N_{\ge1}^{\mathrm{op}}$。
$$
\mathbb Z_p\simeq\lim\bigl(\mathbb Z/p\longleftarrow\mathbb Z/p^2\longleftarrow\mathbb Z/p^3\longleftarrow\cdots\bigr).
$$

**有限表现.** 从[[finite-presentation|有限表现]]的交换 $R$-代数到滤过余极限的同态总能经由某一项分解。只需在同一项中选出有限个生成元的像，再往后使有限条关系同时成立。

在小范畴 $\mathcal C_0$ 上自由添入小滤过余极限，得到[[accessible-category|可达范畴]] $\operatorname{Ind}(\mathcal C_0)$。当 $\mathcal C_0$ 有有限余极限时，这个范畴还是可表现的。

## 补充

### 经典情形中三条条件为何足够

按有限范畴的构造归纳。空图表有余锥，因为 $I$ 非空。一点或一条箭头都有终对象，取其像作顶点即可。

设图表 $F\colon K\to I$ 的指标范畴 $K$ 是下图中的推出。

![B 映入 A 和 C，右下角 K 是这两个函子的推出。](#fig-glue)
*推出方块给出自然同构，把 $F$ 经由 $A$ 和 $C$ 限制到 $B$ 所得的两个图表认同起来。*

由归纳假设，$F$ 在 $A,C$ 上的限制都有余锥。由第二条，可以把这两个余锥的顶点都映到同一对象 $t$。要把余锥拼起来，先用图中的自然同构认同两个底图表，再使两个余锥在 $B$ 上的分量逐一相等。

推出中的每个对象都等价于从两边之一来的对象。由此归纳可知，$B$ 的对象只需取有限多个代表。对每个代表 $b$，两个余锥给出一对态射 $F(b)\rightrightarrows t$。由第三条，可以逐对复合使之相等。每一步都保留已经成立的等式。

由于 $I$ 是经典范畴，自然变换由各对象处的分量决定。两个余锥在 $B$ 上一致，便由推出的泛性质拼成 $F$ 上的余锥。

# filtered category

Let $\mathcal F$ be a presheaf of sets on a topological space $X$, and fix $x\in X$. Two local sections represent the same element of the stalk $\mathcal F_x$ precisely when they agree on some open neighborhood of $x$. If they are defined on $U$ and $V$, we can first restrict them to $U\cap V$ and then shrink the neighborhood further.

For example, take a prime ideal $\mathfrak p$ of a commutative ring $A$. If $f,g,h\notin\mathfrak p$, all the principal opens in the diagram contain $\mathfrak p$. The arrows point in the direction of restriction.

![Sections on D(f) and D(g) restrict to D(fg). Intersecting with D(h) gives D(fgh).](#fig-2)
*A finite intersection of principal open neighborhoods is again a principal open neighborhood.*

In the reverse inclusion order there is at most one arrow from one neighborhood to another. In a general category two objects can be joined by several parallel arrows. Filteredness asks for maps from all the objects of a finite diagram to a common object that are compatible with the arrows of the diagram.

## Definition

A category $K$ is finite if it can be obtained in $\mathsf{Cat}$ from $\varnothing$, the point $[0]$ and the arrow $[1]$ by finitely many [[pushout|pushouts]]. A [[diagram|diagram]] is finite if its indexing category is finite.

A category $I$ is **filtered** if every finite diagram $F\colon K\to I$ admits a cocone. A cocone consists of an object $i\in I$ and a natural transformation to the constant diagram at $i$
$$
F\longrightarrow\operatorname{const}_i
$$
along with all the coherence data implicit in naturality. In particular, the triangles commute by specified homotopies.

## Equivalent characterizations

**Cocones.** Form the [[join-and-cone|categorical join]] $K^\rhd=K\star\{\infty\}$. A cocone amounts to an extension of $F$ to $K^\rhd$ carrying the new vertex $\infty$ to $i$. Haugseng uses a seemingly stronger condition. For every finite diagram, the category of cocones must have contractible geometric realization. This too is equivalent to filteredness.

**Finite limits.** A small category $I$ is filtered if and only if $I$-indexed colimits of [[anima|animae]] preserve finite limits. In other words, for every finite category $K$ and every diagram $D\colon I\times K\to\mathsf{An}$ the natural map below is an equivalence.
$$
\operatorname*{colim}_{i\in I}\lim_{k\in K}D(i,k)
\longrightarrow
\lim_{k\in K}\operatorname*{colim}_{i\in I}D(i,k).
$$

## Examples

**Ordinary categories.** For an ordinary category $I$, mapping animae are discrete, so the compatibility conditions for a cocone reduce to equalities. It suffices to check three conditions.

1. $I$ is nonempty.

2. Any two objects $i,j$ admit maps to a common object $k_1$.

3. For any parallel arrows $u,v\colon k_1\rightrightarrows k_2$ there is a map $w\colon k_2\to i_*$ such that $wu=wv$.

![On the left two arrows end at the same object. On the right postcomposition with w equalizes the parallel arrows.](#fig-1)
*The second condition supplies a common vertex. The third enforces compatibility.*

The three conditions come from the empty diagram, two points and a pair of parallel arrows, respectively. The neighborhoods above include the whole space. Intersections give the second condition, and the third is automatic.

**Two parallel arrows.** Let $J$ have two objects $i,j$ and just two nonidentity maps $u,v\colon i\rightrightarrows j$. Both objects map to $j$, but the only map out of $j$ is the identity, which does not equalize $u$ and $v$. Thus $J$ is not filtered. Colimits over $J$ are [[coequalizer|coequalizers]].

## Properties

**Geometric realization.** Let $I$ be small and filtered. The terminal object is the limit of the empty diagram, so $I$-indexed colimits preserve terminal objects. Hence the geometric realization of $I$ is contractible.
$$
|I|\simeq \operatorname*{colim}_{i\in I}*\simeq *.
$$

**Sifted categories.** Since finite products are finite limits, $I$ is also [[sifted-category|sifted]]. In particular its diagonal $I\to I\times I$ is [[diagram|cofinal]]. The converse fails for $\mathbb{\Delta}^{\mathrm{op}}$, which is sifted. Postcomposing the two distinct arrows $[1]\rightrightarrows[0]$ with any $[0]\to[n]$ still gives distinct arrows, corresponding in $\mathbb{\Delta}$ to the two constant maps $[n]\to[1]$.

**Countable products.** Take $A_m=\{0,\ldots,m\}$ with the inclusions as transition maps. Regarding these sets as discrete animae, we get the following comparison map.
$$
\operatorname*{colim}_m A_m^{\mathbb N}
\hookrightarrow
\left(\operatorname*{colim}_m A_m\right)^{\mathbb N}
=\mathbb N^{\mathbb N}.
$$
Only bounded sequences occur on the left, whereas the sequence $(0,1,2,\ldots)$ occurs on the right. Thus the result for finite products fails for countable products.

## Connections

**Stalks.** Returning to the presheaf above, order the open neighborhoods of $x$ by reverse inclusion. The stalk is the [[filtered-colimit|filtered colimit]]
$$
\mathcal F_x=\operatorname*{colim}_{U\ni x}\mathcal F(U).
$$
Stalks therefore preserve finite limits. For an étale sheaf at a geometric point one takes the same colimit over refinements of étale neighborhoods.

**Cofiltered categories.** A category $J$ is cofiltered if $J^{\mathrm{op}}$ is filtered. Every finite diagram $F\colon K\to J$ then admits a cone $\operatorname{const}_j\to F$. For instance, for a prime $p$ the $p$-adic integers are given by the following limit indexed by $\mathbb N_{\ge1}^{\mathrm{op}}$.
$$
\mathbb Z_p\simeq\lim\bigl(\mathbb Z/p\longleftarrow\mathbb Z/p^2\longleftarrow\mathbb Z/p^3\longleftarrow\cdots\bigr).
$$

**Finite presentation.** A map from a [[finite-presentation|finitely presented]] commutative $R$-algebra into a filtered colimit of commutative $R$-algebras factors through some stage. Choose images of finitely many generators at one stage, then pass to a later stage where all the finitely many relations hold.

Freely adjoining small filtered colimits to a small category $\mathcal C_0$ gives the [[accessible-category|accessible category]] $\operatorname{Ind}(\mathcal C_0)$. If $\mathcal C_0$ has finite colimits, this category is also presentable.

## Supplements

### Why three conditions suffice for ordinary categories

Induct on the construction of the finite indexing category. The empty diagram admits a cocone because $I$ is nonempty. A point and an arrow both have a terminal object whose image serves as the vertex.

Let $F\colon K\to I$ be a diagram indexed by the pushout $K$ below.

![B maps to both A and C. Their pushout K appears at the bottom right.](#fig-glue)
*The pushout square gives a natural isomorphism identifying the two restrictions of $F$ to $B$ via $A$ and $C$.*

By induction the restrictions of $F$ to $A$ and $C$ both admit cocones. By the second condition both vertices map to a common object $t$. To glue the cocones, use the natural isomorphism in the square to identify the two diagrams on $B$, then make the cocone components agree there.

Every object of a pushout comes from one of its two sides up to equivalence. By induction, finitely many objects suffice to represent all equivalence classes in $B$. At each representative $b$ the two cocones give parallel arrows $F(b)\rightrightarrows t$. Use the third condition to equalize the pairs in turn. Each postcomposition preserves all the equalities already obtained.

Since $I$ is ordinary, natural transformations are determined by their components. Once the two cocones agree on $B$, the universal property of the pushout glues them to a cocone on $F$.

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
  \node[font=\scriptsize, text=black!75] at (1.05,-1.5) {$\text{共同后继}$};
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
  \node[font=\scriptsize, text=black!75] at (1.05,-1.5) {$\text{common target}$};
  \node[font=\scriptsize, text=teal!65!black] at (5.35,-0.85) {$w \circ u = w \circ v$};
\end{tikzpicture}
```

```tikz fig-2
\begin{tikzcd}[row sep=1.6em, column sep=2.4em]
& D(f) \arrow[dr, "\supseteq"] & & \\
D(1) \arrow[ur, "\supseteq"] \arrow[dr, "\supseteq"'] & & {D(fg) = D(f) \cap D(g)} \arrow[r, "\supseteq"] & {D(fgh) \ni \mathfrak{p}} \\
& D(g) \arrow[ur, "\supseteq"'] & D(h) \arrow[ur, "\supseteq"'] &
\end{tikzcd}
```

```tikz fig-glue
\begin{tikzcd}[column sep=3em,row sep=2.2em]
B \arrow[r] \arrow[d] & A \arrow[d] \\
C \arrow[r] & K \arrow[ul,phantom,"\ulcorner",very near start]
\end{tikzcd}
```
