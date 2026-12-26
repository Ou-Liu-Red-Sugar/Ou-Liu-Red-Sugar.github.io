+++
order = 14
catalog_order = 355
related = ["terminal-object", "coproduct", "zero-object", "colimit"]
tags = ["GKMF", "G9ZB", "GB2H"]
keywords = ["空余积", "empty coproduct", "严格始对象", "strict initial object"]

[[references]]
author = "The Stacks Project Authors"
title = "The Stacks Project"
url = "https://stacks.math.columbia.edu/tag/01I1"
lang = "en"
locators = [{locator = "Lemma 26.6.4 (Tag 01I1)"}]
+++

# 始对象

从空集到任意集合 $X$，没有元素需要指定像，因而这样的映射恰好有一个。空集是集合范畴的**始对象**。

在含幺交换环与保幺同态组成的范畴中，整数环 $\mathbb Z$ 也有这个性质。从 $\mathbb Z$ 到任意环 $R$ 的同态都得把 $1$ 送到 $1_R$。每个整数都是 $1$ 的整数倍，所以其余元素的像也全都确定了。

## 定义

设 $0$ 是范畴 $\mathcal C$ 中的对象。若对每个 $X\in\mathcal C$，从 $0$ 到 $X$ 的映射生象都[[contractibility|可缩]]，即
$$
\operatorname{Map}_{\mathcal C}(0,X)\simeq *,
$$
则称 $0$ 为 $\mathcal C$ 的**始对象**。从 $0$ 到 $X$ 的态射常记作 $!_X$。

## 等价刻画

**空图表的余极限.** 给空图表作一个顶点为 $X$ 的余锥，无须指定任何分量或相容同伦。这样的余锥组成可缩生象，所以空图表的[[colimit|余极限]]恰好是始对象，也就是空余积。

## 例子

**经典范畴.** 经典范畴中的映射生象都[[static-anima|静止]]，所以 $0$ 是始对象当且仅当对每个 $X$ 都恰有一个态射 $0\to X$。开头的空集就是一例。概形范畴也有始对象，即零环的谱 $\operatorname{Spec}0=\varnothing$。从空概形到任意概形都恰有一个态射。

**空生象.** 对任意[[anima|生象]] $X$，从空生象 $\varnothing$ 到 $X$ 的映射无须指定任何点的像，也无须指定相容同伦。故 $\operatorname{Map}(\varnothing,X)$ 可缩，空生象是始对象。

**整数环.** 引言中的保幺同态只能是
$$
\iota_R\colon\mathbb Z\longrightarrow R,\qquad n\longmapsto n\cdot 1_R.
$$
由分配律，$(m\cdot 1_R)(n\cdot 1_R)=(mn)\cdot 1_R$，所以上式确实给出环同态。即使 $R$ 的特征为正，改变的也只是哪些整数有相同的像。

若允许同态不保幺，$\mathbb Z$ 到自身就有恒等映射和零映射两种同态，因而不再是始对象。此时零环到每个环都恰有一个同态，始对象是零环。

**取谱.** 回到保幺同态。取谱时态射反向，因而交换环范畴的始对象 $\mathbb Z$ 给出仿射概形范畴的终对象 $\operatorname{Spec}\mathbb Z$。

