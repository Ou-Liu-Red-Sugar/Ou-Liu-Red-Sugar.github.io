+++
order = 36
catalog_order = 89
related = ["-n-k-category", "category", "ordinary-category", "natural-transformation", "homotopy-coherent", "anima"]
glossary = ["I:higher category"]
tags = ["GHKM"]
keywords = ["高阶范畴论", "higher category theory", "弱 2-范畴", "bicategory"]

[[references]]
author = "Tom Leinster"
title = "Basic Bicategories"
url = "https://arxiv.org/pdf/math/9810017"
lang = "en"
locators = [{page = 9, locator = "§2.3, The Coherence Theorem"}]

[[references]]
author = "S. Kallel and D. Sjerve"
title = "On Brace Products and the Structure of Fibrations with Section"
url = "https://ncatlab.org/nlab/files/KallelSjerv99.pdf"
lang = "en"
locators = [{page = 12, locator = "Remark 4.4"}, {page = 13, locator = "Hopf invariant of the Whitehead square"}]

[[references]]
author = "Carlos Simpson"
title = "Homotopy types of strict 3-groupoids"
url = "https://arxiv.org/pdf/math/9810059"
lang = "en"
locators = [{page = 1, locator = "Introduction"}, {page = 13, locator = "Definition 3.1"}, {page = 16, locator = "Proposition 5.1"}, {page = 17, locator = "Proposition 5.3"}]

[[references]]
author = "Allen Hatcher"
title = "Algebraic Topology"
url = "https://pi.math.cornell.edu/~hatcher/AT/AT.pdf"
lang = "en"
locators = [{page = 483, locator = "p. 474, Whitehead products"}]
+++

# 高阶范畴

在**高阶范畴**中，对象之间有态射，平行的态射之间还可以有态射。例如，把经典范畴看作对象，函子看作 $1$-态射。两个函子 $F,G\colon\mathcal C\to\mathcal D$ 的起点都是 $\mathcal C$，终点都是 $\mathcal D$，所以它们彼此平行。从 $F$ 到 $G$ 的[[natural-transformation|自然变换]]就是 $2$-态射。

终范畴 $\mathbb{1}$ 只有一个对象 $*$ 和它的恒等态射。从 $\mathbb{1}$ 到 $[1]=(0\to1)$ 恰有两个函子 $F_0,F_1$，分别把 $*$ 送到 $0$ 和 $1$。态射 $0\to1$ 给出自然变换 $\eta\colon F_0\Rightarrow F_1$。

