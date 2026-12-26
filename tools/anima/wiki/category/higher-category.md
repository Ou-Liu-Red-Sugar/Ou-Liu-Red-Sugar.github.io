+++
order = 36
catalog_order = 89
related = ["-n-k-category", "category", "ordinary-category", "natural-transformation", "homotopy-coherent", "anima"]
glossary = ["I:higher category"]
tags = ["GHKM"]
keywords = ["高阶范畴论", "higher category theory", "弱 2-范畴", "bicategory"]

[[references]]
author = "Carlos Simpson"
title = "Homotopy types of strict 3-groupoids"
url = "https://arxiv.org/pdf/math/9810059"
lang = "en"
locators = [{page = 1, locator = "Introduction"}, {page = 13, locator = "Definition 3.1"}, {page = 16, locator = "Proposition 5.1"}]
+++

# 高阶范畴

把范畴看作对象，把函子看作 $1$-态射，那么平行函子 $f,g\colon X\to Y$ 之间的[[natural-transformation|自然变换]] $\eta\colon f\Rightarrow g$ 就是 $2$-态射。函子可以复合，自然变换也可以随之复合。

![从 X 到 Y 的两个函子间有自然变换 η，从 Y 到 Z 的两个函子间有自然变换 η′。](#fig-1)
*横向复合得到从 $f'\circ f$ 到 $g'\circ g$ 的 $2$-态射。*

还可以在平行的 $2$-态射之间考虑 $3$-态射，依此类推。允许比较到哪一维，和从哪一维起要求态射可逆，是两个不同的问题。只看自然同构和允许任意自然变换，都用到了第二维。

## 定义

**高阶范畴**有对象、对象间的 $1$-态射，以及平行的 $(m-1)$-态射之间的 $m$-态射。各维复合满足同伦相容的结合律、单位律与互换律。互换律描述横向复合与纵向复合如何相容。

设 $0\le k\le n\le\infty$。若维数大于 $k$ 的态射都可逆，且在 $n$ 有限时，任意两条平行的 $n$-态射之间的比较所成的生象或为空或可缩，就称它为 $(n,k)$-范畴。这里把对象看成 $0$-态射。

## 例子

**低维情形.** 当 $k=0$ 时，所有正维态射都可逆，得到 $n$-截断生象。例如，$(0,0)$-范畴是集合，$(1,0)$-范畴是经典群胚。若允许 $1$-态射不可逆，就从群胚过渡到经典范畴。

![纵坐标是截断维数 n，横坐标 k 是允许不可逆态射的最高维数。](#fig-2)
*向上放宽截断条件，向右放宽可逆性要求。最上面一行不设有限的截断维数。*

**小经典范畴构成的 $(2,2)$-范畴.** 以小经典范畴为对象、函子为 $1$-态射、全体自然变换为 $2$-态射，构成一个 $(2,2)$-范畴。取仅含单对象 $*$ 的终范畴 $\mathbb{1}$，两个函子 $F_x,F_y\colon\mathbb{1}\to\mathcal C$ 分别选出对象 $x,y\in\mathcal C$，两者间的自然变换恰由单个分量决定。
$$
\operatorname{Hom}_{\operatorname{Fun}(\mathbb{1},\mathcal C)}(F_x,F_y)\cong\operatorname{Hom}_{\mathcal C}(x,y).
$$
可见 $\mathcal C$ 中的 $1$-态射恰好给出这两个函子之间的 $2$-态射。若仅保留自然同构作为 $2$-态射，就得到 $(2,1)$-范畴。

**群胚的拉回.** 取非平凡群 $G$，将其看作单对象群胚 $\mathbf BG$。考虑从终群胚到 $\mathbf BG$ 的唯一函子沿自身的拉回。

![两个方块的右下角都是 BG。左图严格交换，左上角是一点。右图有指定的自然同构，左上角为离散群胚 G。](#fig-pb)
*左图在群胚与函子组成的经典范畴里作拉回。右图在以自然同构为 $2$-态射的 $(2,1)$-范畴中作拉回，$\theta$ 在 $g\in G$ 处的分量就是 $g$。*

左图只要求两个像相等，这里它们都是 $\mathbf BG$ 的唯一对象。右图还要给出两个像之间的同构，即选取 $g\in G$。由于终群胚只有恒等态射，两个选择间有态射当且仅当它们相同，且此时只有恒等态射。

## 性质

**映射对象.** 固定两个对象 $X,Y$，从 $X$ 到 $Y$ 的 $1$-态射成为映射对象中的对象，$2$-态射成为其中的 $1$-态射。一般地，维数都降低一维。对 $k\ge1$，取 $\infty-1=\infty$，有
$$
\operatorname{Map}_{\mathcal C}(X,Y)\in(n-1,k-1)\text{-}\mathsf{Cat}.
$$
特别地，$(\infty,1)$-范畴的映射对象是生象。

**群胚核与同伦范畴.** 在 $(\infty,1)$-范畴 $\mathcal C$ 中只保留可逆箭头和它们之间的全部同伦，得到[[core|群胚核]] $\mathcal C^\simeq$。若保留所有箭头，对每个映射生象取连通分支，则得到同伦范畴 $\mathrm h\mathcal C$。

## 关联

**概形与代数叠.** 概形的点函子取值于集合。分类向量丛时，若要保留向量丛的自同构，就取值于群胚。这样得到的叠之间有态射，态射之间还有自然同构，因此用 $(2,1)$-范畴来描述它们。

**自然变换与自然等价.** 在本站默认的 $(\infty,1)$-范畴 $\mathsf{Cat}$ 中，函子之间的路径是自然等价。若把任意自然变换也作为 $2$-态射，映射对象就是整个函子范畴，得到 $(\infty,2)$-范畴。

## 补充

### 严格化与球面的 $3$-型

**严格化的限制.** 每个弱 $2$-范畴（bicategory）都双等价于一个严格 $2$-范畴，但 $3$-群胚已不能一概严格化。以 $S^2$ 的 $3$-截断为例，恒等映射的类 $\iota_2$ 有非零的 Whitehead 平方
$$
[\iota_2,\iota_2]=\pm 2\eta\ne0\in\pi_3(S^2)\cong\mathbb Z,
$$
其中 $\eta\colon S^3\to S^2$ 是 Hopf 纤维化。在 Simpson 定义 3.1 所规定的实现函子下，严格 $3$-群胚所表示的单连通 $3$-型中，这个运算恒为零。因而没有严格 $3$-群胚能表示 $\tau_{\le 3}S^2$。

# higher category

Take categories as objects and functors as $1$-morphisms. A [[natural-transformation|natural transformation]] $\eta\colon f\Rightarrow g$ between parallel functors $f,g\colon X\to Y$ is then a $2$-morphism. Composing functors also lets us compose natural transformations horizontally.

![A transformation η lies between the functors from X to Y, and η′ between the functors from Y to Z.](#fig-1)
*Horizontal composition gives a $2$-morphism from $f'\circ f$ to $g'\circ g$.*

One can go on to consider $3$-morphisms between parallel $2$-morphisms, and so on. How far such comparisons go is one question. Which morphisms must be invertible is another. Both natural isomorphisms and arbitrary natural transformations live in dimension two.

## Definition

A **higher category** has objects, $1$-morphisms between objects and $m$-morphisms between parallel $(m-1)$-morphisms. Composition obeys associative, unit and interchange laws with all higher coherences. Interchange expresses compatibility between horizontal and vertical composition.

Let $0\le k\le n\le\infty$. An $(n,k)$-category is a higher category in which every morphism of dimension greater than $k$ is invertible and, for finite $n$, the anima of comparisons between parallel $n$-morphisms is empty or contractible. Objects count as $0$-morphisms.

## Examples

**Low dimensions.** For $k=0$ all positive-dimensional morphisms are invertible, giving an $n$-truncated anima. Thus $(0,0)$-categories are sets and $(1,0)$-categories are ordinary groupoids. Allowing noninvertible $1$-morphisms takes us from groupoids to ordinary categories.

![The vertical coordinate n controls truncation. The horizontal coordinate k bounds the dimensions of noninvertible arrows.](#fig-2)
*Moving up relaxes truncation. Moving right relaxes invertibility. The top row has no finite truncation bound.*

**The $(2,2)$-category of small ordinary categories.** Small ordinary categories, functors, and all natural transformations form a $(2,2)$-category. Taking the one-object terminal category $\mathbb{1}=\{*\}$, two functors $F_x,F_y\colon\mathbb{1}\to\mathcal C$ pick objects $x,y\in\mathcal C$, and natural transformations between them match $1$-morphisms inside $\mathcal C$.
$$
\operatorname{Hom}_{\operatorname{Fun}(\mathbb{1},\mathcal C)}(F_x,F_y)\cong\operatorname{Hom}_{\mathcal C}(x,y).
$$
A $1$-morphism inside $\mathcal C$ thus becomes a $2$-morphism between functors. Keeping only natural isomorphisms gives a $(2,1)$-category.

**Pullbacks of groupoids.** Let $G$ be a nontrivial group and $\mathbf BG$ its one-object groupoid. Pull back the unique functor from the terminal groupoid to $\mathbf BG$ along itself.

![Both squares end at BG. Strict commutation gives a point at top left. A specified natural isomorphism gives the discrete groupoid G.](#fig-pb)
*The left pullback is taken in the ordinary category of groupoids and functors. The right pullback is taken in the $(2,1)$-category of groupoids, functors and natural isomorphisms. The component of its comparison $\theta$ at $g\in G$ is $g$ itself.*

On the left the images need only be equal, and both are the unique object of $\mathbf BG$. On the right we must specify an isomorphism between them, an element $g\in G$. The terminal groupoid has only identity maps, so two choices admit a morphism between them only if they agree, and then only the identity.

## Properties

**Mapping objects.** Fix $X,Y$. The $1$-morphisms from $X$ to $Y$ become objects of the mapping object, and $2$-morphisms become its $1$-morphisms. Each dimension drops by one. For $k\ge1$, with $\infty-1=\infty$, we have
$$
\operatorname{Map}_{\mathcal C}(X,Y)\in(n-1,k-1)\text{-}\mathsf{Cat}.
$$
In particular, the mapping objects of an $(\infty,1)$-category are animae.

**Core and homotopy category.** Keeping only the equivalences and all homotopies between them in an $(\infty,1)$-category $\mathcal C$ gives its [[core|core]] $\mathcal C^\simeq$. Keeping all arrows and taking connected components of each mapping anima gives the homotopy category $\mathrm h\mathcal C$.

## Connections

**Schemes and algebraic stacks.** A scheme has a set-valued functor of points. The moduli problem of vector bundles takes values in groupoids to remember automorphisms. The resulting stacks have morphisms and natural isomorphisms between morphisms, so they form a $(2,1)$-category.

**Natural transformations and natural equivalences.** In the $(\infty,1)$-category $\mathsf{Cat}$, paths between functors are natural equivalences. Allowing all natural transformations as $2$-morphisms gives the entire functor category as mapping object and produces an $(\infty,2)$-category.

## Supplements

### Strictification and the 3-type of a sphere

**Limits of strictification.** Every bicategory is biequivalent to a strict $2$-category, but not every $3$-groupoid can be strictified. In the $3$-truncation of $S^2$ the identity class $\iota_2$ has nonzero Whitehead square
$$
[\iota_2,\iota_2]=\pm 2\eta\ne0\in\pi_3(S^2)\cong\mathbb Z,
$$
where $\eta\colon S^3\to S^2$ is the Hopf fibration. For realization functors as in Simpson’s Definition 3.1, this operation vanishes in a simply connected $3$-type represented by a strict $3$-groupoid. Hence no strict $3$-groupoid represents $\tau_{\le 3}S^2$.

# 图源 / Figure sources

```tikz fig-1
\begin{tikzcd}[column sep=4.3em]
X \arrow[r, bend left=34, "f", ""{name=U1, below}] \arrow[r, bend right=34, "g"', ""{name=D1, above}]
& Y \arrow[r, bend left=34, "f'", ""{name=U2, below}] \arrow[r, bend right=34, "g'"', ""{name=D2, above}]
& Z
\arrow[Rightarrow, from=U1, to=D1, "\eta"]
\arrow[Rightarrow, from=U2, to=D2, "\eta'"]
\end{tikzcd}
```

```tikz fig-2
\begin{tikzpicture}[>=Latex, every node/.style={font=\small}]
  \fill[teal!8, rounded corners=4pt] (-0.75,-0.45) rectangle (6.15,4.15);
  \draw[->, line width=0.6pt, black!70] (-0.55,-0.25) -- (5.95,-0.25) node[right] {$k$};
  \draw[->, line width=0.6pt, black!70] (-0.55,-0.25) -- (-0.55,3.95) node[above] {$n$};

  \node[draw=black!55, fill=white, rounded corners=3pt, inner sep=3.5pt] (c00) at (0.55,0.35) {$(0,0):\mathsf{Set}$};

  \node[draw=black!55, fill=white, rounded corners=3pt, inner sep=3.5pt] (c10) at (0.55,1.35) {$(1,0):\mathsf{Grpd}_1$};
  \node[draw=black!55, fill=white, rounded corners=3pt, inner sep=3.5pt] (c11) at (2.85,1.35) {$(1,1):\mathsf{Cat}_1$};

  \node[draw=black!55, fill=white, rounded corners=3pt, inner sep=3.5pt] (c20) at (0.55,2.35) {$(2,0):\mathsf{Grpd}_2$};
  \node[draw=black!55, fill=white, rounded corners=3pt, inner sep=3.5pt] (c21) at (2.85,2.35) {$(2,1)\text{-}\mathsf{Cat}$};
  \node[draw=black!55, fill=white, rounded corners=3pt, inner sep=3.5pt] (c22) at (5.05,2.35) {$(2,2):\mathsf{Cat}_2$};

  \node[draw=teal!65!black, line width=0.8pt, fill=white, rounded corners=3pt, inner sep=3.5pt] (ci0) at (0.55,3.45) {$(\infty,0):\mathsf{An}$};
  \node[draw=red!62!black, line width=0.85pt, fill=white, rounded corners=3pt, inner sep=3.5pt] (ci1) at (2.85,3.45) {$(\infty,1):\mathsf{Cat}$};
  \node[draw=black!55, fill=white, rounded corners=3pt, inner sep=3.5pt] (ci2) at (5.05,3.45) {$(\infty,2)\text{-}\mathsf{Cat}$};

  \draw[->, black!55] (c00) -- (c10);
  \draw[->, black!55] (c10) -- (c20);
  \draw[->, dashed, teal!65!black] (c20) -- (ci0);
  \draw[->, black!55] (c10) -- (c11);
  \draw[->, black!55] (c11) -- (c21);
  \draw[->, dashed, red!62!black] (c21) -- (ci1);
  \draw[->, black!55] (c20) -- (c21);
  \draw[->, black!55] (c21) -- (c22);
  \draw[->, dashed, black!55] (c22) -- (ci2);
  \draw[->, teal!65!black] (ci0) -- (ci1);
  \draw[->, black!55] (ci1) -- (ci2);
\end{tikzpicture}
```

```tikz fig-pb
\begin{tikzcd}[column sep=2.1em,row sep=2.4em]
* \arrow[r] \arrow[d] & * \arrow[d] & {} & G \arrow[r] \arrow[d] \arrow[dr,phantom,"\theta" description] & * \arrow[d] \\
* \arrow[r] & \mathbf{B}G & {} & * \arrow[r] & \mathbf{B}G
\end{tikzcd}
```