![对从整数环到 R 的唯一保幺同态取谱，箭头的方向随之反转。](#fig-2)
*由环与仿射概形的反等价，下方从 $\operatorname{Spec} R$ 到 $\operatorname{Spec}\mathbb Z$ 的态射也只有一个。*

对任意概形 $X$，各仿射开集上的这些态射限制到交集的每个仿射开集上都相同，因而能唯一地粘合成结构态射 $X\to\operatorname{Spec}\mathbb Z$。

## 性质

**唯一性.** 设 $0$ 为始对象。给定 $f\colon X\to Y$，下图中从 $0$ 到 $Y$ 的两个态射同伦。

![从始对象 0 到 X 和 Y 的两条箭头与 f 组成交换三角形。](#fig-1)
*由于 $\operatorname{Map}_{\mathcal C}(0,Y)$ 可缩，所有使 $f\circ !_X\simeq !_Y$ 的同伦也组成可缩生象。*

若 $0'$ 也是始对象，任选两个方向的态射 $0\to0'$、$0'\to0$。由于各自的自映射生象可缩，两个复合分别同伦于恒等态射。因此从 $0$ 到 $0'$ 的每个态射都是等价。只要始对象存在，所有始对象在[[core|群胚核]] $\mathcal C^\simeq$ 中组成的子生象就可缩。

**左伴随保持始对象.** 设 $L\colon\mathcal C\rightleftarrows\mathcal D\colon R$ 是一对[[adjunction|伴随函子]]，$L\dashv R$。若 $0$ 是 $\mathcal C$ 的始对象，则对每个 $Y\in\mathcal D$ 都有
$$
\operatorname{Map}_{\mathcal D}(L(0),Y)
\simeq\operatorname{Map}_{\mathcal C}(0,R(Y))\simeq *.
$$

**严格始对象.** 从集合 $X$ 到空集有映射时，$X$ 自己也只能是空集。一般地，若每个映入始对象 $0$ 的态射都是等价，就称 $0$ 为**严格始对象**。

在集合范畴、生象范畴和任意[[infinity-topos|意象]]中，$X\times(-)$ 都有右伴随，因而 $X\times 0$ 仍是始对象。若有态射 $u\colon X\to 0$，就能为投影 $p_X$ 构造截面。

![从 X 到 X 与始对象的积的态射与投影复合为 X 的恒等态射。](#fig-3)
*两个态射的复合同伦于恒等态射，故 $X$ 是始对象 $X\times 0$ 的收缩核。*

于是对每个 $Y$，$\operatorname{Map}(X,Y)$ 都是可缩生象 $\operatorname{Map}(X\times 0,Y)$ 的[[retract|收缩核]]，因而也可缩。所以 $X$ 是始对象，由唯一性可知 $u$ 是等价。

反观整数环，求值同态 $\operatorname{ev}_0\colon\mathbb Z[t]\to\mathbb Z$ 把 $t$ 和 $0$ 送到同一个元素。这个同态不是同构，所以整数环作为始对象并不严格。

## 关联

$\mathcal C$ 的始对象是 $\mathcal C^{\mathrm{op}}$ 的[[terminal-object|终对象]]。设 $0$ 是始对象。若伸展 $X\leftarrow 0\rightarrow Y$ 的[[pushout|推出]]存在，它就是[[coproduct|余积]] $X\amalg Y$。始对象兼为终对象时称为[[zero-object|零对象]]。

**母题空间.** 设 $S$ 是拟紧拟分离概形。在有限表现光滑 $S$-概形上，空概形所表的层满足
$$
h_{\varnothing}(U)=
\begin{cases}
* & U=\varnothing,\\
\varnothing & U\ne\varnothing.
\end{cases}
$$
投影 $U\times_S\mathbb A^1_S\to U$ 有零截面，故两边同时为空或同时非空。这说明 $h_{\varnothing}$ 满足 $\mathbb A^1$-不变性，因而已是[[motivic-space|母题空间]]。对任意母题空间 $F$，由 [[yoneda-lemma|Yoneda 引理]]和空覆盖的层条件，
$$
\operatorname{Map}(h_{\varnothing},F)\simeq F(\varnothing)\simeq *.
$$
因此 $h_{\varnothing}$ 是始对象。若有 $F\to h_{\varnothing}$，则 $F$ 在每个非空 $U$ 上都取空值，故这条态射是等价。于是始对象严格。在[[pointed-motivic-space|带基点母题空间]]中，单点母题空间则是零对象。

# initial object

There is exactly one map from the empty set to any set $X$, since there are no elements whose images we need to specify. The empty set is an **initial object** in the category of sets.

The ring of integers $\mathbb Z$ has the same property among commutative rings with identity and unital homomorphisms. A homomorphism from $\mathbb Z$ to any such ring $R$ must send $1$ to $1_R$. Every integer is a multiple of $1$, so this determines all the other images as well.

## Definition

An object $0$ of a category $\mathcal C$ is **initial** if for every $X\in\mathcal C$ the mapping anima from $0$ to $X$ is [[contractibility|contractible]],
$$
\operatorname{Map}_{\mathcal C}(0,X)\simeq *,
$$
where $*$ is a point. We often write $!_X$ for a map from $0$ to $X$.

## Equivalent characterizations

**Colimit of the empty diagram.** A cocone with vertex $X$ under the empty diagram has no components or coherence data to specify. The anima of such cocones is contractible. Thus an initial object is precisely a [[colimit|colimit]] of the empty diagram, or an empty coproduct.

## Examples

**Ordinary categories.** The mapping animae of an ordinary category are [[static-anima|static]], so $0$ is initial if and only if there is exactly one map $0\to X$ for each $X$. The empty set is one example. In schemes the spectrum of the zero ring, $\operatorname{Spec}0=\varnothing$, is initial since there is exactly one morphism from the empty scheme to any scheme.

**The empty anima.** A map from the empty anima $\varnothing$ to an [[anima|anima]] $X$ requires neither images of points nor coherence data. Thus $\operatorname{Map}(\varnothing,X)$ is contractible and the empty anima is initial.

**The integers.** The only possible unital homomorphism in the introduction is
$$
\iota_R\colon\mathbb Z\longrightarrow R,\qquad n\longmapsto n\cdot 1_R.
$$
Distributivity gives $(m\cdot 1_R)(n\cdot 1_R)=(mn)\cdot 1_R$, so this additive map is indeed a ring homomorphism. Positive characteristic affects which integers have the same image, without affecting uniqueness.

If homomorphisms need not preserve the identity, both the identity and the zero map are endomorphisms of $\mathbb Z$. The integers are no longer initial. The zero ring now has exactly one map to every ring, so it is initial.

**Taking spectra.** Return to unital homomorphisms. Taking spectra reverses arrows, so the initial ring $\mathbb Z$ gives the terminal affine scheme $\operatorname{Spec}\mathbb Z$.

![Applying Spec to the unique unital map from the integers to R reverses the arrow.](#fig-2)
*The anti-equivalence between rings and affine schemes gives a unique morphism from $\operatorname{Spec} R$ to $\operatorname{Spec}\mathbb Z$ in the bottom row.*

For any scheme $X$, these morphisms on affine opens agree on every affine open in a pairwise intersection. They therefore glue uniquely to the structure map $X\to\operatorname{Spec}\mathbb Z$.

## Properties

**Uniqueness.** Let $0$ be initial. For any $f\colon X\to Y$, the two maps from $0$ to $Y$ in the triangle are homotopic.

![The two maps from the initial object to X and Y form a commutative triangle with f.](#fig-1)
*Since $\operatorname{Map}_{\mathcal C}(0,Y)$ is contractible, so is the anima of homotopies $f\circ !_X\simeq !_Y$.*

If $0'$ is also initial, choose maps $0\to0'$ and $0'\to0$. Each composite is homotopic to the appropriate identity because the two endomorphism animae are contractible. Thus every map from $0$ to $0'$ is an equivalence. Whenever an initial object exists, the subanima of all initial objects in the [[core|core]] $\mathcal C^\simeq$ is contractible.

**Left adjoints preserve initial objects.** Let $L\colon\mathcal C\rightleftarrows\mathcal D\colon R$ be an [[adjunction|adjunction]] with $L\dashv R$. If $0$ is initial in $\mathcal C$, then for every $Y\in\mathcal D$,
$$
\operatorname{Map}_{\mathcal D}(L(0),Y)
\simeq\operatorname{Map}_{\mathcal C}(0,R(Y))\simeq *.
$$

**Strict initial objects.** A set $X$ admits a map to the empty set only if $X$ itself is empty. In general, an initial object $0$ is **strict** if every map into it is an equivalence.

In sets, in animae and in any [[infinity-topos|∞-topos]], $X\times(-)$ has a right adjoint. Hence $X\times 0$ is initial. A map $u\colon X\to 0$ gives a section of the projection $p_X$.

![Pairing the identity of X with u gives a section of the projection to X.](#fig-3)
*The composite is homotopic to the identity, so $X$ is a retract of the initial object $X\times 0$.*

For every $Y$, the anima $\operatorname{Map}(X,Y)$ is then a [[retract|retract]] of the contractible anima $\operatorname{Map}(X\times 0,Y)$ and hence contractible. Thus $X$ is initial, so $u$ is an equivalence by uniqueness.

In contrast, the evaluation homomorphism $\operatorname{ev}_0\colon\mathbb Z[t]\to\mathbb Z$ sends $t$ and $0$ to the same element. It is not an isomorphism, so the initial ring $\mathbb Z$ is not strict.

## Connections

An initial object of $\mathcal C$ is [[terminal-object|terminal]] in $\mathcal C^{\mathrm{op}}$. For $0$ initial, the [[pushout|pushout]] of the span $X\leftarrow 0\rightarrow Y$, when it exists, is the [[coproduct|coproduct]] $X\amalg Y$. An object that is both initial and terminal is a [[zero-object|zero object]].

**Motivic spaces.** Let $S$ be a quasi-compact quasi-separated scheme. On smooth $S$-schemes of finite presentation the sheaf represented by the empty scheme has values
$$
h_{\varnothing}(U)=
\begin{cases}
* & U=\varnothing,\\
\varnothing & U\ne\varnothing.
\end{cases}
$$
The projection $U\times_S\mathbb A^1_S\to U$ has a zero section, so the two schemes are either both empty or both nonempty. This gives $\mathbb A^1$-invariance. Thus $h_{\varnothing}$ is already a [[motivic-space|motivic space]]. For any motivic space $F$, the [[yoneda-lemma|Yoneda lemma]] and the sheaf condition for the empty cover give
$$
\operatorname{Map}(h_{\varnothing},F)\simeq F(\varnothing)\simeq *.
$$
Thus $h_{\varnothing}$ is initial. Any map $F\to h_{\varnothing}$ forces $F(U)$ to be empty for each nonempty $U$, so the map is an equivalence. Hence this initial object is strict. Among [[pointed-motivic-space|pointed motivic spaces]], the one-point motivic space is a zero object.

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
X\arrow[r,"{(\operatorname{id}_X,u)}"]\arrow[rr,bend right=28,"\operatorname{id}_X"'] & X\times 0\arrow[r,"p_X"] & X
\end{tikzcd}
```
