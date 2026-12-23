---
title: "From Solutions of Equations to Quasi-Coherent Modules"
slug: from-equations-to-quasi-coherent-modules
date: 2026-12-15
lastmod: 2026-12-16
isCJKLanguage: false
math: true
draft: false
description: "How can we view geometry through rings and solution functors? Starting from a single plane curve, we build affine schemes, quasi-coherent modules, faithfully flat descent, group representations and twisting sheaves on the projective line."
tags:
  - Algebraic geometry
  - Functor of points
  - Descent
  - Quasi-coherent modules
  - Group representations
categories:
  - Mathematics
ShowToc: true
TocOpen: false
comments: true
---

Consider the plane curve defined over the integers by
\[
    y^2=x^3-x.
\]
Over $\mathbb Q$ its solution set $X(\mathbb Q)$ has only three points, $(-1,0),(0,0),(1,0)$; over $\mathbb R$ the solutions $X(\mathbb R)$ trace a smooth plane curve. When we pass to the complex numbers $\mathbb C$, where does that real curve sit inside $X(\mathbb C)$?

{{< equations-figure "points" >}}

In the unfolded view, glue opposite edges of the square in the directions indicated by the arrows. This gives a torus. Removing the point at infinity $O$ leaves the complex points of our affine curve. The two horizontal lines in the square trace the fixed points of complex conjugation. The upper line closes up into the real oval. The lower one, with $O$ removed, gives the unbounded branch.[^curve]

Setting the topology aside for the moment, keep only the sets of solutions in arbitrary commutative rings $R$:
\[
    X(R)=\{(a,b)\in R^2\mid b^2=a^3-a\}.
\]
The arrows between the pictures come from the ring inclusions $\mathbb Q\hookrightarrow\mathbb R\hookrightarrow\mathbb C$. More generally, applying any ring homomorphism $\varphi\colon R\to S$ to both sides of $b^2=a^3-a$ yields a map
\[
    X(\varphi)\colon X(R)\longrightarrow X(S),
    \qquad (a,b)\longmapsto(\varphi(a),\varphi(b)).
\]
Acting coordinatewise respects identities and composition, defining a covariant functor $X\colon\mathsf{CAlg}\to\mathsf{Set}$. The **functor-of-points** viewpoint identifies a geometric object with its functor of solutions.

Now turn the question around. Given a solution over $\mathbb C$, how can we tell whether it comes from $\mathbb R$? Here complex conjugation settles the matter immediately. For a general ring homomorphism $R\to S$, however, no such involution need exist; what should we compare instead?

## Affine schemes {#affine-schemes}

Throughout, fix a commutative base ring $k$ with identity; all rings are commutative with identity and all ring homomorphisms preserve the identity. Write $\mathsf{CAlg}_k$ for the category of commutative $k$-algebras, omitting the subscript when $k=\mathbb Z$.[^size]

### Equation functors and solution functors {#equation-functors}

{{< definition id="def-equation" title="Equation functors" >}}
An **{{< wiki "algebraic-functor" "equation functor" >}} over $k$** is a covariant functor
\[
    X\colon\mathsf{CAlg}_k\longrightarrow\mathsf{Set}.
\]
For $R\in\mathsf{CAlg}_k$, an element of $X(R)$ is an **$R$-point** of $X$. Morphisms of equation functors are natural transformations; we denote the resulting category by $\mathsf{PStk}_k$.
{{< /definition >}}

So far we have specified only the sets $X(R)$ and how points vary along ring maps, with no mention of polynomials. Start with the unconstrained case: for any index set $I$, define **affine $I$-space** over $k$ by
\[
    \mathbb A_k^I(R)=R^I
\]
(writing $\mathbb A_k^n$ when $I=\{1,\ldots,n\}$), with ring homomorphisms acting coordinatewise. Let $P=k[x_i\mid i\in I]$. Assigning values in $R$ to the variables $x_i$ amounts to giving a $k$-algebra map $P\to R$, so the universal property of the polynomial ring yields a natural isomorphism
\[
    \mathbb A_k^I\simeq\Hom_{\mathsf{CAlg}_k}(P,-).
\]

Now impose a family of polynomial equations $\Sigma=(f_j)_{j\in J}$ in $P$; both $I$ and $J$ may be infinite, though each $f_j$ involves only finitely many variables and finitely many terms. <span id="def-solutions"></span>Its **solution functor** $\mathsf{Sol}_\Sigma\in\mathsf{PStk}_k$ is defined by
\[
    \mathsf{Sol}_\Sigma(R)
      =\{a\in R^I\mid \forall j\in J,\ f_j(a)=0\},
\]
again with coordinatewise action. Evaluating all $f_j$ at $a$ defines a natural transformation $f_\Sigma\colon\mathbb A_k^I\to\mathbb A_k^J$, and the equations hold simultaneously precisely when $f_\Sigma(a)$ lands at the origin, giving a pullback square in $\mathsf{PStk}_k$:
\[
    \begin{CD}
    \mathsf{Sol}_\Sigma @>>> \mathbb A_k^I\\
    @VVV @VV{f_\Sigma}V\\
    \ast @>{0}>> \mathbb A_k^J,
    \end{CD}
\]
where $\ast$ is the constant one-point functor. On the algebraic side, a $k$-algebra map $P\to R$ vanishes on every $f_j$ if and only if it factors uniquely through the quotient $k[\Sigma]\coloneqq P/(f_j\mid j\in J)$, giving a natural isomorphism
\[
    \mathsf{Sol}_\Sigma\simeq\Hom_{\mathsf{CAlg}_k}(k[\Sigma],-).
\]

### Representability and affine schemes {#representability}

For our opening curve, put $A=\mathbb Z[x,y]/(y^2-x^3+x)$. The pair of residue classes $(\bar x,\bar y)$ is itself an $A$-point of $X$, and for every solution $(a,b)\in X(R)$ over any ring $R$ there is a unique ring map $A\to R$ sending $(\bar x,\bar y)$ to $(a,b)$. In this sense $(\bar x,\bar y)$ is a **universal solution**.

{{< definition id="def-affine" title="Affine schemes" >}}
An **{{< wiki "affine-scheme" "affine scheme" >}}** over $k$ is a {{< wiki "representable-presheaf" "representable" >}} equation functor over $k$. For $A\in\mathsf{CAlg}_k$, we write
\[
    \Spec A\coloneqq\Hom_{\mathsf{CAlg}_k}(A,-),
\]
and denote by $\mathsf{Aff}_k\subset\mathsf{PStk}_k$ the full subcategory of affine schemes.
{{< /definition >}}

We have already seen that $\mathsf{Sol}_\Sigma\simeq\Spec k[\Sigma]$, and in particular $\mathbb A_k^I\simeq\Spec P$. Conversely, choosing generators for any $k$-algebra $A$ and expressing their relations as polynomials presents $A$ as a quotient $k[\Sigma]$. Once arbitrarily many variables and equations are allowed, affine schemes are therefore precisely the solution functors of polynomial systems.

