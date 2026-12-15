---
title: "Basic Concepts in Higher Algebra"
slug: basic-concepts-on-higher-algebra
date: 2025-09-22
lastmod: 2026-12-15
isCJKLanguage: false
math: true
draft: false
description: "What do the Segal condition, operads and tensor products each tell us about matrix multiplication and its action on vectors?"
tags: [Algebraic Pattern, Operad, Higher Algebra, Monoidal Category]
categories: [Mathematics]
weight: 20
ShowToc: true
TocOpen: false
comments: true
aliases: ["/notes/basic-concepts-on-higher-algebra/"]
---

Multiply three square matrices of the same size. Now replace the last matrix by a column vector. Each calculation has its own associativity law.
\[
    \begin{aligned}
        (ab)c&=a(bc),\\
        (ab)m&=a(bm).
    \end{aligned}
\]
The second line uses two operations. In $ab$ we multiply two matrices, while in $bm$ we apply a matrix to a vector. Why does this law look so much like the first one?

## Two associativity laws {#algebraic-pattern}

Write $a,b,c$ on three consecutive edges. Where we cut the string into two blocks determines which matrices we multiply first.

{{< ha-figure "cuts" >}}

Select $0,2,3$ and then keep only the two endpoints. We get $0,3$, just as we would by starting with $0,1,3$. Can we express associativity by composing these selections?

<span id="main-6"></span>Write $[n]=\{0,\ldots,n\}$. Choosing the three vertices amounts to giving an order-preserving map $\theta\colon[2]\to[3]$. The operation takes three inputs to two outputs, in the opposite direction. In a category $\mathcal C$ with finite products, consider a simplicial object
\[
    X\colon\Delta^{\mathrm{op}}\longrightarrow\mathcal C,
    \qquad X_n=X([n]).
\]
<span id="ex-assoc"></span>Here $\Delta$ is the simplex category of finite nonempty linearly ordered sets and monotone maps. Write $A=X_1$, the set of square matrices in our example. To read $X_n$ as a string of $n$ inputs, we require restriction to the $n$ consecutive edges to give an equivalence
\[
    X_n\xrightarrow{\sim} A^n .
\]
This is the **Segal condition** for the associative pattern $\mathsf{Assoc}=\Delta^{\mathrm{op}}$. At $n=2$, restricting to the two endpoints gives multiplication $A^2\simeq X_2\to X_1$. At $n=0$ the empty product gives $X_0\simeq *$, and the degeneracy $X_0\to X_1$ supplies the unit.

In sets, the two ways of selecting the endpoints give the same map $[1]\to[3]$, so functoriality gives $(ab)c=a(bc)$. In this way we recover monoids. In spaces (anima) we get a path relating the two composites. The five ways of bracketing four inputs form a pentagon. The simplicial object also records a homotopy between the two paths from $((ab)c)d$ to $a(b(cd))$ around it. Below, categories are generally $\infty$-categories.

### An action on the last entry {#main-12}

Now replace $c$ by $m$. A vector can only occur at the far right of the product. Put it at the last vertex, leaving the matrices on the edges.
\[
    0\xrightarrow{a}1\xrightarrow{b}\underset{m}{2}.
\]
<span id="main-18"></span>Start with $(a,b,m)$. Selecting $0,2$ combines the edges and leaves $m$ alone. What if we select $0,1$? The new endpoint is $1$, so the remaining edge $b$ acts on $m$. In either case we finish by selecting vertex $0$.
\[
    \begin{aligned}
        (ab,m)&\longmapsto(ab)m,\\
        (a,bm)&\longmapsto a(bm).
    \end{aligned}
\]
The two composites agree, giving our second equation. Write $Y_n$ for strings with a final entry. Forgetting that entry gives a map of simplicial objects $Y_\bullet\to X_\bullet$. Put $M=Y_0$, the set of vectors in our example. Recording the string of matrices and restricting to the last vertex gives the Segal condition for a left module
\[
    Y_n\xrightarrow{\sim}X_n\times M
        \simeq A^n\times M.
\]
In particular, $Y_1$ offers a choice of two vertices. The final vertex gives the projection $(a,m)\mapsto m$. The initial vertex gives the action $(a,m)\mapsto am$.

