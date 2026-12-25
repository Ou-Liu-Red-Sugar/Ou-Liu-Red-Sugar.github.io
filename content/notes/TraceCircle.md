---
title: "The Circle in the Trace"
slug: the-circle-in-the-trace
date: 2026-12-25T00:00:00+08:00
lastmod: 2026-12-25T18:00:00+08:00
isCJKLanguage: false
math: true
traceSeries: true
draft: false
description: "Write categorical dimension as a natural transformation across symmetric monoidal categories. Its level gap leads to Gestalten, where Aut(dim) ≃ S¹ endows THH(A) with its circle action and singles out the universal trace."
tags:
  - Categorical Trace
  - Gestalten
  - Dualisable Objects
  - Topological Hochschild Homology
categories:
  - Mathematics
ShowToc: true
TocOpen: false
comments: true
---

<nav class="trace-path" aria-label="Series">
  <a href="/en/notes/from-the-trace/">Starting from the Trace in Linear Algebra</a> <span>Gestalten and traces · I</span>
</nav>

In the [opening note](/en/notes/from-trace-to-thh/), we evaluated the same categorical trace formula
$$
 \operatorname{tr}(\mathrm{id}_X)
 \;=\;\operatorname{ev}_X\circ\sigma_{X^\vee,X}\circ\operatorname{coev}_X
 \;\in\;\operatorname{Map}_{\mathcal C}(\mathbb 1,\mathbb 1)
$$
in two very different symmetric monoidal categories.

First, in the category of spans $(\mathsf{Span}(\mathcal C),\times,\ast)$ over a category with finite limits, the homotopy pullback of the diagonal along itself directly produced the circle power
$$
 \operatorname{tr}(\mathrm{id}_X)
 \;\simeq\;X\times_{X\times X}X
 \;\simeq\;X^{S^1}.
$$
Here the circle $S^1$ sits visibly in the exponent; when $\mathcal C=\mathsf{An}$, rotating a loop in the free loop space $\mathcal LX$ simply shifts its circle parameter.

Next, we turned to a noncommutative associative ring spectrum $A\in\mathrm{Alg}(\mathrm{Sp})$. Because noncommutative ring spectra lack coproducts, we passed one level up to the symmetric monoidal category $(\mathrm{Pr}^{\mathrm L}_{\mathrm{st}},\otimes,\mathrm{Sp})$ of presentable stable categories, took the trace of the identity on the right-module category $\mathrm{Mod}_A$, and evaluated at the sphere spectrum $\mathbb S$ to obtain the relative tensor product
$$
 \operatorname{tr}(\mathrm{id}_{\mathrm{Mod}_A})(\mathbb S)
 \;\simeq\;A\otimes_{A\otimes_{\mathbb S}A^{\mathrm{op}}}A
 \;\simeq\;\mathrm{THH}(A).
$$
In the commutative case $\mathrm{THH}(A)\simeq S^1\odot A$, the circle came directly from tensoring with $S^1$. In the noncommutative case, if we neither fall back on a bar resolution of $A$ nor break open $\mathrm{Mod}_A$, where in $\operatorname{tr}(\mathrm{id}_{\mathrm{Mod}_A})$ inside $\mathrm{Pr}^{\mathrm L}_{\mathrm{st}}$ is that circle hiding?

Push the question one step further. Given an arbitrary symmetric monoidal category $(\mathcal C,\otimes,\mathbb 1)$ and a dualisable object $X\in\mathcal C$, the definition of $\dim_{\mathcal C}(X)=\operatorname{tr}(\mathrm{id}_X)$ uses only tensor products, the symmetry isomorphism and duality pairings—never mentioning $S^1$. Can the operation of taking the trace recover the circle by itself?

Staring at a single fixed category $\mathcal C$ hits a wall immediately. In ordinary rational vector spaces $\mathcal C=\mathsf{Vect}_{\mathbb Q}$, the endomorphism anima of the tensor unit $\mathbb Q$ is just the <strong>[static object](/en/wiki/static-anima/)</strong> $\mathbb Q$ (all higher homotopy groups vanish); the plane $\mathbb Q^2$ evaluates to the number $2$, whose automorphism space is a single point, so the circle has evaporated completely and cannot be recovered from the single output $2$. Conversely, if we look only at $\mathsf{Span}(\mathsf{An})$, every object happens to be self-dual ($X^\vee=X$), so $\mathcal LX$ can be traversed backwards as well as rotated, making it hard to tell which symmetries come from the trace formula itself and which are accidental gifts of spans.

Because a single evaluation can either collapse genuine symmetries or mix in accidental ones, we should examine **the natural operation of taking categorical dimension itself**. Letting $\mathcal C$ range over symmetric monoidal categories (with symmetric monoidal functors as morphisms), every symmetric monoidal functor $\mathcal C\to\mathcal D$ preserves dualisable objects and sends endomorphisms of the unit in $\mathcal C$ to endomorphisms of the unit in $\mathcal D$. This defines two $\mathsf{An}$-valued functors on symmetric monoidal categories,
$$
 F(\mathcal C)\;=\;(\mathcal C^{\mathrm{dual}})^\simeq,\qquad
 G(\mathcal C)\;=\;\operatorname{Map}_{\mathcal C}(\mathbb 1,\mathbb 1),
$$
the groupoid core of dualisable objects and the endomorphism anima of the tensor unit. Sending $X\in F(\mathcal C)$ to $\dim_{\mathcal C}(X)=\operatorname{tr}(\mathrm{id}_X)$ assembles into a natural transformation
$$
 \dim\colon F\Longrightarrow G.
$$

In higher category theory, natural transformations from $F$ to $G$ together with their higher homotopies form a mapping anima $\operatorname{Nat}(F,G)$ in which $\dim$ is a point. Equipping every value $\dim_{\mathcal C}(X)\in G(\mathcal C)$ with a natural circle action amounts to mapping $BS^1$ pointedly into the path component of $\dim$ in $\operatorname{Nat}(F,G)$ and evaluating at each point; looping once at $\dim$ extracts the automorphism **group anima**
$$
 \operatorname{Aut}_{\operatorname{Nat}(F,G)}(\dim)
 \;\coloneqq\;\Omega_{\dim}\operatorname{Nat}(F,G).
$$
Our question—"can taking the trace recover the circle?"—now becomes a concrete calculation: does the automorphism group anima of this natural transformation satisfy
$$
 \operatorname{Aut}_{\operatorname{Nat}(F,G)}(\dim)
 \;\simeq\;S^1\;\simeq\;B\mathbb Z\,?
$$
On classifying spaces, this asks whether the connected component of $\dim$ in $\operatorname{Nat}(F,G)$ is $BS^1\simeq B^2\mathbb Z$, with second-order automorphism group $\Omega_{\mathrm{id}}\operatorname{Aut}(\dim)=\pi_1\operatorname{Aut}(\dim)\cong\mathbb Z$.

Crucially, the automorphism group anima must be the connected circle $S^1\simeq B\mathbb Z$, not the static group $\mathbb Z$. A static $\mathbb Z$-action on $\mathrm{THH}(A)$ would merely iterate a single self-equivalence; only the connected group anima $S^1\simeq B\mathbb Z$ induces a continuous circle action carrying every finite torsion subgroup $C_p\subset S^1$ needed for $\mathrm{TC}$, while also explaining why each individual rotation angle is homotopic to the identity ($\pi_0(S^1)=\ast$) and disappears upon $1$-categorical truncation.

