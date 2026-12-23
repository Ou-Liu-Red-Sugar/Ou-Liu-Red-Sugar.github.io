---
title: "Basic Concepts in Higher Algebra"
slug: basic-concepts-on-higher-algebra
date: 2025-09-22
lastmod: 2026-12-17
isCJKLanguage: false
math: true
draft: false
description: "Starting from concrete matrix multiplication and its action on vectors, we unify associative and commutative operations via algebraic patterns and the Segal condition, introduce operads, and build monoidal categories, algebras and modules through cocartesian fibrations and sections."
tags: [Algebraic Pattern, Operad, Higher Algebra, Monoidal Category]
categories: [Mathematics]
weight: 20
ShowToc: true
TocOpen: false
comments: true
aliases: ["/notes/basic-concepts-on-higher-algebra/"]
---

Take three $2\times 2$ matrices and a column vector:
\[
    a=\begin{pmatrix}1&1\\0&1\end{pmatrix},\quad
    b=\begin{pmatrix}1&0\\1&1\end{pmatrix},\quad
    c=\begin{pmatrix}1&0\\2&1\end{pmatrix},\quad
    m=\begin{pmatrix}1\\2\end{pmatrix}.
\]
In each of $abc$ and $abm$, we get the same result whether we start with the first two factors or the last two.
\[
    \begin{aligned}
        (ab)c&=a(bc)=\begin{pmatrix}4&1\\3&1\end{pmatrix},\\[4pt]
        (ab)m&=a(bm)=\begin{pmatrix}4\\3\end{pmatrix}.
    \end{aligned}
\]
Replacing $c$ by its first column $m$ leaves us with just the first column of the product. Yet in the second line $ab$ multiplies two matrices, while $bm$ applies a matrix to a vector. Why do these two operations fit together in the same associativity law?

## Two associativity laws {#algebraic-pattern}

Put matrices $a,b$ on the first two edges. The last edge can carry a matrix $c$ or a vector $m$. Choose a cut vertex, evaluate each block, then combine the results.

{{< ha-figure "cuts" >}}

Selecting $0,2,3$ (a monotone map $[2]\to[3]$) and then keeping only the two endpoints ($[1]\to[2]$) yields $0,3$; starting with $0,1,3$ produces the exact same composite. Associativity thus becomes composition of vertex selections. <span id="main-6"></span>In general, write $[n]=\{0,\ldots,n\}$. A monotone map $\theta\colon[r]\to[n]$ marks $r+1$ cut points along the $n$ edges, and multiplying the edges between successive cuts turns $n$ inputs into $r$ outputs, running naturally in the direction opposite to $\theta$. In a category $\mathcal C$ with finite products, we therefore consider a simplicial object
\[
    X\colon\mathbb{\Delta}^{\mathrm{op}}\longrightarrow\mathcal C,
    \qquad X_n=X([n]),
\]
<span id="ex-assoc"></span>where $\mathbb{\Delta}$ is the simplex category of finite non-empty linearly ordered sets and monotone maps. Set $A=X_1$ (the set of square matrices in our example). To identify $X_n$ with a string of $n$ inputs, we require restriction to the $n$ consecutive edges to induce an equivalence
\[
    X_n\xrightarrow{\;\sim\;} A^n.
\]
This is the **{{< wiki "segal-condition" "Segal condition" >}}** for the associative pattern $\mathsf{Assoc}=\mathbb{\Delta}^{\mathrm{op}}$. For $n=2$ there are three order-preserving injections $[1]\to[2]$. Selecting $0,1$ picks out $a$ from the pair $(a,b)$, and selecting $1,2$ picks out $b$. Selecting the endpoints $0,2$ combines the edges into one, giving multiplication $A^2\simeq X_2\to X_1$, which sends $(a,b)$ to $ab$. For $n=0$ the empty product gives $X_0\simeq\ast$ and the degeneracy $X_0\to X_1$ supplies the unit, just as selecting vertex $0$ twice inserts the identity matrix in the empty block above.

