+++
order = 11
catalog_order = 349
related = ["colimit", "equalizer", "cokernel", "pushout"]
aliases = ["余等子"]
keywords = ["右等子", "homotopy coequalizer"]
tags = ["GZGM"]
use_order = { GZGM = 32 }

[[references]]
author = "The Stacks Project Authors"
title = "Limits and colimits"
url = "https://stacks.math.columbia.edu/tag/002D"
lang = "en"
locators = [{locator = "Lemma 4.14.12"}]

[[references]]
author = "The Stacks Project Authors"
title = "Algebraic spaces and equivalence relations"
url = "https://stacks.math.columbia.edu/tag/02WW"
lang = "en"
locators = [{locator = "Theorem 65.10.5 (02WW)"}]

[[references]]
author = "The Stacks Project Authors"
title = "Algebraic spaces in the étale topology"
url = "https://stacks.math.columbia.edu/tag/076M"
lang = "en"
locators = [{locator = "Proof of Lemma 80.12.1 (076M)"}]
+++

# 余等化子

给定两个函数 $f,g\colon X\to Y$。要使 $f,g$ 在取商后相等，$Y$ 中哪些元素一定要认作同一个元素？

设 $X=\{a,b,c\}$，$Y=\{0,1,2,3\}$。考虑下面两个函数。
$$
\begin{array}{c|ccc}
x&a&b&c\\ \hline
f(x)&0&1&2\\
g(x)&0&2&3
\end{array}
$$
在 $b$ 这一列，要把 $1$ 和 $2$ 认作同一个元素。在 $c$ 这一列，还要把 $2$ 和 $3$ 认作同一个元素。由传递性，$1,2,3$ 就归入同一类。至于 $a$ 这一列，两个值都是 $0$，不用再作认同。

只作这些条件要求的认同，就得到两类 $\{0\}$ 和 $\{1,2,3\}$。一般地，取含有所有关系 $f(x)\sim g(x)$ 的最小等价关系，所得的商集 $Y/{\sim}$ 就是 $f,g$ 的**余等化子**。

## 定义

设 $f,g\colon X\rightrightarrows Y$ 是范畴 $\mathcal C$ 中的一对平行态射。把 $f,g$ 看作形如 $a\rightrightarrows b$ 的图表。若这个图表有[[colimit|余极限]]，就称它为 $f,g$ 的**余等化子**，记作 $Q=\operatorname{coeq}(f,g)$。余极限余锥给出典范态射 $q\colon Y\to Q$ 和同伦 $\theta\colon qf\simeq qg$。

## 等价刻画

要从 $Q$ 映到 $T$，就要给出态射 $h\colon Y\to T$，连同两条复合之间的同伦 $\beta\colon hf\simeq hg$。给定这两项数据，怎样经由 $q$ 分解 $h$？

