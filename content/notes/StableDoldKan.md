---
title: "Stable Dold–Kan and Descent"
slug: stable-doldkan-and-descent
date: 2025-11-27
lastmod: 2026-12-15
draft: false
math: true
description: "Can we recover both face maps from the first two stages of the skeletal filtration? Reversing the arrows lets us compute the fibre of a partial totalisation."
tags:
  - Stable Dold–Kan
  - Higher Algebra
  - Descent
  - Barr--Beck--Lurie
  - Adams Tower
categories:
  - Mathematics
ShowToc: true
TocOpen: false
comments: true
aliases:
  - /notes/stable-doldkan-and-descent/
  - /stable-dold-kan
---

Let $X_\bullet$ be a simplicial object in a stable $\infty$-category $\mathcal C$. Realise its skeleta one at a time and keep just the filtration
\[
    F_0\longrightarrow F_1\longrightarrow F_2\longrightarrow\cdots.
\]
We still have $X_0$, since it is $F_0$. But how can a single arrow $F_0\to F_1$ tell us what $X_1$ was, let alone give us both face maps to $X_0$?

## The one-skeleton {#introduction}

Draw an edge and keep its two endpoints separate for a moment. We have a pushout square
\[
    \begin{CD}
    X_1 @>{d_0}>> X_0\\
    @V{d_1}VV @VVV\\
    X_0 @>>> F_1 .
    \end{CD}
\]
Why can we use the same arrow $X_0\to F_1$ for both copies of $X_0$? Precompose the homotopy in the square with the degeneracy $s_0$. Since $d_0s_0=d_1s_0=\mathrm{id}$, this gives a homotopy between the two arrows.

In a stable category the pushout is also a pullback. Hence
\[
    X_1\simeq F_0\times_{F_1}F_0.
\]
The projections recover $d_0$ and $d_1$, and the diagonal recovers $s_0$. In particular, if $F_0=0$ we get $X_1\simeq\Omega F_1$. An edge with both endpoints at zero can still be a loop.