A natural transformation $\Spec A\to\Spec B$ is determined uniquely by the image of the universal point $\mathrm{id}_A\in(\Spec A)(A)$, which is an $A$-point of $\Spec B$, i.e. a $k$-algebra map $B\to A$. By the {{< wiki "yoneda-lemma" "Yoneda lemma" >}},
\[
    \Hom_{\mathsf{PStk}_k}(\Spec A,\Spec B)
      \simeq\Hom_{\mathsf{CAlg}_k}(B,A),
\]
sending each $A\to R$ to the composite $B\to A\to R$. This reversal of arrows yields an equivalence $\mathsf{CAlg}_k^{\mathrm{op}}\simeq\mathsf{Aff}_k$. An equation functor is thus equivalently a presheaf of sets $\mathsf{Aff}_k^{\mathrm{op}}\to\mathsf{Set}$; our notation $\mathsf{PStk}_k$ anticipates passing to groupoid-valued prestacks in [Quasi-coherent modules on $BG$](#bg).

### Affine schemes and Yoneda density {#density}

An arbitrary equation functor $X$ need not admit a single universal solution, yet all of its $R$-points together still determine it completely. By the Yoneda lemma,
\[
    X(R)\simeq\Hom_{\mathsf{PStk}_k}(\Spec R,X).
\]
The morphism $\widetilde x\colon\Spec R\to X$ corresponding to $x\in X(R)$ sends $a\colon R\to T$ to $X(a)(x)$, and if $\varphi\colon R\to S$ carries $x$ to $y$, naturality gives $\widetilde y=\widetilde x\circ\Spec(\varphi)$. To assemble all affine points and the ring maps between them into a single diagram, we use the category of elements.

{{< definition id="def-elements" title="The category of elements" >}}
For a functor $F\colon\mathcal C\to\mathsf{Set}$, its **category of elements** $\operatorname{El}(F)$ has objects $(c,x)$ with $x\in F(c)$, and morphisms $(c,x)\to(d,y)$ given by arrows $f\colon c\to d$ in $\mathcal C$ satisfying $F(f)(x)=y$, with identities and composition inherited from $\mathcal C$. This is the Grothendieck construction of a set-valued functor.
{{< /definition >}}

Arrows in $\operatorname{El}(X)$ follow the direction of ring homomorphisms, so passing to affine schemes via $\Spec$ reverses them once, giving a diagram $\operatorname{El}(X)^{\mathrm{op}}\to\mathsf{PStk}_k$, $(R,x)\mapsto\Spec R$.[^variance]

{{< theorem id="thm-density" title="Density of the Yoneda embedding" >}}
For any $X\in\mathsf{PStk}_k$, the morphisms $\widetilde x\colon\Spec R\to X$ induce an isomorphism in $\mathsf{PStk}_k$:
\[
    \operatorname*{colim}_{(R,x)\in\operatorname{El}(X)^{\mathrm{op}}}
      \Spec R\xrightarrow{\;\sim\;}X.
\]
{{< /theorem >}}

{{< proof >}}
Let $Y\in\mathsf{PStk}_k$. By the Yoneda lemma, a cocone from the diagram $\operatorname{El}(X)^{\mathrm{op}}\to\mathsf{PStk}_k$ to $Y$ assigns to each $(R,x)\in\operatorname{El}(X)$ a point $y_{(R,x)}\in Y(R)$ such that $Y(\varphi)(y_{(R,x)})=y_{(S,x')}$ for every morphism $\varphi\colon(R,x)\to(S,x')$. This coincides verbatim with the definition of a natural transformation $X\to Y$, giving a natural bijection
\[
    \Hom_{\mathsf{PStk}_k}(X,Y)
      \simeq\lim_{(R,x)\in\operatorname{El}(X)}\Hom_{\mathsf{PStk}_k}(\Spec R,Y)
\]
and establishing the universal property of the colimit.
{{< /proof >}}

Each affine piece $\Spec R$ carries its own linear algebra, namely the category $\mathsf{Mod}_R$ of $R$-modules. Since every equation functor $X$ is built as a colimit of affines $\Spec R$, we can assemble linear algebra over $X$ compatibly across its points. We return to the problem of recovering $R$-points from local $S$-points in [Stacks and local solutions](#stacks).

## Quasi-coherent modules on an equation functor {#quasi-coherent-modules}

Given a quasi-coherent sheaf $\mathcal M$ on a scheme $X$, pulling back along any affine point $x\colon\Spec R\to X$ produces an $R$-module $M_x$; if a ring map $\varphi\colon R\to S$ carries $x$ to $y$, functoriality of pullback yields a canonical isomorphism $M_x\otimes_R S\simeq M_y$. For an arbitrary equation functor we take this compatible system of modules as our definition.

### Semilinear maps and base change {#base-change}

{{< definition id="def-module" title="Modules on an equation functor" >}}
A **module** $M$ on $X\in\mathsf{PStk}_k$ assigns an $R$-module $M_x$ to each $(R,x)\in\operatorname{El}(X)$ and a $\varphi$-**semilinear map** $M_\varphi\colon M_x\to M_y$ to each morphism $\varphi\colon(R,x)\to(S,y)$—that is, an additive map satisfying
\[
    M_\varphi(rm)=\varphi(r)M_\varphi(m),
\]
subject to $M_{\mathrm{id}}=\mathrm{id}$ and $M_{\psi\circ\varphi}=M_\psi\circ M_\varphi$. A morphism $\eta\colon M\to N$ is a family of $R$-linear maps $\eta_x\colon M_x\to N_x$ satisfying $\eta_y\circ M_\varphi=N_\varphi\circ\eta_x$. We denote the resulting category by $\mathsf{Mod}(X)$.
{{< /definition >}}

To compare $M_x$ and $M_y$ over the same ring, extension of scalars extends each semilinear map $M_\varphi$ uniquely to an $S$-linear comparison map
\[
    \theta_\varphi\colon M_x\otimes_R S\longrightarrow M_y,
    \qquad m\otimes s\longmapsto s\,M_\varphi(m).
\]

{{< definition id="def-qcoh" title="Quasi-coherent modules" >}}
A module $M\in\mathsf{Mod}(X)$ is **{{< wiki "quasi-coherent-module" "quasi-coherent" >}}** if $\theta_\varphi$ is an isomorphism for every morphism $\varphi$ in $\operatorname{El}(X)$. These modules form the full subcategory $\mathsf{QCoh}(X)\subset\mathsf{Mod}(X)$.
{{< /definition >}}

{{< wiki "base-change-schemes" "Changing rings" >}} in two steps along $R\xrightarrow{\varphi}S\xrightarrow{\psi}T$ agrees with changing rings in one step along $\psi\circ\varphi$: under the canonical isomorphism $(M_x\otimes_R S)\otimes_S T\simeq M_x\otimes_R T$, evaluating on generators $m\otimes 1\otimes 1$ reduces $\theta_\psi\circ(\theta_\varphi\otimes_S\mathrm{id}_T)=\theta_{\psi\circ\varphi}$ directly to $M_{\psi\circ\varphi}=M_\psi\circ M_\varphi$ (and similarly for identities).

{{< proposition id="prop-affine-module" title="Quasi-coherent modules on an affine scheme" >}}
For any $A\in\mathsf{CAlg}_k$, evaluation at the universal point $\mathrm{id}_A\in(\Spec A)(A)$ gives an equivalence of categories
\[
    \mathsf{QCoh}(\Spec A)\xrightarrow{\;\sim\;}\mathsf{Mod}_A.
\]
{{< /proposition >}}

{{< proof >}}
Every $R$-point $x\colon A\to R$ is itself a morphism $(A,\mathrm{id}_A)\to(R,x)$ in $\operatorname{El}(\Spec A)$, so quasi-coherence provides natural isomorphisms $M_{\mathrm{id}_A}\otimes_A R\xrightarrow{\sim}M_x$. Conversely, given an $A$-module $N$, assigning $N\otimes_A R$ to $x\colon A\to R$ and $n\otimes r\mapsto n\otimes\varphi(r)$ to $\varphi\colon R\to S$ produces comparison maps equal to the canonical associativity isomorphisms $(N\otimes_A R)\otimes_R S\simeq N\otimes_A S$, hence a quasi-coherent module. These two functors are mutually quasi-inverse.
{{< /proof >}}

For general $X$, packaging the modules and their base-change isomorphisms together gives
\[
    \mathsf{QCoh}(X)\simeq
      \lim_{(R,x)\in\operatorname{El}(X)}\mathsf{Mod}_R.
\]
Here and below, limits of categories are **2-limits** (pseudolimits): an object consists of modules $M_x$ equipped with base-change isomorphisms $\theta_\varphi\colon M_x\otimes_R S\xrightarrow{\sim}M_y$ compatible with identities and composition, and a morphism is a family of linear maps commuting with them. Since extension of scalars is covariant in $R\to S$, the $\mathrm{op}$ from {{< thmref "thm-density" >}} cancels out.[^limit]

### The structure module, pullback and sections {#pullback}

The simplest quasi-coherent module assigns $R$ itself to each $(R,x)\in\operatorname{El}(X)$ and $\varphi$ to each morphism $\varphi$; this is the **structure module** $\mathcal O_X$, which is quasi-coherent since $R\otimes_R S\simeq S$. The **tensor product** of $M,N\in\mathsf{QCoh}(X)$ is defined pointwise by
\[
    (M\otimes_{\mathcal O_X}N)_x=M_x\otimes_R N_x;
\]
it remains quasi-coherent because tensor products commute with extension of scalars, with unit $\mathcal O_X$.

Along any morphism $f\colon Y\to X$ in $\mathsf{PStk}_k$, the **pullback** $f^\ast M$ of $M\in\mathsf{QCoh}(X)$ is given at $y\in Y(R)$ by
\[
    (f^\ast M)_y=M_{f_R(y)},
\]
inheriting the semilinear maps of $M$. Pullback preserves quasi-coherence and defines a functor $f^\ast\colon\mathsf{QCoh}(X)\to\mathsf{QCoh}(Y)$. For a map $\Spec B\to\Spec A$, it corresponds to $-\otimes_A B$ under {{< thmref "prop-affine-module" >}}; in particular, pulling back along $x\colon\Spec R\to X$ recovers $M_x$.

A **global section** of $M\in\mathsf{QCoh}(X)$ is a morphism $\mathcal O_X\to M$, and we write
\[
    \Gamma(X,M)\coloneqq\Hom_{\mathsf{QCoh}(X)}(\mathcal O_X,M).
\]
Evaluating at $1\in R=(\mathcal O_X)_x$ identifies $\Gamma(X,M)$ with the set of compatible families $(m_x)_{(R,x)\in\operatorname{El}(X)}$ satisfying $m_x\in M_x$ and $M_\varphi(m_x)=m_y$. Pointwise addition and scalar multiplication make $\Gamma(X,M)$ a $\Gamma(X,\mathcal O_X)$-module (and in particular a $k$-module).

## Quasi-coherent modules on $BG$ {#bg}

We have just expressed $\mathsf{QCoh}(X)$ as a 2-limit over all affine points of $X$. When $X$ already admits a smaller presentation as a colimit, can we compute $\mathsf{QCoh}(X)$ directly along that diagram? We test this on the classifying prestack $BG$ of a discrete group $G$.

### Geometric realisation of the nerve {#cech-nerve}

In this section we take $k=\mathbb Z$ and write $\ast=\Spec\mathbb Z$. View sets as discrete groupoids, and pass to the 2-category $\mathsf{PStk}^{\mathrm{gpd}}$ of prestacks valued in the 2-category $\mathsf{Grpd}$ of groupoids.

Given a discrete group $G$, write $\mathbb{\Delta}$ for the simplex category of finite non-empty linearly ordered sets $[n]=\{0,\ldots,n\}$ and order-preserving maps, and form the simplicial object $B_\bullet G\colon\mathbb{\Delta}^{\mathrm{op}}\to\mathsf{PStk}^{\mathrm{gpd}}$ with
\[
    B_n G=G^{\times n},\qquad B_0 G=\ast,
\]
where $G^{\times n}$ denotes the constant prestack, namely the coproduct of copies of $\ast$ indexed by the set $G^{\times n}$. Writing an $n$-simplex as $(g_1,\ldots,g_n)$, the outer face maps omit the first or last entry, the inner face maps replace consecutive entries $g_i,g_{i+1}$ by $g_{i+1}g_i$, and the degeneracy maps insert the identity $1\in G$. We define the **classifying prestack** $BG$ as the geometric realisation (2-colimit in $\mathsf{PStk}^{\mathrm{gpd}}$):
\[
    BG\coloneqq |B_\bullet G|
      =\operatorname*{colim}_{[n]\in\mathbb{\Delta}^{\mathrm{op}}} G^{\times n}.
\]
Passing to groupoids is essential: an ordinary colimit of $B_\bullet G$ in sets would merely identify the single vertex with itself along every $g\in G$, collapsing back to $\ast$ and losing $G$ altogether.

Computed pointwise in $\mathsf{Grpd}$, this 2-colimit yields the same one-object groupoid for every ring $R$. Degree $0$ supplies the unique object $\bullet$, each $g\in G$ in degree $1$ supplies an automorphism of $\bullet$, and the degenerate edge gives the identity. A $2$-simplex $(g,h)$—pictured as a triangle $0\xrightarrow{g}1\xrightarrow{h}2$ whose edges (omitting vertices $2,0,1$) are $g,h,hg$—prescribes that $g$ followed by $h$ equals $hg$.[^bg-prestack]

Now examine the map $\ast\to BG$ from degree $0$. For every ring $R$, $\ast(R)$ is the terminal groupoid, so an object of the 2-fibre product (homotopy pullback) $\ast\times_{BG}\ast$ consists of the two points together with a chosen isomorphism between their images in $BG$; this yields the automorphisms of $\bullet$, so $\ast\times_{BG}\ast\simeq G$. Taking the strict pullback in the ordinary category of groupoids gives only a single point $\ast$; see [Synthetic Category Theory and Type Theory](/en/notes/synthetic-category-theory-and-type-theory/#display-maps-and-isofibrations) for the relation between homotopy pullbacks and isofibrations. More generally, the $(n+1)$-fold 2-fibre product of $\ast$ over $BG$ has $n$-tuples of composable automorphisms as objects, with projections forgetting an intermediate factor corresponding to composition of adjacent arrows. Hence $B_\bullet G$ is precisely the {{< wiki "cech-nerve" "Čech nerve" >}} of $\ast\to BG$.

### Limits of functor categories and representations {#representations}

For a groupoid-valued prestack $X\in\mathsf{PStk}^{\mathrm{gpd}}$, a quasi-coherent module still assigns an $R$-module $M_x$ to each $x\in X(R)$, while a morphism from $(R,x)$ to $(S,y)$ now consists of a ring map $\varphi\colon R\to S$ together with an isomorphism $\gamma\colon X(\varphi)(x)\xrightarrow{\sim}y$ in $X(S)$; the module supplies coherent base-change isomorphisms $M_x\otimes_R S\xrightarrow{\sim}M_y$ for all such pairs. In particular, the automorphism group of $x$ acts on $M_x$.

{{< lemma id="lem-qcoh-colimit" title="Quasi-coherent modules send colimits to limits" >}}
If $X\simeq\operatorname*{colim}_i X_i$ is a 2-colimit of groupoid-valued prestacks (over $\mathbb Z$ or any base ring $k$), then pullback induces an equivalence of categories
\[
    \mathsf{QCoh}(X)\xrightarrow{\;\sim\;}\lim_i\mathsf{QCoh}(X_i).
\]
{{< /lemma >}}

{{< proof >}}
For each commutative ring $R$, let $\mathcal M(R)=\mathsf{Mod}_R^{\simeq}$ be the groupoid of $R$-modules and their isomorphisms; extension of scalars makes $\mathcal M$ a groupoid-valued prestack. Since $\mathsf{QCoh}(X)^{\simeq}\simeq\Hom_{\mathsf{PStk}^{\mathrm{gpd}}}(X,\mathcal M)$, the universal property of the 2-colimit yields an equivalence of core groupoids. Replacing $\mathcal M(R)$ by the arrow groupoid $\mathcal M_{\mathrm{arr}}(R)\coloneqq(\mathsf{Mod}_R^{[1]})^{\simeq}$—whose objects are arbitrary $R$-linear maps and whose arrows are commutative squares with invertible vertical sides—gives an equivalence of arrow groupoids as well, so pullback is an equivalence of categories.
{{< /proof >}}

To compute $\mathsf{QCoh}(BG)$ directly from $\mathsf{QCoh}(\ast)\simeq\mathsf{Ab}$ ({{< thmref "prop-affine-module" >}}), apply {{< thmref "lem-qcoh-colimit" >}} to $BG=\operatorname*{colim}_{[n]\in\mathbb{\Delta}^{\mathrm{op}}}G^{\times n}$. Since a quasi-coherent module on $G^{\times n}$ is simply a family of abelian groups indexed by $G^{\times n}$, this gives
\[
    \mathsf{QCoh}(BG)\simeq
      \lim_{[n]\in\mathbb{\Delta}}\Fun(G^{\times n},\mathsf{Ab}),
\]
with cosimplicial transitions given by precomposition along the nerve $B_\bullet G$. Every functor category on the right shares the same target $\mathsf{Ab}$, while only the source varies. Just as in {{< thmref "lem-qcoh-colimit" >}}, comparing core and arrow groupoids shows that $\Fun(-,\mathsf{Ab})$ converts 2-colimits of groupoids into 2-limits of categories, and the 2-colimit of the sources is precisely the one-object groupoid $BG$:
\[
    \lim_{[n]\in\mathbb{\Delta}}\Fun(G^{\times n},\mathsf{Ab})
      \simeq\Fun(BG,\mathsf{Ab}).
\]

Finally, a functor $F\colon BG\to\mathsf{Ab}$ sends the unique object $\bullet$ to an abelian group $M$ and each arrow $g\in G$ to an automorphism $\rho(g)\in\operatorname{Aut}_{\mathsf{Ab}}(M)$. Preservation of composition on the $2$-simplex $(g,h)$ (with edges $g,h,hg$) and of the identity reads
\[
    \rho(h)\circ\rho(g)=\rho(hg),\qquad \rho(1)=\mathrm{id}_M.
\]
This is precisely a representation of $G$ on $M$, and natural transformations are $G$-equivariant homomorphisms.

{{< proposition id="prop-bg" title="Quasi-coherent modules and representations" >}}
For any discrete group $G$, there are canonical equivalences of categories
\[
    \mathsf{QCoh}(BG)\simeq\Fun(BG,\mathsf{Ab})
      \simeq\mathsf{Rep}_{\mathbb Z}(G),
\]
where $\mathsf{Rep}_{\mathbb Z}(G)$ is the category of representations of $G$ on arbitrary abelian groups. Over a general base $\Spec k$, defining the constant classifying prestack $BG_k$ in the same way replaces $\mathsf{Ab}$ by $\mathsf{Mod}_k$ and yields $\mathsf{QCoh}(BG_k)\simeq\mathsf{Rep}_k(G)$.
{{< /proposition >}}

Let $S_3$ permute the basis of $M=\mathbb Z^3$ by $\rho(g)e_i=e_{g(i)}$. Applying $g$ first makes $g(i)$ the input to $h$. The composite is $hg$, with the first operation on the right.

{{< equations-figure "action" >}}

Under {{< thmref "prop-bg" >}}, the structure module $\mathcal O_{BG}$ corresponds to $\mathbb Z$ with the trivial $G$-action. A global section $\mathcal O_{BG}\to M$ is a $G$-equivariant homomorphism $\mathbb Z\to M$, uniquely determined by the image $m\in M$ of $1$ subject to $\rho(g)m=m$ for all $g\in G$; hence
\[
    \Gamma(BG,M)\simeq M^G.
\]
For $C_2=\{1,\sigma\}$ acting on $\mathbb Z$, both the trivial action $\rho(\sigma)=+1$ and the sign action $\rho(\sigma)=-1$ satisfy $\rho(\sigma)^2=1$. A global section must already be fixed after one application. This gives all integers for the trivial action, and only $0$ for the sign action since $-m=m$.

## Stacks and local solutions {#stacks}

Return now to an arbitrary base ring $k$ and a set-valued equation functor $X\in\mathsf{PStk}_k$. Our opening question—recovering solutions over $R$ from solutions over $S$—remains open. The colimit presentation in {{< thmref "thm-density" >}} requires knowing $X$ on every test ring, including the very set $X(R)$ we want to determine. Can we pick a small family of ring maps $R\to S_i$, solve over each $S_i$, and glue the solutions back?

### Zariski localisation and covering sieves {#zariski}

Suppose $f_1,\ldots,f_n\in R$ generate the unit ideal $(f_1,\ldots,f_n)=R$, corresponding geometrically to a cover of $\Spec R$ by basic opens $D(f_i)=\Spec R_{f_i}$. Choose local solutions $x_i\in X(R_{f_i})$. If they come from a single $x\in X(R)$, then under the isomorphism $R_{f_i}\otimes_R R_{f_j}\simeq R_{f_if_j}$ the images of $x_i$ and $x_j$ in $X(R_{f_if_j})$ must coincide. Compatible families form the equaliser on the right of
\[
    X(R)\longrightarrow
    \operatorname{Eq}\!\left(
      \prod_{i=1}^n X(R_{f_i})\rightrightarrows
      \prod_{i,j=1}^n X(R_{f_if_j})\right),
\]
where the two arrows in component $(i,j)$ restrict the $i$th and $j$th solutions respectively. **Descent** for this cover means that the displayed map is bijective: every compatible family of local solutions arises from a unique global solution.

Which test homomorphisms $R\to S$ factor through one of these localisations? By the universal property of localisation, precisely those for which at least one $f_i$ becomes a unit in $S$—a condition closed under postcomposition with any $S\to T$.

{{< definition id="def-sieve" title="Sieves and the Zariski topology" >}}
A **sieve** on $\Spec R$ is a subfunctor $\mathcal U\hookrightarrow\Spec R$: it selects a subset of $\Hom_{\mathsf{CAlg}_k}(R,S)$ for each $S$, closed under postcomposition. The sieve generated by a family $(R\to S_i)_{i\in I}$ consists of all maps factoring through some $S_i$.

A **Zariski covering sieve** is a sieve containing the sieve generated by a finite basic open cover $(R\to R_{f_i})_{i=1}^n$ with $(f_1,\ldots,f_n)=R$. These covering sieves define the **Zariski topology** on $\mathsf{Aff}_k$.
{{< /definition >}}

Finite families suffice because any expression for $1$ as an $R$-linear combination of the $f_i$ uses only finitely many of them; we also allow the empty cover, which covers $\Spec 0$. A covering sieve need not contain every map out of $R$: for $R=\mathbb Z$ with $f_1=2,f_2=3$, we have $3-2=1$, yet $\mathrm{id}_{\mathbb Z}\colon\mathbb Z\to\mathbb Z$ factors through neither $\mathbb Z[1/2]$ nor $\mathbb Z[1/3]$. Recovering a global point from compatible points on the sieve is therefore a genuine gluing problem.

### Faithfully flat base change {#faithfully-flat}

Consider now a single ring homomorphism $R\to S$. With only one piece, where is the overlap? Take the fibre product of $\Spec S$ with itself over $\Spec R$. Its ring of functions is $S\otimes_R S$, carrying two canonical homomorphisms
\[
    p_1,p_2\colon S\rightrightarrows S\otimes_R S,
    \qquad p_1(s)=s\otimes 1,\quad p_2(s)=1\otimes s.
\]
If $x\in X(S)$ comes from $X(R)$, then $X(p_1)(x)=X(p_2)(x)$ since $p_1$ and $p_2$ agree on $R$. For a localisation $R\to R_f$ we have $R_f\otimes_R R_f\simeq R_f$ and $p_1=p_2$ automatically; for $\mathbb R\hookrightarrow\mathbb C$, the self-overlap carries a non-trivial constraint.

{{< example id="ex-conjugation" title="Complex conjugation on the overlap" >}}
Writing the second copy of $\mathbb C$ as $\mathbb R[T]/(T^2+1)$ and evaluating $T$ at $i$ and $-i$ over the first copy produces the ring isomorphism
\[
    \mathbb C\otimes_{\mathbb R}\mathbb C
      \xrightarrow{\;\sim\;}\mathbb C\times\mathbb C,
    \qquad z\otimes w\longmapsto(zw,z\bar w).
\]
Under this isomorphism,
\[
    p_1(z)=(z,z),\qquad p_2(z)=(z,\bar z).
\]
Comparing the images of $(a,b)$ coordinatewise on our opening curve $y^2=x^3-x$ gives $(a,b)=(\bar a,\bar b)$, recovering the complex conjugation test. For the equation $z^2+1=0$, the solution $i$ maps to $(i,i)$ and $(i,-i)$; neither $i$ nor $-i$ descends to $\mathbb R$.
{{< /example >}}

Conversely, compatibility on the self-overlap alone does not ensure descent. Even for a single unconstrained variable, the element $1/2\in\mathbb Z[1/2]$ trivially passes the overlap test for $\mathbb Z\to\mathbb Z[1/2]$ yet does not lie in $\mathbb Z$, because $D(2)$ misses part of $\Spec\mathbb Z$.

{{< definition id="def-fpqc" title="Faithful flatness and the fpqc topology" >}}
A ring homomorphism $R\to S$ is **faithfully flat** if extension of scalars
\[
    -\otimes_R S\colon\mathsf{Mod}_R\longrightarrow\mathsf{Mod}_S
\]
is exact and faithful (equivalently, a sequence of $R$-modules is exact if and only if it becomes exact after tensoring with $S$). Geometrically, this means that $\Spec S\to\Spec R$ is flat and surjective on prime spectra.

An **fpqc covering sieve** is a sieve containing the sieve generated by a finite family $(R\to S_i)_{i\in I}$ for which $R\to\prod_{i\in I}S_i$ is faithfully flat, with the empty product taken to be the zero ring. These sieves define the **fpqc topology** on $\mathsf{Aff}_k$.
{{< /definition >}}

For a finite family, $R\to\prod_i S_i$ is faithfully flat precisely when each $R\to S_i$ is flat and $\coprod_i\Spec S_i\to\Spec R$ is surjective on prime spectra, so every Zariski covering sieve is an fpqc covering sieve. Both classes of covering families are stable under base change and composition, defining Grothendieck topologies.[^fpqc] Descent for a finite covering family reads
\[
    X(R)\xrightarrow{\;\sim\;}
    \operatorname{Eq}\!\left(
      \prod_i X(S_i)\rightrightarrows
      \prod_{i,j}X(S_i\otimes_R S_j)\right);
\]
even for a single homomorphism $R\to S$, the pair $X(S)\rightrightarrows X(S\otimes_R S)$ remains.

Multiplication by $t^2$ on $k[t]$ is injective. Tensoring with a $k[t]$-module $M$ gives multiplication by $t^2$ on $M$. Is this map still injective?

{{< breakable-proof "flat" >}}

### $\tau$-stacks and descent for affine schemes {#tau-equations}

Let $\tau$ be a Grothendieck topology on $\mathsf{Aff}_k$. For a covering sieve $\mathcal U\hookrightarrow\Spec R$, a natural transformation $\mathcal U\to X$ picks a solution $x_a\in X(S)$ for each $a\colon R\to S$ in $\mathcal U$ such that $x_{\varphi\circ a}=X(\varphi)(x_a)$—a compatible family of local solutions on the sieve.

{{< definition id="def-stack" title="Set-valued stacks" >}}
An equation functor $X\in\mathsf{PStk}_k$ is a set-valued **$\tau$-stack** if for every $R\in\mathsf{CAlg}_k$ and every $\tau$-covering sieve $\mathcal U\hookrightarrow\Spec R$, the restriction map
\[
    X(R)\simeq\Hom_{\mathsf{PStk}_k}(\Spec R,X)
      \longrightarrow\Hom_{\mathsf{PStk}_k}(\mathcal U,X)
\]
is bijective.
{{< /definition >}}

For set-valued functors this is the usual sheaf condition: the topology $\tau$ specifies which covers may be used to solve locally, and descent guarantees that compatible local solutions glue uniquely to a global solution (whether local solutions exist at all still depends on the equation).

{{< lemma id="lem-cover-to-sieve" title="From covering families to sieves" >}}
Let $\tau$ be either the Zariski or the fpqc topology. An equation functor $X\in\mathsf{PStk}_k$ is a $\tau$-stack if and only if for every $R\in\mathsf{CAlg}_k$ and every finite $\tau$-covering family $(R\to S_i)_{i\in I}$, the canonical map
\[
    X(R)\longrightarrow
    \operatorname{Eq}\!\left(
      \prod_{i\in I}X(S_i)\rightrightarrows
      \prod_{i,j\in I}X(S_i\otimes_R S_j)\right)
\]
is bijective.
{{< /lemma >}}

{{< proof >}}
First consider the sieve generated by a finite family $(R\to S_i)_{i\in I}$. Given a compatible family $(x_i)$ in the equaliser, assign to any $R\to T$ factoring through $S_i$ the image of $x_i$ in $X(T)$; a second factorisation through $S_j$ (including $i=j$) combines with the first to produce a ring map $S_i\otimes_R S_j\to T$, so compatibility ensures the two images agree. This identifies natural transformations from the generated sieve with the equaliser, establishing necessity.

Conversely, assume the equaliser condition holds for every finite $\tau$-covering family, and let $\mathcal U$ be any covering sieve containing the sieve generated by $(R\to S_i)_{i\in I}$. Glue over the generating family first to obtain a unique $x\in X(R)$. For any $a\colon R\to T$ in $\mathcal U$, compare $X(a)(x)$ with the prescribed point $x_a$ over the base-changed cover $(T\to T\otimes_R S_i)_{i\in I}$. Every composite $R\to T\to T\otimes_R S_i$ factors through $S_i$ and hence lies in the generating sieve, so the two images agree on each piece; injectivity in the equaliser condition gives $X(a)(x)=x_a$.
{{< /proof >}}

What if we remember only whether a solution exists, discarding the solutions themselves? On $\mathbb R$-algebras, let $P(S)$ be a singleton $\{\ast\}$ if $z^2+1=0$ has a solution in $S$, and empty otherwise. This is a well-defined equation functor, yet over the faithfully flat cover $\mathbb R\hookrightarrow\mathbb C$ the unique element of $P(\mathbb C)$ trivially equalises the two maps to the overlap while $P(\mathbb R)=\varnothing$. Collapsing $\{i,-i\}$ to a point erases the distinction seen in {{< thmref "ex-conjugation" >}}, so $P$ fails fpqc descent.

To prove fpqc descent for affine schemes (and for modules in the next section), we isolate the basic exact sequence for faithfully flat base change.

{{< lemma id="lem-ff-exact" title="Exactness for faithfully flat base change" >}}
If $R\to S$ is a faithfully flat ring homomorphism, then for every $R$-module $M$ the sequence
\[
    0\longrightarrow M\xrightarrow{\;\iota\;}M\otimes_R S
      \xrightarrow{\;d\;}M\otimes_R S\otimes_R S
\]
is exact, where $\iota(m)=m\otimes 1$ and $d(m\otimes s)=m\otimes s\otimes 1-m\otimes 1\otimes s$.
{{< /lemma >}}

{{< proof >}}
By faithful flatness, it suffices to check exactness after tensoring on the right with one more copy of $S$. Multiplying the last two factors ($m\otimes s\otimes t\mapsto m\otimes st$) gives a left inverse to $\iota\otimes\mathrm{id}_S$, which is therefore injective. If $\sum_i m_i\otimes s_i\otimes t_i\in\ker(d\otimes\mathrm{id}_S)$, then
\[
    \sum_i m_i\otimes s_i\otimes 1\otimes t_i
      =\sum_i m_i\otimes 1\otimes s_i\otimes t_i.
\]
Multiplying the last two factors on both sides yields
\[
    \sum_i m_i\otimes s_i\otimes t_i
      =\sum_i m_i\otimes 1\otimes s_it_i
      =(\iota\otimes\mathrm{id}_S)\!\left(\sum_i m_i\otimes s_it_i\right),
\]
so the kernel lies in the image of $\iota\otimes\mathrm{id}_S$.
{{< /proof >}}

{{< proposition id="prop-affine-descent" title="Descent for affine schemes" >}}
Every affine scheme $\Spec A$ is an fpqc stack, and hence also a Zariski stack.
{{< /proposition >}}

{{< proof >}}
By {{< thmref "lem-cover-to-sieve" >}}, it suffices to check finite fpqc covering families $(R\to S_i)_{i\in I}$. For a single faithfully flat map $R\to S$, applying {{< thmref "lem-ff-exact" >}} to $M=R$ shows that $R\to S\rightrightarrows S\otimes_R S$ is an equaliser in $\mathsf{CAlg}_k$; since $\Hom_{\mathsf{CAlg}_k}(A,-)$ preserves limits, the equaliser condition follows. For a general finite family, put $S=\prod_{i\in I}S_i$, which is faithfully flat over $R$. The canonical isomorphisms
\[
    \Hom_{\mathsf{CAlg}_k}\!\left(A,\prod_i S_i\right)
      \simeq\prod_i\Hom_{\mathsf{CAlg}_k}(A,S_i),\qquad
    S\otimes_R S\simeq\prod_{i,j}(S_i\otimes_R S_j)
\]
reduce the family to the single faithfully flat map $R\to S$. The empty cover holds since $\Hom_{\mathsf{CAlg}_k}(A,0)=\{\ast\}$.
{{< /proof >}}

Reducing a finite covering family $(R\to S_i)$ to the single faithfully flat homomorphism $R\to S=\prod_i S_i$ requires $X$ to send finite products of rings to finite products of sets. This holds automatically for representable functors $\Spec A$, and holds for a general equation functor once it satisfies Zariski descent.

## Descent for modules and isomorphisms on overlaps {#module-descent}

How does the equaliser change when we pass from solutions to modules? Fix a faithfully flat ring homomorphism $R\to S$, and write $B=S\otimes_R S$ with its canonical maps $p_1,p_2\colon S\rightrightarrows B$. Given an $S$-module $N$ arising as $M\otimes_R S$, its two pullbacks $p_1^\ast N=N\otimes_{S,p_1}B$ and $p_2^\ast N=N\otimes_{S,p_2}B$ are both canonically isomorphic to $M\otimes_R B$. To recover $M$ from $N$, we must specify this identification as part of the data.

{{< definition id="def-descent-datum" title="Descent data for modules" >}}
Let $R\to S$ be a ring homomorphism, set $B=S\otimes_R S$ and $C=S\otimes_R S\otimes_R S$, and let $p_{ij}\colon B\to C$ ($1\leq i\lt j\leq 3$) insert the two factors of $B$ into positions $i$ and $j$ of $C$, placing $1$ in the remaining slot. A **descent datum** for $S/R$ consists of an $S$-module $N$ and a $B$-linear isomorphism
\[
    \alpha\colon N\otimes_{S,p_1}B
      \xrightarrow{\;\sim\;}N\otimes_{S,p_2}B
\]
satisfying the **cocycle condition** on the triple overlap $C$:
\[
    p_{23}^\ast\alpha\circ p_{12}^\ast\alpha=p_{13}^\ast\alpha.
\]
Morphisms of descent data are $S$-linear maps compatible with the descent isomorphisms; write $\operatorname{Desc}(S/R)$ for this category.
{{< /definition >}}

Between two equal elements of a set there is no choice of how to identify them; between two isomorphic modules there may be many isomorphisms, so on the triple overlap we must require that passing from the first factor to the third via the second agrees with passing directly. Thus $\operatorname{Desc}(S/R)$ is the 2-limit $\lim_{[n]\in\mathbb{\Delta}}\mathsf{Mod}_{S^{\otimes_R(n+1)}}$ along the Čech nerve $\Spec(S^{\otimes_R(\bullet+1)})$ of $R\to S$, the same mechanism used on $B_\bullet G$; because module categories are 1-categories (with no higher morphisms between morphisms), this 2-limit truncates naturally at $n=2$.

{{< theorem id="thm-module-descent" title="Faithfully flat descent for modules" >}}
If $R\to S$ is faithfully flat, extension of scalars together with its canonical descent isomorphism gives an equivalence of categories
\[
    \mathsf{Mod}_R\xrightarrow{\;\sim\;}\operatorname{Desc}(S/R).
\]
Its quasi-inverse sends $(N,\alpha)$ to the $R$-module
\[
    M=\{n\in N\mid \alpha(n\otimes 1)=n\otimes 1\},
\]
where $n\otimes 1$ lies in $p_1^\ast N$ on the left and in $p_2^\ast N$ on the right.
{{< /theorem >}}

The invariant submodule mirrors the equaliser of [Stacks and local solutions](#stacks): we still send an element to the overlap in two ways, first applying $\alpha$ to place both images in the same module before testing whether they agree.[^descent]

{{< proof >}}
Starting from $N=M_0\otimes_R S$ with its canonical descent isomorphism, the condition $\alpha(n\otimes 1)=n\otimes 1$ cuts out precisely the kernel of $d$ in {{< thmref "lem-ff-exact" >}}, recovering $M_0$ naturally.

Conversely, let $(N,\alpha)$ be a descent datum. Identify $p_2^\ast N$ with $N\otimes_R S$ via $n\otimes(s\otimes t)\mapsto tn\otimes s$ (under which $s\otimes 1\in B$ acts on the right as $1\otimes s$), and define $R$-linear maps
\[
    \delta(n)=\alpha(n\otimes 1),\qquad \iota(n)=n\otimes 1.
\]
Then $M=\ker(\delta-\iota)$, and $B$-linearity of $\alpha$ yields $\delta(sn)=(1\otimes s)\delta(n)$. Pulling $\alpha$ back along multiplication $B\to S$ gives an automorphism of $N$, and pulling the cocycle condition back along multiplication $C\to S$ shows that it is idempotent; since $\alpha$ is invertible, it must be $\mathrm{id}_N$. In terms of $\delta$, this reads $\mu\circ\delta=\mathrm{id}_N$, where $\mu\colon N\otimes_R S\to N$ sends $n\otimes s$ to $sn$.

Write $\delta(n)=\sum_j n_j\otimes s_j$. On the triple overlap (writing $q_3\colon S\to C$, $s\mapsto 1\otimes 1\otimes s$, and identifying $q_3^\ast N$ with $N\otimes_R S\otimes_R S$ via $n\otimes(a\otimes b\otimes c)\mapsto cn\otimes b\otimes a$), transporting $n$ from the first factor to the third via the second gives $\sum_j\delta(n_j)\otimes s_j$, whereas going directly from the first to the third gives $\sum_j n_j\otimes 1\otimes s_j$; the cocycle condition therefore translates into
\[
    (\delta\otimes\mathrm{id}_S)\circ\delta
      =(\iota\otimes\mathrm{id}_S)\circ\delta.
\]
By flatness of $R\to S$, tensoring $0\to M\to N\xrightarrow{\delta-\iota}N\otimes_R S$ with $S$ preserves the kernel, so $\delta(n)\in M\otimes_R S$ for all $n\in N$.

Restricting $\mu$ gives an $S$-linear map $M\otimes_R S\to N$, $m\otimes s\mapsto sm$. Its two composites with $\delta$ satisfy $\mu\circ\delta=\mathrm{id}_N$ and $\delta(sm)=(1\otimes s)\delta(m)=m\otimes s$, showing that they are mutually inverse $S$-linear isomorphisms carrying the canonical descent datum on $M\otimes_R S$ to $\alpha$. Since morphisms of descent data preserve $\ker(\delta-\iota)$, the isomorphism is natural, completing the equivalence.
{{< /proof >}}

For a finite fpqc covering family $(R\to S_i)_{i\in I}$, a descent datum consists of $S_i$-modules $N_i$, isomorphisms $\alpha_{ij}$ over $S_i\otimes_R S_j$, and the cocycle condition over $S_i\otimes_R S_j\otimes_R S_\ell$. Putting $S=\prod_i S_i$, the equivalences $\mathsf{Mod}_S\simeq\prod_i\mathsf{Mod}_{S_i}$ and $S\otimes_R S\simeq\prod_{i,j}(S_i\otimes_R S_j)$ package these data into a single descent datum $(N,\alpha)$ for the faithfully flat homomorphism $R\to S$.

{{< corollary id="cor-sieve" title="Quasi-coherent modules on a covering sieve" >}}
For any $R\in\mathsf{CAlg}_k$ and any fpqc covering sieve $\mathcal U\hookrightarrow\Spec R$, restriction gives equivalences of categories
\[
    \mathsf{Mod}_R\xrightarrow{\;\sim\;}\mathsf{QCoh}(\mathcal U)
      \simeq\lim_{(S,u)\in\operatorname{El}(\mathcal U)}\mathsf{Mod}_S.
\]
In particular, this holds for every Zariski covering sieve.
{{< /corollary >}}

{{< proof >}}
Choose a finite fpqc covering family $(R\to S_i)_{i\in I}$ in $\mathcal U$, and write $M_T$ for $M_{(T,u)}$. Given $M\in\mathsf{QCoh}(\mathcal U)$, set $N_i=M_{S_i}$; on each overlap $S_i\otimes_R S_j$, quasi-coherence provides canonical isomorphisms $N_i\otimes_{S_i}(S_i\otimes_R S_j)\xrightarrow{\sim}M_{S_i\otimes_R S_j}\xleftarrow{\sim}N_j\otimes_{S_j}(S_i\otimes_R S_j)$, defining a descent datum whose cocycle condition follows from compatibility with composition. Applying {{< thmref "thm-module-descent" >}} to $S=\prod_i S_i$ yields an $R$-module $M_0$ with compatible isomorphisms $M_0\otimes_R S_i\xrightarrow{\sim}N_i$.

For any $u\colon R\to T$ in $\mathcal U$, the modules $M_0\otimes_R T$ and $M_T$ are canonically isomorphic via $M_{T\otimes_R S_i}$ over the base-changed fpqc cover $(T\to T\otimes_R S_i)_{i\in I}$; by descent for morphisms in {{< thmref "thm-module-descent" >}}, these descend to a unique isomorphism $M_0\otimes_R T\xrightarrow{\sim}M_T$. For any morphism $T\to T'$ in $\mathcal U$, comparing over the cover $(T'\to T'\otimes_R S_i)$ and invoking uniqueness shows that these isomorphisms are natural in $T$; the same argument on module homomorphisms establishes full faithfulness.
{{< /proof >}}

Consequently, for any equation functor $X$ and any point $x\in X(R)$, one may compute $M_x$ by restricting $x$ to a Zariski or fpqc cover of $\Spec R$ and gluing back from the local modules and their descent data. This relies solely on descent for modules and is independent of whether $X$ itself is a stack.

## Line bundles on the projective line {#projective-line}

### Quotient lines and two affine charts {#quotient-lines}

Over a field, a point of the {{< wiki "projective-line" "projective line" >}} is specified by homogeneous coordinates; over an arbitrary commutative ring $R$, the line spanned by those coordinates need not admit a global basis and is instead an invertible module.[^projective]

{{< definition id="def-p1" title="The projective line" >}}
An $R$-point of the **projective line** $\mathbb P^1_k\in\mathsf{PStk}_k$ is an isomorphism class $[L,q]$ of pairs consisting of an invertible $R$-module $L$ (a finitely generated projective $R$-module locally of rank one) and a surjection $q\colon R^2\twoheadrightarrow L$. An isomorphism $\lambda\colon L\xrightarrow{\sim}L'$ must satisfy $\lambda\circ q=q'$, so it is unique when it exists by surjectivity of $q$. Base change along $R\to S$ sends $[L,q]$ to $[L\otimes_R S,q\otimes_R S]$.
{{< /definition >}}

Write $s_0=q(1,0)$ and $s_1=q(0,1)$, playing the role of homogeneous coordinates $[s_0:s_1]$. Whenever $s_0$ generates the invertible module $L$, it is a basis of $L$ and we can write $s_1=t s_0$ uniquely; conversely, every $t\in R$ defines a {{< wiki "quotient-line" "quotient line" >}} with coordinates $1,t$. Repeating with $s_1$ produces the two standard affine charts
\[
    U_0=\Spec k[t],\qquad U_\infty=\Spec k[u],
\]
with $s_0=u s_1$ on $U_\infty$. On the overlap $U_0\cap U_\infty$ both sections are bases, so $u=t^{-1}$ and $U_0\cap U_\infty=\Spec k[t,t^{-1}]$.

An $R$-point need not lie in either chart: over $R=\mathbb Z$, the surjection $\mathbb Z^2\twoheadrightarrow\mathbb Z$ sending $(a,b)$ to $2a+3b$ has coordinates generating $\mathbb Z$ jointly, yet neither is a basis—bringing back our earlier Zariski cover $D(2),D(3)$ of $\Spec\mathbb Z$. Even so, quasi-coherent modules on $\mathbb P^1_k$ are completely described by the two charts.

{{< proposition id="ex-charts" title="Quasi-coherent modules on the two standard charts" >}}
Write $D=k[t,t^{-1}]$, viewed as a $k[u]$-algebra via $u\mapsto t^{-1}$. Restriction to $U_0$, $U_\infty$ and $U_0\cap U_\infty$ gives an equivalence between $\mathsf{QCoh}(\mathbb P^1_k)$ and the category of triples $(N_0,N_\infty,\beta)$, where $N_0$ is a $k[t]$-module, $N_\infty$ is a $k[u]$-module, and
\[
    \beta\colon N_0\otimes_{k[t]}D
      \xrightarrow{\;\sim\;}N_\infty\otimes_{k[u]}D
\]
is a $D$-linear isomorphism, with morphisms given by pairs of module homomorphisms compatible with $\beta$.
{{< /proposition >}}

{{< proof >}}
Let $U=U_0\cup U_\infty\hookrightarrow\mathbb P^1_k$ be the union as subfunctors. Since colimits in $\mathsf{PStk}_k$ are computed pointwise, $U\simeq U_0\sqcup_{U_0\cap U_\infty}U_\infty$ is a pushout—and also a 2-pushout in $\mathsf{PStk}_k^{\mathrm{gpd}}$, because the inclusions $U_0\cap U_\infty\hookrightarrow U_0,U_\infty$ are pointwise injective. By {{< thmref "lem-qcoh-colimit" >}} and {{< thmref "prop-affine-module" >}}, $\mathsf{QCoh}(U)$ is equivalent to the 2-pullback $\mathsf{Mod}_{k[t]}\times_{\mathsf{Mod}_D}\mathsf{Mod}_{k[u]}$, namely the category of triples $(N_0,N_\infty,\beta)$.

It remains to see that restriction $\mathsf{QCoh}(\mathbb P^1_k)\to\mathsf{QCoh}(U)$ is an equivalence. For any $R$-point $x=[L,q]$, cover $\Spec R$ by finitely many basic opens on which $L$ is free; on each localised ring the coordinates of $s_0,s_1$ in a chosen basis generate the unit ideal, so localising further at each coordinate and clearing denominators yields a finer finite basic open cover on whose pieces either $s_0$ or $s_1$ is a basis. Thus the pullback sieve $\mathcal U_x=x^{-1}(U)\hookrightarrow\Spec R$ is a Zariski covering sieve. By {{< thmref "cor-sieve" >}}, any object of $\mathsf{QCoh}(U)$ extends uniquely across $\mathcal U_x$ to an $R$-module $M_x$, and uniqueness in descent for morphisms ensures compatibility with base change and morphisms, yielding the quasi-inverse.
{{< /proof >}}

Geometrically, $\mathbb P^1_k$ is the Zariski sheafification of the union $U_0\cup U_\infty$; {{< thmref "ex-charts" >}} reflects the fact that, thanks to Zariski descent for modules, $\mathsf{QCoh}$ sees no difference before and after sheafification.

### Twisting sheaves and global sections {#twisting-sheaves}

Taking the canonical representative $L=R^2/\ker q$ at each point $x=[L,q]$ defines the twisting sheaf $\mathcal O(1)$. More generally, for every integer $n\in\mathbb Z$ we set
\[
    \mathcal O(n)_x\coloneqq L^{\otimes n},
\]
with $L^{\otimes 0}=R$ and $L^{\otimes n}=(L^\vee)^{\otimes(-n)}$ for $n\lt 0$ (canonically isomorphic to $\Hom_R(L^{\otimes(-n)},R)$). Since $L$ is invertible, both tensor powers and duals commute canonically with base change, giving coherent isomorphisms $L^{\otimes n}\otimes_R S\simeq(L\otimes_R S)^{\otimes n}$, so $\mathcal O(n)$ is quasi-coherent.

Let us compute its gluing data under {{< thmref "ex-charts" >}}. On $U_0=\Spec k[t]$ and $U_\infty=\Spec k[u]$, take the $n$th tensor powers $e_0,e_\infty$ of $s_0,s_1$ as bases (using $(-n)$th powers of the dual bases when $n\lt 0$), so that $N_0=k[t]e_0$ and $N_\infty=k[u]e_\infty$. On the overlap $U_0\cap U_\infty$, the relation $s_1=t s_0$ (and hence $s_1^\vee=t^{-1}s_0^\vee$) gives $e_\infty=t^n e_0$ for every integer $n$. Expressing $e_0$ in terms of $e_\infty$ changes the sign of the exponent, giving the gluing isomorphism
\[
    \beta_n\colon D e_0\xrightarrow{\;\sim\;}D e_\infty,
    \qquad e_0\longmapsto t^{-n}e_\infty.
\]

By {{< thmref "ex-charts" >}}, a global section $\mathcal O_{\mathbb P^1_k}\to\mathcal O(n)$ consists of local sections $a(t)e_0\in k[t]e_0$ and $b(u)e_\infty\in k[u]e_\infty$ satisfying $\beta_n(a(t)e_0)=b(t^{-1})e_\infty$ over $D$. Substituting $\beta_n(e_0)=t^{-n}e_\infty$, comparing coefficients and multiplying both sides by $t^n$ (expressing both sides in the first basis $e_0$) reduces this to the Laurent polynomial identity
\[
    a(t)=t^n b(t^{-1})\in D=k[t,t^{-1}].
\]
Only non-negative powers of $t$ appear on the left, while only powers of degree at most $n$ appear on the right. Which powers appear on both sides?

{{< equations-figure "powers" >}}

Each common power $t^j$ ($0\leq j\leq n$) produces the compatible pair $(t^j e_0,u^{n-j}e_\infty)$, yielding:

{{< proposition id="prop-p1-sections" title="Global sections of twisting sheaves" >}}
For any commutative base ring $k$ and any integer $n\in\mathbb Z$,
\[
    \Gamma(\mathbb P^1_k,\mathcal O(n))\simeq
    \begin{cases}
      k^{n+1}, & n\geq 0,\\
      0, & n\lt 0.
    \end{cases}
\]
{{< /proposition >}}

At $n=-2$ in the diagram, the two charts share no common power, and differences $a(t)-t^{-2}b(t^{-1})$ of local sections miss precisely the monomial $t^{-1}$. Asking which sections on the overlap $U_0\cap U_\infty$ fail to be differences of local sections leads directly to $H^1(\mathbb P^1_k,\mathcal O(-2))$ at the opening of [Sheaf Cohomology as Sheafification](/en/notes/sheaf-cohomology-as-sheafification/).[^sections]

[^curve]: Adding $O$ gives an elliptic curve $E$. Its [Mordell–Weil group](https://www.lmfdb.org/EllipticCurve/Q/32/a/3) is $E(\mathbb Q)\simeq(\mathbb Z/2)^2$; removing $O$ leaves the three points shown. For the picture we may take $E(\mathbb C)\simeq\mathbb C/(\mathbb Z+i\mathbb Z)$ with conjugation induced by $z\mapsto\bar z$, whose fixed points satisfy $2\operatorname{Im}z\in\mathbb Z$ and form two circles. The fundamental domain is shifted so that $O$ lies in the interior. See also the [preface to *Algebraic Geometry: A Functor-of-Points Viewpoint*](/papers/notes/AG.pdf#page=7).

[^size]: Strictly speaking, we fix a Grothendieck universe in which all commutative rings and modules under discussion live, passing to a larger universe whenever we form large categories such as the groupoid of all $R$-modules.

[^variance]: The [convention following Definition 1.1.8 in the lecture notes](/papers/notes/AG.pdf#page=19) starts from presheaves on affines, so its $\operatorname{El}(X)$ is our $\operatorname{El}(X)^{\mathrm{op}}$.

[^limit]: See [Definition 3.1.9 in the lecture notes](/papers/notes/AG.pdf#page=107).

[^bg-prestack]: Here $BG$ is the constant groupoid-valued prestack rather than the classifying stack of $G$-torsors (its Zariski or fpqc stackification). By the module descent results developed below, however, stackification does not change $\mathsf{QCoh}$, so both carry equivalent categories of quasi-coherent modules.

[^fpqc]: See the Stacks Project, [Lemma 34.9.2](https://stacks.math.columbia.edu/tag/03L7) and [Lemma 7.48.1](https://stacks.math.columbia.edu/tag/00ZC).

[^descent]: For a single faithfully flat map see the Stacks Project, [Proposition 35.3.9](https://stacks.math.columbia.edu/tag/023N); for general fpqc covers see [Proposition 35.5.2](https://stacks.math.columbia.edu/tag/023T).

[^projective]: See the Stacks Project, [Lemma 27.13.1](https://stacks.math.columbia.edu/tag/01NE) and [Remark 3.4.7 in the lecture notes](/papers/notes/AG.pdf#page=124).

[^sections]: For twists on projective space over an arbitrary base ring see the Stacks Project, [Lemma 30.8.1](https://stacks.math.columbia.edu/tag/01XT).
