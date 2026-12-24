---
title: "From Universal Dimension to Higher Traces"
slug: from-universal-dimension-to-higher-traces
date: 2026-12-25T00:00:00+08:00
lastmod: 2026-12-25T00:00:00+08:00
isCJKLanguage: false
math: true
traceSeries: true
draft: false
description: "Which endomorphism survives a trace in one direction of a torus? A square and a two-point set test when we can trace again and lead to a construction of higher traces."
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

Apply the free loop functor to [the trace in the previous note](/en/notes/the-circle-in-the-trace/#universal-trace). We get
$$
 \mathcal L\operatorname{tr}\colon
 \mathcal L^2\mathfrak D\longrightarrow\mathcal L\mathbb A^1_0.
$$
To use $\operatorname{tr}$ a second time we need a point of $\mathcal L\mathfrak D$. What we have is a loop in the anima of scalars. How do we get from one to the other?

Recall the two examples in the opening note. The dimension of $\mathbb Q^2$ is the rational number $2$. Over a general field we may be unable to recover even the dimension as an integer from this scalar. In characteristic $3$ a plane and a five-dimensional space give the same scalar. Taking the dimension of $\mathrm{Mod}_A$ and evaluating on the sphere spectrum, on the other hand, gives a spectrum $\mathrm{THH}(A)$. If it is dualisable, we can take the trace of a self-map in $\mathrm{Sp}$. That raises two questions. How can the first trace give us a dualisable object? Where does the map acting on it come from?

## Two circles {#two-circles}

Consider the input first. For a small anima $K$ write $c_K\colon\mathfrak D\to\mathfrak D^K$ for the map assigning the constant family. Write $P(K)$ for the anima we recovered from the universal dimension in the first note. A point of it is a pair $(a,\eta)$ with
$$
 \begin{aligned}
 a&\colon\mathfrak D^K\to\mathbb A^1_0,\\
 \eta&\colon a\circ c_K\simeq\dim.
 \end{aligned}
$$
Once we forget the label, the bordism corresponding to $a$ consists of one circle. The specified identification $\eta$ matches it with the circle of the universal dimension, so we can read the original label along that circle. Thus
$$
 P(K)\simeq\operatorname{Map}(S^1,K).
$$
Now substitute $P(K)$ for $K$. Each point of the circle carries a loop, and we get
$$
 P(P(K))\simeq
 \operatorname{Map}\bigl(S^1_s,\operatorname{Map}(S^1_t,K)\bigr)
 \simeq\operatorname{Map}(S^1_s\times S^1_t,K).
$$
Given such a map $x$, let the point $s$ travel once round the outer circle. A whole loop $t\mapsto x(s,t)$ travels with it. Iterating $P$ a total of $n$ times gives an $n$-torus as parameter space. Each circle arises from the same question about universal dimension.

Now consider the output. After tracing along the inner circle $t$, how can the result lie in a category where duality still makes sense? Look one level higher in the Stefanich ring $R$. Its second level satisfies
$$
 \underline{\operatorname{End}}_{R_2}(\mathbb 1)\simeq R_1.
$$
The underline denotes the enriched endomorphism object. Here it gives the entire symmetric monoidal category at level one. A trace at level two is a morphism from the unit to itself, so an object at level one can represent it. Conversely, which objects at level one can be read as endomorphisms of the unit in this way?

To apply the formula of the previous note, introduce the [shift functor](https://animarium.org/gestalten.pdf#page=48) $\sigma$. The first level of the new test ring $\sigma R$ is obtained by forgetting $R_2$ down to $1\mathrm{Pr}$ as a symmetric monoidal $\infty$-category. Write the trace at this test ring as
$$
 \begin{aligned}
 E_2(R)&=\mathfrak D(\sigma R),\qquad
 V_1(R)=\mathbb A^1_0(\sigma R),\\
 t_2(R)&=\operatorname{tr}_{\sigma R}\colon
 \mathcal L E_2(R)\longrightarrow V_1(R).
 \end{aligned}
$$
Here $V_1(R)$ is level zero of the new test ring, the anima of global points of the enriched endomorphism category above. Keeping $\kappa=\aleph_1$ and evaluating at the one-point anima gives
$$
 V_1(R)\simeq
 \operatorname{Map}_{1\mathrm{Pr}}(\mathsf{An},R_1)
 \simeq (R_1^\kappa)^\simeq.
$$
A colimit-preserving functor out of $\mathsf{An}$ is determined by its value on the point. It preserves $\kappa$-compact objects precisely when the image of that point is $\kappa$-compact. Thus a 1-morphism from the unit to itself corresponds to a $\kappa$-compact object at level one. Taking the core retains all equivalences between these objects and all higher homotopies.

## The arrow on the first trace {#square}

Take $K=E_2(R)$ and a map from the torus to $K$. Choose a starting point on the outer circle. Going round the inner circle gives a dualisable object $X$ and a self-equivalence $F$. As $s$ completes one turn, $(X,F)$ returns to itself. Transport around the outer circle gives us, on $X$, a self-equivalence $G$. How $G$ carries $F$ back to itself is part of the data. We have a specified comparison
$$
 \alpha\colon GF\xrightarrow{\sim}FG.
$$
We use the convention $GF=G\circ F$. Starting at the lower left of Figure 4, going across and then up gives $GF$. Going up and then across gives $FG$. The filler is a specified homotopy from the first path to the second.

<figure id="trace-fig-4" class="trace-figure">
  <a href="/notebook/trace/en/fig-04-square-to-torus.svg" data-trace-view="image" aria-label="Enlarge figure 4 · Close each horizontal F-edge into a circle. The square gives an arrow between the two traces. Then close that arrow in the vertical direction.">
    <picture>
      <source media="(max-width: 630px)" srcset="/notebook/trace/en/compact/fig-04-square-to-torus.svg">
      <img src="/notebook/trace/en/fig-04-square-to-torus.svg" alt="Close each horizontal F-edge into a circle. The square gives an arrow between the two traces. Then close that arrow in the vertical direction." width="888" height="291" loading="lazy" decoding="async">
    </picture>
  </a>
</figure>

**Figure 4. Transport around the outer circle.** Glue the left and right edges and the two blue horizontal edges each become a circle. Glue the top and bottom and the orange arrow joining those circles closes up as well.

Write $\operatorname{Tr}(F)=t_2(R)(X,F)$. Apply $t_2(R)$ to the whole path around the outer circle. Its starting point maps to $\operatorname{Tr}(F)$ and the closed path maps to a self-equivalence of that object, which we denote by $G_\alpha$. This is precisely the map obtained by taking free loops on $t_2$,
$$
 \begin{aligned}
 \mathcal L t_2\colon\mathcal L^2 E_2&\longrightarrow\mathcal L V_1,\\
 (X,F,G,\alpha)&\longmapsto
 \bigl(\operatorname{Tr}(F),G_\alpha\bigr).
 \end{aligned}
$$
Provided $\operatorname{Tr}(F)$ is dualisable, we have an input for the second trace and the resulting scalar is $\operatorname{tr}(G_\alpha)$.

To calculate $G_\alpha$, cut the cylinder in the middle of Figure 4 along its seam. Use $G$ on one side and its inverse on the other. Take this inverse as a right adjoint $G^R$ with unit $\eta\colon\mathrm{id}\Rightarrow G^RG$ and counit $\varepsilon\colon GG^R\Rightarrow\mathrm{id}$. Following [equation (2.1) of Hoyois, Scherotzke and Sibilla (HSS)](https://arxiv.org/pdf/1511.03589#page=8), we obtain the composite
$$
 \begin{aligned}
 \operatorname{Tr}(F)
 &\xrightarrow{\operatorname{Tr}(\eta F)}
 \operatorname{Tr}(G^RGF)
 \xrightarrow{\sim}\operatorname{Tr}(GFG^R)\\
 &\xrightarrow{\operatorname{Tr}(\alpha G^R)}
 \operatorname{Tr}(FGG^R)
 \xrightarrow{\operatorname{Tr}(F\varepsilon)}
 \operatorname{Tr}(F).
 \end{aligned}
$$
After inserting $G^RG$, move the cut around the circle. This takes the leftmost $G^R$ to the far right. Use $\alpha$ to replace $GF$ by $FG$. Now $G$ and $G^R$ are adjacent again, and we cancel them using the counit. Without $\alpha$ we could not even write down the third arrow.

## Four identity edges {#identity-edges}

If $F$ and $G$ are both identities, can the third step still change the result?

Take $R=i_1\mathsf{Vect}_{\mathbb Q}$ and let $U$ be the tensor unit at level two. Its enriched endomorphism category is $\mathsf{Vect}_{\mathbb Q}$, in which $\mathrm{id}_U$ corresponds to the rational line $\mathbb Q$. This line is $\kappa$-compact. Passing to the full subcategory of $\kappa$-compact objects preserves all its self-maps. Put $U$ at each corner and $\mathrm{id}_U$ on each edge. Now $GF$ and $FG$ are both $\mathrm{id}_U$. Its invertible 2-endomorphisms are exactly the nonzero scalar multiplications of the rational line. Choose
$$
 \alpha_\lambda=\lambda\,\mathrm{id}_{\mathbb Q},
 \qquad \lambda\in\mathbb Q^\times.
$$
Under the standard identifications the unit in the first step, the cyclic permutation in the second and the counit in the fourth are all identities. Only step three still depends on $\lambda$. The horizontal trace gives $\mathbb Q$. The outer circle acts on that line by multiplication by $\lambda$. Taking the trace again gives
$$
 \operatorname{Tr}^{(2)}(\mathrm{id}_U,\mathrm{id}_U;\alpha_\lambda)
 =\operatorname{tr}_{\mathbb Q}(\lambda\,\mathrm{id}_{\mathbb Q})
 =\lambda .
$$

<figure id="trace-fig-5" class="trace-figure">
  <a href="/notebook/trace/en/fig-05-constant-square-lambda/" data-trace-view="lab" aria-label="Open interactive figure 5 · Compare the two paths across a square with fixed edges. Exchanging the axes reverses the 2-cell.">
    <picture>
      <source media="(max-width: 630px)" srcset="/notebook/trace/en/compact/fig-05-constant-square-lambda.svg">
      <img src="/notebook/trace/en/fig-05-constant-square-lambda.svg" alt="Compare the two paths across a square with fixed edges. Exchanging the axes reverses the 2-cell." width="843" height="363" loading="lazy" decoding="async">
    </picture>
  </a>
</figure>

**Figure 5. The two paths across a square.** In the [interactive figure](/notebook/trace/en/fig-05-constant-square-lambda/), change $1$ to $-1$. Then choose $\lambda=2$ and try swapping the axes.

Changing $1$ to $-1$ leaves all four edges alone. Altering just the comparison inside the square changes the double trace from $1$ to $-1$. If we interchange the coordinates, across-then-up becomes up-then-across. Reading the new square with the same convention uses the reverse comparison $\alpha_\lambda^{-1}$. For $\lambda=\pm1$ we see no difference since both numbers are their own reciprocals. For $2$ we get $1/2$ after the swap. Exchanging coordinates is quite different from moving our cuts on the torus.

Try $\lambda=0$ as well. The zero map is not invertible, so the square no longer specifies a map from the torus to $E_2(R)$. Yet the four steps above never used the inverse of $\alpha$. In [the endomorphism category of HSS](https://arxiv.org/pdf/1511.03589#page=13), $(U,\mathrm{id}_U)$ is the tensor unit and thus dualisable. The lax square $(\mathrm{id}_U,\alpha_0)$ with zero comparison is still an endomorphism of it. The first trace gives the zero map of the line and the second gives $0$.

## The two-point test {#trace-domain}

For our second trace we used dualisability of the rational line. If we change the test ring, must the first trace still be dualisable when all four edges and even the comparison are identities?

Take the absolute base $\mathbb P$. Its second level is $1\mathrm{Pr}$ and its first is the category $\mathsf{An}$ of anima with cartesian tensor product. Put $I=\{1,2\}$ and consider the following object at level two.
$$
 X=\mathcal P(I)\simeq\mathsf{An}\times\mathsf{An}.
$$
By the [tensor product formula for presheaf categories](https://animarium.org/gestalten.pdf#page=8), $X\otimes X\simeq\mathcal P(I\times I)$. An object of $X\otimes X$ is thus a two-by-two matrix of anima. Pair $X$ with itself. Coevaluation sends the point to the diagonal matrix, while evaluation takes the disjoint union of the two diagonal entries,
$$
 *\longmapsto
 \begin{pmatrix} *&\varnothing\\ \varnothing&*\end{pmatrix},
 \qquad
 (M_{ij})\longmapsto M_{11}\sqcup M_{22}.
$$
These functors preserve colimits and $\kappa$-compact objects. Take an object of $X$, say $(A_1,A_2)$. Leaving one end open as in the previous note, in position $i$ we get $\coprod_j\delta_{ij}\times A_j\simeq A_i$, where $\delta_{ij}$ is entry $(i,j)$ of the matrix above. The other end works in the same way, proving that $X$ is dualisable. Now join both ends. Interchanging the two indices leaves the coevaluation matrix unchanged, so
$$
 \operatorname{Tr}(\mathrm{id}_X)\simeq *\sqcup *\simeq I.
$$

Back in $\mathsf{An}$, try to give $I$ a dual. Evaluation can only map to a point and coevaluation picks a pair of points. In the triangle composite the input is sent to a point by evaluation and the output is always the point selected by coevaluation. The resulting self-map is constant. If it were homotopic to the identity, our anima would be contractible. The two-point set is not. The outer circle has given us the identity of the two-point set, yet we cannot take its trace again in $\mathsf{An}$.

How can we exclude this case? We saw in the first note that a dualisable object is $\kappa$-compact, so $\mathfrak D\hookrightarrow V_1$ picks out a union of connected components. We can select components of the free loop space in the same way. Form the pullback
$$
 \mathfrak U_2=
 \mathcal L^2 E_2
 \times_{\mathcal L V_1}
 \mathcal L\mathfrak D.
$$
On the left, $\mathcal L t_2$ takes the square to the first trace and its self-equivalence. On the right, we regard a loop on a dualisable object as a loop on a $\kappa$-compact object. For a given square the pullback simply tests whether $\operatorname{Tr}(F)$ is dualisable. If so, $(\operatorname{Tr}(F),G_\alpha)$ is a point of $\mathcal L\mathfrak D$ and we can apply $\operatorname{tr}$ from the first note. There is no further arrow to choose.

For the square with $\lambda=2$ in Figure 5 the left side gives $(\mathbb Q,2\,\mathrm{id}_{\mathbb Q})$. The rational line is dualisable, so this pair is a point of the right side and its second trace is $2$. The two-point example gave us $(I,\mathrm{id}_I)$. Because $I$ has no dual, there is no corresponding point on the right.

## Tracing one level at a time in Gestalten {#successive-traces}

Continue in the same order. At level $j$ use $\sigma^{j-1}R$ as the test ring, shifting the two functors of points and the trace from the first note to the appropriate levels. Write
$$
 \begin{aligned}
 E_j&=\mathfrak D\circ\sigma^{j-1},&
 V_j&=\mathbb A^1_0\circ\sigma^j,\\
 t_j\colon\mathcal L E_j&\longrightarrow V_{j-1},&
 t_j(R)&=\operatorname{tr}_{\sigma^{j-1}R}.
 \end{aligned}
$$
Here $j\geq 1$ and $V_0=\mathbb A^1_0$. Write $C_j(R)=(\sigma^{j-1}R)_1$. As at level two, start in $R_{j+1}$, take the enriched endomorphism object $R_j$ of the unit, and then take its global points. Applying the [free module–forgetful adjunction](https://people.mpim-bonn.mpg.de/scholze/Gestalten.pdf#page=26) until we reach $1\mathrm{Pr}$ gives
$$
 \begin{aligned}
 V_j(R)&\simeq\operatorname{Map}_{j\mathrm{Pr}}(\mathbb 1,R_j)\\
 &\simeq\operatorname{Map}_{1\mathrm{Pr}}(\mathsf{An},C_j(R))
 \simeq(C_j(R)^\kappa)^\simeq.
 \end{aligned}
$$
Thus at every level we have $E_j\hookrightarrow V_j$.

Start with $\mathfrak U_1=\mathcal L E_1$ and $T_1=t_1$. Of the $j$ coordinate circles, trace over the innermost one first, keeping the other $j-1$ as parameters. This is $\mathcal L^{j-1}t_j$. If the family on the remaining circles lies in $\mathfrak U_{j-1}$ we can continue. Thus for $j\geq 2$ put
$$
 \begin{aligned}
 \mathfrak U_j &=
 \mathcal L^j E_j
 \times_{\mathcal L^{j-1} V_{j-1}}\mathfrak U_{j-1},\\
 T_j&=T_{j-1}\circ\operatorname{pr}_2
 \colon\mathfrak U_j\longrightarrow\mathbb A^1_0.
 \end{aligned}
$$
On the right we use the inclusion from the previous step,
$\mathfrak U_{j-1}\hookrightarrow\mathcal L^{j-1} E_{j-1}\hookrightarrow\mathcal L^{j-1} V_{j-1}$.
Pulling back a union of connected components again gives a union of connected components. Each step repeats the test we performed on the rational line and the two-point set.

All these pullbacks can be taken in Gestalten. To see why, write $h_A(R)=\operatorname{Map}_{\mathrm{StRing}}(A,R)$. The first note gave us the representing ring of $\mathfrak D$. Taking the free commutative monoid in anima on a point and applying $i_0$ gives the representing ring of $\mathbb A^1_0$. How does a shift affect representability?

Put $\mathbb P_k=\sigma^k\mathbb P$. By [Scholze, Proposition 6.4](https://people.mpim-bonn.mpg.de/scholze/Gestalten.pdf#page=49), retaining the structure map when we shift gives an equivalence
$$
 \bar\sigma_k\colon\mathrm{StRing}
 \xrightarrow{\sim}\mathrm{StRing}_{\mathbb P_k/}.
$$
The functor forgetting the structure map has a left adjoint taking $A$ to $\mathbb P_k\to\mathbb P_k\sqcup A$. Thus $h_A\circ\sigma^k$ remains representable. Its representing ring is obtained by transporting this arrow back along the inverse of $\bar\sigma_k$. Taking free loops on $h_A$ amounts to replacing $A$ by its tensor with the anima $S^1$.

Finally a homotopy pullback of functors of points is represented by a homotopy pushout of rings. For the double trace, suppose $\mathcal L^2 E_2$, $\mathcal L V_1$ and $\mathcal L\mathfrak D$ are represented by $A$, $B$ and $C$ respectively. The two maps defining the pullback become $A\leftarrow B\to C$ on rings. Giving maps out of $A$ and $C$ to $R$ and identifying their restrictions to $B$ gives
$$
 \operatorname{Map}_{\mathrm{StRing}}(A\sqcup_B C,R)
 \simeq\mathcal L^2 E_2(R)
 \times_{\mathcal L V_1(R)}\mathcal L\mathfrak D(R),
$$
Thus $A\sqcup_B C$ represents precisely $\mathfrak U_2$. The same argument expresses each test as a pullback in Gestalten.

## Higher traces of fully dualisable objects {#higher-trace}

Is there a class of objects such that every family on an $n$-torus valued in that class admits all the successive traces? Fully dualisable objects at level $n$ suffice. To compare with [the iterated trace of HSS](https://arxiv.org/pdf/1511.03589#page=13), let us specify the higher category we are using.

Set $\mathcal C_0(R)=R_0$. For $j\geq1$ write $\mathcal C_j(R)$ for the category extracted from $R_j$, regarded as a symmetric monoidal $(\infty,j)$-category. Its objects are those objects of $C_j(R)$ that are $\kappa$-compact. For two such objects take their enriched hom-object. This lies in $(j-1)\mathrm{Pr}$. Repeat the construction on it until we reach an anima at level zero. At each level we are taking the same $\kappa$-compact objects that appeared in the computation of global points. The same global points formula and [enriched adjunction](https://people.mpim-bonn.mpg.de/scholze/Gestalten.pdf#page=27) identify the global points of the hom-object with the original mapping anima. Thus the underlying category of $\mathcal C_j(R)$ at the $(\infty,1)$ level is $C_j(R)^\kappa$.

Why does composition survive the restriction to $\kappa$-compact objects at each level? Composition and tensor product are given by multilinear functors. [The tensor product of two $\kappa$-compact objects is $\kappa$-compact](https://animarium.org/gestalten.pdf#page=8), and the functor applied to this tensor product preserves $\kappa$-compact objects. Hence these operations restrict at each level. Applying the multilinear functor to the evaluation maps and using enriched adjunction gives the operations on hom-objects. Compatibility with composition and units comes from the same adjunction (see [enriched transformations](https://arxiv.org/pdf/1312.3178#page=43)). In particular the enriched endomorphism object of the unit is $R_{j-1}$, so
$$
 \Omega\mathcal C_j(R)\simeq\mathcal C_{j-1}(R).
$$

Let $\mathfrak D_j(R)$ be the core of the fully dualisable objects in $\mathcal C_j(R)$, with $\mathfrak D_1=\mathfrak D$ and $\mathfrak D_0=\mathbb A^1_0$. Full dualisability lets us work inside the [subcategory with duals and adjoints at every level](https://arxiv.org/pdf/1511.03589#page=23). A self-equivalence of a fully dualisable object and its inverse both lie in this subcategory. So do coevaluation, the symmetry and evaluation. Their composite defining the trace therefore lies in the endomorphism category of the unit in this subcategory. The adjunctions one level up give exactly the duals and adjoints needed at the next level down. For $j=2$ the trace is a 1-morphism from the unit to itself. Its adjoint gives its dual at level one.

On these points a single trace therefore restricts to
$$
 \tau_j\colon\mathcal L\mathfrak D_j\longrightarrow\mathfrak D_{j-1}.
$$
It takes loops and all the paths between them down one level together. Starting at level three, for example, after tracing over the inner circle the other two circles still give a square with its specified comparison. A triple of arrows commuting in the homotopy category would have lost that information.

This proves that $\mathcal L^n\mathfrak D_n$ lies in $\mathfrak U_n$. Restricting $T_n$ to these points gives
$$
 \begin{aligned}
 \operatorname{Tr}^{(n)}
 &=\tau_1\circ\mathcal L\tau_2\circ\cdots
   \circ\mathcal L^{n-1}\tau_n,\\
 \operatorname{Tr}^{(n)}&\colon
 \mathcal L^n\mathfrak D_n\longrightarrow\mathbb A^1_0.
 \end{aligned}
$$
This is the higher trace on the torus. Here we can use the inverse of each self-equivalence as its adjoint. Transport around the remaining circles transports duals and adjoints as well. This supplies the data for [the iterated construction of HSS](https://arxiv.org/pdf/1511.03589#page=13) in the invertible case.

Revisit the square with $\lambda=2$ in Figure 5. In the pullback construction we read a self-equivalence of the rational line along the outer circle. HSS view this square as an endomorphism of $(U,\mathrm{id}_U)$. Their four-step formula gives the very same self-equivalence, multiplication by $2$. Both constructions now take its trace on the line and get $2$.

Why does the comparison hold for entire families? In [HSS, Definition 2.9](https://arxiv.org/pdf/1511.03589#page=12), restricting the first trace to the core amounts to taking the trace of the universal self-equivalence. In the labelled bordisms of the first note this self-equivalence is a single positive circuit. Both constructions evaluate the same circle at the same universal point. The universal property identifies all the higher homotopies as the parameters vary. The map $G_\alpha$ in Figure 4 is the image of one such path. Iterating in the same order gives exactly the restriction of the HSS higher trace to these data. The zero map in Figure 5 lies beyond this restriction.

In the first note we found that after taking homotopy orbits for source rotations, the component of degree $1$ labels is contractible. This identifies [the circle invariance structure on the trace used in HSS, Theorem 2.14](https://arxiv.org/pdf/1511.03589#page=14). In each pullback the innermost circle acts trivially on the base and on $\mathfrak U_{j-1}$. The invariance structure just described makes the trace map equivariant for these actions. The remaining circles serve as parameters and can still rotate independently. Taking the pullbacks equivariantly gives $T_n$ a coherent structure of invariance under translations of the torus. On fully dualisable objects this agrees with [HSS, Remark 2.16](https://arxiv.org/pdf/1511.03589#page=14). The swap that takes $2$ to $1/2$ is outside this group of translations.

Look again at Figure 4. If the bottom and top edges live on different objects, the first trace can still take a suitable square to an arrow between two traces. In the [application](/en/notes/characters-from-higher-traces/), a single such arrow gives all the character values of a representation at once.

<nav class="trace-next" aria-label="Series">
  <a href="/en/notes/the-circle-in-the-trace/">Previous · The Circle in the Trace</a>
  <a href="/en/notes/characters-from-higher-traces/">Next · Characters from Higher Traces</a>
</nav>