<span id="overview-and-structure"></span>We still owe an explanation. The diagram defining $F_1$ includes a degeneracy. Why does a pushout involving only the faces compute its colimit? Answering this in dimension $n$ will give us the stable Dold–Kan correspondence. In [the application to descent](#chap:application) we will use the same cube to compute a limit.

*These notes grew out of my talk at the [Goodwillie Calculus Seminar](https://hoyois.app.uni-regensburg.de/WS26/calculus/index.html) at the University of Regensburg on 27 November 2025. The [original seminar notes](/papers/notes/StableDoldKan.pdf) are also available. Below, “category” means $\infty$-category unless we specify an ordinary category.*

## The classical Dold–Kan correspondence {#review-of-the-classical-doldkan-correspondence}

What does an edge contribute in the classical case? Let $S_n$ be the free abelian group on the singular $n$-simplices of a space $T$. Given a singular edge $\sigma$, subtract the constant edge at its source to obtain
\[
    \bar\sigma=\sigma-s_0d_1\sigma.
\]
Now $d_1\bar\sigma=0$ and $d_0\bar\sigma=d_0\sigma-d_1\sigma$. On this representative the zeroth face alone gives the alternating sum of the faces.

{{< construction id="main-1" title="Normalisation" >}}
For any simplicial abelian group $S_\bullet$, set $C_n(S)=S_n$ with differential $\partial=\sum_{i=0}^n(-1)^i d_i$. The degenerate simplices generate a subcomplex $D_\ast(S)$. The normalised chain complex has two descriptions
\[
    N_n(S)=\bigcap_{i=1}^{n}\ker d_i
      \ \xrightarrow{\sim}\ C_n(S)/D_n(S).
\]
The isomorphism is inclusion followed by projection. The differential on the left is $d_0$, since all the other faces vanish there. In degree zero we take $N_0(S)=S_0$.
{{< /construction >}}

Once we have divided out the degeneracies, how do we put them back? Given a non-negative chain complex $C_\ast$[^1] in an ordinary additive category $\mathcal A$, set $d_0=\partial$ and all the other faces equal to zero. This defines a semisimplicial object. The only face identity with any content is $d_0d_0=d_0d_1$, which says precisely that $\partial^2=0$.

{{< tikzcd width="352" alt="The zeroth face is the differential and all the other faces are zero" >}}
    \cdots \ar[r,shift left=3,"\partial"]\ar[r,shift left=1]\ar[r,shift right= 1]\ar[r,shift right=3] & C_2 \ar[r, shift left = 2,"\partial"]\ar[r, shift left = 0]\ar[r, shift right = 2] & C_1 \ar[r, shift left = 1,"\partial"] \ar[r, shift right = 1] & C_0,
{{< /tikzcd >}}

Write $\Delta$ for the simplex category and $\Delta_{\mathrm{inj}}$ for the subcategory of injections. Left Kan extension along $\Delta_{\mathrm{inj}}^{\mathrm{op}}\hookrightarrow\Delta^{\mathrm{op}}$ freely adds degeneracies. Every monotone map factors uniquely as a surjection followed by an injection, so
\[
    \mathrm{DK}(C)_n=
    \bigoplus_{[n]\twoheadrightarrow[r]} C_r.
\]
For example, $\mathrm{DK}(C)_1=C_1\oplus C_0$. In our example $\bar\sigma$ lies in the first summand. The second puts back exactly the constant edge we subtracted.

{{< theorem id="thm-classical-DK" title="Classical Dold–Kan" >}}
For an ordinary additive category $\mathcal A$, the functor
\[
    \mathrm{DK}\colon\mathrm{Ch}_{\geq 0}(\mathcal A)
        \longrightarrow\Fun(\Delta^{\mathrm{op}},\mathcal A)
\]
is fully faithful. If $\mathcal A$ is idempotent complete, it is an equivalence {{< cite HA "Thm. 1.2.3.7" >}}.
{{< /theorem >}}

{{< proof title="Reduction to abelian groups" >}}
Embed $\mathcal A$ by additive Yoneda into the category of additive presheaves $\mathcal A'=\Fun_{\mathrm{add}}(\mathcal A^{\mathrm{op}},\mathsf{Ab})$. The formula for $\mathrm{DK}$ uses only finite direct sums, which additive Yoneda preserves. This gives a commutative square

{{< tikzcd width="360" alt="The Dold–Kan construction commutes with additive Yoneda" >}}
    \mathsf{Ch}(\mathcal{A})_{\geq 0} \ar[r,"\operatorname{DK}"] \ar[d,"y"] & \operatorname{Fun}(\Delta^{\operatorname{op}},\mathcal{A}) \ar[d,"y"]\\
    \mathsf{Ch}(\mathcal{A}')_{\geq 0} \ar[r,"\operatorname{DK}"] & \operatorname{Fun}(\Delta^{\operatorname{op}},\mathcal{A}').

{{< /tikzcd >}}

The bottom arrow is the Dold–Kan equivalence for abelian groups applied pointwise {{< cite HA "Lem. 1.2.3.13" >}}. Both vertical arrows are fully faithful, hence so is the top one. Now take a simplicial object $S$ in $\mathcal A$. In $\mathcal A'$, each $N_n(yS)$ is a direct summand of the representable $y(S_n)$. If $\mathcal A$ is idempotent complete, those summands are representable, so the whole normalised complex comes from $\mathcal A$.
{{< /proof >}}

## Filtrations and chain complexes {#what-is-the-stable-doldkan-correspondence}

In a stable category we can still write down a chain complex. How much do we remember once we have written it in the homotopy category $h\mathcal C$?

{{< construction id="main-3" title="The chain complex of a filtration" >}}
Given a filtration $F_0\to F_1\to\cdots$, put $F_{-1}=0$ and set
\[
    \mathrm{gr}_n F=\cofib(F_{n-1}\to F_n),
    \qquad C_n=(\mathrm{gr}_n F)[-n].
\]
Compose the boundary $\mathrm{gr}_n F\to F_{n-1}[1]$ with the projection to $(\mathrm{gr}_{n-1}F)[1]$ and shift by $-n$ to get $d_n\colon C_n\to C_{n-1}$. The composite of two differentials contains a shift of $F_{n-1}\to\mathrm{gr}_{n-1}F\to F_{n-2}[1]$. These are consecutive arrows in a cofibre sequence, so $d_{n-1}d_n=0$ in $h\mathcal C$.
{{< /construction >}}

Take a field $k$ and work in $\mathsf D(k)$. Start with $F_0=F_1=k[1]$ and the identity between them. At the next stage attach a cell along $\lambda\colon k[1]\to F_1$, so $F_2=\cofib(\lambda)$, and keep the filtration constant thereafter. Consider the two choices
\[
    F_2\simeq
    \begin{cases}
        k[1]\oplus k[2] & \lambda=0,\\
        0 & \lambda=\mathrm{id}.
    \end{cases}
\]
In both cases $\mathrm{gr}_2 F\simeq k[2]$ and $\mathrm{gr}_1 F=0$. Both chain complexes read $k\to 0\to k[1]$. The differential sees the attaching map only after projection to the preceding graded piece. That piece vanishes here, so the differential tells us nothing about $\lambda$.

The composite $k\to0\to k[1]$ is already zero. How many ways are there to choose a homotopy from it to zero? The homotopy classes of choices form
\[
    \pi_1\Map_{\mathsf D(k)}(k,k[1])
    \simeq\Hom_{h\mathsf D(k)}(k[1],k[1])\simeq k.
\]
Under this identification a loop gives precisely the attaching map $\lambda$. We met the same phenomenon when [gluing two zero maps](/en/notes/sheaf-cohomology-as-sheafification/#descent-for-morphisms) in the note on sheaf cohomology.

This gives us a reason to keep the whole filtration. Write $\Delta_{\le n}$ for the full subcategory on $[0],\ldots,[n]$. For a simplicial object $X_\bullet$ set
\[
    F_n X=\colim_{\Delta_{\le n}^{\mathrm{op}}} X_\bullet.
\]
This is the realisation of the $n$-skeleton. Each $F_n X$ will turn out to require only finite colimits, even if $\mathcal C$ does not admit the realisation of $X_\bullet$ itself.

{{< theorem id="thm-stable-DK" title="Stable Dold–Kan" >}}
For any stable category $\mathcal C$, the skeletal filtration gives an equivalence
\[
    \Fun(\Delta^{\mathrm{op}},\mathcal C)
    \xrightarrow{\ \sim\ }\Fun(\mathbb N,\mathcal C),
    \qquad X_\bullet\longmapsto F_\ast X,
\]
where $\mathbb N=\{0,1,\ldots\}$ has its usual order {{< cite HA "Thm. 1.2.4.1" >}}.
{{< /theorem >}}

Apply the theorem to $\mathcal C^{\mathrm{op}}$. A cosimplicial object $Y^\bullet$ now corresponds to an inverse tower whose $n$th term is the partial totalisation
\[
    \mathrm{Tot}_n Y^\bullet=\lim_{\Delta_{\le n}}Y^\bullet.
\]
This is the tower that appeared in [the note on sheaf cohomology](/en/notes/sheaf-cohomology-as-sheafification/#descendable-algebras). For the application to descent one can go straight to [the cobar construction and the Adams tower](#key-tool-stable-doldkan).

## Two readings of the same cube {#chap:technical-lemmas}

We can leave either of two corners of the opening square blank. Given the edge and its faces we find $F_1$ by a pushout. Given $F_0\to F_1$ we find $X_1$ by a pullback. To say this in all dimensions, adjoin the empty ordinal $[-1]$ to $\Delta$ to obtain $\Delta_+$. An augmented simplicial object takes $[-1]$ to the target of its augmentation.

{{< lemma id="lem-Kan-extension" title="The two Kan extensions" >}}
Let $n\geq 0$ and $X\colon\Delta_{+,\le n}^{\mathrm{op}}\to\mathcal C$. The following conditions are equivalent {{< cite HA "Lem. 1.2.4.19" >}}.

1. $X$ is left Kan extended from $\Delta_{\le n}^{\mathrm{op}}$. Thus $X_{-1}$ is the colimit of the unaugmented diagram.
2. $X$ is right Kan extended from $\Delta_{+,\le n-1}^{\mathrm{op}}$. Thus $X_n$ is recovered by a limit from the lower degrees together with the augmentation.
{{< /lemma >}}

### Non-empty faces and coinitiality {#coinitial}

Let $\mathcal P(S)$ be the poset of subsets of a finite set $S$, ordered by inclusion, and let $\mathcal P_\ast(S)$ omit the empty set. Viewing each non-empty subset of $[n]$ as a face gives a functor
\[
    u_n\colon\mathcal P_\ast([n])\to\Delta_{\le n},
    \qquad S\longmapsto [|S|-1].
\]
Inclusions give the corresponding monotone injections. We want to compute limits by restricting along $u_n$. Its source has no repeated vertices and no degeneracy maps. Why should it suffice?

{{< lemma id="lem-poset-contractibility" title="A cover of a poset" >}}
Suppose a poset $P$ is covered by finitely many subposets $U_1,\ldots,U_r$, with $r\geq1$, and every finite chain lies in a single $U_i$. If for every non-empty set of indices $J\subseteq\{1,\ldots,r\}$ the intersection $\bigcap_{j\in J}U_j$ is non-empty and weakly contractible, then $P$ is weakly contractible.
{{< /lemma >}}

{{< proof >}}
The condition on chains gives $N(P)=\bigcup_i N(U_i)$. When we add the last subcomplex, its intersection with the preceding union is $\bigcup_{i\lt r}N(U_i\cap U_r)$. Induction on the number of subcomplexes makes this intersection and both pieces weakly contractible. Inclusions of subcomplexes are cofibrations, so the union is a homotopy pushout and is weakly contractible too. Below the subposets are downward closed, so it suffices to check the largest element of a chain.
{{< /proof >}}

{{< lemma id="lem-coinitial" title="The non-empty face functor" >}}
The functor $u_n$ is coinitial. Thus for any diagram $Y\colon\Delta_{\le n}\to\mathcal C$ we have
\[
    \lim_{\Delta_{\le n}}Y
      \simeq\lim_{S\in\mathcal P_\ast([n])}Y([|S|-1]).
\]
The poset on the right is finite, which also proves existence of the limit on the left. Dually, restriction along $u_n^{\mathrm{op}}$ computes colimits.
{{< /lemma >}}

For $n=1$ the two vertices and the edge give a cospan. Passing to the opposite category gives exactly the span in the opening pushout. This is where we get to leave the degeneracy out of the picture.

{{< proof title="A combinatorial proof of coinitiality" >}}
Fix $[k]\in\Delta_{\le n}$. By Quillen's Theorem A it suffices to show that the comma category $(u_n\downarrow[k])$ is weakly contractible. Its objects are monotone maps $f\colon S\to[k]$ on non-empty subsets $S\subseteq[n]$, ordered by extension.

Every $f$ extends to all of $[n]$. For each monotone map $\phi\colon[n]\to[k]$, let $U_\phi$ consist of all its non-empty restrictions. It has terminal object $\phi$. Order the maps $\phi$ lexicographically from left to right and add the $U_\phi$ one at a time, starting with the constant zero map.

When we reach a non-zero $\phi$, which restrictions have we already seen? Put $\phi(-1)=0$ and write
\[
    J_\phi=\{j\in[n]\mid\phi(j-1)<\phi(j)\}.
\]
Precisely the restrictions omitting some $j\in J_\phi$. Indeed, for such a $j$ outside $S$ we can lower $\phi(j)$ by one, preserving monotonicity and the restriction to $S$. Conversely, if an earlier $\psi$ agrees with $\phi$ on $S$, take the first index $j$ where they differ. Then $\psi(j)<\phi(j)$ and all preceding values agree, so $j\in J_\phi$ and $j\notin S$.

Thus the intersection with the preceding union is covered by the principal downsets generated by $\phi$ restricted to $[n]\setminus\{j\}$, for $j\in J_\phi$. Intersecting several of them just deletes all the corresponding positions. Since
\[
    1\leq |J_\phi|\leq k\leq n\lt |[n]|,
\]
even deleting all of them leaves at least one position. Every intersection has a terminal object. By {{< thmref "lem-poset-contractibility" >}}, the overlap with the preceding union is weakly contractible. Taking the homotopy pushout along this overlap completes the induction. See also {{< cite HA "Lem. 1.2.4.17" >}}.
{{< /proof >}}

### Cubes in a stable category {#the-cube-lemma-in-stable-categories}

{{< definition id="main-8" title="Cubes" >}}
Let $S$ be a non-empty finite set. An $S$-cube is a diagram $D\colon\mathcal P(S)\to\mathcal C$. It is cartesian if its initial vertex $D(\varnothing)$ is the limit of the remaining vertices, and cocartesian if its terminal vertex $D(S)$ is the colimit of the remaining vertices.
{{< /definition >}}

{{< lemma id="lem-cube" title="The cube lemma" >}}
In a stable category a cube is cartesian if and only if it is cocartesian {{< cite HA "Prop. 1.2.4.13" >}}.
{{< /lemma >}}

{{< proof >}}
The total fibre is the fibre of the map from the initial vertex to the limit of the rest. Dually, the total cofibre is the cofibre of the map from the colimit of the rest to the terminal vertex. Cut the cube into two faces along one direction. Taking their total fibres and then the fibre of the resulting arrow gives the original total fibre, since finite limits commute. Thus the total fibre is an iterated fibre, and dually for the total cofibre. Each direction contributes one shift, giving
\[
    \operatorname{tfib}(D)\simeq\operatorname{tcofib}(D)[-|S|].
\]
Vanishing on the left is the limit condition, and vanishing on the right is the colimit condition.
{{< /proof >}}

### The two missing vertices {#proof-of-lemma-kan-extension-equivalence}

Put the empty face back in. For the augmented simplicial object of {{< thmref "lem-Kan-extension" >}}, consider the cube
\[
    \mathcal P([n])^{\mathrm{op}}\longrightarrow\mathcal C,
    \qquad S\longmapsto X_{|S|-1}.
\]
Notice the opposite category. The initial vertex is $X_n$ and the terminal vertex is $X_{-1}$. For $n=1$ this is the opening square.

{{< proof title="Proof of the Kan extension lemma" >}}
**Filling in $X_{-1}$.** Removing the empty face leaves the restriction along $u_n^{\mathrm{op}}$. By {{< thmref "lem-coinitial" >}}, its colimit is $F_n X$. Thus the left Kan extension condition says that the cube is cocartesian.

**Filling in $X_n$.** The indexing category for the right Kan extension consists of arrows out of $[n]$ to lower degrees. Written back in $\Delta_+$, its objects are maps $f\colon[m]\to[n]$ with $-1\leq m\lt n$. This time we keep the empty face and omit the full face.

Keeping only injections gives the poset of proper subsets ordered by reverse inclusion. Its inclusion has a right adjoint $f\mapsto\operatorname{im}f$. Indeed, an arrow from a face $S$ to $f$ in the indexing category is a factorisation of $f$ through $S\hookrightarrow[n]$. There is a unique such factorisation exactly when $\operatorname{im}f\subseteq S$. The inclusion is therefore coinitial. The right Kan extension condition says that the cube is cartesian, so {{< thmref "lem-cube" >}} finishes the proof.
{{< /proof >}}

## Recovering a simplicial object from its filtration {#Stable-DK}

### Skeleta and graded pieces {#preliminaries-the-skeletal-filtration}

First let us relate $F_n X$ to the usual skeleton. Left Kan extension along $\Delta_{\le n}^{\mathrm{op}}\hookrightarrow\Delta^{\mathrm{op}}$ gives $\operatorname{sk}_n X$. By its universal property, a map from $\operatorname{sk}_n X$ to a constant diagram amounts to a cocone on the first $n+1$ degrees of $X$. Hence
\[
    |\operatorname{sk}_n X|\simeq F_n X.
\]

<span id="the-geometric-intuition"></span>For a simplicial set, the following pushout attaches one copy of the $n$-simplex for each non-degenerate $n$-simplex.

{{< tikzcd width="306" alt="Attaching non-degenerate simplices along their boundaries produces the next skeleton" >}}
    \coprod \partial \Delta^n \ar[r] \ar[dr,phantom,pos = 0.8,"\ulcorner"] \ar[d] & \operatorname{sk}_{n-1} X \ar[d] \\
    \coprod \Delta^n \ar[r] & \operatorname{sk}_n X.

{{< /tikzcd >}}

In a stable category let $L_n X$ be the latching object, the colimit of the $X_r$ indexed by proper surjections $[n]\twoheadrightarrow[r]$, with maps given by degeneracies. Removing this contribution gives
\[
    \mathrm{gr}_n F X\simeq\cofib(L_n X\to X_n)[n].
\]
This explains the shift in {{< thmref "main-3" >}}. The $n$th layer suspends the normalised term $n$ times. After shifting back, the differentials agree with those of classical normalisation {{< cite HA "Rem. 1.2.4.3" >}}.

{{< proof title="The suspension in the graded piece" >}}
Take the pointwise cofibre of $\operatorname{sk}_{n-1}X\to X$ through degree $n$, with $\operatorname{sk}_{-1}X=0$. It vanishes below $n$ and is $B=\cofib(L_n X\to X_n)$ in degree $n$. Its colimit is $\mathrm{gr}_n F X$. By {{< thmref "lem-coinitial" >}} we can compute it on the non-empty faces. Put zero at the empty face. Only the initial vertex $B$ of this cube can be non-zero. Taking cofibres one direction at a time gives $B[n+1]$. On the other hand the total cofibre is $\cofib(\mathrm{gr}_n F X\to 0)$, namely $(\mathrm{gr}_n F X)[1]$. Cancel one suspension.
{{< /proof >}}

### Reconstruction one column at a time {#step-1-building-the-bridge-categories}

Given $F_0\to F_1\to\cdots$, put $X_0=F_0$. Suppose we have constructed $X_0,\ldots,X_{n-1}$ with their augmentation to $F_{n-1}$. Compose that augmentation with $F_{n-1}\to F_n$. We now have an augmented diagram with target $F_n$, missing just $X_n$. By {{< thmref "lem-Kan-extension" >}}, filling in $X_n$ by right Kan extension forces $F_n$ to be the colimit of the resulting column.

<span id="the-category"></span>To keep track of the faces, degeneracies and all their coherences, put the columns into one diagram. Let $\mathcal J_+$ be the full subcategory of $\mathbb N\times\Delta_+^{\mathrm{op}}$ spanned by $(n,[m])$ with $-1\leq m\leq n$.

{{< tikzcd width="442" alt="Columns zero, one and two run from right to left. The top row consists of augmentation targets" >}}
    \cdots & {(2,[-1])} & {(1,[-1])} & {(0,[-1])} \\
    \cdots & {(2,[0])} & {(1,[0])} & {(0,[0])} \\
    \cdots & {(2,[1])} & {(1,[1])} \\
    \cdots & {(2,[2])}
    \arrow[from=1-2, to=1-1]
    \arrow[from=1-3, to=1-2]
    \arrow[from=1-4, to=1-3]
    \arrow[from=2-2, to=1-2]
    \arrow[from=2-2, to=2-1]
    \arrow[from=2-2, to=3-2]
    \arrow[from=2-3, to=1-3]
    \arrow[from=2-3, to=2-2]
    \arrow[from=2-3, to=3-3]
    \arrow[from=2-4, to=1-4]
    \arrow[from=2-4, to=2-3]
    \arrow[shift left=3, from=3-2, to=2-2]
    \arrow[shift right=3, from=3-2, to=2-2]
    \arrow[from=3-2, to=3-1]
    \arrow[shift right=2, from=3-2, to=4-2]
    \arrow[shift left=2, from=3-2, to=4-2]
    \arrow[shift left=3, from=3-3, to=2-3]
    \arrow[shift right=3, from=3-3, to=2-3]
    \arrow[from=3-3, to=3-2]
    \arrow[shift left=4, from=4-2, to=3-2]
    \arrow[shift right=4, from=4-2, to=3-2]
    \arrow[from=4-2, to=3-2]
    \arrow[from=4-2, to=4-1]

{{< /tikzcd >}}

Read the diagram from right to left. The top row is the given filtration $F_0\to F_1\to F_2\to\cdots$. Every other row repeats the same $X_m$ once it appears. We therefore require the horizontal maps to be equivalences **only outside the augmentation row**.

<span id="the-category--and-the-functor-chain"></span>Delete the augmentation row to obtain $\mathcal J$. Write $\mathcal E$ for the category of $\mathcal J$-diagrams satisfying the horizontal condition, and $\mathcal E_+$ for the category of $\mathcal J_+$-diagrams satisfying that condition in which each column is a colimit cone. We have
\[
    \Fun(\Delta^{\mathrm{op}},\mathcal C)
    \xrightarrow{G}\mathcal E
    \xleftarrow{G'}\mathcal E_+
    \xrightarrow{G''}\Fun(\mathbb N,\mathcal C).
\]
The functor $G$ repeats each $X_m$ across columns, $G'$ forgets the augmentation row, and $G''$ keeps just that row.

### The three equivalences {#step-2-proving-the-equivalences}

<span id="the-functor--is-an-equivalence"></span>**Repeating the terms.** Keep just columns $0$ through $k$. Project onto the last column by sending $(n,[m])$ to $(k,[m])$. The horizontal arrows give a natural transformation from the identity to this projection followed by inclusion. On diagrams in $\mathcal E$ it is a pointwise equivalence. Restricting to the last column and pulling back along the projection therefore recovers the diagram. Taking the limit over $k$ proves that $G$ is an equivalence.

<span id="the-functor--is-an-equivalence-1"></span>**Adding the augmentation row.** At $(n,[-1])$ the left Kan extension along $\mathcal J\hookrightarrow\mathcal J_+$ takes the colimit over the first $n+1$ columns. The inclusion of column $n$ has a left adjoint, the projection just described, so is cofinal. We can compute the colimit on this column alone, where it exists by {{< thmref "lem-coinitial" >}}. Left Kan extension supplies the maps along the augmentation row as well. Hence $G'$ is an equivalence.

<span id="the-functor--is-an-equivalence-2"></span>**Reconstructing from the augmentation row.** This is the column-by-column construction above. We still have to see why there are no additional choices of coherence.

{{< proof title="The universal property of the reconstruction" >}}
Keep the entire augmentation row and columns $0$ through $k-1$. When we add column $k$, its target $F_k$ is already given. First insert $(k,[s])$ for $0\leq s\lt k$. Among the arrows into this point from the old diagram there is a terminal object
\[
    (k-1,[s])\longrightarrow(k,[s]).
\]
Requiring these horizontal arrows to be equivalences is precisely the left Kan extension condition. This composes the old augmentation with $F_{k-1}\to F_k$. No colimit condition has yet been imposed on $F_k$.

Now insert $(k,[k])$. Arrows out of it can reach lower degrees in the same column and augmentation targets in later columns. Each arrow of the latter kind factors through $(k,[-1])$, so for the right Kan extension we need only the current column. By {{< thmref "lem-Kan-extension" >}}, being right Kan extended here is exactly the condition that $F_k$ be the colimit of this column. For $k=0$ the first step is empty and the second gives $X_0\simeq F_0$.

Both extensions are along fully faithful inclusions, so restriction gives their inverse on the categories of Kan extensions. This accounts for maps between diagrams too {{< cite HTT "Prop. 4.3.2.15" >}}. Passing to the limit over the columns proves that $G''$ is an equivalence.
{{< /proof >}}

<span id="alternative-perspective-on"></span>We can also read the first equivalence as a localisation. Inverting the horizontal arrows of $\mathcal J$ takes the colimit of the truncations $\Delta_{\le k}^{\mathrm{op}}$ along the inclusions, giving $\Delta^{\mathrm{op}}$. Following $G$, $(G')^{-1}$ and $G''$ now gives exactly $F_n X$ in degree $n$. This proves {{< thmref "thm-stable-DK" >}}.

## Descent and comonadicity {#chap:application}

From now on let $\mathcal C$ be a presentable stable symmetric monoidal category with unit $\mathbf 1$, and suppose the tensor product preserves colimits separately in each variable. Fix a commutative algebra $A\in\mathrm{CAlg}(\mathcal C)$. Extension of scalars is left adjoint to the forgetful functor.

{{< tikzcd width="220" alt="The left adjoint tensors with A and the right adjoint forgets the module structure" >}}
    {\mathcal{C}} \ar[r,shift left=3,"-\otimes A"]\ar[r,phantom,"\bot"] & \mathsf{Mod}_A(\mathcal{C}) \ar[l,shift left=3,"\operatorname{Forget}"]

{{< /tikzcd >}}

### Two reconstruction problems {#the-descent-problem}

Write $L$ for the left adjoint and $U$ for the right adjoint. Given $M\in\mathcal C$, we know $M\otimes A$ and the compatibility data over the tensor powers of $A$. They form an augmented cosimplicial object
\[
    M\longrightarrow C^\bullet_A(M),
    \qquad C^q_A(M)=M\otimes A^{\otimes(q+1)}.
\]
Cofaces insert the unit and codegeneracies multiply adjacent copies of $A$. This is the cobar construction with coefficients in $M$. Can we recover $M$ by totalising it?

There is also a question in the other direction. Suppose we are handed an $A$-module with descent data, that is, a coalgebra for $LU$. Does it come from some $M$? To recover both objects and maps we want the comparison functor
\[
    \mathcal C\longrightarrow
      \operatorname{CoAlg}_{LU}(\mathrm{Mod}_A(\mathcal C))
\]
to be an equivalence. This is what it means for $L$ to be comonadic. Here is a condition that will let us answer both questions.

### Descendable algebras {#descendable-algebras}

{{< definition id="def-descendable" title="Descendability" >}}
The thick tensor ideal $\langle A\rangle$ is the smallest full subcategory containing $A$ and closed under finite limits, finite colimits, retracts and tensoring with arbitrary objects. We call $A$ descendable if $\mathbf 1\in\langle A\rangle$ {{< cite Mathew "Def. 3.18" >}}.
{{< /definition >}}

The definition uses only finite constructions, whereas totalisation is an infinite limit. Let us turn the question around. At stage $n$, what is the fibre of the map from $M$ to $\mathrm{Tot}_n C^\bullet_A(M)$?

### The cobar construction and the Adams tower {#key-tool-stable-doldkan}

At stage zero we have just $M\to M\otimes A$. Write $\rho\colon I\to\mathbf 1$ for the fibre of the unit map $\mathbf 1\to A$. Exactness of the tensor product in each variable gives the fibre $M\otimes I$ at this stage. What about stage one? In the dual of the opening square the top left corner would be $\mathrm{Tot}_1 C^\bullet_A(M)$. Put $M$ there instead and see what the difference is. In the square write $C^0=M\otimes A$ and $C^1=M\otimes A^{\otimes2}$.
\[
    \begin{CD}
    M @>>> C^0\\
    @VVV @VV{d^1}V\\
    C^0 @>{d^0}>> C^1 .
    \end{CD}
\]
The coface $d^0$ inserts the unit before the existing copy of $A$, and $d^1$ inserts it after. By {{< thmref "lem-coinitial" >}}, the pullback of the three vertices other than the top left is $\mathrm{Tot}_1 C^\bullet_A(M)$. We are therefore looking for the total fibre of the square. Taking horizontal fibres gives $M\otimes I\to M\otimes I\otimes A$. Taking the fibre once more gives $M\otimes I^{\otimes2}$.

{{< construction id="main-11" title="The Adams tower" >}}
Start with $T_0(M)=M$ and iterate the same operation
\[
    T_{s+1}(M)=\operatorname{fib}
        \bigl(T_s(M)\to T_s(M)\otimes A\bigr).
\]
The resulting inverse tower is the $A$-Adams tower of $M$ {{< cite MNN "Constr. 2.2" >}}.
{{< /construction >}}

{{< remark id="rmk-adams" title="The transition maps" >}}
By exactness, $T_s(M)\simeq M\otimes I^{\otimes s}$. To pass from stage $s+1$ to stage $s$, apply $\rho$ to the last copy of $I$. The composite all the way down to $M$ is therefore
\[
    \rho_M^{(s)}=\mathrm{id}_M\otimes\rho^{\otimes s}
       \colon M\otimes I^{\otimes s}\to M.
\]
{{< /remark >}}

{{< theorem id="thm-translate" title="The fibre of partial totalisation" >}}
For each $n\geq0$ there is a fibre sequence compatible with the transition maps of the towers
\[
    T_{n+1}(M)\xrightarrow{\rho_M^{(n+1)}} M
       \longrightarrow\mathrm{Tot}_n C^\bullet_A(M).
\]
The tower on the right is the stable Dold–Kan image of the cobar construction. Its $n$th term is the cofibre of $\rho_M^{(n+1)}$. On the left we have the Adams tower with $T_0(M)$ removed {{< cite MNN "Prop. 2.14" >}}.
{{< /theorem >}}

{{< proof >}}
For each $S\subseteq[n]$, put $A$ in the positions indexed by $S$ and $\mathbf 1$ in the other positions, then tensor with $M$. This gives an $(n+1)$-cube
\[
    D(S)=M\otimes A^{\otimes |S|}.
\]
At the empty set we have $M$. Removing it leaves exactly the restriction of $C^\bullet_A(M)$ along $u_n$, so the limit is $\mathrm{Tot}_n C^\bullet_A(M)$. Taking the fibre in one direction replaces the corresponding unit map by $I$. Doing so in all $n+1$ directions gives $M\otimes I^{\otimes(n+1)}$, with map $\rho_M^{(n+1)}$ to the initial vertex.

Restriction to the face omitting the last position takes partial totalisation from stage $n$ to stage $n-1$. The induced map of total fibres applies $\rho$ to the last factor.
{{< /proof >}}

**A convergent example.** Fix a prime $p$ and let $R=\mathbb Z_p$ be the ring of $p$-adic integers. Take $A=\mathbb F_p$ in $\mathsf D(R)$. The fibre sequence $R\xrightarrow{p}R\to A$ identifies $I$ with $R$ and $\rho$ with multiplication by $p$. Thus
\[
    \mathrm{Tot}_n C^\bullet_A(R)
       \simeq \cofib(R\xrightarrow{p^{n+1}}R)
       \simeq R/p^{n+1}.
\]
The transition maps are the quotient surjections, so the inverse limit does recover $R$. But replace $R$ by its fraction field $\mathbb Q_p$ as coefficient object. Multiplication by $p$ is now invertible, so every partial totalisation is zero. A test on the unit alone misses $\mathbb Q_p$.

### Nilpotence of the Adams tower {#from-descendability-to-nilpotence}

In the example, every finite tensor power of $\rho$ is multiplication by a power of $p$, and none is zero. What changes if a finite composite is already nullhomotopic?

{{< theorem id="main-13" title="Descendability and nilpotence" >}}
The algebra $A$ is descendable if and only if, for some $N\geq1$, the map
\[
    \rho^{\otimes N}\colon I^{\otimes N}\longrightarrow\mathbf 1
\]
is nullhomotopic. Equivalently, all the composites $T_{s+N}(M)\to T_s(M)$ are nullhomotopic, with the same $N$ for every $M$ and $s\geq0$.
{{< /theorem >}}

First take $M=A$. In the fibre sequence
\[
    A\otimes I\xrightarrow{\mathrm{id}\otimes\rho} A
        \xrightarrow{\mathrm{id}\otimes\eta} A\otimes A,
\]
where $\eta$ is the unit, multiplication is a left inverse to the second arrow. Hence the first arrow is nullhomotopic {{< cite MNN "Prop. 2.5" >}}. The fibre itself may be quite large. For $R=\mathbb Z_p$ and $A=\mathbb F_p$ we had $A\otimes_R I\simeq A$, and the arrow from it to $A$ was multiplication by $p$, hence zero.

{{< proof title="Exponents and cofibre sequences" >}}
Let $\mathcal N$ be the full subcategory of objects $M$ for which some $\rho_M^{(s)}$ is nullhomotopic. It contains $A$ and is closed under shifts, retracts and tensoring with arbitrary objects. Consider a cofibre sequence $X\to Y\to Z$ and suppose $X$ and $Z$ have exponents $a$ and $b$.

By naturality the composite $Y\otimes I^{\otimes b}\to Y\to Z$ is nullhomotopic, so $\rho_Y^{(b)}$ factors through $X$ in the homotopy category. Choose a lift $h\colon Y\otimes I^{\otimes b}\to X$. Go back another $a$ steps. Naturality gives
\[
    h\circ \rho_{Y\otimes I^{\otimes b}}^{(a)}
      =\rho_X^{(a)}\circ(h\otimes\mathrm{id}_{I^{\otimes a}})=0.
\]
Thus $a+b$ is an exponent for $Y$, making $\mathcal N$ a thick tensor ideal. If $A$ is descendable, take $M=\mathbf 1$ to obtain $N$. Tensoring with $M\otimes I^{\otimes s}$ shows that the same $N$ works at every stage.

Conversely, if $\rho^{\otimes N}$ is nullhomotopic, $\mathbf 1$ is a retract of its cofibre. By {{< thmref "thm-translate" >}} this cofibre is $\mathrm{Tot}_{N-1}C^\bullet_A(\mathbf 1)$. Computing over non-empty faces expresses it as a finite limit of copies of $A,A^{\otimes2},\ldots,A^{\otimes N}$, so it belongs to $\langle A\rangle$. Taking the retract gives $\mathbf 1\in\langle A\rangle$.
{{< /proof >}}

This answers the first reconstruction question. If $A$ is descendable, pass to the terms in degrees $0,N,2N,\ldots$ of the Adams tower. This leaves the limit unchanged and makes all the transition maps nullhomotopic, so the limit is zero. Indeed, the limit is the fibre of $\mathrm{id}-\mathrm{shift}$ on the product of the terms, and here the shift is nullhomotopic. Taking limits in the fibre sequence of {{< thmref "thm-translate" >}} gives
\[
    M\xrightarrow{\sim}\mathrm{Tot}\,C^\bullet_A(M).
\]

### Nilpotent thickenings {#geometric-interpretation-nilpotent-thickening}

How does this relate to nilpotent ideals in commutative algebra? Let $R$ be an ordinary commutative ring, $J$ an ideal and $A=R/J$. In $\mathsf D(R)$ the map $\rho$ is the inclusion $J\hookrightarrow R$. If $J^N=0$, the map
\[
    \underbrace{J\otimes_R^{\mathbf L}\cdots\otimes_R^{\mathbf L}J}_{N}\longrightarrow R
\]
is nullhomotopic. Its source is connective and its target is concentrated in degree zero, so the map is determined by its effect on zeroth homology, namely multiplication of $N$ elements of $J$. Thus a nilpotent thickening $\Spec(R/J)\hookrightarrow\Spec R$ gives an example of descendability.

There are many other examples. The diagonal $k\to k\times k$ has a left inverse, so $N=1$ suffices. Geometrically this is a map from two points to one, which cannot be a nilpotent thickening.

### Comonadicity {#the-main-result-descendable-barrbeck}

So far we have started with a known $M$. What remains to be checked if we start with arbitrary descent data?

{{< theorem id="thm-descendable" title="Barr–Beck for descendable algebras" >}}
If $A$ is descendable, extension of scalars $L\colon\mathcal C\to\mathrm{Mod}_A(\mathcal C)$ is comonadic {{< cite Mathew "Prop. 3.22" >}}.
{{< /theorem >}}

By the dual of the Barr–Beck theorem {{< cite HA "Thm. 4.7.3.5" >}}, $L$ must detect equivalences and preserve totalisations of all cosimplicial objects that become split after applying $L$. This second condition ranges over every such $X^\bullet$. Computing the cobar construction alone does not verify it.

{{< proof >}}
Suppose $M\otimes A=0$. The objects $B$ for which $M\otimes B=0$ form a thick tensor ideal containing $A$. Taking $B=\mathbf 1$ gives $M=0$. Apply this to the cofibre of a map to see that $L$ detects equivalences.

Fix $X^\bullet$ such that $LX^\bullet$ is split, meaning that it admits a split augmentation with extra codegeneracies. We want to move $A$ through the totalisation. Insert a further factor $B$ and consider the comparison
\[
    A\otimes\mathrm{Tot}(B\otimes X^\bullet)
       \longrightarrow\mathrm{Tot}(A\otimes B\otimes X^\bullet).
\]
If $B=A\otimes Z$, then $B\otimes X^\bullet$ is already split. A split augmented cosimplicial object has its augmentation object as limit, and every functor preserves this limit. Hence the comparison is an equivalence.

Both sides are exact in $B$. The objects for which the comparison is an equivalence are therefore closed under finite limits, finite colimits and retracts. They include every $A\otimes Z$, hence all of $\langle A\rangle$. Taking $B=\mathbf 1$ gives the desired comparison, since the forgetful functor $U$ creates limits and detects equivalences.
{{< /proof >}}

We never had to assume that $A\otimes-$ preserves arbitrary infinite limits. The extra variable $B$ lets us start where preservation is automatic, at $B=A\otimes Z$, and get back to $B=\mathbf 1$ by finite constructions.

## Acknowledgements {#acknowledgements}

I thank [Marc Hoyois](https://hoyois.app.uni-regensburg.de/index.html) for the opportunity to speak at the Goodwillie Calculus Seminar. I am especially grateful to [Yuchen Wu](https://sites.google.com/view/yuchen-wu/research) for the idea of proving {{< thmref "lem-coinitial" >}} directly with posets. Gemini helped with the English of the original notes.

## References {#references}

<ul class="refs">
<li id="ref-HA"><strong>Jacob Lurie</strong>. <em>Higher Algebra</em> (2017). <a href="https://www.math.ias.edu/~lurie/papers/HA.pdf#page=66">§1.2.4</a>, <a href="https://www.math.ias.edu/~lurie/papers/HA.pdf#page=685">§4.7.3</a>.</li>
<li id="ref-HTT"><strong>Jacob Lurie</strong>. <em>Higher Topos Theory</em>. Annals of Mathematics Studies 170, Princeton University Press (2009). <a href="https://www.math.ias.edu/~lurie/papers/HTT.pdf">PDF</a>.</li>
<li id="ref-MNN"><span id="ref-Mathew_2017"></span><strong>Akhil Mathew, Niko Naumann and Justin Noel</strong>. <em>Nilpotence and descent in equivariant stable homotopy theory</em>. Adv. Math. <strong>305</strong> (2017), 994–1084. <a href="https://arxiv.org/abs/1507.06869">arXiv:1507.06869</a>.</li>
<li id="ref-Mathew"><span id="ref-mathew2016galoisgroupstablehomotopy"></span><strong>Akhil Mathew</strong>. <em>The Galois group of a stable homotopy theory</em>. Adv. Math. <strong>291</strong> (2016), 403–541. <a href="https://arxiv.org/abs/1404.2156">arXiv:1404.2156</a>.</li>
</ul>

See also [§9.2.1 of my notes on spectra (in Chinese)](/papers/notes/spectra-basic-ideas.pdf#page=141). Further references from the original talk follow.

<ul class="refs">
<li id="ref-kerodon"><strong>Jacob Lurie</strong>. <a href="https://kerodon.net"><em>Kerodon</em></a>.</li>
<li id="ref-haine2025fullyfaithfulfunctorspushouts"><strong>Peter J. Haine, Maxime Ramzi and Jan Steinebrunner</strong>. <em>Fully faithful functors and pushouts of ∞-categories</em> (2025). <a href="https://arxiv.org/abs/2503.03916">arXiv:2503.03916</a>.</li>
<li id="ref-heyer20246functorformalismssmoothrepresentations"><strong>Claudius Heyer and Lucas Mann</strong>. <em>6-Functor Formalisms and Smooth Representations</em> (2024). <a href="https://arxiv.org/abs/2410.13038">arXiv:2410.13038</a>.</li>
</ul>

[^1]: We use homological indexing, with $\partial\colon C_n\to C_{n-1}$. Non-negative means $C_n=0$ for $n\lt 0$.