![两个函子从终范畴映到区间范畴，η 从 F₀ 指向 F₁。](#fig-1)
*自然变换 $\eta$ 只有一个分量，即 $\eta_*\colon 0\to1$。*

由于 $[1]$ 中没有从 $1$ 到 $0$ 的态射，$\eta$ 不可逆。若只保留自然同构，两个函子都还在，$\eta$ 却不再是它们之间的 $2$-态射。

这两种做法都考虑了 $2$-态射，区别在于是否要求每个 $2$-态射都可逆。还可以再问，平行的 $2$-态射之间能否有 $3$-态射？常用的记号 $(n,k)$ 就把维数和可逆性这两个问题分开了。

## 定义

**高阶范畴**是允许有高维态射的各类范畴的统称。把对象看作 $0$-态射，对象之间的态射看作 $1$-态射。对 $m\ge2$，若两条 $(m-1)$-态射的起点相同、终点也相同，就称它们平行。平行的 $(m-1)$-态射之间还可以有 $m$-态射。各维都有恒等态射和复合，结合律、单位律和互换律在[[homotopy-coherent|同伦相容]]的意义下成立。

设 $0\le k\le n\le\infty$。若高阶范畴 $\mathcal C$ 满足以下两个条件，就称它为 **$(n,k)$-范畴**。

1. **截断.** 若 $n$ 有限，固定两条平行的 $n$-态射。它们之间的 $(n+1)$-态射连同更高维的同伦构成的生象或为空，或可缩。这里把任意两个对象都看作平行的 $0$-态射。若 $n=\infty$，就没有截断条件。

2. **可逆性.** 当 $1\le m\le k$ 时，允许有不可逆的 $m$-态射。只有当 $m>k$ 时，才要求每个 $m$-态射都可逆。这里按高阶意义理解可逆性。把态射和它的逆按两种次序复合，所得的复合只需分别与相应的恒等态射等价。

## 例子

**低维情形.** 当 $k=0$ 时，所有正维态射都可逆。沿下图最左边一列向上看，$(0,0)$-范畴是集合，$(1,0)$-范畴是经典群胚。一般地，$(n,0)$-范畴是 $n$-截断生象。去掉截断条件，$(\infty,0)$-范畴就是任意生象。若沿 $n=1$ 这一行向右看，允许 $1$-态射不可逆，就从经典群胚过渡到经典范畴。

![纵坐标是截断维数 n，横坐标 k 是允许不可逆态射的最高维数。](#fig-2)
*每格列出相应的 $(n,k)$-范畴所组成的范畴。例如，左下角的 $\mathsf{Set}$ 表示每个集合都是 $(0,0)$-范畴。向上放宽截断条件，向右放宽可逆性要求。*

**小经典范畴构成的 $(2,2)$-范畴.** 以小经典范畴为对象，函子为 $1$-态射，所有自然变换为 $2$-态射，就得到一个 $(2,2)$-范畴。把开头的 $[1]$ 换成任意小经典范畴 $\mathcal C$。两个函子 $F_x,F_y\colon\mathbb{1}\to\mathcal C$ 分别选出对象 $x,y$，从 $F_x$ 到 $F_y$ 的自然变换由它在 $*$ 处的分量决定，因而有
$$
\operatorname{Hom}_{\operatorname{Fun}(\mathbb{1},\mathcal C)}(F_x,F_y)\cong\operatorname{Hom}_{\mathcal C}(x,y).
$$
这样，$\mathcal C$ 中从 $x$ 到 $y$ 的 $1$-态射就给出了从 $F_x$ 到 $F_y$ 的 $2$-态射。若在所有函子之间只保留自然同构，就得到 $(2,1)$-范畴。这时从 $F_x$ 到 $F_y$ 的 $2$-态射只对应于同构 $x\to y$。开头的 $0\to1$ 不可逆，所以它给出的 $\eta$ 不在其中。

**群胚的拉回.** 设 $G$ 是非平凡群，$\mathbf BG$ 是相应的单对象群胚。把从终群胚 $*$ 到 $\mathbf BG$ 的唯一函子沿自身拉回。下图每个方块中，从左上角到右下角都有两个复合函子。要求它们相等，和指定它们之间的自然同构，所得的拉回有什么区别？

![两个方块的右下角都是 BG。左图严格交换，左上角是一点。右图有指定的自然同构，左上角为离散群胚 G。](#fig-pb)
*左图在群胚和函子组成的经典范畴中作严格拉回。右图在以自然同构为 $2$-态射的 $(2,1)$-范畴中作 $2$-拉回。自然同构 $\theta$ 在 $g\in G$ 处的分量就是 $g$。*

左图中只有一对对象 $(*,*)$ 可选，二者的像都是 $\mathbf BG$ 中唯一的对象。右图还要指定这两个像之间的同构，也就是选取一个自同构 $g\in G$。因此右图的拉回以三元组 $(*,*,g)$ 为对象。由于两个终群胚中都只有恒等态射，从 $(*,*,g)$ 到 $(*,*,g')$ 有态射当且仅当 $g=g'$，此时也只有恒等态射。这样得到的正是离散群胚 $G$。

## 性质

**互换律.** 下图左列的三个函子从 $X$ 到 $Y$，右列的三个函子从 $Y$ 到 $Z$。左列的自然变换 $\alpha,\beta$ 共用中间的函子 $g$，可以纵向复合，得到 $\beta\circ\alpha\colon f\Rightarrow h$。左右两列共用中间的范畴 $Y$，所以上排的 $\alpha,\alpha'$ 可以横向复合，得到 $\alpha'\ast\alpha\colon f'f\Rightarrow g'g$。

![左列从 f 经 g 到 h，右列从 f′ 经 g′ 到 h′。两列各有上下两个自然变换。](#fig-interchange)
*无论先按列纵向复合，还是先按行横向复合，最后都得到从 $f'f$ 到 $h'h$ 的自然变换。*

在小经典范畴、函子和自然变换组成的严格 $2$-范畴中，这两种次序得到的自然变换相等。这个等式称为互换律，写作
$$
\begin{aligned}
&(\beta'\circ\alpha')\ast(\beta\circ\alpha)\\
&\qquad=(\beta'\ast\beta)\circ(\alpha'\ast\alpha).
\end{aligned}
$$

这个等式来自横向复合的函子性。在一般的弱高阶范畴中，可以用相容的可逆 $3$-态射来比较这两种复合。

**映射对象.** 固定经典范畴 $X,Y$，从 $X$ 到 $Y$ 的函子就成了函子范畴的对象，自然变换成了其中的态射。一般地，在 $(n,k)$-范畴 $\mathcal C$ 中固定两个对象 $X,Y$，从 $X$ 到 $Y$ 的 $1$-态射成为映射对象中的对象，它们之间的 $2$-态射成为其中的 $1$-态射，依此类推。这样一来，各维都降低一维。约定 $\infty-1=\infty$，则当 $k\ge1$ 时有
$$
\operatorname{Map}_{\mathcal C}(X,Y)\in(n-1,k-1)\text{-}\mathsf{Cat}.
$$
特别地，$(\infty,1)$-范畴的映射对象是生象。

**群胚核与同伦范畴.** 在 $(\infty,1)$-范畴 $\mathcal C$ 中保留所有对象、对象之间的等价和等价之间的全部同伦，得到[[core|群胚核]] $\mathcal C^\simeq$。若保留所有对象，将每个映射生象中同一路径分支上的态射认作相同，就得到同伦范畴 $\mathrm h\mathcal C$。它的态射集为
$$
\operatorname{Hom}_{\mathrm h\mathcal C}(X,Y)\cong\pi_0\operatorname{Map}_{\mathcal C}(X,Y).
$$

## 关联

**自然变换与自然等价.** 把小经典范畴换成一般的小范畴 $X,Y$，仍可以考虑函子之间的全部自然变换，也可以只保留自然等价。前一种做法给出小范畴组成的 $(\infty,2)$-范畴，其中从 $X$ 到 $Y$ 的映射对象是整个函子范畴 $\operatorname{Fun}(X,Y)$。后一种做法给出本站记作 $\mathsf{Cat}$ 的 $(\infty,1)$-范畴，其中的映射生象是函子范畴的群胚核，即
$$
\operatorname{Map}_{\mathsf{Cat}}(X,Y)\simeq\operatorname{Fun}(X,Y)^\simeq.
$$

**概形与代数叠.** 概形的点函子取值于集合。若要分类向量丛，单记同构类就看不出一个丛有哪些自同构。比如固定测试概形 $T$ 和 $T$ 上的向量丛 $E$，比较两份 $E$ 时，可选的同构构成自同构群 $\operatorname{Aut}_T(E)$。和群胚的拉回一样，选取哪个同构也会影响结果。因此我们给每个 $T$ 配上 $T$ 上的向量丛及其同构组成的群胚。这样的叠之间有态射，平行态射之间还有自然同构，因而可以用 $(2,1)$-范畴来描述。

## 补充

### 严格化与球面的 $3$-型

**严格化的限制.** 严格 $2$-范畴的结合律、单位律和互换律都以等式成立。在弱 $2$-范畴（bicategory）中，互换律仍是等式，但横向复合的结合律和单位律可以由相容的自然同构给出。每个弱 $2$-范畴都双等价于某个严格 $2$-范畴。

到了第三维，即使只考虑群胚，这样的严格化也未必可行。这里的严格 $3$-群胚要求结合律、单位律和互换律严格成立，仍允许弱逆。取满足 Simpson 定义 3.1 的实现函子，记某个严格 $3$-群胚的实现为 $X$。假设 $X$ 单连通且 $\pi_2X\cong\mathbb Z$。由 Simpson 命题 5.3，同伦范畴中存在映射
$$
u\colon X\longrightarrow K(\pi_3X,3)
$$
使得 $u$ 在 $\pi_3$ 上诱导同构。我们用 Whitehead 平方的自然性从这个结论推出对 $X$ 的限制。把右边的生象简记为 $K$，令 $w(a)=[a,a]$，就有下列集合的交换图。

![上排从 X 的二阶同伦群映到零群。下排是三阶同伦群之间的同构。两条竖直映射取 Whitehead 平方。](#fig-whitehead)
*因为 $\pi_2K=0$，从左上角经右上角到右下角的复合为零。*

对任意 $a\in\pi_2X$，由交换性得到 $u_*[a,a]=[u_*a,u_*a]=0$。下排的 $u_*$ 是同构，所以 $[a,a]=0$。

球面 $S^2$ 上却有非零的 Whitehead 平方。记恒等映射的同伦类为 $\iota_2$，则
$$
[\iota_2,\iota_2]=\pm 2\eta\ne 0\in\pi_3(S^2)\cong\mathbb Z,
$$
其中 $\eta$ 是 Hopf 映射 $S^3\to S^2$ 的同伦类。截断映射 $S^2\to\tau_{\le3}S^2$ 在 $\pi_2$ 和 $\pi_3$ 上都诱导同构，所以这个平方在截断后仍然非零。由于 $\tau_{\le3}S^2$ 也单连通且二阶同伦群同构于 $\mathbb Z$，它不可能是上述实现函子下严格 $3$-群胚的实现。

# higher category

In a **higher category**, there can be morphisms between parallel morphisms as well as between objects. For example, take ordinary categories as objects and functors as $1$-morphisms. Two functors $F,G\colon\mathcal C\to\mathcal D$ are parallel because they have the same domain and codomain. A [[natural-transformation|natural transformation]] from $F$ to $G$ is then a $2$-morphism.

Consider the terminal category $\mathbb{1}$, with one object $*$ and only its identity morphism. There are two functors $F_0,F_1$ from $\mathbb{1}$ to $[1]=(0\to1)$, taking $*$ to $0$ and $1$, respectively. The morphism $0\to1$ defines a natural transformation $\eta\colon F_0\Rightarrow F_1$.

![Two functors go from the terminal category to the interval category. The transformation η goes from F₀ to F₁.](#fig-1)
*The only component of $\eta$ is $\eta_*\colon 0\to1$.*

There is no morphism $1\to0$ in $[1]$, so $\eta$ is not invertible. If we keep only natural isomorphisms, both functors remain, but $\eta$ is no longer a $2$-morphism between them.

Both choices allow $2$-morphisms. They differ in whether every $2$-morphism must be invertible. We can also ask whether there can be $3$-morphisms between parallel $2$-morphisms. The notation $(n,k)$ separates these questions of dimension and invertibility.

## Definition

The term **higher category** covers several kinds of categories with higher morphisms. Objects count as $0$-morphisms, and morphisms between objects as $1$-morphisms. For $m\ge 2$, two $(m-1)$-morphisms are parallel if they have the same source and target. There can be $m$-morphisms between them. Each dimension has identities and compositions. The laws of associativity, units and interchange hold with all [[homotopy-coherent|higher coherences]].

For $0\le k\le n\le\infty$, an **$(n,k)$-category** is a higher category satisfying the following conditions.

1. **Truncation.** For finite $n$, fix two parallel $n$-morphisms. The $(n+1)$-morphisms between them, together with all higher homotopies, form an anima that is empty or contractible. Any two objects count as parallel $0$-morphisms. For $n=\infty$ there is no truncation condition.

2. **Invertibility.** Morphisms in positive dimensions up to and including $k$ may be noninvertible. All morphisms in dimensions greater than $k$ must be invertible. The two composites of a morphism with its inverse need only agree with the corresponding identities up to higher equivalence.

## Examples

**Low dimensions.** When $k=0$, all positive-dimensional morphisms are invertible. Moving up the leftmost column of the diagram, we find sets at $(0,0)$ and ordinary groupoids at $(1,0)$. In general, an $(n,0)$-category is an $n$-truncated anima. Dropping the truncation condition gives arbitrary animae. Moving right along the row $n=1$ allows noninvertible $1$-morphisms, taking us from ordinary groupoids to ordinary categories.

![The vertical coordinate n controls truncation. The horizontal coordinate k is the highest dimension in which morphisms may be noninvertible.](#fig-2)
*Each box names a category of $(n,k)$-categories. For instance, the objects of $\mathsf{Set}$ in the lower left are $(0,0)$-categories. Moving up relaxes the truncation condition. Moving right relaxes the invertibility condition.*

**The $(2,2)$-category of small ordinary categories.** Take small ordinary categories as objects, functors as $1$-morphisms and all natural transformations as $2$-morphisms. Replace $[1]$ in the opening example by an arbitrary small ordinary category $\mathcal C$. Two functors $F_x,F_y\colon\mathbb{1}\to\mathcal C$ pick out objects $x,y$ of $\mathcal C$. A natural transformation from $F_x$ to $F_y$ is determined by its component at $*$, so
$$
\operatorname{Hom}_{\operatorname{Fun}(\mathbb{1},\mathcal C)}(F_x,F_y)\cong\operatorname{Hom}_{\mathcal C}(x,y).
$$
Thus a $1$-morphism $x\to y$ in $\mathcal C$ gives a $2$-morphism from $F_x$ to $F_y$. If we keep only natural isomorphisms between functors, we get a $(2,1)$-category. The remaining $2$-morphisms from $F_x$ to $F_y$ correspond precisely to isomorphisms $x\to y$. This excludes $\eta$ in the opening example because $0\to1$ is not invertible.

**Pullbacks of groupoids.** Let $G$ be a nontrivial group and $\mathbf BG$ its one-object groupoid. Pull back the unique functor $*\to\mathbf BG$ from the terminal groupoid along itself. In each square below there are two composite functors from the top left to the bottom right. What changes if we specify a natural isomorphism between them instead of requiring them to be equal?

![Both squares end at BG. Strict commutation gives a point at top left. A specified natural isomorphism gives the discrete groupoid G.](#fig-pb)
*On the left we take the strict pullback in the ordinary category of groupoids and functors. On the right we take the $2$-pullback in the $(2,1)$-category of groupoids, functors and natural isomorphisms. The component of $\theta$ at $g\in G$ is $g$ itself.*

On the left, the only pair of objects is $(*,*)$, and both map to the unique object of $\mathbf BG$. On the right, we must also choose an isomorphism between their images, that is, an automorphism $g\in G$. The objects of this pullback are therefore triples $(*,*,g)$. Since both terminal groupoids have only identity morphisms, a morphism from $(*,*,g)$ to $(*,*,g')$ exists precisely when $g=g'$, and then it is the identity. The pullback is the discrete groupoid $G$.

## Properties

**Interchange.** The three functors in the left column go from $X$ to $Y$, and those on the right go from $Y$ to $Z$. The natural transformations $\alpha$ and $\beta$ share the middle functor $g$, so we can compose them vertically to get $\beta\circ\alpha\colon f\Rightarrow h$. The two columns share the middle category $Y$, so we can compose $\alpha$ and $\alpha'$ horizontally to get $\alpha'\ast\alpha\colon f'f\Rightarrow g'g$.

![On the left the natural transformations run from f through g to h. On the right they run from f′ through g′ to h′.](#fig-interchange)
*Whether we compose down the columns first or across the rows first, we obtain a natural transformation from $f'f$ to $h'h$.*

In the strict $2$-category of small ordinary categories, functors and natural transformations, both orders of composition give the same natural transformation. We express this interchange law as
$$
\begin{aligned}
&(\beta'\circ\alpha')\ast(\beta\circ\alpha)\\
&\qquad=(\beta'\ast\beta)\circ(\alpha'\ast\alpha).
\end{aligned}
$$

This equality follows from the functoriality of horizontal composition. In a general weak higher category, a coherent invertible $3$-morphism can compare the two composites.

**Mapping objects.** Fix two ordinary categories $X,Y$. The functors from $X$ to $Y$ are the objects of the functor category, and natural transformations are its morphisms. More generally, fix objects $X,Y$ of an $(n,k)$-category $\mathcal C$. The $1$-morphisms from $X$ to $Y$ become objects of the mapping object, the $2$-morphisms between them become its $1$-morphisms, and so on. Each dimension drops by one. For $k\ge1$, with the convention $\infty-1=\infty$, we have
$$
\operatorname{Map}_{\mathcal C}(X,Y)\in(n-1,k-1)\text{-}\mathsf{Cat}.
$$
In particular, the mapping objects of an $(\infty,1)$-category are animae.

**Core and homotopy category.** In an $(\infty,1)$-category $\mathcal C$, keeping all objects, the equivalences between them and all homotopies between equivalences gives the [[core|core]] $\mathcal C^\simeq$. To form the homotopy category $\mathrm h\mathcal C$, keep all objects and identify morphisms in the same path component of each mapping anima. Its morphism sets are
$$
\operatorname{Hom}_{\mathrm h\mathcal C}(X,Y)\cong\pi_0\operatorname{Map}_{\mathcal C}(X,Y).
$$

## Connections

**Natural transformations and natural equivalences.** For arbitrary small categories $X,Y$, we can again consider all natural transformations between functors or keep only natural equivalences. In the first case we get the $(\infty,2)$-category of small categories, with the entire functor category $\operatorname{Fun}(X,Y)$ as its mapping object from $X$ to $Y$. In the second case we get the $(\infty,1)$-category denoted here by $\mathsf{Cat}$. Its mapping anima is the core of the functor category, so
$$
\operatorname{Map}_{\mathsf{Cat}}(X,Y)\simeq\operatorname{Fun}(X,Y)^\simeq.
$$

**Schemes and algebraic stacks.** The functor of points of a scheme takes values in sets. Classifying vector bundles by their isomorphism classes alone would discard their automorphisms. Fix a test scheme $T$ and a vector bundle $E$ on $T$. The isomorphisms between two copies of $E$ form the automorphism group $\operatorname{Aut}_T(E)$. As in the pullback of groupoids, the choice of isomorphism matters. We therefore assign to each $T$ the groupoid of vector bundles on $T$ and their isomorphisms. Stacks of this kind, morphisms between them and natural isomorphisms between parallel morphisms form a $(2,1)$-category.

## Supplements

### Strictification and the 3-type of a sphere

**Limits of strictification.** In a strict $2$-category the laws of associativity, units and interchange hold as equalities. In a bicategory, interchange is still an equality, but horizontal composition need only be associative and unital up to coherent natural isomorphisms. Every bicategory is biequivalent to a strict $2$-category.

In dimension three, strictification can fail even for groupoids. Here a strict $3$-groupoid satisfies the laws of associativity, units and interchange strictly, but inverses may be weak. Fix a realization functor satisfying Simpson’s Definition 3.1 and let $X$ be the realization of a strict $3$-groupoid. Suppose $X$ is simply connected and $\pi_2X\cong\mathbb Z$. By Simpson’s Proposition 5.3, there is a map
$$
u\colon X\longrightarrow K(\pi_3X,3)
$$
in the homotopy category that induces an isomorphism on $\pi_3$. We now use naturality of the Whitehead square to deduce a restriction on $X$. Write $K$ for the target of $u$ and put $w(a)=[a,a]$. The following square of sets commutes.

![The upper right group is zero. The bottom map is an isomorphism of third homotopy groups. The vertical maps take Whitehead squares.](#fig-whitehead)
*Since $\pi_2K=0$, the composite across the top and down the right is zero.*

For every $a\in\pi_2X$, commutativity gives $u_*[a,a]=[u_*a,u_*a]=0$. Since the bottom map is an isomorphism, $[a,a]=0$.

On the sphere $S^2$, the identity class $\iota_2$ has nonzero Whitehead square
$$
[\iota_2,\iota_2]=\pm 2\eta\ne 0\in\pi_3(S^2)\cong\mathbb Z,
$$
where $\eta$ is the class of the Hopf map $S^3\to S^2$. The truncation map $S^2\to\tau_{\le3}S^2$ induces isomorphisms on $\pi_2$ and $\pi_3$, so this square remains nonzero after truncation. Since $\tau_{\le3}S^2$ is simply connected with second homotopy group $\mathbb Z$, it cannot be the realization of a strict $3$-groupoid under such a functor.

# 图源 / Figure sources

```tikz fig-whitehead
\begin{tikzcd}[column sep=3.4em,row sep=2.5em]
\pi_2 X \arrow[r,"u_*"]\arrow[d,"w"'] & \pi_2 K=0 \arrow[d,"w"]\\
\pi_3 X \arrow[r,"u_*","\sim"'] & \pi_3 K
\end{tikzcd}
```

```tikz fig-1
\begin{tikzcd}[column sep=4.7em]
\mathbb{1} \arrow[r, bend left=39, "F_0", ""{name=U, below}] \arrow[r, bend right=39, "F_1"', ""{name=D, above}]
& {[1]}\arrow[Rightarrow, from=U, to=D, "\eta"]
\end{tikzcd}
```

```tikz fig-interchange
\begin{tikzpicture}[>=Latex]
  \node (X) at (0,0) {$X$};
  \node (Y) at (3.35,0) {$Y$};
  \node (Z) at (6.7,0) {$Z$};
  \foreach \A/\B/\F/\G/\H/\a/\b/\u in {X/Y/f/g/h/\alpha/\beta/1.675,Y/Z/{f'}/{g'}/{h'}/{\alpha'}/{\beta'}/5.025}{
    \draw[->] (\A) .. controls +(.95,1.7) and +(-.95,1.7) .. node[above] {$\F$} (\B);
    \draw[->] (\A) -- node[above,pos=.20,fill=white,inner sep=1pt] {$\G$} (\B);
    \draw[->] (\A) .. controls +(.95,-1.7) and +(-.95,-1.7) .. node[below] {$\H$} (\B);
    \draw[double, -Implies, teal!70!black] (\u,1.18) -- node[right] {$\a$} (\u,.11);
    \draw[double, -Implies, teal!70!black] (\u,-.11) -- node[right] {$\b$} (\u,-1.18);
  }
\end{tikzpicture}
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
* \arrow[r] \arrow[d] & * \arrow[d] & {} & G \arrow[r] \arrow[d] \arrow[dr,phantom,"\Downarrow\!\theta" description] & * \arrow[d] \\
* \arrow[r] & \mathbf{B}G & {} & * \arrow[r] & \mathbf{B}G
\end{tikzcd}
```
