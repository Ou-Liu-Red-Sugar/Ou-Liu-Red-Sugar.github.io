+++
order = 42
catalog_order = 114
related = ["higher-category", "category", "ordinary-category", "anima", "static-object"]
glossary = ["I:(n,k)-category"]
keywords = ["松极限", "余松极限", "lax limit", "oplax limit", "(∞,2)-范畴", "(2,1)-范畴"]

[[references]]
author = "Niles Johnson and Donald Yau"
title = "2-Dimensional Categories"
url = "https://arxiv.org/pdf/2002.06055"
lang = "en"
locators = [{page = 162, locator = "Explanation 5.1.3"}, {page = 166, locator = "Definition 5.1.11"}]
+++

# (n,k)-范畴

两点集 $A=\{0,1\}$ 有四个自映射，其中恰有两个可逆。怎样把这四个映射看作同一个函子到自身的四个自然变换？

取从终范畴 $\mathbb 1$ 到有限集范畴 $\mathsf{Fin}$ 的函子 $F$，把唯一的对象 $*$ 送到 $A$。自然变换 $F\Rightarrow F$ 只有一个分量，就是映射 $A\to A$。由于 $\mathbb 1$ 中只有恒等态射，每个这样的映射都满足自然性条件。

![两点集的恒等映射、交换两个元素的置换，以及分别取值 0 和 1 的常值映射。](#fig-four)
*左边两个映射给出自然同构。右边两个常值映射给出的自然变换不可逆。*

把经典范畴看作对象，函子看作 $1$-态射，自然变换就是 $2$-态射。若要求 $2$-态射都可逆，图中仍有两种选择。可见，要求某一维的态射可逆，和要求这一维的态射一旦存在就唯一，是两个不同的条件。

记号 **$(n,k)$-范畴**把这两个条件分开。超过 $k$ 维，态射都要可逆。超过 $n$ 维，固定起点和终点后，态射若存在，就在同伦意义下唯一。

## 定义

设 $0\le k\le n\le\infty$。把对象看作 $0$-态射，任意两个对象都平行。两个同维的正维态射若起点相同、终点也相同，就称它们平行。满足以下两个条件的[[higher-category|高阶范畴]]称为 **$(n,k)$-范畴**。

1. **可逆性.** 当 $m>k$ 时，每个 $m$-态射都可逆。这里的逆只要求两种次序的复合分别等价于相应的恒等态射。

2. **截断.** 若 $n$ 有限，给定两个平行的 $n$-态射，从前者到后者的 $(n+1)$-态射连同更高的同伦组成的生象或为空，或可缩。若 $n=\infty$，则不加截断条件。

![按截断维数 n 和允许不可逆态射的维数上界 k 排列低维情形。](#fig-1)
*沿同一行向右，允许更高维的态射不可逆。沿同一列向上，放宽截断条件。两项指标都是上界，同一个高阶范畴可以出现在多个位置。*

## 例子

**函子之间的态射.** 一个经典范畴是 $(1,1)$-范畴。它的映射生象是静止的，所以两个平行的 $1$-态射只有在相等时才有 $2$-态射相连。

现在把所有经典小范畴放在一起。若把函子之间的所有自然变换都作为 $2$-态射，就得到 $(2,2)$-范畴。若只保留自然同构，就得到 $(2,1)$-范畴 $\mathsf{Cat}_{\mathsf{Set}}$。此时开头的 $F$ 仍有两个不同的自同构，它们之间没有 $3$-态射。因此这里不能把 $n$ 降到 $1$。

**球面的截断.** 当 $k=0$ 时，所有正维态射都可逆。此时 $(n,0)$-范畴就是 $n$-截断生象。沿图中最左一列向上看，先是集合，再是经典群胚。向下的箭头把群胚送到它的连通分支集。去掉截断条件，就得到任意生象。

例如，在 $S^2$ 上选一点 $x$。固定路径的两个端点为 $x$，考虑常值路径到自身的同伦。每个这样的同伦都把正方形的整个边界映到 $x$。再取相对于边界的同伦类，就得到第二同伦群。取 $1$-截断后，所有这些类都变成同一个类。事实上，球面道路连通且单连通，所以它的基本群胚等价于单点。

$$
\pi_2(S^2,x)\cong\mathbb Z,\qquad \tau_{\le 1}S^2\simeq *.
$$

## 性质

**映射范畴.** 若 $k\ge 1$，固定对象 $X,Y$ 后，从 $X$ 到 $Y$ 的 $1$-态射成为对象，原来的 $2$-态射成为 $1$-态射，依此类推。所以映射范畴是 $(n-1,k-1)$-范畴，约定 $\infty-1=\infty$。特别地，$(n,1)$-范畴的映射生象是 $(n-1)$-截断的。

**从范畴到生象.** 考虑只有一条非恒等态射 $0\to1$ 的经典范畴 $[1]$。取[[core|群胚核]]时只保留等价，两个对象之间就没有箭头了。取[[geometric-realization-simplicial|几何实现]]时，这条态射变成连接两个对象的路径，所得生象可缩。

$$
[1]^\simeq\simeq\{0,1\},\qquad |[1]|\simeq *.
$$

一般地，从生象到范畴的函子只能把路径送到等价。从范畴到生象的函子则要把所有态射送到可逆态射。这给出包含函子 $\iota\colon\mathsf{An}\hookrightarrow\mathsf{Cat}$ 两侧的伴随。

$$
|-|\dashv\iota\dashv(-)^\simeq.
$$

**松极限与余松极限.** 在经典小范畴、函子和自然变换组成的 $2$-范畴里，给定由一个函子 $D(u)\colon D(i)\to D(j)$ 组成的图表。要把 $f_i\colon T\to D(i)$ 和 $f_j\colon T\to D(j)$ 配成锥，可以选择两种方向的比较态射。

![左图从 D(u) 与 fᵢ 的复合指向 fⱼ，右图的比较反向。](#fig-cones)
*左图的松锥给出 $\alpha\colon D(u)f_i\Rightarrow f_j$，右图的余松锥给出 $\beta\colon f_j\Rightarrow D(u)f_i$。*

例如取 $D(u)=\mathrm{id}_{[1]}$，令 $T=\mathbb 1$，$f_i,f_j$ 分别选出 $0,1$。唯一的箭头 $0\to1$ 给出松锥，而从 $1$ 到 $0$ 没有箭头，所以同一对函子不能给出余松锥。

锥之间的态射是与比较态射相容的一对自然变换。让顶点 $T$ 变化，表出松锥范畴的对象称为**松极限**（lax limit）。在本例中，可以直接取箭头范畴 $\operatorname{Fun}([1],[1])$，因为以 $T$ 为顶点的松锥就是两个函子 $T\to[1]$ 和从前者到后者的自然变换。

$$
\operatorname{Fun}(T,\operatorname{Fun}([1],[1]))
\cong\operatorname{Fun}([1],\operatorname{Fun}(T,[1])).
$$

同样，表出余松锥范畴的对象称为**余松极限**（oplax limit）。若要求比较态射可逆，两个方向可以互换，这就得到[[pseudolimit|2-极限]]（pseudolimit）。对一般的经典指标范畴，还要使比较态射与恒等态射和复合相容。

**稳定范畴.** 设[[stable-category|稳定范畴]] $\mathcal C$ 是 $(n,1)$-范畴，且 $n$ 有限。利用 $\Omega\Sigma Y\simeq Y$，对任意 $X,Y$ 都有

$$
\begin{aligned}
\operatorname{Map}_{\mathcal C}(X,Y)
&\simeq\operatorname{Map}_{\mathcal C}(X,\Omega^n\Sigma^nY)\\
&\simeq\Omega^n\operatorname{Map}_{\mathcal C}(X,\Sigma^nY).
\end{aligned}
$$

第二步用到 $\operatorname{Map}_{\mathcal C}(X,-)$ 保持极限。对一个 $(n-1)$-截断生象以零映射为基点取 $n$ 次环路，结果可缩。于是每个对象都是零对象。换言之，非零稳定范畴的映射生象没有统一的有限截断上界。

## 关联

《几何生象》把 $(\infty,1)$-范畴简称为[[category|范畴]]。例如，虽然每个生象中的正维态射都可逆，生象之间的映射却未必是等价。所有小生象组成的 $\mathsf{An}$ 因此是 $(\infty,1)$-范畴，且 $k$ 不能降到 $0$。

概形及其态射组成经典范畴。讨论经典代数叠时，态射之间还可以有同构，因而用到 $(2,1)$-范畴。例如，设有限常群 $G$ 作用在概形 $X$ 上，取几何点 $x\in X(\Omega)$。它在商叠的 $\Omega$ 值点所成的群胚 $[X/G](\Omega)$ 中的像 $\bar x$ 的自同构群就是稳定子群。

$$
\operatorname{Aut}(\bar x)\cong\{g\in G\mid gx=x\}.
$$

卷二的[[six-functor-formalism|六函子理论]]还用到范畴、函子和自然变换组成的 $(\infty,2)$-范畴 $\mathsf{Cat}_2$。这里若只保留自然等价，就会丢掉一些伴随的单位和余单位。例如，遗忘函子 $\mathsf{Set}_*\to\mathsf{Set}$ 的左伴随给集合另添一个基点。单位 $X\to X\sqcup\{*\}$ 不是同构。

# (n,k)-category

The two-element set $A=\{0,1\}$ has four endomorphisms, exactly two of them invertible. How can we view these maps as four natural transformations from a single functor to itself?

Let $F$ be the functor from the terminal category $\mathbb 1$ to the category $\mathsf{Fin}$ of finite sets that sends the unique object $*$ to $A$. A natural transformation $F\Rightarrow F$ has just one component, a map $A\to A$. Since the only arrow in $\mathbb 1$ is an identity, every such map satisfies naturality.

![The identity and the transposition on a two-element set, followed by the constant maps with values 0 and 1.](#fig-four)
*The first two maps give natural isomorphisms. The two constant maps give noninvertible natural transformations.*

With ordinary categories as objects and functors as $1$-morphisms, natural transformations are $2$-morphisms. Even if all $2$-morphisms must be invertible, the figure still leaves two choices. Requiring invertibility in a given dimension is different from requiring uniqueness whenever a morphism in that dimension exists.

The notation **$(n,k)$-category** separates these two requirements. Above dimension $k$, all morphisms must be invertible. Above dimension $n$, once the endpoints are fixed, a morphism must be unique up to coherent homotopy if it exists.

## Definition

Let $0\le k\le n\le\infty$. Objects count as $0$-morphisms, and any two objects are parallel. Two morphisms of the same positive dimension are parallel if they have the same endpoints. An **$(n,k)$-category** is a [[higher-category|higher category]] satisfying the following two conditions.

1. **Invertibility.** Every $m$-morphism with $m>k$ is invertible. Composing with an inverse in either order need only give a morphism equivalent to the corresponding identity.

2. **Truncation.** For finite $n$ and any two parallel $n$-morphisms, the $(n+1)$-morphisms from the first to the second, together with all higher homotopies, form an empty or contractible anima. For $n=\infty$ there is no truncation condition.

![Low-dimensional cases arranged by the truncation level n and the dimension bound k for noninvertible morphisms.](#fig-1)
*Moving right allows noninvertible morphisms in higher dimensions. Moving up relaxes the truncation condition. Both indices are upper bounds, so a given higher category may fit in several places.*

## Examples

**Morphisms between functors.** An ordinary category is a $(1,1)$-category. Its mapping animae are static, so two parallel $1$-morphisms admit a $2$-morphism between them only when they are equal.

Now consider all small ordinary categories together. With functors as $1$-morphisms and all natural transformations as $2$-morphisms, they form a $(2,2)$-category. Keeping only natural isomorphisms gives the $(2,1)$-category $\mathsf{Cat}_{\mathsf{Set}}$. The functor $F$ above still has two distinct automorphisms, with no $3$-morphism between them. Thus we cannot lower $n$ to $1$.

**Truncating a sphere.** For $k=0$ every morphism of positive dimension is invertible. An $(n,0)$-category is then an $n$-truncated anima. The leftmost column starts with sets and ordinary groupoids. The downward arrow takes a groupoid to its set of connected components. Removing the truncation condition allows all animae.

For instance, choose $x\in S^2$. Consider homotopies from the constant path at $x$ to itself that fix both endpoints. Each maps the whole boundary of the square to $x$. Their homotopy classes relative to the boundary form $\pi_2(S^2,x)$. The $1$-truncation identifies all these classes. In fact, the sphere is path connected and simply connected, so its fundamental groupoid is equivalent to a point.

$$
\pi_2(S^2,x)\cong\mathbb Z,\qquad \tau_{\le 1}S^2\simeq *.
$$

## Properties

**Mapping categories.** For $k\ge 1$, fix two objects $X,Y$. The $1$-morphisms from $X$ to $Y$ become objects, the $2$-morphisms become $1$-morphisms, and so on. The mapping category is therefore an $(n-1,k-1)$-category, with $\infty-1=\infty$. In particular the mapping animae of an $(n,1)$-category are $(n-1)$-truncated.

**From categories to animae.** Consider the ordinary category $[1]$ with a single nonidentity arrow $0\to1$. Its [[core|core]] retains only equivalences, leaving two isolated objects. Its [[geometric-realization-simplicial|geometric realization]] turns the arrow into a path joining the two objects and gives a contractible anima.

$$
[1]^\simeq\simeq\{0,1\},\qquad |[1]|\simeq *.
$$

A functor from an anima to a category necessarily takes paths to equivalences. A functor in the opposite direction takes every morphism to an invertible one. These two properties give the adjoints to the inclusion $\iota\colon\mathsf{An}\hookrightarrow\mathsf{Cat}$.

$$
|-|\dashv\iota\dashv(-)^\simeq.
$$

**Lax and oplax limits.** Work in the $2$-category of small ordinary categories, functors and natural transformations. Consider a diagram consisting of a single functor $D(u)\colon D(i)\to D(j)$. To make a cone out of $f_i\colon T\to D(i)$ and $f_j\colon T\to D(j)$ we can choose a comparison in either direction.

![The left comparison goes from the composite of D(u) and fᵢ to fⱼ. The right one goes the other way.](#fig-cones)
*A lax cone on the left has $\alpha\colon D(u)f_i\Rightarrow f_j$. An oplax cone on the right has $\beta\colon f_j\Rightarrow D(u)f_i$.*

For example, take $D(u)=\mathrm{id}_{[1]}$ and $T=\mathbb 1$. Let $f_i$ select $0$ and $f_j$ select $1$. The unique arrow $0\to1$ gives a lax cone. There is no arrow from $1$ to $0$, so the same pair of functors cannot form an oplax cone.

A morphism of cones is a pair of natural transformations compatible with the comparison cells. A **lax limit** represents the category of lax cones as the vertex varies. In our example the arrow category $\operatorname{Fun}([1],[1])$ does the job, since a lax cone with vertex $T$ consists of two functors $T\to[1]$ and a natural transformation from the first to the second.

$$
\operatorname{Fun}(T,\operatorname{Fun}([1],[1]))
\cong\operatorname{Fun}([1],\operatorname{Fun}(T,[1])).
$$

Similarly, an **oplax limit** represents the category of oplax cones. If the comparison cells must be invertible, the two directions are interchangeable and we obtain a [[pseudolimit|pseudolimit]]. For a general ordinary indexing category the comparisons must also respect identities and composition.

**Stable categories.** Suppose a [[stable-category|stable category]] $\mathcal C$ is an $(n,1)$-category for some finite $n$. Since $\Omega\Sigma Y\simeq Y$, for any $X,Y$ we have

$$
\begin{aligned}
\operatorname{Map}_{\mathcal C}(X,Y)
&\simeq\operatorname{Map}_{\mathcal C}(X,\Omega^n\Sigma^nY)\\
&\simeq\Omega^n\operatorname{Map}_{\mathcal C}(X,\Sigma^nY).
\end{aligned}
$$

The second step uses preservation of limits by $\operatorname{Map}_{\mathcal C}(X,-)$. Looping an $(n-1)$-truncated anima $n$ times at the zero map gives a contractible anima. Hence every object is a zero object. In a nonzero stable category there can be no uniform finite truncation bound on the mapping animae.

## Connections

In The Anima of Geometry, a [[category|category]] means an $(\infty,1)$-category. For instance, every positive-dimensional morphism in an anima is invertible, but a map between animae need not be an equivalence. The category $\mathsf{An}$ of small animae is an $(\infty,1)$-category for which $k$ cannot be lowered to $0$.

Schemes and their morphisms form an ordinary category. Classical algebraic stacks form a $(2,1)$-category, with isomorphisms between morphisms as $2$-morphisms. Let a finite constant group $G$ act on a scheme $X$. The automorphism group of the image $\bar x$ of a geometric point $x\in X(\Omega)$ in the groupoid $[X/G](\Omega)$ is the stabilizer of $x$.

$$
\operatorname{Aut}(\bar x)\cong\{g\in G\mid gx=x\}.
$$

The [[six-functor-formalism|six-functor formalism]] in Volume II also uses $\mathsf{Cat}_2$, the $(\infty,2)$-category of categories, functors and natural transformations. Restricting to natural equivalences would discard some units and counits of adjunctions. For example, the left adjoint to the forgetful functor $\mathsf{Set}_*\to\mathsf{Set}$ adjoins a new basepoint. Its unit $X\to X\sqcup\{*\}$ is not an isomorphism.

# 图源 / Figure sources

```tikz fig-four
\begin{tikzpicture}[x=1cm,y=1cm, every node/.style={font=\small}, arr/.style={-{Stealth[length=4pt]},line width=.65pt,shorten <=2pt,shorten >=2pt}]
\foreach \i/\a/\b/\lab/\col in {0/0/1/{\mathrm{id}}/teal,1/1/0/{(0\,1)}/teal,2/0/0/{c_0}/brown,3/1/1/{c_1}/brown}{
\begin{scope}[shift={({2.05*\i},0)}]
\node[font=\small,text=\col!65!black] at (.52,.53) {$\lab$};
\foreach \j in {0,1}{
\node[left,inner sep=2pt] at (0,-\j) {$\j$};
\node[right,inner sep=2pt] at (1.04,-\j) {$\j$};
\fill[\col!65!black] (0,-\j) circle (1.4pt) (1.04,-\j) circle (1.4pt);
}
\draw[arr,\col!65!black] (0,0) -- (1.04,-\a);
\draw[arr,\col!65!black] (0,-1) -- (1.04,-\b);
\end{scope}
}
\end{tikzpicture}
```

```tikz fig-cones
\begin{tikzcd}[column sep=3.1em,row sep=3.1em]
T\arrow[d,"f_i"']\arrow[dr,"f_j"]\arrow[dr,phantom,shift right=3ex,"\rotatebox{45}{$\Rightarrow$}" description] &&
T\arrow[d,"f_i"']\arrow[dr,"f_j"]\arrow[dr,phantom,shift right=3ex,"\rotatebox{45}{$\Leftarrow$}" description] & \\
D(i)\arrow[r,"D(u)"'] & D(j) & D(i)\arrow[r,"D(u)"'] & D(j)
\end{tikzcd}
```

```tikz fig-1 zh
\begin{tikzpicture}[x=1cm,y=1cm,line cap=round,line join=round,
  every node/.style={font=\footnotesize},
  card/.style={draw=black!45,fill=white,rounded corners=2.5pt,inner xsep=5pt,inner ysep=3.5pt,align=center,line width=0.55pt},
  hi/.style={card,fill=teal!8,draw=teal!65!black,line width=0.75pt},
  core/.style={card,fill=teal!8,draw=red!62!black,line width=0.9pt},
  arr/.style={-{Stealth[length=4.2pt]},line width=0.6pt}]
  \draw[arr,black!65] (-1.45,-0.55) -- (-1.45,4.75) node[above] {$n$ (\text{截断})};
  \draw[arr,black!65] (-0.95,-0.75) -- (7.75,-0.75);
  \node[black!75] at (3.35,-1.38) {\text{允许不可逆态射的维数上界} $k$};
  \node[left] at (-1.50,0) {$n=0$};
  \node[left] at (-1.50,1.25) {$n=1$};
  \node[left] at (-1.50,2.50) {$n=2$};
  \node[left] at (-1.50,4.10) {$n=\infty$};
  \node[below] at (0,-0.80) {$k=0$};
  \node[below] at (3.35,-0.80) {$k=1$};
  \node[below] at (6.65,-0.80) {$k=2$};
  \node[card] (c00) at (0,0) {$(0,0)$\\\text{集合}};
  \node[card] (c10) at (0,1.25) {$(1,0)$\\$1$-\text{群胚}};
  \node[hi]   (c11) at (3.35,1.25) {$(1,1)$\\\text{经典范畴}};
  \node[card] (c20) at (0,2.50) {$(2,0)$\\$2$-\text{群胚}};
  \node[card] (c21) at (3.35,2.50) {$(2,1)$\\\text{二维态射可逆}};
  \node[card] (c22) at (6.65,2.50) {$(2,2)$\\$2$-\text{范畴}};
  \node at (0,3.28) {$\vdots$};
  \node at (3.35,3.28) {$\vdots$};
  \node at (6.65,3.28) {$\vdots$};
  \node[hi]   (ci0) at (0,4.10) {$(\infty,0)$\\\text{生象}};
  \node[core] (ci1) at (3.35,4.10) {$(\infty,1)$\\\text{范畴}};
  \node[card] (ci2) at (6.65,4.10) {$(\infty,2)$\\$(\infty,2)$-\text{范畴}};
  \draw[arr,red!62!black] (ci1.west) -- node[above] {$(-)^{\simeq}$} (ci0.east);
  \draw[arr,teal!65!black] (c10.south) -- node[left] {$\pi_0$} (c00.north);
  \draw[arr,teal!65!black] (c11.west) -- node[above] {$(-)^{\simeq}$} (c10.east);
\end{tikzpicture}
```

```tikz fig-1 en
\begin{tikzpicture}[x=1cm,y=1cm,line cap=round,line join=round,
  every node/.style={font=\footnotesize},
  card/.style={draw=black!45,fill=white,rounded corners=2.5pt,inner xsep=5pt,inner ysep=3.5pt,align=center,line width=0.55pt},
  hi/.style={card,fill=teal!8,draw=teal!65!black,line width=0.75pt},
  core/.style={card,fill=teal!8,draw=red!62!black,line width=0.9pt},
  arr/.style={-{Stealth[length=4.2pt]},line width=0.6pt}]
  \draw[arr,black!65] (-1.45,-0.55) -- (-1.45,4.75) node[above] {$n$ (\text{truncation})};
  \draw[arr,black!65] (-0.95,-0.75) -- (7.75,-0.75);
  \node[black!75] at (3.35,-1.38) {\text{Non-invertibility bound} $k$};
  \node[left] at (-1.50,0) {$n=0$};
  \node[left] at (-1.50,1.25) {$n=1$};
  \node[left] at (-1.50,2.50) {$n=2$};
  \node[left] at (-1.50,4.10) {$n=\infty$};
  \node[below] at (0,-0.80) {$k=0$};
  \node[below] at (3.35,-0.80) {$k=1$};
  \node[below] at (6.65,-0.80) {$k=2$};
  \node[card] (c00) at (0,0) {$(0,0)$\\\text{Sets}};
  \node[card] (c10) at (0,1.25) {$(1,0)$\\$1$-\text{groupoids}};
  \node[hi]   (c11) at (3.35,1.25) {$(1,1)$\\\text{Ordinary cat.}};
  \node[card] (c20) at (0,2.50) {$(2,0)$\\$2$-\text{groupoids}};
  \node[card] (c21) at (3.35,2.50) {$(2,1)$\\\text{Invertible 2-cells}};
  \node[card] (c22) at (6.65,2.50) {$(2,2)$\\$2$-\text{categories}};
  \node at (0,3.28) {$\vdots$};
  \node at (3.35,3.28) {$\vdots$};
  \node at (6.65,3.28) {$\vdots$};
  \node[hi]   (ci0) at (0,4.10) {$(\infty,0)$\\\text{Animae}};
  \node[core] (ci1) at (3.35,4.10) {$(\infty,1)$\\\text{Categories}};
  \node[card] (ci2) at (6.65,4.10) {$(\infty,2)$\\$(\infty,2)$-\text{cat.}};
  \draw[arr,red!62!black] (ci1.west) -- node[above] {$(-)^{\simeq}$} (ci0.east);
  \draw[arr,teal!65!black] (c10.south) -- node[left] {$\pi_0$} (c00.north);
  \draw[arr,teal!65!black] (c11.west) -- node[above] {$(-)^{\simeq}$} (c10.east);
\end{tikzpicture}
```