![平行态射 f 和 g 从 X 到 Y，实线 q 从 Y 到 Q。虚线从 Q 到 T，和 q 复合给出 h。](#fig-1)
*给定 $h$ 和 $\beta$，相容的分解 $h\simeq\bar h q$ 组成可缩生象。这里要求 $\bar h\theta$ 对应于指定的 $\beta$。*

记 $M_Z=\operatorname{Map}_{\mathcal C}(Z,T)$。上述泛性质说，对每个 $T$，由 $q,\theta$ 诱导的映射是等价
$$
M_Q\xrightarrow{\sim}M_Y\times_{M_X\times M_X}M_X.
$$
拉回用的是 $(f^*,g^*)$ 和 $M_X$ 的对角线。对给定的 $h$，右边在 $h$ 上方的纤维正是从 $hf$ 到 $hg$ 的路径生象。

## 例子

**经典范畴.** 此时映射生象都是静止的。只有 $hf=hg$ 时才有从 $hf$ 到 $hg$ 的路径，且此时所有这样的路径组成可缩生象。于是每个满足 $hf=hg$ 的 $h$ 都有唯一的分解 $h=\bar hq$。若 $aq=bq$，则 $a,b$ 给出了同一态射的两种分解，故 $a=b$。所以 $q$ 是满态射。

回到开头的集合，$hf=hg$ 正是说 $h$ 在每个等价类上取同一个值，因而经由商集唯一地分解。

**生象中的余等化子.** 把开头的集合看成[[static-anima|静止生象]]。在余等化子里，每个 $x$ 都给出一条从 $qf(x)$ 到 $qg(x)$ 的路径。把 $Y$ 的元素画成顶点，把这些路径画成边，就得到下图。

![在顶点 0 处有一条标记为 a 的环路。另三个顶点由边 b 和 c 依次连接。](#fig-graph)
*三条边分别对应表中的三列。两个等价类在图中对应两个路径分支。*

从这张图映到生象 $T$，只需选定四个顶点的像，再为每条边指定连接相应两点的路径。这正是从余等化子映到 $T$ 所需的数据。

开头没有改变商集的 $a$ 这一列，现在给出了一个圆周。另一分支是两条首尾相接的线段，可以缩到一点。于是
$$
\operatorname{coeq}_{\mathsf{An}}(f,g)\simeq S^1\sqcup *.
$$

**仿射概形的商.** 设 $k$ 是域。[[multiplicative-group|乘法群]] $\mathbb G_m$ 作用在仿射直线 $\mathbb A^1_k$ 上。对交换 $k$-代数 $R$，作用映射与投影在 $R$-点上分别为
$$
a(u,t)=ut,\qquad p_2(u,t)=t,\qquad u\in R^\times,\ t\in R.
$$
在 $k$ 上的[[affine-scheme|仿射概形]]范畴中求余等化子，等价于在交换 $k$-代数中求相应的[[equalizer|等化子]]。因此要找出使下式在 $k[u^{\pm1},t]$ 中成立的多项式 $p\in k[t]$
$$
p(ut)=p(t).
$$
比较 $u$ 的各次幂的系数，只有常数多项式满足这个条件。因而余等化子是 $\operatorname{Spec}k$。尽管伸缩不能把非零点变成原点，这两者在仿射商中的像却相同。

**经典范畴中的小余极限.** 设 $I$ 是经典小范畴，$\mathcal C$ 是有小余积和余等化子的经典范畴。对图表 $D\colon I\to\mathcal C$，记余积 $B=\coprod_iD_i$ 的典范态射为 $\iota_i$。定义
$$
\begin{aligned}
s,t&\colon\coprod_{u\colon i\to j} D_i\rightrightarrows B,\\
s_u&=\iota_i,\qquad t_u=\iota_jD(u).
\end{aligned}
$$
对 $h\colon B\to T$，条件 $hs=ht$ 正是说各个 $h\iota_i$ 组成余锥。因此图表 $D$ 的余极限就是 $\operatorname{coeq}(s,t)$。

## 性质

**沿折叠映射作推出.** 设 $X\sqcup X$ 存在。把两份 $X$ 分别沿 $f,g$ 映到 $Y$，再沿折叠映射 $\nabla_X=[\mathrm{id}_X,\mathrm{id}_X]$ 作[[pushout|推出]]。

![左上角是两份 X 的余积，向右经 f 和 g 到 Y，向下经折叠到 X，右下角为推出。](#fig-2)
*方块交换给出 $qf\simeq qg$。*

从这个推出映到 $T$，要给出 $h\colon Y\to T$、$k\colon X\to T$ 以及同伦 $hf\simeq k$ 和 $hg\simeq k$。先沿第一条路径走到 $k$，再沿第二条反向走到 $hg$。反过来，把从 $hf$ 到 $hg$ 的路径从中点分成两段，将后一段反向，就取回了 $k$ 和这两条路径。因而只要推出存在，它就满足余等化子的泛性质。

**保持与基变换.** [[adjunction|左伴随]]保持余等化子。拉回一般不保持余等化子，但若拉回函子有右伴随，它就保持所有已有的余极限。

## 关联

在 [[abelian-category|Abel 范畴]]中，$hf=hg$ 等价于 $h(f-g)=0$，故 $\operatorname{coeq}(f,g)$ 是 $f-g$ 的[[cokernel|余核]]。对偶地，$f-g$ 的核就是 $f,g$ 的等化子。

**群胚的商.** 圆周的例子还说明了为什么群胚的商要用整个脉来算。先在生象中对单点的两个恒等映射取余等化子，恰好得到由边 $a$ 围成的圆。由于与 $Y$ 作积保持余极限，
$$
\operatorname{coeq}_{\mathsf{An}}(\mathrm{id}_Y,\mathrm{id}_Y)
\simeq Y\times S^1.
$$
如果把这两个恒等映射看作恒等群胚的两个面映射，退化映射就指定了哪条边是恒等态射。整个脉是常值单纯生象，因而它的[[geometric-realization-simplicial|几何实现]]是 $Y$。

**平展等价关系.** 对概形上的平展等价关系 $R\rightrightarrows U$，在集合值平展层范畴中取余等化子，得到代数空间 $U/R$。伸缩作用在原点的稳定子是整个 $\mathbb G_m$。例如在 $k[u^{\pm1}]$ 上，$1$ 和 $u$ 给出两条不同的从原点回到原点的箭头。因此这个作用群胚不是等价关系。

## 书中用法

### GZGM

若函数 $h$ 满足 $h(1)=h(2)$ 和 $h(2)=h(3)$，则 $h$ 在 $\{1,2,3\}$ 上取同一个值。这里的两个等式来自 $b,c$ 两列的取值对 $(1,2)$ 和 $(2,3)$。

# coequalizer

Given functions $f,g\colon X\to Y$, which elements of $Y$ must we identify to make $f$ and $g$ agree after passing to the quotient?

For example, let $X=\{a,b,c\}$ and $Y=\{0,1,2,3\}$ with the following two functions.
$$
\begin{array}{c|ccc}
x&a&b&c\\ \hline
f(x)&0&1&2\\
g(x)&0&2&3
\end{array}
$$
The column for $b$ identifies $1$ with $2$, and the column for $c$ identifies $2$ with $3$. By transitivity, $1,2,3$ belong to a single class. Both entries in the column for $a$ are $0$, so that column imposes no new condition.

Making just the required identifications gives two classes, $\{0\}$ and $\{1,2,3\}$. In general, take the smallest equivalence relation containing all pairs $f(x)\sim g(x)$. The quotient set $Y/{\sim}$ is the **coequalizer** of $f$ and $g$.

## Definition

Let $f,g\colon X\rightrightarrows Y$ be parallel arrows in a category $\mathcal C$. The **coequalizer** $Q=\operatorname{coeq}(f,g)$ is the [[colimit|colimit]], when it exists, of the diagram of shape $a\rightrightarrows b$ with arrows $f$ and $g$. The colimit cocone gives a canonical map $q\colon Y\to Q$ and a homotopy $\theta\colon qf\simeq qg$.

## Equivalent characterizations

A map from $Q$ to $T$ amounts to a morphism $h\colon Y\to T$ together with a homotopy $\beta\colon hf\simeq hg$. Given this data, how does $h$ factor through $q$?

![The parallel arrows f and g go from X to Y. The solid arrow q goes from Y to Q. The dashed arrow from Q to T composes with q to give h.](#fig-1)
*Given $h$ and $\beta$, the compatible factorizations $h\simeq\bar h q$ form a contractible anima. Compatibility identifies $\bar h\theta$ with the chosen $\beta$.*

Write $M_Z=\operatorname{Map}_{\mathcal C}(Z,T)$. The universal property says that for each $T$ the map induced by $q,\theta$ is an equivalence
$$
M_Q\xrightarrow{\sim}M_Y\times_{M_X\times M_X}M_X.
$$
The pullback uses $(f^*,g^*)$ and the diagonal of $M_X$. Its fiber over a given $h$ is the anima of paths from $hf$ to $hg$.

## Examples

**Ordinary categories.** The mapping animae are static. A path from $hf$ to $hg$ exists precisely when $hf=hg$, and then the anima of paths is contractible. Each such $h$ factors uniquely as $h=\bar hq$. If $aq=bq$, then $a$ and $b$ factor the same map, so $a=b$. Thus $q$ is an epimorphism.

In the example of sets in the introduction, $hf=hg$ means that $h$ is constant on each equivalence class. It therefore factors uniquely through the quotient set.

**A coequalizer of animae.** View the sets in the table as [[static-anima|static animae]]. In the coequalizer each $x$ contributes a path from $qf(x)$ to $qg(x)$. Draw the elements of $Y$ as vertices and the paths as edges.

![There is a loop labeled a at vertex 0. Edges b and c link the other three vertices in succession.](#fig-graph)
*The three edges correspond to the three columns of the table. The two path components correspond to the two equivalence classes.*

To map this graph into an anima $T$, choose the images of the four vertices and a path between the corresponding images for each edge. This is exactly the data of a map from the coequalizer to $T$.

The column for $a$, which left the quotient set unchanged, now contributes a circle. The other component consists of two consecutive segments and contracts to a point. Thus
$$
\operatorname{coeq}_{\mathsf{An}}(f,g)\simeq S^1\sqcup *.
$$

**A quotient of affine schemes.** Let $k$ be a field. The [[multiplicative-group|multiplicative group]] $\mathbb G_m$ acts on the affine line $\mathbb A^1_k$ by scaling. On points with values in a commutative $k$-algebra $R$, the action and projection are
$$
a(u,t)=ut,\qquad p_2(u,t)=t,\qquad u\in R^\times,\ t\in R.
$$
Computing their coequalizer in [[affine-scheme|affine schemes]] over $k$ amounts to taking an [[equalizer|equalizer]] of commutative $k$-algebras. We seek polynomials $p\in k[t]$ satisfying the following identity in $k[u^{\pm1},t]$
$$
p(ut)=p(t).
$$
Comparing coefficients of powers of $u$ leaves only constant polynomials. Thus the coequalizer is $\operatorname{Spec}k$. Scaling cannot take a nonzero point to the origin, yet the two have the same image in the affine quotient.

**Small colimits in ordinary categories.** Suppose an ordinary category $\mathcal C$ has small coproducts and coequalizers. Given a diagram $D\colon I\to\mathcal C$ indexed by a small ordinary category $I$, write $\iota_i$ for the canonical maps into $B=\coprod_i D_i$. Define
$$
\begin{aligned}
s,t&\colon\coprod_{u\colon i\to j} D_i\rightrightarrows B,\\
s_u&=\iota_i,\qquad t_u=\iota_jD(u).
\end{aligned}
$$
For $h\colon B\to T$, the condition $hs=ht$ means precisely that the maps $h\iota_i$ form a cocone. Thus $\operatorname{coeq}(s,t)$ is the colimit of $D$.

## Properties

**Pushout along the fold map.** Suppose $X\sqcup X$ exists. Map the two copies of $X$ to $Y$ by $f$ and $g$, then take the [[pushout|pushout]] along the fold map $\nabla_X=[\mathrm{id}_X,\mathrm{id}_X]$.

![The coproduct of two copies of X maps right to Y by f and g and down to X by the fold map. The pushout sits at the lower right.](#fig-2)
*Commutativity gives a homotopy $qf\simeq qg$.*

Mapping the pushout into $T$ amounts to giving maps $h\colon Y\to T$ and $k\colon X\to T$ together with homotopies $hf\simeq k$ and $hg\simeq k$. Follow the first path to $k$, then reverse the second to reach $hg$. Conversely, split a path from $hf$ to $hg$ at its midpoint $k$ and reverse the second half. Thus the pushout, when it exists, has the universal property of the coequalizer.

**Preservation and base change.** [[adjunction|Left adjoints]] preserve coequalizers. Pullback need not preserve them in general, but a pullback functor with a right adjoint preserves all existing colimits.

## Connections

In an [[abelian-category|abelian category]], $hf=hg$ means $h(f-g)=0$, so $\operatorname{coeq}(f,g)$ is the [[cokernel|cokernel]] of $f-g$. Dually the kernel of $f-g$ is the equalizer of $f$ and $g$.

**Groupoid quotients.** The circle in the graph illustrates why we use the entire nerve to form a groupoid quotient. The coequalizer of the two identity maps of a point in animae is precisely the circle formed by the edge $a$. Since taking the product with $Y$ preserves colimits,
$$
\operatorname{coeq}_{\mathsf{An}}(\mathrm{id}_Y,\mathrm{id}_Y)
\simeq Y\times S^1.
$$
When these identity maps are the two face maps of the identity groupoid, the degeneracy map specifies the identity arrows. The entire nerve is a constant simplicial anima, so its [[geometric-realization-simplicial|geometric realization]] is $Y$.

**Étale equivalence relations.** For an étale equivalence relation $R\rightrightarrows U$ on a scheme, the coequalizer in étale sheaves of sets gives the algebraic space $U/R$. Under scaling, the stabilizer of the origin is all of $\mathbb G_m$. For example, over $k[u^{\pm1}]$ the units $1$ and $u$ give distinct arrows from the origin to itself. Thus this action groupoid is not an equivalence relation.

## Uses in the book

### GZGM

The pairs $(1,2)$ and $(2,3)$ in the columns for $b,c$ impose $h(1)=h(2)$ and $h(2)=h(3)$. Hence $h$ must be constant on $\{1,2,3\}$.

# 图源 / Figure sources

```tikz fig-1
\begin{tikzcd}[column sep=2.8em, row sep=2.3em]
X \arrow[r, shift left=0.75ex, "f"] \arrow[r, shift right=0.75ex, "g"'] & Y \arrow[r, "q"] \arrow[dr, "h"'] & \operatorname{coeq}(f,g) \arrow[d, dashed, "\bar{h}"] \\
& & T
\end{tikzcd}
```

```tikz fig-2
\begin{tikzcd}[column sep=3.0em, row sep=2.3em]
X \sqcup X \arrow[r, "{[f,g]}"] \arrow[d, "\nabla_X"'] & Y \arrow[d, "q"] \\
X \arrow[r, "q\circ f"'] & \operatorname{coeq}(f,g) \arrow[ul, phantom, "\ulcorner", very near start]
\end{tikzcd}
```

```tikz fig-graph
\begin{tikzpicture}[>=Latex,x=1cm,y=1cm,thick]
\draw[red!65!black] (0,0) circle[radius=.83];
\draw[->,red!65!black] (.83,0) arc[start angle=0,end angle=103,radius=.83];
\node[text=red!65!black] at (0,0) {$a$};
\fill[red!65!black] (0,-.83) circle (2pt) node[below=3pt] {$0$};
\draw[teal!65!black] (2,0) -- (6,0);
\draw[->,teal!65!black] (2,0) -- (3.18,0);
\draw[->,teal!65!black] (4,0) -- (5.18,0);
\foreach \i/\x in {1/2,2/4,3/6} \fill[teal!65!black] (\x,0) circle (2pt) node[below=4pt] {$\i$};
\node[above=3pt,text=teal!65!black] at (3,0) {$b$};
\node[above=3pt,text=teal!65!black] at (5,0) {$c$};
\end{tikzpicture}
```
