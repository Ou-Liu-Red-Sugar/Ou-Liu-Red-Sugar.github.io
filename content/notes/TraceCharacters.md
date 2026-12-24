---
title: "Characters from Higher Traces"
slug: characters-from-higher-traces
date: 2026-12-25T00:00:00+08:00
lastmod: 2026-12-25T00:00:00+08:00
isCJKLanguage: false
math: true
traceSeries: true
draft: false
description: "Permute three points to get a character. Transport around a circle gives one value, the trace of a square gives the whole character, and lifting loops leads to induction, orthogonality and multiplicities."
tags:
  - Characters
  - Representation Theory
  - Higher Traces
  - Gestalten
categories:
  - Mathematics
ShowToc: true
TocOpen: false
comments: true
---

<nav class="trace-path" aria-label="Series">
  <a href="/en/notes/from-the-trace/">Starting from the Trace in Linear Algebra</a> <span>Application</span>
</nav>

In [Figure 4 of the previous note](/en/notes/from-universal-dimension-to-higher-traces/#square) we closed the top and bottom edges of a square to obtain an arrow between two traces. Can all the character values of a group representation be expressed by a single such arrow?

Start with matrices. Number three points and let their permutation group $S_3$ act on $V=\mathbb C^3$. A permutation $g$ sends the $j$-th basis vector $e_j$ to $e_{g(j)}$. The resulting linear maps $\rho(g)$ satisfy $\rho(gh)=\rho(g)\rho(h)$. More generally, a group homomorphism $\rho\colon G\to\mathrm{GL}(V)$ is a **representation** of $G$ on $V$. When $V$ is finite-dimensional, taking the trace of the operator assigned to each $g$ gives the **character** of the representation,
$$
 \chi_V(g)=\operatorname{tr}(\rho(g)).
$$

The $j$-th diagonal entry of the permutation matrix is nonzero only when $g(j)=j$, in which case it equals $1$. Thus the trace counts fixed points. The identity fixes three points, a transposition one, and a three-cycle none. We will always list the three classes in the order $e,(12),(123)$, so $\chi_V=(3,1,0)$.

To get a negative value, remove a line from $V$. The permutations fix the constant line $L=\mathbb C(1,1,1)$ pointwise and preserve the plane of vectors whose coordinates sum to zero,
$$
 W=\{(x_1,x_2,x_3)\mid x_1+x_2+x_3=0\}.
$$
Subtract the mean of the three coordinates from each coordinate. The resulting vector lies in $W$. Thus $V=L\oplus W$. In a basis adapted to this decomposition every permutation matrix splits into two diagonal blocks. From $\chi_V$ subtract $\chi_L=(1,1,1)$ entry by entry to obtain
$$
 \chi_W=(2,0,-1).
$$

<figure id="trace-fig-6" class="trace-figure">
  <a href="/notebook/trace/en/fig-char-triangle-splitting.svg" data-trace-view="image" aria-label="Enlarge figure 6 · Subtract the centroid from each basis vector. In the real plane of coordinate sum zero the identity, a transposition and a three-cycle have traces two, zero and minus one.">
    <picture>
      <source media="(max-width: 630px)" srcset="/notebook/trace/en/compact/fig-char-triangle-splitting.svg">
      <img src="/notebook/trace/en/fig-char-triangle-splitting.svg" alt="Subtract the centroid from each basis vector. In the real plane of coordinate sum zero the identity, a transposition and a three-cycle have traces two, zero and minus one." width="794" height="313" loading="lazy" decoding="async">
    </picture>
  </a>
</figure>

**Figure 6. The trace off the constant line.** Put $b=(e_1+e_2+e_3)/3$. The vertices $u_j=e_j-b$ lie in the real plane inside $W$. A transposition fixes an axis and acts by $-1$ in the perpendicular direction, giving trace zero. A three-cycle rotates the plane through $120^\circ$ and has trace $2\cos(120^\circ)=-1$.

Going from the representation to three numbers just took a trace. Can we read the decomposition backwards? Do the numbers $(3,1,0)$ tell us that $L$ and $W$ occur once each?

## A representation on a circle {#character-on-loops}

First let us see why conjugacy classes suffice. Regard the group $G$ as a one-object groupoid $BG$ whose arrows are group elements. Then
$$
 \operatorname{Rep}^{\mathrm{fd}}_{\mathbb C}(G)
 \simeq\operatorname{Fun}(BG,\mathsf{Vect}^{\mathrm{fd}}_{\mathbb C}).
$$
A functor takes the value $V$ at the sole object and sends the arrow $g$ to $\rho(g)$. As $g$ is invertible, each such functor factors through the groupoid of vector spaces and isomorphisms. Natural transformations between two representations can still be arbitrary intertwining linear maps.

Take a free loop in $BG$. Choose a cut and go once around in the positive direction. We read an arrow $g$. More precisely, $S^1\simeq B\mathbb Z$ and the map $\gamma_g\colon S^1\to BG$ takes $1\in\mathbb Z$ to $g$. Pulling the representation back along $\gamma_g$ gives a local system on a circle with fibre $V$ and transport $\rho(g)$ around the circle. Thus the character is a function on oriented circles carrying a $G$-bundle,
$$
 \mathcal L BG
 \xrightarrow{\ \mathcal L\rho\ }
 \mathcal L\bigl((\mathsf{Vect}^{\mathrm{fd}}_{\mathbb C})^\simeq\bigr)
 \xrightarrow{\ \operatorname{tr}\ }\mathbb C.
$$
The first arrow takes the loop to $(V,\rho(g))$. The second takes the trace, giving $\chi_V(g)$.

A change of trivialisation by $h$ at the cut replaces $g$ by $hgh^{-1}$. For example, conjugating by $(123)$ takes $(12)$ to $(23)$ and the trace is still $1$. In general an isomorphism from $g$ to $g'$ is given by a solution of $hg=g'h$ in group elements $h$. This computes the entire free loop space,
$$
 \mathcal L BG\simeq G/\!/G
 \simeq\coprod_{[g]} BC_G(g),
 \qquad C_G(g)=\{h\in G\mid hg=gh\}.
$$
We regard the complex numbers as a discrete anima, so $\chi_V$ is constant on each conjugacy class. Such a function is called a **class function**. The automorphism group of the loop $g$ is its centraliser $C_G(g)$. The order of this group will appear in the denominator when we compute multiplicities.

## Dualisable objects with a group action {#group-actions}

Return to the map in [the first note](/en/notes/the-circle-in-the-trace/#universal-trace), $\operatorname{tr}\colon\mathcal L\mathfrak D\to\mathbb A^1_0$. Dualisable objects with a $G$-action are classified by the Gestalt
$$
 \mathfrak D^{BG}(R)=\operatorname{Map}(BG,\mathfrak D(R)).
$$
For instance at $R=i_1\mathsf{Vect}_{\mathbb C}$ we find the finite-dimensional complex representations and their isomorphisms. In general, given $X\colon BG\to\mathfrak D(R)$, send a loop $\gamma$ to $X\circ\gamma$ and apply the universal trace. Letting $X$ vary too gives
$$
 \begin{aligned}
 \chi_G\colon\mathfrak D^{BG}
 &\longrightarrow(\mathbb A^1_0)^{\mathcal L BG},\\
 X&\longmapsto
 \bigl(\gamma\mapsto\operatorname{tr}(X\circ\gamma)\bigr).
 \end{aligned}
$$
Every step is compatible with change of test ring. Replacing $BG$ by any small anima $A$ gives the character of a dualisable local system.

Fix $R$ and take free loops on the evaluation map $BG\times\mathfrak D^{BG}(R)\to\mathfrak D(R)$. Both variables can now travel round a circle. Taking the constant loop in the second variable and then the trace recovers $\chi_G$. Alternatively, let the second variable move along a self-equivalence of $X$ that is $G$-equivariant, say $F$, while the first moves around $g$. Write $\rho_X$ for the action on the fibre. We read $F\circ\rho_X(g)$, so the value becomes $\operatorname{tr}(F\circ\rho_X(g))$.

## The character as a map between traces {#character-square}

Until now we have picked a loop and computed the character at that loop. Can one trace give the whole character at once?

Consider the source of the desired map. Assigning a basis vector to each connected component of $\mathcal L BG$ gives precisely the complex vector space
$$
 \mathbb C[\pi_0\mathcal L BG]
 \simeq\mathrm{HH}_0(\mathbb C[G])
 =\mathbb C[G]/[\mathbb C[G],\mathbb C[G]].
$$
On the right we quotient by the linear span of all $xy-yx$. By bilinearity it suffices to take $x,y$ to be group elements. Then $xy$ and $yx$ are conjugate. Conversely, the difference $hgh^{-1}-g$ of two conjugate elements is the algebra commutator of $h$ and $gh^{-1}$. Hence each conjugacy class gives exactly one basis vector in the quotient. Sending it to the corresponding character value and extending linearly gives a map from this space to $\mathbb C$.

More generally take a presentable symmetric monoidal $\infty$-category $\mathcal C$ with tensor product preserving colimits in each variable. For an anima $K$ write $\mathbb 1[K]=\operatorname{colim}_K\mathbb 1$. A map $\mathbb 1[K]\to Y$ amounts to a family parametrised by $K$ of maps $\mathbb 1\to Y$. In the example above, $\mathbb 1[\mathcal L BG]$ is the complex vector space on the conjugacy classes.

When $K=\mathcal L A$, this object is itself a trace. Among presentable $\mathcal C$-module categories, let $\mathcal C[A]$ denote the free module category on $A$. Its underlying category can be written as $\operatorname{Fun}(A,\mathcal C)$. Linearise the spans in the opening note by $\mathcal C[-]$, pulling back along the left leg and then taking left Kan extension along the right leg. The self-intersection of the diagonal is $\mathcal L A$, hence
$$
 \operatorname{Tr}_{\mathcal C}(\mathrm{id}_{\mathcal C[A]})
 \simeq\mathbb 1[\mathcal L A].
$$
This is [Theorem 4.40 of Carmeli, Cnossen, Ramzi and Yanovski (CCRY)](https://arxiv.org/pdf/2210.17364#page=46).

Given a family of dualisable objects $X\colon A\to\mathcal C$, each point $a\colon *\to A$ determines a generator $a_!\mathbb 1$. By freeness, $X$ extends to a $\mathcal C$-linear functor
$$
 \bar X\colon\mathcal C[A]\longrightarrow\mathcal C,
 \qquad a_!\mathbb 1\longmapsto X_a.
$$
For $A=BG$ write $\mathcal C[BG]$ in terms of right modules as in the opening note. Then $\bar X(M)=M\otimes_{\mathbb 1[G]}X$ with $X$ carrying a left action. A positive loop $g$ acts on the right regular module by left multiplication by $g$. After tensoring we get exactly $X(g)$ (see [CCRY, Lemma 4.49](https://arxiv.org/pdf/2210.17364#page=50)).

In general the right adjoint of $\bar X$ is given at $a$ by $X_a^\vee\otimes-$. It too preserves colimits and is $\mathcal C$-linear. This is precisely [the adjointability condition needed to trace a square](https://arxiv.org/pdf/2210.17364#page=42).

Fix $Y\in\mathcal C$. A family of maps $f_a\colon X_a\to X_a\otimes Y$ compatible with transport gives a natural transformation from $\bar X$ to $T_Y\bar X$ where $T_Y=(-)\otimes Y$. Taking $Y=\mathbb 1$ and $f=\mathrm{id}$ recovers our original example. Use the family $f_a$ to fill the upper square of Figure 7.

<figure id="trace-fig-7" class="trace-figure">
  <a href="/notebook/trace/en/fig-char-conjugacy-hh0.svg" data-trace-view="image" aria-label="Enlarge figure 7 · The lower square supplies a loop. The upper square supplies a local system. Taking horizontal traces selects an input and then applies the full character.">
    <picture>
      <source media="(max-width: 630px)" srcset="/notebook/trace/en/compact/fig-char-conjugacy-hh0.svg">
      <img src="/notebook/trace/en/fig-char-conjugacy-hh0.svg" alt="The lower square supplies a loop. The upper square supplies a local system. Taking horizontal traces selects an input and then applies the full character." width="838" height="472" loading="lazy" decoding="async">
    </picture>
  </a>
</figure>

**Figure 7. The value on a loop.** Read from bottom to top. After the horizontal trace the middle row gives $\mathbb 1[\mathcal L A]$. The lower square selects a loop, and the upper square gives the whole character $\chi_f$.

The lower square uses a loop based at $a$, say $\gamma$. Transport of $a_!$ around it gives a self-equivalence $\gamma_!$. By [CCRY, Corollary 5.13](https://arxiv.org/pdf/2210.17364#page=60) the trace of this square is the map specified by the loop $\gamma$, namely $[\gamma]\colon\mathbb 1\to\mathbb 1[\mathcal L A]$.

Now consider the upper square. The functor $T_Y$ is an endofunctor of the unit module category $\mathcal C$. Its trace is $Y$. Thus this step gives
$$
 \chi_f=\operatorname{Tr}_{\mathcal C}(\bar X,f)
 \colon\mathbb 1[\mathcal L A]\longrightarrow Y.
$$

Alternatively, paste the squares first and then take horizontal traces. Since $\bar X(a_!\mathbb 1)=X_a$, moving along $\gamma$ acts by $X(\gamma)$, followed by $f_a$. The trace preserves composition of squares, hence
$$
 \chi_f\circ[\gamma]\simeq
 \operatorname{tr}\bigl(
 X_a\xrightarrow{\,X(\gamma)\,}X_a
 \xrightarrow{\,f_a\,}X_a\otimes Y
 \,\big|\, X_a\bigr).
$$
Contracting along $X_a$ leaves $Y$. This is the pointwise formula of [CCRY, Proposition 5.7 on page 57](https://arxiv.org/pdf/2210.17364#page=57). [Proposition 5.14](https://arxiv.org/pdf/2210.17364#page=61) gives the equivalence coherently in $\gamma$. Thus for $Y=\mathbb 1$ and $f=\mathrm{id}$ the two constructions give the same character over the entire family of loops.

Test this on our permutation representation. The lower square selects the basis vector for the conjugacy class of $(12)$. The upper square sends it to $1$. Pasting the squares first gives the trace of the map exchanging the first two basis vectors and fixing the third, again $1$. In the previous note we took a second trace of the induced self-equivalence. Here the top and bottom edges may differ, and the first trace already gives the arrow we want.

## Induction and lifts of loops {#induction}

How does the character change when we move a local system from one space to another? Given $q\colon A\to B$, pulling a local system on $B$ back to $A$ just restricts its character along $\mathcal Lq$. In the other direction, take a local system on $A$, say $X$, and left Kan extend along $q$ to get $q_!X$. Given a loop in the base, how do we compute the induced character on it?

By [CCRY, Corollary 4.12](https://arxiv.org/pdf/2210.17364#page=35) the extended functor is $\bar X\circ q^*$. In Figure 7 this inserts the square for restriction $q^*$ just before the upper square. The [induction formula, Theorem 5.20](https://arxiv.org/pdf/2210.17364#page=63) gives
$$
 \chi_{q_!X}\colon
 \mathbb 1[\mathcal L B]
 \xrightarrow{\ \operatorname{Tr}_{\mathcal C}(q^*)\ }
 \mathbb 1[\mathcal L A]\xrightarrow{\ \chi_X\ }\mathbb 1.
$$
Here $q^*$ must have a right adjoint in module categories. That is, [right Kan extension $q_*$ must preserve colimits and satisfy the projection formula](https://arxiv.org/pdf/2210.17364#page=38). Restriction goes from $\mathcal C[B]$ to $\mathcal C[A]$, so the first arrow after tracing also goes from the $B$ side to the $A$ side. With ordinary complex representations we can see where a loop goes.

From now on the groups are finite. Start with finite-dimensional complex representations. Given a group homomorphism $\phi\colon H\to G$, put $q=B\phi$ and take a representation of $H$, say $X$. The induced representation is
$$
 \operatorname{Ind}_\phi X
 =\mathbb C[G]\otimes_{\mathbb C[H]}X.
$$
Take the direct sum of $|G|$ copies of $X$ indexed by $x\in G$. Let $h\in H$ send the vector in summand $x$ with value $v$ to summand $x\phi(h)^{-1}$ with value $\rho_X(h)v$. Taking coinvariants identifies precisely the two actions required by the relative tensor product.

Over the complex numbers the averaging projection $P_H=|H|^{-1}\sum_{h\in H}h$ identifies coinvariants with invariants. A vector and its average agree in the quotient, and averaging fixes every invariant vector.

Averaging also verifies the hypotheses of the induction formula. The homotopy fibre of $q$ is the finite groupoid $G/\!/H$ with each automorphism group isomorphic to $\ker\phi$. The limit on each component takes invariants under a finite group. Their finite product is also their direct sum. The averaging projection commutes with tensoring, and invariants are naturally isomorphic to coinvariants, so $q_*$ satisfies the conditions above.

Now let $g\in G$ multiply the indices on the left. This action commutes with $P_H$. Its trace on the image of the projection equals the trace of $gP_H$ on the whole direct sum. In the contribution of $h$, only summands with $gx\phi(h)^{-1}=x$ return to their original positions. Each such diagonal block has trace $\chi_X(h)$. Hence
$$
 \chi_{\operatorname{Ind}_\phi X}(g)
 =\frac1{|H|}\sum_{\substack{x\in G,\ h\in H\\x^{-1}gx=\phi(h)}}\chi_X(h).
$$

When $H\subseteq G$, for each $x$ there is at most one such $h$. It exists precisely when $gxH=xH$. Changing $x$ to another representative of the same left coset changes $h$ by conjugation and leaves its character value alone. There are $|H|$ representatives per coset, cancelling the denominator. The formula becomes
$$
 \chi_{\operatorname{Ind}_H^G X}(g)
 =\sum_{xH\,:\,gxH=xH}\chi_X(x^{-1}gx).
$$
Starting at $xH$, the lift of the loop $g$ to $BH$ ends at $gxH$. Only closed lifts contribute to the trace.

<figure id="trace-fig-8" class="trace-figure">
  <a href="/notebook/trace/en/fig-char-lifts.svg" data-trace-view="image" aria-label="Enlarge figure 8 · A transposition exchanges the endpoints of two lifts. Only the lift starting at the third point closes. The identity has three closed lifts and a three-cycle has none.">
    <picture>
      <source media="(max-width: 630px)" srcset="/notebook/trace/en/compact/fig-char-lifts.svg">
      <img src="/notebook/trace/en/fig-char-lifts.svg" alt="A transposition exchanges the endpoints of two lifts. Only the lift starting at the third point closes. The identity has three closed lifts and a three-cycle has none." width="794" height="313" loading="lazy" decoding="async">
    </picture>
  </a>
</figure>

**Figure 8. Three starting points.** Take $H\subset S_3$ to be the stabiliser of $3$. The map $xH\mapsto x(3)$ identifies the fibre of this three-sheeted cover with our original three points. For the trivial representation each closed lift contributes $1$.

Thus inducing the trivial representation of $H$ to $S_3$ and counting closed lifts of the identity, a transposition and a three-cycle gives $(3,1,0)$ once more. With the numbering of Figure 8 this induced representation is our original permutation representation.

## Orthogonality and multiplicities {#orthogonality}

Take the group homomorphism $G\to\{1\}$. Induction along $p\colon BG\to *$ sends a representation $Z$ to its coinvariants $Z_G\simeq Z^G$. The base has just one constant loop. Substituting it into the induction formula gives
$$
 \dim Z^G=\frac1{|G|}\sum_{g\in G}\chi_Z(g)
 =\sum_{[g]}\frac{\chi_Z(g)}{|C_G(g)|}.
$$
The last equality groups the $|G|/|C_G(g)|$ terms of each conjugacy class. This is why we kept the automorphism groups of the free loops. In pushing forward from $BG$ to a point each conjugacy class receives the reciprocal order of its automorphism group as weight.

How many times does an irreducible $U$ occur in $V$? Let us compute the dimension of $\operatorname{Hom}_G(U,V)$. This is the invariant subspace of $Z=U^\vee\otimes V$, since $g$ acts on a linear map $T$ by $\rho_V(g)T\rho_U(g)^{-1}$. The dual representation has trace $\chi_U(g^{-1})$. Multiplying by $\chi_V(g)$ gives the trace of the tensor product. Substitution into the averaging formula yields
$$
 \begin{aligned}
 \dim\operatorname{Hom}_G(U,V)
 &=\frac1{|G|}\sum_{g\in G}\chi_U(g^{-1})\chi_V(g)\\
 &=\langle\chi_U,\chi_V\rangle_G.
 \end{aligned}
$$
A finite-order complex matrix has roots of unity as eigenvalues, so $\chi_U(g^{-1})=\overline{\chi_U(g)}$. If $U,V$ are irreducible, Schur’s lemma gives $1$ on the left when they are isomorphic and $0$ otherwise. This proves [orthogonality of irreducible characters](https://arxiv.org/pdf/0901.0827#page=37).

Return to induction with this inner product in hand. Fix $h$. If $\phi(h)$ is conjugate to $g$, the equation $x^{-1}gx=\phi(h)$ has solutions $x$ numbering exactly $|C_G(g)|$. Grouping the sum by conjugacy classes in $H$ gives
$$
 \frac{\chi_{\operatorname{Ind}_\phi X}(g)}{|C_G(g)|}
 =\sum_{[h]\,:\,[\phi(h)]=[g]}
 \frac{\chi_X(h)}{|C_H(h)|}.
$$
Summing the weighted contributions over a given conjugacy class gives the weighted induced character value. To pair it on $G$ with $\chi_V$, conjugate both sides, multiply by $\chi_V(g)$ and sum over $[g]$. Each $[h]$ now occurs exactly once on the right, multiplied by $\chi_V(\phi(h))$. This gives Frobenius reciprocity,
$$
 \langle\chi_{\operatorname{Ind}_\phi X},\chi_V\rangle_G
 =\langle\chi_X,\chi_{\operatorname{Res}_\phi V}\rangle_H .
$$

Return to our example. In $S_3$ the three conjugacy classes have sizes $1,3,2$. Using $\chi_W=(2,0,-1)$ gives
$$
 \langle\chi_W,\chi_W\rangle=\frac{4+0+2}{6}=1.
$$
By [Maschke’s theorem](https://arxiv.org/pdf/0901.0827#page=33), a finite-dimensional complex representation of a finite group splits as a direct sum of irreducibles. If $W$ split as a sum of two nonzero subrepresentations, the projections onto the two summands would be linearly independent equivariant endomorphisms. Its endomorphism space would have dimension at least $2$, contradicting the calculation. Hence $W$ is irreducible. We can now use just $\chi_V=(3,1,0)$ to recover
$$
 \langle\chi_L,\chi_V\rangle=\frac{3+3+0}{6}=1,\qquad
 \langle\chi_W,\chi_V\rangle=\frac{6+0+0}{6}=1.
$$
The dimensions of one constant line and one plane of coordinate sum zero add up to $\chi_V(e)=3$. From three numbers we have recovered $V\simeq L\oplus W$.

## From multiplicities back to objects {#multiplicities}

For finite-dimensional complex representations the multiplicities of all the irreducibles determine the isomorphism class. In Gestalten the representation itself can vary with the test ring. What takes the place of a multiplicity space?

Constructing $\chi_G$ required only duality. To take direct sums and averages we also want a complex-linear structure. Put $\Lambda=i_1\mathsf{Vect}_{\mathbb C}$, using all ordinary complex vector spaces. Consider test rings with a specified map $\Lambda\to R$. A subscript $\Lambda$ will indicate base change, and we take powers and products over $\operatorname{Gest}(\Lambda)$.

Write the image of a complex vector space $U$ in $R_1$ as $U_R$. With this choice of base, $R_1$ is an ordinary complex-linear category. Indeed, fix $Z\in R_1$. The colimit-preserving functor $U\mapsto U_R\otimes Z$ has a right adjoint $[Z,-]$, so
$$
 \operatorname{Map}_{R_1}(Z,X)
 \simeq\operatorname{Map}_{\mathsf{Vect}_{\mathbb C}}
 (\mathbb C,[Z,X]).
$$
The right side is the underlying set of an ordinary vector space, and composition is linear in each variable. In particular $R_0=\operatorname{End}_{R_1}(\mathbb 1)$ is a commutative complex algebra.

Choose one representative of each isomorphism class of irreducible complex representations, forming a finite set $I$. In $R_1$ consider a dualisable object with a $G$-action, say $X$. For each $U\in I$ define the **multiplicity object**
$$
 M_U(X)=(U_R^\vee\otimes X)^G.
$$
We take invariants for the diagonal action. Idempotents split in a presentable category, so we can still take the image of the averaging idempotent. Splitting an idempotent and its dual together shows that retracts of dualisable objects are dualisable. Change of test ring preserves the splitting. Thus forming $M_U$ commutes with base change.

Let us check the evaluation map
$$
 \bigoplus_{U\in I}U_R\otimes M_U(X)\longrightarrow X.
$$
First test each multiplicity object with $\operatorname{Hom}_{R_1}(Z,-)$. Moving the dual across the Hom and taking invariants gives
$$
 \operatorname{Hom}_{R_1}(Z,M_U(X))
 \cong\operatorname{Hom}_G
 \bigl(U,\operatorname{Hom}_{R_1}(Z,X)\bigr).
$$
Consequently, applying $\operatorname{Hom}_{R_1}(Z,-)$ to the whole evaluation map gives the ordinary decomposition of the complex representation $\operatorname{Hom}_{R_1}(Z,X)$ into its irreducibles. Even if this vector space is infinite-dimensional, every vector lies in the finite-dimensional subrepresentation spanned by its finite orbit. The result is an isomorphism for every $Z$, so the evaluation map itself is an isomorphism.

Conversely, start with any family of dualisable objects $N_U$ and form $\bigoplus_U U_R\otimes N_U$. Taking the multiplicity object for $V$, Schur’s lemma leaves only $N_V$.

Both constructions commute with change of test ring. Taking cores gives an equivalence of relative Gestalten,
$$
 \boxed{\quad(\mathfrak D_\Lambda)^{BG}
 \simeq\prod_{U\in I}\mathfrak D_\Lambda.\quad}
$$
On the left we have a dualisable object with a $G$-action and on the right a family of dualisable objects without an action. For instance at $R=\Lambda$, $M_U(X)$ is the ordinary multiplicity space $\operatorname{Hom}_G(U,X)$.

## Two coordinate systems for the character table {#character-coordinates}

The two sides of this equivalence let us compute one ring of functions twice. Write $\mathcal O_G$ for the ring of relative scalar functions from $(\mathfrak D_\Lambda)^{BG}$ to $\mathbb A^1_{0,\Lambda}$. Such a function assigns to each $X$ a value in $R_0$, naturally in test rings over $\Lambda$.

Begin on the left. Take the category $\mathcal B(BG)$ of labelled bordisms from the first note and change base to $\Lambda$. This gives the representing ring
$$
 A_G=\Lambda\sqcup i_1\mathcal P(\mathcal B(BG)).
$$
Since $i_1$ is a fully faithful left adjoint and preserves coproducts, level one is the [category of presheaves of complex vector spaces](https://animarium.org/gestalten.pdf#page=8)
$$
 \begin{aligned}
 (A_G)_1
 &\simeq\mathsf{Vect}_{\mathbb C}\otimes\mathcal P(\mathcal B(BG))\\
 &\simeq\operatorname{Fun}\bigl(\mathcal B(BG)^{\mathrm{op}},
 \mathsf{Vect}_{\mathbb C}\bigr).
 \end{aligned}
$$
Linearising the presheaf represented by the empty set gives the unit for Day convolution. Evaluate at the universal point as in the first note and apply the linear Yoneda lemma to obtain
$$
 \mathcal O_G\cong(A_G)_0
 \cong\mathbb C\bigl[\pi_0\operatorname{Map}_{\mathcal B(BG)}
 (\varnothing,\varnothing)\bigr].
$$
A connected closed bordism is an oriented circle labelled by a map to $BG$. The source rotation group is connected, so taking homotopy orbits leaves the set of components unchanged. The circles are therefore indexed by conjugacy classes of $G$. Multiplication is disjoint union. A closed bordism records how many circles of each kind there are. Thus
$$
 \mathcal O_G\cong\mathbb C[x_{[g]}\mid [g]\in\pi_0\mathcal L BG],
 \qquad x_{[g]}(X)=\chi_X(g).
$$
The brackets here denote a polynomial ring. Our earlier basis of $\mathrm{HH}_0$ used one circle at a time. Here any number of circles can occur together.

On the right, giving a family of dualisable objects indexed by $I$ amounts to using the discrete anima $I$ in place of $BG$ for the labels. A connected circle can carry only one colour from $I$, say $U$. Evaluated on the multiplicity objects it gives $d_U(X)=\dim M_U(X)$. The same calculation therefore gives $\mathcal O_G\cong\mathbb C[d_U\mid U\in I]$.

How do the two sets of variables transform into one another? Take the trace of the direct sum decomposition in the previous section. Additivity on direct sums and multiplicativity on tensor products give the first formula below. Multiply it by $\chi_U(g^{-1})$ and average over $g$. Orthogonality gives the second.
$$
 \begin{aligned}
 x_{[g]}&=\sum_{U\in I}\chi_U(g)\,d_U,\\
 d_U&=\frac1{|G|}\sum_{g\in G}\chi_U(g^{-1})\,x_{[g]}.
 \end{aligned}
$$
Both sets of variables freely generate the whole polynomial ring, and the changes of variables are linear. Thus **the character table is the invertible linear change between these two coordinate systems**. In particular there are as many irreducible complex representations up to isomorphism as there are conjugacy classes, and the irreducible characters form a basis of the class functions.

Substitute the second formula into the first and compare coefficients of $x_{[h]}$. All terms conjugate to $h$ have the same value and their combined weight is $1/|C_G(h)|$. On the left there is only $x_{[g]}$. Hence when $[h]=[g]$ the coefficient is $1$ and otherwise it is $0$. Multiply by $|C_G(h)|$ and use equality of the centraliser orders of conjugate elements to obtain column orthogonality,
$$
 \sum_{U\in I}\chi_U(g)\chi_U(h^{-1})
 =\begin{cases}
 |C_G(g)|,&[g]=[h],\\
 0,&[g]\ne[h].
 \end{cases}
$$
The right side counts isomorphisms from the loop $h$ to the loop $g$. We can count them again using the closed lifts in Figure 8. Take the diagonal subgroup $\Delta G\subset G\times G$ and identify $(a,b)\Delta G$ with $ab^{-1}$. The pair $(g,h)$ now sends the index $x$ to $gxh^{-1}$. A lift closes precisely when $gx=xh$ holds for its index $x$. Thus the right side of column orthogonality is the character of $\operatorname{Ind}_{\Delta G}^{G\times G}\mathbb C$.

Which complex-valued class functions can be characters? A class function $a$ comes from a finite-dimensional complex representation precisely when all the numbers $\langle\chi_U,a\rangle_G$ are nonnegative integers. Necessity follows from the multiplicity formula. Conversely, the irreducible characters form a basis, so taking the direct sum with these multiplicities produces a representation of character $a$. For instance the function on $S_3$ with value $1$ at the identity and $0$ elsewhere assigns multiplicity $1/6$ to the trivial representation. It cannot be a character.

In $S_3$, besides $L$ and $W$ we have the sign representation $\varepsilon$, given by the determinant of the permutation matrix. Its character is $(1,-1,1)$. Three conjugacy classes and three pairwise nonisomorphic irreducibles exhaust the list. The three rows of Figure 9 test any proposed triple of values.

<figure id="trace-fig-9" class="trace-figure">
  <a href="/notebook/trace/en/fig-char-coordinates/" data-trace-view="lab" aria-label="Open interactive figure 9 · Weight each class value by the reciprocal of its automorphism group order, then pair with each of the three irreducible characters to recover multiplicities.">
    <picture>
      <source media="(max-width: 630px)" srcset="/notebook/trace/en/compact/fig-char-coordinates.svg">
      <img src="/notebook/trace/en/fig-char-coordinates.svg" alt="Weight each class value by the reciprocal of its automorphism group order, then pair with each of the three irreducible characters to recover multiplicities." width="882" height="275" loading="lazy" decoding="async">
    </picture>
  </a>
</figure>

**Figure 9. Recovering multiplicities.** The columns are the identity, a transposition and a three-cycle in that order. In the [interactive figure](/notebook/trace/en/fig-char-coordinates/), replace our original $(3,1,0)$ with $(1,0,0)$ and compare the multiplicities in the three rows.

As the test ring varies over $\Lambda$, the character still recovers every $d_U$. But what if dimension fails to distinguish multiplicity objects? Take super vector spaces with the usual sign rule and even linear maps. Let $G$ act trivially on the sum of one even line and one odd line. Interchanging two odd factors contributes a minus sign, so this object has dimension $1-1=0$. It has the same character as the zero object, although they are not isomorphic. By the calculation in two coordinate systems, no scalar function natural in test rings over $\Lambda$ can distinguish the two.

<nav class="trace-next" aria-label="Series">
  <a href="/en/notes/from-universal-dimension-to-higher-traces/">Previous · From Universal Dimension to Higher Traces</a>
  <a href="/en/notes/from-the-trace/">Back to the series</a>
</nav>
