---
title: "Traces and Characters"
slug: characters-from-higher-traces
date: 2026-12-25T00:00:00+08:00
lastmod: 2026-12-25T18:00:00+08:00
isCJKLanguage: false
math: true
traceSeries: true
draft: false
description: "From permuting three points to local systems: extract the free loop circle and character directly from the dimension of the local-system category, then derive the free loop transfer and induced character formula."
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

Conjugate elements $hgh^{-1}$ act by $\rho(h)\rho(g)\rho(h)^{-1}$, which differs from $\rho(g)$ only by a change of basis; invariance of the matrix trace gives $\chi_V(hgh^{-1})=\chi_V(g)$, so a character is constant on each conjugacy class and is called a **class function**. The six elements of $S_3$ fall into three conjugacy classes: the identity $e$, the three transpositions $(12),(23),(13)$, and the two three-cycles $(123),(132)$. The $j$-th diagonal entry of a permutation matrix is $1$ if $g(j)=j$ and zero otherwise, so the trace counts fixed points: the identity fixes three points, a transposition fixes one and a three-cycle fixes none. Listing values on the three classes by their representatives $e,(12),(123)$ gives $\chi_V=(3,1,0)$.

Permutation traces count fixed points and are always non-negative integers; passing to an invariant subspace produces negative values. Permutations fix the line $L=\mathbb C(1,1,1)$ of constant vectors pointwise, and also preserve the plane of vectors whose coordinates sum to zero:
$$
 W=\{(x_1,x_2,x_3)\mid x_1+x_2+x_3=0\}.
$$
Subtract the mean $m=(x_1+x_2+x_3)/3$ from each coordinate: the difference lies in $W$, while $m(1,1,1)\in L$ and $L\cap W=\{0\}$, giving $V=L\oplus W$. In a basis adapted to this decomposition every permutation matrix has two diagonal blocks. Subtracting $\chi_L=(1,1,1)$ from $\chi_V$ entry by entry gives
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

View $G$ as the one-object groupoid $BG$. Its arrows are the elements $g\in G$. Since $S^1\simeq B\mathbb Z$, a pointed functor from the circle is determined by the image of the free generator $1\in\mathbb Z$. Thus a pointed map
$$
 \gamma_g\colon S^1\simeq B\mathbb Z\longrightarrow BG,\qquad 1\longmapsto g,