## Classifying $F$ and $G$ together: Gestalten from the level gap {#gestalten-from-level-gap}

To compute the entire mapping anima $\operatorname{Nat}(F,G)$, the cleanest route is to ask how $F$ and $G$ are classified—can we represent both $F$ and $G$ by geometric objects and read off $\operatorname{Nat}(F,G)$ at once via the Yoneda lemma?

Putting $F$ and $G$ side by side immediately exposes a **categorical level gap**:

- $F(\mathcal C)=(\mathcal C^{\mathrm{dual}})^\simeq$ picks out a **dualisable object** inside $\mathcal C$, probing level-$1$ categorical and duality structure;

- $G(\mathcal C)=\operatorname{Map}_{\mathcal C}(\mathbb 1,\mathbb 1)$ picks out a **scalar point** in the endomorphism anima of the unit (a commutative monoid in $\mathsf{An}$ under composition), probing level-$0$ anima structure.

In ordinary algebraic geometry, picking a geometric point and picking a scalar function value are both classified within the same category of commutative rings $\mathrm{CAlg}$ (say by $k[t]$). Here $F$ lives at the level of categories while $G$ lives at the level of scalar anima (and higher traces on $\mathrm{Mod}_A\in\mathrm{Pr}^{\mathrm L}_{\mathrm{st}}$ climb higher still). Representing $F$ and $G$ inside **a single geometric category** requires test "coordinate rings" that weld level-$0$ scalar commutative monoids $R_0$, level-$1$ symmetric monoidal presentable categories $R_1$, and higher levels $R_2,\ldots$ into one coherent tower. This is the starting point of **Gestalten**, developed by Peter Scholze and Germán Stefanich (following the notation of [Bastiaan Cnossen’s lecture notes](https://animarium.org/gestalten/) and [Scholze’s notes](https://people.mpim-bonn.mpg.de/scholze/Gestalten.pdf#page=5)).

{{< definition id="def-gestalten" title="Stefanich rings, Gestalten and $j$-affine objects" >}}
Fix $\kappa=\aleph_1$ and set $0\mathrm{Pr}=\mathsf{An}$, $1\mathrm{Pr}=\mathrm{Pr}^{\mathrm L}_\kappa$ (whose objects are $\kappa$-presentable categories and whose morphisms preserve small colimits and $\kappa$-compact objects), and inductively $j\mathrm{Pr}$, whose tensor units form the initial absolute base ring $\mathbb P=(\ast,\mathsf{An},1\mathrm{Pr},\ldots)$. A **Stefanich ring** $R\in\mathrm{StRing}$ is a tower of commutative algebras $(R_0,R_1,R_2,\ldots)$ with $R_j\in\mathrm{CAlg}(j\mathrm{Pr})$ locked across adjacent levels by enriched endomorphisms of the tensor unit; in particular, between levels $1$ and $0$,
$$
 R_0\;\simeq\;\operatorname{Map}_{R_1}(\mathbb 1,\mathbb 1)\;\in\;\mathrm{CAlg}(\mathsf{An}),
$$
recording multiplication and homotopies over $\mathbb P$ without presupposing addition or a base field. Set $\mathrm{Gest}\coloneqq\mathrm{StRing}^{\mathrm{op}}$ and write $\operatorname{Gest}(A)$ for the geometric object corresponding to $A\in\mathrm{StRing}$. For every $j\ge 0$, the forgetful functor $(-)_j\colon\mathrm{StRing}\to\mathrm{CAlg}(j\mathrm{Pr})$ admits a fully faithful left adjoint $i_j\colon\mathrm{CAlg}(j\mathrm{Pr})\hookrightarrow\mathrm{StRing}$ ([Cnossen, Corollary 5.9](https://animarium.org/gestalten/entry/inclusion-n-affine-a-algebras/index.html)); an object of the form $\operatorname{Gest}(i_j C)$ is called a **$j$-affine Gestalt**.
{{< /definition >}}

Evaluating on Stefanich rings $R$ (any small symmetric monoidal category embeds into a Stefanich ring via presheaves without altering unit endomorphisms, so no test case is lost), $F$ and $G$ become two functors on $\mathrm{Gest}$,
$$
 \mathfrak D(R)\;=\;(R_1^{\mathrm{dual}})^\simeq,\qquad
 \mathbb A^1_0(R)\;=\;R_0\;\simeq\;\operatorname{Map}_{R_1}(\mathbb 1,\mathbb 1),
$$
connected by $\dim\colon\mathfrak D\to\mathbb A^1_0$. Using the adjunctions $i_j\dashv(-)_j$, we represent $G=\mathbb A^1_0$ immediately and isolate what is needed for $F=\mathfrak D$:

1. **$0$-affine representation of the scalar line $\mathbb A^1_0$**: Picking an element of $R_0\in\mathrm{CAlg}(\mathsf{An})$ is classified by the free $\mathbb E_\infty$-anima on one point, $\operatorname{Free}_{\mathbb E_\infty}(\ast)$. Composing with $i_0\dashv(-)_0$ gives
   $$
    \operatorname{Map}_{\mathrm{StRing}}\bigl(i_0\operatorname{Free}_{\mathbb E_\infty}(\ast),\,R\bigr)
    \;\simeq\;\operatorname{Map}_{\mathrm{CAlg}(\mathsf{An})}\bigl(\operatorname{Free}_{\mathbb E_\infty}(\ast),\,R_0\bigr)
    \;\simeq\;R_0\;=\;\mathbb A^1_0(R),
   $$
   so $\mathbb A^1_0\simeq\operatorname{Gest}\bigl(i_0\operatorname{Free}_{\mathbb E_\infty}(\ast)\bigr)$ is $0$-affine. Consequently, whenever a Gestalt $\mathfrak X\simeq\operatorname{Gest}(\mathcal A)$ is represented by $\mathcal A\in\mathrm{StRing}$, its entire space of natural scalar functions is simply the level-$0$ anima of $\mathcal A$:
   $$
    \operatorname{Map}_{\mathrm{Gest}}\bigl(\operatorname{Gest}(\mathcal A),\,\mathbb A^1_0\bigr)
    \;\simeq\;\operatorname{Map}_{\mathrm{StRing}}\bigl(i_0\operatorname{Free}_{\mathbb E_\infty}(\ast),\,\mathcal A\bigr)
    \;\simeq\;\mathcal A_0.
   $$

2. **$1$-affine representation problem for $\mathfrak D$**: Because $\mathfrak D(R)=(R_1^{\mathrm{dual}})^\simeq$ depends only on $R_1\in\mathrm{CAlg}(1\mathrm{Pr})$, representing $\mathfrak D$ by a $1$-affine ring $\mathcal A=i_1\mathcal U$ via $i_1\dashv(-)_1$ requires a natural equivalence
   $$
    \operatorname{Map}_{\mathrm{StRing}}(i_1\mathcal U,R)
    \;\simeq\;\operatorname{Map}_{\mathrm{CAlg}(1\mathrm{Pr})}(\mathcal U,R_1)
    \;\simeq\;(R_1^{\mathrm{dual}})^\simeq.
   $$
   Once such a symmetric monoidal category $\mathcal U$ (with universal dualisable object $u$ corresponding to $\mathrm{id}_{\mathcal U}$) is found, the corollary above collapses the entire mapping anima to unit endomorphisms in $\mathcal U$:
   $$
    \operatorname{Map}_{\mathrm{Gest}}(\mathfrak D,\mathbb A^1_0)
    \;\simeq\;\mathcal A_0
    \;\simeq\;\operatorname{Map}_{\mathcal U}(\mathbb 1_{\mathcal U},\mathbb 1_{\mathcal U}).
   $$
   Everything now comes down to one concrete question: **what is the symmetric monoidal category freely generated by a single dualisable object?**

## Representing $\mathfrak D$: the universal dualisable object and $\operatorname{Aut}(\dim)$ {#universal-point}

Before adding small colimits, let us build this small symmetric monoidal category by hand: what are the minimal building blocks required by a single dualisable object?

First, we need two signed points to separate the object from its dual: $+$ for the object itself and $-$ for its dual (in a general symmetric monoidal category $X$ and $X^\vee$ need not be equivalent—think of $\mathrm{Mod}_A$ and $\mathrm{Mod}_{A^{\mathrm{op}}}$ for noncommutative $A$—so $+$ and $-$ cannot be merged). Finite tuples of $+$ and $-$ represent tensor products, and the empty set $\varnothing$ represents the unit $\mathbb 1$.

Next, inspect the morphisms and homotopies generated by duality between signed points:

- **Elementary arcs**: Beyond identity intervals on $+$ and $-$, coevaluation $\operatorname{coev}\colon\varnothing\to -\sqcup +$ is a left-hand cup creating a negative and a positive point out of $\varnothing$, while symmetry followed by evaluation $\operatorname{ev}\circ\sigma\colon -\sqcup +\to\varnothing$ is a right-hand cap pairing them back into $\varnothing$.

- **Straightening and closing**: Joining one end of a cup to the matching end of a cap while leaving one incoming and one outgoing end free forms an S-bend, which the triangle identities straighten homotopically to an identity interval; joining both pairs of ends closes the strand into an oriented circle $d\colon\varnothing\to\varnothing$ with no free ends left to pull back to $\varnothing$.

- **Retaining deformation spaces**: In an $\infty$-category, straightening an S-bend or sliding a closed circle around requires more than recording static diffeomorphism classes: we must retain the full homotopy type of orientation-preserving diffeomorphisms fixing boundary collars, or every nontrivial motion of the circle disappears at the outset.

Putting these pieces together verbatim gives the oriented $1$-bordism category.

{{< definition id="def-bord1" title="The oriented $1$-bordism category $\mathrm{Bord}^{\mathrm{or}}_1$" >}}
The **oriented $1$-bordism $\infty$-category** $\mathcal B=\mathrm{Bord}^{\mathrm{or}}_1$ has finite oriented $0$-manifolds (finite sets of signed points) as objects, compact oriented $1$-manifolds $W$ equipped with boundary identifications $\partial W\simeq(-P)\sqcup Q$ (disjoint unions of oriented intervals and circles) as morphisms from $P$ to $Q$, and mapping animae retaining the spaces of orientation-preserving diffeomorphisms fixing boundary collars; composition glues along boundary collars, and disjoint union $\sqcup$ provides the symmetric monoidal structure with unit $\varnothing$.
{{< /definition >}}

Inside $\mathcal B$, cups and caps pair $+$ with $-$, and the categorical dimension of $+$ is literally the single closed circle
$$
 d\;=\;\dim_{\mathcal B}(+)\;=\;\bigl(\varnothing\xrightarrow{\;S^1\;}\varnothing\bigr).
$$
The **$1$-dimensional Cobordism Hypothesis** ([Lurie, Proposition 4.2.1](https://www.math.ias.edu/~lurie/papers/cobordism.pdf#page=92); [Harpaz, Theorem 1.1](https://arxiv.org/pdf/1210.0229#page=2); [Steinebrunner, Theorem 3.12](https://arxiv.org/pdf/1811.11654#page=15)) confirms that nothing extraneous was added or omitted: for any symmetric monoidal category $\mathcal M$, evaluation at $+$ is an equivalence
$$
 \operatorname{Fun}^{\otimes}(\mathcal B,\mathcal M)^\simeq
 \xrightarrow[\;\sim\;]{\;Z\mapsto Z(+)\;}
 (\mathcal M^{\mathrm{dual}})^\simeq.
$$

To place the small category $\mathcal B$ into $1\mathrm{Pr}=\mathrm{Pr}^{\mathrm L}_\kappa$, we freely adjoin small colimits via presheaves $\mathcal P(\mathcal B)=\operatorname{Fun}(\mathcal B^{\mathrm{op}},\mathsf{An})$ equipped with **Day convolution** ($y(P)\otimes y(Q)\simeq y(P\sqcup Q)$ extended colimit-preservingly in each variable, with unit $y(\varnothing)$; [Lurie, *Higher Algebra* 4.8.1.10–13](https://www.math.ias.edu/~lurie/papers/HA.pdf#page=710)). Compactness matches automatically: representable presheaves are completely compact and closed under Day convolution, placing $\mathcal P(\mathcal B)$ in $\mathrm{CAlg}(1\mathrm{Pr})$; conversely, in any $R_1\in\mathrm{CAlg}(1\mathrm{Pr})$ the unit $\mathbb 1$ is $\kappa$-compact, so every dualisable $X\in R_1^{\mathrm{dual}}$ satisfies $\operatorname{Map}_{R_1}(X,-)\simeq\operatorname{Map}_{R_1}(\mathbb 1,X^\vee\otimes-)$, preserves $\kappa$-filtered colimits, and is automatically $\kappa$-compact. Thus the colimit-preserving extension $\mathcal P(\mathcal B)\to R_1$ of any bordism functor $\mathcal B\to R_1$ automatically preserves $\kappa$-compact objects (see [Adam Dauser, MFO Report 37/2026, p. 12](https://publications.mfo.de/bitstream/handle/mfo/4464/OWR_2026_37.pdf?sequence=1#page=12)).

Setting
$$
 \mathcal A\;=\;i_1\mathcal P(\mathcal B),\qquad
 u\;=\;y(+)\in\mathcal A_1,
$$
and chaining $i_1\dashv(-)_1$, Day extension and the $1$-dimensional Cobordism Hypothesis together gives a natural equivalence for all $R\in\mathrm{StRing}$,
$$
 \operatorname{Map}_{\mathrm{StRing}}(\mathcal A,R)
 \;\simeq\;\operatorname{Map}_{\mathrm{CAlg}(1\mathrm{Pr})}\bigl(\mathcal P(\mathcal B),R_1\bigr)
 \;\simeq\;\operatorname{Fun}^{\otimes}(\mathcal B,R_1)^\simeq
 \;\simeq\;\mathfrak D(R),
$$
exhibiting $\mathfrak D\simeq\operatorname{Gest}(\mathcal A)$ as a $1$-affine Gestalt with universal dualisable point $u=y(+)$.

Substituting $\mathcal U=\mathcal P(\mathcal B)$ into our reduction formula and using full faithfulness of the symmetric monoidal Yoneda embedding $y\colon\mathcal B\hookrightarrow\mathcal P(\mathcal B)$ now computes the entire space of natural scalar functions in one stroke:
$$
 \operatorname{Map}_{\mathrm{Gest}}(\mathfrak D,\mathbb A^1_0)
 \;\simeq\;\mathcal A_0
 \;\simeq\;\operatorname{Map}_{\mathcal P(\mathcal B)}\bigl(y(\varnothing),y(\varnothing)\bigr)
 \;\simeq\;\operatorname{Map}_{\mathcal B}(\varnothing,\varnothing).
$$
The right-hand side is the moduli anima of compact closed oriented $1$-manifolds. Every such manifold is a disjoint union of $m\ge 0$ oriented circles: a single circle has automorphism group $\mathrm{Diff}^+(S^1)$ and classifying component $B\mathrm{Diff}^+(S^1)$, while $m$ circles also carry the permutation action of $\Sigma_m$ ([Steinebrunner, Lemma 5.8](https://arxiv.org/pdf/1811.11654#page=22)).

Write $\mathbb T=\mathbb R/\mathbb Z\cong S^1$ for rigid rotations. For any $g\in\mathrm{Diff}^+(S^1)$, pre-rotating by $r_{-g(0)}\circ g$ fixes $0\in\mathbb R/\mathbb Z$ and lifts uniquely to a smooth $f\colon\mathbb R\to\mathbb R$ with $f(0)=0$, $f(t+1)=f(t)+1$ and $f'(t)>0$; linear interpolation $f_s(t)=(1-s)f(t)+st$ ($s\in[0,1]$) preserves positive derivative and periodicity throughout, contracting the basepoint-fixing fibre onto $\mathrm{id}_{S^1}$. Hence $\mathbb T\hookrightarrow\mathrm{Diff}^+(S^1)$ is a homotopy equivalence, $B\mathrm{Diff}^+(S^1)\simeq B\mathbb T$, and the natural scalar function space decomposes by circle count $m\ge 0$ into the free $\mathbb E_\infty$-anima (where $h\Sigma_m$ denotes homotopy orbits; see [Definition 4](#def-borel) below)
$$
 \operatorname{Map}_{\mathrm{Gest}}(\mathfrak D,\mathbb A^1_0)
 \;\simeq\;\coprod_{m\ge 0}\bigl((B\mathbb T)^m\bigr)_{h\Sigma_m}
 \;\simeq\;\operatorname{Free}_{\mathbb E_\infty}(B\mathbb T).
$$

<figure id="trace-fig-1" class="trace-figure">
  <a href="/notebook/trace/en/fig-03-disjoint-circles.svg" data-trace-view="image" aria-label="Enlarge figure 1 · Natural scalar functions and symmetries from the empty bordism, one circle, and two circles">
    <picture>
      <source media="(max-width: 630px)" srcset="/notebook/trace/en/compact/fig-03-disjoint-circles.svg">
      <img src="/notebook/trace/en/fig-03-disjoint-circles.svg" alt="Natural scalar functions and symmetries from the empty bordism, one circle, and two circles" width="838" height="250" loading="lazy" decoding="async">
    </picture>
  </a>
</figure>

**Figure 1. Reading natural scalar functions from closed bordisms.** Connected components are indexed by the number of closed circles $m=0,1,2,\ldots$, corresponding to $1,\dim,\dim^2,\ldots$ with pointwise multiplication given by disjoint union. Apart from the unit $m=0$, only the single-circle component $m=1$ is indecomposable.

Evaluated at the universal point $u=y(+)$, universal dimension corresponds to $\dim_{\mathcal P(\mathcal B)}(u)=y(d)$, landing right in the single-circle component $m=1$, namely $B\mathbb T$. Looping at $\dim$ answers our opening question in the affirmative:
$$
 \operatorname{Aut}_{\operatorname{Map}_{\mathrm{Gest}}(\mathfrak D,\mathbb A^1_0)}(\dim)
 \;=\;\Omega_{\dim}(B\mathbb T)
 \;\simeq\;\mathbb T\;=\;S^1\;\simeq\;B\mathbb Z.
$$
Even if we put the bordism pictures away and look purely at the multiplicative monoid of natural scalar functions, $\dim$ is the unique indecomposable non-unit component in $\pi_0\simeq(\mathbb N,+)$; multiplication alone isolates its $B\mathbb T$ component and its loop group $\mathbb T$. The circle really lives inside the automorphism group of categorical dimension itself.

## The induced circle action and the free-loop test {#rotation}

Restricting $M=\operatorname{Map}_{\mathrm{Gest}}(\mathfrak D,\mathbb A^1_0)\simeq\operatorname{Free}_{\mathbb E_\infty}(B\mathbb T)$ to the single-circle component $M_1\simeq B\mathbb T$ containing $\dim$ shows how $\operatorname{Aut}(\dim)\simeq\mathbb T$ acts on every concrete dimension. For any $R\in\mathrm{StRing}$ and $Y\in\mathfrak D(R)$, evaluation at $Y$ gives a pointed map
$$
 \mathrm{ev}_Y\colon M_1\simeq B\mathbb T
 \longrightarrow R_0\simeq\operatorname{Map}_{R_1}(\mathbb 1,\mathbb 1)
$$
sending $\dim$ to $\dim_{R_1}(Y)$; taking based loops yields the group-anima homomorphism
$$
 \mathbb T\;\simeq\;\Omega_{\dim}M_1
 \xrightarrow{\;\Omega\mathrm{ev}_Y\;}
 \Omega_{\dim(Y)}R_0
 \;=\;\operatorname{Aut}_{R_0}\bigl(\dim_{R_1}(Y)\bigr),
$$
the canonical circle action on $\dim_{R_1}(Y)$. Geometrically, probing $\mathfrak D\simeq\operatorname{Gest}(\mathcal A)$ exclusively with $0$-affine targets $\operatorname{Gest}(i_0C)$ factors via $i_0\dashv(-)_0$ through the [$0$-affinisation over the absolute base](https://animarium.org/gestalten.pdf#page=94), $\operatorname{Aff}_0(\mathfrak D)=\operatorname{Gest}(i_0\mathcal A_0)$, whose $R$-points satisfy
$$
 \operatorname{Aff}_0(\mathfrak D)(R)
 \;\simeq\;\operatorname{Map}_{\mathrm{CAlg}(\mathsf{An})}\bigl(\mathcal A_0,R_0\bigr)
 \;\simeq\;\operatorname{Map}(B\mathbb T,R_0),
$$
so $\mathfrak D\to\operatorname{Aff}_0(\mathfrak D)\simeq(\mathbb A^1_0)^{B\mathbb T}$ sends every dualisable object to its dimension together with this circle action.

For an arbitrary symmetric monoidal $\infty$-category $\mathcal M$ (not assumed in $1\mathrm{Pr}$), passing to a larger universe $\mathbb V$ in which $\mathcal M$ is small and setting $R=i_1\mathcal P_{\mathbb V}(\mathcal M)$ sends any $Y\in\mathcal M^{\mathrm{dual}}$ via the symmetric monoidal Yoneda embedding to $y(Y)\in\mathfrak D(R)$ while preserving $R_0\simeq\operatorname{Map}_{\mathcal M}(\mathbb 1,\mathbb 1)$. Unwinding level $0$ along $p_{y(Y)}\colon\mathcal A\to R$ matches restricting the unique bordism functor $Z_Y\colon\mathcal B\to\mathcal M$ with $Z_Y(+)\simeq Y$ to the single-circle component:
$$
 B\mathbb T\xrightarrow{\;\sim\;}B\mathrm{Diff}^+(S^1)
 \longhookrightarrow\operatorname{Map}_{\mathcal B}(\varnothing,\varnothing)
 \xrightarrow{\;Z_Y\;}\operatorname{Map}_{\mathcal M}(\mathbb 1,\mathbb 1).
$$
Only symmetric monoidal $(\infty,1)$-categorical structure is needed because $\operatorname{Map}_{\mathcal M}(\mathbb 1,\mathbb 1)$ already retains all equivalences and higher homotopies among endomorphisms of the unit.

Let us test our first two examples. In $\mathcal M=\mathsf{Vect}_{\mathbb Q}$, the unit endomorphism anima $\mathbb Q$ is a static object, so any map from connected $B\mathbb T$ into $\mathbb Q$ is constant and $\mathbb T\to\Omega_2(\mathbb Q)=\{\mathrm{id}_2\}$ is trivial; moreover $\mathfrak D(i_1\mathsf{Vect}_{\mathbb Q})\to\mathbb Q$ kills $\mathrm{GL}_n(\mathbb Q)$ (such as $\mathbb Q^\times$ on a line) while missing negative and non-integer rationals like $-1$, confirming that $\mathfrak D\to\operatorname{Aff}_0(\mathfrak D)$ is not an equivalence and $\mathfrak D$ is not $0$-affine.

In spans of animae $\mathcal M=(\mathsf{Span}(\mathsf{An}),\times,\ast)$, forgetting signs turns each $1$-bordism into a cospan $P\to W\leftarrow Q$; applying $X^{(-)}=\operatorname{Map}(-,X)$ contravariantly sends gluing pushouts to span pullbacks, disjoint unions to products, and $\varnothing$ to $\ast$:
$$
 (P\longrightarrow W\longleftarrow Q)
 \;\longmapsto\;
 \bigl(X^P\longleftarrow X^W\longrightarrow X^Q\bigr).
$$
Since $+$ goes to $X$, the Cobordism Hypothesis identifies this contravariant power functor with $Z_X$.

<figure id="trace-fig-2" class="trace-figure">
  <a href="/notebook/trace/en/fig-01-intervals-to-circle.svg" data-trace-view="image" aria-label="Enlarge figure 2 · Join two intervals at one end and then identify the two free ends">
    <picture>
      <source media="(max-width: 630px)" srcset="/notebook/trace/en/compact/fig-01-intervals-to-circle.svg">
      <img src="/notebook/trace/en/fig-01-intervals-to-circle.svg" alt="Join two intervals at one end and then identify the two free ends" width="824" height="270" loading="lazy" decoding="async">
    </picture>
  </a>
</figure>

**Figure 2. Gluing two intervals and the diagonal pullback.** The blue arc $I$ runs downwards and the orange arc $J$ runs upwards. Joining one pair of ends leaves one incoming and one outgoing end free (left); joining the remaining ends (right) reads $(0_I,1_I)$ and $(1_J,0_J)$ across the upper and lower cuts.

Cutting the closed circle $d=(\varnothing\xrightarrow{S^1}\varnothing)$ along the vertical dashed line on the right of Figure 2 into a left cup $I=[0,1]$ and a right cap $J=[0,1]$ recovers the [diagonal pullback of the opening note](/en/notes/from-trace-to-thh/#trace-in-spans). On a single interval $I$, constant paths and endpoint evaluation factor the diagonal as
$$
 X\xrightarrow[\;\sim\;]{\;c\;}X^I
 \xrightarrow{\;(\mathrm{ev}_0,\mathrm{ev}_1)\;}X\times X,
$$
where $\gamma_s(t)=\gamma((1-s)t)$ slides the right endpoint freely to invert $c$. Joining only $1_I$ to $0_J$ (Figure 2, left) leaves a contractible long interval $X^I\times_X X^J\simeq X$ giving the identity span; joining the remaining ends (Figure 2, right) reverses the endpoint order on the second arc—exposing the symmetry swap hidden by $\sigma\circ\Delta=\Delta$ in the opening note—and computes
$$
 Z_X(d)\;\simeq\;X^I\times_{X^2}X^J
 \;\simeq\;X\times_{X\times X}X
 \;\simeq\;X^{S^1}\;=\;\mathcal LX.
$$
Counterclockwise rotation of the source circle by $u\in\mathbb T$ acts contravariantly on $X^{(-)}$, so as a left action it precomposes with the inverse rotation:
$$
 (u\cdot\gamma)(z)\;=\;\gamma(u^{-1}z).
$$

For each fixed $u\in\mathbb T$, a path back to $1\in\mathbb T$ makes $u\cdot(-)\colon\mathcal LX\to\mathcal LX$ homotopic to the identity. To verify that the full circle action is nontrivial, take $X=S^1$ and the loop $\gamma_m(z)=z^m\in\mathcal LS^1$ of winding number $m$, let $u=e^{2\pi it}$ run once counterclockwise around $\mathbb T$, and evaluate at $1\in S^1$:
$$
 \mathbb T\xrightarrow{\;u\mapsto u\cdot\gamma_m\;}
 \mathcal LS^1\xrightarrow{\;\mathrm{ev}_1\;}S^1,
 \qquad u\longmapsto u^{-m}.
$$

<figure id="trace-fig-3" class="trace-figure">
  <a href="/notebook/trace/en/fig-02-bordism-circle/" data-trace-view="lab" aria-label="Open interactive figure 3 · Orbit of the identity loop under circle rotation">
    <picture>
      <source media="(max-width: 630px)" srcset="/notebook/trace/en/compact/fig-02-bordism-circle.svg">
      <img src="/notebook/trace/en/fig-02-bordism-circle.svg" alt="Rotate the parameter of the identity loop counterclockwise, read its clockwise orbit at 1, and lift the angle to the real line" width="835" height="234" loading="lazy" decoding="async">
    </picture>
  </a>
</figure>

**Figure 3. Orbit of the identity loop under rotation.** Set $u=e^{2\pi it}$. At $t=1/4$, $u$ reaches $i$ while evaluation at $1\in S^1$ reads $-i$. Switch to $\gamma_2$ in the [interactive diagram](/notebook/trace/en/fig-02-bordism-circle/): half a turn of $u$ already returns the value at $1$ to $1$, and a full turn winds backwards twice.

If the $\mathbb T$-action on $\mathcal LS^1$ could be trivialised homotopically, every orbit loop $u\mapsto u\cdot\gamma_m$ would contract in $\mathcal LS^1$ and remain contractible after $\mathrm{ev}_1$; yet for $m=1$ in Figure 3, the readout at $1$ winds $-1$ times (its lift to $\mathbb R$ runs from $0$ to $-1$), even though at each instant the loop $z\mapsto u^{-1}z$ retains winding number $+1$.

This single test object $X=S^1$ also separates all natural circle actions on universal dimension. Equipping $\dim$ with a natural $\mathbb T$-action amounts to choosing a pointed map $B\mathbb T\to B\operatorname{Aut}(\dim)\simeq B\mathbb T\simeq K(\mathbb Z,2)$. Because $H^2(B\mathbb T;\mathbb Z)\cong\mathbb Z$ with vanishing lower reduced cohomology, the mapping anima of natural circle actions is a static object indexed by $\mathbb Z$:
$$
 \operatorname{Map}_*\bigl(B\mathbb T,B\operatorname{Aut}(\dim)\bigr)
 \;\simeq\;\mathbb Z,
$$
where $k\in\mathbb Z$ pulls back the standard action ($k=1$) along $u\mapsto u^k$. In the [action mode of Figure 3](/notebook/trace/en/fig-02-bordism-circle/#action), fixing $\gamma_1$ and turning $u$ once under action $k$ reads $u^{-k}$ at $1\in S^1$, lifting from $0$ to $-k$ on $\mathbb R$.

This settles loop reversal as well. Reversal $r(\gamma)(z)=\gamma(\bar z)$ is natural in all spaces $X$ and satisfies $r(u\cdot\gamma)=u^{-1}\cdot r(\gamma)$. Action $k=-1$ merely rotates the parameter backwards while keeping every loop in the winding-$+1$ component of $\mathcal LS^1$; reversal $r$, by contrast, sends $\gamma_1$ (winding $+1$) across to $\gamma_{-1}$ (winding $-1$). Because $\operatorname{Aut}(\dim)\simeq\mathbb T$ is connected, every element is homotopic to $\mathrm{id}_{\dim}$ and preserves connected components of $\dim_{\mathcal M}(Y)$, ruling out $r$ as a natural automorphism of categorical dimension across general symmetric monoidal categories.

Reflecting the geometric circle reverses its orientation in $\mathcal B$, giving an orientation-preserving isomorphism from $\dim_{\mathcal B}(-)$ to $\dim_{\mathcal B}(+)$ that evaluates to a natural equivalence between two different inputs, $\dim_{\mathcal M}(Y^\vee)\xrightarrow{\sim}\dim_{\mathcal M}(Y)$. Only when $Y$ carries an extra symmetric self-duality $Y\simeq Y^\vee$—as every space $X$ in spans happens to do—does this comparison close into a reflection involution $r$ on a single output.

## The Morita category of associative ring spectra and right-module dimension {#morita}

Now return to our third stage: a noncommutative associative ring spectrum $A\in\mathrm{Alg}(\mathrm{Sp}_{\mathbb U})$ and its right-module category $Y=\mathrm{Mod}_A\in\mathcal M=\mathrm{Pr}^{\mathrm L}_{\mathrm{st},\mathbb U}$, where [the opening note](/en/notes/from-trace-to-thh/#noncommutative-thh) defined
$$
 \mathrm{THH}(A)\;\coloneqq\;\dim_{\mathcal M}(\mathrm{Mod}_A)(\mathbb S)
 \;\simeq\;A\otimes_{A\otimes_{\mathbb S}A^{\mathrm{op}}}A.
$$
Embedding $\mathcal M$ (with $\mathbb U$-colimit-preserving exact functors) into the presheaf Stefanich ring $R=i_1\mathcal P_{\mathbb V}(\mathcal M)$ in a larger universe $\mathbb V$ imposes neither commutativity nor extra $1\mathrm{Pr}$-compactness on $A$. Since colimit-preserving endofunctors of $\mathrm{Sp}$ are determined by evaluation at $\mathbb S$, level $0$ is identified via
$$
 R_0\;\simeq\;\operatorname{Map}_{\mathcal M}(\mathrm{Sp},\mathrm{Sp})
 \xrightarrow[\;\sim\;]{\;H\mapsto H(\mathbb S)\;}
 \mathrm{Sp}_{\mathbb U}^\simeq.
$$
Evaluating the single-circle component $M_1\simeq B\mathbb T$ at $y(\mathrm{Mod}_A)$ and then at $\mathbb S$ immediately produces a pointed map $B\mathbb T\to\mathrm{Sp}_{\mathbb U}^\simeq$, making $\mathrm{THH}(A)\in\operatorname{Fun}(B\mathbb T,\mathrm{Sp}_{\mathbb U})$ a spectrum with a $\mathbb T$-action. Because this action depends only on the point $y(\mathrm{Mod}_A)\in\mathfrak D(R)$, any equivalence $\mathrm{Mod}_A\simeq\mathrm{Mod}_B$ (such as $B=M_r(A)$) yields **$\mathbb T$-equivariant Morita invariance** $\mathrm{THH}(A)\simeq\mathrm{THH}(B)$ in $\operatorname{Fun}(B\mathbb T,\mathrm{Sp}_{\mathbb U})$.

To see this circle action directly on $A$ itself—and why noncommutativity of $A$ never obstructs rotation—we change the morphisms between ring spectra. Inside $(\mathrm{Alg}(\mathrm{Sp}_{\mathbb U}),\otimes_{\mathbb S},\mathbb S)$ with ring homomorphisms, a noncommutative $A$ is not dualisable because $A\otimes_{\mathbb S}A^{\mathrm{op}}$ generally admits no ring map back to $\mathbb S$. Relaxing morphisms from ring maps to bimodule spectra brings us to the **Morita category**.

{{< definition id="def-morita" title="The Morita category of associative ring spectra" >}}
The **Morita $(\infty,1)$-category** $\mathrm{Mor}(\mathrm{Sp}_{\mathbb U})$ of associative ring spectra (the underlying $(\infty,1)$-category of the Morita $(\infty,2)$-category $\mathrm{Alg}_1(\mathrm{Sp}_{\mathbb U})$ obtained by discarding non-invertible bimodule maps; [Lurie, *Higher Algebra* §§4.4, 4.8.4](https://www.math.ias.edu/~lurie/papers/HA.pdf#page=746)) is assembled from:

- **Objects**: associative ring spectra $A\in\mathrm{Alg}(\mathrm{Sp}_{\mathbb U})$;

- **Morphisms and mapping animae**: $1$-morphisms from $A$ to $B$ are $(A,B)$-bimodule spectra ${}_A P_B\in{}_A\mathrm{Bimod}_B\simeq\mathrm{Mod}_{A^{\mathrm{op}}\otimes_{\mathbb S}B}$, with $\operatorname{Map}_{\mathrm{Mor}(\mathrm{Sp}_{\mathbb U})}(A,B)\simeq({}_A\mathrm{Bimod}_B)^\simeq$;

- **Composition and identities**: relative tensor product ${}_A(P\otimes_B Q)_C$ with identity ${}_A A_A$ (matching composition of colimit-preserving functors $M\mapsto M\otimes_A P$ under the higher Eilenberg–Watts equivalence $\operatorname{Fun}^{\mathrm L}(\mathrm{Mod}_A,\mathrm{Mod}_B)\simeq{}_A\mathrm{Bimod}_B$, thereby inheriting all higher associativity coherences);

- **Symmetric monoidal structure**: exterior smash product $-\otimes_{\mathbb S}-$ with unit $\mathbb S$, whose endomorphism anima is $\operatorname{Map}_{\mathrm{Mor}(\mathrm{Sp}_{\mathbb U})}(\mathbb S,\mathbb S)\simeq({}_{\mathbb S}\mathrm{Bimod}_{\mathbb S})^\simeq\simeq\mathrm{Sp}_{\mathbb U}^\simeq$.
{{< /definition >}}

Inside $\mathrm{Mor}(\mathrm{Sp}_{\mathbb U})$, every associative ring spectrum $A$ is dualisable with dual $A^{\mathrm{op}}$: $A$ itself viewed as an $(\mathbb S,A^{\mathrm{op}}\otimes_{\mathbb S}A)$-bimodule gives $\operatorname{coev}_A\colon\mathbb S\to A^{\mathrm{op}}\otimes_{\mathbb S}A$, and viewed as an $(A\otimes_{\mathbb S}A^{\mathrm{op}},\mathbb S)$-bimodule gives $\operatorname{ev}_A\colon A\otimes_{\mathbb S}A^{\mathrm{op}}\to\mathbb S$. The isomorphism $(A\otimes_{\mathbb S}A)\otimes_{A\otimes_{\mathbb S}A^{\mathrm{op}}}A\simeq{}_A A_A$ verifies the triangle identities, and the bordism functor $Z_A\colon\mathcal B\to\mathrm{Mor}(\mathrm{Sp}_{\mathbb U})$ sending $+\mapsto A$ evaluates on $B\mathbb T$ to factorisation homology $\int_{S^1}A$ ([Lurie, Example 4.2.2](https://www.math.ias.edu/~lurie/papers/cobordism.pdf#page=92)). Composing with the fully faithful symmetric monoidal right-module embedding ([Lurie, Theorems 4.8.4.1, 4.8.4.6](https://www.math.ias.edu/~lurie/papers/HA.pdf#page=746))
$$
 \mathrm{Mod}_{(-)}\colon\mathrm{Mor}(\mathrm{Sp}_{\mathbb U})\longhookrightarrow\mathrm{Pr}^{\mathrm L}_{\mathrm{st},\mathbb U},\qquad
 A\longmapsto\mathrm{Mod}_A,\quad {}_A P_B\longmapsto(-\otimes_A P),
$$
sends $+$ to $\mathrm{Mod}_A$, so uniqueness in the $1$-dimensional Cobordism Hypothesis identifies $\mathrm{Mod}_{(-)}\circ Z_A\simeq Z_{\mathrm{Mod}_A}$ over $B\mathbb T$, giving a $\mathbb T$-equivariant equivalence in $\operatorname{Fun}(B\mathbb T,\mathrm{Sp}_{\mathbb U})$:
$$
 \mathrm{THH}(A)\;=\;\dim_{\mathcal M}(\mathrm{Mod}_A)(\mathbb S)
 \;\simeq\;\int_{S^1}A.
$$

Cutting the oriented circle along $Z_A\colon\mathcal B\to\mathrm{Mor}(\mathrm{Sp}_{\mathbb U})$ as in Figure 2 clarifies why noncommutativity respects rotation. The left cup $\varnothing\to -\sqcup +$ and right cap $-\sqcup +\to\varnothing$ place $A^{\mathrm{op}}$ and $A$ at the two signed cuts, while any chain of forward arcs $+\to +$ along the positive strand each carry ${}_A A_A$, with left $A$-action at the incoming end and right $A$-action at the outgoing end. Erasing an intermediate positive cut contracts ${}_A A_A\otimes_A{}_A A_A\xrightarrow{\sim}{}_A A_A$, always pairing the **right** $A$-action of the preceding arc with the **left** $A$-action of the following arc; closing the cup and cap across both cuts then contracts left and right actions simultaneously into $A\otimes_{A\otimes_{\mathbb S}A^{\mathrm{op}}}A$. Sliding cuts along the circle's orientation permutes exterior factors using only the symmetry of $(\mathrm{Sp}_{\mathbb U},\otimes_{\mathbb S},\mathbb S)$—never commuting elements inside $A$—and keeps "previous right meets next left" intact. Reversing the circle, by contrast, swaps $+$ with $-$ ($A$ with $A^{\mathrm{op}}$), which cannot turn back onto $A$ without an anti-involution $A\simeq A^{\mathrm{op}}$—matching $\operatorname{Aut}(\dim)\simeq\mathbb T$.

## The universal trace: from constant dimension to local systems on the circle {#universal-trace}

So far we have only traced identities $\dim(Y)=\operatorname{tr}(\mathrm{id}_Y)$; where does an operator enter? Given a dualisable $Y\in\mathfrak D(R)$ and a self-equivalence $F\colon Y\xrightarrow{\sim}Y$, gluing the two ends of an interval by $F$ builds a local system on $S^1\simeq B\mathbb Z$ whose monodromy around the positive loop is $F$. Such pairs $(Y,F)$ form the free-loop Gestalt
$$
 (\mathcal L\mathfrak D)(R)
 \;=\;\operatorname{Map}\bigl(S^1,\mathfrak D(R)\bigr),
$$
and taking categorical trace gives the universal trace
$$
 \operatorname{tr}\colon\mathcal L\mathfrak D\longrightarrow\mathbb A^1_0,
 \qquad (Y,F)\longmapsto\operatorname{tr}(F),
$$
which restricts along constant loops $c(Y)=(Y,\mathrm{id}_Y)$ to $\operatorname{tr}\circ c\simeq\dim$ (non-invertible endomorphisms also have traces inside $R_1$, whereas bundling $(Y,F)$ into a local system on the groupoid core $\mathfrak D(R)$ uses invertibility of $F$).

Evaluating at the universal point identifies which scalar function we have chosen. For any small anima $K$, let $\mathcal B(K)=\mathrm{Bord}^{\mathrm{or}}_1(K)$ be the $K$-labelled oriented $1$-bordism $\infty$-category, whose objects and bordisms carry maps to $K$ glued along boundary collars. Every path $\gamma\colon[0,1]\to K$ becomes an interval bordism from $(+,\gamma(0))$ to $(+,\gamma(1))$ encoding parallel transport. By the [$1$-dimensional Cobordism Hypothesis](https://arxiv.org/pdf/1811.11654#page=15), evaluating at $K$-labelled positive points yields
$$
 \mathfrak D^K(R)\;=\;\operatorname{Map}\bigl(K,\mathfrak D(R)\bigr)
 \;\simeq\;\operatorname{Fun}^{\otimes}\bigl(\mathcal B(K),R_1\bigr)^\simeq,
$$
so $\mathfrak D^K$ is represented by $i_1\mathcal P(\mathcal B(K))$. Meanwhile, unit endomorphisms of $\varnothing$ in $\mathcal B(K)$ form the moduli anima $\operatorname{Mfd}_1^K$ of closed oriented $1$-manifolds equipped with maps to $K$ (closed manifolds only, as distinct from the full bordism category $\mathcal B(K)$):
$$
 \operatorname{Map}_{\mathcal B(K)}(\varnothing,\varnothing)
 \;\simeq\;\operatorname{Mfd}_1^K,
$$
and symmetric monoidal Yoneda gives
$$
 \begin{aligned}
 \operatorname{Map}_{\mathrm{Gest}}(\mathfrak D^K,\mathbb A^1_0)
 &\;\simeq\;\operatorname{Map}_{\mathcal P(\mathcal B(K))}\bigl(y(\varnothing),y(\varnothing)\bigr)\\
 &\;\simeq\;\operatorname{Map}_{\mathcal B(K)}(\varnothing,\varnothing)\\
 &\;\simeq\;\operatorname{Mfd}_1^K.
 \end{aligned}
$$

Each connected closed oriented $1$-manifold is an oriented circle carrying a free loop $S^1\to K$, on which $\mathbb T=S^1$ acts by source reparametrisation. Quotienting out source reparametrisation while retaining stabiliser homotopies uses **homotopy orbits**.

{{< definition id="def-borel" title="Homotopy orbits (the Borel construction)" >}}
An action of a group anima $G$ on an anima $X$ is a functor $BG\to\mathsf{An}$ sending the basepoint to $X$ and loops $G\simeq\Omega BG$ to self-equivalences. The **homotopy quotient** (or **Borel construction**) is its colimit over $BG$:
$$
 X_{hG}\;\coloneqq\;\operatorname*{colim}_{BG}X.
$$
Modelled in topological spaces via a contractible free $G$-space $EG$ ($EG/G\simeq BG$), replacing $X$ by $EG\times X$ makes the diagonal action free before taking the ordinary quotient, $X_{hG}\simeq(EG\times X)/G$, preserving stabiliser homotopies even at fixed points (for example $\ast_{h\mathbb T}\simeq E\mathbb T/\mathbb T\simeq B\mathbb T$). Projecting $X\to\ast$ yields the **Borel fibre sequence** over $BG$ with homotopy fibre $X$:
$$
 X\longrightarrow X_{hG}\longrightarrow BG.
$$
{{< /definition >}}

Taking $\mathbb T$-homotopy orbits on $\mathcal LK$ and disjoint unions of finite collections of circles yields
$$
 \operatorname{Map}_{\mathrm{Gest}}(\mathfrak D^K,\mathbb A^1_0)
 \;\simeq\;\operatorname{Mfd}_1^K
 \;\simeq\;\operatorname{Free}_{\mathbb E_\infty}\bigl((\mathcal LK)_{h\mathbb T}\bigr).
$$
In particular, when $K=\ast$, $\mathcal B(\ast)\simeq\mathrm{Bord}^{\mathrm{or}}_1$, $\mathfrak D^\ast(R)\simeq\mathfrak D(R)$, and $\operatorname{Mfd}_1^\ast\simeq\operatorname{Map}_{\mathrm{Bord}^{\mathrm{or}}_1}(\varnothing,\varnothing)$; since $\mathcal L\ast\simeq\ast$ and $\ast_{h\mathbb T}\simeq B\mathbb T$, this immediately recovers $\operatorname{Map}_{\mathrm{Gest}}(\mathfrak D,\mathbb A^1_0)\simeq\operatorname{Free}_{\mathbb E_\infty}(B\mathbb T)$.

Restricting along constant families $c_K\colon\mathfrak D\to\mathfrak D^K$ forgets the $K$-label. Specifying both $a\colon\mathfrak D^K\to\mathbb A^1_0$ and an identification $\eta\colon a\circ c_K\simeq\dim$ places the underlying unlabelled closed bordism in the single-circle component and identifies it with $d\in B\mathbb T$—extracting on the single-circle component the homotopy fibre of the Borel fibre sequence $\mathcal LK\to(\mathcal LK)_{h\mathbb T}\to B\mathbb T$,
$$
 \operatorname{hofib}_d\Bigl((\mathcal LK)_{h\mathbb T}\longrightarrow B\mathbb T\Bigr)
 \;\simeq\;\mathcal LK,
$$
which cancels the source-circle quotient and recovers $\mathcal LK=\operatorname{Map}(S^1,K)$: only the parametrisation of the source circle is fixed, while the loop in $K$ remains completely free.

Finally set $K=S^1$ to return to $\mathfrak D^{S^1}=\mathcal L\mathfrak D$. Single labelled circles break up by winding number $m\in\mathbb Z$, reading monodromy $F^m$ and evaluating to $\operatorname{tr}(F^m)$ (giving $2,1/2,4$ for $m=1,-1,2$ on multiplication by $2$ on $\mathbb Q$, yet all collapsing to $\dim(Y)$ on constant loops $F=\mathrm{id}_Y$). Can we single out $m=1$ without bordism pictures by requiring rotation invariance under the parameter circle together with the standard circle action $k=1$ on constant loops?

Two circles act here: the source circle drawing the bordism and the parameter circle carrying the local system. On the winding-$m$ component of $\mathcal LS^1$, evaluation at $1$ has contractible fibre, so the rigid subfamily $\gamma_b(z)=bz^m$ ($b\in S^1$) is an equivariant equivalence for both rotations ([Steinebrunner, Lemma 5.9](https://arxiv.org/pdf/1811.11654#page=22)). When $m=1$, source rotation $b\mapsto bu^{-1}$ acts freely and transitively on $b\in S^1$, making the component $(S^1)_{h\mathbb T}\simeq\ast$ of $\operatorname{tr}$ contractible. Combining source rotation $u$ with parameter rotation $v$ transforms $v\gamma_b(u^{-1}z)$ by
$$
 b\;\longmapsto\;vbu^{-m},
$$
acting transitively on $b\in S^1$ with graph stabiliser $\{(u,u^m)\}\cong\mathbb T$ (for $m=2$, one full turn of $v$ forces half a turn of $u$ ending at $-1$, obstructing a continuous square root). The double homotopy quotient is $B\mathbb T$, projecting to the parameter circle's classifying space via
$$
 B\mathbb T\xrightarrow{\;B(u\mapsto u^m)\;}B\mathbb T.
$$
A coherent rotation-invariance structure on $\operatorname{tr}(F^m)$ is a homotopy section of this map; forgetting the label leaves the source parameter $u$, whose degree $k\in\pi_2(B\mathbb T)\cong\mathbb Z$ is the induced circle action on constant-loop dimensions, forcing $mk=1$. Fixing the standard action $k=1$ from Figure 3 uniquely singles out $m=1$, namely $\operatorname{tr}\colon\mathcal L\mathfrak D\to\mathbb A^1_0$, with a contractible anima of rotation-invariance data ([HSS, Theorem 2.14 and Remark 2.17](https://arxiv.org/pdf/1511.03589#page=13)).

<nav class="trace-next" aria-label="Series">
  <a href="/en/notes/from-trace-to-thh/">Previous · From the Linear-Algebraic Trace to THH and TC</a>
  <a href="/en/notes/from-universal-dimension-to-higher-traces/">Next · From Universal Dimension to Higher Traces</a>
</nav>
