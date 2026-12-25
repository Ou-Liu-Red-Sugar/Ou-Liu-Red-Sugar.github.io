---
title: "From Universal Dimension to Higher Traces"
slug: from-universal-dimension-to-higher-traces
date: 2026-12-25T00:00:00+08:00
lastmod: 2026-12-25T18:00:00+08:00
isCJKLanguage: false
math: true
traceSeries: true
draft: false
description: "Close a lax square twice into a torus, expose the loss of dualisability on a two-point set under relative shifts, and compare stagewise pullback domains with trace stability on fully dualisable objects."
tags:
  - Categorical Trace
  - Gestalten
  - Higher Traces
categories:
  - Mathematics
ShowToc: true
TocOpen: false
comments: true
---

<nav class="trace-path" aria-label="Series">
  <a href="/en/notes/from-the-trace/">Starting from the Trace in Linear Algebra</a> <span>Gestalten and traces · II</span>
</nav>

In the [opening note](/en/notes/from-trace-to-thh/#noncommutative-thh) and the [previous one](/en/notes/the-circle-in-the-trace/) we took traces in two settings. In the ordinary category $\mathsf{Vect}_{\mathbb Q}$ of rational vector spaces, the trace of the identity on $\mathbb Q^2$ is the rational number $2$. Over the field $\mathbb F_3$ of characteristic $3$, even a plane and a five-dimensional space give the same scalar $2\in\mathbb F_3$. In either case the calculation ends there. In the $(\infty,2)$-category $\mathrm{Pr}^{\mathrm L}_{\mathrm{st}}$ of presentable stable categories, taking the dimension of the category $\mathrm{Mod}_A$ of right modules and evaluating it on the sphere spectrum gives $\mathrm{THH}(A)$. Here the result is itself **a spectrum**, $\mathrm{THH}(A)\in\mathrm{Sp}$. If this spectrum happens to be dualisable in $\mathrm{Sp}$ and we equip it with an endomorphism, we can take a **second trace** in $\mathrm{Sp}$.

This is where **higher traces** enter the picture. Let $\mathcal C$ be a symmetric monoidal $(\infty,2)$-category, $X\in\mathcal C$ a $1$-dualisable object and $F\colon X\to X$ a 1-morphism. Its trace is a 1-endomorphism of the tensor unit $\mathbb 1_{\mathcal C}$, hence an object of the **enriched endomorphism $(\infty,1)$-category of the unit** one level down, $\Omega\mathcal C\coloneqq\underline{\operatorname{End}}_{\mathcal C}(\mathbb 1_{\mathcal C})$. We write $\operatorname{Tr}(F)\in\Omega\mathcal C$ with a capital T, reserving $\operatorname{tr}$ for the trace with values in the anima of endomorphisms at level $0$. To reach that level we take the endomorphisms of the unit $\mathrm{id}_{\mathbb 1_{\mathcal C}}$ of $\Omega\mathcal C$. These 2-morphisms form the **endomorphism anima** $\Omega^2\mathcal C\coloneqq\operatorname{Map}_{\Omega\mathcal C}(\mathrm{id}_{\mathbb 1_{\mathcal C}},\mathrm{id}_{\mathbb 1_{\mathcal C}})$ at level $0$. To take the trace of an endomorphism of $\operatorname{Tr}(F)$ in $\Omega\mathcal C$ and land in $\Omega^2\mathcal C$, we need $\operatorname{Tr}(F)$ to be dualisable in $\Omega\mathcal C$. But where do we get a 1-morphism acting on $\operatorname{Tr}(F)$ in the first place?

## Closing a square twice {#square}

[Hoyois, Scherotzke and Sibilla (HSS)](https://arxiv.org/pdf/1511.03589#page=8) start from a **lax commutative square filled by a 2-morphism** $(X;F,G,\alpha)$. Its horizontal edges carry a 1-morphism $F\colon X\to X$, which need not be invertible. The vertical edges carry a 1-morphism $G\colon X\to X$ with a right adjoint $G^R$. If $G$ is an autoequivalence we can use its inverse $G^R=G^{-1}$. Inside the square we specify a comparison between the two composites, a 2-morphism that need not be invertible either,
$$
 \alpha\colon GF\Longrightarrow FG,
$$
where we write $GF=G\circ F$. Starting at the lower left of Figure 4, we get $GF$ by going across and then up, and $FG$ by going up and then across.

<figure id="trace-fig-4" class="trace-figure">
  <a href="/notebook/trace/en/fig-04-square-to-torus.svg" data-trace-view="image" aria-label="Enlarge figure 4 · Closing the two horizontal F edges gives two circles and a map between them. Closing this map in the vertical direction gives the second trace.">
    <picture>
      <source media="(max-width: 630px)" srcset="/notebook/trace/en/compact/fig-04-square-to-torus.svg">
      <img src="/notebook/trace/en/fig-04-square-to-torus.svg" alt="Closing the two horizontal F edges gives two circles and a map between them. Closing this map in the vertical direction gives the second trace." width="888" height="291" loading="lazy" decoding="async">
    </picture>
  </a>
</figure>

**Figure 4. Two traces from a square to a torus.** Glue the vertical sides together. At level $2$ we take the trace along the inner circle $t$, retaining the outer parameter, as indicated by $\mathcal L t_2$. Each blue $F$ edge closes up to a circle $\operatorname{Tr}(F)$. Together, the vertical edge $G$ and the filling $\alpha$ give the orange arrow $G_\alpha$ between the circles. We now glue the two ends together, taking the trace $t_1$ along the outer circle $s$ at level $1$. For a square of equivalences this closes the cylinder into a torus and gives $\operatorname{tr}(G_\alpha)$.

{{< definition id="def-double-trace" title="The induced map on the first trace and the double trace of a lax square (HSS)" >}}

Let $\mathcal C$ be a symmetric monoidal $(\infty,2)$-category and $(X;F,G,\alpha)$ a lax commutative square on a $1$-dualisable object $X\in\mathcal C$. Write $\eta\colon\mathrm{id}_X\Rightarrow G^R G$ and $\varepsilon\colon G G^R\Rightarrow\mathrm{id}_X$ for the unit and counit of $G\dashv G^R$. The square induces a map $G_\alpha\colon\operatorname{Tr}(F)\to\operatorname{Tr}(F)$ on the first trace. By [HSS, equation (2.1)](https://arxiv.org/pdf/1511.03589#page=8), this is the following composite of four maps in $\Omega\mathcal C$,
$$
 \begin{aligned}
 \operatorname{Tr}(F)
 &\xrightarrow{\operatorname{Tr}(\eta F)}
 \operatorname{Tr}(G^R G F)
 \xrightarrow{\sim}
 \operatorname{Tr}(G F G^R)\\
 &\xrightarrow{\operatorname{Tr}(\alpha G^R)}
 \operatorname{Tr}(F G G^R)
 \xrightarrow{\operatorname{Tr}(F\varepsilon)}
 \operatorname{Tr}(F).
 \end{aligned}
$$
If $\operatorname{Tr}(F)$ is dualisable in the enriched endomorphism category $\Omega\mathcal C$ one level down, the trace of $G_\alpha$ takes values in the anima of 2-endomorphisms at level $0$. We call it the **double trace** of the square,
$$
 \operatorname{Tr}^{(2)}(X;F,G,\alpha)
 \;\coloneqq\;\operatorname{tr}_{\Omega\mathcal C}(G_\alpha)
 \;\in\;\Omega^2\mathcal C
 \;=\;\operatorname{Map}_{\Omega\mathcal C}\bigl(\mathrm{id}_{\mathbb 1_{\mathcal C}},\mathrm{id}_{\mathbb 1_{\mathcal C}}\bigr).
$$
{{< /definition >}}

The unit $\eta$ inserts the pair $G^R G$. Cyclicity of the trace moves $G^R$ from the left end to the right. We then use the filling $\alpha$ to replace $GF$ by $FG$, bringing $G$ and $G^R$ together so that the counit $\varepsilon$ can cancel $G G^R$. Without $\alpha$ we could not write down the third arrow. In a symmetric monoidal $(\infty,n)$-category $\mathcal C$, HSS use iterated lax diagrams to record the full higher compatibility data of an $n$-dimensional input. Taking traces in a chosen order lowers the level one step at a time, $\mathcal C\leadsto\Omega\mathcal C\leadsto\cdots\leadsto\Omega^n\mathcal C$, and gives the **$n$-fold trace** $\operatorname{Tr}^{(n)}$.

To see how much the filling $\alpha$ can do on its own, take all four edges to be identities. Choose a symmetric monoidal $(\infty,2)$-category with $\Omega\mathcal C\simeq\mathsf{Vect}_{\mathbb Q}$, for instance the 2-category of presentable rational linear categories. Write $U$ for its tensor unit. Under $\Omega\mathcal C\simeq\mathsf{Vect}_{\mathbb Q}$ the identity 1-morphism $\mathrm{id}_U$ corresponds to the rational line $\mathbb Q$. Put $U$ at all four vertices and $F=G=\mathrm{id}_U$ on the four edges. Both $GF$ and $FG$ are now $\mathrm{id}_U$, so a 2-morphism between them amounts to scalar multiplication on $\mathbb Q$,
$$
 \alpha_\lambda\;=\;\lambda\,\mathrm{id}_{\mathbb Q},
 \qquad \lambda\in\mathbb Q.
$$
In the four-step formula the unit, the cyclic permutation and the counit all act as the identity of $\mathbb Q$ under the canonical identifications. Only the third step multiplies by $\lambda$. Closing horizontally gives the line $\mathbb Q$ with the operator $G_{\alpha_\lambda}=\lambda\,\mathrm{id}_{\mathbb Q}$. Since $\mathbb Q$ is dualisable in $\mathsf{Vect}_{\mathbb Q}$, closing vertically gives
$$
 \operatorname{Tr}^{(2)}(\mathrm{id}_U,\mathrm{id}_U;\alpha_\lambda)
 \;=\;\operatorname{tr}_{\mathbb Q}(\lambda\,\mathrm{id}_{\mathbb Q})
 \;=\;\lambda.
$$

<figure id="trace-fig-5" class="trace-figure">
  <a href="/notebook/trace/en/fig-05-constant-square-lambda/" data-trace-view="lab" aria-label="Open interactive figure 5 · The four edges stay fixed. Swapping the axes exchanges the two paths around the square and reverses the comparison.">
    <picture>
      <source media="(max-width: 630px)" srcset="/notebook/trace/en/compact/fig-05-constant-square-lambda.svg">
      <img src="/notebook/trace/en/fig-05-constant-square-lambda.svg" alt="The four edges stay fixed. Swapping the axes exchanges the two paths around the square and reverses the comparison." width="843" height="363" loading="lazy" decoding="async">
    </picture>
  </a>
</figure>

**Figure 5. Four identity edges and a change of coordinates.** In the [interactive figure](/notebook/trace/en/fig-05-constant-square-lambda/), try $\lambda=1,-1,2,0$ in turn. When $\lambda\neq 0$, swap the axes and watch what happens to the induced operator and its trace.

This example lets us distinguish three features of higher traces.

- **The higher comparison affects the trace.** Changing $\lambda$ from $1$ to $-1$ leaves all four vertices and all four edges in place, yet the double trace changes from $1$ to $-1$. The underlying homotopy commutative diagram cannot distinguish the two squares.

- **Swapping the axes inverts an invertible comparison.** When $\alpha$ is **invertible**, or equivalently $\lambda\in\mathbb Q^\times$ in this example, exchanging the two axes on the right of Figure 5 interchanges the two paths around the square. Keeping our orientation convention now requires the inverse filling $\alpha_\lambda^{-1}=\alpha_{1/\lambda}$. At $\lambda=\pm 1$ the reciprocal is the original number. At $\lambda=2$ the trace changes from $2$ to $1/2$. This distinguishes exchanging the axes from moving the cut by a translation of the torus. When $\alpha$ is not invertible, there is no $\alpha^{-1}$ with which to exchange the axes in this way.

- **The zero comparison still has a double trace in the sense of HSS.** For $\lambda=0$ the zero map $\alpha_0=0$ has no inverse. It cannot identify the two paths by an equivalence of transports on the torus, and we cannot swap the axes as above. The four-step formula never calls for the inverse of $\alpha$. In the [endomorphism category of HSS](https://arxiv.org/pdf/1511.03589#page=13), the tensor unit $(U,\mathrm{id}_U)$ is still dualisable. The first trace sends the lax square $(\mathrm{id}_U,\alpha_0)$ to the zero map $0\colon\mathbb Q\to\mathbb Q$. Taking its trace gives $0$.

## Torus local systems and the limits of iteration {#torus-local-systems}

Return to Figure 4. Gluing both pairs of opposite sides gives a local system on the two-torus $T^2=S^1_s\times S^1_t$ only when the edges $F,G$ and the central comparison $\alpha$ are all invertible. The construction in Gestalten using free loops starts with precisely these **torus local systems**, with **invertible 1-morphisms, invertible comparison homotopies and all their higher compatibilities**. They form a special class of inputs for the higher traces of HSS. In general HSS also allow noninvertible endomorphisms and noninvertible comparison 2-morphisms. The zero comparison $\alpha_0=0$ in Figure 5 illustrates the difference. Its HSS double trace is $0$, but the square defines no local system on the torus and so gives no point of the iterated free loop space.

For invertible data we already have the universal trace constructed from the universal dimension at the [end of the previous note](/en/notes/the-circle-in-the-trace/#universal-trace),
$$
 \operatorname{tr}\colon\mathcal L\mathfrak D\longrightarrow\mathbb A^1_0,
$$
Can we recover both families parametrised by the $n$-torus $T^n=(S^1)^n$ and their universal higher traces directly from this map in Gestalten?

The parameter space $T^n=(S^1)^n$ does emerge from the universal dimension. Recall the homotopy fibre over a single circle from the previous note. For a small anima $K$ consider natural scalar functions on families, equipped with an identification of their restriction along the constant families $c_K\colon\mathfrak D\to\mathfrak D^K$ with $\dim$. Write $\mathcal P_{\dim}(K)$ for the anima of pairs $(a,\eta)$ with $a\colon\mathfrak D^K\to\mathbb A^1_0$ and $\eta\colon a\circ c_K\simeq\dim$. The point $\dim\in B\mathbb T$ lies in the component $m=1$ of a single circle. The homotopy fibre of the map forgetting the label over this circle $d$ is therefore given by the [Borel fibre sequence](/en/notes/the-circle-in-the-trace/#def-borel) $\mathcal LK\to(\mathcal LK)_{h\mathbb T}\to B\mathbb T$,
$$
 \mathcal P_{\dim}(K)
 \;\simeq\;\operatorname{hofib}_d\Bigl((\mathcal LK)_{h\mathbb T}\longrightarrow B\mathbb T\Bigr)
 \;\simeq\;\operatorname{Map}(S^1,K)\;=\;\mathcal LK.
$$
A map of small anima $K\to K'$ gives a pullback $\mathfrak D^{K'}\to\mathfrak D^K$. Precomposing $a$ with this pullback reverses the direction a second time, making $\mathcal P_{\dim}\colon\mathsf{An}\to\mathsf{An}$ a covariant endofunctor. Replace $K$ by $\mathcal P_{\dim}(K)$. At each point $s$ of the outer circle $S^1_s$ we now have an inner loop $t\mapsto x(s,t)$. Two iterations give the mapping space out of a torus,
$$
 \mathcal P_{\dim}\bigl(\mathcal P_{\dim}(K)\bigr)
 \;\simeq\;\operatorname{Map}\bigl(S^1_s,\operatorname{Map}(S^1_t,K)\bigr)
 \;\simeq\;\operatorname{Map}(S^1_s\times S^1_t,K)
 \;=\;\mathcal L^2 K,
$$
and after $n$ iterations we have the mapping space out of an $n$-torus with ordered coordinates, $\mathcal P_{\dim}^{\circ n}(K)\simeq\operatorname{Map}((S^1)^n,K)=\mathcal L^n K$. As a mapping space of anima, $\mathcal L^n K=\operatorname{Map}((S^1)^n,K)$ already records all the higher homotopies on the cells of $(S^1)^n$ and the compatibilities among them. Just drawing commuting arrows on the edges of a cube would lose this information.

The endofunctor $\mathcal L=(-)^{S^1}$ occurring on the left of $\operatorname{tr}\colon\mathcal L\mathfrak D\to\mathbb A^1_0$ is the free loop functor on $\mathrm{Gest}$ itself. Applying $\mathcal L$ to $\operatorname{tr}$ gives
$$
 \mathcal L\operatorname{tr}\colon
 \mathcal L^2\mathfrak D\longrightarrow\mathcal L\mathbb A^1_0.
$$
The source $\mathcal L^2\mathfrak D=\mathfrak D^{(S^1)^2}$ already parametrises torus families. On the right only one $\mathcal L$ remains. One might try to apply $\operatorname{tr}$ once more to remove the last $\mathcal L$, then repeat the procedure for the $n$-fold trace.

But the source of a second $\operatorname{tr}$ does not match the target of $\mathcal L\operatorname{tr}$,
$$
 \mathcal L^2\mathfrak D
 \xrightarrow{\;\mathcal L\operatorname{tr}\;}
 \mathcal L\mathbb A^1_0
 \quad\not\longrightarrow\quad
 \mathcal L\mathfrak D
 \xrightarrow{\;\operatorname{tr}\;}
 \mathbb A^1_0.
$$
There are two difficulties.

1. **The first trace has already reached level zero.** A second application of $\operatorname{tr}$ needs a point of $\mathcal L\mathfrak D$, a loop of dualisable objects in a symmetric monoidal category at level $1$. The value of $\mathcal L\operatorname{tr}$ is a loop in the anima of scalars at level $0$, a point of $\mathcal L\mathbb A^1_0$. There is no longer a category with a duality in which to take another trace. We can see the same problem in the input of Figure 5. Suppose we map the torus $(S^1)^2$ into the level-$1$ core $\mathfrak D(i_1\mathsf{Vect}_{\mathbb Q})$. The automorphism group $\mathbb Q^\times$ of the rational line $\mathbb Q$ is discrete. Its classifying space $B\mathbb Q^\times$ has $\pi_2(B\mathbb Q^\times)=0$, leaving no room for the invertible 2-cell $\alpha_\lambda$ with $\lambda\in\mathbb Q^\times$ filling the square. In Figure 5, $U$ can carry $\alpha_\lambda$ precisely because it starts at **level $2$**. Only after taking the first trace do we reach $\mathsf{Vect}_{\mathbb Q}$ at level $1$.

2. **Starting higher need not preserve dualisability.** For a double trace we must start at level $2$ of the Stefanich ring $R=(R_0,R_1,R_2,\ldots)$, in $R_2$. For an $n$-fold trace we start at level $n$, in $R_n$. Each trace takes us down one level. Suppose we start in $R_2$ and obtain an object of $R_1$ by tracing along the inner circle, together with the autoequivalence induced by the outer circle. Figure 5 relied on one further fact. The rational line $\mathbb Q$ is dualisable in $\mathsf{Vect}_{\mathbb Q}$. For a general test ring $R$ and a $1$-dualisable object $X$ of $R_2$, even if all four edges and the central comparison are identities, **must the first trace still be dualisable** in $R_1$?

## Relative shifts and the two-point counterexample {#trace-domain}

Let us go up one level in a Stefanich ring $R=(R_0,R_1,R_2,\ldots)$ and see where the trace at level $2$ lands. For a test ring $R$ the ring axioms identify the enriched endomorphism object of the tensor unit at level $2$ with the category at level $1$,
$$
 \underline{\operatorname{End}}_{R_2}(\mathbb 1)\;\simeq\;R_1.
$$
To use the universal trace of the previous note at higher levels we need the **shift functor** $\sigma$ of [Scholze, Proposition 6.4](https://people.mpim-bonn.mpg.de/scholze/Gestalten.pdf#page=49) and [Cnossen’s notes, p. 48](https://animarium.org/gestalten.pdf#page=48). The first thing to notice about $\sigma$ is that the base ring shifts too. Shifting the absolute base $\mathbb P=(\ast,\mathsf{An},1\mathrm{Pr},\ldots)$ once gives a new base $\sigma\mathbb P$. Its level $0$ is $(\sigma\mathbb P)_0\simeq(\mathsf{An}^\kappa)^\simeq$ and its level $1$ is $(\sigma\mathbb P)_1=1\mathrm{Pr}$, so it differs from $\mathbb P$. After $k$ shifts the new base is $\sigma^k\mathbb P$. Given a $\mathbb P$-algebra $R\in\mathrm{StRing}$, shifting by $k$ levels first gives an algebra over $\sigma^k\mathbb P$, namely $\sigma^k\mathbb P\to\sigma^k R$. This defines an equivalence of categories
$$
 \bar\sigma_k\colon\mathrm{StRing}\xrightarrow{\;\sim\;}\mathrm{StRing}_{\sigma^k\mathbb P/};
$$
Restriction along the unique map $\mathbb P\to\sigma^k\mathbb P$ from the initial object forgets the relative structure map. Composing with this forgetful functor $\mathrm{StRing}_{\sigma^k\mathbb P/}\to\mathrm{StRing}$ gives the endofunctor $\sigma^k\colon\mathrm{StRing}\to\mathrm{StRing}$ on the original category of rings. For $k=1$ the level-$1$ category $(\sigma R)_1\in\mathrm{CAlg}(1\mathrm{Pr})$ of $\sigma R$ is the symmetric monoidal $\infty$-category obtained from $R_2\in\mathrm{CAlg}(2\mathrm{Pr})$ by forgetting down to $1\mathrm{Pr}=\mathrm{Pr}^{\mathrm L}_\kappa$. At level $0$, $(\sigma R)_0$ is the anima of global points of the enriched endomorphism category $R_1$.

We evaluate $\mathfrak D$, $\mathbb A^1_0$ and the universal trace $\operatorname{tr}$ of the previous note on $\sigma R$ and write
$$
 \begin{aligned}
 E_2(R)&=\mathfrak D(\sigma R),\qquad
 V_1(R)=\mathbb A^1_0(\sigma R),\\
 t_2(R)&=\operatorname{tr}_{\sigma R}\colon
 \mathcal L E_2(R)\longrightarrow V_1(R).
 \end{aligned}
$$
As before, set $\kappa=\aleph_1$. A colimit-preserving functor from the tensor unit $\mathsf{An}$ of $1\mathrm{Pr}$ to $R_1$ is determined by its value at the point $\ast$. It is a morphism in $1\mathrm{Pr}$ precisely when it preserves $\kappa$-compact objects, or equivalently when the image of $\ast$ is $\kappa$-compact in $R_1$. Evaluation at the point gives
$$
 V_1(R)
 \;\simeq\;\operatorname{Map}_{1\mathrm{Pr}}(\mathsf{An},R_1)
 \;\simeq\;(R_1^\kappa)^\simeq.
$$
Taking free loops of $t_2$ gives exactly the first arrow in Figure 4,
$$
 \mathcal L t_2\colon\mathcal L^2 E_2\longrightarrow\mathcal L V_1,\qquad
 (X;F,G,\alpha)\longmapsto\bigl(\operatorname{Tr}(F),G_\alpha\bigr).
$$
We can now see the issue. The map $\mathcal L t_2$ puts the first trace $\operatorname{Tr}(F)$ in the core of $\kappa$-compact objects, $V_1(R)\simeq(R_1^\kappa)^\simeq$. To use the next trace $t_1=\operatorname{tr}\colon\mathcal L\mathfrak D\to\mathbb A^1_0$ we need a loop in the smaller anima of dualisable objects $\mathfrak D(R)=(R_1^{\mathrm{dual}})^\simeq\subset V_1(R)$.

The absolute base $R=\mathbb P$ itself gives an example in which the first trace leaves $\mathfrak D$. At level $2$ of $\mathbb P$ we have $1\mathrm{Pr}$ with the Lurie tensor product and unit $\mathsf{An}$. At level $1$ we have the cartesian monoidal category of anima $(\mathsf{An},\times,\ast)$. Take the discrete two-point set $I=\{1,2\}$ and consider its presheaf category at level $2$,
$$
 X\;=\;\mathcal P(I)\;\simeq\;\mathsf{An}\times\mathsf{An}\;\in\;1\mathrm{Pr},
$$
Put $X$ at all four corners and take the four edges and the comparison to be identities. By the [tensor product formula for presheaf categories](https://animarium.org/gestalten.pdf#page=8), $X\otimes X\simeq\mathcal P(I\times I)$. Its objects are two-by-two matrices $(M_{ij})_{i,j\in\{1,2\}}$ of anima. Pair $X$ with itself. Coevaluation sends the point to the diagonal matrix, and evaluation takes the disjoint union of the two diagonal entries,
$$
 \ast\longmapsto
 \begin{pmatrix}\ast&\varnothing\\ \varnothing&\ast\end{pmatrix},
 \qquad
 (M_{ij})\longmapsto M_{11}\sqcup M_{22}.
$$
Both functors preserve small colimits and $\kappa$-compact objects, so they are morphisms in $1\mathrm{Pr}$. For $(A_1,A_2)\in X$, leave one end open. The component indexed by $i$ is $\coprod_{j=1}^2\delta_{ij}\times A_j\simeq A_i$, where $\delta_{ij}$ is the $(i,j)$ entry of the diagonal matrix above. The other triangle works the same way. Thus $X\in E_2(\mathbb P)$ is indeed $1$-dualisable at level $2$. Now close both ends to compute $\operatorname{Tr}(\mathrm{id}_X)$. Transposing the indices leaves the diagonal matrix $\delta_{ij}$ unchanged. Evaluation takes the disjoint union of its two diagonal entries,
$$
 \operatorname{Tr}(\mathrm{id}_X)
 \;\simeq\;\ast\sqcup\ast
 \;\simeq\;I\;=\;\{1,2\}\;\in\;\mathsf{An}.
$$
The outer circle leaves the identity map of this two-point set, $(I,\mathrm{id}_I)\in\mathcal L V_1(\mathbb P)$.

Back at level $1$, in $(\mathsf{An},\times,\ast)$, try to give $I$ a dual $I^\vee$. Since the tensor unit $\ast$ is terminal in $\mathsf{An}$, the only possible evaluation $\operatorname{ev}_I\colon I\times I^\vee\to\ast$ collapses everything to a point. Coevaluation $\operatorname{coev}_I\colon\ast\to I^\vee\times I$ picks a pair of basepoints $(y_0,x_0)$. In the composite for the triangle identity, whatever the input $x\in I$, evaluation sends the pair $(x,y_0)$ to $\ast$. The output is always the point $x_0$ chosen by coevaluation. A constant map can be homotopic to $\mathrm{id}_I$ only if the anima is contractible, and the discrete set $I=\{1,2\}$ is not. Thus $I\notin\mathfrak D(\mathbb P)$. We started at level $2$ with a $1$-dualisable object and took every edge and the filling to be identities. Even so, the first trace leaves the dualisable objects, and we cannot take a second trace in $\mathsf{An}$.

## The largest pullback domain $\mathfrak U_n$ for a fixed order of tracing {#successive-traces}

Since the image of $\mathcal L t_2\colon\mathcal L^2 E_2\to\mathcal L V_1$ can leave $\mathcal L\mathfrak D$, one way to repair the construction is to work backwards from the output for a fixed order of tracing. **Start with the full range $\mathcal L^n E_n$ of $1$-dualisable inputs and check dualisability after each trace.**

As we saw in the first note, dualisable objects of a monoidal algebra in $1\mathrm{Pr}$ are automatically $\kappa$-compact. On the core, dualisability is a property and requires no choice of extra structure. Thus $\mathfrak D(R)\hookrightarrow V_1(R)$ picks out a union of connected components of $V_1(R)$, and taking free loops gives another inclusion of components $\mathcal L\mathfrak D\hookrightarrow\mathcal L V_1$. For $n=2$ consider the pullback $\mathfrak U_2\coloneqq\mathcal L^2 E_2\times_{\mathcal L V_1}\mathcal L\mathfrak D$. The left leg applies $\mathcal L t_2$ to obtain the first trace with its induced autoequivalence $(\operatorname{Tr}(F),G_\alpha)$. The right leg is the inclusion $\mathcal L\mathfrak D\hookrightarrow\mathcal L V_1$. Its nonempty fibres are contractible, so the only test is whether $\operatorname{Tr}(F)$ computed in the chosen order is dualisable. For the square with $\lambda=2$ in Figure 5, the left leg gives $(\mathbb Q,2\,\mathrm{id}_{\mathbb Q})$. The rational line is dualisable, so this point lies in $\mathfrak U_2$ and applying $t_1=\operatorname{tr}$ gives $2$. For the presheaf category $\mathcal P(\{1,2\})$, the left leg gives $(\{1,2\},\mathrm{id})$. The pullback excludes this input because $\{1,2\}$ is not dualisable.

{{< definition id="def-pullback-domain" title="The iterated pullback domain $\mathfrak U_n$" >}}

For $j\ge 1$ write $\mathcal M_j(R)\coloneqq(\sigma^{j-1}R)_1\in\mathrm{CAlg}(1\mathrm{Pr})$ for the underlying symmetric monoidal category. Define the shifted functors of points and the single trace at each level by
$$
 \begin{aligned}
 E_j&=\mathfrak D\circ\sigma^{j-1},\\
 V_j&=\mathbb A^1_0\circ\sigma^j,\quad V_0=\mathbb A^1_0,\\
 t_j&\colon\mathcal L E_j\longrightarrow V_{j-1},\\
 t_j(R)&=\operatorname{tr}_{\sigma^{j-1}R}.
 \end{aligned}
$$
The [free module–forgetful adjunction](https://people.mpim-bonn.mpg.de/scholze/Gestalten.pdf#page=26) identifies the global points at each level by $V_j(R)\simeq\operatorname{Map}_{j\mathrm{Pr}}(\mathbb 1,R_j)\simeq\operatorname{Map}_{1\mathrm{Pr}}(\mathsf{An},\mathcal M_j(R))\simeq(\mathcal M_j(R)^\kappa)^\simeq$ and gives the inclusion of components $E_j\hookrightarrow V_j$. Start with $\mathfrak U_1=\mathcal L E_1$ and $T_1=t_1$. For $j\ge 2$, order the $j$ coordinate circles. First apply $\mathcal L^{j-1}t_j$ along the innermost circle, leaving the outer $j-1$ circles as parameters. Pulling back along the inductively defined inclusion $\mathfrak U_{j-1}\hookrightarrow\mathcal L^{j-1}E_{j-1}\hookrightarrow\mathcal L^{j-1}V_{j-1}$ gives the **iterated pullback domain** and its trace
$$
 \mathfrak U_j\;\coloneqq\;
 \mathcal L^j E_j\times_{\mathcal L^{j-1}V_{j-1}}\mathfrak U_{j-1},\qquad
 T_j\;\coloneqq\;T_{j-1}\circ\operatorname{pr}_2\colon
 \mathfrak U_j\longrightarrow\mathbb A^1_0.
$$
{{< /definition >}}

Each of the domains $\mathfrak U_j\hookrightarrow\mathcal L^j E_j$ is a representable Gestalt. Write $h_A(R)=\operatorname{Map}_{\mathrm{StRing}}(A,R)$. In the first note we found representing rings for $\mathfrak D$ and $\mathbb A^1_0$. To handle shifts, use the relative equivalence $\bar\sigma_k\colon\mathrm{StRing}\xrightarrow{\sim}\mathrm{StRing}_{\sigma^k\mathbb P/}$ and the left adjoint $A\mapsto(\sigma^k\mathbb P\to\sigma^k\mathbb P\sqcup A)$ to the functor forgetting the base. The ring $\bar\sigma_k^{-1}(\sigma^k\mathbb P\to\sigma^k\mathbb P\sqcup A)$ then represents $h_A\circ\sigma^k$. Taking free loops of $h_A$ to form $\mathcal L h_A$ amounts to tensoring the representing ring $A$ with the anima $S^1$ by a colimit, giving $S^1\otimes A$. For homotopy pullbacks, suppose the rings $A,B,C$ represent $\mathcal L^2 E_2$, $\mathcal L V_1$ and $\mathcal L\mathfrak D$ respectively. The homotopy pushout $A\sqcup_B C$ in Stefanich rings satisfies
$$
 \operatorname{Map}_{\mathrm{StRing}}(A\sqcup_B C,R)
 \;\simeq\;\mathcal L^2 E_2(R)\times_{\mathcal L V_1(R)}\mathcal L\mathfrak D(R)
 \;=\;\mathfrak U_2(R),
$$
and induction represents every $\mathfrak U_n$ by a homotopy pushout of Stefanich rings. The maximality of $\mathfrak U_n$ is relative to **the chosen order of tracing** on torus families. It excludes HSS inputs such as $\alpha_0=0$ that do not define torus local systems. Nor does the construction guarantee that a point stays in the domain after we exchange two axes.

## The category $\mathcal C_j(R)$ and stability of full dualisability under traces {#higher-trace}

A second approach starts at the highest level. Why did $X=\mathcal P(\{1,2\})$ lose dualisability after a single trace? What condition on the original input would let us take all $n$ traces in any order?

Look again at the evaluation functor $\operatorname{ev}_X\colon(M_{ij})\mapsto M_{11}\sqcup M_{22}$ for $X=\mathcal P(\{1,2\})\in 1\mathrm{Pr}$. Between the underlying large categories it has a right adjoint sending $A\in\mathsf{An}$ to the matrix $\begin{pmatrix}A&\ast\\ \ast&A\end{pmatrix}$ with $A$ on the diagonal and the terminal object $\ast$ off it. Apply this right adjoint to the initial object $\varnothing$. The off-diagonal entries $\ast$ prevent the result from being initial, so the right adjoint fails to preserve colimits. Thus $\operatorname{ev}_X$ **has no right adjoint inside $1\mathrm{Pr}$**. The object $X$ is $1$-dualisable but fails to be $2$-dualisable. Compare the stable case $\mathrm{Pr}^{\mathrm L}_{\mathrm{st}}$. There the initial and terminal objects of spectra coincide in the zero spectrum $0$. The right adjoint to evaluation for $\mathrm{Sp}\times\mathrm{Sp}$ fills the off-diagonal entries with $0$ and still preserves colimits. Its first trace $\mathbb S\oplus\mathbb S$ is indeed dualisable in $\mathrm{Sp}$.

To say precisely what it means for evaluation and coevaluation to have adjoints internally at each level, we first extract a symmetric monoidal $(\infty,j)$-category $\mathcal C_j(R)$ and its core of fully dualisable objects from level $j$ of the test ring $R$.

{{< definition id="def-cj" title="The symmetric monoidal $(\infty,j)$-category $\mathcal C_j(R)$ at level $j$ and its core $\mathfrak D_j(R)$ of fully dualisable objects" >}}

For a test Stefanich ring $R\in\mathrm{StRing}$ we construct the symmetric monoidal $(\infty,j)$-category $\mathcal C_j(R)$ by induction on $j\ge 0$.

1. **Objects and enriched homs.** For $j=0$ set $\mathcal C_0(R)\coloneqq R_0\in\mathrm{CAlg}(\mathsf{An})$. For $j\ge 1$ take as objects of $\mathcal C_j(R)$ the $\kappa$-compact objects $\mathrm{Ob}(\mathcal M_j(R)^\kappa)$ of the underlying category $\mathcal M_j(R)=(\sigma^{j-1}R)_1\in 1\mathrm{Pr}$. The unit map $\mathsf{An}\to\mathcal M_j(R)$ belongs to $1\mathrm{Pr}$ and therefore preserves $\kappa$-compact objects, so this includes the tensor unit $\mathbb 1$. For $X,Y\in\mathcal M_j(R)^\kappa$ take the internal enriched hom $\underline{\operatorname{Hom}}_{R_j}(X,Y)\in\mathrm{Mod}_{R_{j-1}}((j-1)\mathrm{Pr})$ in $R_j\in\mathrm{CAlg}(j\mathrm{Pr})$. When $j=1$ this is just $\operatorname{Map}_{R_1}(X,Y)\in\mathsf{An}$. Forget its module structure and successively retain the $\kappa$-compact objects at each level and the $\kappa$-compact morphisms at lower levels. The result is the $(\infty,j-1)$-category $\operatorname{Hom}_{\mathcal C_j(R)}(X,Y)$. By the [enriched adjunction](https://people.mpim-bonn.mpg.de/scholze/Gestalten.pdf#page=27) and the description of global points, forgetting the noninvertible higher morphisms of $\mathcal C_j(R)$ recovers precisely the full subcategory $\mathcal M_j(R)^\kappa$ as its underlying $(\infty,1)$-category.

2. **Closure under the operations and passage to the next level down.** The algebra multiplication on $R_j\in\mathrm{CAlg}(j\mathrm{Pr})$ and internal composition are morphisms in $j\mathrm{Pr}$ and $(j-1)\mathrm{Pr}$ respectively. These classes of morphisms are built inductively from $\mathrm{Pr}^{\mathrm L}_\kappa$ and preserve $\kappa$-compact objects at each level by definition. See [Cnossen’s notes, p. 8](https://animarium.org/gestalten.pdf#page=8) and [Scholze, Definition 2.10](https://people.mpim-bonn.mpg.de/scholze/Gestalten.pdf#page=25). Thus the chosen compact objects are closed under tensor products and composition. Change of enrichment assembles them into a symmetric monoidal $(\infty,j)$-category $\mathcal C_j(R)$, as in [Gepner–Haugseng](https://arxiv.org/pdf/1312.3178#page=43). By the ring axiom $\underline{\operatorname{End}}_{R_j}(\mathbb 1)\simeq R_{j-1}$, extracting $\kappa$-compact objects successively from the internal endomorphism object of the unit gives exactly the construction of $\mathcal C_{j-1}(R)$. We obtain a canonical equivalence of symmetric monoidal $(\infty,j-1)$-categories
   $$
    \Omega\mathcal C_j(R)\;=\;\operatorname{Hom}_{\mathcal C_j(R)}(\mathbb 1,\mathbb 1)\;\simeq\;\mathcal C_{j-1}(R).
   $$
   Write $\mathfrak D_j(R)\coloneqq(\mathcal C_j(R)^{\mathrm{fd}})^\simeq$ for the core of fully dualisable objects of $\mathcal C_j(R)$, that is, the $j$-dualisable objects. In particular $\mathfrak D_1=\mathfrak D$ and $\mathfrak D_0=\mathbb A^1_0$. At level $j$ any map of rings $R\to R'$ is a morphism in $\mathrm{CAlg}(j\mathrm{Pr})$. It preserves $\kappa$-compact objects, duals and all the required adjunctions at each level. Hence $\mathcal C_j(R)$, the equivalence above and $\mathfrak D_j(R)$ are natural in the test ring $R$.
{{< /definition >}}

In this $(\infty,j)$-category each level of enrichment uses a full subcategory on compact objects. Duals and successive adjunctions constructed internally in $\mathcal C_j(R)$ therefore remain in $\mathcal C_j(R)$. The following lemma explains why the first trace inherits full dualisability.

{{< lemma id="lem-trace-stability" title="Stability of full dualisability under traces" >}}

Let $\mathcal C$ be a symmetric monoidal $(\infty,j)$-category with $j\ge 2$. Suppose $X\in\mathcal C$ is fully dualisable, that is, $j$-dualisable, and $F\colon X\xrightarrow{\sim}X$ is an autoequivalence. Then the first trace $\operatorname{Tr}_{\mathcal C}(F)\in\Omega\mathcal C$ is a fully dualisable object of the symmetric monoidal $(\infty,j-1)$-category $\Omega\mathcal C=\underline{\operatorname{End}}_{\mathcal C}(\mathbb 1_{\mathcal C})$ of enriched endomorphisms of the unit. In other words it is $(j-1)$-dualisable.
{{< /lemma >}}

**Proof**

We construct a dual of $\operatorname{Tr}_{\mathcal C}(F)$ in $\Omega\mathcal C$, verify the triangles, produce the higher adjoints and check their homotopy compatibilities.

1. **A dual for the trace object.** In $\Omega\mathcal C$ the Eckmann–Hilton interchange law identifies the monoidal product $A\otimes_{\Omega\mathcal C}B$ canonically with composition $A\circ B$ of 1-endomorphisms of the unit in $\mathcal C$. The tensor unit $\mathbb 1_{\Omega\mathcal C}$ is the identity 1-morphism $\mathrm{id}_{\mathbb 1_{\mathcal C}}$. Write $\beta_{X^\vee,X}\colon X^\vee\otimes X\xrightarrow{\sim}X\otimes X^\vee$ for the symmetry. Expanding $A\coloneqq\operatorname{Tr}_{\mathcal C}(F)$ gives a composite of four 1-morphisms in $\mathcal C$,
   $$
    \mathbb 1_{\mathcal C}
    \xrightarrow{\;\operatorname{coev}_X\;}X^\vee\otimes X
    \xrightarrow{\;\mathrm{id}_{X^\vee}\otimes F\;}X^\vee\otimes X
    \xrightarrow{\;\beta_{X^\vee,X}\;}X\otimes X^\vee
    \xrightarrow{\;\operatorname{ev}_X\;}\mathbb 1_{\mathcal C}.
   $$
   Since $X$ is $j$-dualisable in $\mathcal C$ and $j\ge 2$, both $\operatorname{coev}_X$ and $\operatorname{ev}_X$ have right adjoints in $\mathcal C$, denoted by $(\operatorname{coev}_X)^R$ and $(\operatorname{ev}_X)^R$. The other two factors are equivalences because $F$ and the symmetry $\beta_{X^\vee,X}$ are equivalences. Their inverses $\mathrm{id}_{X^\vee}\otimes F^{-1}$ and $\beta_{X,X^\vee}$ serve as their right adjoints. Compose the four right adjoints in reverse order to obtain
   $$
    A^R\;\coloneqq\;(\operatorname{coev}_X)^R\circ(\mathrm{id}_{X^\vee}\otimes F^{-1})\circ\beta_{X,X^\vee}\circ(\operatorname{ev}_X)^R\colon\mathbb 1_{\mathcal C}\longrightarrow\mathbb 1_{\mathcal C}.
   $$
   Consider two composable adjunctions $u\dashv u^R$ and $v\dashv v^R$. In the planar string diagrams for the homotopy $2$-category $\mathrm{h}_2\mathcal C$, as on the left of Figure 6, stacking strands represents composition of 1-morphisms. Placing $v$ above $u$ represents $v\circ u$, which for endomorphisms of the unit is $\otimes_{\Omega\mathcal C}$. Joining diagrams from left to right represents composition of 2-morphisms, hence composition of 1-morphisms in $\Omega\mathcal C$. Nest the units $\eta_u,\eta_v$ as two cups on the left to form $\eta_{v\circ u}$. Nest the counits $\varepsilon_u,\varepsilon_v$ as two caps on the right to form $\varepsilon_{v\circ u}$. Apply this construction three times to the four factors of $A$. In $\Omega\mathcal C$ take $A^\vee\coloneqq A^R$ as the dual, $\operatorname{coev}_A\coloneqq\eta_A$ as coevaluation and $\operatorname{ev}_A\coloneqq\varepsilon_A$ as evaluation.

<figure id="trace-fig-6" class="trace-figure">
  <a href="/notebook/trace/en/fig-06-adjunction-zigzag.svg" data-trace-view="image" aria-label="Enlarge figure 6 · Triangle identity for a composite adjunction. Slide the inner cap past the inner cup, then straighten the two strands in succession.">
    <picture>
      <source media="(max-width: 630px)" srcset="/notebook/trace/en/compact/fig-06-adjunction-zigzag.svg">
      <img src="/notebook/trace/en/fig-06-adjunction-zigzag.svg" alt="Triangle identity for a composite adjunction. Slide the inner cap past the inner cup, then straighten the two strands in succession." width="888" height="302" loading="lazy" decoding="async">
    </picture>
  </a>
</figure>

**Figure 6. The triangle identity for a composite adjunction in a $2$-category.** On the left the composite unit $\eta_{v\circ u}$ and counit $\varepsilon_{v\circ u}$ form two nested zigzags with no crossings. In the middle, interchange slides the inner cap $\varepsilon_u$ past the inner cup $\eta_v$. The triangle for $u\dashv u^R$ straightens the blue strand $u$. On the right, the triangle for $v\dashv v^R$ straightens the green strand $v$. The two parallel identity strands give $\mathrm{id}_{v\circ u}$.

2. **The duality triangles.** On the left of Figure 6, the inner cap $\varepsilon_u$ and inner cup $\eta_v$ occupy disjoint horizontal strips. By interchange for horizontal and vertical composition in a $2$-category, we may slide $\varepsilon_u$ to the left past $\eta_v$ until it meets the outer cup $\eta_u$. The triangle for $u\dashv u^R$ first straightens the inner blue strand, as in the middle panel. The triangle for $v\dashv v^R$ then straightens the remaining green strand, giving $\mathrm{id}_{v\circ u}$ on the right. The other nested zigzag, for the right adjoint $u^R\circ v^R$, straightens in the same way to $\mathrm{id}_{u^R\circ v^R}$. Iterating through the four factors and interpreting the diagrams in $(\Omega\mathcal C,\otimes_{\Omega\mathcal C},\mathrm{id}_{\mathbb 1_{\mathcal C}})$ gives both triangle identities for $(A,A^\vee,\operatorname{coev}_A,\operatorname{ev}_A)$ in $\Omega\mathcal C$. When $j=2$, the category $\Omega\mathcal C$ is already an $(\infty,1)$-category, so this finishes the proof in that case.

3. **Higher adjoints of coevaluation and evaluation for $j\ge 3$.** For $j\ge 3$ we still need left and right adjoints for the 1-morphisms $\operatorname{coev}_A=\eta_A$ and $\operatorname{ev}_A=\varepsilon_A$ in $\Omega\mathcal C$, which are 2-morphisms in $\mathcal C$. We need these adjoints through level $j-2$ of $\Omega\mathcal C$, corresponding to level $j-1$ of $\mathcal C$. As the left panel of Figure 6 shows, we form $\eta_A$ and $\varepsilon_A$ by whiskering the units and counits of the four basic adjunctions with identity strands, then composing from left to right. Whiskering is a functor between the enriched hom $(\infty,j-1)$-categories and preserves adjunctions, their units and their counits at each level. Since $X$ is $j$-dualisable in $\mathcal C$, the units and counits of $\operatorname{coev}_X\dashv(\operatorname{coev}_X)^R$ and $\operatorname{ev}_X\dashv(\operatorname{ev}_X)^R$ already have left and right adjoints through level $j-1$ of $\mathcal C$. For the equivalences $\mathrm{id}_{X^\vee}\otimes F$ and $\beta_{X^\vee,X}$ the units and counits are invertible 2-morphisms, so they have adjoints at every level. To compose adjointable morphisms in each enriched hom category, use the same nested cups and caps in degrees $r$ and $r+1$. Composing right adjoints in reverse order gives the higher adjoints and verifies the triangles. Induction over $r=2,\ldots,j-1$ gives all the left and right adjoints of $\operatorname{coev}_A$ and $\operatorname{ev}_A$ through level $j-2$.

4. **Higher homotopy compatibilities.** Following [Lurie, Definition 2.3.5 and Proposition 2.3.15](https://www.math.ias.edu/~lurie/papers/cobordism.pdf#page=24) and [HSS, §2.4, p. 23](https://arxiv.org/pdf/1511.03589#page=23), retain in $\mathcal C$ the objects with duals and, for $1\le r\lt j$, the $r$-morphisms admitting successive left and right adjoints. This gives the symmetric monoidal $(\infty,j)$-subcategory $\mathcal C^{\mathrm{fd}}\subset\mathcal C$ with duals at every level. Existence of the adjoints is a homotopy invariant condition in the relevant homotopy $2$-category, and the fibres of the space of compatible higher adjunction data are contractible. The first three steps put $X,X^\vee,\mathbb 1_{\mathcal C}$ and the four 1-morphisms making up $A$ in $\mathcal C^{\mathrm{fd}}$. Their composite $A=\operatorname{Tr}_{\mathcal C}(F)$ therefore lies in $\Omega(\mathcal C^{\mathrm{fd}})$. Taking enriched endomorphisms of the unit in a symmetric monoidal $(\infty,j)$-category with duals gives a symmetric monoidal $(\infty,j-1)$-category with duals, so $\Omega(\mathcal C^{\mathrm{fd}})\subset(\Omega\mathcal C)^{\mathrm{fd}}$. Thus $A$ has all the higher homotopy compatibilities required for full dualisability in $\Omega\mathcal C$. $\blacksquare$

Apply the lemma to $\mathcal C=\mathcal C_j(R)$. When $j=1$ set $\tau_1=t_1=\operatorname{tr}\colon\mathcal L\mathfrak D\to\mathbb A^1_0$. For $j\ge 2$ the underlying category of $\mathcal C_j(R)$ is the full subcategory $\mathcal M_j(R)^\kappa$. Every fully dualisable object is $1$-dualisable, giving an inclusion of components $\mathfrak D_j(R)\hookrightarrow E_j(R)$. By the lemma and the equivalence $\Omega\mathcal C_j(R)\simeq\mathcal C_{j-1}(R)$, the trace $t_j\colon\mathcal L E_j\to V_{j-1}$ restricted to $\mathcal L\mathfrak D_j$ lands in the core of fully dualisable objects one level down,
$$
 \tau_j\colon\mathcal L\mathfrak D_j\longrightarrow\mathfrak D_{j-1},
$$
This map carries along loops, higher paths between loops and their comparison homotopies. Composing level by level gives the $n$-fold trace on torus local systems,
$$
 \operatorname{Tr}^{(n)}
 \;=\;\tau_1\circ\mathcal L\tau_2\circ\cdots\circ\mathcal L^{n-1}\tau_n\colon
 \mathcal L^n\mathfrak D_n\longrightarrow\mathbb A^1_0.
$$

We can now compare the two domains.

- **Testing the output after each trace** gives $\mathfrak U_n\hookrightarrow\mathcal L^n E_n$, the largest pullback domain for the chosen order. It retains precisely the torus local systems whose successive traces are dualisable whenever another trace is needed.

- **Requiring full dualisability at the start** gives $\mathcal L^n\mathfrak D_n\hookrightarrow\mathfrak U_n$. Each trace leaves a fully dualisable object at the next level. Permuting the coordinate axes in any way keeps us in this domain.

For $n\ge 2$ the inclusion $\mathcal L^n\mathfrak D_n\hookrightarrow\mathfrak U_n$ **can be strict**. Over the absolute base $R=\mathbb P$ replace the two points by **three points** $I=\{1,2,3\}$ and take $X=\mathcal P(I)\simeq\mathsf{An}^3\in E_2(\mathbb P)$. Let the inner autoequivalence $F=w^*$ be induced by the transposition $w=(12)\in S_3$, which exchanges the first two entries and fixes entry $3$. Take $G=\mathrm{id}_X$ around the outer circle and $\alpha=\mathrm{id}$ as the comparison. To trace $F=w^*$ first, apply $\mathrm{id}_X\otimes w^*$ to the diagonal matrix $\mathrm{diag}(\ast,\ast,\ast)$. It exchanges the first two columns, leaving just the fixed point in position $3$ on the diagonal,
$$
 \operatorname{Tr}_{1\mathrm{Pr}}(w^*)
 \;\simeq\;\varnothing\sqcup\varnothing\sqcup\ast
 \;\simeq\;\ast\;\in\;\mathsf{An}.
$$
The point $\ast$ is the tensor unit of $(\mathsf{An},\times,\ast)$ and hence dualisable. The torus local system therefore **belongs to** $\mathfrak U_2(\mathbb P)$, and the second trace gives $\ast$. But $\operatorname{Tr}_{1\mathrm{Pr}}(\mathrm{id}_X)\simeq\{1,2,3\}\notin\mathfrak D_1(\mathbb P)$. The stability lemma implies $X\notin\mathfrak D_2(\mathbb P)$, so this point **does not belong to** $\mathcal L^2\mathfrak D_2(\mathbb P)$. This proves $\mathcal L^2\mathfrak D_2(\mathbb P)\subsetneq\mathfrak U_2(\mathbb P)$.

The same example shows how $\mathfrak U_n$ depends on the order. Exchange the axes and trace $G=\mathrm{id}_X$ first. The resulting set $\{1,2,3\}$ is not dualisable, so the new torus map lies outside $\mathfrak U_2(\mathbb P)$. The domain $\mathfrak U_n$ is maximal for the chosen order of tracing. The domain $\mathcal L^n\mathfrak D_n$ works for every order.

## Comparison with HSS in families and invariance under torus translations {#comparison-and-translations}

How does the composite $\operatorname{Tr}^{(n)}$ on $\mathcal L^n\mathfrak D_n$ compare with the iterated trace of HSS? Take the square with $\lambda=2$ in Figure 5. We can apply $\mathcal L t_2$ in the pullback, or regard the square as an endomorphism of $(U,\mathrm{id}_U)$ in the [endomorphism category of HSS](https://arxiv.org/pdf/1511.03589#page=13) and apply the four-step formula. Either way, the first trace gives scalar multiplication $2\,\mathrm{id}_{\mathbb Q}$ on the rational line, and the second gives $2$. Now consider the whole family $\mathcal L^n\mathfrak D_n(R)$. By [HSS, Definition 2.9](https://arxiv.org/pdf/1511.03589#page=12), restricting the HSS trace functor to the core $\bigl(\operatorname{Aut}(\mathcal C_j(R)^{\mathrm{fd}})\bigr)^\simeq\simeq\mathcal L\mathfrak D_j(R)$ of automorphisms of fully dualisable objects takes the categorical trace of the underlying universal autoequivalence. In the [labelled bordism model of the first note](/en/notes/the-circle-in-the-trace/#universal-trace) $\mathcal B(S^1)$, our single trace $t_j$ evaluates the same universal autoequivalence on the circle labelled by the identity map of winding number one. The two constructions evaluate the same closed circle at the same universal point. By the universal property of bordisms the resulting maps of anima $\mathcal L\mathfrak D_j(R)\to\mathfrak D_{j-1}(R)$ agree with all higher paths and homotopies in the parameters, including the map $G_\alpha$ induced by the outer loop of Figure 4. Iterating $n$ times in the same order identifies $\operatorname{Tr}^{(n)}$, in families, with the restriction of the HSS $n$-fold trace to invertible torus local systems $\mathcal L^n\mathfrak D_n$.

At the end of the first note we saw that, after taking homotopy orbits for source rotations, the component $(S^1)_{h\mathbb T}\simeq\ast$ of the identity label of winding number $m=1$ is contractible. This gives the trace a canonical homotopy invariance under rotation of the parameter circle, in agreement with [HSS, Theorem 2.14](https://arxiv.org/pdf/1511.03589#page=14). In the pullback $\mathfrak U_j=\mathcal L^j E_j\times_{\mathcal L^{j-1}V_{j-1}}\mathfrak U_{j-1}$ the innermost circle $\mathbb T$ acts trivially on the base $\mathcal L^{j-1}V_{j-1}$ and on $\mathfrak U_{j-1}$. Rotation invariance of $t_j$ makes the left leg $\mathcal L^{j-1}t_j$ equivariant for these actions. The remaining $j-1$ parameter circles act by precomposition on all three terms. Taking the homotopy pullbacks equivariantly at every stage equips $T_n\colon\mathfrak U_n\to\mathbb A^1_0$ and its restriction $\operatorname{Tr}^{(n)}$ to $\mathcal L^n\mathfrak D_n$ with **homotopy coherent invariance under translations by $(S^1)^n$**, as in [HSS, Remark 2.16](https://arxiv.org/pdf/1511.03589#page=14). A translation moves the starting points of the cuts and preserves the orientation and the order of the axes. The exchange of axes that sends $2$ to $1/2$ in Figure 5 and takes the three-point example out of $\mathfrak U_2(\mathbb P)$ is a change of basis in $\mathrm{GL}_2(\mathbb Z)$ with determinant $-1$. It lies outside the translation group.

Look once more at Figure 4. Suppose the top and bottom edges are endomorphisms of two **different** dualisable objects, connected vertically by a 1-morphism with a right adjoint. Taking the horizontal trace still turns the square into an arrow between the two trace objects. In [Traces and Characters](/en/notes/characters-from-higher-traces/) we will obtain the character of a local system on the entire free loop space as just such an arrow between two categorical dimensions.

<nav class="trace-next" aria-label="Series">
  <a href="/en/notes/the-circle-in-the-trace/">Previous · The Circle in the Trace</a>
  <a href="/en/notes/characters-from-higher-traces/">Next · Traces and Characters</a>
</nav>
