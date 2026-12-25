---
title: "Traces and Characters"
slug: characters-from-higher-traces
date: 2026-12-25T00:00:00+08:00
lastmod: 2026-12-25T18:00:00+08:00
isCJKLanguage: false
math: true
traceSeries: true
draft: false
description: "From permuting three points to local systems: extract the free-loop circle and global character directly from the dimension of the local-system category, then derive the free-loop transfer and induced character formula."
tags:
  - Characters
  - Representation Theory
  - Higher Traces
  - Local Systems
categories:
  - Mathematics
ShowToc: true
TocOpen: false
comments: true
---

<nav class="trace-path" aria-label="Series">
  <a href="/en/notes/from-the-trace/">Starting from the Trace in Linear Algebra</a> <span>Characters and local systems · III</span>
</nav>

Start with a matrix. Number three points and let their permutation group $S_3$ act on $V=\mathbb C^3$. A permutation $g$ sends the $j$-th basis vector $e_j$ to $e_{g(j)}$. The resulting linear operators $\rho(g)$ satisfy $\rho(gh)=\rho(g)\rho(h)$.

{{< definition id="def-character" title="Group representations and characters" >}}

Let $G$ be a group and $V$ a vector space over a field $k$. A group homomorphism $\rho\colon G\to\mathrm{GL}(V)$ is a **representation** of $G$ on $V$. When $V$ is finite-dimensional, take the trace of the linear operator associated to each $g\in G$. The resulting function
$$
 \chi_V(g)\;\coloneqq\;\operatorname{tr}\bigl(\rho(g)\bigr)
$$
is the **character** of the representation $(V,\rho)$.
{{< /definition >}}

The $j$-th diagonal entry of a permutation matrix is $1$ if $g(j)=j$ and zero otherwise. Thus the trace counts fixed points. The identity fixes three points, a transposition fixes one and a three-cycle fixes none. Throughout we list the values on these three classes in the order $e,(12),(123)$, so $\chi_V=(3,1,0)$.

To get a negative value we need only remove a line from $V$. Permutations fix the line $L=\mathbb C(1,1,1)$ of constant vectors pointwise. They also preserve the plane of vectors whose coordinates sum to zero,
$$
 W=\{(x_1,x_2,x_3)\mid x_1+x_2+x_3=0\}.
$$
Subtract the mean of the three coordinates from each coordinate. The result lies in $W$, giving $V=L\oplus W$. In a basis adapted to this decomposition every permutation matrix has two diagonal blocks. Subtracting $\chi_L=(1,1,1)$ from $\chi_V$ entry by entry gives
$$
 \chi_W=(2,0,-1).
$$

<figure id="trace-fig-7" class="trace-figure">
  <a href="/notebook/trace/en/fig-char-triangle-splitting.svg" data-trace-view="image" aria-label="Enlarge figure 7 · Subtract the centroid from each basis vector. On the real plane of coordinate sum zero, the traces of the identity, a transposition and a three-cycle are two, zero and minus one.">
    <picture>
      <source media="(max-width: 630px)" srcset="/notebook/trace/en/compact/fig-char-triangle-splitting.svg">
      <img src="/notebook/trace/en/fig-char-triangle-splitting.svg" alt="Subtract the centroid from each basis vector. On the real plane of coordinate sum zero, the traces of the identity, a transposition and a three-cycle are two, zero and minus one." width="794" height="313" loading="lazy" decoding="async">
    </picture>
  </a>
</figure>

**Figure 7. The trace after removing the constant line.** Set $b=(e_1+e_2+e_3)/3$. The vertices $u_j=e_j-b$ lie in the real plane inside $W$. A transposition fixes an axis and multiplies the perpendicular direction by $-1$, giving trace zero. A three-cycle rotates the plane by $120^\circ$, with trace $2\cos(120^\circ)=-1$.

## From the geometric trace to the classical character {#geometric-trace-to-character}

View $G$ as the one-object groupoid $BG$. Its arrows are the elements $g\in G$. Since $S^1\simeq B\mathbb Z$, a functor from the circle in this model is determined by the image of the free generator $1\in\mathbb Z$. Thus a map
$$
 \gamma_g\colon S^1\simeq B\mathbb Z\longrightarrow BG,\qquad 1\longmapsto g,