$$
picks an element $g$ in $G$. Forgetting the basepoint allows natural isomorphisms (homotopies of free loops) along arrows $h\in G$ of $BG$, conjugating $g$ to $hgh^{-1}$—for example, conjugating $(12)$ by $(123)$ gives $(23)$. All unpointed loops assemble into the free loop space $\mathcal L BG$, which is precisely the [trace of the identity computed in $\mathsf{Span}(\mathsf{An})$ in the opening note](/en/notes/from-trace-to-thh/#trace-in-spans), hereafter called the **geometric trace** of $BG$:
$$
 \operatorname{tr}_{\mathsf{Span}(\mathsf{An})}(\mathrm{id}_{BG})
 \;\simeq\;(BG)^{S^1}\;=\;\mathcal L BG
 \;\simeq\;\coprod_{[g]}BC_G(g),
$$
with one component for each conjugacy class $[g]$. The automorphism group of the loop $\gamma_g$ is the centraliser $C_G(g)=\{h\in G\mid hg=gh\}$. Choosing $\gamma_g\colon S^1\to BG$ simply picks a point of the geometric trace of $BG$.

Now write a finite-dimensional complex representation $\rho\colon G\to\mathrm{GL}(V)$ as a functor $\rho\colon BG\to(\mathsf{Vect}^{\mathrm{fd}}_{\mathbb C})^\simeq$ sending the unique object to the dualisable vector space $V$ and the arrow $g$ to $\rho(g)$. Pushing a loop $\gamma_g$ in the geometric trace forward along $\rho$ gives the pair $(V,\rho(g))$: the vector space $V$ equipped with the automorphism accumulated around the circle, its **monodromy**. Taking the categorical trace in $\mathsf{Vect}_{\mathbb C}$ gives the composite
$$
 \mathcal L BG
 \xrightarrow{\;\mathcal L\rho\;}
 \mathcal L\bigl((\mathsf{Vect}^{\mathrm{fd}}_{\mathbb C})^\simeq\bigr)
 \xrightarrow{\;\operatorname{tr}_{\mathsf{Vect}_{\mathbb C}}\;}
 \mathbb C,
 \qquad
 \gamma_g\longmapsto\bigl(V,\rho(g)\bigr)\longmapsto\operatorname{tr}\bigl(\rho(g)\bigr)=\chi_V(g).
$$
The endomorphism anima $\mathbb C$ of the tensor unit of $\mathsf{Vect}_{\mathbb C}$ is a static anima, so all higher homotopies in a component $BC_G(g)$ become constant in $\mathbb C$. Pushing loops forward and taking traces therefore recovers the classical class function $\chi_V(g)=\operatorname{tr}(\rho(g))$, with one number for each conjugacy class.

## Local systems and parallel transport {#local-systems}

Look at the functors $\rho\colon BG\to(\mathsf{Vect}^{\mathrm{fd}}_{\mathbb C})^\simeq$ and $\rho\circ\gamma_g\colon S^1\to(\mathsf{Vect}^{\mathrm{fd}}_{\mathbb C})^\simeq$ (alongside the circle and torus families of the first two notes). Their base anima differ, yet each assigns an object to every point of the base and an invertible transport to every path between points. Allowing an arbitrary base anima $A\in\mathsf{An}$ and an arbitrary target category $\mathcal C$ gives a **[local system](/en/wiki/local-system/)**.

{{< definition id="def-local-system" title="Local systems and dualisable local systems" >}}

Let $A\in\mathsf{An}$ be an anima and $\mathcal C$ an $\infty$-category. The **category of local systems** on $A$ with values in $\mathcal C$ is the functor category
$$
 \operatorname{Loc}_{\mathcal C}(A)\;\coloneqq\;\operatorname{Fun}(A,\mathcal C).
$$
A local system $X\in\operatorname{Loc}_{\mathcal C}(A)$ assigns a fibre $X_a\in\mathcal C$ to each point $a\in A$ and a parallel transport $X(\alpha)\colon X_a\xrightarrow{\sim}X_b$ to each path $\alpha\colon a\to b$. Every path in $A$ has a homotopy inverse, so $X(\alpha)$ is automatically an equivalence in $\mathcal C$, and higher homotopies of paths give compatible higher equivalences. A morphism of local systems is a natural transformation $f\colon X\Rightarrow Y$, a family of maps $f_a\colon X_a\to Y_a$ (which need not be invertible) commuting with transport up to compatible homotopy. Since local systems send every path to an equivalence and equivalences between local systems are pointwise equivalences, the core of the category is the mapping anima $\operatorname{Loc}_{\mathcal C}(A)^\simeq\simeq\operatorname{Map}_{\mathsf{An}}(A,\mathcal C^\simeq)$.

When $(\mathcal C,\otimes,\mathbb 1)$ is symmetric monoidal, we call $X$ a **dualisable local system** if each fibre $X_a$ is dualisable in $\mathcal C$. Parallel transport carries dualisability from any one fibre to every other fibre in the same component of $A$, and the core of all such systems is
$$
 \operatorname{Loc}_{\mathcal C}^{\mathrm{dual}}(A)^\simeq
 \;\simeq\;\operatorname{Map}_{\mathsf{An}}\bigl(A,(\mathcal C^{\mathrm{dual}})^\simeq\bigr).
$$
{{< /definition >}}

Varying the base and the target shows how much geometry a local system can record.

- **Representations, circle local systems and coverings.** For $A=BG$ and $\mathcal C=\mathsf{Vect}_{\mathbb C}$, the category $\operatorname{Fun}(BG,\mathsf{Vect}_{\mathbb C})\simeq\operatorname{Rep}_{\mathbb C}(G)$ consists of all complex representations and $G$-equivariant linear maps, and its dualisable local systems are precisely the finite-dimensional representations. For $A=S^1\simeq B\mathbb Z$ a local system is a pair $(V,F)$ consisting of an object and a monodromy autoequivalence. With target $\mathcal C=\mathsf{Set}$ a local system $E\colon A\to\mathsf{Set}$ assigns sets to points and permutes each fibre along loops; viewing sets as static anima and forming the colimit $\operatorname*{colim}_A E\to\operatorname*{colim}_A\ast\simeq A$ in $\mathsf{An}$ recovers a **covering space**. Taking the free complex vector space on each fibre of a three-sheeted covering gives a permutation local system of rank three, just as in the opening example.

- **Truncation at the level of $1$-categories and higher monodromy.** Suppose $\mathcal C$ is a $1$-category such as $\mathsf{Set}$ or $\mathsf{Vect}_{\mathbb C}$, whose mapping anima are static. Homotopies on the cells of $A$ of dimension two and above carry no extra data in $\mathcal C$, so on a connected base $A$ a local system sees only the action of the fundamental group $\pi_1(A,a)$. With a target such as $\mathrm{Sp}$ or $\mathsf{An}$ the mapping anima themselves have higher homotopy and the higher homotopy groups of the base enter. Consider the simply connected sphere $S^2$, where $\pi_1(S^2)=0$ and $\pi_2(S^2)\cong\mathbb Z$. Every $\mathsf{Vect}_{\mathbb C}$-valued local system on it is constant up to equivalence, whereas a spectrum-valued local system $S^2\to\mathrm{Sp}$ with basepoint fibre $M\in\mathrm{Sp}$ is classified by a self-homotopy of the identity autoequivalence $\mathrm{id}_M$, i.e. a loop in $\operatorname{Aut}_{\mathrm{Sp}}(M)$ based at $\mathrm{id}_M$ (corresponding on homotopy classes to $\pi_1(\operatorname{Aut}_{\mathrm{Sp}}(M),\mathrm{id}_M)\cong[\Sigma M,M]_{\mathrm{Sp}}$).

We can now repeat the two steps for $BG$ over any base anima $A$ with values in a symmetric monoidal category $\mathcal C$. Given a dualisable local system $X\colon A\to(\mathcal C^{\mathrm{dual}})^\simeq$, first take the geometric trace of $A$ in $\mathsf{Span}(\mathsf{An})$, namely $\mathcal L A=\operatorname{Map}(S^1,A)$. Pushing each free loop $\gamma\colon S^1\to A$ forward along $X$ gives the dualisable local system $X\circ\gamma$ on the circle, and composing with the categorical trace in $\mathcal C$ gives the free loop character
$$
 \mathcal L A
 \xrightarrow{\;\mathcal L X\;}
 \mathcal L\bigl((\mathcal C^{\mathrm{dual}})^\simeq\bigr)
 \xrightarrow{\;\operatorname{tr}_{\mathcal C}\;}
 \operatorname{Map}_{\mathcal C}(\mathbb 1,\mathbb 1).
$$
In the language of [Gestalten](/en/notes/the-circle-in-the-trace/#universal-trace), composing the universal trace $\operatorname{tr}\colon\mathcal L\mathfrak D\to\mathbb A^1_0$ with loop pushforward gives the morphism $\mathfrak D^A\to(\mathbb A^1_0)^{\mathcal L A}$.

## The dimension of the category of local systems and the character on a cylinder {#character-circle-and-square}

In the last two sections we supplied the circle $S^1$ from the outside to inspect $A$ one loop at a time; moreover, for a general map of base anima $q\colon A\to B$, there is no contravariant map $\mathcal L B\to\mathcal L A$ on loop spaces (a loop downstairs may admit zero or several closed lifts) with which to induce characters. If we set the external $S^1$ aside and start solely from the category $\operatorname{Loc}_{\mathcal C}(A)=\operatorname{Fun}(A,\mathcal C)$ of local systems on $A$, can the categorical trace itself recover the free loop space, its circle rotation and the character map—while supplying the contravariant transfer needed for base change?

[Carmeli, Cnossen, Ramzi and Yanovski (CCRY)](https://arxiv.org/pdf/2210.17364#page=42) go up one categorical level. Let $\mathcal C\in\mathrm{CAlg}(\mathrm{Pr}^{\mathrm L})$ be a presentable symmetric monoidal category (whose tensor product preserves small colimits separately in each variable). Write $\mathcal M=\operatorname{Mod}_{\mathcal C}(\mathrm{Pr}^{\mathrm L})$ for the symmetric monoidal $(\infty,2)$-category of presentable $\mathcal C$-linear categories, colimit-preserving $\mathcal C$-linear functors and $\mathcal C$-linear natural transformations. Its tensor unit is $\mathcal C$ itself, and since every colimit-preserving $\mathcal C$-linear endofunctor of $\mathcal C$ has the form $(-)\otimes Y$ (determined by its value $Y$ at $\mathbb 1$), the enriched endomorphism category of its tensor unit is $\Omega\mathcal M\simeq\mathcal C$. A single trace $\operatorname{Tr}_{\mathcal C}$ in $\mathcal M$ therefore gives an object of $\mathcal C$. For any anima $K$ we write $\mathbb 1[K]$ for its linearisation, the [copower from the opening note](/en/notes/from-trace-to-thh/#cospans-and-commutative-thh) $K\odot\mathbb 1=\operatorname*{colim}_K\mathbb 1\in\mathcal C$. The category of local systems $\mathcal C[A]\coloneqq\operatorname{Fun}(A,\mathcal C)$ is the free presentable $\mathcal C$-linear category on $A$, generated under colimits and tensoring with $\mathcal C$ by the pushforwards $a_!\mathbb 1$ along points $a\colon\ast\to A$.

Send the category of spans $\mathsf{Span}(\mathsf{An})$ of the opening note into $\mathcal M$ via $\mathcal C[-]$. A span $A\xleftarrow{u}Z\xrightarrow{v}B$ acts by pullback $u^*\colon\mathcal C[A]\to\mathcal C[Z]$ along the backward leg followed by left Kan extension $v_!\colon\mathcal C[Z]\to\mathcal C[B]$ along the forward leg. Because all paths in an anima are invertible, pointwise left Kan extension reduces to colimits over homotopy fibres, so base change (the Beck–Chevalley equivalence) holds across arbitrary pullback squares of anima and makes $\mathcal C[-]$ compatible with composition of spans. Together with $\mathcal C[A]\otimes_{\mathcal C}\mathcal C[B]\simeq\mathcal C[A\times B]$ and $\mathcal C[\ast]\simeq\mathcal C$ this gives a symmetric monoidal functor $\mathcal C[-]\colon\mathsf{Span}(\mathsf{An})\to\mathcal M$. Without mentioning $S^1$ in advance, $\mathcal C[A]$ is already self-dual in $\mathcal M$: coevaluation is $\Delta_!\circ p^*$ and evaluation is $p_!\circ\Delta^*$, where $p\colon A\to\ast$ and $\Delta\colon A\to A\times A$. Writing $q\colon\mathcal L A=A\times_{A\times A}A\to\ast$ for the projection, base change across the diagonal self-intersection pullback in the upper-right square simplifies the outer trace composite:

{{< tikzcd width="330" alt="Commutative diagram reducing the categorical trace of the identity on local systems via Beck-Chevalley base change across the diagonal self-intersection pullback" >}}
\mathcal{C} \ar[r, "p^*"] \ar[dr, "q^*"'] & \mathcal{C}[A] \ar[r, "\Delta_!"] \ar[d, "\mathrm{pr}_1^*"'] & \mathcal{C}[A\times A] \ar[d, "\Delta^*"] \\
& \mathcal{C}[\mathcal{L} A] \ar[r, "\mathrm{pr}_{2!}"'] \ar[dr, "q_!"'] & \mathcal{C}[A] \ar[d, "p_!"] \\
& & \mathcal{C}
{{< /tikzcd >}}

Reading along the diagonal gives $q_!\circ q^*(\mathbb 1)=\operatorname*{colim}_{\mathcal L A}\mathbb 1$, proving [CCRY, Theorem 4.40](https://arxiv.org/pdf/2210.17364#page=46):
$$
 \dim_{\mathcal M}\bigl(\mathcal C[A]\bigr)
 \;=\;\operatorname{Tr}_{\mathcal C}\bigl(\mathrm{id}_{\mathcal C[A]}\bigr)
 \;\simeq\;\mathbb 1[\mathcal L A].
$$

The free loop space $\mathcal L A=A^{S^1}$ thus appears directly in the dimension of $\mathcal C[A]$. As we saw in the [first note](/en/notes/the-circle-in-the-trace/#rotation), the dimension of every dualisable object in $\mathcal M$ carries the intrinsic circle action induced by $\operatorname{Aut}(\dim)\simeq\mathbb T=S^1$. Because $\mathcal C[-]$ is symmetric monoidal, uniqueness in the $1$-dimensional Cobordism Hypothesis gives $Z_{\mathcal C[A]}\simeq\mathcal C[-]\circ Z_A$ on the single-circle component. Thus **the action on $\operatorname{Tr}_{\mathcal C}(\mathrm{id}_{\mathcal C[A]})$ constructed from dimension in the first note becomes, on $\mathbb 1[\mathcal L A]$, the geometric $\mathbb T$-action rotating the parameters of free loops in $\mathcal L A$**. At the other end, for the unit $\mathcal C=\mathcal C[\ast]$, the circle acts trivially on $\operatorname{Tr}_{\mathcal C}(\mathrm{id}_{\mathcal C})\simeq\mathbb 1$.

In the classical case $A=BG$ and $\mathcal C=\mathsf{Vect}_{\mathbb C}$, the linearisation $\mathbb C[\mathcal L BG]$ has one basis vector for each component of $\mathcal L BG$ and is isomorphic to the zeroth Hochschild homology of the group algebra:
$$
 \mathbb C[\mathcal L BG]
 \;\cong\;\mathbb C[\pi_0\mathcal L BG]
 \;\cong\;\mathrm{HH}_0(\mathbb C[G])
 \;=\;\mathbb C[G]\big/[\mathbb C[G],\mathbb C[G]].
$$
On the right we quotient by the subspace spanned by commutators $xy-yx$. For $x,y\in G$ the elements $xy$ and $yx=y(xy)y^{-1}$ are conjugate, while the difference of two conjugates $hgh^{-1}-g=(hg)h^{-1}-h^{-1}(hg)$ is itself a commutator, so conjugacy classes form a basis of the quotient.

We have found the source $\mathbb 1[\mathcal L A]$ with its circle action; how do we extract the character map at once? Given a local system $X\colon A\to\mathcal C$, the universal property of $\mathcal C[A]$ extends $X$ to a colimit-preserving $\mathcal C$-linear functor
$$
 \bar X\colon\mathcal C[A]\longrightarrow\mathcal C,\qquad a_!\mathbb 1\longmapsto X_a.
$$
In the right-module model $\mathcal C[BG]\simeq\mathrm{Mod}_{\mathbb 1[G]}(\mathcal C)$ for $A=BG$ this reads $\bar X(M)=M\otimes_{\mathbb 1[G]}X$, where left multiplication by $g$ (the action along the positively oriented loop $\gamma_g$) becomes the fibre action $X(g)$ after tensoring ([CCRY, Lemma 4.49](https://arxiv.org/pdf/2210.17364#page=50)). The underlying right adjoint of $\bar X$ has value $V\mapsto\underline{\operatorname{Hom}}_{\mathcal C}(X_a,V)$ at $a\in A$. **When $X$ is a dualisable local system**, dualisability of each $X_a$ identifies this functor with $V\mapsto X_a^\vee\otimes V$, which preserves small colimits and satisfies the $\mathcal C$-linear projection formula, so $\bar X$ has a right adjoint **inside** $\mathcal M$ by [CCRY, Lemma 4.19](https://arxiv.org/pdf/2210.17364#page=38). This is the adjointability needed to take the horizontal trace of the lax square in [Figure 4 of the previous note](/en/notes/from-universal-dimension-to-higher-traces/#square), now with top and bottom edges acting on two different objects $\mathcal C$ and $\mathcal C[A]$ of $\mathcal M$.

{{< definition id="def-categorified-character" title="The character as a categorified trace (CCRY)" >}}

Let $X\in\mathcal C[A]$ be a dualisable local system. Fix a target object $Y\in\mathcal C$ and write $T_Y=(-)\otimes Y\colon\mathcal C\to\mathcal C$ for the corresponding endofunctor, with trace $\operatorname{Tr}_{\mathcal C}(T_Y)\simeq Y$. Choose maps $f_a\colon X_a\to X_a\otimes Y$ compatible with parallel transport, or equivalently a natural transformation $f\colon\bar X\Rightarrow T_Y\circ\bar X$. In the symmetric monoidal $(\infty,2)$-category $\mathcal M=\operatorname{Mod}_{\mathcal C}(\mathrm{Pr}^{\mathrm L})$ form the lax square with $T_Y$ at the top, $\mathrm{id}_{\mathcal C[A]}$ at the bottom, $\bar X$ on the vertical edges and $f$ in the interior. Its horizontal trace is a morphism in $\mathcal C$,
$$
 \chi_f\;\coloneqq\;\operatorname{Tr}_{\mathcal C}(\bar X,f)\colon\mathbb 1[\mathcal L A]\longrightarrow Y,
$$
called the **twisted character** of $(X,f)$. Taking $Y=\mathbb 1$ and $f=\mathrm{id}$ gives the **character** of the local system $X$:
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

**Figure 8. Two ways of closing a double square.** Read from the bottom up. Tracing horizontally piece by piece (middle), the lower square selects $[\gamma]$ and the upper square applies $\chi_f$. Pasting vertically before tracing (right) collapses the middle layer to the fibre $X_a$; the dual strand $X_a^\vee$ contracts around the closed loop, leaving the partial trace into $Y$.

Figure 8 connects this single map with the loop-by-loop trace of the previous section. For a loop $\gamma$ based at $a\in A$, transporting the pushforward $a_!\colon\mathcal C\to\mathcal C[A]$ around $\gamma$ gives a natural autoequivalence $\gamma_!\colon a_!\Rightarrow a_!$, whose horizontal trace is the loop inclusion $[\gamma]\colon\mathbb 1\to\mathbb 1[\mathcal L A]$ ([CCRY, Corollary 5.13](https://arxiv.org/pdf/2210.17364#page=60)). Because the categorified trace respects vertical pasting of lax squares, we may instead paste the two squares first: $\bar X\circ a_!\simeq(-)\otimes X_a$ carries the interior $2$-morphism to $f_a\circ X(\gamma)\colon X_a\to X_a\otimes Y$ on the fibre, and the horizontal trace contracts the dualisable factor $X_a$ via $\operatorname{coev}_{X_a}$ and $(\operatorname{ev}_{X_a}\circ\sigma)\otimes\mathrm{id}_Y$. Writing $\operatorname{tr}_{X_a}\colon\operatorname{Map}_{\mathcal C}(X_a,X_a\otimes Y)\to\operatorname{Map}_{\mathcal C}(\mathbb 1,Y)$ for this partial trace, we obtain $\chi_f\circ[\gamma]\simeq\operatorname{tr}_{X_a}(f_a\circ X(\gamma))$ compatibly across $\mathcal L A$ ([CCRY, Propositions 5.7 and 5.14](https://arxiv.org/pdf/2210.17364#page=57)). On the permutation representation of $S_3$ with $Y=\mathbb C$ and $f=\mathrm{id}$, the lower square picks out $[(12)]\in\mathrm{HH}_0(\mathbb C[S_3])$ and the upper square sends it to $1$; pasting first computes the trace of the transposition matrix, again $1$.

What does rotation do to the character $\chi_X\colon\mathbb 1[\mathcal L A]\to\mathbb 1$? Glue the vertical sides of the identity square of $\bar X$ to form an oriented **cylinder** $S^1\times[0,1]$, with $\mathcal C[A]$ labelling the bottom circle, the unit $\mathcal C$ labelling the top circle and the internal left adjoint $\bar X$ running around the middle. Rotating the cylinder rigidly about its axis rotates both ends together—algebraically, naturality of $\operatorname{Aut}(\dim)\simeq\mathbb T$ across internal left adjoints ([HSS, Theorem 2.14](https://arxiv.org/pdf/1511.03589#page=14)) intertwines the two circle actions. Because the bottom $\mathbb 1[\mathcal L A]$ transforms by free loop rotation while the top $\mathbb 1$ stays fixed, $\chi_X$ is automatically a **$\mathbb T$-equivariant map** and factors through the [Borel homotopy orbits of the first note](/en/notes/the-circle-in-the-trace/#def-borel):
$$
 \mathbb 1[\mathcal L A]
 \longrightarrow\mathbb 1\bigl[(\mathcal L A)_{h\mathbb T}\bigr]
 \xrightarrow{\;\overline{\chi}_X\;}\mathbb 1.
$$
Here $(\mathcal L A)_{h\mathbb T}$ is the moduli space of $A$-labelled oriented closed circles from the [first note](/en/notes/the-circle-in-the-trace/#universal-trace): the character remains well defined after forgetting the basepoint of each loop's parametrisation.

For complex representations ($A=BG,\mathcal C=\mathsf{Vect}_{\mathbb C}$), one positive turn of $u\in\mathbb T$ under $(u\cdot\gamma_g)(z)=\gamma_g(u^{-1}z)$ traverses $\gamma_g$ backwards upon evaluation at $z=1$ and induces the central element $g^{-1}\in Z(C_G(g))$ in the fundamental group of $BC_G(g)$. Because $\mathsf{Vect}_{\mathbb C}$ is a $1$-category (so colimits depend only on $\pi_0$) and $\mathbb T$ is connected, both $\mathbb C[(\mathcal L BG)_{h\mathbb T}]$ and $\mathbb C[\mathcal L BG]$ reduce to $\mathrm{HH}_0(\mathbb C[G])$, making this rotation trivial on the source. Replacing $\mathcal C$ by the category $\mathrm{Sp}$ of spectra exposes the full $\mathbb T$-action on $\operatorname{Tr}_{\mathrm{Sp}}(\mathrm{id}_{\mathrm{Sp}[BG]})\simeq\mathbb S[\mathcal L BG]\simeq\mathrm{THH}(\mathbb S[G])$ and the equivariant character factoring through homotopy orbits, $\mathbb S[(\mathcal L BG)_{h\mathbb T}]\to\mathbb S$.

## Change of base, free loop transfer and induced characters {#base-change-transfer-induction}

For a fixed base $A$ we recovered $\mathbb 1[\mathcal L A]$ from the dimension of $\mathcal C[A]$. Now let the base vary along a map $q\colon A\to B$. What happens to the character of a local system?

First pull a dualisable local system $Y$ on $B$ back along $q$ to $q^*Y=Y\circ q$. Colimits and the action of $\mathcal C$ in a functor category are computed pointwise, so pullback $q^*\colon\mathcal C[B]\to\mathcal C[A]$ preserves small colimits and is $\mathcal C$-linear. Thus the adjunction $q_!\dashv q^*$ between left Kan extension and pullback always holds inside $\mathcal M=\operatorname{Mod}_{\mathcal C}(\mathrm{Pr}^{\mathrm L})$. Taking the horizontal trace of the identity square of $q_!\colon\mathcal C[A]\to\mathcal C[B]$ (hereafter writing $\operatorname{Tr}_{\mathcal C}(G)\coloneqq\operatorname{Tr}_{\mathcal C}(G,\mathrm{id})$ for an internal left adjoint $G$) gives the covariant pushforward on free loops $\operatorname{Tr}_{\mathcal C}(q_!)\simeq\mathbb 1[\mathcal L q]\colon\mathbb 1[\mathcal L A]\to\mathbb 1[\mathcal L B]$; pasting the square of $\overline Y$ on top (using $\overline{q^*Y}\simeq\overline Y\circ q_!$) recovers the restriction formula $\chi_{q^*Y}\simeq\chi_Y\circ\mathbb 1[\mathcal L q]$.

In the opposite direction, take a dualisable local system $X$ on $A$ and use left Kan extension along $q$ to induce a local system $q_!X$ on $B$. Checking on the generators $b_!\mathbb 1$ via $q_!\dashv q^*$ ([CCRY, Corollary 4.12](https://arxiv.org/pdf/2210.17364#page=35)), the resulting linear functor satisfies
$$
 \overline{q_!X}\;\simeq\;\bar X\circ q^*\colon
 \mathcal C[B]\xrightarrow{\;q^*\;}\mathcal C[A]\xrightarrow{\;\bar X\;}\mathcal C.
$$
This time **pullback $q^*$** occupies the vertical edges of the lower square. For this square to admit a horizontal trace, the automatic adjunction $q_!\dashv q^*$ is not enough: $q^*$ must itself admit a right adjoint $q^*\dashv q_*$ **inside** $\mathcal M$ ([CCRY, Definition 4.20](https://arxiv.org/pdf/2210.17364#page=38)), meaning that right Kan extension $q_*\colon\mathcal C[A]\to\mathcal C[B]$ preserves small colimits and satisfies the $\mathcal C$-linear projection formula (which holds automatically when $\mathcal C$ is generated by dualisable objects; [CCRY, Lemma 4.18](https://arxiv.org/pdf/2210.17364#page=38)). Whenever this internal adjunction holds, $\overline{q_!X}\simeq\bar X\circ q^*$ is again a composite of two internal left adjoints; in particular, for every point $b\colon\ast\to B$, $\overline{q_!X}\circ b_!\simeq(-)\otimes(q_!X)_b$ remains an internal left adjoint, so $q_!X$ has dualisable fibres. Pasting the identity square of $\bar X$ above that of $q^*$ and taking horizontal traces yields the character factorisation on the right:

{{< cdrow >}}
{{< tikzcd width="215" alt="Vertical pasting of the identity squares for pullback q* and local-system extension X-bar giving the square for the induced local system" >}}
\mathcal{C} \ar[r, "\mathrm{id}_{\mathcal{C}}"] & \mathcal{C} \\
\mathcal{C}[A] \ar[u, "\bar{X}"] \ar[r, "\mathrm{id}_{\mathcal{C}[A]}"] & \mathcal{C}[A] \ar[u, "\bar{X}"'] \\
\mathcal{C}[B] \ar[u, "q^*"] \ar[r, "\mathrm{id}_{\mathcal{C}[B]}"'] \ar[uu, bend left=48, "\overline{q_! X}"] & \mathcal{C}[B] \ar[u, "q^*"']
{{< /tikzcd >}}
<span class="cdsep">\(\xrightarrow{\;\operatorname{Tr}_{\mathcal{C}}\;}\)</span>
{{< tikzcd width="175" alt="Induced character factoring under horizontal categorified trace as free loop transfer followed by the character on A" >}}
\text{\usefont{U}{bbold}{m}{n}1} \\
\text{\usefont{U}{bbold}{m}{n}1}[\mathcal{L} A] \ar[u, "\chi_X"'] \\
\text{\usefont{U}{bbold}{m}{n}1}[\mathcal{L} B] \ar[u, "\operatorname{Tr}_{\mathcal{C}}(q^*)"'] \ar[uu, start anchor=east, bend right=55, "\chi_{q_! X}"']
{{< /tikzcd >}}
{{< /cdrow >}}

{{< proposition id="prop-induced-character" title="The free loop transfer and the induced character formula (CCRY)" >}}

Let $q\colon A\to B$ be a map of anima such that pullback $q^*\colon\mathcal C[B]\to\mathcal C[A]$ is an internal left adjoint in $\mathcal M=\operatorname{Mod}_{\mathcal C}(\mathrm{Pr}^{\mathrm L})$.

1. The horizontal trace of the identity square of $q^*$ is a $\mathbb T$-equivariant map in the reverse direction, called the **free loop transfer** along $q$:
   $$
    \operatorname{Tr}_{\mathcal C}(q^*)\colon\mathbb 1[\mathcal L B]\longrightarrow\mathbb 1[\mathcal L A].
   $$

2. For every dualisable local system $X\in\mathcal C[A]$ on $A$, the induced local system $q_!X\in\mathcal C[B]$ is dualisable, and its character factors as ([CCRY, Theorem 5.20](https://arxiv.org/pdf/2210.17364#page=63))
   $$
    \chi_{q_!X}\;\simeq\;\chi_X\circ\operatorname{Tr}_{\mathcal C}(q^*)\colon
    \mathbb 1[\mathcal L B]\xrightarrow{\;\operatorname{Tr}_{\mathcal C}(q^*)\;}\mathbb 1[\mathcal L A]\xrightarrow{\;\chi_X\;}\mathbb 1.
   $$
{{< /proposition >}}

Again $\mathbb T$-equivariance comes from rigid rotation of the oriented cylinder $S^1\times[0,1]$: gluing the vertical sides of the identity square of $q^*$ and rotating about the axis rotates the free loop parameters simultaneously at the bottom $\mathbb 1[\mathcal L B]$ and at the top $\mathbb 1[\mathcal L A]$.

Let us check the internal adjunction and compute the transfer for finite-dimensional complex representations of finite groups ($\mathcal C=\mathsf{Vect}_{\mathbb C}$). Let $\phi\colon H\to G$ be a homomorphism of finite groups and put $q=B\phi\colon BH\to BG$. The homotopy fibres of $q$ have finitely many components, each with point automorphism group isomorphic to the finite group $\ker\phi$, so right Kan extension $q_*$ takes $\ker\phi$-invariants on each fibre component and then forms a finite product. Over $\mathbb C$, the averaging idempotent $|\ker\phi|^{-1}\sum_{k\in\ker\phi}k$ splits invariants off as a direct summand of coinvariants, and finite products are finite direct sums; both preserve small colimits and commute with $\otimes_{\mathbb C}$, making $q^*$ an internal left adjoint in $\mathcal M$.

For a finite-dimensional representation $X$ of $H$, left Kan extension gives the induced representation $\operatorname{Ind}_\phi X=\mathbb C[G]\otimes_{\mathbb C[H]}X$. Take the direct sum $\bigoplus_{x\in G}X$ of $|G|$ copies of $X$: let $h\in H$ send $v$ in copy $x$ to $\rho_X(h)v$ in copy $x\phi(h)^{-1}$, so the averaging projector $P_H=|H|^{-1}\sum_{h\in H}h$ projects onto the $H$-invariant subspace isomorphic to $\mathbb C[G]\otimes_{\mathbb C[H]}X$. Left multiplication by $g\in G$ shifts copy $y$ to copy $gy$ and commutes with $P_H$, so its trace on the image equals the trace of $gP_H$ on the full direct sum. In the expansion, a term lands in the diagonal block of copy $x$ only when $gx\phi(h)^{-1}=x$, i.e. $x^{-1}gx=\phi(h)$, where it contributes $\chi_X(h)$. Since finite-dimensional complex characters of $H$ separate elements of $\mathrm{HH}_0(\mathbb C[H])$, pairing against $\chi_{\operatorname{Ind}_\phi X}=\chi_X\circ\operatorname{Tr}_{\mathsf{Vect}_{\mathbb C}}(q^*)$ determines the free loop transfer and the induced character together:
$$
 \begin{aligned}
 \operatorname{Tr}_{\mathsf{Vect}_{\mathbb C}}(q^*)\bigl([g]\bigr)
 &=\;\frac{1}{|H|}\sum_{\substack{x\in G,\;h\in H\\ x^{-1}gx=\phi(h)}}[h],\\[.35em]
 \chi_{\operatorname{Ind}_\phi X}(g)
 &=\;\frac{1}{|H|}\sum_{\substack{x\in G,\;h\in H\\ x^{-1}gx=\phi(h)}}\chi_X(h).
 \end{aligned}
$$

Two extreme cases separate the group-order weights in the denominator from the closed lifts of a finite covering.

- **The map to a point and the weights of conjugacy classes.** Take the unique homomorphism $G\to\{1\}$, giving $q\colon BG\to\ast$. Induction sends a representation $Z$ to the coinvariants $Z_G\cong Z^G$, and there is just one constant loop downstairs, so the formula becomes $\dim_{\mathbb C}Z^G=|G|^{-1}\sum_{g\in G}\chi_Z(g)=\sum_{[g]}\chi_Z(g)/|C_G(g)|$: each conjugacy class carries weight equal to the reciprocal of the order of the automorphism group $C_G(g)$ of its free loop. For $Z=U^\vee\otimes V$, the eigenvalues of finite-order elements are roots of unity, so $\chi_{U^\vee}(g)=\chi_U(g^{-1})=\overline{\chi_U(g)}$ and the formula recovers the classical character inner product $\dim_{\mathbb C}\operatorname{Hom}_G(U,V)=|G|^{-1}\sum_{g\in G}\overline{\chi_U(g)}\chi_V(g)$.

- **Subgroup inclusions and closed lifts of finite coverings.** For a subgroup $H\subseteq G$, the map $q\colon BH\to BG$ is a finite covering of degree $[G:H]$ with fibre $G/H$. For a given $x\in G$ there is at most one element $h\in H$ with $x^{-1}gx=h$, existing precisely when $gxH=xH$; the $|H|$ representatives of a single coset $xH$ conjugate $x^{-1}gx$ within $H$, cancelling $|H|$ in the denominator:
  $$
   \begin{aligned}
   \operatorname{Tr}_{\mathsf{Vect}_{\mathbb C}}(q^*)\bigl([g]\bigr)
   &=\;\sum_{xH\,:\,gxH=xH}[x^{-1}gx],\\[.35em]
   \chi_{\operatorname{Ind}_H^G X}(g)
   &=\;\sum_{xH\,:\,gxH=xH}\chi_X(x^{-1}gx).
   \end{aligned}
  $$
  Lift the loop $\gamma_g$ to $BH$ starting on the sheet $xH$. Its endpoint lies on $gxH$; only closed lifts ($gxH=xH$) define free loops in $\mathcal L BH$ and contribute to the transfer.

<figure id="trace-fig-9" class="trace-figure">
  <a href="/notebook/trace/en/fig-char-lifts.svg" data-trace-view="image" aria-label="Enlarge figure 9 · A transposition exchanges the endpoints of two lifts. Only the lift from the third point closes. The identity has three closed lifts and a three-cycle has none.">
    <picture>
      <source media="(max-width: 630px)" srcset="/notebook/trace/en/compact/fig-char-lifts.svg">
      <img src="/notebook/trace/en/fig-char-lifts.svg" alt="A transposition exchanges the endpoints of two lifts. Only the lift from the third point closes. The identity has three closed lifts and a three-cycle has none." width="794" height="313" loading="lazy" decoding="async">
    </picture>
  </a>
</figure>

**Figure 9. Counting closed lifts in a finite covering.** Take the subgroup $H=\{e,(12)\}\subset S_3$ fixing $3$ and label the coset sheets $1,2,3$ by $xH\mapsto x(3)$. For the one-dimensional trivial representation $\mathbb C$ of $H$, each closed lift contributes $1$. Counting them over $e,(12),(123)$ gives the character $(3,1,0)$ of the three-point permutation representation with which we began.

Finally, replace $\mathsf{Vect}_{\mathbb C}$ by the category $\mathrm{Sp}$ of spectra. For a nontrivial finite group the order $|G|$ is not invertible in the sphere spectrum $\mathbb S$, so pullback $q^*$ is no longer an internal left adjoint for general group homomorphisms such as $BG\to\ast$; the gap between homotopy orbits and homotopy fixed points is measured by the Tate construction from the [opening note](/en/notes/from-trace-to-thh/#circle-covers-and-tc). Whenever $q\colon A\to B$ is a **finite covering** (with finite sets as homotopy fibres), however, finite products in a stable category still coincide with finite direct sums, preserving all small colimits and commuting with tensoring by spectra. Thus $q^*\colon\mathrm{Sp}[B]\to\mathrm{Sp}[A]$ remains an internal left adjoint in $\mathrm{Pr}^{\mathrm L}_{\mathrm{st}}$ and yields the $\mathbb T$-equivariant free loop transfer of spectra $\operatorname{Tr}_{\mathrm{Sp}}(q^*)\colon\mathbb S[\mathcal L B]\to\mathbb S[\mathcal L A]$.

Pull the three-sheeted covering of Figure 9 back to the wedge $B=S^1\vee S^1$ of two circles along $F_2\to S_3$, $a\mapsto(123),b\mapsto(12)$, and compare two loops in $B$: the constant loop $e$, and the threefold loop $a^3$ uniformly traversing $a$ three times ($z\mapsto z^3$) with monodromy $(123)^3=e$. Each has $3$ closed lifts to $A$, so after forgetting the circle action, the traces of the induced local system $q_!\mathbb S$ in $\pi_0(\mathbb S)\cong\mathbb Z$ are the same integer $3$.

Now retain circle rotation by a third of a turn, via the subgroup $C_3\subset\mathbb T$. Downstairs in $\mathcal L B$, both $e$ and $a^3$ are $C_3$-fixed points, making $[e],[a^3]\colon\mathbb S\to\mathbb S[\mathcal L B]$ $C_3$-equivariant. Upstairs in $\mathcal L A$, $C_3$ fixes each of the three constant lifts of $e$, whereas shifting the parameter of $a^3$ by a third of a turn advances once around $a$ and cyclically permutes its three closed lifts into a single free $C_3$-orbit. Composing with the $C_3$-equivariant transfer $\operatorname{Tr}_{\mathrm{Sp}}(q^*)$ and the character $\chi_{\mathbb S}\colon\mathbb S[\mathcal L A]\to\mathbb S$ of the constant sphere local system (whose composite is $\chi_{q_!\mathbb S}$) produces two distinct endomorphisms $\mathbb S\to\mathbb S$ in $\operatorname{Fun}(BC_3,\mathrm{Sp})$ of underlying degree $3$: one factoring through $\mathbb S^{\oplus 3}$ as $3\,\mathrm{id}_{\mathbb S}$, the other through the induced free-orbit spectrum $\mathbb S[C_3]$. Under the Tate construction $(-)^{tC_3}$ from the [end of the opening note](/en/notes/from-trace-to-thh/#circle-covers-and-tc), $(\mathbb S[C_3])^{tC_3}\simeq 0$ kills the free orbit, whereas by the Segal conjecture for $C_3$ ($\mathbb S^{tC_3}\simeq\mathbb S^\wedge_3$) the three fixed points leave $3\neq 0$ in the $3$-adic integers $\pi_0(\mathbb S^{tC_3})\cong\mathbb Z_3$—distinguishing by circle rotation on free loops two copies of $3$ that agree after forgetting the circle action.

<nav class="trace-next" aria-label="Series">
  <a href="/en/notes/from-universal-dimension-to-higher-traces/">Previous · From Universal Dimension to Higher Traces</a>
  <a href="/en/notes/from-the-trace/">Back to the series</a>
</nav>