<details class="ha-aside" id="block-formula">
<summary>The block formula and empty products</summary>

Given $\theta\colon[r]\to[n]$, put $t_j=\theta(j)$. For $1\leq j\leq r$ the edges of block $j$ and their product are
\[
    \begin{aligned}
        I_j&=\{i\mid t_{j-1}\lt i\leq t_j\},\\
        b_j&=\prod_{i\in I_j}^{\longrightarrow} a_i.
    \end{aligned}
\]
Multiply in increasing order. The output of $X(\theta^{\mathrm{op}})$ is $(b_1,\ldots,b_r)$. For $Y(\theta^{\mathrm{op}})$ append $(a_{t_r+1}\cdots a_n)m$. The first $t_0$ edges go unused. Coincident cuts give an empty block, with product $1$. If there are no edges left at the end, the final entry stays $m$.

Conversely, start with a monoid acting on a set. These formulas define $X_\bullet$ and $Y_\bullet$. Combining smaller blocks gives the same products and action as using the larger blocks at once, which checks composition. Repeating a vertex inserts the unit. Thus in sets the two constructions recover monoids and monoids equipped with a left action, respectively.

</details>

## Algebraic patterns and the Segal condition {#segal-object}

In both calculations some maps pick out inputs and others perform operations. In $\Delta^{\mathrm{op}}$, selecting a consecutive interval is **inert**, while multiplying in blocks using the whole string is **active**. Any selection $\theta\colon[r]\to[n]$ factors by first taking the interval from $\theta(0)$ to $\theta(r)$ and then multiplying in blocks within it.

{{< definition id="main-1" title="Algebraic patterns and Segal objects" >}}
An **algebraic pattern** is a category $\mathcal P$ with an inert–active factorization system $(\mathcal P^{\mathrm{int}},\mathcal P^{\mathrm{act}})$ and a full subcategory $\mathcal P^{\mathrm{el}}$ of the inert subcategory. Its objects are called **elementary**.

<span id="main-13"></span>Write $I_P$ for the category of inert maps from $P$ to elementary objects. A **Segal $\mathcal P$-object** is a functor $X\colon\mathcal P\to\mathcal C$ such that the maps $X(\rho)$ exhibit a limit for each $P$,
\[
    X(P)\xrightarrow{\sim}
        \lim_{(\rho:P\to E)\in I_P}X(E).
\]
{{< /definition >}}

<details class="ha-aside" id="pattern-conventions">
<summary>Uniqueness and elementary objects</summary>

