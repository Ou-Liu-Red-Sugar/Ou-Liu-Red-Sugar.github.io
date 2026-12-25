---
title: "The Circle in the Trace"
slug: the-circle-in-the-trace
date: 2026-12-25T00:00:00+08:00
lastmod: 2026-12-25T18:00:00+08:00
isCJKLanguage: false
math: true
traceSeries: true
draft: false
description: "Write categorical dimension as a natural transformation on small symmetric monoidal categories. Its level gap leads to Gestalten, where Aut(dim) ≃ S¹ endows THH(A) with its circle action (matching ∫_{S¹} A equivariantly via the Morita category), and Borel quotients with two-circle rotation single out the universal trace."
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
 \;\in\;\operatorname{Map}_{\mathcal M}(\mathbb 1,\mathbb 1)
$$
in two very different symmetric monoidal categories $\mathcal M$.

First, in the category of spans $(\mathsf{Span}(\mathcal C),\times,\ast)$ over a category $\mathcal C$ with finite limits, the homotopy pullback of the diagonal along itself directly produced the circle power
$$
 \operatorname{tr}(\mathrm{id}_X)
 \;\simeq\;X\times_{X\times X}X
 \;\simeq\;X^{S^1}.
$$
Here the circle $S^1$ sits visibly in the exponent; when $\mathcal C=\mathsf{An}$, rotating a loop in the free loop space $\mathcal L X$ simply shifts its circle parameter.

Next, we turned to a noncommutative associative ring spectrum $A\in\mathrm{Alg}(\mathrm{Sp})$. Because noncommutative ring spectra lack coproducts, we passed one level up to the symmetric monoidal category $(\mathrm{Pr}^{\mathrm L}_{\mathrm{st}},\otimes,\mathrm{Sp})$ of presentable stable categories, took the trace of the identity on the right-module category $\mathrm{Mod}_A$, and evaluated at the sphere spectrum $\mathbb S$ to obtain the relative tensor product
$$
 \operatorname{tr}(\mathrm{id}_{\mathrm{Mod}_A})(\mathbb S)
 \;\simeq\;A\otimes_{A\otimes_{\mathbb S}A^{\mathrm{op}}}A
 \;\simeq\;\mathrm{THH}(A).
$$
In the commutative case $\mathrm{THH}(A)\simeq S^1\odot A$, the circle came directly from tensoring with $S^1$. In the noncommutative case, however, if we neither fall back on a simplicial resolution of $A$ nor look inside $\mathrm{Mod}_A$, but stay in $\mathrm{Pr}^{\mathrm L}_{\mathrm{st}}$ and see only $\operatorname{tr}(\mathrm{id}_{\mathrm{Mod}_A})$, where is that circle hiding?

Push the question one step further. Given an arbitrary symmetric monoidal category $(\mathcal C,\otimes,\mathbb 1)$ and a dualisable object $X\in\mathcal C$, the definition of $\dim_{\mathcal C}(X)=\operatorname{tr}(\mathrm{id}_X)$ uses only tensor products, the symmetry isomorphism and duality pairings—never mentioning $S^1$. Can the operation of taking the trace recover the circle by itself?

Fixing a category $\mathcal C$ cannot recover the circle from trace values alone. In the category $\mathcal C=\mathsf{Vect}_{\mathbb Q}$ of rational vector spaces, the endomorphism anima of the tensor unit $\mathbb Q$ is just the [static anima](/en/wiki/static-anima/) $\mathbb Q$ (all higher homotopy groups vanish); the plane $\mathbb Q^2$ evaluates to $2\in\mathbb Q$, whose loop space $\Omega_2(\mathbb Q)$ in the static anima $\mathbb Q$ is a single point, so there is no way to recover $S^1$ from the single output $2$. Conversely, if we look only at $\mathsf{Span}(\mathsf{An})$, every object happens to be self-dual ($X^\vee=X$), so $\mathcal L X$ can be traversed backwards as well as rotated, making it hard to tell which symmetries come from the trace formula itself and which are extra symmetries specific to spans.

