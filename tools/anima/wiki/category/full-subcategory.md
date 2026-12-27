+++
order = 33
catalog_order = 76
related = ["category", "functor", "orthogonality-and-lifting", "yoneda-lemma", "static-object", "presentable-category"]
glossary = ["I:full subcategory"]
keywords = ["全子范畴", "反射满子范畴", "reflective subcategory", "replete full subcategory"]
tags = ["GRJX", "G9ZB", "GVXG"]

[[references]]
author = "Rune Haugseng"
title = "Yet another introduction to ∞-categories"
url = "https://runegha.folk.ntnu.no/naivecat_web.pdf"
lang = "en"
locators = [{page = 39, locator = "Definition 2.6.1"}, {page = 40, locator = "Observation 2.6.2"}, {page = 43, locator = "Corollaries 2.7.3 and 2.7.6"}, {page = 201, locator = "Definition 10.4.3"}]

[[references]]
author = "The Stacks Project Authors"
title = "The Stacks Project"
url = "https://stacks.math.columbia.edu/tag/023P"
lang = "en"
locators = [{locator = "Lemma 35.13.7"}]

[[references]]
author = "Jacob Lurie"
title = "Higher Topos Theory"
url = "https://www.math.ias.edu/~lurie/papers/HTT.pdf"
lang = "en"
locators = [{page = 476, locator = "Theorem 5.5.1.1 (5)"}]
+++

# 满子范畴

设 $k$ 是域。在所有 $k$-向量空间中只选取有限维空间，保留它们之间的全部线性映射。这样得到的范畴 $\mathsf{Vect}_k^{\mathrm{fd}}$ 就是 $\mathsf{Vect}_k$ 的满子范畴。若选取同样的对象，却只保留同构，就连从 $k$ 到零空间的零映射也不在其中了。

## 定义

设 $\iota\colon\mathcal D\hookrightarrow\mathcal C$ 是子范畴的包含函子。若 $\iota$ 全忠实，就称 $\mathcal D$ 为 $\mathcal C$ 的**满子范畴**。这里，全忠实是指对任意 $X,Y\in\mathcal D$，下列映射都是等价。
$$
\operatorname{Map}_{\mathcal D}(X,Y)
\xrightarrow{\ \iota_{X,Y}\ }\operatorname{Map}_{\mathcal C}(\iota X,\iota Y).
$$
因此，所选对象之间的态射、态射之间的同伦和更高阶的相容数据也都保留了下来。

## 例子

**经典范畴.** 在经典范畴中，映射生象是静止的，全忠实就要求诱导的态射集映射是双射。对包含函子而言，这意味着所选对象之间的态射集不变。
$$
\operatorname{Hom}_{\mathcal D}(X,Y)=\operatorname{Hom}_{\mathcal C}(X,Y).
$$

