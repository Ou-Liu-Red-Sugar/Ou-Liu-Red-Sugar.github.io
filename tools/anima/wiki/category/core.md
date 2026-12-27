+++
order = 27
catalog_order = 35
keywords = ["core (categories)"]
related = ["category", "anima", "complete-segal-anima", "ordinary-category", "geometric-realization-simplicial", "kernel"]
aliases = ["群胚核", "最大子群胚", "groupoid core", "maximal subgroupoid"]
tags = ["G5LZ"]
glossary = ["I:core"]

[[references]]
author = "Animarium"
title = "Stable Homotopy Theory and Higher Algebra"
url = "https://animarium.org/stable-homotopy-higher-algebra/section/introduction-to-infinity-categories/composition-commutative-diagrams-and-animae/index.html"
lang = "en"
locators = [{locator = "§1.4, Axiom F and Exercises 1.4.10–1.4.11"}]

[[references]]
author = "Animarium"
title = "Stable Homotopy Theory and Higher Algebra"
url = "https://animarium.org/stable-homotopy-higher-algebra/section/complete-segal-animae/associated-categories-and-univalent-completion/index.html"
lang = "en"
locators = [{locator = "§25.2, Theorem 25.2.5"}]

[[references]]
author = "Allen Hatcher"
title = "Algebraic Topology"
url = "https://pi.math.cornell.edu/~hatcher/AT/AT.pdf"
lang = "en"
locators = [{locator = "§1.3, Classification of n-sheeted covering spaces", page = 79}]

[[references]]
author = "The Stacks Project Authors"
title = "Descent"
url = "https://stacks.math.columbia.edu/tag/023R"
lang = "en"
locators = [{locator = "Proposition 35.5.2"}]

[[references]]
author = "The Stacks Project Authors"
title = "Descent of finiteness properties of modules"
url = "https://stacks.math.columbia.edu/tag/05AY"
lang = "en"
locators = [{locator = "Lemma 35.7.6"}]
+++

# 核（范畴论）

取**群胚核**是将范畴变为[[anima|生象]]的一种方式。若用[[complete-segal-anima|完备 Segal 生象]] $X_\bullet$ 表示范畴 $\mathcal C$，取群胚核就是把 $X_\bullet$ 投影到第零层。
$$
\mathcal C \longmapsto X_\bullet \longmapsto X_0 \simeq \mathcal C^\simeq.
$$

$X_0$ 中的点表示对象，$X_1$ 中的点表示态射。只取第零层，为什么还能看出对象之间的等价？

第零层 $X_0$ 本身是生象，两点之间还可以有路径。由 Rezk 完备条件，$X_0$ 中从 $x$ 到 $y$ 的路径恰好对应于 $\mathcal C$ 中从 $x$ 到 $y$ 的等价。取 $y=x$，以 $x$ 为基点的环路就对应于 $x$ 的自同构。

例如，有限集范畴中的二元集 $S$ 恰有两个自同构，一个是恒等置换，另一个是对换。因此在这个范畴的群胚核中，以 $S$ 为基点的环路恰有两个同伦类。

## 定义

[[category|范畴]] $\mathcal C$ 的**核**（core）也称**群胚核**，记作 $\mathcal C^\simeq$。它由 $\mathcal C$ 中的所有对象、对象间的等价以及等价之间的全部高阶同伦组成。由于子群胚中的态射都必须可逆，$\mathcal C^\simeq$ 是 $\mathcal C$ 的最大子群胚。

把 $\mathcal C^\simeq$ 看成生象。对任意对象 $x,y\in\mathcal C$，从 $x$ 到 $y$ 的路径生象为
$$
\operatorname{Map}_{\mathcal C^\simeq}(x,y)
\simeq\operatorname{Eq}_{\mathcal C}(x,y).
$$
这里 $\operatorname{Eq}_{\mathcal C}(x,y)$ 是 $\operatorname{Map}_{\mathcal C}(x,y)$ 中由等价组成的路径分支之并。

