+++
order = 14
catalog_order = 355
related = ["terminal-object", "coproduct", "zero-object", "colimit"]
tags = ["GKMF", "G9ZB", "GB2H", "GQ3H", "G1PT"]
keywords = ["空余积", "empty coproduct", "严格始对象", "strict initial object"]

[[references]]
author = "The Stacks Project Authors"
title = "The Stacks Project"
url = "https://stacks.math.columbia.edu/tag/01I1"
lang = "en"
locators = [{locator = "Lemma 26.6.4 (Tag 01I1)"}]
+++

# 始对象

从空集到任意集合 $X$ 都恰有一个映射，因为没有元素需要指定像。空集因此是集合范畴的**始对象**。

在含幺交换环与保幺同态组成的范畴中，整数环 $\mathbb Z$ 也有这个性质。从 $\mathbb Z$ 到 $R$ 的保幺同态必须把 $1$ 送到 $1_R$。每个整数都是 $1$ 的整数倍，所以这个同态只能是
$$
\iota_R\colon\mathbb Z\longrightarrow R,\qquad n\longmapsto n\cdot 1_R.
$$
按定义，$\iota_R$ 保持加法，也把乘法单位元 $1$ 送到 $1_R$。再由分配律，
$$
(m\cdot 1_R)(n\cdot 1_R)=(mn)\cdot 1_R,
$$
所以它也保持乘法，确实是环同态。

在这两个例子中，从始对象到任意给定的对象都恰有一条态射。到了一般范畴中，若只要求从某个对象出发的任意两条平行态射都同伦，连接它们的同伦仍可能彼此不同伦。要把唯一性推广到各阶同伦，就要考察整个映射生象。

## 定义

设 $0$ 是范畴 $\mathcal C$ 中的对象。若对每个 $X\in\mathcal C$，从 $0$ 到 $X$ 的映射生象都[[contractibility|可缩]]，即
$$
\operatorname{Map}_{\mathcal C}(0,X)\simeq *,
$$
则称 $0$ 为 $\mathcal C$ 的**始对象**。这里 $*$ 表示单点生象。从 $0$ 到 $X$ 的态射常记作 $!_X$。

## 等价刻画

**空图表的余极限.** 记空图表为 $D\colon\varnothing\to\mathcal C$。顶点为 $X$ 的余锥没有任何分量或相容同伦需要指定，所以这样的余锥组成可缩生象。按[[colimit|余极限]]的泛性质，$L$ 是 $D$ 的余极限，当且仅当对每个 $X$，典范映射
$$
\operatorname{Map}_{\mathcal C}(L,X)
\longrightarrow\operatorname{Map}_{\operatorname{Fun}(\varnothing,\mathcal C)}
(D,\operatorname{const}_X)
$$
都是等价。右边就是余锥生象，故这一条件恰好说 $L$ 是始对象。空图表的余极限也叫作空余积。

## 例子

**经典范畴.** 经典范畴中的映射生象都[[static-anima|静止]]，所以 $0$ 是始对象当且仅当对每个 $X$ 都恰有一个态射 $0\to X$。开头的空集就是一例。概形范畴也有始对象，即零环的谱 $\operatorname{Spec}0=\varnothing$。从空概形到任意概形都恰有一个态射。

**空生象.** 对任意[[anima|生象]] $X$，从空生象 $\varnothing$ 到 $X$ 的映射无须指定任何点的像，也无须指定相容同伦。故 $\operatorname{Map}(\varnothing,X)$ 可缩，空生象是始对象。

**保幺条件.** 仍取含幺交换环，若允许同态不保幺，$\mathbb Z$ 到自身就有恒等同态和零同态，因而 $\mathbb Z$ 不再是始对象。此时从零环到每个环都只有零同态，始对象就是零环。

**取谱.** 回到保幺同态。取谱反转态射的方向，交换环范畴的始对象 $\mathbb Z$ 就给出仿射概形范畴的终对象 $\operatorname{Spec}\mathbb Z$。