**只保留同构.** 取有限维 $k$-向量空间范畴的[[core|群胚核]] $\mathcal{D}' \subset \mathsf{Vect}_k^{\mathrm{fd}}$。对象没有变，但从 $k$ 到零空间 $0$ 的线性映射不可逆，所以
$$
\operatorname{Hom}_{\mathcal{D}'}(k, 0) = \varnothing \;\subsetneq\; \{0\} = \operatorname{Hom}_{\mathsf{Vect}_k^{\mathrm{fd}}}(k, 0),
$$
因而包含函子不全忠实，零空间在 $\mathcal{D}'$ 中也不再是终对象。

**仿射概形的点函子.** 对于交换环 $A$，仿射概形 $\operatorname{Spec} A$ 的 $R$-点是环同态 $A\to R$。因此，环同态 $f\colon A\to B$ 通过预复合给出自然变换
$$
\begin{aligned}
\operatorname{Spec} B&\longrightarrow\operatorname{Spec} A,\\
(B\xrightarrow{x}R)&\longmapsto(A\xrightarrow{x\circ f}R).
\end{aligned}
$$
反过来，给定自然变换 $\alpha\colon\operatorname{Spec} B\to\operatorname{Spec} A$，只要取 $R=B$ 并代入 $\operatorname{id}_B$，就能找回 $f$。由 [[yoneda-lemma|Yoneda 引理]]，这两个构造互逆。
$$
\operatorname{Nat}(\operatorname{Spec} B,\operatorname{Spec} A)
\cong\operatorname{Hom}_{\mathsf{CRing}}(A,B).
$$
所以 $\operatorname{Spec}$ 把 $\mathsf{CRing}^{\mathrm{op}}$ 全忠实地嵌入 $\operatorname{Fun}(\mathsf{CRing},\mathsf{Set})$。可表函子组成的满子范畴就是仿射概形范畴 $\mathsf{AffSch}$。

## 性质

**本质像.** 对一般的全忠实函子 $F\colon\mathcal D\to\mathcal C$，取 $\mathcal C$ 中所有等价于某个 $F(X)$ 的对象。它们张成的满子范畴称为 $F$ 的本质像。把 $F$ 的取值范围限制到本质像，所得函子既全忠实又本质满，因而是范畴等价。

本质像对等价封闭。一般地，要指定一个对等价封闭的满子范畴，只需在群胚核 $\mathcal C^\simeq$ 中选出若干连通分支，再保留这些对象之间的全部映射生象。

**群胚核.** 全忠实函子 $F$ 反映等价。事实上，若 $F(f)$ 可逆，由全忠实性可以把它的逆态射和两条逆律的同伦都提升到 $\mathcal D$。因此，将定义中的映射生象限制到由等价组成的分支，仍得到等价
$$
\operatorname{Path}_{\mathcal D^\simeq}(X,Y)
\xrightarrow{\sim}
\operatorname{Path}_{\mathcal C^\simeq}(FX,FY).
$$
固定 $Z\in\mathcal C$，在 $F^\simeq\colon\mathcal D^\simeq\to\mathcal C^\simeq$ 位于 $Z$ 上方的纤维中任取两点 $(X,\alpha\colon FX\simeq Z)$ 和 $(Y,\beta\colon FY\simeq Z)$。从前一点到后一点的路径生象，正是上式的映射在 $\beta^{-1}\circ\alpha$ 处的纤维，因而可缩。所以 $F^\simeq$ 的每个纤维或为空，或可缩，即 $F^\simeq$ 是 $(-1)$-截断的。

**极限和余极限.** 设 $D\colon I\to\mathcal D$ 是满子范畴中的图表。若在 $\mathcal C$ 中算出的极限等价于某个 $\iota M$，则 $M$ 就是 $D$ 在 $\mathcal D$ 中的极限。事实上，对每个 $T\in\mathcal D$，由全忠实性和极限的泛性质，有
$$
\begin{aligned}
\operatorname{Map}_{\mathcal D}(T,M)
&\simeq\operatorname{Map}_{\mathcal C}(\iota T,\iota M)\\
&\simeq\lim_{i\in I}\operatorname{Map}_{\mathcal C}(\iota T,\iota D(i))\\
&\simeq\lim_{i\in I}\operatorname{Map}_{\mathcal D}(T,D(i)).
\end{aligned}
$$
对余极限也有同样的结论。若在 $\mathcal C$ 中算出的余极限不属于 $\iota$ 的本质像，$\mathcal D$ 中是否还存在余极限，就得另作判断。

**有限维空间中的余积.** 在 $\mathsf{Vect}_k$ 中，可数无穷多个 $k$ 的[[coproduct|余积]]是直和 $\bigoplus_{n\in\mathbb N}k$，它是无穷维的。有没有某个有限维空间 $V$ 能在 $\mathsf{Vect}_k^{\mathrm{fd}}$ 中作这族对象的余积？

假设有，记各个典范映射为 $u_n\colon k\to V$。固定 $m$，从第 $m$ 个 $k$ 到 $k$ 取恒等映射，从其余各项到 $k$ 都取零映射。由余积的泛性质，存在唯一的线性映射 $p_m\colon V\to k$ 使得
$$
p_m u_n=\begin{cases}
\operatorname{id}_k& n=m,\\
0& n\ne m.
\end{cases}
$$
对 $u_n(1)$ 的任意有限线性组合，施以 $p_m$ 就得到第 $m$ 个系数。因此这些向量线性无关，与 $V$ 有限维矛盾。

**反射满子范畴.** 若包含函子 $\iota$ 有[[adjunction|左伴随]] $L$，就称 $\mathcal D$ 为反射满子范畴。此时只要 $M=\operatorname{colim}^{\mathcal C}_I\iota D$ 存在，就能用 $LM$ 作 $D$ 在 $\mathcal D$ 中的余极限。这里不要求 $M$ 属于 $\iota$ 的本质像。

这是因为左伴随 $L$ 保持余极限，而 $\iota$ 全忠实保证余单位 $L\iota\to\operatorname{id}_{\mathcal D}$ 是等价。于是
$$
LM\simeq\operatorname*{colim}^{\mathcal D}_I L\iota D
\simeq\operatorname*{colim}^{\mathcal D}_I D.
$$

具体地，从 $\iota D$ 到 $\iota T$ 的余锥给出态射 $g\colon M\to\iota T$。由伴随性，$g$ 对应于态射 $\bar g\colon LM\to T$。图中的虚线就是 $\iota\bar g$。

![余锥分量从 ιD(i) 映到 M，再经单位映到 ιLM。右边的虚线与单位复合后同伦于 g。](#fig-1)
*给定 $g$，沿单位 $\eta_M$ 分解 $g$ 需给出 $\bar g$ 和同伦 $\iota\bar g\circ\eta_M\simeq g$。伴随性保证所有分解组成的生象可缩。*

这也说明，有限维空间到所有向量空间的包含函子没有左伴随。否则，对上面的无穷直和作用这个左伴随，就得到了刚才排除的余积。

**反射满子范畴中的极限.** 若 $\iota D$ 在 $\mathcal C$ 中有极限，这个极限自动落在 $\iota$ 的本质像里。为说明这一点，先看怎样用单位辨认本质像。

对象 $Z\in\mathcal C$ 属于 $\iota$ 的本质像，当且仅当对每个 $X\in\mathcal C$，沿单位预复合都给出等价
$$
\eta_X^*\colon\operatorname{Map}_{\mathcal C}(\iota LX,Z)
\longrightarrow\operatorname{Map}_{\mathcal C}(X,Z).
$$
若 $Z\simeq\iota T$，这正是全忠实性与伴随性给出的等价。反过来，取 $X=Z$，把 $\operatorname{id}_Z$ 提升为 $r\colon\iota LZ\to Z$。

![左图中单位后接 r，复合同伦于 Z 的恒等态射。右图比较 ιLZ 的两个自映射沿单位预复合的结果。](#fig-retract)
*由左图的 $r\eta_Z\simeq\operatorname{id}_Z$，右图中的两条平行态射沿 $\eta_Z$ 预复合后都同伦于 $\eta_Z$。*

由于 $\iota LZ$ 本身就在本质像里，对映到 $\iota LZ$ 的态射，沿 $\eta_Z$ 预复合给出等价。因此 $\eta_Zr\simeq\operatorname{id}_{\iota LZ}$，即 $Z\simeq\iota LZ$。

固定 $X$，判据两边的函子都对 $Z$ 保持极限。因此对图表 $\iota D$ 逐项应用判据，再取极限，就知道极限也满足判据。

## 关联

**层化.** 概形的点函子都是平展层。图中从内向外的每个包含函子都全忠实，红色箭头则表示平展层化。

![仿射概形、概形、平展层依次包含于交换环上的集合值函子范畴中，红色箭头指向平展层。](#fig-2)
*层化 $L$ 是平展层包含函子的左伴随。先取预层的余极限，再作层化，就得到层的余极限。*

**静止生象.** 在反射满子范畴中算出的余极限，回到原范畴中仍是余极限吗？考虑静止生象的包含 $\mathsf{Set}\hookrightarrow\mathsf{An}$，它有左伴随 $\pi_0$。在这两个范畴中分别对伸展 $*\leftarrow S^0\to *$ 作[[pushout|推出]]，其中 $S^0$ 是两点集。

![左图在生象中推出得到圆周，两条从一点出发的箭头选出对径点，交换同伦给出两条半圆弧。右图在集合中推出得到一点。](#fig-compare)
*左图的 $a,b$ 选出圆周上的两个对径点，$H$ 把 $S^0$ 的两点分别送到从 $a$ 到 $b$ 的两条半圆弧。取 $\pi_0$ 就得到右图。*

圆周连通，所以在集合中得到一点。把这一点看作静止生象，它的基本群是平凡群，因而不等价于圆周。因此这个包含函子不保持上述推出。

**可表现范畴.** 若 $\mathcal C$ 是[[presentable-category|可表现范畴]]，则存在小范畴 $\mathcal A$，使 $\mathcal C$ 等价于生象值预层范畴 $\operatorname{Fun}(\mathcal A^{\mathrm{op}},\mathsf{An})$ 的一个可达反射满子范畴。

# full subcategory

Let $k$ be a field. Take the finite-dimensional $k$-vector spaces and all linear maps between them. The resulting category $\mathsf{Vect}_k^{\mathrm{fd}}$ is a full subcategory of $\mathsf{Vect}_k$. If we kept the same objects but only the isomorphisms, we would lose even the zero map from $k$ to the zero space.

## Definition

A subcategory $\mathcal D$ of $\mathcal C$ is a **full subcategory** if its inclusion $\iota$ is fully faithful. This means that for every $X,Y\in\mathcal D$ the following map is an equivalence.
$$
\operatorname{Map}_{\mathcal D}(X,Y)
\xrightarrow{\ \iota_{X,Y}\ }\operatorname{Map}_{\mathcal C}(\iota X,\iota Y).
$$
This retains the homotopies between maps and all their higher coherences.

## Examples

**Ordinary categories.** In an ordinary category the mapping animae are static, so full faithfulness means that the induced maps on hom sets are bijections. For an inclusion this means that the hom sets between the selected objects are unchanged.
$$
\operatorname{Hom}_{\mathcal D}(X,Y)=\operatorname{Hom}_{\mathcal C}(X,Y).
$$

**Keeping only isomorphisms.** Let $\mathcal{D}' \subset \mathsf{Vect}_k^{\mathrm{fd}}$ be the [[core|core]] of the category of finite-dimensional $k$-vector spaces. It has the same objects, but the unique linear map from $k$ to $0$ is not invertible. Thus
$$
\operatorname{Hom}_{\mathcal{D}'}(k, 0) = \varnothing \;\subsetneq\; \{0\} = \operatorname{Hom}_{\mathsf{Vect}_k^{\mathrm{fd}}}(k, 0),
$$
so the inclusion is not full and $0$ is no longer terminal in $\mathcal{D}'$.

**Affine schemes as functors of points.** For a commutative ring $A$, an $R$-point of the affine scheme $\operatorname{Spec} A$ is a ring homomorphism $A\to R$. Thus precomposition with a ring homomorphism $f\colon A\to B$ defines a natural transformation
$$
\begin{aligned}
\operatorname{Spec} B&\longrightarrow\operatorname{Spec} A,\\
(B\xrightarrow{x}R)&\longmapsto(A\xrightarrow{x\circ f}R).
\end{aligned}
$$
Conversely, given $\alpha\colon\operatorname{Spec} B\to\operatorname{Spec} A$, we recover $f$ by evaluating $\alpha_B$ at $\operatorname{id}_B$. By the [[yoneda-lemma|Yoneda lemma]] these constructions are inverse to one another.
$$
\operatorname{Nat}(\operatorname{Spec} B,\operatorname{Spec} A)
\cong\operatorname{Hom}_{\mathsf{CRing}}(A,B).
$$
Thus $\operatorname{Spec}$ embeds $\mathsf{CRing}^{\mathrm{op}}$ fully faithfully in $\operatorname{Fun}(\mathsf{CRing},\mathsf{Set})$. The category $\mathsf{AffSch}$ of affine schemes is the full subcategory of representable functors.

## Properties

**Essential image.** Let $F\colon\mathcal D\to\mathcal C$ be fully faithful. Its essential image is the full subcategory spanned by objects equivalent to some $F(X)$. Restricting the codomain of $F$ to its essential image gives a fully faithful and essentially surjective functor, hence an equivalence.

An essential image is closed under equivalences. More generally, to specify a replete full subcategory, choose a union of connected components of the core $\mathcal C^\simeq$ and retain all the mapping animae between the selected objects.

**Cores.** A fully faithful functor $F$ reflects equivalences. Indeed, if $F(f)$ is invertible, full faithfulness lifts its inverse and the homotopies witnessing both inverse laws to $\mathcal D$. Restricting the mapping animae in the definition to the components consisting of equivalences therefore gives an equivalence
$$
\operatorname{Path}_{\mathcal D^\simeq}(X,Y)
\xrightarrow{\sim}
\operatorname{Path}_{\mathcal C^\simeq}(FX,FY).
$$
Fix $Z\in\mathcal C$ and take two points $(X,\alpha\colon FX\simeq Z)$ and $(Y,\beta\colon FY\simeq Z)$ in the fiber of $F^\simeq\colon\mathcal D^\simeq\to\mathcal C^\simeq$ over $Z$. The anima of paths from the first point to the second is the fiber of the equivalence above over $\beta^{-1}\circ\alpha$, hence is contractible. Thus each fiber of $F^\simeq$ is empty or contractible, so $F^\simeq$ is $(-1)$-truncated.

**Limits and colimits.** Let $D\colon I\to\mathcal D$ be a diagram in a full subcategory. If its limit in $\mathcal C$ is equivalent to some $\iota M$, then $M$ is a limit of $D$ in $\mathcal D$. Indeed, for every $T\in\mathcal D$, full faithfulness and the universal property of the limit give
$$
\begin{aligned}
\operatorname{Map}_{\mathcal D}(T,M)
&\simeq\operatorname{Map}_{\mathcal C}(\iota T,\iota M)\\
&\simeq\lim_{i\in I}\operatorname{Map}_{\mathcal C}(\iota T,\iota D(i))\\
&\simeq\lim_{i\in I}\operatorname{Map}_{\mathcal D}(T,D(i)).
\end{aligned}
$$
The dual statement holds for colimits. If the colimit in $\mathcal C$ lies outside the essential image of $\iota$, the existence of a colimit in $\mathcal D$ is a separate question.

**Coproducts of finite-dimensional spaces.** In $\mathsf{Vect}_k$ the [[coproduct]] of countably many copies of $k$ is the infinite-dimensional direct sum $\bigoplus_{n\in\mathbb N}k$. Could some finite-dimensional space $V$ serve as their coproduct in $\mathsf{Vect}_k^{\mathrm{fd}}$?

Suppose it could, with structure maps $u_n\colon k\to V$. Fix $m$. Choose the identity map to $k$ on the $m$th copy and the zero map on every other copy. The universal property gives a unique linear map $p_m\colon V\to k$ such that
$$
p_m u_n=\begin{cases}
\operatorname{id}_k& n=m,\\
0& n\ne m.
\end{cases}
$$
Applying $p_m$ to any finite linear combination of the $u_n(1)$ recovers its $m$th coefficient. Thus the vectors $u_n(1)$ are linearly independent, contradicting the finite dimensionality of $V$.

**Reflective subcategories.** A full subcategory is reflective if its inclusion $\iota$ admits a [[adjunction|left adjoint]] $L$. Whenever $M=\operatorname{colim}^{\mathcal C}_I\iota D$ exists, $LM$ is a colimit of $D$ in $\mathcal D$, even when $M$ lies outside the essential image of $\iota$.

Indeed, the left adjoint $L$ preserves colimits, and the counit $L\iota\to\operatorname{id}_{\mathcal D}$ is an equivalence because $\iota$ is fully faithful. Thus
$$
LM\simeq\operatorname*{colim}^{\mathcal D}_I L\iota D
\simeq\operatorname*{colim}^{\mathcal D}_I D.
$$

Concretely, a cocone on $\iota D$ with vertex $\iota T$ gives a map $g\colon M\to\iota T$. Under the adjunction, $g$ corresponds to a map $\bar g\colon LM\to T$. The dashed arrow is $\iota\bar g$.

![The cocone map from ιD(i) to M is followed by the unit to ιLM. The dashed arrow composed with the unit is homotopic to g.](#fig-1)
*A factorization of $g$ through the unit $\eta_M$ consists of $\bar g$ and a homotopy $\iota\bar g\circ\eta_M\simeq g$. By adjunction the anima of factorizations is contractible.*

This explains why the inclusion of finite-dimensional vector spaces into all vector spaces has no left adjoint. Applying such an adjoint to the infinite direct sum above would produce the coproduct we just ruled out.

**Limits in a reflective subcategory.** Whenever the limit of $\iota D$ exists in $\mathcal C$, it lies in the essential image of $\iota$. To see why, we first characterize the essential image using the unit.

An object $Z\in\mathcal C$ belongs to the essential image of $\iota$ if and only if, for every $X\in\mathcal C$, precomposition with the unit induces an equivalence
$$
\eta_X^*\colon\operatorname{Map}_{\mathcal C}(\iota LX,Z)
\longrightarrow\operatorname{Map}_{\mathcal C}(X,Z).
$$
If $Z\simeq\iota T$, this follows from full faithfulness and the adjunction. Conversely, take $X=Z$ and lift $\operatorname{id}_Z$ to a map $r\colon\iota LZ\to Z$.

![On the left, the unit followed by r is homotopic to the identity of Z. On the right, two endomorphisms of ιLZ are compared after precomposition with the unit.](#fig-retract)
*Since $r\eta_Z\simeq\operatorname{id}_Z$ on the left, precomposing either parallel arrow on the right with $\eta_Z$ gives a map homotopic to $\eta_Z$.*

Since $\iota LZ$ itself lies in the essential image, precomposition with $\eta_Z$ induces an equivalence on mapping animae into $\iota LZ$. Hence $\eta_Zr\simeq\operatorname{id}_{\iota LZ}$ and $Z\simeq\iota LZ$.

For fixed $X$, both sides of the criterion preserve limits in $Z$. Applying the criterion to each object of $\iota D$ and taking limits shows that the limit also satisfies it.

## Connections

**Sheafification.** The functor of points of a scheme is an étale sheaf. Each inclusion in the diagram is fully faithful. The red arrow denotes étale sheafification.

![Affine schemes, schemes and étale sheaves are nested inside set-valued functors on rings. The red arrow points into the étale sheaves.](#fig-2)
*Sheafification $L$ is left adjoint to the inclusion of étale sheaves. Sheafifying a presheaf colimit gives the colimit of sheaves.*

**Static animae.** Does a colimit in a reflective full subcategory remain a colimit in the ambient category? The inclusion $\mathsf{Set}\hookrightarrow\mathsf{An}$ of static animae has left adjoint $\pi_0$. Compare the [[pushout|pushouts]] of the span $*\leftarrow S^0\to *$ in these two categories, where $S^0$ is a two-point set.

![The pushout in animae is a circle with two antipodal points joined by the two semicircles of the specified homotopy. The pushout in sets is a point.](#fig-compare)
*On the left, $a,b$ pick out antipodal points of the circle. The homotopy $H$ assigns to the two elements of $S^0$ the two semicircles from $a$ to $b$. Applying $\pi_0$ gives the square on the right.*

The circle is connected, so its set of components is a singleton. As a static anima, this singleton has trivial fundamental group and cannot be equivalent to the circle. Thus the inclusion does not preserve this pushout.

**Presentable categories.** If $\mathcal C$ is [[presentable-category|presentable]], there is a small category $\mathcal A$ such that $\mathcal C$ is equivalent to an accessible reflective full subcategory of the presheaf category $\operatorname{Fun}(\mathcal A^{\mathrm{op}},\mathsf{An})$.

# 图源 / Figure sources

```tikz fig-1
\begin{tikzcd}[row sep=2.3em,column sep=2.7em]
\iota D(i)\arrow[r,"u_i"]\arrow[dr,"{\eta_M u_i}"'] & M\arrow[d,"\eta_M"']\arrow[dr,"g"] & \\
& \iota LM\arrow[r,dashed,"{\iota\bar g}"'] & \iota T
\end{tikzcd}
```

```tikz fig-retract
\begin{tikzcd}[column sep=1.9em,row sep=2.25em]
 Z\arrow[r,"\eta_Z"]\arrow[dr,"{\mathrm{id}_Z}"'] & \iota LZ \arrow[d,dashed,"r"] & \phantom{X} & Z\arrow[r,"\eta_Z"] & \iota LZ \arrow[d,shift left=1ex,"{\eta_Z r}"]\arrow[d,shift right=1ex,"{\mathrm{id}}"']\\
 & Z && & \iota LZ
\end{tikzcd}
```

```tikz fig-2 zh
\begin{tikzpicture}[>=stealth, scale=0.92]
  \draw[rounded corners=8pt, black!60, thick] (-0.45,-1.35) rectangle (7.9,1.6);
  \node[font=\small, text=black!80] at (6.16,1.18) {$\operatorname{Fun}(\mathsf{CRing}, \mathsf{Set})$};
  \draw[rounded corners=7pt, teal!65!black, thick, fill=teal!8] (-0.18,-1.08) rectangle (4.75,1.05);
  \node[font=\small, text=teal!65!black] at (4.1,0.70) {$\mathsf{Sh}_{\mathrm{et}}$};
  \draw[rounded corners=6pt, teal!65!black, thick, fill=white] (0.08,-0.8) rectangle (3.4,0.68);
  \node[font=\small, text=teal!65!black] at (2.78,0.33) {$\mathsf{Sch}$};
  \draw[rounded corners=5pt, teal!65!black, very thick, fill=teal!8] (0.34,-0.5) rectangle (2.1,0.35);
  \node[font=\small, text=teal!65!black] at (1.22,-0.075) {$\mathsf{AffSch}$};
  \draw[->, very thick, red!62!black] (6.9,-0.15) to[bend left=20] (4.4,-0.15);
  \node[font=\small, text=red!62!black] at (6.25,-0.78) {$\text{层化}\; L$};
  \fill[black!70] (7.02,-0.15) circle (1.8pt);
\end{tikzpicture}
```

```tikz fig-2 en
\begin{tikzpicture}[>=stealth, scale=0.92]
  \draw[rounded corners=8pt, black!60, thick] (-0.45,-1.35) rectangle (7.9,1.6);
  \node[font=\small, text=black!80] at (6.16,1.18) {$\operatorname{Fun}(\mathsf{CRing}, \mathsf{Set})$};
  \draw[rounded corners=7pt, teal!65!black, thick, fill=teal!8] (-0.18,-1.08) rectangle (4.75,1.05);
  \node[font=\small, text=teal!65!black] at (4.1,0.70) {$\mathsf{Sh}_{\mathrm{et}}$};
  \draw[rounded corners=6pt, teal!65!black, thick, fill=white] (0.08,-0.8) rectangle (3.4,0.68);
  \node[font=\small, text=teal!65!black] at (2.78,0.33) {$\mathsf{Sch}$};
  \draw[rounded corners=5pt, teal!65!black, very thick, fill=teal!8] (0.34,-0.5) rectangle (2.1,0.35);
  \node[font=\small, text=teal!65!black] at (1.22,-0.075) {$\mathsf{AffSch}$};
  \draw[->, very thick, red!62!black] (6.9,-0.15) to[bend left=20] (4.4,-0.15);
  \node[font=\footnotesize, text=red!62!black] at (6.25,-0.78) {$\text{sheafification}\; L$};
  \fill[black!70] (7.02,-0.15) circle (1.8pt);
\end{tikzpicture}
```

```tikz fig-compare
\begin{tikzcd}[column sep=2.1em,row sep=2.3em]
S^0 \arrow[r] \arrow[d] & * \arrow[d,"a"] & \phantom{x} & S^0 \arrow[r] \arrow[d] & * \arrow[d] \\
* \arrow[r,"b"'] & S^1 \arrow[ul,phantom,"H" description]\arrow[ul,phantom,"\ulcorner",very near start] & & * \arrow[r] & * \arrow[ul,phantom,"\ulcorner",very near start]
\end{tikzcd}
```