## 例子

**经典范畴.** 若 $\mathcal C$ 是[[ordinary-category|经典范畴]]，它的映射生象是静止的，等价就是同构。此时 $\mathcal C^\simeq$ 是全体对象和同构组成的群胚。取 $\pi_0(\mathcal C^\simeq)$ 才得到同构类的集合。

**有限集.** 在有限集范畴的核 $\mathsf{FinSet}^\simeq$ 中，两个有限集属于同一路径分支当且仅当它们有同样多的元素。在由 $n$ 元集组成的分支中，选取 $S_n=\{1,\ldots,n\}$ 作代表。只保留 $S_n$ 和它的全部置换，就得到与这个分支等价的单对象群胚，也就是对称群 $\Sigma_n$ 的[[classifying-space|分类空间]] $B\Sigma_n$。于是
$$
\mathsf{FinSet}^\simeq\;\simeq\;\bigsqcup_{n\ge 0} B\Sigma_n.
$$

![图中画出一元集、二元集和三元集所在的三个路径分支。取路径分支集后，每个分支对应一个点。](#fig-1)
*图中只画出一条环路，即二元集上的对换。取 $\pi_0$ 后，对换和恒等映射都对应于点 $2$ 处的常值路径。*

**圆周上的覆叠.** 要看这个对换有什么用，可以比较圆周上的两个二叶[[covering-space|覆叠]]。一个是平凡覆叠 $S^1\times\{a,b\}\to S^1$，另一个是平方映射 $z\mapsto z^2$。在这两个覆叠中，我们都把 $1$ 上方的两点记作 $a,b$。对平方映射来说，它们分别是 $1,-1$。现在分别从 $a$ 和 $b$ 出发，提升环路 $\gamma(t)=e^{2\pi it}$。

![左图两条提升各自回到起点。右图从 a 出发的提升到达 b，从 b 出发的提升到达 a。](#fig-cover)
*每幅图的两列都表示 $1$ 上方的纤维，分别标出提升的起点和终点。左图给出恒等置换，右图给出对换。*

在平方映射下，从 $a,b$ 出发的提升分别为 $e^{\pi it}$ 和 $-e^{\pi it}$，终点恰好是 $b,a$。平凡覆叠中每条提升都回到起点，换一种编号也一样。因此这两个覆叠不同构。

一般地，给定圆周上的 $n$ 叶覆叠，先给 $1$ 上方的 $n$ 个点编号。从第 $i$ 个点出发提升 $\gamma$，将终点的编号记作 $\sigma(i)$，就得到置换 $\sigma\in\Sigma_n$。反过来，取 $n$ 份闭区间 $[0,1]$，把第 $i$ 份的右端粘到第 $\sigma(i)$ 份的左端，再把每个区间按 $\gamma$ 映到圆周，就能还原这个覆叠。

改变编号会把 $\sigma$ 换成共轭置换。因此，圆周上 $n$ 叶覆叠的同构类对应于 $\Sigma_n$ 中的共轭类。把 $1\in\mathbb Z$ 送到 $\sigma$，得到群同态 $\mathbb Z\to\Sigma_n$。由于 $S^1\simeq B\mathbb Z$，这个同态给出分类映射 $c\colon S^1\to B\Sigma_n$。两个置换共轭当且仅当相应的分类映射自由同伦。

回到图中的两个二叶覆叠。若只取路径分支集，两者的分类映射就给出同一个复合
$$
S^1\xrightarrow{c} B\Sigma_2\hookrightarrow\mathsf{FinSet}^\simeq
\longrightarrow\pi_0(\mathsf{FinSet}^\simeq)\cong\mathbb N.
$$
它恒取值 $2$，只记下了纤维中的点数。

## 性质

**泛性质.** 记 $\iota\colon\mathsf{An}\hookrightarrow\mathsf{Cat}$ 为包含函子。给定生象 $K$，函子 $F\colon\iota K\to\mathcal C$ 把每条路径都送到等价，因而经由 $\mathcal C^\simeq$ 分解。

![从生象 K 到范畴 C 的函子 F 经由群胚核分解。虚线是由 F 确定的函子。](#fig-2)

固定 $F$ 后，所有这样的分解连同使三角形交换的自然等价构成可缩的生象。换言之，与包含函子 $\varepsilon_{\mathcal C}$ 复合给出自然等价
$$
\operatorname{Map}_{\mathsf{An}}(K,\mathcal C^\simeq)\xrightarrow{\sim}\operatorname{Map}_{\mathsf{Cat}}(\iota K,\mathcal C).
$$
因此取核是 $\iota$ 的右伴随。

**取核保持小极限.** 作为右伴随，$(-)^\simeq\colon\mathsf{Cat}\to\mathsf{An}$ 保持小极限，包括积、纤维积与余单纯对象的整体化。对以小范畴 $I$ 为指标的图表，有
$$
\left(\lim_{i\in I}\mathcal C_i\right)^{\!\simeq}\;\xrightarrow{\;\sim\;}\;\lim_{i\in I}\left(\mathcal C_i^\simeq\right).
$$

**群胚化.** 包含函子 $\iota$ 还有左伴随，称为群胚化。它把 $\mathcal C$ 中的所有态射形式地变为可逆态射，得到 $|\mathcal C|\coloneqq\mathcal C[\mathcal C^{-1}]$。于是
$$
|\cdot|\dashv\iota\dashv(-)^\simeq.
$$
例如，范畴 $[1]$ 有两个对象 $0,1$，只有一条非恒等态射 $f\colon 0\to 1$。取核只剩下两个点和各自的恒等态射。作群胚化时，$f$ 成为连接这两点的路径，所得的生象可缩。

**取核未必保持推出.** 取核保持拉回。若把拉回换成推出，结果会怎样？我们从 $[1]$ 出发，分别作两种构造。给 $f$ 自由添加左逆 $r$，得到经典范畴 $A$。若只给 $f$ 自由添加右逆 $s$，则得到经典范畴 $B$。

![两图的 f 都从 0 指向 1。A 中 r 是 f 的左逆，B 中 s 是 f 的右逆。](#fig-inverses)

记两个包含函子为 $u\colon[1]\to A$ 和 $v\colon[1]\to B$。沿共同的 $[1]$，在 $\mathsf{Cat}$ 中作推出 $P$。

![两个包含函子 u 和 v 分别映入 A 和 B。推出 P 的两个结构函子分别为 a 和 b。](#fig-3)
*方块给出的自然等价把 $f$ 在 $P$ 中的两个像联系起来。*

先取核，再作推出。在 $A$ 中，用 $rf=1_0$ 化简复合，除恒等态射外只剩下 $f,r,fr$。其中 $fr$ 是幂等态射。要看它与 $1_1$ 不同，可以取单点集到二元集的包含作 $f$，取唯一的反向函数作 $r$。这时 $rf$ 是恒等映射，$fr$ 却是常值函数。可见 $f$ 和 $r$ 互不为逆。幂等态射如果可逆，就一定是恒等态射，所以 $fr$ 也不可逆。因此 $A$ 中只有恒等态射可逆，$B$ 的情形与此对偶。

这样，$[1],A,B$ 的核都是离散二点集，$u,v$ 在核上都诱导等价，所以在生象范畴中作推出仍得到离散二点集。

若先作推出，方块给出自然等价 $\alpha\colon au\simeq bv$。记 $g=au(f)$。在同伦范畴 $\mathrm hP$ 中，$\alpha$ 的两个分量都是同构，下图中的方块交换。

![上排 g 向右。下排 bv(f) 向右，它的右逆 b(s) 向左。竖直同构 α₀ 和 α₁ 分别连接上下两排的起点和终点。](#fig-transport)

$g$ 的左逆是 $r'=a(r)$。要找右逆，从右上角沿 $\alpha_1$ 向下，再沿 $b(s)$ 向左，最后沿 $\alpha_0^{-1}$ 回到左上角。记这个复合为 $s'=\alpha_0^{-1}b(s)\alpha_1$。由方块的交换性，$\alpha_1g=bv(f)\alpha_0$。又因为 $b(s)$ 是 $bv(f)$ 的右逆，所以
$$
\begin{aligned}
\alpha_1gs'&=bv(f)\alpha_0s'\\
&=bv(f)b(s)\alpha_1\\
&=\alpha_1.
\end{aligned}
$$
消去同构 $\alpha_1$，得到 $gs'=1_{au(1)}$，即 $s'$ 是 $g$ 的右逆。这时左逆和右逆相等，因为
$$
r'=r'(gs')=(r'g)s'=s'.
$$
因此 $g$ 在 $\mathrm hP$ 中是同构，在 $P$ 中是等价，也就给出了 $P^\simeq$ 中从 $au(0)$ 到 $au(1)$ 的路径。于是比较映射
$$
A^\simeq\amalg_{[1]^\simeq}B^\simeq\longrightarrow P^\simeq
$$
把左边的两个点送到右边的同一个路径分支中，在 $\pi_0$ 上不单射。

## 关联

**取核与群胚化.** 仍用完备 Segal 生象 $X_\bullet$ 表示范畴 $\mathcal C$。若函子 $F\colon\mathcal C\to\mathcal D$ 由单纯生象之间的映射 $F_\bullet\colon X_\bullet\to Y_\bullet$ 表示，那么投影到第零层所得到的 $F_0\colon X_0\to Y_0$ 就是 $F$ 在群胚核上诱导的映射。

群胚化则要取整个单纯生象的[[geometric-realization-simplicial|几何实现]]。从第零层到几何实现的典范映射 $X_0\to|X_\bullet|$ 在 $\mathsf{Cat}$ 中对应于下图上排的复合。

![上排从群胚核经包含函子进入原范畴，再作群胚化。下排从第零层映到几何实现。](#fig-comparison)
*上排的 $\varepsilon_{\mathcal C}$ 是包含函子，$\eta_{\mathcal C}$ 是群胚化的典范函子。*

再看前面的 $[1]$。下排的映射把两个离散的点映到可缩的生象中。原来的态射 $0\to1$ 在几何实现中给出一条路径，连接这两点的像。

**向量丛的模叠.** 对每个测试概形 $T$，取 $T$ 上有限秩向量丛范畴的群胚核。所得的群胚保留所有向量丛及其间的同构，每个丛的自同构都成为环路。沿概形态射 $T'\to T$ 拉回向量丛，就得到群胚值预层
$$
T\longmapsto\operatorname{Vect}(T)^\simeq.
$$
有限秩向量丛满足 fpqc 下降，因而这个预层是叠。

**核的另一种含义.** 群胚核（core）是对整个范畴取的。代数中也对态射取核（kernel）。例如，模同态 $f\colon M\to N$ 的[[kernel|核]]是 $f^{-1}(0)$。

# core (category theory)

Taking the **core** is one way to turn a category into an [[anima|anima]]. If we represent a category $\mathcal C$ by its [[complete-segal-anima|complete Segal anima]] $X_\bullet$, taking the core amounts to projecting $X_\bullet$ onto degree zero.
$$
\mathcal C \longmapsto X_\bullet \longmapsto X_0 \simeq \mathcal C^\simeq.
$$

The points of $X_0$ represent objects and those of $X_1$ represent morphisms. How can degree zero alone tell us about equivalences between objects?

Degree zero is itself an anima, so there can be paths between its points. By the Rezk completeness condition, paths from $x$ to $y$ in $X_0$ correspond to equivalences from $x$ to $y$ in $\mathcal C$. Taking $y=x$, we see that loops based at $x$ correspond to automorphisms of $x$.

For example, in the [[category|category]] of finite sets, a two-element set $S$ has exactly two automorphisms, the identity and the transposition. Thus in the core of this category there are exactly two based homotopy classes of loops at $S$.

## Definition

The **core** $\mathcal C^\simeq$ of a category $\mathcal C$ retains all objects, all equivalences between them, and all higher homotopies between equivalences. Since every morphism in a subgroupoid must be invertible, the core is the largest subgroupoid of $\mathcal C$.

Regard $\mathcal C^\simeq$ as an anima. For objects $x,y$ of $\mathcal C$, the anima of paths from $x$ to $y$ is
$$
\operatorname{Map}_{\mathcal C^\simeq}(x,y)\simeq\operatorname{Eq}_{\mathcal C}(x,y).
$$
Here $\operatorname{Eq}_{\mathcal C}(x,y)$ is the union of those path components of $\operatorname{Map}_{\mathcal C}(x,y)$ that consist of equivalences.

## Examples

**Ordinary categories.** In an [[ordinary-category|ordinary category]] the mapping animae are discrete and the equivalences are the isomorphisms. Thus $\mathcal C^\simeq$ is the groupoid of all objects and isomorphisms. Passing to $\pi_0(\mathcal C^\simeq)$ gives the set of isomorphism classes.

**Finite sets.** Two finite sets lie in the same path component of $\mathsf{FinSet}^\simeq$ precisely when they have the same cardinality. In the component of sets of size $n$, choose $S_n=\{1,\ldots,n\}$ as a representative. The groupoid with just this object and all its permutations is equivalent to the entire component. It is the [[classifying-space|classifying space]] $B\Sigma_n$ of the symmetric group $\Sigma_n$. Thus
$$
\mathsf{FinSet}^\simeq\;\simeq\;\bigsqcup_{n\ge 0} B\Sigma_n.
$$

![Sets of sizes one, two and three lie in distinct path components. Passing to the set of path components collapses each component to a point.](#fig-1)
*The only loop shown is the transposition of the two elements of $S_2$. Under $\pi_0$, both the transposition and the identity give the constant path at $2$.*

**Covers of the circle.** To see why the transposition matters, compare two double [[covering-space|covers]] of the circle, the trivial cover $S^1\times\{a,b\}\to S^1$ and the squaring map $z\mapsto z^2$. Label the points over $1$ by $a,b$ in both covers. For the squaring map these are $1,-1$, respectively. In each cover, lift the loop $\gamma(t)=e^{2\pi it}$ starting at $a$ and at $b$.

![On the left each lift returns to its starting point. On the right the lift from a ends at b and the lift from b ends at a.](#fig-cover)
*In each diagram the two columns show the starting points and endpoints of the lifts, all in the fiber over $1$. The left diagram gives the identity permutation and the right one gives a transposition.*

For the squaring map, the lifts starting at $a,b$ are $e^{\pi it}$ and $-e^{\pi it}$, respectively. They end at $b$ and $a$. In the trivial cover each lift returns to its starting point, however we label the two points. Thus the covers are not isomorphic.

More generally, given an $n$-sheeted cover of the circle, number the points over $1$. Lift $\gamma$ starting at the point numbered $i$ and let $\sigma(i)$ be the number of its endpoint. This gives a permutation $\sigma\in\Sigma_n$. To reconstruct the cover, take $n$ copies of the unit interval and glue the right endpoint of the $i$th interval to the left endpoint of the $\sigma(i)$th. Map each interval to the circle by $\gamma$.

Renumbering the fiber conjugates $\sigma$. Isomorphism classes of $n$-sheeted covers therefore correspond to conjugacy classes in $\Sigma_n$. Sending $1\in\mathbb Z$ to $\sigma$ defines a homomorphism $\mathbb Z\to\Sigma_n$. Since $S^1\simeq B\mathbb Z$, this homomorphism gives a classifying map $c\colon S^1\to B\Sigma_n$. Two permutations are conjugate exactly when their classifying maps are freely homotopic.

For the two double covers in the diagram, passing to the set of path components gives the same composite
$$
S^1\xrightarrow{c} B\Sigma_2\hookrightarrow\mathsf{FinSet}^\simeq
\longrightarrow\pi_0(\mathsf{FinSet}^\simeq)\cong\mathbb N.
$$
It is constant at $2$, the cardinality of the fiber.

## Properties

**Universal property.** Write $\iota\colon\mathsf{An}\hookrightarrow\mathsf{Cat}$ for the inclusion. A functor $F\colon\iota K\to\mathcal C$ from an anima $K$ sends every path to an equivalence, so it factors through the core.

![A dashed arrow factors the functor F from the anima K through the core of C.](#fig-2)

For fixed $F$, the anima of such factorizations, each equipped with a natural equivalence making the triangle commute, is contractible. Equivalently, composition with the inclusion $\varepsilon_{\mathcal C}$ induces a natural equivalence
$$
\operatorname{Map}_{\mathsf{An}}(K,\mathcal C^\simeq)\xrightarrow{\sim}\operatorname{Map}_{\mathsf{Cat}}(\iota K,\mathcal C).
$$
Taking cores is therefore right adjoint to $\iota$.

**Preservation of small limits.** As a right adjoint, $(-)^\simeq\colon\mathsf{Cat}\to\mathsf{An}$ preserves small limits, including products, pullbacks and totalizations of cosimplicial objects. For a diagram indexed by a small category $I$, we have
$$
\left(\lim_{i\in I}\mathcal C_i\right)^{\!\simeq}\;\xrightarrow{\;\sim\;}\;\lim_{i\in I}\left(\mathcal C_i^\simeq\right).
$$

**Groupoidification.** The inclusion $\iota$ also has a left adjoint, called groupoidification. It formally inverts all morphisms in $\mathcal C$ to give $|\mathcal C|\coloneqq\mathcal C[\mathcal C^{-1}]$. Thus
$$
|\cdot|\dashv\iota\dashv(-)^\simeq.
$$
For example, the category $[1]$ has two objects $0,1$ and just one nonidentity morphism $f\colon 0\to 1$. Its core consists of two discrete points. In its groupoidification, $f$ becomes a path between these points and the resulting anima is contractible.

**Failure to preserve pushouts.** Taking cores preserves pullbacks. What about pushouts? Starting with $[1]$, freely adjoin a left inverse $r$ of $f$ to form the ordinary category $A$. Starting again with $[1]$, freely adjoin a right inverse $s$ of $f$ to form the ordinary category $B$.

![In both categories f goes from 0 to 1. In A the morphism r is a left inverse and in B the morphism s is a right inverse.](#fig-inverses)

Write $u\colon[1]\to A$ and $v\colon[1]\to B$ for the inclusions. Form their pushout $P$ in $\mathsf{Cat}$.

![The inclusions u and v into A and B give a pushout P with structure maps a and b.](#fig-3)
*The natural equivalence in the square relates the two images of $f$ in $P$.*

Take cores first, then form the pushout. In $A$, simplifying composites using $rf=1_0$ leaves only three nonidentity morphisms $f,r,fr$. The endomorphism $fr$ is idempotent. To see that it differs from $1_1$, take $f$ to be the inclusion of a singleton in a two-element set and $r$ the unique map back. Then $rf$ is the identity and $fr$ is constant. Thus $f$ and $r$ are not inverses. An invertible idempotent must be the identity, so $fr$ is not invertible either. Only the identities in $A$ are invertible. The dual argument applies to $B$.

The cores of $[1],A,B$ are all discrete two-point sets. The maps induced by $u,v$ on cores are equivalences, so their pushout in animae is again a discrete two-point set.

Now take the pushout first. Its square comes with a natural equivalence $\alpha\colon au\simeq bv$. Put $g=au(f)$. In the homotopy category $\mathrm hP$, both components of $\alpha$ are isomorphisms, and the following square commutes.

![The top map g and the bottom map bv(f) point to the right. The right inverse b(s) points to the left. The vertical isomorphisms are the components α₀ and α₁ of α.](#fig-transport)

The morphism $g$ has left inverse $r'=a(r)$. To find a right inverse, start in the upper right corner, go down along $\alpha_1$, left along $b(s)$ and back up along $\alpha_0^{-1}$. Write $s'=\alpha_0^{-1}b(s)\alpha_1$ for this composite. The square gives $\alpha_1g=bv(f)\alpha_0$, and $b(s)$ is a right inverse of $bv(f)$. Hence
$$
\begin{aligned}
\alpha_1gs'&=bv(f)\alpha_0s'\\
&=bv(f)b(s)\alpha_1\\
&=\alpha_1.
\end{aligned}
$$
Cancelling the isomorphism $\alpha_1$ gives $gs'=1_{au(1)}$, so $s'$ is a right inverse of $g$. The two inverses agree, since
$$
r'=r'(gs')=(r'g)s'=s'.
$$
Thus $g$ is an isomorphism in $\mathrm hP$ and an equivalence in $P$. It gives a path from $au(0)$ to $au(1)$ in $P^\simeq$. The comparison map
$$
A^\simeq\amalg_{[1]^\simeq}B^\simeq\longrightarrow P^\simeq
$$
therefore sends the two points on the left to the same path component on the right. It fails to be injective on $\pi_0$.

## Connections

**Cores and groupoidification.** Again let $X_\bullet$ be the complete Segal anima representing $\mathcal C$. If a map of simplicial animae $F_\bullet\colon X_\bullet\to Y_\bullet$ represents a functor $F\colon\mathcal C\to\mathcal D$, projecting onto degree zero gives the induced map on cores $F_0\colon X_0\to Y_0$.

Groupoidification takes the [[geometric-realization-simplicial|geometric realization]] of the entire simplicial anima. The canonical map $X_0\to|X_\bullet|$ from degree zero to the realization corresponds to the composite across the top of the following diagram in $\mathsf{Cat}$.

![The top row goes from the core through the category to its groupoidification. The lower row maps degree zero to the geometric realization.](#fig-comparison)
*The functor $\varepsilon_{\mathcal C}$ includes the core, and $\eta_{\mathcal C}$ is the canonical functor to the groupoidification.*

For $[1]$, the bottom map sends two discrete points into a contractible anima. The morphism $0\to1$ gives a path between their images in the realization.

**Moduli of vector bundles.** For each test scheme $T$, take the core of the category of finite-rank vector bundles on $T$. This retains all the bundles and all isomorphisms between them. Every automorphism of a bundle gives a loop. Pullback along morphisms of schemes $T'\to T$ defines a presheaf of groupoids
$$
T\longmapsto\operatorname{Vect}(T)^\simeq.
$$
It is a stack because finite-rank vector bundles satisfy fpqc descent.

**Cores and kernels.** In Chinese, the same word can mean the core of an entire category or the [[kernel|kernel]] of a morphism. For example, the kernel of a module homomorphism $f\colon M\to N$ is $f^{-1}(0)$.

# 图源 / Figure sources

```tikz fig-1
\begin{tikzpicture}[>=stealth,thick]
\foreach \x/\n in {0/1,2.9/2,5.8/3}{
  \node at (\x,1.3) {$B\Sigma_{\n}$};
  \fill[teal!75!black] (\x,0.72) circle(2.1pt);
  \draw[->,densely dashed,thin] (\x,0.56)--(\x,-0.25);
  \fill (\x,-0.4) circle(2.1pt);
  \node[below] at (\x,-0.45) {$\n$};
}
\draw[teal!75!black,->] (2.96,.72) .. controls (4.12,1.35) and (4.12,.09) .. (2.96,.68) node[midway,right,font=\scriptsize] {$(12)$};
\node[anchor=east] at (-0.58,.72) {$\mathsf{FinSet}^{\simeq}$};
\node[anchor=east] at (-0.58,-.4) {$\pi_0$};
\end{tikzpicture}
```

```tikz fig-cover
\begin{tikzpicture}[>=stealth,thick,x=1cm,y=1cm]
\foreach \i/\titletext in {0/{\mathrm{pr}_1},4/{z\mapsto z^2}}{
 \begin{scope}[xshift=\i cm]
 \node at (1.15,1.9) {$\titletext$};
 \foreach \u/\v in {1.1/a,0/b}{
  \fill (0,\u) circle(1.65pt) node[left=1pt] {$\v$};
  \fill (2.3,\u) circle(1.65pt) node[right=1pt] {$\v$};
 }
 \node[below,font=\small] at (0,-.18) {$t=0$};
 \node[below,font=\small] at (2.3,-.18) {$t=1$};
 \end{scope}
}
\draw[->,teal!75!black] (.09,1.1)--(2.21,1.1);
\draw[->,red!65!black,densely dashed] (.09,0)--(2.21,0);
\draw[->,red!65!black,densely dashed] (4.09,.04)--(6.21,1.06);
\draw[->,teal!75!black,preaction={draw=white,line width=3.6pt,-}] (4.09,1.06)--(6.21,.04);
\end{tikzpicture}
```

```tikz fig-2
\begin{tikzcd}[column sep=3.0em, row sep=2.3em]
\iota K \arrow[r, dashed, "\iota(\tilde{F})"] \arrow[dr, "F"'] & \iota(\mathcal C^\simeq) \arrow[d, hook, "\varepsilon_{\mathcal C}"] \\
& \mathcal C
\end{tikzcd}
```

```tikz fig-inverses
\begin{tikzpicture}[>=stealth,thick]
\foreach \x/\cat/\rev/\eq in {0/A/r/{rf=1_0},3.8/B/s/{fs=1_1}}{
 \begin{scope}[xshift=\x cm]
 \node (L) at (0,0) {$0$};
 \node (R) at (2,0) {$1$};
 \draw[->] (L) to[bend left=28] node[midway,above] {$f$} (R);
 \draw[->,teal!75!black] (R) to[bend left=28] node[midway,below] {$\rev$} (L);
 \node at (1,-1.31) {$\cat\quad\eq$};
 \end{scope}
}
\end{tikzpicture}
```

```tikz fig-3
\begin{tikzcd}[column sep=4em,row sep=3em]
{[1]} \arrow[r,"u"] \arrow[d,"v"'] &
 A\ {(rf=\mathrm{id}_0)} \arrow[d,"a"]\\
 B\ {(fs=\mathrm{id}_1)}\arrow[r,"b"'] & P \arrow[ul,phantom,very near start,"\ulcorner"]
\end{tikzcd}
```

```tikz fig-transport
\begin{tikzcd}[column sep=4.1em,row sep=3em]
 au(0)\arrow[r,"g"]\arrow[d,"\alpha_0"'] & au(1)\arrow[d,"\alpha_1"]\\
 bv(0)\arrow[r,shift left=0.6ex,"{bv(f)}"] &
 bv(1)\arrow[l,shift left=0.6ex,teal!65!black,"{b(s)}"]
\end{tikzcd}
```

```tikz fig-comparison
\begin{tikzcd}[column sep=2.2em, row sep=2.1em]
\iota(\mathcal C^\simeq) \arrow[r,hook,"\varepsilon_{\mathcal C}"] \arrow[d,"\sim"'] & \mathcal C \arrow[r,"\eta_{\mathcal C}"] & \iota|\mathcal C| \arrow[d,"\sim"]\\
\iota X_0 \arrow[rr] && \iota|X_\bullet|
\end{tikzcd}
```