![对从整数环到 R 的唯一保幺同态取谱，箭头的方向随之反转。](#fig-2)
*由交换环与仿射概形的反等价，下方从 $\operatorname{Spec} R$ 到 $\operatorname{Spec}\mathbb Z$ 的态射也只有一个。*

任取概形 $X$，在每个仿射开集上都有这样的态射。两个仿射开集的交可以用仿射开集覆盖。在每一块上，两个限制都由唯一的保幺同态给出，所以它们在交集上一致。这些态射便唯一地粘合成 $X\to\operatorname{Spec}\mathbb Z$。因此 $\operatorname{Spec}\mathbb Z$ 也是所有概形组成的范畴的终对象。

**域.** 始对象未必存在。例如，域之间的保幺同态都是单射，因而保持特征。没有一个域能同时映到 $\mathbb Q$ 和 $\mathbb F_2$，所以域范畴没有始对象。

## 性质

**唯一性.** 设 $0$ 为始对象。给定 $f\colon X\to Y$，下图中从 $0$ 到 $Y$ 的两个态射同伦。

![从始对象 0 到 X 和 Y 的两条箭头与 f 组成交换三角形。](#fig-1)
*由于 $\operatorname{Map}_{\mathcal C}(0,Y)$ 可缩，所有使 $f\circ !_X\simeq !_Y$ 的同伦也组成可缩生象。*

若 $0'$ 也是始对象，任选两个方向的态射 $0\to0'$、$0'\to0$。由于两个对象的自映射生象都可缩，两次复合分别同伦于相应的恒等态射。因此从 $0$ 到 $0'$ 的每个态射都是等价。

这样，在[[core|群胚核]] $\mathcal C^\simeq$ 中，任意两个始对象之间的路径生象就是它们的映射生象，因而可缩。只要有一个始对象，所有始对象组成的子生象就可缩。

**左伴随保持始对象.** 设 $L\colon\mathcal C\rightleftarrows\mathcal D\colon R$ 是一对[[adjunction|伴随函子]]，$L\dashv R$。若 $0$ 是 $\mathcal C$ 的始对象，则对每个 $Y\in\mathcal D$ 都有
$$
\operatorname{Map}_{\mathcal D}(L(0),Y)
\simeq\operatorname{Map}_{\mathcal C}(0,R(Y))\simeq *.
$$

**严格始对象.** 从集合 $X$ 到空集有映射时，$X$ 自己也只能是空集。一般地，若每个映入始对象 $0$ 的态射都是等价，就称 $0$ 为**严格始对象**。

在集合范畴、生象范畴和任意[[infinity-topos|意象]]中，函子 $X\times(-)$ 都有右伴随。由左伴随保持始对象，$X\times 0$ 仍是始对象。现在假设有态射 $u\colon X\to0$。将 $\operatorname{id}_X$ 和 $u$ 配成态射 $s\colon X\to X\times0$，就得到投影 $p_X$ 的截面。

![将 X 的恒等态射与 u 配成截面，再作投影，复合同伦于 X 的恒等态射。](#fig-3)
*投影取第一个分量，故 $p_X\circ s\simeq\operatorname{id}_X$。这说明 $X$ 是 $X\times 0$ 的收缩核。*

对任意 $Y$，预复合给出反向的映射。
$$
\begin{aligned}
\operatorname{Map}(X,Y)
&\underset{s^*}{\overset{p_X^*}{\rightleftarrows}}
\operatorname{Map}(X\times 0,Y),\\
s^*\circ p_X^*&\simeq\operatorname{id}.
\end{aligned}
$$
右边的生象可缩，故它的[[retract|收缩核]] $\operatorname{Map}(X,Y)$ 也可缩。于是 $X$ 是始对象，由唯一性可知 $u$ 是等价。

整数环的情形则不同。求值同态 $\operatorname{ev}_0\colon\mathbb Z[t]\to\mathbb Z$ 把 $t$ 和 $0$ 送到同一个元素。这个同态不是同构，所以整数环作为始对象并不严格。

## 关联

**对偶与零对象.** $\mathcal C$ 的始对象是 $\mathcal C^{\mathrm{op}}$ 的[[terminal-object|终对象]]。始对象兼为终对象时称为[[zero-object|零对象]]。

**沿始对象作推出.** 设 $0$ 是始对象，且下图的[[pushout|推出]] $P$ 存在。

![以 0 为公共起点的两条态射分别指向 X 和 Y，另一角是推出 P。](#fig-sum)
*对任意 $T$，给定 $X\to T$ 和 $Y\to T$ 后，两条复合 $0\to T$ 之间的同伦组成可缩生象。*

因此映射 $P\to T$ 的全部数据等价于这一对态射，亦即
$$
\operatorname{Map}(P,T)\simeq
\operatorname{Map}(X,T)\times\operatorname{Map}(Y,T).
$$
这就说明 $P$ 是[[coproduct|余积]] $X\amalg Y$。

**母题空间.** 设 $S$ 是拟紧拟分离概形，记 $S$ 上的母题空间范畴为 $\mathsf H(S)$。在有限表现光滑 $S$-概形所成的范畴上，空概形表出的预层取值为
$$
h_{\varnothing}(U)=
\begin{cases}
* & U=\varnothing,\\
\varnothing & U\ne\varnothing.
\end{cases}
$$
这是一个 Nisnevich 层。事实上，非空概形的每个覆盖中都有一个非空成员，因此不存在相容的局部截面族。空概形的每个覆盖上则恰有一族相容的截面。

投影 $U\times_S\mathbb A^1_S\to U$ 有零截面，故两边同时为空或同时非空。这说明 $h_{\varnothing}$ 满足 $\mathbb A^1$-不变性，因而已是[[motivic-space|母题空间]]。对任意母题空间 $F$，由 [[yoneda-lemma|Yoneda 引理]]和空覆盖的层条件，
$$
\operatorname{Map}(h_{\varnothing},F)\simeq F(\varnothing)\simeq *.
$$
因此 $h_{\varnothing}$ 是始对象。若有 $F\to h_{\varnothing}$，则 $F$ 在每个非空 $U$ 上都取空值，在空概形上的值又可缩，所以这条态射逐点都是等价。这说明始对象严格。

在[[pointed-motivic-space|带基点母题空间]]中，单点母题空间 $*$ 则是零对象。事实上，给出从它到 $(F,x)$ 的带基点映射，就是给出一点 $y\colon *\to F$ 和 $\operatorname{Map}_{\mathsf H(S)}(*,F)$ 中从 $y$ 到 $x$ 的路径。固定终点 $x$，让起点 $y$ 随路径变化，所得生象可缩。反向的映射生象由 $*$ 的终性也可缩。

# initial object

There is exactly one map from the empty set to any set $X$, since there are no elements whose images we need to specify. The empty set is an **initial object** in the category of sets.

The ring of integers $\mathbb Z$ has the same property among commutative rings with identity and unital homomorphisms. A unital map $\mathbb Z\to R$ must send $1$ to $1_R$, so additivity leaves only one possibility,
$$
\iota_R\colon\mathbb Z\longrightarrow R,\qquad n\longmapsto n\cdot 1_R.
$$
By construction, $\iota_R$ preserves addition and the multiplicative identity. By distributivity,
$$
(m\cdot 1_R)(n\cdot 1_R)=(mn)\cdot 1_R,
$$
so it also preserves multiplication and is indeed a ring homomorphism.

In both examples there is exactly one morphism from the initial object to each given object. In a general category, suppose only that any two parallel morphisms out of a given object are homotopic. The homotopies between them need not be homotopic to one another. To express uniqueness at every level, we consider the entire mapping anima.

## Definition

An object $0$ of a category $\mathcal C$ is **initial** if for every $X\in\mathcal C$ the mapping anima from $0$ to $X$ is [[contractibility|contractible]],
$$
\operatorname{Map}_{\mathcal C}(0,X)\simeq *,
$$
where $*$ is a point. We often write $!_X$ for a map from $0$ to $X$.

## Equivalent characterizations

**Colimit of the empty diagram.** Let $D\colon\varnothing\to\mathcal C$ be the empty diagram. A cocone under $D$ with vertex $X$ has no components or coherence data to specify, so the anima of such cocones is contractible. By the universal property of a [[colimit|colimit]], $L$ is a colimit of $D$ if and only if the canonical map
$$
\operatorname{Map}_{\mathcal C}(L,X)
\longrightarrow\operatorname{Map}_{\operatorname{Fun}(\varnothing,\mathcal C)}
(D,\operatorname{const}_X)
$$
is an equivalence for every $X$. The right side is the anima of cocones, so this says precisely that $L$ is initial. A colimit of the empty diagram is also called an empty coproduct.

## Examples

**Ordinary categories.** The mapping animae of an ordinary category are [[static-anima|static]], so $0$ is initial if and only if there is exactly one map $0\to X$ for each $X$. The empty set is one example. In schemes the spectrum of the zero ring, $\operatorname{Spec}0=\varnothing$, is initial since there is exactly one morphism from the empty scheme to any scheme.

**The empty anima.** A map from the empty anima $\varnothing$ to an [[anima|anima]] $X$ requires neither images of points nor coherence data. Thus $\operatorname{Map}(\varnothing,X)$ is contractible and the empty anima is initial.

**Preserving the identity.** Keep the same rings but allow homomorphisms that need not preserve the identity. Now both the identity and the zero map are endomorphisms of $\mathbb Z$, so $\mathbb Z$ is no longer initial. The zero ring is initial, since the only map from it to any ring is the zero map.

**Taking spectra.** Return to unital homomorphisms. Taking spectra reverses arrows, so the initial ring $\mathbb Z$ gives the terminal affine scheme $\operatorname{Spec}\mathbb Z$.

![Applying Spec to the unique unital map from the integers to R reverses the arrow.](#fig-2)
*The anti-equivalence between commutative rings and affine schemes gives a unique morphism from $\operatorname{Spec} R$ to $\operatorname{Spec}\mathbb Z$ in the bottom row.*

On any scheme $X$ we have such a morphism on each affine open. The intersection of two affine opens can itself be covered by affine opens. On each of these the two restrictions coincide, since both come from the unique unital ring map. Thus they agree on the intersection and the local morphisms glue uniquely to a morphism $X\to\operatorname{Spec}\mathbb Z$. Hence $\operatorname{Spec}\mathbb Z$ is terminal in the category of all schemes as well.

**Fields.** An initial object need not exist. For example, a unital homomorphism between fields is injective and therefore preserves characteristic. No field maps to both $\mathbb Q$ and $\mathbb F_2$, so the category of fields has no initial object.

## Properties

**Uniqueness.** Let $0$ be initial. For any $f\colon X\to Y$, the two maps from $0$ to $Y$ in the triangle are homotopic.

![The two maps from the initial object to X and Y form a commutative triangle with f.](#fig-1)
*Since $\operatorname{Map}_{\mathcal C}(0,Y)$ is contractible, so is the anima of homotopies $f\circ !_X\simeq !_Y$.*

If $0'$ is also initial, choose maps $0\to0'$ and $0'\to0$. Each composite is homotopic to the appropriate identity because the two endomorphism animae are contractible. Thus every map from $0$ to $0'$ is an equivalence.

The path anima between any two initial objects in the [[core|core]] $\mathcal C^\simeq$ is therefore their entire mapping anima and is contractible. As soon as one initial object exists, the subanima of all initial objects is contractible.

**Left adjoints preserve initial objects.** Let $L\colon\mathcal C\rightleftarrows\mathcal D\colon R$ be an [[adjunction|adjunction]] with $L\dashv R$. If $0$ is initial in $\mathcal C$, then for every $Y\in\mathcal D$,
$$
\operatorname{Map}_{\mathcal D}(L(0),Y)
\simeq\operatorname{Map}_{\mathcal C}(0,R(Y))\simeq *.
$$

**Strict initial objects.** A set $X$ admits a map to the empty set only if $X$ itself is empty. In general, an initial object $0$ is **strict** if every map into it is an equivalence.

In sets, in animae and in any [[infinity-topos|∞-topos]], $X\times(-)$ has a right adjoint. Since left adjoints preserve initial objects, $X\times 0$ is initial. Now suppose we have a map $u\colon X\to0$. Pairing $\operatorname{id}_X$ with $u$ gives a section $s\colon X\to X\times0$ of the projection $p_X$.

![Pairing the identity of X with u gives a section of the projection to X.](#fig-3)
*Projection onto the first factor gives $p_X\circ s\simeq\operatorname{id}_X$, so $X$ is a retract of $X\times 0$.*

For any $Y$, precomposition reverses the arrows.
$$
\begin{aligned}
\operatorname{Map}(X,Y)
&\underset{s^*}{\overset{p_X^*}{\rightleftarrows}}
\operatorname{Map}(X\times 0,Y),\\
s^*\circ p_X^*&\simeq\operatorname{id}.
\end{aligned}
$$
The anima on the right is contractible, so its [[retract|retract]] $\operatorname{Map}(X,Y)$ is also contractible. Thus $X$ is initial, and $u$ is an equivalence by uniqueness.

For the integers, the evaluation map $\operatorname{ev}_0\colon\mathbb Z[t]\to\mathbb Z$ sends $t$ and $0$ to the same element. It is not an isomorphism, so the initial ring $\mathbb Z$ is not strict.

## Connections

**Duality and zero objects.** An initial object of $\mathcal C$ is [[terminal-object|terminal]] in $\mathcal C^{\mathrm{op}}$. An object that is both initial and terminal is a [[zero-object|zero object]].

**Pushing out over an initial object.** Let $0$ be initial and suppose the [[pushout|pushout]] $P$ below exists.

![The arrows from 0 to X and Y form a square with their pushout P.](#fig-sum)
*For any $T$, once we fix $X\to T$ and $Y\to T$, the homotopies between the two composites $0\to T$ form a contractible anima.*

Thus giving a map $P\to T$ amounts to giving this pair of morphisms,
$$
\operatorname{Map}(P,T)\simeq
\operatorname{Map}(X,T)\times\operatorname{Map}(Y,T).
$$
Hence $P$ is the [[coproduct|coproduct]] $X\amalg Y$.

**Motivic spaces.** Let $S$ be a quasi-compact quasi-separated scheme. Write $\mathsf H(S)$ for the category of motivic spaces over $S$. On smooth $S$-schemes of finite presentation the presheaf represented by the empty scheme has values
$$
h_{\varnothing}(U)=
\begin{cases}
* & U=\varnothing,\\
\varnothing & U\ne\varnothing.
\end{cases}
$$
This is a Nisnevich sheaf. Every cover of a nonempty scheme has a nonempty member, so there is no compatible family of local sections. Over the empty scheme, every cover has exactly one such family.

The projection $U\times_S\mathbb A^1_S\to U$ has a zero section, so the two schemes are either both empty or both nonempty. This gives $\mathbb A^1$-invariance. Thus $h_{\varnothing}$ is already a [[motivic-space|motivic space]]. For any motivic space $F$, the [[yoneda-lemma|Yoneda lemma]] and the sheaf condition for the empty cover give
$$
\operatorname{Map}(h_{\varnothing},F)\simeq F(\varnothing)\simeq *.
$$
Thus $h_{\varnothing}$ is initial. Any map $F\to h_{\varnothing}$ forces $F(U)$ to be empty for each nonempty $U$. Since $F(\varnothing)$ is contractible, the map is an equivalence at every object. Hence this initial object is strict.

Among [[pointed-motivic-space|pointed motivic spaces]], the point $*$ is a zero object. Indeed, a pointed map from $*$ to $(F,x)$ consists of a point $y\colon *\to F$ and a path from $y$ to $x$ in $\operatorname{Map}_{\mathsf H(S)}(*,F)$. Fixing the endpoint $x$ and allowing the starting point $y$ to vary gives a contractible anima of such paths. The mapping anima in the opposite direction is also contractible since $*$ is terminal.

# 图源 / Figure sources

```tikz fig-1
\begin{tikzcd}[row sep=2.5em, column sep=3.2em]
& 0 \arrow[dl, "{!_X}"', dashed] \arrow[dr, "{!_Y}", dashed] & \\
X \arrow[rr, "f"'] & & Y
\end{tikzcd}
```

```tikz fig-2
\begin{tikzcd}[row sep=2.75em, column sep=5.4em]
\mathbb{Z} \arrow[r, "\iota_R", dashed] \arrow[d, "\operatorname{Spec}"', mapsto] & R \arrow[d, mapsto] \\
\operatorname{Spec}\mathbb{Z} & \operatorname{Spec} R \arrow[l, "{\operatorname{Spec}(\iota_R)}"', dashed]
\end{tikzcd}
```

```tikz fig-3
\begin{tikzcd}[column sep=4.4em]
X\arrow[r,"{s=(\operatorname{id}_X,u)}"]\arrow[rr,bend right=28,"\operatorname{id}_X"'] & X\times 0\arrow[r,"p_X"] & X
\end{tikzcd}
```

```tikz fig-sum
\begin{tikzcd}[column sep=3.5em,row sep=2.2em]
0 \arrow[r,"{!_X}"] \arrow[d,"{!_Y}"'] & X \arrow[d,"i_X"] \\
Y \arrow[r,"i_Y"'] & P \arrow[ul,phantom,"\ulcorner",very near start]
\end{tikzcd}
```