In sets, the two ways of bracketing three inputs correspond to the same monotone map $[1]\to[3]$, so functoriality yields the strict equality $(ab)c=a(bc)$ and recovers monoids. Replacing sets by **anima** (spaces; see [Animation: From Product-Preserving Presheaves to Animated Rings](/en/notes/animation-and-animated-rings/#animation-and-cocompletions)) produces a path relating the two composites; the five ways of bracketing four inputs form a pentagon, and the simplicial object also encodes a higher homotopy between the two paths around it from $((ab)c)d$ to $a(b(cd))$. Throughout the remainder of this note, categories are $\infty$-categories unless stated otherwise.

### An action on the last entry {#main-12}

The cut diagram above temporarily placed the vector $m$ on the final edge of $[3]$ for direct comparison with $c$. In the simplicial formulation, since a vector can only appear at the far right of the product, we instead place it at the final vertex of $[2]$ while keeping matrices on the edges (the coloured-operad section below unifies both encodings):
\[
    0\xrightarrow{a}1\xrightarrow{b}\underset{m}{2}.
\]
<span id="main-18"></span>Starting from $(a,b,m)$, selecting $0,2$ combines the two edges and leaves $m$ untouched, whereas selecting $0,1$ moves the endpoint to $1$ so that the trailing edge $b$ acts on $m$. Finishing in both cases by selecting vertex $0$ yields
\[
    \begin{aligned}
        (ab,m)&\longmapsto(ab)m,\\
        (a,bm)&\longmapsto a(bm).
    \end{aligned}
\]
The two composites agree, reducing the second opening equation to functoriality as well. Write $Y_n$ for $n$-edge strings decorated with a final vector; forgetting the final entry gives a map of simplicial objects $Y_\bullet\to X_\bullet$. Setting $M=Y_0$ (the set of vectors) and extracting both the string of matrices and the final vertex gives the Segal condition for a left module:
\[
    Y_n\xrightarrow{\;\sim\;}X_n\times M
        \simeq A^n\times M.
\]
In particular, $Y_1$ has two vertex maps: selecting the final vertex $1$ yields the projection $(a,m)\mapsto m$, while selecting the initial vertex $0$ yields the left action $(a,m)\mapsto am$.

<details class="ha-aside" id="block-formula">
<summary>The block formula and empty products</summary>

Given $\theta\colon[r]\to[n]$, set $t_j=\theta(j)$. For $1\leq j\leq r$, the edges in block $j$ and their product are
\[
    \begin{aligned}
        I_j&=\{i\mid t_{j-1}\lt i\leq t_j\},\\
        b_j&=\prod_{i\in I_j}^{\longrightarrow} a_i,
    \end{aligned}
\]
multiplied in increasing order. The output of $X(\theta^{\mathrm{op}})$ is $(b_1,\ldots,b_r)$, and $Y(\theta^{\mathrm{op}})$ appends the final entry $(a_{t_r+1}\cdots a_n)m$. The first $t_0$ edges go unused; coincident cuts give an empty block with product $1$; if no edges remain at the end, the final entry stays $m$.

Conversely, a monoid acting on a set defines via these formulas both $X_\bullet$ and $Y_\bullet$ together with the forgetful map $Y_\bullet\to X_\bullet$. Merging smaller blocks gives the same products and action as taking the larger blocks directly, verifying composition, while repeating a vertex inserts the unit. In sets, these two Segal conditions therefore characterise monoids and monoids equipped with a left action.

</details>

## Algebraic patterns and the Segal condition {#segal-object}

Looking back at both calculations, every map combines two basic actions: **inert** maps select which inputs to keep without operating on them, whereas **active** maps discard no inputs and feed all of them into the operations (possibly inserting empty-product units). In $\mathbb{\Delta}^{\mathrm{op}}$, selecting a consecutive interval is inert and multiplying the whole string in blocks is active; any arrow $\theta^{\mathrm{op}}\colon[n]\to[r]$ (for $\theta\colon[r]\to[n]$ in $\mathbb{\Delta}$) factors uniquely as an inert map followed by an active map, by first restricting to the interval from $\theta(0)$ to $\theta(r)$ and then multiplying in blocks within it.

{{< definition id="main-1" title="Algebraic patterns and Segal objects" >}}
An **algebraic pattern** is a category $\mathcal P$ equipped with an inert–active factorisation system $(\mathcal P^{\mathrm{int}},\mathcal P^{\mathrm{act}})$ and a full subcategory $\mathcal P^{\mathrm{el}}$ of $\mathcal P^{\mathrm{int}}$, whose objects are called **elementary**.

<span id="main-13"></span>Write $I_P$ for the category of inert maps from $P$ to elementary objects. A functor $X\colon\mathcal P\to\mathcal C$ is a **Segal $\mathcal P$-object** if the maps $X(\rho)$ exhibit a limit cone for every $P\in\mathcal P$:
\[
    X(P)\xrightarrow{\;\sim\;}
        \lim_{(\rho\colon P\to E)\in I_P}X(E).
\]
{{< /definition >}}

<details class="ha-aside" id="pattern-conventions">
<summary>Uniqueness and elementary objects</summary>

Both classes in the factorisation system contain all equivalences and are closed under composition (forming wide subcategories). Every map factors as an inert map followed by an active map, with a contractible space of such factorisations. Unlike in a [weak factorisation system](/en/notes/synthetic-category-theory-and-type-theory/#path-induction), both factorisations and lifts here are unique up to contractible choice. A map of patterns is a functor preserving both classes and the elementary objects.

Between elementary objects we retain only inert maps, so
\[
    I_P=\mathcal P^{\mathrm{el}}_{P/}
      =\mathcal P^{\mathrm{int}}_{P/}
          \times_{\mathcal P^{\mathrm{int}}}\mathcal P^{\mathrm{el}}.
\]
We call $\mathcal C$ **$\mathcal P$-complete** if it admits all limits indexed by the categories $I_P$. <span id="main-2"></span>The category $\mathsf{AlgPatt}$ of essentially small algebraic patterns has small limits and filtered colimits, preserved by the forgetful functor $\mathsf{AlgPatt}\to\mathsf{Cat}_\infty$. {{< cite CH21 "§2, Corollary 5.5" >}}

<span id="main-3"></span>The terminal pattern $\mathsf{Triv}$ has one object, which is elementary, and only its identity. <span id="main-14"></span>A Segal object for it is an arbitrary object of $\mathcal C$. <span id="main-4"></span>The initial pattern is the empty pattern $\varnothing$, with only the empty diagram.

</details>

For $\mathsf{Assoc}$ the sole elementary object is $[1]$. The left module pattern $\mathsf{LM}=\mathbb{\Delta}^{\mathrm{op}}\times[1]$ has two kinds of strings—unmarked strings $U_n=([n],1)$ and marked strings $V_n=([n],0)$—where the factor $[1]$ encodes the forgetful arrow $V_n\to U_n$ discarding the vector and keeping the string of matrices. There are two elementary objects, $U_1$ (giving $A$) and $V_0$ (giving $M$); from $V_n$, inert maps extract the $n$ edges and the final entry, yielding the limit $A^n\times M$. Treating the final entry of $V_n$ as an additional edge (sending $V_n\mapsto[n+1]$ and $U_n\mapsto[n]$) defines a map of patterns $\mathsf{LM}\to\mathsf{Assoc}$—preserving inert maps, active maps and elementary objects—which we will use below to construct left modules in a monoidal category.

<details class="ha-aside" id="lm-maps">
<summary>Maps in the associative and left module patterns</summary>

Write $\theta\colon[r]\to[n]$ for a map in $\mathbb{\Delta}$. In $\mathsf{Assoc}$, $\theta^{\mathrm{op}}$ is inert precisely when $\theta(j)=s+j$, and active precisely when $\theta(0)=0$ and $\theta(r)=n$. The same rule applies to $U_n\to U_r$ in $\mathsf{LM}$, leaving two other kinds of arrows.

- A map $V_n\to V_r$ is inert precisely when it selects a consecutive interval ending at $n$; it is active precisely when $\theta(0)=0$, since any remaining edges at the end can act on the vector.
- A map $V_n\to U_r$ forgets the vector and then applies $\theta$; it is inert precisely for an interval inclusion, and no such map is active.

Equivalently, treat the final entry of $V_n$ as an extra edge by extending $\theta$ to $[r+1]\to[n+1]$ sending $r+1$ to $n+1$, with forgetting the final entry corresponding to selecting the first $n$ edges. The resulting functor $\mathsf{LM}\to\mathsf{Assoc}$ comes from the natural transformation from $[n]\mapsto[n]\star[0]$ to the identity on $\mathbb{\Delta}^{\mathrm{op}}$. {{< cite HA "§4.2.2" >}}

</details>

### The order of the inputs {#commutative-pattern}

Consecutive intervals cannot multiply $a$ and $c$ while leaving $b$ aside. To allow arbitrary groupings, record instead which output receives each input and adjoin a basepoint $0$ for unused inputs; this replaces $\mathbb{\Delta}^{\mathrm{op}}$ by the category $\mathsf{Fin}_*$ of finite pointed sets. Write $\langle n\rangle=\{0,1,\ldots,n\}$: a pointed map $f$ is inert if every non-zero element of the target has exactly one preimage, and active if no input is discarded, i.e. $f^{-1}(0)=\{0\}$. Taking $\langle1\rangle$ as the sole elementary object gives the **commutative pattern** $\mathsf{Comm}$.

<span id="ex-comm"></span>The Segal condition again yields $X(\langle n\rangle)\simeq A^n$ with $A=X(\langle1\rangle)$, now supplemented by permutations of inputs. Let $\tau$ swap two inputs and let $\nabla$ send both to $1$; from $\nabla\tau=\nabla$ we obtain
\[
    \mu\circ X(\tau)\simeq\mu,
    \qquad \mu=X(\nabla),
\]
forcing multiplication to be commutative—which already fails for our opening matrices $ab\ne ba$. For a commutative monoid in sets, applying any $f$ simply multiplies the inputs in the fibre over each non-zero output.

<span id="main-23"></span>Each choice of cuts $\theta\colon[r]\to[n]$ determines a pointed map $\langle n\rangle\to\langle r\rangle$ sending edge $i$ to the block containing it, or to $0$ if unused, yielding the pattern morphism
\[
    \operatorname{Cut}\colon\mathsf{Assoc}\longrightarrow\mathsf{Comm}.
\]
<span id="main-25"></span>It sends selection of edge $i$ to the projection $\rho_i$ retaining only input $i$. In general, a **cartesian pattern** is an algebraic pattern equipped with a morphism $|-|\colon\mathcal P\to\mathsf{Comm}$ inducing an equivalence $I_P\simeq I_{|P|}$ for every $P$. In that case $I_P$ is discrete and the Segal limit reduces to a finite product. {{< cite CH22 "§2" >}}

<details class="ha-aside" id="more-patterns">
<summary>Truncation, non-unital and iterated patterns</summary>

<span id="main-7"></span>Restricting to $[0],\ldots,[n]$ gives the $\mathbb A_n$ pattern ($n\geq1$). The intermediate interval in the factorisation of $\theta^{\mathrm{op}}$ has length $\theta(r)-\theta(0)$, at most the original length, so factorisations remain inside this subcategory; allowing all lengths recovers $\mathbb A_\infty=\mathsf{Assoc}$.

<span id="main-8"></span>Keeping $[1],\ldots,[n]$ and requiring $\theta$ to be strictly increasing rules out empty blocks and defines the non-unital pattern $\mathbb A_n^{\mathrm{nu}}$, still with elementary object $[1]$; by convention $\mathbb A_0^{\mathrm{nu}}=\varnothing$.

<span id="main-9"></span>Replacing a string of inputs by a $k$-dimensional array cut in each direction gives the pattern $(\mathbb{\Delta}^{\mathrm{op}})^k$ with elementary object $([1],\ldots,[1])$. Applying $\operatorname{Cut}$ coordinatewise and forming the smash product of pointed sets (collapsing all tuples with a zero coordinate to the basepoint) indexes the cells. Its Segal objects are $k$-fold iterated associative monoids, providing a model for $\mathbb E_k$-monoids by Dunn–Lurie additivity. {{< cite CH22 "Example 3.3" >}}

</details>

<details class="ha-aside" id="module-patterns">
<summary>Modules over commutative algebras and bimodules</summary>

<span id="main-10"></span>Modules over a commutative algebra use $\mathsf{CM}=(\mathsf{Fin}_*)_{\langle1\rangle/}$. An object is a pointed set $\langle n\rangle$ with a marked element $i$, maps preserve the mark, and inert and active maps are detected by the underlying pointed map. The two elementary objects $(\langle1\rangle,0)$ and $(\langle1\rangle,1)$ give $A$ and $M$: <span id="main-17"></span>a mark at $0$ gives $A^n$, whereas otherwise the $i$th factor is replaced by $M$.

If $i\ne0$ and $f(i)=j\ne0$, output $j$ is
\[
    \left(\prod_{t\in f^{-1}(j)\setminus\{i\}}a_t\right)m,
\]
excluding $i$ from the product because that slot holds $m$. If $f(i)=0$, the module element is forgotten, while all other blocks multiply as usual.

<span id="main-11"></span>Bimodules use $\mathsf{BM}=(\mathbb{\Delta}_{/[1]})^{\mathrm{op}}$, with inert and active maps detected in $\mathbb{\Delta}^{\mathrm{op}}$. An object is a string of zeros followed by ones; the three adjacent pairs $00,01,11$ are the elementary objects, carrying $A,M,B$ respectively. For example, the four edges of $00011$ give
\[
    A\times A\times M\times B,
\]
and the block spanning $01$ acts on $M$ from both sides; at $0011$, the two cuts give $(am)b=a(mb)$. {{< cite CH22 "Examples 10.6–10.7" >}}

</details>

## From bilinear maps to operads {#operad-over-an-algebraic-pattern}

Take $A=\operatorname{Mat}_d(k)$ and $M=k^d$ over a field $k$, with $d\geq1$. In sets, writing the matrix action as a map $(a,m)\mapsto am$ on the product causes no difficulty. In the category of $k$-vector spaces, however, the categorical product is the direct sum $A\oplus M$; attempting to view the matrix action as a linear map $\lambda\colon A\times M\to M$ immediately forces
\[
    am=\lambda(a,m)=\lambda(a,0)+\lambda(0,m)=a\cdot 0+0\cdot m=0.
\]
Taking the identity matrix and any non-zero vector $m\in k^d$ gives an immediate contradiction. The matrix action is linear in each variable separately, whereas a linear map out of a direct sum can only add the contributions of the two variables rather than multiply them; expressing it as a single linear map requires the tensor product
\[
    A\otimes_k M\longrightarrow M.
\]
Before choosing a tensor product, can we still speak directly of operations with inputs $A,M$ and output $M$, together with their composition rules? An **{{< wiki "operad" "operad" >}}** separates multi-input operations and their composition from representing input tuples by a tensor product object. {{< cite Cno26 "Chapter 12" >}}

### Colours and operations {#main-20}

To package tuples of colours together with the multi-input operations among them, we assemble a total category over $\mathsf{Fin}_*$. In a symmetric operad $p\colon\mathcal O^\otimes\to\mathsf{Fin}_*$, the objects of the fibre $\mathcal O_1$ over $\langle1\rangle$ are **colours** and its arrows are unary operations; keeping only equivalences yields the space of colours $\mathcal O_1^{\simeq}$. Over $\langle n\rangle$, an object is a tuple of colours $(x_1,\ldots,x_n)$. Writing $\nabla\colon\langle n\rangle\to\langle1\rangle$ for the active map sending every non-zero input to $1$, an operation with inputs $(x_1,\ldots,x_n)$ and output $y$ is an arrow in $\mathcal O^\otimes$ lying over $\nabla$; the space of such arrows is denoted by
\[
    \mathcal O(x_1,\ldots,x_n;y).
\]
For example, taking $k$-vector spaces as colours and multilinear maps as operations, the matrix action is an element of $\mathcal O(A,M;M)$. Multi-input operations can also produce several outputs: consider the active map $f\colon\langle3\rangle\to\langle2\rangle$ sending inputs $1$ and $3$ to output $1$ and input $2$ to output $2$:

{{< ha-figure "outputs" >}}

For the original grouping in the figure, the space of arrows in $\mathcal O^\otimes$ from $(x_1,x_2,x_3)$ to $(y_1,y_2)$ lying over $f$ decomposes as the product
\[
    \mathcal O(x_1,x_3;y_1)
    \times\mathcal O(x_2;y_2).
\]
Composing such an arrow in $\mathcal O^\otimes$ with an arrow $(y_1,y_2)\to z$ over $\langle2\rangle\to\langle1\rangle$ then yields a ternary operation in $\mathcal O(x_1,x_2,x_3;z)$. More generally, over an algebraic pattern $\mathcal P$, a **$\mathcal P$-operad** requires every inert map downstairs to admit lifts from any given source (selecting input components), together with Segal decompositions of both fibres and mapping spaces along elementary projections; the full axioms are recorded below.

<details class="ha-aside" id="main-19">
<summary>Operads over a general pattern</summary>

We adopt the definition of a **weak Segal fibration**. For an algebraic pattern $\mathcal P$, a $\mathcal P$-operad is a functor $p\colon\mathcal O^\otimes\to\mathcal P$ satisfying the following three axioms, where $\mathcal O_P$ denotes the fibre over $P$. {{< cite CH21 "Definition 9.6, Remark 9.7" >}}

1. For every inert map $\rho\colon P\to Q$ in $\mathcal P$ and every object $x\in\mathcal O_P$, there exists a $p$-cocartesian arrow (defined in full in the next section) lifting $\rho$ with source $x$; denote its target by $\rho_!x$.
2. For each $P\in\mathcal P$, transport along elementary projections induces an equivalence of categories
\[
    \mathcal O_P\xrightarrow{\;\sim\;}
        \lim_{(\rho\colon P\to E)\in I_P}\mathcal O_E.
\]
3. Given $u\colon Q\to P$, $y\in\mathcal O_Q$ and $x\in\mathcal O_P$, postcomposition with the elementary projections of the target induces an equivalence of mapping spaces
\[
    \operatorname{Map}^{u}(y,x)
        \xrightarrow{\;\sim\;}
        \lim_{(\rho\colon P\to E)\in I_P}
           \operatorname{Map}^{\rho u}(y,\rho_!x),
\]
where the superscript $u$ denotes the fibre at $u$ of $\operatorname{Map}_{\mathcal O^\otimes}(y,x)\to\operatorname{Map}_{\mathcal P}(Q,P)$. This rewrites the Segal limit condition on mapping spaces over each fixed base arrow $u$.

In the total category $\mathcal O^\otimes$, inert maps are the $p$-cocartesian lifts of inert maps, active maps are all arrows lying over active maps, and elementary objects are all objects lying over elementary objects. Morphisms of $\mathcal P$-operads are functors over $\mathcal P$ preserving inert maps; we write $\mathsf{Op}(\mathcal P)$ for their category.

</details>

<details class="ha-aside" id="main-22">
<summary>Planar operads and symmetrisation</summary>

An operad over $\mathsf{Assoc}$ is called a planar operad. Pullback along $\operatorname{Cut}$ turns a symmetric operad into a planar operad by forgetting the symmetric group actions; its left adjoint is symmetrisation. Starting from the one-colour planar operad with a single operation in each arity, symmetrising yields $n!$ operations of arity $n$, one for each ordering of the inputs. {{< cite HA "§4.1.3" >}} {{< cite BHS24 "Example 4.1.20" >}}

For a general map of patterns $f\colon\mathcal P\to\mathcal Q$, existence of a left adjoint to pullback and equivalence under pullback are governed by two distinct criteria. A pattern morphism $f$ is a strong Segal morphism if each $I_P\to I_{f(P)}$ is coinitial; for the fibrous patterns of Barkan, Haugseng and Steinebrunner, pullback along a strong Segal morphism admits a left adjoint. Over sound base patterns—including $\mathsf{Assoc}$ and $\mathsf{Comm}$—fibrous patterns coincide with the weak Segal fibrations above. {{< cite BHS24 "Example 3.3.18, Proposition 4.1.7, Corollary 4.2.3" >}}

Their comparison theorem guarantees that pullback is an equivalence if, in addition, $\mathcal Q$ is soundly extendable, $f$ induces an equivalence on elementary subcategories, and for every $P$ it induces an equivalence on the cores of the slice categories of active maps into $P$ and $f(P)$. While $\operatorname{Cut}\colon\mathsf{Assoc}\to\mathsf{Comm}$ fails the last condition because of the symmetric groups on the target side, replacing $\mathsf{Comm}$ by the associative symmetric operad $\mathsf{Ass}^\otimes$ (the symmetrisation of the terminal planar operad) satisfies all hypotheses and identifies planar operads with symmetric operads over $\mathsf{Ass}^\otimes$. {{< cite BHS24 "Theorem 5.1.1, Example 5.1.8" >}}

</details>

<details class="ha-aside" id="main-21">
<summary>Generalised operads and the fibre at zero</summary>

<span id="rmk-generalized-operad-pattern"></span>Declaring $\langle0\rangle$ elementary as well yields the pattern $\mathsf{Fin}_*^\natural$. The category $I_{\langle n\rangle}$ then contains, besides the $n$ elementary projections, the map to $\langle0\rangle$ with an arrow to it from each of the $n$ projections, so the fibre for two inputs becomes the fibre product
\[
    \mathcal O_2\simeq
        \mathcal O_1\times_{\mathcal O_0}\mathcal O_1.
\]
This produces generalised operads and also shows that an algebraic pattern need not be cartesian: already $I_{\langle1\rangle}$ contains a non-invertible arrow $\langle1\rangle\to\langle0\rangle$ and is therefore not discrete. {{< cite CH21 "9.8(i)" >}}

Ordinary symmetric operads are recovered when $\mathcal O_0\simeq\ast$. The inclusion $\mathsf{Op}\hookrightarrow\mathsf{Op}^{\mathrm{gen}}$ is a fully faithful right adjoint whose left adjoint arises from localisation of operadic model structures, while presentability on both sides follows from their combinatorial simplicial model structures. {{< cite HA "Proposition 2.1.4.6, Remark 2.3.2.4, Proposition 2.3.2.5, Corollary 2.3.2.6" >}} {{< cite HTT "Proposition A.3.7.6" >}}

</details>

## Monoidal categories, algebras and modules {#-monoidal-category-and--algebra}

Earlier we used $A\otimes_k M$ to turn the matrix action into a single linear map; more generally, for any target vector space $Z$, bilinear maps $A\times M\to Z$ correspond uniquely to linear maps $A\otimes_k M\to Z$. Inside an operad $p\colon\mathcal O^\otimes\to\mathsf{Fin}_*$, this universal property is captured by a **$p$-cocartesian arrow**: an arrow $e\colon a\to t$ over a base arrow $u$ such that every arrow $a\to z$ lying over a composite $v\circ u$ factors, uniquely up to contractible choice, through $e$ followed by an arrow $t\to z$ over $v$. Taking $u=\nabla$ and $v=\mathrm{id}$, a $p$-cocartesian arrow $(x,y)\to t$ over $\nabla$ yields an equivalence natural in $z$:
\[
    \operatorname{Map}_{\mathcal O_1}(t,z)
        \simeq \mathcal O(x,y;z).
\]
This is literally the universal property of the tensor product, so we may take $x\otimes y=t$. An operad only requires $p$-cocartesian lifts of inert maps so that input components can be selected; if every base arrow admits $p$-cocartesian lifts from any source, then $p$ is a **cocartesian fibration**, and inputs can also be tensored along active maps.

{{< definition id="main-26" title="Monoidal categories" >}}
Let $\mathcal P$ be a cartesian pattern. A **$\mathcal P$-monoidal category** is a cocartesian fibration $p\colon\mathcal V^\otimes\to\mathcal P$ whose straightening $\mathcal P\to\mathsf{Cat}_\infty$ (the functor classified by the Grothendieck construction) satisfies the Segal condition—equivalently, a cocartesian fibration that is also a $\mathcal P$-operad. {{< cite CH22 "§4" >}}
{{< /definition >}}

<span id="main-28"></span>Taking $\mathcal P=\mathsf{Assoc}$ gives a monoidal category: the underlying category $\mathcal V$ is the fibre over $[1]$, while $p$-cocartesian transport along the active map $[2]\to[1]$ in $\mathsf{Assoc}=\mathbb{\Delta}^{\mathrm{op}}$ supplies the tensor product and transport along $[0]\to[1]$ supplies the empty-string tensor product, namely the unit object $\mathbf 1$. <span id="main-29"></span>Replacing $\mathsf{Assoc}$ by $\mathsf{Comm}$ allows permutations of inputs and yields a {{< wiki "symmetric-monoidal-category" "symmetric monoidal category" >}}.

Symmetry requires more than the ability to exchange two inputs. A natural family of swaps $c_{X,Y}\colon X\otimes Y\to Y\otimes X$ compatible with the tensor product gives a braiding. Two swaps restore the order of the factors. Must they also restore each vector?

{{< breakable-proof "braid" >}}

### Multiplication and action {#algebras-and-actions}

Once we can form $A\otimes A$, specifying a multiplication requires choosing an arrow $A\otimes A\to A$ in $\mathcal V$; where do the unit and all higher coherent associativity laws come from?

{{< definition id="def-o-alg" title="Algebras over a pattern" >}}
Let $p\colon\mathcal V^\otimes\to\mathcal P$ be a $\mathcal P$-monoidal category (or more generally a $\mathcal P$-operad). A **$\mathcal P$-algebra** is a section $s\colon\mathcal P\to\mathcal V^\otimes$ of $p$ carrying inert maps in $\mathcal P$ to $p$-cocartesian arrows.
{{< /definition >}}

For $\mathcal P=\mathsf{Assoc}$, once we choose $A=s([1])$, preserving inert maps pins each $s([n])$ to the $n$-tuple of copies of $A$; factoring the images under $s$ of the active maps $[2]\to[1]$ and $[0]\to[1]$ through the $p$-cocartesian arrows $(A,A)\to A\otimes A$ and $\ast\to\mathbf 1$ into the fibre $\mathcal V$ yields
\[
    \mu\colon A\otimes A\to A,
    \qquad \eta\colon\mathbf 1\to A.
\]
Because the section $s$ is an $\infty$-functor, the opening vertex calculation applies verbatim: merging three inputs in two stages yields coherent associativity, and repeating a vertex before merging yields the unit laws.

<details class="ha-aside" id="def-o-monoidal-functor">
<summary>Lax monoidal functors and relative algebras</summary>

Let $p\colon\mathcal V^\otimes\to\mathcal P$ and $q\colon\mathcal W^\otimes\to\mathcal P$ be $\mathcal P$-monoidal categories. A functor $F\colon\mathcal V^\otimes\to\mathcal W^\otimes$ over $\mathcal P$ (so $qF\simeq p$) is **lax $\mathcal P$-monoidal** if it preserves inert maps, and **$\mathcal P$-monoidal** if it sends all $p$-cocartesian arrows to $q$-cocartesian arrows. For instance, a lax monoidal functor carries comparison maps
\[
    F(x)\otimes F(y)\to F(x\otimes y),
    \qquad \mathbf 1\to F(\mathbf 1),
\]
which are equivalences for a monoidal functor.

More generally, given a map of patterns $f\colon\mathcal P\to\mathcal Q$ over $\mathsf{Comm}$ and a $\mathcal Q$-operad $p\colon\mathcal V^\otimes\to\mathcal Q$, we relax the section condition to a lift $ps\simeq f$ over $\mathcal Q$ while still requiring $s$ to send inert maps to $p$-cocartesian arrows. These lifts span a full subcategory $\mathsf{Alg}_{\mathcal P/\mathcal Q}(\mathcal V^\otimes)\subseteq\mathsf{Fun}_{/\mathcal Q}(\mathcal P,\mathcal V^\otimes)$, recovering sections when $f=\mathrm{id}$. {{< cite CH22 "§4, Remark 4.16" >}}

<span id="main-34"></span>We omit the denominator when $\mathcal Q=\mathsf{Comm}$. Taking $\mathcal P=\mathsf{Triv}$ simply picks out an object; <span id="main-35"></span>$\mathsf{Comm}$ and $\mathsf{Assoc}$ yield commutative and associative algebras $\mathsf{CAlg}$ and $\mathsf{Alg}$, while $\mathsf{CM},\mathsf{LM},\mathsf{BM}$ yield $\mathsf{Mod},\mathsf{LMod},\mathsf{BMod}$ respectively, with algebras varying alongside their modules.

</details>

<span id="def-left-modules"></span>Similarly, pulling the monoidal structure back along $\mathsf{LM}\to\mathsf{Assoc}$ treats the final entry as an extra input. Since the two elementary objects $U_1$ and $V_0$ both map to $[1]$ while $V_1$ maps to $[2]$, an inert-preserving section of the pullback may choose two objects $A$ at $U_1$ and $M$ at $V_0$ independently. The active maps among the $U_n$ equip $A$ with an algebra structure, while the active map $V_1\to V_0$ over $[2]\to[1]$ supplies the left action $A\otimes M\to M$ via the same tensor product. Writing $\mathsf{LMod}(\mathcal V)$ for the category of such pairs $(A,M)$ and $\mathsf{Alg}(\mathcal V)$ for the category of associative algebras in $\mathcal V$, fixing $A$ means taking the fibre over $A$ of the forgetful functor discarding $M$, yielding the category of left $A$-modules:
\[
    \mathsf{LMod}_A(\mathcal V)
    \simeq\mathsf{LMod}(\mathcal V)
        \times_{\mathsf{Alg}(\mathcal V)}\{A\}.
\]

<span id="rmk-modules-over-algebra"></span>When the tensor product is the categorical finite product, these algebras and modules recover the corresponding Segal objects from the first section; with the tensor product of $k$-vector spaces, the same pattern gives a $k$-algebra and a left module over it. {{< cite CH22 "Proposition 5.1" >}}

<details class="ha-aside" id="main-24">
<summary>Algebras and modules in different categories</summary>

Let $p\colon\mathcal O^\otimes\to\mathsf{LM}$ be an $\mathsf{LM}$-operad. Restricting $p$ to the copy of $\mathsf{Assoc}$ spanned by the objects $U_n$ gives a planar operad $\mathcal C^\otimes$ (an operad over $\mathsf{Assoc}$, retaining the fibres over every $U_n$ and the operations among them, not merely the underlying category $\mathcal O_{U_1}$); write $\mathcal M$ for the fibre over $V_0$. These data form a **weak enrichment** of $\mathcal M$ over $\mathcal C^\otimes$.

<span id="main-30"></span>If $p$ is a cocartesian fibration, we obtain a monoidal category $\mathcal C$ and a left action $\mathcal C\times\mathcal M\to\mathcal M$; we say that $\mathcal M$ is **left tensored over $\mathcal C$**, or **left $\mathcal C$-linear**.

Even for a weak enrichment we may take inert-preserving sections: restricting to the objects $U_n$ yields an algebra in $\mathcal C^\otimes$, and taking the fibre over a fixed algebra $A$ again produces $\mathsf{LMod}_A(\mathcal M)$. Modules over a commutative algebra and right modules fix the algebra in the same way, while bimodules fix both algebras. {{< cite HA "§4.2.1–4.2.2" >}}

</details>

<details class="ha-aside" id="rmk-right-modules">
<summary>Right action of precomposition and right modules</summary>

<span id="ex-c-linear"></span>In the category of endofunctors $\mathsf{End}(\mathcal C)$, set $S\otimes T=S\circ T$. Evaluation defines a left action on $\mathcal C$, since $(S\circ T)(x)=S(T(x))$.

<span id="ex-fun"></span>Now take a functor $G\colon\mathcal C\to\mathcal D$. Writing precomposition as $G\cdot T=G\circ T$, we have
\[
    (G\cdot S)\cdot T
    =(G\circ S)\circ T
    =G\cdot(S\otimes T),
\]
so precomposition acts on the right of $\mathsf{Fun}(\mathcal C,\mathcal D)$. Expressing it as a left action requires reversing the order of the tensor product, the same reversal used to describe right modules $\mathsf{RMod}$ via the left module pattern.

</details>

Returning to our opening calculation: the vector $m$ is precisely the first column of $c$, and $bm$ is the first column of $bc$, so reading the first column on both sides of
\[
    (ab)c=a(bc)=\begin{pmatrix}4&1\\3&1\end{pmatrix}
\]
gives $(ab)m=a(bm)$. More generally, for any square matrices, writing $m$ for column $j$ of $c$ and taking column $j$ on both sides extracts the module associativity law from matrix associativity; conversely, since any vector can occupy each column, assembling the vector identities across all columns recovers matrix associativity.

## References {#references}

<ul class="refs">
  <li id="ref-CH21">
    <span class="ref-label">[CH21]</span>
    <strong>Hongyi&nbsp;Chu</strong>
    and <strong>Rune&nbsp;Haugseng</strong>.
    <em>Homotopy-coherent algebra via Segal conditions</em>.
    Advances in Mathematics 385, 2021.
    <a href="https://arxiv.org/abs/1907.03977v3">arXiv</a>.
    <a href="https://doi.org/10.1016/j.aim.2021.107733">DOI</a>.
  </li>

  <li id="ref-CH22">
    <span class="ref-label">[CH22]</span>
    <strong>Hongyi&nbsp;Chu</strong> and <strong>Rune&nbsp;Haugseng</strong>.
    <em>Free algebras through Day convolution</em>.
    Algebraic &amp; Geometric Topology 22, 2022.
    <a href="https://arxiv.org/abs/2006.08269v2">arXiv</a>.
    <a href="https://doi.org/10.2140/agt.2022.22.3401">DOI</a>.
  </li>

  <li id="ref-Cno26">
    <span class="ref-label" id="ref-Cno25">[Cno26]</span>
    <strong>Bastiaan&nbsp;Cnossen</strong>.
    <em>Stable Homotopy Theory and Higher Algebra. An ∞-categorical introduction</em>.
    10 December 2026.
    <a href="https://animarium.org/stable-homotopy-higher-algebra/chapter/operads-the-heuristics/index.html">Chapter 12</a>.
    <a href="https://animarium.org/stable-homotopy-higher-algebra.pdf">PDF</a>.
  </li>

  <li id="ref-HA">
    <span class="ref-label">[HA]</span>
    <strong>Jacob&nbsp;Lurie</strong>.
    <em>Higher Algebra</em>.
    2017.
    <a href="https://www.math.ias.edu/~lurie/papers/HA.pdf">PDF</a>.
  </li>

  <li id="ref-HTT">
    <span class="ref-label">[HTT]</span>
    <strong>Jacob&nbsp;Lurie</strong>.
    <em>Higher Topos Theory</em>.
    Princeton University Press, 2009.
    <a href="https://www.math.ias.edu/~lurie/papers/HTT.pdf">PDF</a>.
  </li>

  <li id="ref-BHS24">
    <span class="ref-label">[BHS24]</span>
    <strong>Shaul&nbsp;Barkan</strong>,
    <strong>Rune&nbsp;Haugseng</strong>,
    and <strong>Jan&nbsp;Steinebrunner</strong>.
    <em>Envelopes for Algebraic Patterns</em>.
    arXiv:2208.07183, 2024.
    <a href="https://arxiv.org/abs/2208.07183v2">arXiv</a>.
  </li>
</ul>