Both classes in the factorization system contain all equivalences. Every map factors as an inert map followed by an active map, and the space of factorizations is contractible. Compared with a [weak factorization system](/en/notes/synthetic-category-theory-and-type-theory/#path-induction), lifts are also unique up to contractible choice. A map of patterns is a functor preserving both classes and the elementary objects.

Between elementary objects we keep only inert maps. Thus
\[
    I_P=\mathcal P^{\mathrm{el}}_{P/}
      =\mathcal P^{\mathrm{int}}_{P/}
          \times_{\mathcal P^{\mathrm{int}}}\mathcal P^{\mathrm{el}}.
\]
We call $\mathcal C$ **$\mathcal P$-complete** if it has all limits indexed by the $I_P$. <span id="main-2"></span>The category $\mathsf{AlgPatt}$ of essentially small patterns has small limits and filtered colimits, preserved by the forgetful functor to $\mathsf{Cat}_\infty$. {{< cite CH21 "§2, Corollary 5.5" >}}

<span id="main-3"></span>The terminal pattern $\mathsf{Triv}$ has one object, which is elementary, and just its identity. <span id="main-14"></span>A Segal object for it is an arbitrary object of $\mathcal C$. <span id="main-4"></span>The initial pattern is the empty pattern $\varnothing$, with only the empty diagram.

</details>

For $\mathsf{Assoc}$ the only elementary object is $[1]$. The left module pattern $\mathsf{LM}=\Delta^{\mathrm{op}}\times[1]$ has two kinds of strings, $U_n=([n],1)$ and $V_n=([n],0)$. The factor $[1]$ supplies the map $V_n\to U_n$ forgetting the vector and keeping all the matrices. There are two elementary objects. The value at $U_1$ is $A$, and the value at $V_0$ is $M$. From $V_n$ we can select $n$ edges and one final entry, so the limit is $A^n\times M$.

<details class="ha-aside" id="lm-maps">
<summary>Maps in the two patterns</summary>

Write $\theta\colon[r]\to[n]$ for a map in $\Delta$. In $\mathsf{Assoc}$, $\theta^{\mathrm{op}}$ is inert precisely when $\theta(j)=s+j$, and active precisely when $\theta(0)=0$ and $\theta(r)=n$. The same rule applies to $U_n\to U_r$ in $\mathsf{LM}$. Two other kinds of arrows remain.

- An inert $V_n\to V_r$ selects a consecutive interval ending at $n$. The active condition is $\theta(0)=0$, since the remaining edges at the end can act on the vector.
- A map $V_n\to U_r$ forgets the vector and then makes the selection specified by $\theta$. It is inert precisely for an interval inclusion. No such map is active.

Equivalently, treat the last entry of $V_n$ as an extra edge. Extend $\theta$ to $[r+1]\to[n+1]$ by sending the new endpoint to $n+1$. Forgetting the last entry selects the first $n$ edges. The resulting functor $\mathsf{LM}\to\mathsf{Assoc}$ comes from the natural transformation from $[n]\mapsto[n]\star[0]$ to the identity on $\Delta^{\mathrm{op}}$. {{< cite HA "§4.2.2" >}}

</details>

### The order of the inputs {#commutative-pattern}

What if we want to multiply $a$ and $c$ while leaving $b$ alone? No interval does this. Instead, record which output receives each input, using a basepoint $0$ for unused inputs. This leads us from $\Delta^{\mathrm{op}}$ to the category $\mathsf{Fin}_*$ of finite pointed sets.

Write $\langle n\rangle=\{0,1,\ldots,n\}$. A pointed map $f$ is inert if each nonzero output has exactly one preimage. It is active if it discards no inputs, so $f^{-1}(0)=\{0\}$. Taking $\langle1\rangle$ as the only elementary object gives the **commutative pattern** $\mathsf{Comm}$.

<span id="ex-comm"></span>Again the Segal condition gives $X(\langle n\rangle)\simeq A^n$, with $A=X(\langle1\rangle)$. Now we also have permutations. Let $\tau$ interchange two inputs and let $\nabla$ send them both to $1$. Since $\nabla\tau=\nabla$,
\[
    \mu\circ X(\tau)\simeq\mu,
    \qquad \mu=X(\nabla).
\]
We get commutativity. This explains why we cannot ignore the order of the inputs for matrix multiplication in general. For a commutative monoid in sets, we simply multiply the inputs in the fiber of each nonzero output of $f$.

<span id="main-23"></span>Each choice of cuts $\theta\colon[r]\to[n]$ gives a pointed map $\langle n\rangle\to\langle r\rangle$. Send edge $i$ to the block containing it, or to $0$ if it goes unused. This is the functor
\[
    \operatorname{Cut}\colon\mathsf{Assoc}\longrightarrow\mathsf{Comm}.
\]
<span id="main-25"></span>It takes selection of edge $i$ to the projection $\rho_i$ keeping just input $i$. In general, a **cartesian pattern** is a pattern with a morphism $|-|\colon\mathcal P\to\mathsf{Comm}$ inducing an equivalence $I_P\simeq I_{|P|}$ for every $P$. Then $I_P$ is discrete, so the Segal limit is a finite product. {{< cite CH22 "§2" >}}

<details class="ha-aside" id="more-patterns">
<summary>Truncation, nonunital and iterated patterns</summary>

<span id="main-7"></span>Keeping only $[0],\ldots,[n]$ gives the $\mathbb A_n$ pattern for $n\geq1$. The intermediate interval in the factorization of $\theta^{\mathrm{op}}$ has length $\theta(r)-\theta(0)$, no longer than the original string, so the factorization stays in the subcategory. Allowing all lengths gives $\mathbb A_\infty=\mathsf{Assoc}$.

<span id="main-8"></span>Keep $[1],\ldots,[n]$ and require $\theta$ to be strictly increasing. This rules out empty blocks and gives the nonunital pattern $\mathbb A_n^{\mathrm{nu}}$, again with elementary object $[1]$. Set $\mathbb A_0^{\mathrm{nu}}=\varnothing$.

<span id="main-9"></span>We can also use a $k$-dimensional array, cutting in each direction. The pattern is $(\Delta^{\mathrm{op}})^k$ with elementary object $([1],\ldots,[1])$. Apply $\operatorname{Cut}$ coordinatewise and take the smash product of the pointed sets to index the cells. Its Segal objects are $k$-fold iterated associative monoids, a model for $E_k$-monoids by Dunn–Lurie additivity. {{< cite CH22 "Example 3.3" >}}

</details>

<details class="ha-aside" id="module-patterns">
<summary>Modules over commutative algebras and bimodules</summary>

<span id="main-10"></span>For modules over a commutative algebra take $\mathsf{CM}=(\mathsf{Fin}_*)_{\langle1\rangle/}$. An object is a pointed set $\langle n\rangle$ with a mark $i$. Maps carry the mark to the mark, and the underlying pointed map determines whether a map is inert or active. The elementary objects $(\langle1\rangle,0)$ and $(\langle1\rangle,1)$ give $A$ and $M$. <span id="main-17"></span>A mark at $0$ gives $A^n$. Otherwise replace the $i$th factor by $M$.

If $i\ne0$ and $f(i)=j\ne0$, output $j$ is
\[
    \left(\prod_{t\in f^{-1}(j)\setminus\{i\}}a_t\right)m.
\]
We exclude $i$ from the product because that slot holds $m$. If $f(i)=0$, we forget the module element. All other blocks use ordinary multiplication.

<span id="main-11"></span>For bimodules take $\mathsf{BM}=(\Delta_{/[1]})^{\mathrm{op}}$, with inert and active maps detected in $\Delta^{\mathrm{op}}$. An object is a string of zeros followed by ones. The three possible adjacent pairs $00,01,11$ are the elementary objects. Assign $A,M,B$ to them, respectively. The four edges of $00011$ give
\[
    A\times A\times M\times B .
\]
The block containing the transition $01$ acts on $M$ from both sides. For $0011$ the two groupings give $(am)b=a(mb)$. {{< cite CH22 "Examples 10.6–10.7" >}}

</details>

## From bilinear maps to operads {#operad-over-an-algebraic-pattern}

Take $A=\operatorname{Mat}_d(k)$ and $M=k^d$ over a field $k$, with $d\geq1$. As a map of sets, $(a,m)\mapsto am$ works perfectly well. What happens if we try to use it as a linear map $\lambda\colon A\times M\to M$ between vector spaces?
\[
    \begin{aligned}
        \lambda(a,m)
        &=\lambda(a,0)+\lambda(0,m)\\
        &=0.
    \end{aligned}
\]
But $\lambda(1,m)=m$. The action is linear in each variable separately. To express it as a single linear map, we write
\[
    A\otimes_k M\longrightarrow M .
\]
Before choosing a tensor product, can we already speak of operations with two inputs $A,M$ and one output $M$, and say how to compose them? This leads to **operads**. {{< cite Cno26 "Chapter 12" >}}

### Colors and operations {#main-20}

In a symmetric operad $p\colon\mathcal O^\otimes\to\mathsf{Fin}_*$ the objects of the fiber $\mathcal O_1$ over $\langle1\rangle$ are **colors** and its arrows are unary operations. Keeping only equivalences gives the space of colors $\mathcal O_1^{\simeq}$. An object over $\langle n\rangle$ is a tuple of colors $(x_1,\ldots,x_n)$.

Let $\nabla$ again denote the active map sending every input to $1$. An operation from this tuple to $y$ is an arrow of $\mathcal O^\otimes$ over $\nabla$. Write the space of such arrows as
\[
    \mathcal O(x_1,\ldots,x_n;y).
\]
For instance, take vector spaces as colors and multilinear maps as operations. Matrix action is an element of $\mathcal O(A,M;M)$. What about two outputs? Let $f$ group the first and third inputs together and leave the second on its own.

{{< ha-figure "outputs" >}}

Thus the space of arrows from $(x_1,x_2,x_3)$ to $(y_1,y_2)$ over $f$ is
\[
    \mathcal O(x_1,x_3;y_1)
    \times\mathcal O(x_2;y_2).
\]
Each factor accounts for one output. We can compose the two operations with any operation taking $y_1,y_2$ as inputs.

<details class="ha-aside" id="main-19">
<summary>Operads over a general pattern</summary>

We use the definition of a **weak Segal fibration**. For a pattern $\mathcal P$, a $\mathcal P$-operad is a functor $p\colon\mathcal O^\otimes\to\mathcal P$ with the following properties. Write $\mathcal O_P$ for the fiber over $P$. {{< cite CH21 "Definition 9.6, Remark 9.7" >}}

1. Every inert map $\rho\colon P\to E$ admits a $p$-cocartesian lift starting at any $x\in\mathcal O_P$. Write $\rho_!x$ for its target.
2. Transport along the elementary projections gives an equivalence of categories for every $P$,
\[
    \mathcal O_P\xrightarrow{\sim}
        \lim_{(\rho:P\to E)\in I_P}\mathcal O_E.
\]
3. For $u\colon Q\to P$, $y\in\mathcal O_Q$ and $x\in\mathcal O_P$, composition with the elementary projections of the target gives an equivalence
\[
    \operatorname{Map}^{u}(y,x)
        \xrightarrow{\sim}
        \lim_{\rho\in I_P}
           \operatorname{Map}^{\rho u}(y,\rho_!x).
\]
The superscript $u$ means the fiber at $u$ of $\operatorname{Map}_{\mathcal O^\otimes}(y,x)\to\operatorname{Map}_{\mathcal P}(Q,P)$. This expresses the pullback condition on mapping spaces one base arrow at a time.

In the total category the inert maps are the cocartesian lifts of inert maps. All maps over active maps are active, and all objects over elementary objects are elementary. Functors over $\mathcal P$ preserving inert maps are the morphisms of $\mathcal P$-operads. We write $\mathsf{Op}(\mathcal P)$ for their category.

</details>

<details class="ha-aside" id="main-22">
<summary>Planar operads and symmetrization</summary>

An operad over $\mathsf{Assoc}$ is a planar operad. Pullback along $\operatorname{Cut}$ forgets the symmetric group actions on a symmetric operad. Its left adjoint is symmetrization. For example, start with the one-color planar operad with one operation in each arity. After symmetrizing there are $n!$ operations of arity $n$, one for each ordering of the inputs. {{< cite HA "§4.1.3" >}} {{< cite BHS24 "Examples 4.1.20, 5.1.8" >}}

There are two distinct results here. A map $f\colon\mathcal P\to\mathcal Q$ of patterns is a strong Segal morphism if each $I_P\to I_{f(P)}$ is coinitial. For the fibrous patterns of Barkan, Haugseng and Steinebrunner, pullback along such an $f$ has a left adjoint. On sound base patterns, which include $\mathsf{Assoc}$ and $\mathsf{Comm}$, fibrous patterns agree with the weak Segal fibrations above. {{< cite BHS24 "Example 3.3.18, Proposition 4.1.7, Corollary 4.2.3" >}}

Their comparison theorem gives sufficient conditions for pullback to be an equivalence. It further assumes that $\mathcal Q$ is soundly extendable, that $f$ induces an equivalence on elementary subcategories, and that for each $P$ it induces an equivalence on the cores of the categories of active maps into $P$ and $f(P)$. {{< cite BHS24 "Theorem 5.1.1" >}}

</details>

<details class="ha-aside" id="main-21">
<summary>Generalized operads and the fiber at zero</summary>

<span id="rmk-generalized-operad-pattern"></span>Declare $\langle0\rangle$ elementary as well, obtaining $\mathsf{Fin}_*^\natural$. The category $I_{\langle n\rangle}$ now contains the map to $\langle0\rangle$ and an arrow to it from each projection. Thus the fiber for two inputs becomes
\[
    \mathcal O_2\simeq
        \mathcal O_1\times_{\mathcal O_0}\mathcal O_1.
\]
This gives generalized operads. It also shows why a pattern need not be cartesian. Already $I_{\langle1\rangle}$ has a noninvertible arrow. {{< cite CH21 "9.8(i)" >}}

We recover ordinary symmetric $\infty$-operads when $\mathcal O_0\simeq *$. The inclusion $\mathsf{Op}\hookrightarrow\mathsf{Op}^{\mathrm{gen}}$ is a fully faithful right adjoint. Its left adjoint comes from the localization of operadic model structures. Presentability on both sides follows from their combinatorial simplicial model structures. {{< cite HA "Proposition 2.1.4.6, Remark 2.3.2.4, Proposition 2.3.2.5, Corollary 2.3.2.6" >}} {{< cite HTT "Proposition A.3.7.6" >}}

</details>

## Monoidal categories, algebras and modules {#-monoidal-category-and--algebra}

We used $A\otimes_k M$ to turn the matrix action into a linear map. The same tensor product works for every target $Z$. Each bilinear map $A\times M\to Z$ corresponds to a unique linear map $A\otimes_k M\to Z$.

More generally, suppose we have a cocartesian arrow $(x,y)\to t$ over $\nabla$. Composition with it gives an equivalence natural in $z$,
\[
    \operatorname{Map}_{\mathcal O_1}(t,z)
        \simeq \mathcal O(x,y;z).
\]
We can take $t$ as $x\otimes y$. An operad only requires cocartesian lifts of inert maps, which let us select inputs. With lifts for every base map we can also tensor inputs along active maps.

{{< definition id="main-26" title="Monoidal categories" >}}
For a cartesian pattern $\mathcal P$, a **$\mathcal P$-monoidal category** is a cocartesian fibration $p\colon\mathcal V^\otimes\to\mathcal P$ classified by a Segal functor $\mathcal P\to\mathsf{Cat}_\infty$. Such a $p$ is in particular a $\mathcal P$-operad. {{< cite CH22 "§4" >}}
{{< /definition >}}

<span id="main-28"></span>For $\mathcal P=\mathsf{Assoc}$ we get a monoidal category. The fiber over $[1]$ is the category $\mathcal V$. Transport along the active map $[2]\to[1]$ gives the tensor product, and transport along $[0]\to[1]$ gives the unit object $\mathbf 1$, the tensor product of the empty string. <span id="main-29"></span>With $\mathsf{Comm}$ we can also permute inputs, giving a symmetric monoidal category.

### Multiplication and action {#algebras-and-actions}

We have $A\otimes A$. To multiply, we still need to choose a map $A\otimes A\to A$. How do the unit and associativity enter the picture?

<span id="def-o-alg"></span>Choose a **section** $s\colon\mathcal P\to\mathcal V^\otimes$ of $p$ carrying inert maps to cocartesian arrows. Such a section is a **$\mathcal P$-algebra**. For $\mathsf{Assoc}$, once we set $s([1])=A$, the inert projections force $s([2])$ to correspond to $(A,A)$. The two active maps above now supply
\[
    \mu\colon A\otimes A\to A,
    \qquad \eta\colon\mathbf 1\to A.
\]
Since the section is a functor, our calculation with vertices applies again. Merging three inputs in two stages gives associativity. Repeating a vertex and then merging gives the unit laws.

<details class="ha-aside" id="def-o-monoidal-functor">
<summary>Lax monoidal functors and relative algebras</summary>

A functor between $\mathcal P$-monoidal categories over $\mathcal P$ is **lax $\mathcal P$-monoidal** if it preserves inert arrows. It is **$\mathcal P$-monoidal** if it preserves all cocartesian arrows. For instance, a lax monoidal functor has comparison maps
\[
    F(x)\otimes F(y)\to F(x\otimes y),
    \qquad \mathbf 1\to F(\mathbf 1).
\]
For a monoidal functor these are equivalences.

More generally take a map of patterns $f\colon\mathcal P\to\mathcal Q$ over $\mathsf{Comm}$ and a $\mathcal Q$-operad $p\colon\mathcal V^\otimes\to\mathcal Q$. We now ask for $ps=f$, still requiring $s$ to take inert maps to cocartesian arrows. These lifts span a full subcategory of $\mathsf{Fun}_{/\mathcal Q}(\mathcal P,\mathcal V^\otimes)$ denoted by $\mathsf{Alg}_{\mathcal P/\mathcal Q}(\mathcal V^\otimes)$. The identity map gives back sections. {{< cite CH22 "§4, Remark 4.16" >}}

<span id="main-34"></span>We omit the denominator for $\mathcal Q=\mathsf{Comm}$. Taking $\mathcal P=\mathsf{Triv}$ just picks out an object. <span id="main-35"></span>The patterns $\mathsf{Comm}$ and $\mathsf{Assoc}$ give commutative and associative algebras, written $\mathsf{CAlg}$ and $\mathsf{Alg}$. The patterns $\mathsf{CM},\mathsf{LM},\mathsf{BM}$ give $\mathsf{Mod},\mathsf{LMod},\mathsf{BMod}$ respectively. Here the algebras vary along with their modules.

</details>

<span id="def-left-modules"></span>Counting the final entry as one more input lets us pull the monoidal structure back along $\mathsf{LM}\to\mathsf{Assoc}$. A section as above now picks out an algebra $A$ and a left module $M$. Combining one edge with the final entry gives precisely the action $A\otimes M\to M$. To fix the algebra $A$, take the fiber over $A$ of the functor forgetting $M$. This gives the category of left $A$-modules
\[
    \mathsf{LMod}_A(\mathcal V)
    \simeq\mathsf{LMod}(\mathcal V)
        \times_{\mathsf{Alg}(\mathcal V)}\{A\}.
\]

<span id="rmk-modules-over-algebra"></span>When the tensor product is the categorical product, these algebras and modules recover the corresponding Segal objects from the first part. With the usual tensor product of vector spaces the same pattern gives a $k$-algebra and a left module over it. {{< cite CH22 "Proposition 5.1" >}}

<details class="ha-aside" id="main-24">
<summary>Algebras and modules in different categories</summary>

Let $p\colon\mathcal O^\otimes\to\mathsf{LM}$ be an $\mathsf{LM}$-operad. Its restriction to the copy of $\mathsf{Assoc}$ on the $U_n$ is a planar operad $\mathcal C^\otimes$. Write $\mathcal M$ for the fiber over $V_0$. These data give a **weak enrichment** of $\mathcal M$ over $\mathcal C^\otimes$. We specify the entire restriction to the $U_n$, including the operations between them.

<span id="main-30"></span>If $p$ is a cocartesian fibration, we get a monoidal category $\mathcal C$ and a left action $\mathcal C\times\mathcal M\to\mathcal M$. We say that $\mathcal M$ is **left tensored over $\mathcal C$**, or left $\mathcal C$-linear.

Even for a weak enrichment we can take sections preserving inert arrows. Restriction to the $U_n$ gives an algebra in $\mathcal C^\otimes$. The fiber over a fixed algebra $A$ is again $\mathsf{LMod}_A(\mathcal M)$. The same procedure fixes the algebra for modules over a commutative algebra and for right modules. For bimodules we fix both algebras. {{< cite HA "§4.2.2" >}}

</details>

<details class="ha-aside" id="rmk-right-modules">
<summary>Does precomposition act on the left or the right?</summary>

<span id="ex-c-linear"></span>In the category of endofunctors $\mathsf{End}(\mathcal C)$ take $S\otimes T=S\circ T$. Evaluation gives a left action on $\mathcal C$ since $(S\circ T)(x)=S(T(x))$.

<span id="ex-fun"></span>Now take $G\colon\mathcal C\to\mathcal D$. Writing precomposition as $G\cdot T=G\circ T$, we get
\[
    (G\cdot S)\cdot T
    =(G\circ S)\circ T
    =G\cdot(S\otimes T).
\]
Thus precomposition acts on the right of $\mathsf{Fun}(\mathcal C,\mathcal D)$. To write it as a left action we reverse the order of the tensor product. This is the same reversal one makes to describe right modules $\mathsf{RMod}$ with the left module pattern.

</details>

Return to the three matrices. If $m$ is column $j$ of $c$, then $bm$ is column $j$ of $bc$. Take column $j$ on both sides of
\[
    (ab)c=a(bc)
\]
and we read off precisely $(ab)m=a(bm)$. Any vector can occur in that column. Conversely, putting the vector identities side by side, one for each column, recovers the matrix identity.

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