$$
with a chosen trivialisation at the cut amounts to a choice of an element $g$ in $G$. Changing that trivialisation by $h\in G$ conjugates $g$ to $hgh^{-1}$. For example, conjugating $(12)$ by $(123)$ gives $(23)$. The space of all free loops is precisely the [geometric trace computed in $\mathsf{Span}(\mathsf{An})$ in the opening note](/en/notes/from-trace-to-thh/#trace-in-spans),
$$
 \operatorname{tr}_{\mathsf{Span}(\mathsf{An})}(\mathrm{id}_{BG})
 \;\simeq\;(BG)^{S^1}\;=\;\mathcal L BG
 \;\simeq\;\coprod_{[g]}BC_G(g),
$$
with one component for each conjugacy class $[g]$. The automorphism group of the loop $\gamma_g$ is the centraliser $C_G(g)=\{h\in G\mid hg=gh\}$. Choosing $\gamma_g\colon S^1\to BG$ simply picks a point of the geometric trace of $BG$.

Now write a finite-dimensional complex representation $\rho\colon G\to\mathrm{GL}(V)$ as a functor $\rho\colon BG\to(\mathsf{Vect}^{\mathrm{fd}}_{\mathbb C})^\simeq$. It sends the unique object to the dualisable vector space $V$ and the arrow $g$ to the automorphism $\rho(g)$. Following a loop $\gamma_g$ in the geometric trace along $\rho$ gives a vector space in $\mathsf{Vect}_{\mathbb C}$ together with its monodromy, the pair $(V,\rho(g))$. Taking the categorical trace in $\mathsf{Vect}_{\mathbb C}$ gives the composite
$$
 \mathcal L BG
 \xrightarrow{\;\mathcal L\rho\;}
 \mathcal L\bigl((\mathsf{Vect}^{\mathrm{fd}}_{\mathbb C})^\simeq\bigr)
 \xrightarrow{\;\operatorname{tr}_{\mathsf{Vect}_{\mathbb C}}\;}
 \mathbb C,
 \qquad
 \gamma_g\longmapsto\bigl(V,\rho(g)\bigr)\longmapsto\operatorname{tr}\bigl(\rho(g)\bigr)=\chi_V(g).
$$
The endomorphism anima $\mathbb C$ of the tensor unit of $\mathsf{Vect}_{\mathbb C}$ is discrete. All higher homotopies in a component $BC_G(g)$ become constant in $\mathbb C$. Following the loops and taking traces therefore recovers the classical class function $\chi_V(g)=\operatorname{tr}(\rho(g))$, with one number for each conjugacy class.

## Local systems and parallel transport {#local-systems}

Look at the functors $\rho\colon BG\to(\mathsf{Vect}^{\mathrm{fd}}_{\mathbb C})^\simeq$ and $\rho\circ\gamma_g\colon S^1\to(\mathsf{Vect}^{\mathrm{fd}}_{\mathbb C})^\simeq$. One has source $BG$, the other the circle $S^1$. Each assigns an object to every point of the base and an invertible transport to every path between points. Allowing an arbitrary base anima $A\in\mathsf{An}$ and an arbitrary target category $\mathcal C$ gives a **[local system](https://ou-liu-red-sugar.github.io/zh/wiki/local-system/)**.

{{< definition id="def-local-system" title="Local systems and dualisable local systems" >}}

Let $A\in\mathsf{An}$ be an anima and $\mathcal C$ an $\infty$-category. The **category of local systems** on $A$ with values in $\mathcal C$ is the functor category
$$
 \operatorname{Loc}_{\mathcal C}(A)\;\coloneqq\;\operatorname{Fun}(A,\mathcal C).
$$
A local system $X\in\operatorname{Loc}_{\mathcal C}(A)$ assigns a fibre $X_a\in\mathcal C$ to each point $a\in A$ and a parallel transport $X(\alpha)\colon X_a\xrightarrow{\sim}X_b$ to each path $\alpha\colon a\to b$. Every path in $A$ has a homotopy inverse, so $X(\alpha)$ is automatically an equivalence in $\mathcal C$. Higher homotopies of paths give compatible higher equivalences. A morphism of local systems is a natural transformation $f\colon X\Rightarrow Y$, a family of maps $f_a\colon X_a\to Y_a$ commuting with transport up to compatible homotopy. The maps $f_a$ need not be invertible. Since local systems send every path to an equivalence, the core of the category is the mapping space $\operatorname{Loc}_{\mathcal C}(A)^\simeq\simeq\operatorname{Map}_{\mathsf{An}}(A,\mathcal C^\simeq)$. When $(\mathcal C,\otimes,\mathbb 1)$ is symmetric monoidal, we call $X$ a **dualisable local system** if each fibre $X_a$ is dualisable in $\mathcal C$. Parallel transport carries dualisability from any one fibre to every other fibre in the same component of $A$. The core of all such systems is
$$
 \operatorname{Loc}_{\mathcal C}^{\mathrm{dual}}(A)^\simeq
 \;\simeq\;\operatorname{Map}_{\mathsf{An}}\bigl(A,(\mathcal C^{\mathrm{dual}})^\simeq\bigr).
$$
{{< /definition >}}

Varying the base and the target shows how much geometry a local system can record.

- **Representations, monodromy on the circle and coverings.** For $A=BG$ and $\mathcal C=\mathsf{Vect}_{\mathbb C}$, the category $\operatorname{Fun}(BG,\mathsf{Vect}_{\mathbb C})\simeq\operatorname{Rep}_{\mathbb C}(G)$ consists of all complex representations and $G$-equivariant linear maps. Its dualisable local systems are precisely the finite-dimensional representations. For $A=S^1\simeq B\mathbb Z$ a local system is a pair $(V,F)$ consisting of an object and a monodromy autoequivalence. With target $\mathcal C=\mathsf{Set}$ a local system $E\colon A\to\mathsf{Set}$ assigns sets to points and permutes each fibre along loops. Passing to the total space $\operatorname*{colim}_A E\to A$ recovers a **covering space**. Taking the free complex vector space on each fibre of a three-sheeted covering gives a permutation local system of rank three, just as in the opening example.

- **Truncation at the level of $1$-categories and higher monodromy.** Suppose $\mathcal C$ is an ordinary $1$-category such as $\mathsf{Set}$ or $\mathsf{Vect}_{\mathbb C}$. Its mapping spaces are discrete. Homotopies on the cells of $A$ of dimension two and above carry no extra data in $\mathcal C$, so on a connected base $A$ a local system sees only the action of the fundamental group $\pi_1(A,a)$. With a target such as $\mathrm{Sp}$ or $\mathsf{An}$ the mapping spaces themselves have higher homotopy and the higher homotopy groups of the base can enter. Consider the simply connected sphere $S^2$, where $\pi_1(S^2)=0$ and $\pi_2(S^2)\cong\mathbb Z$. Every $\mathsf{Vect}_{\mathbb C}$-valued local system on it is constant up to equivalence. A spectrum-valued local system $S^2\to\mathrm{Sp}$ also specifies, for the fibre spectrum $M\in\mathrm{Sp}$, a loop based at the identity automorphism $\mathrm{id}_M$.

We can now repeat the two steps for $BG$ over any base anima $A$ with values in a symmetric monoidal category $\mathcal C$. Given a dualisable local system $X\colon A\to(\mathcal C^{\mathrm{dual}})^\simeq$, first take the geometric trace of $A$ in $\mathsf{Span}(\mathsf{An})$, namely $\mathcal L A=\operatorname{Map}(S^1,A)$. Following each free loop $\gamma\colon S^1\to A$ along $X$ gives the dualisable local system $X\circ\gamma$ on the circle. Composing with the categorical trace in $\mathcal C$ gives the free loop character
$$
 \mathcal L A
 \xrightarrow{\;\mathcal L X\;}
 \mathcal L\bigl((\mathcal C^{\mathrm{dual}})^\simeq\bigr)
 \xrightarrow{\;\operatorname{tr}_{\mathcal C}\;}
 \operatorname{Map}_{\mathcal C}(\mathbb 1,\mathbb 1)
$$
Evaluated on a test ring $R$ in [Gestalten](/en/notes/the-circle-in-the-trace/#universal-trace), this is the map $\mathfrak D^A\to(\mathbb A^1_0)^{\mathcal L A}$.

## The dimension of the category of local systems and the character on a cylinder {#character-circle-and-square}

In the last two sections we supplied the circle $S^1$ ourselves to probe $A$ one loop at a time. Now put $S^1$ aside. If we start just with the category $\operatorname{Loc}_{\mathcal C}(A)=\operatorname{Fun}(A,\mathcal C)$ of local systems on $A$, can the categorical trace itself recover the circle and the whole character at once?

[Carmeli, Cnossen, Ramzi and Yanovski (CCRY)](https://arxiv.org/pdf/2210.17364#page=42) go up one categorical level. Let $\mathcal C$ be a presentable symmetric monoidal category whose tensor product preserves small colimits separately in each variable. Write $\mathcal M=\operatorname{Mod}_{\mathcal C}(\mathrm{Pr}^{\mathrm L})$ for the symmetric monoidal $(\infty,2)$-category of presentable $\mathcal C$-linear categories and colimit-preserving $\mathcal C$-linear functors. Its tensor unit is $\mathcal C$ itself and its enriched endomorphism category is $\Omega\mathcal M\simeq\mathcal C$. A single categorified trace $\operatorname{Tr}_{\mathcal C}$ in $\mathcal M$ therefore gives an object of $\mathcal C$. For any anima $K$ we write $\mathbb 1[K]$ for its linearisation, the [copower from the opening note](/en/notes/from-trace-to-thh/#cospans-and-commutative-thh) $K\odot\mathbb 1=\operatorname*{colim}_K\mathbb 1\in\mathcal C$. The category of local systems $\mathcal C[A]\coloneqq\operatorname{Fun}(A,\mathcal C)$ is the free presentable $\mathcal C$-linear category on $A$. The objects $a_!\mathbb 1$ obtained by pushing the unit forward along the points $a\colon\ast\to A$ generate it under colimits and tensoring by objects of $\mathcal C$.

Send the category of spans $\mathsf{Span}(\mathsf{An})$ of the opening note into $\mathcal M$ via $\mathcal C[-]$. A span $A\xleftarrow{u}Z\xrightarrow{v}B$ acts by pullback $u^*\colon\mathcal C[A]\to\mathcal C[Z]$ along the backward leg followed by left Kan extension $v_!\colon\mathcal C[Z]\to\mathcal C[B]$ along the forward leg. Base change for colimits in pullback squares, the Beck–Chevalley equivalence, makes $\mathcal C[-]$ compatible with composition of spans. Together with $\mathcal C[A]\otimes_{\mathcal C}\mathcal C[B]\simeq\mathcal C[A\times B]$ and $\mathcal C[\ast]\simeq\mathcal C$ this gives a symmetric monoidal functor $\mathcal C[-]\colon\mathsf{Span}(\mathsf{An})\to\mathcal M$. Even before mentioning $S^1$ we see that $\mathcal C[A]$ is self-dual in $\mathcal M$. Coevaluation is $\Delta_!\circ p^*$ and evaluation is $p_!\circ\Delta^*$, where $p\colon A\to\ast$ and $\Delta\colon A\to A\times A$. To compute the trace of the identity of $\mathcal C[A]$ in $\mathcal M$, apply base change in the middle. The diagonal intersects itself in $A\times_{A\times A}A\simeq A^{S^1}=\mathcal L A$. Pushing forward to a point by $p_!$ then takes the colimit of the constant unit, giving [CCRY, Theorem 4.40](https://arxiv.org/pdf/2210.17364#page=46),
$$
 \dim_{\mathcal M}\bigl(\mathcal C[A]\bigr)
 \;=\;\operatorname{Tr}_{\mathcal C}\bigl(\mathrm{id}_{\mathcal C[A]}\bigr)
 \;\simeq\;\mathbb 1[\mathcal L A].
$$
The circle $S^1$ has appeared in the dimension of $\mathcal C[A]$ itself. As we saw in the [first note](/en/notes/the-circle-in-the-trace/#rotation), the dimension of every dualisable object in $\mathcal M$ carries the intrinsic circle action induced by $\operatorname{Aut}(\dim)\simeq\mathbb T=S^1$. Because $\mathcal C[-]$ is symmetric monoidal, uniqueness in the one-dimensional cobordism hypothesis gives $Z_{\mathcal C[A]}\simeq\mathcal C[-]\circ Z_A$ on the single-circle component. Thus **the action on $\operatorname{Tr}_{\mathcal C}(\mathrm{id}_{\mathcal C[A]})$ constructed from dimension in the first note becomes, on $\mathbb 1[\mathcal L A]$, the geometric $\mathbb T$-action rotating the parameters of free loops in $\mathcal L A$**. At the other end, for the unit $\mathcal C=\mathcal C[\ast]$, the circle acts trivially on $\operatorname{Tr}_{\mathcal C}(\mathrm{id}_{\mathcal C})\simeq\mathbb 1$.

In the classical case $A=BG$ and $\mathcal C=\mathsf{Vect}_{\mathbb C}$, the vector space $\mathbb C[\mathcal L BG]$ has one basis vector for each component of $\mathcal L BG$. It is isomorphic to the zeroth Hochschild homology of the group algebra,
$$
 \mathbb C[\pi_0\mathcal L BG]
 \;\cong\;\mathrm{HH}_0(\mathbb C[G])
 \;=\;\mathbb C[G]\big/[\mathbb C[G],\mathbb C[G]].
$$
On the right we quotient by the subspace spanned by commutators $xy-yx$. For $x,y\in G$ the elements $xy$ and $yx=y(xy)y^{-1}$ are conjugate. Conversely the difference of two conjugates $hgh^{-1}-g=(hg)h^{-1}-h^{-1}(hg)$ is itself a commutator. Thus the conjugacy classes form a basis of the quotient.

We have found the source $\mathbb 1[\mathcal L A]$ with its circle action. How can we obtain the whole character at once? Given a local system $X\colon A\to\mathcal C$, the universal property of $\mathcal C[A]$ extends $X$ to a colimit-preserving $\mathcal C$-linear functor
$$
 \bar X\colon\mathcal C[A]\longrightarrow\mathcal C,\qquad a_!\mathbb 1\longmapsto X_a.
$$
In the right-module model $\mathcal C[BG]\simeq\mathrm{Mod}_{\mathbb 1[G]}(\mathcal C)$ for $A=BG$ this reads $\bar X(M)=M\otimes_{\mathbb 1[G]}X$. Left multiplication by a positive loop $g$ becomes the action $X(g)$ on the fibre after tensoring, as in [CCRY, Lemma 4.49](https://arxiv.org/pdf/2210.17364#page=50). The underlying right adjoint of $\bar X$ has value $V\mapsto\underline{\operatorname{Hom}}_{\mathcal C}(X_a,V)$ at $a\in A$. **When $X$ is a dualisable local system**, dualisability of each $X_a$ identifies this functor with $V\mapsto X_a^\vee\otimes V$. It too preserves small colimits and is $\mathcal C$-linear, so $\bar X$ has a right adjoint **inside** $\mathcal M$ by [CCRY, Lemma 4.18](https://arxiv.org/pdf/2210.17364#page=38). This is exactly the adjointability needed to take the horizontal trace of the lax square in [Figure 4 of the previous note](/en/notes/from-universal-dimension-to-higher-traces/#square). This time its top and bottom edges belong to different categories.

{{< definition id="def-categorified-character" title="The character as a categorified trace (CCRY)" >}}

Let $X\in\mathcal C[A]$ be a dualisable local system. Fix a target object $Y\in\mathcal C$ and write $T_Y=(-)\otimes Y\colon\mathcal C\to\mathcal C$ for the corresponding endofunctor, with trace $\operatorname{Tr}_{\mathcal C}(T_Y)\simeq Y$. Choose maps $f_a\colon X_a\to X_a\otimes Y$ compatible with parallel transport, or equivalently a natural transformation $f\colon\bar X\Rightarrow T_Y\circ\bar X$. In the symmetric monoidal $(\infty,2)$-category $\mathcal M=\operatorname{Mod}_{\mathcal C}(\mathrm{Pr}^{\mathrm L})$ form the lax square with $T_Y$ at the top, $\mathrm{id}_{\mathcal C[A]}$ at the bottom, $\bar X$ on the vertical edges and $f$ in the interior. Its horizontal trace is a morphism in $\mathcal C$,
$$
 \chi_f\;\coloneqq\;\operatorname{Tr}_{\mathcal C}(\bar X,f)\colon\mathbb 1[\mathcal L A]\longrightarrow Y
$$
called the **twisted character** of $(X,f)$. Taking $Y=\mathbb 1$ and $f=\mathrm{id}$ gives the **whole character** of the local system $X$,
$$
 \chi_X\;\coloneqq\;\operatorname{Tr}_{\mathcal C}(\bar X,\mathrm{id})\colon\mathbb 1[\mathcal L A]\longrightarrow\mathbb 1.
$$
{{< /definition >}}

<figure id="trace-fig-8" class="trace-figure">
  <a href="/notebook/trace/en/fig-char-conjugacy-hh0.svg" data-trace-view="image" aria-label="Enlarge figure 8 · At left, the square for a loop lies below the square for a local system. In the middle, their horizontal traces compose. At right, tracing the pasted square closes the duality loop on the fibre at the basepoint.">
    <picture>
      <source media="(max-width: 630px)" srcset="/notebook/trace/en/compact/fig-char-conjugacy-hh0.svg">
      <img src="/notebook/trace/en/fig-char-conjugacy-hh0.svg" alt="At left, the square for a loop lies below the square for a local system. In the middle, their horizontal traces compose. At right, tracing the pasted square closes the duality loop on the fibre at the basepoint." width="920" height="468" loading="lazy" decoding="async">
    </picture>
  </a>
</figure>

**Figure 8. Evaluating a character on one loop by pasting two squares.** Read from the bottom up. Taking the horizontal traces separately, the lower square selects the input $[\gamma]\colon\mathbb 1\to\mathbb 1[\mathcal L A]$ and the upper square applies the whole character $\chi_f$. If we paste vertically first and then trace horizontally, $\bar X\circ a_!\simeq(-)\otimes X_a$ reduces the middle layer to the fibre at the basepoint. The strand $X_a^\vee$ contracts along the closed loop, leaving the arrow to $Y$.

Figure 8 connects this single map with the previous calculation one loop at a time. In the lower square, transporting the pushforward $a_!\colon\mathcal C\to\mathcal C[A]$ around the loop $\gamma$ based at $a$ gives an autoequivalence $\gamma_!$. Its horizontal trace is the inclusion of the loop $[\gamma]\colon\mathbb 1\to\mathbb 1[\mathcal L A]$ by [CCRY, Corollary 5.13](https://arxiv.org/pdf/2210.17364#page=60). The categorified trace respects vertical pasting of lax squares. If we paste the squares first, the identification $\bar X(a_!\mathbb 1)\simeq X_a$ takes $\gamma_!$ to the monodromy $X(\gamma)$ of the fibre, followed by $f_a$. Contracting $X_a$ gives $\chi_f\circ[\gamma]\simeq\operatorname{tr}_{X_a}(f_a\circ X(\gamma))$ compatibly over the entire space $\mathcal L A$, by [CCRY, Propositions 5.7 and 5.14](https://arxiv.org/pdf/2210.17364#page=57). Try the permutation representation of $S_3$ from the opening example with $Y=\mathbb C,f=\mathrm{id}$. The lower square picks out the transposition $[(12)]\in\mathrm{HH}_0(\mathbb C[S_3])$ and the upper square sends it to $1$. Pasting first gives the trace of the transposition matrix, again $1$.

What does rotation do to the character $\chi_X\colon\mathbb 1[\mathcal L A]\to\mathbb 1$? Glue the vertical sides of the identity square of $\bar X$. This gives an oriented **cylinder** $S^1\times[0,1]$, with $\mathcal C[A]$ labelling the bottom circle, the unit $\mathcal C$ labelling the top circle and the internal left adjoint $\bar X$ running around the middle. Rotating the cylinder rigidly about its axis rotates both ends together. In algebraic terms, recall the contractibility $(S^1)_{h\mathbb T}\simeq\ast$ at the [end of the first note](/en/notes/the-circle-in-the-trace/#universal-trace) that gives the trace its canonical invariance under rotation. The bottom $\mathbb 1[\mathcal L A]$ transforms by free loop rotation while the top $\mathbb 1$ stays fixed. Hence $\chi_X$ is a **$\mathbb T$-equivariant map** and factors through the [Borel homotopy orbits of the first note](/en/notes/the-circle-in-the-trace/#def-borel),
$$
 \mathbb 1[\mathcal L A]
 \longrightarrow\mathbb 1\bigl[(\mathcal L A)_{h\mathbb T}\bigr]
 \xrightarrow{\;\overline{\chi}_X\;}\mathbb 1.
$$
The space $(\mathcal L A)_{h\mathbb T}$ is the moduli space of single closed circles labelled by $A$ from the [first note](/en/notes/the-circle-in-the-trace/#universal-trace). The character is still well defined after we forget where each loop was cut. For ordinary complex representations, $A=BG,\mathcal C=\mathsf{Vect}_{\mathbb C}$, traversing $\gamma_g$ once gives the central element $g\in Z(C_G(g))$ in the fundamental group of the component $BC_G(g)$. The rotation is invisible because the scalars $\mathbb C$ are discrete and $\mathbb T$ is connected. Both $\mathbb C[(\mathcal L BG)_{h\mathbb T}]$ and $\mathbb C[\mathcal L BG]$ reduce to $\mathrm{HH}_0(\mathbb C[G])$. When we take $\mathcal C$ to be the category $\mathrm{Sp}$ of spectra, we see the full $\mathbb T$-action on $\operatorname{Tr}_{\mathrm{Sp}}(\mathrm{id}_{\mathrm{Sp}[BG]})\simeq\mathbb S[\mathcal L BG]\simeq\mathrm{THH}(\mathbb S[G])$ and the equivariant character factoring through homotopy orbits, $\mathbb S[(\mathcal L BG)_{h\mathbb T}]\to\mathbb S$.

## Change of base, free loop transfer and induced characters {#base-change-transfer-induction}

For a fixed base $A$ we recovered $\mathbb 1[\mathcal L A]$ from the dimension of $\mathcal C[A]$. Now let the base vary along a map $q\colon A\to B$. What happens to the character of a local system?

First pull a dualisable local system $Y$ on $B$ back along $q$ to $q^*Y=Y\circ q$. Colimits and the action of $\mathcal C$ in a functor category are computed pointwise, so pullback $q^*\colon\mathcal C[B]\to\mathcal C[A]$ preserves small colimits and is $\mathcal C$-linear. Thus the adjunction $q_!\dashv q^*$ between left Kan extension and pullback always holds inside $\mathcal M=\operatorname{Mod}_{\mathcal C}(\mathrm{Pr}^{\mathrm L})$. The horizontal trace of the identity square of $q_!\colon\mathcal C[A]\to\mathcal C[B]$ gives the covariant pushforward on free loops $\operatorname{Tr}_{\mathcal C}(q_!)\simeq\mathbb 1[\mathcal L q]\colon\mathbb 1[\mathcal L A]\to\mathbb 1[\mathcal L B]$. Paste the square of $\overline Y$ on top. The identification $\overline{q^*Y}\simeq\overline Y\circ q_!$ immediately recovers the restriction formula $\chi_{q^*Y}\simeq\chi_Y\circ\mathbb 1[\mathcal L q]$ on loops.

In the opposite direction, take a dualisable local system $X$ on $A$ and use left Kan extension along $q$ to induce a local system $q_!X$ on $B$. By the universal property of $\mathcal C[B]$ and [CCRY, Corollary 4.12](https://arxiv.org/pdf/2210.17364#page=35), the resulting linear functor satisfies
$$
 \overline{q_!X}\;\simeq\;\bar X\circ q^*\colon
 \mathcal C[B]\xrightarrow{\;q^*\;}\mathcal C[A]\xrightarrow{\;\bar X\;}\mathcal C.
$$
This time **pullback $q^*$** occupies the vertical edges of the lower square. Taking its horizontal trace requires $q^*$ to have a right adjoint **inside** $\mathcal M$. Equivalently, its underlying right adjoint, the right Kan extension $q_*\colon\mathcal C[A]\to\mathcal C[B]$, must preserve small colimits and satisfy the projection formula for $\mathcal C$-linearity. See [CCRY, Lemma 4.19](https://arxiv.org/pdf/2210.17364#page=38). When both adjunctions exist internally, the composite $\overline{q_!X}\simeq\bar X\circ q^*$ of two internal left adjoints is again an internal left adjoint. Paste the square of $\bar X$ above the square of $q^*$ as in Figure 8. Functoriality of the categorified trace for vertical pasting gives the induction formula.

{{< proposition id="prop-induced-character" title="The free loop transfer and the induced character formula (CCRY)" >}}

Let $q\colon A\to B$ be a map of anima such that pullback $q^*\colon\mathcal C[B]\to\mathcal C[A]$ is an internal left adjoint in $\mathcal M=\operatorname{Mod}_{\mathcal C}(\mathrm{Pr}^{\mathrm L})$.

1. The horizontal trace of the identity square of $q^*$ is a $\mathbb T$-equivariant map in the reverse direction. It is called the **free loop transfer** along $q$,
   $$
    \operatorname{Tr}_{\mathcal C}(q^*)\colon\mathbb 1[\mathcal L B]\longrightarrow\mathbb 1[\mathcal L A].
   $$

2. For every dualisable local system $X\in\mathcal C[A]$ on $A$, the induced local system $q_!X\in\mathcal C[B]$ is dualisable. By [CCRY, Theorem 5.20](https://arxiv.org/pdf/2210.17364#page=63) its character factors as
   $$
    \chi_{q_!X}\;\simeq\;\chi_X\circ\operatorname{Tr}_{\mathcal C}(q^*)\colon
    \mathbb 1[\mathcal L B]\xrightarrow{\;\operatorname{Tr}_{\mathcal C}(q^*)\;}\mathbb 1[\mathcal L A]\xrightarrow{\;\chi_X\;}\mathbb 1.
   $$
{{< /proposition >}}

Again $\mathbb T$-equivariance comes from rigid rotation of the oriented cylinder $S^1\times[0,1]$. Once we glue the vertical sides of the identity square of $q^*$, rotation about the axis rotates the free loop parameters simultaneously at the bottom $\mathbb 1[\mathcal L B]$ and at the top $\mathbb 1[\mathcal L A]$.

Let us check the internal adjunction and compute the transfer for finite-dimensional complex representations of finite groups, taking $\mathcal C=\mathsf{Vect}_{\mathbb C}$. Let $\phi\colon H\to G$ be a homomorphism of finite groups and put $q=B\phi\colon BH\to BG$. The homotopy fibres of $q$ have finitely many components, and the automorphism group of every point in each component is isomorphic to the finite group $\ker\phi$. Over the complex numbers, the averaging idempotent $|\ker\phi|^{-1}\sum_{k\in\ker\phi}k$ identifies coinvariants with the direct summand of invariants. Finite products are finite direct sums. Taking these invariants and products therefore preserves small colimits and commutes with $\otimes_{\mathbb C}$. Thus $q^*$ is indeed a left adjoint internal to $\mathcal M$.

For a finite-dimensional representation $X$ of $H$, left Kan extension gives the induced representation $\operatorname{Ind}_\phi X=\mathbb C[G]\otimes_{\mathbb C[H]}X$. Take the direct sum of $|G|$ copies of $X$ indexed by $x\in G$. Let $h\in H$ send a vector $v$ in the copy indexed by $x$ to $\rho_X(h)v$ in the copy indexed by $x\phi(h)^{-1}$. The averaging operator $P_H=|H|^{-1}\sum_{h\in H}h$ projects onto the invariants and identifies them with the relative tensor product. Left multiplication by $g\in G$ commutes with $P_H$, so its trace on the image of the projection is the trace of $gP_H$ on the whole sum. In the expansion, a term contributes to the diagonal block indexed by $x$ only when $gx\phi(h)^{-1}=x$, or equivalently $x^{-1}gx=\phi(h)$. It then contributes $\chi_X(h)$. We can read off both the free loop transfer $\operatorname{Tr}_{\mathsf{Vect}_{\mathbb C}}(q^*)\colon\mathrm{HH}_0(\mathbb C[G])\to\mathrm{HH}_0(\mathbb C[H])$ and the classical induced character formula,
$$
 \begin{aligned}
 \operatorname{Tr}_{\mathsf{Vect}_{\mathbb C}}(q^*)\bigl([g]\bigr)
 &=\;\frac{1}{|H|}\sum_{\substack{x\in G,\;h\in H\\ x^{-1}gx=\phi(h)}}[h],\\[.35em]
 \chi_{\operatorname{Ind}_\phi X}(g)
 &=\;\frac{1}{|H|}\sum_{\substack{x\in G,\;h\in H\\ x^{-1}gx=\phi(h)}}\chi_X(h).
 \end{aligned}
$$

Two extreme cases explain the group order in the denominator and the geometry of lifting loops.

- **The map to a point and the weights of conjugacy classes.** Take the unique homomorphism $G\to\{1\}$, giving $q\colon BG\to\ast$. Induction sends a representation $Z$ to the coinvariants, canonically identified here with the invariants $Z_G\cong Z^G$. There is just one constant loop downstairs. The formula becomes $\dim_{\mathbb C}Z^G=|G|^{-1}\sum_{g\in G}\chi_Z(g)=\sum_{[g]}\chi_Z(g)/|C_G(g)|$. Each conjugacy class has weight equal to the reciprocal of the order of the automorphism group $C_G(g)$ of its free loop. Setting $Z=U^\vee\otimes V$ recovers the classical character inner product $\dim_{\mathbb C}\operatorname{Hom}_G(U,V)=|G|^{-1}\sum_{g\in G}\overline{\chi_U(g)}\chi_V(g)$.

- **Subgroup inclusions and closed lifts of finite coverings.** For a subgroup $H\subseteq G$, the map $q\colon BH\to BG$ is a finite covering of degree $[G:H]$ with fibre the set of left cosets $G/H$. For a given $x\in G$ there is at most one matching element of the subgroup. It exists when $x^{-1}gx\in H$, equivalently when $gxH=xH$. The $|H|$ representatives of one coset $xH$ change $x^{-1}gx$ only by conjugation within $H$, cancelling the denominator $|H|$. Thus
  $$
   \begin{aligned}
   \operatorname{Tr}_{\mathsf{Vect}_{\mathbb C}}(q^*)\bigl([g]\bigr)
   &=\;\sum_{xH\,:\,gxH=xH}[x^{-1}gx],\\[.35em]
   \chi_{\operatorname{Ind}_H^G X}(g)
   &=\;\sum_{xH\,:\,gxH=xH}\chi_X(x^{-1}gx).
   \end{aligned}
  $$
  Lift the loop $\gamma_g$ to $BH$ starting on the sheet $xH$. Its endpoint lies on $gxH$. Only closed lifts, those with $gxH=xH$, define free loops in $\mathcal L BH$ and contribute to the transfer.

<figure id="trace-fig-9" class="trace-figure">
  <a href="/notebook/trace/en/fig-char-lifts.svg" data-trace-view="image" aria-label="Enlarge figure 9 · A transposition exchanges the endpoints of two lifts. Only the lift from the third point closes. The identity has three closed lifts and a three-cycle has none.">
    <picture>
      <source media="(max-width: 630px)" srcset="/notebook/trace/en/compact/fig-char-lifts.svg">
      <img src="/notebook/trace/en/fig-char-lifts.svg" alt="A transposition exchanges the endpoints of two lifts. Only the lift from the third point closes. The identity has three closed lifts and a three-cycle has none." width="794" height="313" loading="lazy" decoding="async">
    </picture>
  </a>
</figure>

**Figure 9. Counting closed lifts in a finite covering.** Take the subgroup $H=\{e,(12)\}\subset S_3$ fixing $3$ and label the coset sheets $1,2,3$ by $xH\mapsto x(3)$. For the one-dimensional trivial representation $\mathbb C$ of $H$, each closed lift contributes $1$. Counting them over $e,(12),(123)$ gives the character $(3,1,0)$ of the three-point permutation representation with which we began.

Finally, replace $\mathsf{Vect}_{\mathbb C}$ with its discrete scalars by the category $\mathrm{Sp}$ of spectra. For a nontrivial finite group the order $|G|$ is not invertible in the sphere spectrum $\mathbb S$. The two internal adjunctions no longer exist for general group homomorphisms, as the example $BG\to\ast$ shows. The gap between homotopy orbits and homotopy fixed points is measured by the Tate construction from the [opening note](/en/notes/from-trace-to-thh/#circle-covers-and-tc). Suppose, however, that $q\colon A\to B$ is a **finite covering**, with finite sets as homotopy fibres. For example, pull back the three-sheeted covering of Figure 9 to the wedge $B=S^1\vee S^1$ of two circles along the map classified by the homomorphism $F_2\to S_3$ of the free group, $a\mapsto(123),b\mapsto(12)$. In a stable category finite products are still finite direct sums, so they preserve all small colimits and commute with tensoring by spectra. Hence $q^*\colon\mathrm{Sp}[B]\to\mathrm{Sp}[A]$ remains an internal left adjoint in $\mathrm{Pr}^{\mathrm L}_{\mathrm{st}}$ and gives the $\mathbb T$-equivariant free loop transfer of spectra $\operatorname{Tr}_{\mathrm{Sp}}(q^*)\colon\mathbb S[\mathcal L B]\to\mathbb S[\mathcal L A]$.

Compare two loops in $B=S^1\vee S^1$ for this three-sheeted covering. One is the constant loop $e$. The other goes three times around the generating circle $a$, giving $a^3$ with monodromy $(123)^3=e$. Each has exactly $3$ closed lifts. The ordinary traces of the induced sphere local system $q_!\mathbb S$ in $\pi_0(\mathbb S)\cong\mathbb Z$ are therefore the same integer $3$. Now retain the rotation of the parameter circle. Rotation by a third of a turn generates $C_3\subset\mathbb T$. It fixes each of the three lifts of $e$, but cyclically permutes the three closed lifts of $a^3$ by advancing them one turn around $a$. They form a single free $C_3$-orbit. Under the Tate construction $(-)^{tC_3}$ from the [end of the opening note](/en/notes/from-trace-to-thh/#circle-covers-and-tc), the entire free orbit vanishes, while the three fixed points leave $3\neq 0$ in the ring $\pi_0(\mathbb S^{tC_3})\cong\mathbb Z_3$ of $3$-adic integers. We began by summing the diagonal entries of a matrix. The circle that joins outputs to inputs appeared in spans and bordisms, its rotations in the automorphisms of universal dimension. We followed it through the torus of a higher trace and the transfer for local systems. Its symmetry now distinguishes two copies of $3$ that ordinary linear algebra counts alike.

<nav class="trace-next" aria-label="Series">
  <a href="/en/notes/from-universal-dimension-to-higher-traces/">Previous · From Universal Dimension to Higher Traces</a>
  <a href="/en/notes/from-the-trace/">Back to the series</a>
</nav>