Because evaluating in a single category is obscured by symmetries specific to that category, we examine **the natural operation of taking categorical dimension itself**. Every symmetric monoidal functor $\mathcal C\to\mathcal D$ preserves dualisable objects and sends endomorphisms of the unit in $\mathcal C$ to endomorphisms of the unit in $\mathcal D$. On the category of small symmetric monoidal categories and symmetric monoidal functors (a large category will be handled by passing to a larger universe [below](#rotation)), this defines two $\mathsf{An}$-valued functors,
$$
 F(\mathcal C)\;=\;(\mathcal C^{\mathrm{dual}})^\simeq,\qquad
 G(\mathcal C)\;=\;\operatorname{Map}_{\mathcal C}(\mathbb 1,\mathbb 1),
$$
the groupoid core of dualisable objects and the endomorphism anima of the tensor unit. Because the anima of duality data on a given dualisable object is contractible ([Lurie, *Higher Algebra* §4.6.1](https://www.math.ias.edu/~lurie/papers/HA.pdf#page=653)), sending $X\in F(\mathcal C)$ to $\dim_{\mathcal C}(X)=\operatorname{tr}(\mathrm{id}_X)$ defines a canonical natural transformation
$$
 \dim\colon F\Longrightarrow G.
$$

In higher category theory, natural transformations from $F$ to $G$ together with their higher homotopies form a mapping anima $\operatorname{Nat}(F,G)$ in which $\dim$ is a point, and based loops at $\dim$ form its automorphism **group anima**
$$
 \operatorname{Aut}_{\operatorname{Nat}(F,G)}(\dim)
 \;\coloneqq\;\Omega_{\dim}\operatorname{Nat}(F,G).
$$
Our question—"can taking the trace recover the circle?"—now becomes a concrete calculation: verify that the automorphism group anima of this natural transformation satisfies
$$
 \operatorname{Aut}_{\operatorname{Nat}(F,G)}(\dim)
 \;\simeq\;S^1\;\simeq\;B\mathbb Z.
$$
Equivalently, the connected component of $\dim$ in $\operatorname{Nat}(F,G)$ is $BS^1\simeq B^2\mathbb Z$ with $\pi_1\operatorname{Aut}(\dim)\cong\mathbb Z$; evaluating this classifying component in $G(\mathcal C)$ endows every $\dim_{\mathcal C}(X)$ with a natural circle action.

Notice that the automorphism group anima itself must be the connected circle $S^1\simeq B\mathbb Z$, not the static group $\mathbb Z$. A static $\mathbb Z$-action on $\mathrm{THH}(A)$ would merely iterate a single self-equivalence; only the connected group anima $S^1\simeq B\mathbb Z$ lets every finite cyclic subgroup $C_p\subset S^1$ restrict along $BC_p\to BS^1$ to a nontrivial homotopy action (as needed for $\mathrm{TC}$). Conversely, because $\pi_0(S^1)=\ast$, rotation by any fixed angle is individually homotopic to the identity, which is why the entire circle action vanishes upon $1$-categorical truncation.

## The categorical level gap and Gestalten {#gestalten-from-level-gap}

To compute the mapping anima $\operatorname{Nat}(F,G)$, ask how $F$ and $G$ are classified—can we represent both $F$ and $G$ by geometric objects and read off $\operatorname{Nat}(F,G)$ via the Yoneda lemma?

Putting $F$ and $G$ side by side exposes a **categorical level gap**:

- $F(\mathcal C)=(\mathcal C^{\mathrm{dual}})^\simeq$ picks out a **dualisable object** inside $\mathcal C$, sitting at level $1$ of categories and duality;

- $G(\mathcal C)=\operatorname{Map}_{\mathcal C}(\mathbb 1,\mathbb 1)$ picks out a point in the endomorphism anima of the unit (a commutative monoid in $\mathsf{An}$ under composition), sitting one level down at level $0$.

In classical algebraic geometry, specifying a point or a function to the affine line is classified within a single category of commutative rings (for instance by $\mathbb Z[t]$). Here, however, $F$ and $G$ sit at levels $1$ and $0$ respectively; $\mathrm{Mod}_A\in\mathrm{Pr}^{\mathrm L}_{\mathrm{st}}$ is already a category in this note, and [higher traces](/en/notes/from-universal-dimension-to-higher-traces/) will keep natural transformations between functors and climb to $(\infty,2)$-categories and beyond. Representing these cross-level functors inside **a single geometric category** calls for coordinate rings that combine level-$0$ $\mathbb E_\infty$-monoids $R_0$ (commutative monoids in $\mathsf{An}$), level-$1$ symmetric monoidal presentable categories $R_1$, and higher levels $R_2,\ldots$ into one coherent tower. This is the starting point of **Gestalten**, developed by Peter Scholze and Germán Stefanich (following the notation of [Bastiaan Cnossen’s lecture notes](https://animarium.org/gestalten/) and [Scholze’s notes](https://people.mpim-bonn.mpg.de/scholze/Gestalten.pdf#page=5)).

{{< definition id="def-gestalten" title="Stefanich rings, Gestalten and $j$-affine objects" >}}
Fix $\kappa=\aleph_1$ and set $0\mathrm{Pr}=\mathsf{An}$, $1\mathrm{Pr}=\mathrm{Pr}^{\mathrm L}_\kappa$ (whose objects are $\kappa$-presentable categories and whose morphisms are functors preserving small colimits and $\kappa$-compact objects), and inductively $j\mathrm{Pr}$. A **Stefanich ring** $R\in\mathrm{StRing}$ is a tower of commutative algebras $(R_0,R_1,R_2,\ldots)$ with $R_j\in\mathrm{CAlg}(j\mathrm{Pr})$, equipped with coherent equivalences identifying each $R_j$ with the $j\mathrm{Pr}$-enriched endomorphism object of the tensor unit in $R_{j+1}$; in particular, between levels $1$ and $0$,
$$
 R_0\;\simeq\;\operatorname{Map}_{R_1}(\mathbb 1,\mathbb 1)\;\in\;\mathrm{CAlg}(\mathsf{An}).
$$
The tensor units of the ambient levels form the initial object of $\mathrm{StRing}$, the absolute base ring $\mathbb P=(\ast,\mathsf{An},1\mathrm{Pr},\ldots)$; over $\mathbb P$, the bottom level $R_0$ records only composition multiplication and homotopies, without presupposing addition or a base field.

Set $\mathrm{Gest}\coloneqq\mathrm{StRing}^{\mathrm{op}}$ and write $\operatorname{Gest}(R)$ for the geometric object corresponding to $R\in\mathrm{StRing}$. For every $j\ge 0$, the forgetful functor $(-)_j\colon\mathrm{StRing}\to\mathrm{CAlg}(j\mathrm{Pr})$ admits a fully faithful left adjoint $i_j\colon\mathrm{CAlg}(j\mathrm{Pr})\hookrightarrow\mathrm{StRing}$ ([Cnossen, Corollary 5.9](https://animarium.org/gestalten/entry/inclusion-n-affine-a-algebras/index.html)); an object of the form $\operatorname{Gest}(i_j C)$ is called a **$j$-affine Gestalt**.
{{< /definition >}}

Evaluating on Stefanich rings $R$ (as we see shortly, any small symmetric monoidal category embeds into a Stefanich ring via presheaves without altering unit endomorphisms), $F$ and $G$ become two functors of points $\mathrm{StRing}\to\mathsf{An}$ (presheaves on $\mathrm{Gest}$),
$$
 \mathfrak D(R)\;=\;(R_1^{\mathrm{dual}})^\simeq,\qquad
 \mathbb A^1_0(R)\;=\;R_0\;\simeq\;\operatorname{Map}_{R_1}(\mathbb 1,\mathbb 1),
$$
connected by $\dim\colon\mathfrak D\to\mathbb A^1_0$. Using the adjunctions $i_j\dashv(-)_j$, we represent $G=\mathbb A^1_0$ immediately and isolate what is needed for $F=\mathfrak D$:

1. **$0$-affine representation of $\mathbb A^1_0$**: Picking an element of $R_0\in\mathrm{CAlg}(\mathsf{An})$ is classified by the free $\mathbb E_\infty$-anima on one point, $\operatorname{Free}_{\mathbb E_\infty}(\ast)$. Composing with $i_0\dashv(-)_0$ gives
   $$
    \operatorname{Map}_{\mathrm{StRing}}\bigl(i_0\operatorname{Free}_{\mathbb E_\infty}(\ast),\,R\bigr)
    \;\simeq\;\operatorname{Map}_{\mathrm{CAlg}(\mathsf{An})}\bigl(\operatorname{Free}_{\mathbb E_\infty}(\ast),\,R_0\bigr)
    \;\simeq\;R_0\;=\;\mathbb A^1_0(R),
   $$
   so $\mathbb A^1_0\simeq\operatorname{Gest}\bigl(i_0\operatorname{Free}_{\mathbb E_\infty}(\ast)\bigr)$ is $0$-affine. Consequently, whenever a Gestalt $\mathfrak X\simeq\operatorname{Gest}(\mathcal A)$ is represented by $\mathcal A\in\mathrm{StRing}$, the mapping anima from $\mathfrak X$ to $\mathbb A^1_0$ is simply the level-$0$ anima of $\mathcal A$:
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

First, we need two signed points to separate the object from its dual: $+$ for the object itself and $-$ for its dual. In a general symmetric monoidal category $X$ and $X^\vee$ need not be equivalent—think of $\mathrm{Mod}_A$ and $\mathrm{Mod}_{A^{\mathrm{op}}}$ for noncommutative $A$—so $+$ and $-$ cannot be merged. Finite tuples of $+$ and $-$ represent tensor products, and the empty set $\varnothing$ represents the unit $\mathbb 1$.

Next, inspect the morphisms and homotopies generated by duality between signed points:

- **Elementary arcs**: Beyond identity intervals on $+$ and $-$, coevaluation $\operatorname{coev}\colon\varnothing\to -\sqcup +$ is a left-hand cup creating a negative and a positive point out of $\varnothing$, while symmetry followed by evaluation $\operatorname{ev}\circ\sigma\colon -\sqcup +\to\varnothing$ is a right-hand cap pairing them back into $\varnothing$.

- **Straightening and closing**: Joining one end of a cup to the matching end of a cap while leaving one incoming and one outgoing end free forms an S-bend, which the triangle identities straighten homotopically to an identity interval; joining both pairs of ends closes the strand into an oriented circle $d\colon\varnothing\to\varnothing$.

- **Retaining deformation spaces**: In an $\infty$-category, straightening an S-bend or sliding a closed circle around requires more than recording static diffeomorphism classes: we must retain the full homotopy type of orientation-preserving diffeomorphisms fixing boundary collars, or every nontrivial motion of the circle disappears at the outset.

Putting these pieces together verbatim gives the oriented $1$-bordism category.

{{< definition id="def-bord1" title="The oriented $1$-bordism category $\mathrm{Bord}^{\mathrm{or}}_1$" >}}
The **oriented $1$-bordism category** $\mathcal B=\mathrm{Bord}^{\mathrm{or}}_1$ has finite oriented $0$-manifolds (finite sets of signed points) as objects and compact oriented $1$-manifolds $W$ equipped with boundary identifications $\partial W\simeq(-P)\sqcup Q$ (disjoint unions of oriented intervals and circles) as morphisms from $P$ to $Q$, with equivalences between morphisms (paths in the mapping anima) given by the spaces of orientation-preserving diffeomorphisms fixing boundary collars; composition glues along boundary collars, and disjoint union $\sqcup$ provides the symmetric monoidal structure with unit $\varnothing$.
{{< /definition >}}

Inside $\mathcal B$, cups and caps pair $+$ with $-$, and the categorical dimension of $+$ is literally the single closed circle
$$
 d\;=\;\dim_{\mathcal B}(+)\;=\;\bigl(\varnothing\xrightarrow{\;S^1\;}\varnothing\bigr).
$$
The **$1$-dimensional Cobordism Hypothesis** ([Lurie, Proposition 4.2.1](https://www.math.ias.edu/~lurie/papers/cobordism.pdf#page=92); [Harpaz, Theorem 1.1](https://arxiv.org/pdf/1210.0229#page=2); [Steinebrunner, Theorem 3.12](https://arxiv.org/pdf/1811.11654#page=15)) confirms that nothing extraneous was added and nothing essential was omitted: for any symmetric monoidal category $\mathcal M$, evaluation at $+$ is an equivalence
$$
 \operatorname{Fun}^{\otimes}(\mathcal B,\mathcal M)^\simeq
 \xrightarrow[\;\sim\;]{\;Z\mapsto Z(+)\;}
 (\mathcal M^{\mathrm{dual}})^\simeq.
$$

To place the small category $\mathcal B$ into $1\mathrm{Pr}=\mathrm{Pr}^{\mathrm L}_\kappa$, we freely adjoin small colimits via the symmetric monoidal Yoneda embedding $y\colon\mathcal B\hookrightarrow\mathcal P(\mathcal B)$ into presheaves $\mathcal P(\mathcal B)=\operatorname{Fun}(\mathcal B^{\mathrm{op}},\mathsf{An})$ equipped with **Day convolution** ($y(P)\otimes y(Q)\simeq y(P\sqcup Q)$, extended by preserving colimits in each variable, with unit $y(\varnothing)$; [Lurie, *Higher Algebra* 4.8.1.10–13](https://www.math.ias.edu/~lurie/papers/HA.pdf#page=710)). Any symmetric monoidal functor $Z\colon\mathcal B\to R_1$ into $R_1\in\mathrm{CAlg}(1\mathrm{Pr})$ admits a unique colimit-preserving symmetric monoidal left Kan extension along $y$:

{{< tikzcd width="175" alt="Triangle showing the unique colimit-preserving symmetric monoidal extension of Z along the Yoneda embedding y into Day-convolution presheaves" >}}
\mathcal{B} \ar[r, hook, "y"] \ar[dr, "Z"'] & \mathcal{P}(\mathcal{B}) \ar[d, dashed, "\exists!"] \\
& R_1
{{< /tikzcd >}}

To check that this extension belongs to $1\mathrm{Pr}$, we verify preservation of $\kappa$-compact objects. On the source side, representable presheaves are compact objects (hence $\kappa$-compact), closed under Day convolution, and generate all $\kappa$-compact presheaves under $\kappa$-small colimits ($\kappa=\aleph_1$ includes countable colimits and is therefore closed under splitting idempotents), placing $\mathcal P(\mathcal B)$ in $\mathrm{CAlg}(1\mathrm{Pr})$. On the target side, in any $R_1\in\mathrm{CAlg}(1\mathrm{Pr})$ the unit map $\mathsf{An}\to R_1$ belongs to $1\mathrm{Pr}$ and sends the $\kappa$-compact point $\ast$ to $\mathbb 1$, so $\mathbb 1$ is $\kappa$-compact in $R_1$; for every dualisable $X\in R_1^{\mathrm{dual}}$, the functor $\operatorname{Map}_{R_1}(X,-)\simeq\operatorname{Map}_{R_1}(\mathbb 1,X^\vee\otimes-)$ preserves $\kappa$-filtered colimits, making $X$ itself $\kappa$-compact. Setting $X=Z(+)$, each $y(P)$ maps to a finite tensor product of copies of $X$ and $X^\vee$ (still dualisable and hence $\kappa$-compact), so $\mathcal P(\mathcal B)\to R_1$ automatically preserves $\kappa$-compact objects (see [Adam Dauser, MFO Report 37/2026, p. 12](https://publications.mfo.de/bitstream/handle/mfo/4464/OWR_2026_37.pdf?sequence=1#page=12)).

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
exhibiting $\mathfrak D\simeq\operatorname{Gest}(\mathcal A)$ as a $1$-affine Gestalt with universal dualisable object $u=y(+)$.

Substituting $\mathcal U=\mathcal P(\mathcal B)$ into our reduction formula and using full faithfulness of the symmetric monoidal Yoneda embedding $y\colon\mathcal B\hookrightarrow\mathcal P(\mathcal B)$ now identifies the mapping anima from $\mathfrak D$ to $\mathbb A^1_0$:
$$
 \operatorname{Map}_{\mathrm{Gest}}(\mathfrak D,\mathbb A^1_0)
 \;\simeq\;\mathcal A_0
 \;\simeq\;\operatorname{Map}_{\mathcal P(\mathcal B)}\bigl(y(\varnothing),y(\varnothing)\bigr)
 \;\simeq\;\operatorname{Map}_{\mathcal B}(\varnothing,\varnothing).
$$
(Because the small category $\mathcal B$ likewise corepresents $F$ among small symmetric monoidal categories, Yoneda's lemma gives $\operatorname{Nat}(F,G)\simeq G(\mathcal B)=\operatorname{Map}_{\mathcal B}(\varnothing,\varnothing)$ as well.) The right-hand side is the moduli space of closed oriented $1$-manifolds. Every such manifold is a disjoint union of $m\ge 0$ oriented circles: a single circle has automorphism group $\mathrm{Diff}^+(S^1)$ and classifying component $B\mathrm{Diff}^+(S^1)$, while $m$ circles also carry the permutation action of $\Sigma_m$ ([Steinebrunner, Lemma 5.8](https://arxiv.org/pdf/1811.11654#page=22)).

Write $\mathbb T=\mathbb R/\mathbb Z\cong S^1$ for rigid rotations and consider evaluation at the basepoint, $\mathrm{Diff}^+(S^1)\to S^1,\;g\mapsto g(0)$. Post-composing any $g\in\mathrm{Diff}^+(S^1)$ with the inverse rotation $r_{-g(0)}$ lands in the fibre fixing $0\in\mathbb R/\mathbb Z$, where $r_{-g(0)}\circ g$ lifts uniquely to a smooth $f\colon\mathbb R\to\mathbb R$ with $f(0)=0$, $f(t+1)=f(t)+1$ and $f'(t)>0$; linear interpolation $f_s(t)=(1-s)f(t)+st$ ($s\in[0,1]$) preserves positive derivative and periodicity throughout, contracting the basepoint-fixing fibre onto $\mathrm{id}_{S^1}$.

Hence $\mathbb T\hookrightarrow\mathrm{Diff}^+(S^1)$ is a homotopy equivalence, $B\mathrm{Diff}^+(S^1)\simeq B\mathbb T$, and $\operatorname{Map}_{\mathrm{Gest}}(\mathfrak D,\mathbb A^1_0)$ decomposes by circle count $m\ge 0$ into the free $\mathbb E_\infty$-anima (where $h\Sigma_m$ denotes homotopy orbits; see {{< thmref "def-borel" >}} below)
$$
 \operatorname{Map}_{\mathrm{Gest}}(\mathfrak D,\mathbb A^1_0)
 \;\simeq\;\coprod_{m\ge 0}\bigl((B\mathbb T)^m\bigr)_{h\Sigma_m}
 \;\simeq\;\operatorname{Free}_{\mathbb E_\infty}(B\mathbb T).
$$

<figure id="trace-fig-1" class="trace-figure">
  <a href="/notebook/trace/en/fig-03-disjoint-circles.svg" data-trace-view="image" aria-label="Enlarge figure 1 · Morphisms and symmetries from the empty bordism, one circle, and two circles">
    <picture>
      <source media="(max-width: 630px)" srcset="/notebook/trace/en/compact/fig-03-disjoint-circles.svg">
      <img src="/notebook/trace/en/fig-03-disjoint-circles.svg" alt="Morphisms and symmetries from the empty bordism, one circle, and two circles" width="838" height="250" loading="lazy" decoding="async">
    </picture>
  </a>
</figure>

**Figure 1. Components of the closed-bordism moduli space and powers of dimension.** Connected components are indexed by the number of closed circles $m=0,1,2,\ldots$, corresponding to $1,\dim,\dim^2,\ldots\colon\mathfrak D\to\mathbb A^1_0$ with pointwise multiplication given by disjoint union. Apart from the unit $m=0$, only the single-circle component $m=1$ is indecomposable.

Evaluated at the universal dualisable object $u=y(+)$, $\dim$ yields $\dim_{\mathcal P(\mathcal B)}(u)=y(d)$, landing in the single-circle component $m=1$, namely $B\mathbb T$. Looping at $\dim$ answers our opening question in the affirmative:
$$
 \operatorname{Aut}_{\operatorname{Map}_{\mathrm{Gest}}(\mathfrak D,\mathbb A^1_0)}(\dim)
 \;=\;\Omega_{\dim}(B\mathbb T)
 \;\simeq\;\mathbb T\;=\;S^1\;\simeq\;B\mathbb Z.
$$
Even if we put the bordism pictures away and look purely at the multiplicative monoid structure of $\operatorname{Map}_{\mathrm{Gest}}(\mathfrak D,\mathbb A^1_0)$, $\dim$ is the unique indecomposable non-unit component in $\pi_0\simeq(\mathbb N,+)$; multiplication alone isolates its $B\mathbb T$ component and its loop group $\mathbb T$.

## The induced circle action and free loop spaces {#rotation}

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
the canonical circle action on $\dim_{R_1}(Y)$.

Geometrically, morphisms from $\mathfrak D\simeq\operatorname{Gest}(\mathcal A)$ into $0$-affine objects $\operatorname{Gest}(i_0C)$ factor via $i_0\dashv(-)_0$ through the [$0$-affinisation over the absolute base](https://animarium.org/gestalten.pdf#page=94), $\operatorname{Aff}_0(\mathfrak D)=\operatorname{Gest}(i_0\mathcal A_0)$, whose $R$-points satisfy
$$
 \operatorname{Aff}_0(\mathfrak D)(R)
 \;\simeq\;\operatorname{Map}_{\mathrm{CAlg}(\mathsf{An})}\bigl(\mathcal A_0,R_0\bigr)
 \;\simeq\;\operatorname{Map}(B\mathbb T,R_0),
$$
so $\mathfrak D\to\operatorname{Aff}_0(\mathfrak D)\simeq(\mathbb A^1_0)^{B\mathbb T}$ sends every dualisable object to its dimension together with this circle action.

For an arbitrary symmetric monoidal category $\mathcal M$ (not assumed to lie in $1\mathrm{Pr}$), choose a larger universe $\mathbb V$ in which $\mathcal M$ is small and set $R=i_1\mathcal P_{\mathbb V}(\mathcal M)$. The fully faithful symmetric monoidal Yoneda embedding $y\colon\mathcal M\hookrightarrow\mathcal P_{\mathbb V}(\mathcal M)$ sends any $Y\in\mathcal M^{\mathrm{dual}}$ to $y(Y)\in\mathfrak D(R)$ and identifies $R_0\simeq\operatorname{Map}_{\mathcal M}(\mathbb 1,\mathbb 1)$. At level $0$, the classifying morphism $\mathcal A\to R$ of $y(Y)$ restricts on the single-circle component to the unique bordism functor $Z_Y\colon\mathcal B\to\mathcal M$ satisfying $Z_Y(+)\simeq Y$:
$$
 B\mathbb T\xrightarrow{\;\sim\;}B\mathrm{Diff}^+(S^1)
 \hookrightarrow\operatorname{Map}_{\mathcal B}(\varnothing,\varnothing)
 \xrightarrow{\;Z_Y\;}\operatorname{Map}_{\mathcal M}(\mathbb 1,\mathbb 1).
$$
Only symmetric monoidal $(\infty,1)$-categorical structure is needed because $\operatorname{Map}_{\mathcal M}(\mathbb 1,\mathbb 1)$ already retains all equivalences and higher homotopies among endomorphisms of the unit.

Let us test $\mathsf{Vect}_{\mathbb Q}$ and $\mathsf{Span}(\mathsf{An})$ first. In $\mathcal M=\mathsf{Vect}_{\mathbb Q}$, the unit endomorphism anima $\mathbb Q$ is a static anima, so any map from connected $B\mathbb T$ into $\mathbb Q$ is constant and $\mathbb T\to\Omega_2(\mathbb Q)=\{\mathrm{id}_2\}$ is trivial; moreover $\mathfrak D(i_1\mathsf{Vect}_{\mathbb Q})\to\operatorname{Map}(B\mathbb T,\mathbb Q)\simeq\mathbb Q$ kills $\mathrm{GL}_n(\mathbb Q)$ (such as $\mathbb Q^\times$ on a line) while missing negative and non-integer rationals like $-1$, confirming that $\mathfrak D\to\operatorname{Aff}_0(\mathfrak D)$ is not an equivalence and $\mathfrak D$ is not $0$-affine.

In spans of anima $\mathcal M=(\mathsf{Span}(\mathsf{An}),\times,\ast)$, forgetting signs turns each $1$-bordism into a cospan $P\to W\leftarrow Q$; applying $X^{(-)}=\operatorname{Map}(-,X)$ contravariantly sends gluing pushouts to span pullbacks, disjoint unions to products, and $\varnothing$ to $\ast$:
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

**Figure 2. Gluing two intervals and the diagonal pullback.** The blue arc $I$ runs downwards and the orange arc $J$ runs upwards; reading endpoints across the upper and lower cuts on the right gives $(0_I,1_I)$ and $(1_J,0_J)$.

Cutting the closed circle $d=(\varnothing\xrightarrow{S^1}\varnothing)$ along the vertical dashed line on the right of Figure 2 into a left cup $I=[0,1]$ and a right cap $J=[0,1]$ recovers the [diagonal pullback of the opening note](/en/notes/from-trace-to-thh/#trace-in-spans). On a single interval $I$, constant paths and endpoint evaluation factor the diagonal as
$$
 X\xrightarrow[\;\sim\;]{\;c\;}X^I
 \xrightarrow{\;(\mathrm{ev}_0,\mathrm{ev}_1)\;}X\times X,
$$
where $\gamma_s(t)=\gamma((1-s)t)$ slides the right endpoint freely to invert $c$. Joining only $1_I$ to $0_J$ (Figure 2, left) leaves a contractible long interval $X^I\times_X X^J\simeq X$ giving the identity span; joining the remaining ends (Figure 2, right) then computes
$$
 Z_X(d)\;\simeq\;X^I\times_{X^2}X^J
 \;\simeq\;X\times_{X\times X}X
 \;\simeq\;X^{S^1}\;=\;\mathcal L X,
$$
where the reversed endpoint order across the two cuts exposes the symmetry swap hidden by $\sigma\circ\Delta=\Delta$ in the opening note.
Anticlockwise rotation of the closed bordism circle by $u\in\mathbb T$ acts contravariantly on $X^{(-)}$, so as a left action it precomposes with the inverse rotation:
$$
 (u\cdot\gamma)(z)\;=\;\gamma(u^{-1}z).
$$

For each fixed $u\in\mathbb T$, a path back to $1\in\mathbb T$ makes $u\cdot(-)\colon\mathcal L X\to\mathcal L X$ homotopic to the identity. To verify that the full circle action is nontrivial, take $X=S^1$ and the loop $\gamma_m(z)=z^m\in\mathcal L S^1$ of winding number $m$, let $u=e^{2\pi it}$ run once anticlockwise around $\mathbb T$, and evaluate at $1\in S^1$:
$$
 \mathbb T\xrightarrow{\;u\mapsto u\cdot\gamma_m\;}
 \mathcal L S^1\xrightarrow{\;\mathrm{ev}_1\;}S^1,
 \qquad u\longmapsto u^{-m}.
$$

<figure id="trace-fig-3" class="trace-figure">
  <a href="/notebook/trace/en/fig-02-bordism-circle/" data-trace-view="lab" aria-label="Open interactive figure 3 · Orbit of the identity loop under circle rotation">
    <picture>
      <source media="(max-width: 630px)" srcset="/notebook/trace/en/compact/fig-02-bordism-circle.svg">
      <img src="/notebook/trace/en/fig-02-bordism-circle.svg" alt="Rotate the parameter of the identity loop anticlockwise, read its clockwise orbit at 1, and lift the angle to the real line" width="835" height="234" loading="lazy" decoding="async">
    </picture>
  </a>
</figure>

**Figure 3. Orbit of the identity loop under rotation.** Set $u=e^{2\pi it}$. At $t=1/4$, $u$ reaches $i$ while evaluation at $1\in S^1$ reads $-i$. Switch to $\gamma_2$ in the [interactive diagram](/notebook/trace/en/fig-02-bordism-circle/): half a turn of $u$ already returns the value at $1$ to $1$, and a full turn winds backwards twice.

If the $\mathbb T$-action on $\mathcal L S^1$ could be trivialised homotopically, every orbit loop $u\mapsto u\cdot\gamma_m$ would contract in $\mathcal L S^1$ and remain contractible after $\mathrm{ev}_1$; yet for $m=1$ in Figure 3, evaluation at $1$ winds $-1$ times (its lift to $\mathbb R$ runs from $0$ to $-1$), even though at each instant the loop $z\mapsto u^{-1}z$ retains winding number $+1$.

This single test object $X=S^1$ also separates all natural circle actions on universal dimension. Equipping $\dim$ with a natural $\mathbb T$-action amounts to choosing a pointed map into the single-circle component $B\mathbb T\to M_1\simeq B\operatorname{Aut}(\dim)\simeq B\mathbb T\simeq K(\mathbb Z,2)$. Because $H^2(B\mathbb T;\mathbb Z)\cong\mathbb Z$ with vanishing lower reduced cohomology, the mapping anima of natural circle actions is a static anima indexed by $\mathbb Z$:
$$
 \operatorname{Map}_*\bigl(B\mathbb T,B\operatorname{Aut}(\dim)\bigr)
 \;\simeq\;\mathbb Z,
$$
where $k\in\mathbb Z$ pulls back the standard action ($k=1$) along $u\mapsto u^k$. In the [action mode of Figure 3](/notebook/trace/en/fig-02-bordism-circle/#action), fixing $\gamma_1$ and turning $u$ once under action $k$ reads $u^{-k}$ at $1\in S^1$, lifting from $0$ to $-k$ on $\mathbb R$.

Do not confuse action $k=-1$ with loop reversal in $\mathsf{Span}(\mathsf{An})$. Reversal $r(\gamma)(z)=\gamma(\bar z)$ is natural in all anima $X$ and satisfies the semidirect relation $r(u\cdot\gamma)=u^{-1}\cdot r(\gamma)$, generating with $\mathbb T$ the full orthogonal group $O(2)=\mathbb T\rtimes C_2$. Action $k=-1$ merely rotates the parameter backwards while keeping every loop in the winding-$+1$ component of $\mathcal L S^1$; reversal $r$, by contrast, sends $\gamma_1$ (winding $+1$) across to $\gamma_{-1}$ (winding $-1$). Because $\operatorname{Aut}(\dim)\simeq\mathbb T$ is connected, every element is homotopic to $\mathrm{id}_{\dim}$ and preserves connected components of $\dim_{\mathcal M}(Y)$, so $r$ cannot arise from a natural automorphism of categorical dimension across general symmetric monoidal categories.

Reflecting the geometric circle reverses its orientation in $\mathcal B$, giving an orientation-preserving isomorphism from $\dim_{\mathcal B}(-)$ to $\dim_{\mathcal B}(+)$ that evaluates to a natural equivalence between two different inputs, $\dim_{\mathcal M}(Y^\vee)\xrightarrow{\sim}\dim_{\mathcal M}(Y)$. Only when $Y$ carries an extra symmetric self-duality $Y\simeq Y^\vee$—as every anima $X$ in spans happens to do—does this comparison close into a reflection involution $r$ on a single output.

## The Morita category of ring spectra and noncommutative $\mathrm{THH}$ {#morita}

Fix a base universe $\mathbb U$. For a noncommutative associative ring spectrum $A\in\mathrm{Alg}(\mathrm{Sp}_{\mathbb U})$ and its right-module category $Y=\mathrm{Mod}_A\in\mathcal M=\mathrm{Pr}^{\mathrm L}_{\mathrm{st},\mathbb U}$, [the opening note](/en/notes/from-trace-to-thh/#noncommutative-thh) defined
$$
 \mathrm{THH}(A)\;\coloneqq\;\dim_{\mathcal M}(\mathrm{Mod}_A)(\mathbb S)
 \;\simeq\;A\otimes_{A\otimes_{\mathbb S}A^{\mathrm{op}}}A.
$$
Embedding $\mathcal M$ (with $\mathbb U$-colimit-preserving exact functors) into the presheaf Stefanich ring $R=i_1\mathcal P_{\mathbb V}(\mathcal M)$ in a larger universe $\mathbb V$ neither assumes $A$ commutative nor imposes the fixed $\kappa$-compactness restriction of $1\mathrm{Pr}$. Since colimit-preserving endofunctors of $\mathrm{Sp}_{\mathbb U}$ are determined by evaluation at $\mathbb S$, level $0$ is identified via
$$
 R_0\;\simeq\;\operatorname{Map}_{\mathcal M}(\mathrm{Sp}_{\mathbb U},\mathrm{Sp}_{\mathbb U})
 \xrightarrow[\;\sim\;]{\;H\mapsto H(\mathbb S)\;}
 \mathrm{Sp}_{\mathbb U}^\simeq.
$$

Evaluating the single-circle component $M_1\simeq B\mathbb T$ at $y(\mathrm{Mod}_A)$ and then at $\mathbb S$ immediately produces a pointed map $B\mathbb T\to\mathrm{Sp}_{\mathbb U}^\simeq$, making $\mathrm{THH}(A)\in\operatorname{Fun}(B\mathbb T,\mathrm{Sp}_{\mathbb U})$ a spectrum with a $\mathbb T$-action. Because this action depends only on the point $y(\mathrm{Mod}_A)\in\mathfrak D(R)$, any equivalence $\mathrm{Mod}_A\simeq\mathrm{Mod}_B$ (such as $B=M_r(A)$) yields **$\mathbb T$-equivariant Morita invariance** $\mathrm{THH}(A)\simeq\mathrm{THH}(B)$ in $\operatorname{Fun}(B\mathbb T,\mathrm{Sp}_{\mathbb U})$.

To see this circle action directly on $A$ itself—and why noncommutativity of $A$ never obstructs rotation—we change the morphisms between ring spectra. Inside $(\mathrm{Alg}(\mathrm{Sp}_{\mathbb U}),\otimes_{\mathbb S},\mathbb S)$ with ring homomorphisms, a noncommutative $A$ is not dualisable because $A\otimes_{\mathbb S}A^{\mathrm{op}}$ generally admits no ring map back to $\mathbb S$. Relaxing morphisms from ring maps to bimodule spectra brings us to the **Morita category**.

{{< definition id="def-morita" title="The Morita category of associative ring spectra" >}}
The **Morita $(\infty,1)$-category** $\mathrm{Mor}(\mathrm{Sp}_{\mathbb U})$ of associative ring spectra is the underlying $(\infty,1)$-category of the Morita $(\infty,2)$-category $\mathrm{Alg}_1(\mathrm{Sp}_{\mathbb U})$ obtained by discarding non-invertible bimodule maps ([Lurie, *Higher Algebra* §§4.4, 4.8.4](https://www.math.ias.edu/~lurie/papers/HA.pdf#page=746)), specified by:

- **Objects**: associative ring spectra $A\in\mathrm{Alg}(\mathrm{Sp}_{\mathbb U})$;

- **Morphisms and mapping anima**: morphisms from $A$ to $B$ are $(A,B)$-bimodule spectra ${}_A P_B\in{}_A\mathrm{Bimod}_B\simeq\mathrm{Mod}_{A^{\mathrm{op}}\otimes_{\mathbb S}B}$, with $\operatorname{Map}_{\mathrm{Mor}(\mathrm{Sp}_{\mathbb U})}(A,B)\simeq({}_A\mathrm{Bimod}_B)^\simeq$;

- **Composition and identities**: relative tensor product ${}_A(P\otimes_B Q)_C$ with identity ${}_A A_A$. Under the higher Eilenberg–Watts equivalence $\operatorname{Fun}^{\mathrm L}(\mathrm{Mod}_A,\mathrm{Mod}_B)\simeq{}_A\mathrm{Bimod}_B$, relative tensor product matches composition of colimit-preserving functors $M\mapsto M\otimes_A P$, thereby inheriting all higher associativity coherences;

- **Symmetric monoidal structure**: exterior tensor product $-\otimes_{\mathbb S}-$ over $\mathbb S$ with unit $\mathbb S$, whose endomorphism anima is $\operatorname{Map}_{\mathrm{Mor}(\mathrm{Sp}_{\mathbb U})}(\mathbb S,\mathbb S)\simeq({}_{\mathbb S}\mathrm{Bimod}_{\mathbb S})^\simeq\simeq\mathrm{Sp}_{\mathbb U}^\simeq$.
{{< /definition >}}

Inside $\mathrm{Mor}(\mathrm{Sp}_{\mathbb U})$, every associative ring spectrum $A$ is dualisable with dual $A^{\mathrm{op}}$: $A$ itself viewed as an $(\mathbb S,A^{\mathrm{op}}\otimes_{\mathbb S}A)$-bimodule gives $\operatorname{coev}_A\colon\mathbb S\to A^{\mathrm{op}}\otimes_{\mathbb S}A$, and viewed as an $(A\otimes_{\mathbb S}A^{\mathrm{op}},\mathbb S)$-bimodule gives $\operatorname{ev}_A\colon A\otimes_{\mathbb S}A^{\mathrm{op}}\to\mathbb S$. Because both $\mathrm{id}_A$ and $\operatorname{coev}_A$ have underlying bimodule $A$, the relative tensor product in the triangle composite satisfies
$$
 (A\otimes_{\mathbb S}A)\otimes_{A\otimes_{\mathbb S}A^{\mathrm{op}}\otimes_{\mathbb S}A}(A\otimes_{\mathbb S}A)
 \;\simeq\;(A\otimes_{\mathbb S}A^{\mathrm{op}})\otimes_{A\otimes_{\mathbb S}A^{\mathrm{op}}}A
 \;\simeq\;{}_A A_A
$$
(and symmetrically on the other side), verifying the triangle identities. The bordism functor $Z_A\colon\mathcal B\to\mathrm{Mor}(\mathrm{Sp}_{\mathbb U})$ sending $+\mapsto A$ evaluates on the single-circle component $B\mathbb T$ to factorisation homology $\int_{S^1}A$ ([Lurie, Example 4.2.2](https://www.math.ias.edu/~lurie/papers/cobordism.pdf#page=92)).

Composing $Z_A$ with the fully faithful symmetric monoidal right-module embedding $\mathrm{Mod}_{(-)}\colon A\mapsto\mathrm{Mod}_A,\;{}_A P_B\mapsto(-\otimes_A P)$ ([Lurie, Theorems 4.8.4.1, 4.8.4.6](https://www.math.ias.edu/~lurie/papers/HA.pdf#page=746)) produces a symmetric monoidal bordism functor taking $+$ to $\mathrm{Mod}_A$, just like $Z_{\mathrm{Mod}_A}$. By uniqueness in the $1$-dimensional Cobordism Hypothesis, the left triangle commutes, and restricting to the single-circle component $B\mathbb T\subset\operatorname{Map}_{\mathcal B}(\varnothing,\varnothing)$ yields the equivariant evaluation triangle on the right:

{{< cdrow >}}
{{< tikzcd width="215" alt="Commutative triangle of symmetric monoidal 1-bordism functors Z_A and Z_{Mod_A} intertwined by the right-module embedding" >}}
& \mathrm{Mor}(\mathrm{Sp}_{\mathbb{U}}) \ar[dd, hook, "\mathrm{Mod}_{(-)}"] \\
\mathcal{B} \ar[ur, "Z_A"] \ar[dr, "Z_{\mathrm{Mod}_A}"'] & \\
& \mathrm{Pr}^{\mathrm{L}}_{\mathrm{st},\mathbb{U}}
{{< /tikzcd >}}
<span class="cdsep">\(\Longrightarrow\)</span>
{{< tikzcd width="255" alt="Commutative triangle on the single-circle component BT identifying factorisation homology with right-module dimension evaluated at the sphere spectrum" >}}
& \mathrm{Sp}_{\mathbb{U}}^{\simeq} \\
B\mathbb{T} \ar[ur, "\int_{S^1} A"] \ar[dr, "\dim_{\mathcal{M}}(\mathrm{Mod}_A)"'] & \\
& \operatorname{Map}_{\mathcal{M}}(\mathrm{Sp}_{\mathbb{U}},\mathrm{Sp}_{\mathbb{U}}) \ar[uu, "\sim", "H\mapsto H(\mathbb{S})"']
{{< /tikzcd >}}
{{< /cdrow >}}

This gives the $\mathbb T$-equivariant equivalence $\mathrm{THH}(A)=\dim_{\mathcal M}(\mathrm{Mod}_A)(\mathbb S)\simeq\int_{S^1}A$ directly in $\operatorname{Fun}(B\mathbb T,\mathrm{Sp}_{\mathbb U})$.

Cutting the oriented circle along $Z_A\colon\mathcal B\to\mathrm{Mor}(\mathrm{Sp}_{\mathbb U})$ as in Figure 2 clarifies why noncommutativity respects rotation. The left cup $\varnothing\to -\sqcup +$ and right cap $-\sqcup +\to\varnothing$ place $A^{\mathrm{op}}$ and $A$ at the two signed cuts, while any chain of forward arcs $+\to +$ along the positive strand each carry ${}_A A_A$, with left $A$-action at the incoming end and right $A$-action at the outgoing end. Erasing an intermediate positive cut contracts ${}_A A_A\otimes_A{}_A A_A\xrightarrow{\sim}{}_A A_A$, always pairing the **right** $A$-action of the preceding arc with the **left** $A$-action of the following arc; closing the cup and cap across both cuts then contracts left and right actions simultaneously into $A\otimes_{A\otimes_{\mathbb S}A^{\mathrm{op}}}A$.

Sliding cuts along the circle's orientation permutes exterior factors using only the symmetry of $(\mathrm{Sp}_{\mathbb U},\otimes_{\mathbb S},\mathbb S)$—never commuting elements inside $A$—and keeps "previous right meets next left" intact. Reversing the circle, by contrast, swaps $+$ with $-$ ($A$ with $A^{\mathrm{op}}$), which cannot turn back onto $A$ without an anti-involution $A\simeq A^{\mathrm{op}}$—matching $\operatorname{Aut}(\dim)\simeq\mathbb T$.

## The universal trace: from constant dimension to local systems on the circle {#universal-trace}

So far we have only traced identities $\dim(Y)=\operatorname{tr}(\mathrm{id}_Y)$; where does an operator enter? Given a dualisable $Y\in\mathfrak D(R)$ and a self-equivalence $F\colon Y\xrightarrow{\sim}Y$, gluing the two ends of an interval by $F$ specifies a functor $S^1\simeq B\mathbb Z\to\mathfrak D(R)$ sending the basepoint to $Y$ and the generator $1\in\mathbb Z$ to the monodromy $F$ (a dualisable [local system](/en/notes/characters-from-higher-traces/#local-systems) on the circle). Such pairs $(Y,F)$ form the free loop Gestalt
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

Writing $(Y,F)\mapsto\operatorname{tr}(F)$ pointwise does not by itself supply all higher conjugation coherences required of a morphism in $\mathrm{Gest}$, nor does it reveal what other morphisms exist from $\mathcal L\mathfrak D$ to $\mathbb A^1_0$. Representing parametrised families $\mathfrak D^K$ directly computes this entire mapping anima at once. For any small anima $K$, let $\mathcal B(K)=\mathrm{Bord}^{\mathrm{or}}_1(K)$ be the $K$-labelled oriented $1$-bordism category, whose objects and bordisms carry maps to $K$ glued along boundary collars. Every path $\gamma\colon[0,1]\to K$ becomes an interval bordism from $(+,\gamma(0))$ to $(+,\gamma(1))$ encoding parallel transport. By the [$1$-dimensional Cobordism Hypothesis](https://arxiv.org/pdf/1811.11654#page=15), evaluating at $K$-labelled positive points yields
$$
 \mathfrak D^K(R)\;=\;\operatorname{Map}\bigl(K,\mathfrak D(R)\bigr)
 \;\simeq\;\operatorname{Fun}^{\otimes}\bigl(\mathcal B(K),R_1\bigr)^\simeq,
$$
so $\mathfrak D^K$ is represented by $i_1\mathcal P(\mathcal B(K))$.

Meanwhile, endomorphisms of the unit $\varnothing$ in $\mathcal B(K)$ have empty boundary, so they form the moduli space $\operatorname{Mfd}_1^K$ of closed oriented $1$-manifolds equipped with a map to $K$ (closed manifolds only, as distinct from the full bordism category $\mathcal B(K)$). Symmetric monoidal Yoneda therefore gives
$$
 \begin{aligned}
 \operatorname{Map}_{\mathrm{Gest}}(\mathfrak D^K,\mathbb A^1_0)
 &\;\simeq\;\operatorname{Map}_{\mathcal P(\mathcal B(K))}\bigl(y(\varnothing),y(\varnothing)\bigr)\\
 &\;\simeq\;\operatorname{Map}_{\mathcal B(K)}(\varnothing,\varnothing)\\
 &\;\simeq\;\operatorname{Mfd}_1^K.
 \end{aligned}
$$

Each connected closed oriented $1$-manifold is an oriented circle carrying a free loop $S^1\to K$, on which $\mathbb T=S^1$ acts by rotating the circle parameter. Quotienting out circle reparametrisation while retaining stabiliser homotopies uses **homotopy orbits**.

{{< definition id="def-borel" title="Homotopy orbits and homotopy fixed points (the Borel construction)" >}}
An action of a group anima $G$ on an anima $X$ is a functor $BG\to\mathsf{An}$ sending the basepoint to $X$ and loops $G\simeq\Omega BG$ to self-equivalences. Its **homotopy quotient** (or **Borel construction**) and **homotopy fixed points** are the colimit and limit over $BG$:
$$
 X_{hG}\;\coloneqq\;\operatorname*{colim}_{BG}X,\qquad
 X^{hG}\;\coloneqq\;\operatorname*{lim}_{BG}X.
$$
In topological spaces, choosing a contractible free $G$-space $EG$ (with $EG/G\simeq BG$) and replacing $X$ by $EG\times X$ makes the diagonal $G$-action free before taking the ordinary quotient, $X_{hG}\simeq(EG\times X)/G$, preserving stabiliser homotopies even at fixed points (for example $\ast_{h\mathbb T}\simeq E\mathbb T/\mathbb T\simeq B\mathbb T$). Projecting $X\to\ast$ yields the **Borel fibre sequence** over $BG$ with homotopy fibre $X$,
$$
 X\longrightarrow X_{hG}\longrightarrow BG,
$$
and $X^{hG}$ is equivalently the space of homotopy sections of the Borel projection $X_{hG}\to BG$.
{{< /definition >}}

Taking $\mathbb T$-homotopy orbits on $\mathcal L K$ and disjoint unions of finite collections of circles yields
$$
 \operatorname{Map}_{\mathrm{Gest}}(\mathfrak D^K,\mathbb A^1_0)
 \;\simeq\;\operatorname{Mfd}_1^K
 \;\simeq\;\operatorname{Free}_{\mathbb E_\infty}\bigl((\mathcal L K)_{h\mathbb T}\bigr).
$$
In particular, when $K=\ast$, $\mathcal B(\ast)\simeq\mathrm{Bord}^{\mathrm{or}}_1$, $\mathfrak D^\ast(R)\simeq\mathfrak D(R)$, and $\operatorname{Mfd}_1^\ast\simeq\operatorname{Map}_{\mathrm{Bord}^{\mathrm{or}}_1}(\varnothing,\varnothing)$; since $\mathcal L \ast\simeq\ast$ and $\ast_{h\mathbb T}\simeq B\mathbb T$, this immediately recovers $\operatorname{Map}_{\mathrm{Gest}}(\mathfrak D,\mathbb A^1_0)\simeq\operatorname{Free}_{\mathbb E_\infty}(B\mathbb T)$.

Restricting along constant families $c_K\colon\mathfrak D\to\mathfrak D^K$ forgets the $K$-label. Specifying both $a\colon\mathfrak D^K\to\mathbb A^1_0$ and an identification $\eta\colon a\circ c_K\simeq\dim$ places the underlying unlabelled closed bordism in the single-circle component and identifies it with $d\in B\mathbb T$. Taking the homotopy fibre at $d$ of the Borel fibre sequence $\mathcal L K\to(\mathcal L K)_{h\mathbb T}\to B\mathbb T$ on the single-circle component gives
$$
 \operatorname{hofib}_d\Bigl((\mathcal L K)_{h\mathbb T}\longrightarrow B\mathbb T\Bigr)
 \;\simeq\;\mathcal L K,
$$
cancelling the bordism-circle quotient to recover $\mathcal L K=\operatorname{Map}(S^1,K)$: only the parametrisation of the closed bordism circle is fixed, while the loop in $K$ remains completely free.

Finally set $K=S^1$ to return to $\mathfrak D^{S^1}=\mathcal L\mathfrak D$ and inspect the full mapping anima $\operatorname{Map}_{\mathrm{Gest}}(\mathcal L\mathfrak D,\mathbb A^1_0)$ without fixing $\eta$ in advance. Requiring restriction to the $\dim$ component along constant loops already fixes a single closed circle, and in the bordism model $\operatorname{tr}$ corresponds to the identity label $\mathrm{id}_{S^1}$ ($m=1$). Yet single labelled circles still break up by winding number $m\in\mathbb Z$, reading monodromy $F^m$ and evaluating to $\operatorname{tr}(F^m)$: on $\mathbb Q$ with multiplication by $2$, $m=1,-1,2$ give $2,1/2,4$, whereas along constant loops $F=\mathrm{id}_Y$ all integers $m$ collapse to the same dimension $\dim(Y)$. Can we single out $m=1$ without bordism pictures by requiring rotation invariance under the parameter circle together with the standard circle action $k=1$ on constant loops?

Two circles act here: the bordism circle $\mathbb T_{\mathrm{bord}}$ and the parameter circle $\mathbb T_{\mathrm{par}}$ carrying the local system. On the winding-$m$ component of $\mathcal L S^1$, evaluation at $1$ has contractible fibre, so the rigid subfamily $\gamma_b(z)=bz^m$ ($b\in S^1$) is an equivariant equivalence for both rotations ([Steinebrunner, Lemma 5.9](https://arxiv.org/pdf/1811.11654#page=22)): rotating the bordism circle by $u\in\mathbb T_{\mathrm{bord}}$ and the parameter circle by $v\in\mathbb T_{\mathrm{par}}$ sends $\gamma_b$ to $v\gamma_b(u^{-1}z)=(vbu^{-m})z^m$, transforming the phase $b\in S^1$ by
$$
 b\;\longmapsto\;vbu^{-m}.
$$
Quotienting first by $\mathbb T_{\mathrm{bord}}$ ($v=1$) gives the component $N_m\simeq(S^1)_{h\mathbb T_{\mathrm{bord}}}\subset\operatorname{Map}_{\mathrm{Gest}}(\mathcal L\mathfrak D,\mathbb A^1_0)$ of $\operatorname{tr}(F^m)$; when $m=1$, $b\mapsto bu^{-1}$ acts freely and transitively on $b\in S^1$, making $N_1\simeq(S^1)_{h\mathbb T_{\mathrm{bord}}}\simeq\ast$ contractible.

For general $m\in\mathbb Z$, the combined action $b\mapsto vbu^{-m}$ is transitive on $b\in S^1$ with stabiliser at $b=1$ equal to the subgroup $H_m=\{(u,u^m)\mid u\in\mathbb T\}\cong\mathbb T$. Passing to $\mathbb T_{\mathrm{par}}$-homotopy orbits identifies the Borel space $(N_m)_{h\mathbb T_{\mathrm{par}}}\simeq(S^1)_{h(\mathbb T_{\mathrm{bord}}\times\mathbb T_{\mathrm{par}})}$ with $BH_m\simeq B\mathbb T$, whose two projections give label-forgetting restriction to constant loops (left leg, degree $1$) and the Borel projection onto the parameter circle (right leg, degree $m$):

{{< tikzcd width="340" alt="Commutative diagram of projections from BH_m to the bordism and parameter circles with homotopy section s forcing mk=1" >}}
& BH_m \simeq B\mathbb{T} \ar[dl, "B(u\mapsto u)"', "\sim"] \ar[dr, "B(u\mapsto u^m)"'] & \\
B\mathbb{T}_{\mathrm{bord}} & & B\mathbb{T}_{\mathrm{par}} \ar[ul, dashed, bend right=30, "s"'] \ar[ll, "B(v\mapsto v^k)"]
{{< /tikzcd >}}

A coherent rotation-invariance structure on $\operatorname{tr}(F^m)$ (a point of $N_m^{h\mathbb T_{\mathrm{par}}}$) is a homotopy section $s$ of the right leg—for $m=2$, one full turn of $v\in\mathbb T_{\mathrm{par}}$ forces half a turn of $u$ ending at $-1$ in $H_2$, obstructing a continuous square-root section—while $\mathbb T_{\mathrm{par}}$ acts trivially on constant loops, so composing $s$ with the left leg gives the induced circle action $k$ on constant-loop dimensions. Reading degrees on $\pi_2\cong\mathbb Z$, the section condition $m\cdot\deg(s)=1$ along the right leg already rules out $m=0$ and all $|m|\ge 2$, leaving only $m=\pm 1$ ($\operatorname{tr}(F)$ and $\operatorname{tr}(F^{-1})$); composing with the left leg gives $\deg(s)=k$, so fixing the standard orientation $k=1$ from Figure 3 uniquely singles out $m=1$, namely $\operatorname{tr}\colon\mathcal L\mathfrak D\to\mathbb A^1_0$, for which the right leg is an equivalence and the anima of rotation-invariance data is contractible ([Hoyois–Scherotzke–Sibilla, Theorem 2.14 and Remark 2.17](https://arxiv.org/pdf/1511.03589#page=14)).

<nav class="trace-next" aria-label="Series">
  <a href="/en/notes/from-trace-to-thh/">Previous · From the Linear-Algebraic Trace to THH and TC</a>
  <a href="/en/notes/from-universal-dimension-to-higher-traces/">Next · From Universal Dimension to Higher Traces</a>
</nav>
