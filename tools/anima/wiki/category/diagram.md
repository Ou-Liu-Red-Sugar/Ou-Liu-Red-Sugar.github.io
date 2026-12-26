+++
order = 29
catalog_order = 52
related = ["category", "functor", "natural-transformation", "limit", "colimit", "homotopy-coherent"]
glossary = ["I:diagram"]
tags = ["GCN8", "GKGN", "GVEB", "GAQS"]
keywords = ["指标范畴", "图表范畴", "indexing category", "coinitial", "cofinal", "共首函子", "共尾函子", "共始函子", "共终函子", "共始", "共终"]

[[references]]
author = "Rune Haugseng"
title = "Yet another introduction to ∞-categories"
url = "https://runegha.folk.ntnu.no/naivecat_web.pdf"
lang = "en"
locators = [{page = 125, locator = "Definition 6.5.2"}, {page = 127, locator = "Corollary 6.5.8"}, {page = 128, locator = "Theorem 6.5.13"}]
+++

# 图表

在集合范畴中，把四个函数画成方块，两条复合就一定相等吗？这要看用哪个范畴作指标。

![左图的指标范畴由四条边自由生成，右图还要求下边与左边的复合等于右边与上边的复合。](#fig-index)
*左边从 $a$ 到 $d$ 有两条态射，右边只有一条。*

把每个顶点换成集合，每条边换成函数，左图允许两条复合不同。右图把两条复合视作同一条态射，给它指派函数时就只能给出同一个函数。我们说的图表形状，包括指标范畴里这样的复合关系。

## 定义

设 $I$ 是小范畴。范畴 $\mathcal C$ 中形状为 $I$ 的**图表**是[[functor|函子]]
$$
D\colon I\longrightarrow\mathcal C.
$$
称 $I$ 为指标范畴。所有这样的图表及其[[natural-transformation|自然变换]]组成函子范畴 $\operatorname{Fun}(I,\mathcal C)$。

## 例子

**交换方块.** 开头右图的指标范畴是 $[1]\times[1]$。若 $\mathcal C$ 是经典范畴，映射生象是静止的，两条复合之间能给出同伦恰好是说它们相等，此时同伦的选择构成可缩生象。

在 $\mathsf{An}$ 中，即使固定四条边，使方块交换的同伦仍有不同的选法。取 $x_0\in S^2$，考虑下图。

![两条复合都是从圆周到球面的常值映射。固定边界时，两个填充分别代表整数零和一。](#fig-2)
*两条复合都取常值 $x_0$。可以选常值同伦 $h_0$，也可以选代表生成元的 $h_1$。*

这样的同伦给圆周上的每一点指定 $S^2$ 中基于 $x_0$ 的环路，且环路随点连续变化。因此，固定四条边的填充对应于从 $S^1$ 到 $\Omega_{x_0} S^2$ 的映射。

环路空间 $\Omega_{x_0} S^2$ 连通，所以其中环路的自由同伦类对应于基本群的共轭类。这个基本群是交换群，每个共轭类只有一个元素，故
$$
\pi_0\operatorname{Map}_{\mathsf{An}}(S^1,\Omega_{x_0}S^2)
\cong\pi_2(S^2,x_0)\cong\mathbb Z.
$$

## 性质

给定可复合的 $\alpha\colon i\to j$ 和 $\beta\colon j\to k$，$D$ 把指标范畴中选定的复合三角形送到 $\mathcal C$ 中的复合三角形。特别地，它给出同伦
$$
D(\beta\alpha)\simeq D(\beta)D(\alpha).
$$
更长的复合还涉及这些同伦之间的[[homotopy-coherent|高阶相容性]]。

**图表间的态射.** 从 $D$ 到 $D'$ 的自然变换是函子 $I\times[1]\to\mathcal C$，连同它在两端分别与 $D,D'$ 的认同。每条 $\alpha\colon i\to j$ 都给出一个方块。

![上边和下边分别是 D 和 D′ 在 α 上的值，两条竖边是自然变换在 i、j 处的分量。](#fig-nat)
*函子还给出这些方块与复合相容的高阶同伦。*

若只保留自然等价，得到图表范畴的[[core|核]]。把所有自然变换都作为对象，则得到图表范畴的箭头范畴。两者分别为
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

反向的自然变换 $D\to\Delta T$ 给出余锥。若 $\mathcal C$ 有所有 $I$ 形[[limit|极限]]和[[colimit|余极限]]，锥和余锥的泛性质给出伴随
$$
\operatorname{colim}_I\dashv\Delta\dashv\lim_I.
$$

固定顶点 $T$ 后，锥和余锥所成的生象分别为
$$
\begin{aligned}
\operatorname{Map}_{\mathcal C}(T,\lim_I D)
&\simeq\operatorname{Map}_{\operatorname{Fun}(I,\mathcal C)}(\Delta T,D),\\
\operatorname{Map}_{\mathcal C}(\operatorname{colim}_I D,T)
&\simeq\operatorname{Map}_{\operatorname{Fun}(I,\mathcal C)}(D,\Delta T).
\end{aligned}
$$

**逐点计算.** 设 $F\colon K\to\operatorname{Fun}(I,\mathcal C)$。若 $\mathcal C$ 有所有 $K$ 形极限，第一式成立。若有所有 $K$ 形余极限，第二式成立。
$$
\begin{aligned}
(\lim_K F)(i)&\simeq\lim_{k\in K}F(k)(i),\\
(\operatorname{colim}_K F)(i)&\simeq\operatorname{colim}_{k\in K}F(k)(i).
\end{aligned}
$$
例如，把 $F$ 看作 $I\to\operatorname{Fun}(K,\mathcal C)$，再逐项复合 $\lim_K$。由上面的伴随，得到的正是图表范畴中常值图表函子的右伴随在 $F$ 上的值。

**限制图表.** 设 $u\colon J\to I$ 是小范畴之间的函子。若对每个 $i\in I$ 都有左边的可缩性条件，就称 $u$ **共尾**（cofinal）。此时沿 $u$ 限制不改变余极限。
$$
\forall i,\ |I_{i/}\times_I J|\simeq *
\quad\Longrightarrow\quad
\operatorname{colim}_J Du\xrightarrow{\sim}\operatorname{colim}_I D.
$$
对偶地，若 $u^{\mathrm{op}}$ 共尾，就称 $u$ **共首**（coinitial）。沿共首函子限制不改变极限。这里 $|-|$ 表示范畴的几何实现。两式中任一侧的极限或余极限存在，另一侧也存在。
$$
\forall i,\ |J\times_I I_{/i}|\simeq *
\quad\Longrightarrow\quad
\lim_I D\xrightarrow{\sim}\lim_J Du.
$$
例如，对 $D\colon[2]\to\mathcal C$，只保留终对象 $2$ 就能计算余极限，只保留始对象 $0$ 就能计算极限。

但若从余伸展 $I=\{1\to0\leftarrow2\}$ 中删去 $0$，只保留离散子范畴 $J=\{1,2\}$，则 $J\times_I I_{/0}$ 有两个离散点。下图中两个单点集分别映到 $S=\{a,b\}$ 中不同的点。

![删去二元集 S 后，原来的余伸展只剩两个单点集。](#fig-delete)
*原图表的极限是空集。删去 $S$ 后，极限是两个单点集的积。*

## 关联

取概形组成的余伸展 $X\xrightarrow{p}S\xleftarrow{q}Y$。在这个经典范畴中，锥的两个分量 $u,v$ 必须满足 $pu=qv$，从而唯一确定第三个分量。
$$
\operatorname{Hom}(T,X\times_S Y)
\cong\{(u,v)\mid u\colon T\to X,\ v\colon T\to Y,\ pu=qv\}.
$$

沿 $Y\to S$ 对 $X\to S$ 作基变换用到这个[[pullback-category|拉回]]。沿交集粘合两个开子概形则是取伸展 $U\leftarrow U\cap V\to V$ 的[[pushout|推出]]。

在母题空间范畴 $\mathsf H(S)$ 中，对余伸展 $X\xrightarrow{p} Z\xleftarrow{q}Y$ 作拉回，除了 $u,v$，还要指定一条从 $pu$ 到 $qv$ 的路径，正如生象的方块中需要指定同伦一样。

# diagram

Suppose four functions between sets form the edges of a square. Must the two composites agree? That depends on the indexing category.

![The four edges freely generate the category on the left. The category on the right imposes equality of the two composites.](#fig-index)
*There are two morphisms from $a$ to $d$ on the left and only one on the right.*

Assign a set to each vertex and a function to each edge. On the left, the two composites may differ. On the right, they represent a single morphism and must therefore be assigned the same function. Such relations in the indexing category are part of the shape of a diagram.

## Definition

Let $I$ be a small category. An $I$-shaped **diagram** in a category $\mathcal C$ is a [[functor|functor]]
$$
D\colon I\longrightarrow\mathcal C.
$$
We call $I$ the indexing category. These diagrams and their [[natural-transformation|natural transformations]] form the functor category $\operatorname{Fun}(I,\mathcal C)$.

## Examples

**Commutative squares.** The indexing category on the right above is $[1]\times[1]$. In an ordinary category $\mathcal C$ the mapping animae are discrete, so a homotopy between the composites exists precisely when they are equal. The choice of such a homotopy is then contractible.

In $\mathsf{An}$ there can be different choices of homotopy even after all four edges are fixed. Choose $x_0\in S^2$ and consider the following square.

![Both composites are constant maps from the circle to the sphere. With the boundary fixed, the two fillings represent zero and one.](#fig-2)
*Both composites are constant at $x_0$. One can choose the constant homotopy $h_0$ or a representative $h_1$ of a generator.*

A homotopy assigns to each point of the circle a loop in $S^2$ based at $x_0$, varying continuously with the point. Thus fillings with fixed boundary correspond to maps from $S^1$ to $\Omega_{x_0} S^2$.

Since $\Omega_{x_0} S^2$ is connected, free homotopy classes of loops in it correspond to conjugacy classes in its fundamental group. This group is abelian, so each conjugacy class is a singleton. Hence
$$
\pi_0\operatorname{Map}_{\mathsf{An}}(S^1,\Omega_{x_0}S^2)
\cong\pi_2(S^2,x_0)\cong\mathbb Z.
$$

## Properties

Given $\alpha\colon i\to j$ and $\beta\colon j\to k$, the functor $D$ carries a chosen composition triangle in $I$ to one in $\mathcal C$. In particular it supplies a homotopy
$$
D(\beta\alpha)\simeq D(\beta)D(\alpha).
$$
Longer composites also involve [[homotopy-coherent|higher coherences]] among these homotopies.

**Maps of diagrams.** A natural transformation from $D$ to $D'$ is a functor $I\times[1]\to\mathcal C$ with identifications of its endpoints with $D$ and $D'$. Each $\alpha\colon i\to j$ gives a square.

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

A natural transformation $D\to\Delta T$ gives a cocone. If $\mathcal C$ admits all $I$-shaped [[limit|limits]] and [[colimit|colimits]], the universal properties of cones and cocones give adjunctions
$$
\operatorname{colim}_I\dashv\Delta\dashv\lim_I.
$$

The corresponding natural equivalences describe cones and cocones with a fixed vertex.
$$
\begin{aligned}
\operatorname{Map}_{\mathcal C}(T,\lim_I D)
&\simeq\operatorname{Map}_{\operatorname{Fun}(I,\mathcal C)}(\Delta T,D),\\
\operatorname{Map}_{\mathcal C}(\operatorname{colim}_I D,T)
&\simeq\operatorname{Map}_{\operatorname{Fun}(I,\mathcal C)}(D,\Delta T).
\end{aligned}
$$

**Pointwise computation.** Let $F\colon K\to\operatorname{Fun}(I,\mathcal C)$. The first formula applies if $\mathcal C$ has all $K$-shaped limits, the second if it has all $K$-shaped colimits.
$$
\begin{aligned}
(\lim_K F)(i)&\simeq\lim_{k\in K}F(k)(i),\\
(\operatorname{colim}_K F)(i)&\simeq\operatorname{colim}_{k\in K}F(k)(i).
\end{aligned}
$$
For example, view $F$ as a functor $I\to\operatorname{Fun}(K,\mathcal C)$ and postcompose with $\lim_K$. The adjunction above, applied in $\operatorname{Fun}(I,-)$, identifies the result with the value at $F$ of the right adjoint to the constant-diagram functor.

**Restricting a diagram.** Let $u\colon J\to I$ be a functor between small categories. It is cofinal if the contractibility condition on the left holds for every $i\in I$. Restriction along $u$ then leaves colimits unchanged.
$$
\forall i,\ |I_{i/}\times_I J|\simeq *
\quad\Longrightarrow\quad
\operatorname{colim}_J Du\xrightarrow{\sim}\operatorname{colim}_I D.
$$
Dually, restriction leaves limits unchanged if $u$ is coinitial, meaning that $u^{\mathrm{op}}$ is cofinal. Here $|-|$ denotes geometric realization. In either comparison, existence of one side implies existence of the other.
$$
\forall i,\ |J\times_I I_{/i}|\simeq *
\quad\Longrightarrow\quad
\lim_I D\xrightarrow{\sim}\lim_J Du.
$$
For $D\colon[2]\to\mathcal C$, keeping only the terminal object $2$ suffices to compute the colimit, and keeping only the initial object $0$ suffices to compute the limit.

By contrast, removing $0$ from the cospan $I=\{1\to0\leftarrow2\}$ leaves the discrete subcategory $J=\{1,2\}$. Then $J\times_I I_{/0}$ consists of two discrete points. In the example below the singletons map to different points of $S=\{a,b\}$.

![Removing S leaves just the two singletons.](#fig-delete)
*The original limit is empty. After removing $S$, the limit is the product of the singletons.*

## Connections

Consider a cospan $X\xrightarrow{p}S\xleftarrow{q}Y$ of schemes. In this ordinary category two legs $u,v$ of a cone must satisfy $pu=qv$, which determines the third leg.
$$
\operatorname{Hom}(T,X\times_S Y)
\cong\{(u,v)\mid u\colon T\to X,\ v\colon T\to Y,\ pu=qv\}.
$$

This [[pullback-category|pullback]] gives the base change of $X\to S$ along $Y\to S$. Gluing open subschemes along their intersection takes the [[pushout|pushout]] of the span $U\leftarrow U\cap V\to V$.

For a cospan $X\xrightarrow{p} Z\xleftarrow{q}Y$ in the category $\mathsf H(S)$ of motivic spaces, a map into the pullback also specifies a path from $pu$ to $qv$, just as the square of animae required a choice of homotopy.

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

```tikz fig-2 zh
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
  \node[font=\scriptsize, text=black!75] at (2.0,-0.65)
    {$\text{填充生象} \simeq \operatorname{Map}_{\mathsf{An}}(S^1, \Omega_{x_0} S^2)$};
\end{tikzpicture}
```

```tikz fig-2 en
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
  \node[font=\scriptsize, text=black!75] at (2.0,-0.65)
    {$\text{Filler anima} \simeq \operatorname{Map}_{\mathsf{An}}(S^1, \Omega_{x_0} S^2)$};
\end{tikzpicture}
```
