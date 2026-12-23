---
title: "Animation: From Product-Preserving Presheaves to Animated Rings"
slug: animation-and-animated-rings
date: 2026-12-18
lastmod: 2026-12-18
isCJKLanguage: false
math: true
draft: false
description: "How do classical algebraic structures built on sets lift to anima? Starting from product-preserving presheaves on finitely generated free groups, we characterise sifted colimits, compactly projectively generated categories and complementary classes of cocompletions, compare nonabelian and classical derived categories, and construct left derived functors, animated commutative rings, animated modules and derived symmetric powers."
tags:
  - Animation
  - Sifted Colimits
  - Higher Category Theory
  - Higher Algebra
  - Animated Commutative Rings
categories:
  - Mathematics
ShowToc: true
TocOpen: false
comments: true
aliases: ["/notes/animation-and-animated-rings/"]
---

Write $\mathsf{FinFree}\subseteq\mathsf{Grp}$ for the full subcategory of finitely generated free groups. Denoting the free group on $n$ generators by $F_n$ (with $F_0=\{1\}$), free products supply finite coproducts $F_m\sqcup F_n\simeq F_{m+n}$ in $\mathsf{FinFree}$. Set aside the usual definition of a group as a set equipped with an operation, and consider instead a finite-product-preserving contravariant functor
\[
    \underline{G}\colon\mathsf{FinFree}^{\mathrm{op}}\longrightarrow\mathsf{Set}.
\]
Put $G\coloneqq\underline{G}(F_1)$. Because $F_n\simeq F_1^{\sqcup n}$ becomes an $n$-fold product in $\mathsf{FinFree}^{\mathrm{op}}$, preserving finite products forces $\underline{G}(F_n)\simeq G^n$, and in particular $\underline{G}(F_0)\simeq\ast$. Neither a multiplication table nor the associativity and inverse axioms appear in this requirement—where does the group structure on $G$ come from?

Label the generator of $F_1$ by $t$ and the two coproduct generators of $F_2\simeq F_1\sqcup F_1$ by $a,b$. Three homomorphisms between free groups,
\[
    \begin{aligned}
        m\colon F_1&\longrightarrow F_2,\qquad t\longmapsto ab,\\
        \iota\colon F_1&\longrightarrow F_1,\qquad t\longmapsto t^{-1},\\
        e\colon F_1&\longrightarrow F_0,\qquad t\longmapsto 1,
    \end{aligned}
\]
reverse under $\underline{G}$ into binary multiplication, inversion and the identity element on $G$:
\[
    \begin{aligned}
        \underline{G}(m)\colon G\times G\simeq\underline{G}(F_2)&\longrightarrow\underline{G}(F_1)=G,\\
        \underline{G}(\iota)\colon G&\longrightarrow G,\\
        \underline{G}(e)\colon \ast\simeq\underline{G}(F_0)&\longrightarrow G.
    \end{aligned}
\]
Every group axiom reduces to word cancellation in free groups. Composing $m\colon F_1\to F_2$ with the homomorphism $F_2\to F_1$ sending $(a,b)\mapsto(t,t^{-1})$ carries $t$ to $tt^{-1}=1$, so the composite equals the trivial homomorphism factoring through $F_0$ in $\mathsf{FinFree}$; functoriality of $\underline{G}$ then forces right-inverse cancellation $g\cdot g^{-1}=1_G$ on $G$. Switch among the three group laws on the non-abelian group $S_3$ below, comparing word reduction in $\mathsf{FinFree}$ at the top with the induced map on $G^n$ at the bottom.

{{< math-experiment "lawvere" >}}

Conversely, every group $G$ defines through the restricted Yoneda embedding a finite-product-preserving presheaf $F_n\mapsto\Hom_{\mathsf{Grp}}(F_n,G)\cong G^n$, and natural transformations are determined at $F_1$ while commuting with $m$, recovering group homomorphisms. Writing $\Fun^\times(\mathcal C^{\mathrm{op}},\mathsf{Set})$ for the full subcategory of finite-product-preserving $\mathsf{Set}$-valued presheaves on a $1$-category $\mathcal C$ with finite coproducts (also denoted $\mathsf{PShv}_\Sigma(\mathcal C)$), we obtain an equivalence of categories
\[
    \Fun^\times(\mathsf{FinFree}^{\mathrm{op}},\mathsf{Set})\xrightarrow{\;\sim\;}\mathsf{Grp}.
\]
Replacing $\mathsf{FinFree}$ by finite sets $\mathsf{FinSet}$, finite-variable integer polynomial rings $\mathsf{fPoly}$, finite free $R$-modules or finitely generated free Lie algebras over a field $k$, the same finite-product condition (Lawvere's algebraic theories, parallel to the Segal condition in [Basic Concepts in Higher Algebra](/en/notes/basic-concepts-on-higher-algebra/#segal-object)) encodes sets, commutative rings, $R$-modules and Lie algebras respectively. Replacing the target $\mathsf{Set}$ by the category $\mathsf{An}$ of anima leads directly to **{{< wiki "animation" "animation" >}}** in higher algebra.

## Product-preserving presheaves and sifted colimits {#sifted-colimits}

In $1$-category theory, the $\mathsf{Set}$-valued presheaf category $\mathsf{PShv}_{\mathsf{Set}}(\mathcal C)\coloneqq\Fun(\mathcal C^{\mathrm{op}},\mathsf{Set})$ freely adjoins all small colimits to $\mathcal C$; when $\mathcal C$ admits finite colimits, the Ind-completion $1\text{-}\mathsf{Ind}(\mathcal C)$ freely adjoins filtered colimits and identifies with finite-limit-preserving presheaves. Which colimits are freely adjoined by $\Fun^\times(\mathcal C^{\mathrm{op}},\mathsf{Set})$?

### Sifted categories and $1$-sifted cocompletion {#1-sifted-cocompletion}

{{< definition id="def-sifted-cat" title="Sifted category and sifted colimit" >}}
A $1$-category $\mathcal I$ is **{{< wiki "sifted-category" "sifted" >}}** if $\mathcal I$ is non-empty and the diagonal functor $\Delta\colon\mathcal I\to\mathcal I\times\mathcal I$ is cofinal: for every $(i,j)\in\mathcal I\times\mathcal I$, the comma category $((i,j)\downarrow\Delta)$ is non-empty and connected. A colimit indexed by a sifted category is called a **{{< wiki "sifted-colimit" "sifted colimit" >}}**.
{{< /definition >}}

These two clauses govern empty and binary products respectively, ensuring that sifted colimits in $\mathsf{Set}$ commute with all finite products. Non-emptiness gives $\operatorname*{colim}_{\mathcal I}\ast\cong\ast$ (whereas the empty colimit $\varnothing$ breaks the $0$-ary product), and cofinality of $\Delta$ yields for any $X,Y\colon\mathcal I\to\mathsf{Set}$ the natural bijection
\[
    \operatorname*{colim}_{i\in\mathcal I}(X_i\times Y_i)
      \xrightarrow{\;\sim\;}
    \operatorname*{colim}_{(i,j)\in\mathcal I\times\mathcal I}(X_i\times Y_j)
      \xrightarrow{\;\sim\;}
    \Bigl(\operatorname*{colim}_{i\in\mathcal I}X_i\Bigr)
      \times
    \Bigl(\operatorname*{colim}_{j\in\mathcal I}Y_j\Bigr),
\]
using that Cartesian products in $\mathsf{Set}$ preserve colimits in each variable.

{{< definition id="def-sInd" title="1-sifted cocompletion" >}}
Let $\mathcal C$ be a $1$-category with finite coproducts and $y\colon\mathcal C\hookrightarrow\mathsf{PShv}_{\mathsf{Set}}(\mathcal C)$ the Yoneda embedding. The **$1$-{{< wiki "sifted-cocompletion" "sifted cocompletion" >}}** $1\text{-}\mathsf{sInd}(\mathcal C)\subseteq\mathsf{PShv}_{\mathsf{Set}}(\mathcal C)$ is the smallest full subcategory containing the essential image $y(\mathcal C)$ and closed under small sifted colimits.
{{< /definition >}}

Every representable $y(X)=\Hom_{\mathcal C}(-,X)$ satisfies $\Hom_{\mathcal C}(A\sqcup B,X)\cong\Hom_{\mathcal C}(A,X)\times\Hom_{\mathcal C}(B,X)$ and so lies in $\Fun^\times(\mathcal C^{\mathrm{op}},\mathsf{Set})$. Since colimits in $\mathsf{PShv}_{\mathsf{Set}}(\mathcal C)$ are computed pointwise in $\mathsf{Set}$, a sifted colimit $F=\operatorname*{colim}_{i\in\mathcal I}F_i$ of finite-product-preserving presheaves satisfies
\[
    F(A\sqcup B)
      \cong\operatorname*{colim}_{i\in\mathcal I}\bigl(F_i(A)\times F_i(B)\bigr)
      \cong\Bigl(\operatorname*{colim}_{i\in\mathcal I}F_i(A)\Bigr)
        \times\Bigl(\operatorname*{colim}_{i\in\mathcal I}F_i(B)\Bigr)
      =F(A)\times F(B),
\]
and likewise for the empty coproduct. Hence $\Fun^\times(\mathcal C^{\mathrm{op}},\mathsf{Set})$ is closed under sifted colimits and contains $1\text{-}\mathsf{sInd}(\mathcal C)$.

Conversely, for any $F\in\Fun^\times(\mathcal C^{\mathrm{op}},\mathsf{Set})$, consider the opposite of its category of elements $\mathcal I=\operatorname{El}(F)^{\mathrm{op}}$ (objects are pairs $(X,x)$ with $x\in F(X)$, and morphisms $(X,x)\to(Y,y)$ are arrows $u\colon X\to Y$ with $F(u)(y)=x$; see [From Solutions of Equations to Quasi-Coherent Modules](/en/notes/from-equations-to-quasi-coherent-modules/#density)). Because $F$ preserves finite products, $F(\varnothing_{\mathcal C})\cong\ast$ makes $\mathcal I$ non-empty, and $(x,y)\in F(X)\times F(Y)\cong F(X\sqcup Y)$ furnishes finite coproducts $(X\sqcup Y,(x,y))$ in $\mathcal I$. Every category with finite coproducts is sifted, since $((i,j)\downarrow\Delta)$ has an initial object $i\sqcup j$ and is therefore non-empty and connected. By Yoneda density, $F\cong\operatorname*{colim}_{(X,x)\in\mathcal I}y(X)$ is already a single sifted colimit of representables, establishing both the equality of the two categories and their universal property.

{{< proposition id="prop-universal-sifted" title="Characterisation and universal property of 1-sifted cocompletion" >}}
Let $\mathcal C$ be a small $1$-category with finite coproducts. Then $1\text{-}\mathsf{sInd}(\mathcal C)=\Fun^\times(\mathcal C^{\mathrm{op}},\mathsf{Set})$, and every object in it is a single sifted colimit of representables. Moreover, for every $1$-category $\mathcal D$ admitting small sifted colimits, restriction along the Yoneda embedding induces an equivalence of categories
\[
    \Fun^{\mathrm{sift}}\bigl(1\text{-}\mathsf{sInd}(\mathcal C),\,\mathcal D\bigr)
      \xrightarrow{\;\sim\;}\Fun(\mathcal C,\mathcal D),
\]
where the left-hand side is the full subcategory of functors preserving sifted colimits {{< cite ARV10 "Thm. 4.6, Cor. 4.10" >}}.
{{< /proposition >}}

In particular, $\mathsf{Grp}\simeq 1\text{-}\mathsf{sInd}(\mathsf{FinFree})$ is obtained from finitely generated free groups by freely adjoining sifted colimits.

### Filtered colimits and reflexive coequalizers {#filtered-and-reflexive}

Every filtered category is sifted, so $1\text{-}\mathsf{Ind}(\mathcal C)\subseteq 1\text{-}\mathsf{sInd}(\mathcal C)$. The inclusion is strict in general: for $\mathcal C=\mathsf{FinFree}$, filtered colimits of free groups are always torsion-free, so finite torsion groups such as $\mathbb Z/2\mathbb Z$ lie in $1\text{-}\mathsf{sInd}(\mathsf{FinFree})\simeq\mathsf{Grp}$ but outside $1\text{-}\mathsf{Ind}(\mathsf{FinFree})$. Reaching torsion groups from free groups requires taking quotients—and arbitrary coequalizers fail to preserve products.

{{< definition id="def-reflexive-pair" title="Reflexive pair and reflexive coequalizer" >}}
The **reflexive pair** is the indexing $1$-category $\mathcal R$ generated by two objects $A,B$, parallel morphisms $f,g\colon A\rightrightarrows B$ and a common section $s\colon B\to A$ satisfying $f\circ s=g\circ s=\mathrm{id}_B$. A colimit indexed by $\mathcal R$ is called a **reflexive coequalizer**.
{{< /definition >}}

The category $\mathcal R$ is sifted (using $B$ and the common section shows that each $((X,Y)\downarrow\Delta)$ is connected), so reflexive coequalizers in $\mathsf{Set}$ commute with finite products. If we drop the common section $s$ and keep just a parallel pair $f,g\colon A\rightrightarrows B$, does the coequalizer still commute with products?

{{< breakable-proof "reflexive" >}}

Filtered colimits together with reflexive coequalizers generate all $1$-sifted colimits. Every group $G$, for instance, sits in its canonical free presentation $F(F(G))\rightrightarrows F(G)\twoheadrightarrow G$ (viewing elements as singleton words supplies the common section), while any free group $F(S)$ is the filtered colimit of its finitely generated free subgroups and hence belongs to $1\text{-}\mathsf{Ind}(\mathsf{FinFree})$.

{{< proposition id="prop-sInd-decomp" title="Decomposition of sifted colimits" >}}
1. Let $\mathcal C$ be a small $1$-category with finite coproducts. A presheaf $X\in\mathsf{PShv}_{\mathsf{Set}}(\mathcal C)$ lies in $1\text{-}\mathsf{sInd}(\mathcal C)$ if and only if there exists a reflexive pair $X_\bullet\colon\mathcal R\to 1\text{-}\mathsf{Ind}(\mathcal C)$ whose reflexive coequalizer in $\mathsf{PShv}_{\mathsf{Set}}(\mathcal C)$ is isomorphic to $X$.
2. Let $\mathcal E$ be a cocomplete $1$-category (or any $1$-category admitting filtered colimits and reflexive coequalizers, which then admits all sifted colimits). A functor $F\colon\mathcal E\to\mathcal D$ preserves sifted colimits if and only if $F$ preserves both filtered colimits and reflexive coequalizers {{< cite ARV10 "Thm. 7.7" >}}.
{{< /proposition >}}

{{< proof title="Decomposition via free presentations" >}}
For (1), sufficiency holds because $1\text{-}\mathsf{Ind}(\mathcal C)\subseteq 1\text{-}\mathsf{sInd}(\mathcal C)$ and $1\text{-}\mathsf{sInd}(\mathcal C)$ is closed under reflexive coequalizers. Conversely, let $X\in\Fun^\times(\mathcal C^{\mathrm{op}},\mathsf{Set})$. For any family of sets $(S_A)_{A\in\mathrm{Ob}(\mathcal C)}$, the free product-preserving presheaf $\Phi(S)=\coprod_A\coprod_{s\in S_A}y(A)$ is a filtered colimit of finite sums $\coprod_{i=1}^m y(A_i)\cong y(A_1\sqcup\cdots\sqcup A_m)$ and therefore lies in $1\text{-}\mathsf{Ind}(\mathcal C)$. This defines the monad of the left adjoint to the forgetful functor $\Fun^\times(\mathcal C^{\mathrm{op}},\mathsf{Set})\to\prod_{A\in\mathrm{Ob}(\mathcal C)}\mathsf{Set}$; the canonical monadic presentation $\Phi(\Phi(X))\rightrightarrows\Phi(X)\to X$ carries a common section from the monad unit and is pointwise exact in $\mathsf{Set}$, expressing $X$ as a reflexive coequalizer of objects in $1\text{-}\mathsf{Ind}(\mathcal C)$.

For (2), necessity is immediate since both indexing shapes are sifted. Conversely, sending any sifted diagram $D\colon\mathcal I\to\mathcal E$ into $1\text{-}\mathsf{sInd}(\mathcal E)$, writing its sifted colimit there as a reflexive coequalizer over $1\text{-}\mathsf{Ind}(\mathcal E)$ by (1), and applying the sifted-colimit-preserving colimit left adjoint back to $\mathcal E$ reduces arbitrary sifted colimits to filtered colimits followed by a single reflexive coequalizer.
{{< /proof >}}

### Compactly projectively generated categories {#compact-projective-generation}

When can a $1$-category $\mathcal D$ be recognised as $1\text{-}\mathsf{sInd}(\mathcal C)$ for a small subcategory $\mathcal C$?

{{< definition id="def-cp" title="Compact projective objects and compactly projectively generated categories" >}}
Let $\mathcal D$ be a $1$-category admitting small sifted colimits.
- An object $P\in\mathcal D$ is **projective** (with respect to reflexive coequalizers) if $\Hom_{\mathcal D}(P,-)\colon\mathcal D\to\mathsf{Set}$ preserves reflexive coequalizers (in regular algebraic categories such as $\mathsf{Grp}$, $\mathsf{CRing}$ and $\mathsf{Mod}_R$, regular epimorphisms are reflexive coequalizers of their kernel pairs, so this agrees with lifting against surjections). If $\Hom_{\mathcal D}(P,-)$ also preserves filtered colimits (making $P$ compact), then by {{< thmref "prop-sInd-decomp" >}} it preserves all small sifted colimits, and $P$ is called **{{< wiki "compact-projective-object" "compact projective" >}}**. Write $\mathcal D^{\mathrm{cp}}\subseteq\mathcal D$ for the full subcategory of compact projective objects.
- If $\mathcal D^{\mathrm{cp}}$ is essentially small and the canonical extension $1\text{-}\mathsf{sInd}(\mathcal D^{\mathrm{cp}})\to\mathcal D$ from {{< thmref "prop-universal-sifted" >}} is an equivalence, $\mathcal D$ is **compactly projectively generated**.
{{< /definition >}}

{{< proposition id="prop-recognize-sInd" title="Recognition criterion for sifted cocompletions" >}}
Let $\mathcal C$ be a small $1$-category with finite coproducts, $\mathcal D$ a $1$-category admitting small sifted colimits, $f\colon\mathcal C\to\mathcal D$ a functor, and $F\colon 1\text{-}\mathsf{sInd}(\mathcal C)\to\mathcal D$ its sifted-colimit-preserving extension. If $f$ is fully faithful and lands in $\mathcal D^{\mathrm{cp}}$, then $F$ is fully faithful; if in addition $\mathcal D$ is generated under sifted colimits by $f(\mathcal C)$, then $F$ is an equivalence of categories (and $\mathcal D^{\mathrm{cp}}$ is the idempotent completion of $f(\mathcal C)$ under retracts).
{{< /proposition >}}

{{< proof >}}
Write $X\simeq\operatorname*{colim}_i y(C_i)$ and $Y\simeq\operatorname*{colim}_j y(C'_j)$ over sifted indexing categories. Because each $y(C_i)$ is compact projective in $1\text{-}\mathsf{sInd}(\mathcal C)$, each $F(y(C_i))\simeq f(C_i)$ is compact projective in $\mathcal D$, and $F$ preserves sifted colimits, the $\Hom$-sets on both sides pull out the colimit in the first variable as $\lim_i$ and then the sifted colimit in the second variable as $\operatorname*{colim}_j$, reducing termwise to $\Hom_{\mathcal C}(C_i,C'_j)\xrightarrow{\sim}\Hom_{\mathcal D}(f(C_i),f(C'_j))$. Thus $F$ is fully faithful. Its essential image is closed under sifted colimits, so generation makes $F$ essentially surjective; expressing any $P\in\mathcal D^{\mathrm{cp}}$ as a sifted colimit of $f(C_i)$ factors $\mathrm{id}_P$ through some stage and exhibits $P$ as a retract of some $f(C_i)$.
{{< /proof >}}

Familiar algebraic $1$-categories—$\mathsf{Set}$, $\mathsf{Grp}$, $\mathsf{CRing}$, $\mathsf{Mod}_R$—are all compactly projectively generated: their finitely generated free objects form a small full skeleton $\mathcal C\subseteq\mathcal D^{\mathrm{cp}}$ closed under finite coproducts, retracts give all compact projectives (for instance $\mathsf{Mod}_R^{\mathrm{cp}}=\operatorname{Proj}^{\mathrm{fg}}(R)$, compare [An Introduction to Algebraic K-Theory](/en/notes/introduction-to-algebraic-k-theory/#k0-and-k1)), and every object admits a free presentation. Compact projective generation is strictly stronger than compact generation: compact objects of $1\text{-}\mathsf{sInd}(\mathcal C)$ are finite colimits of $y(\mathcal C)$ (such as finitely presented groups or modules), whose Ind-completion also recovers $1\text{-}\mathsf{sInd}(\mathcal C)$, whereas general compact objects need not preserve reflexive coequalizers.

## Animation and general cocompletions {#animation-and-cocompletions}

From here on, "category" means $\infty$-category unless $1$-categories are specified explicitly; we write $\mathsf{An}$ for the category of **anima** (spaces or $\infty$-groupoids), $\Map$ for mapping anima, and $\mathsf{PShv}(\mathcal C)\coloneqq\Fun(\mathcal C^{\mathrm{op}},\mathsf{An})$ for anima-valued presheaves.

{{< thmref "def-sifted-cat" >}} and {{< thmref "def-sInd" >}} carry over verbatim: a small category $\mathcal I$ is **sifted** if $\mathcal I$ is non-empty and the diagonal $\Delta\colon\mathcal I\to\mathcal I\times\mathcal I$ is cofinal in the sense of Quillen's Theorem A (each slice $\mathcal I_{(i,j)/}$ is weakly contractible, which forces $|\mathcal I|\simeq\ast$ to be weakly contractible as well {{< cite HTT "Prop. 5.5.8.7" >}}); the **sifted cocompletion** $\mathsf{sInd}(\mathcal C)\subseteq\mathsf{PShv}(\mathcal C)$ of a small category $\mathcal C$ with finite coproducts is the smallest full subcategory containing $y(\mathcal C)$ and closed under small sifted colimits (denoted $\mathcal P_\Sigma(\mathcal C)$ in {{< cite HTT "§5.5.8" >}}). Because Cartesian products in the $\infty$-topos $\mathsf{An}$ preserve small colimits in each variable, sifted colimits in $\mathsf{An}$ still commute with finite products and yield
\[
    \mathsf{sInd}(\mathcal C)\simeq\Fun^\times(\mathcal C^{\mathrm{op}},\mathsf{An}).
\]

For a compactly projectively generated $1$-category $\mathcal C$, the first section gave $\mathcal C\simeq 1\text{-}\mathsf{sInd}(\mathcal C^{\mathrm{cp}})\simeq\Fun^\times((\mathcal C^{\mathrm{cp}})^{\mathrm{op}},\mathsf{Set})$. Passing from set-based algebra to anima-based algebra simply replaces the target $\mathsf{Set}$ by $\mathsf{An}$.

{{< definition id="def-animation" title="Animation" >}}
Let $\mathcal C$ be a compactly projectively generated $1$-category. The **animation** of $\mathcal C$ is the $\infty$-categorical sifted cocompletion of its compact projective objects {{< cite CS24 "§5.1.4" >}}:
\[
    \mathsf{Ani}(\mathcal C)\coloneqq\mathsf{sInd}(\mathcal C^{\mathrm{cp}})
      \simeq\Fun^\times\bigl((\mathcal C^{\mathrm{cp}})^{\mathrm{op}},\,\mathsf{An}\bigr).
\]
Whenever $\mathcal C^{\mathrm{cp}}$ is the retract closure of a small subcategory $\mathcal C_0\subseteq\mathcal C^{\mathrm{cp}}$ closed under finite coproducts (such as finite free objects inside compact projectives), idempotent completeness of $\mathsf{An}$ makes restriction an equivalence $\Fun^\times((\mathcal C^{\mathrm{cp}})^{\mathrm{op}},\mathsf{An})\xrightarrow{\sim}\Fun^\times(\mathcal C_0^{\mathrm{op}},\mathsf{An})$.
{{< /definition >}}

For $\mathcal C=\mathsf{Set}$ ($\mathsf{Set}^{\mathrm{cp}}=\mathsf{FinSet}$), every finite set is a finite coproduct of singletons, so finite-product-preserving functors $\mathsf{FinSet}^{\mathrm{op}}\to\mathsf{An}$ are determined at the singleton and $\mathsf{Ani}(\mathsf{Set})\simeq\mathsf{An}$. In general, the connected components functor and the inclusion of sets as static animae form a finite-product-preserving adjunction $\pi_0\dashv\iota\colon\mathsf{Set}\hookrightarrow\mathsf{An}$, inducing pointwise an adjunction
\[
    \pi_0\colon\mathsf{Ani}(\mathcal C)\rightleftarrows\mathcal C:\!\iota,
\]
where $\iota$ is fully faithful onto the **{{< wiki "static-object" "static" >}}** objects of $\mathsf{Ani}(\mathcal C)$ (those taking values in static animae).

### Relative cocompletions and complementary classes {#cocompletions-and-complements}

Placing sifted cocompletion inside the general theory of constrained cocompletions clarifies its dual descriptions. For a class $\mathcal K$ of small categories, let $\mathsf{Cat}(\mathcal K)$ be the (large) category of categories admitting all $\mathcal K$-indexed colimits and functors preserving them. For $\mathcal K\subseteq\mathcal K'$, the forgetful functor $\mathsf{Cat}(\mathcal K')\to\mathsf{Cat}(\mathcal K)$ admits a left adjoint:

{{< definition id="def-K-cocompletion" title="Relative cocompletion" >}}
Let $\mathcal K\subseteq\mathcal K'$ be two classes of small categories and $\mathcal C\in\mathsf{Cat}(\mathcal K)$. The **$\mathcal K'$-cocompletion of $\mathcal C$ preserving $\mathcal K$-colimits**, denoted $\mathcal P_{\mathcal K}^{\mathcal K'}(\mathcal C)\in\mathsf{Cat}(\mathcal K')$, is characterised by a $\mathcal K$-colimit-preserving universal functor $\mathcal C\to\mathcal P_{\mathcal K}^{\mathcal K'}(\mathcal C)$ inducing for every $\mathcal D\in\mathsf{Cat}(\mathcal K')$ an equivalence
\[
    \Fun^{\mathcal K'}\bigl(\mathcal P_{\mathcal K}^{\mathcal K'}(\mathcal C),\,\mathcal D\bigr)
      \xrightarrow{\;\sim\;}\Fun^{\mathcal K}(\mathcal C,\mathcal D).
\]
When $\mathcal K=\varnothing$ we write simply $\mathcal P^{\mathcal K'}(\mathcal C)$ {{< cite HTT "Prop. 5.3.6.2" >}}.
{{< /definition >}}

Viewing colimit shapes as tiers of algebraic structure, just as the symmetric algebra $\operatorname{Sym}(A)$ freely adjoins multiplication to an abelian group $A$ while preserving its existing addition, $\mathcal P_{\mathcal K}^{\mathcal K'}(\mathcal C)$ freely adjoins $\mathcal K'$-colimits while preserving existing $\mathcal K$-colimits in $\mathcal C$. For small $\mathcal C$ and $\mathcal K'=\mathrm{all}$ (all small categories), $\mathcal P^{\mathrm{all}}(\mathcal C)=\mathsf{PShv}(\mathcal C)$, and $\mathcal P_{\mathcal K}^{\mathrm{all}}(\mathcal C)$ identifies with the localisation of $\mathsf{PShv}(\mathcal C)$ at the maps
\[
    \Bigl\{\operatorname*{colim}_{i\in I}y(X_i)\longrightarrow y\Bigl(\operatorname*{colim}_{i\in I}X_i\Bigr)\;\Big|\;I\in\mathcal K,\ X\colon I\to\mathcal C\Bigr\},
\]
namely those presheaves sending $\mathcal K$-colimits in $\mathcal C$ to limits in $\mathsf{An}$.

{{< example id="ex-cocompletions" title="Instances of cocompletion" >}}
Let $\mathcal C$ be a small category and $\mathcal K=\varnothing$:
1. **Presheaves**: $\mathcal K'=\mathrm{all}$ gives $\mathcal P^{\mathrm{all}}(\mathcal C)=\mathsf{PShv}(\mathcal C)$.
2. **Ind-completion**: for a regular cardinal $\kappa$, $\mathcal K'=\{\kappa\text{-filtered categories}\}$ gives $\mathcal P^{\mathcal K'}(\mathcal C)=\mathsf{Ind}_\kappa(\mathcal C)$ ($\mathsf{Ind}(\mathcal C)$ when $\kappa=\omega$).
3. **Sifted cocompletion**: $\mathcal K'=\{\text{sifted categories}\}$ gives $\mathcal P^{\mathcal K'}(\mathcal C)=\mathsf{sInd}(\mathcal C)$. In $\infty$-categories, geometric realizations of simplicial objects ($\mathbb{\Delta}^{\mathrm{op}}$-colimits) play the role of reflexive coequalizers, decomposing sifted colimits into filtered colimits and geometric realizations; taking $\mathcal K'=\{\mathbb{\Delta}^{\mathrm{op}}\}\cup\{\text{filtered categories}\}$ therefore produces the same $\mathsf{sInd}(\mathcal C)$ {{< cite HTT "Prop. 5.5.8.13, Prop. 5.5.8.15" >}}.
4. **Idempotent completion**: $\mathcal K'=\{\mathsf{Idem}\}$ gives $\mathcal C^{\mathrm{idem}}=\mathcal P^{\{\mathsf{Idem}\}}(\mathcal C)$ {{< cite HTT "§4.4.5" >}}. Here the walking retract $\mathsf{Ret}$ is built from the pushout
{{< tikzcd width="220" alt="Collapsing the edge 0 to 2 of the 2-simplex to a point produces the walking retract Ret" >}}
\{0 < 2\} \ar[r] \ar[d] \ar[dr,phantom,very near end,"\ulcorner"] & {[2]} \ar[d] \\
\ast \ar[r] & \mathsf{Ret}
{{< /tikzcd >}}
having objects $0,1$ generated by $f\colon 0\to 1$ and $r\colon 1\to 0$ with $r\circ f=\mathrm{id}_0$, and $\mathsf{Idem}\subseteq\mathsf{Ret}$ is the full subcategory spanned by $1$ (representing the idempotent $e=f\circ r$).
{{< /example >}}

Why does $\mathsf{sInd}(\mathcal C)$ for $\mathcal C$ with finite coproducts admit two descriptions—freely adjoining sifted colimits with no constraints, $\mathcal P^{\mathrm{sift}}(\mathcal C)$, and freely adjoining all remaining colimits while preserving finite coproducts, $\mathcal P_{\mathrm{FinSet}}^{\mathrm{all}}(\mathcal C)$? Both express a complementarity relation between two classes of indexing shapes.

{{< definition id="def-complement" title="Complementary classes of indexing categories" >}}
For two classes $\mathcal K,\mathcal K'$ of small categories, write $\mathcal K\perp\mathcal K'$ and call $\mathcal K$ a **left cocompletion complement** to $\mathcal K'$ if for every small category $\mathcal C$ admitting $\mathcal K'$-colimits, the canonical comparison functor is an equivalence:
\[
    \mathcal P^{\mathcal K}(\mathcal C)\xrightarrow{\;\sim\;}\mathcal P_{\mathcal K'}^{\mathrm{all}}(\mathcal C).
\]
{{< /definition >}}

Whenever $\mathcal K\perp\mathcal K'$, $\mathcal K$-colimits commute with $\mathcal K'$-limits in $\mathsf{An}$ (as $\mathcal P_{\mathcal K'}^{\mathrm{all}}(\mathcal C)\subseteq\mathsf{PShv}(\mathcal C)$ is closed under $\mathcal K$-colimits), and for any small $\mathcal C_0$, adjoining $\mathcal K'$-colimits and $\mathcal K$-colimits together yields all colimits: $\mathcal P^{\mathcal K\cup\mathcal K'}(\mathcal C_0)\simeq\mathcal P^{\mathcal K}(\mathcal P^{\mathcal K'}(\mathcal C_0))\simeq\mathcal P_{\mathcal K'}^{\mathrm{all}}(\mathcal P^{\mathcal K'}(\mathcal C_0))\simeq\mathsf{PShv}(\mathcal C_0)$. The relation $\perp$ is not symmetric, as the final entry below illustrates.

{{< example id="ex-complementary-pairs" title="Complementary pairs" >}}
1. $\{\text{filtered categories}\}\perp\{\text{finite categories}\}$: for $\mathcal C$ with finite colimits, $\mathsf{Ind}(\mathcal C)\simeq\mathcal P_{\mathrm{fin}}^{\mathrm{all}}(\mathcal C)=\Fun^{\mathrm{lex}}(\mathcal C^{\mathrm{op}},\mathsf{An})$ {{< cite HTT "Cor. 5.3.5.4" >}}; more generally $\{\kappa\text{-filtered categories}\}\perp\{\kappa\text{-small categories}\}$ for any regular cardinal $\kappa$.
2. $\{\text{sifted categories}\}\perp\{\text{finite discrete sets}\}$: for $\mathcal C$ with finite coproducts, $\mathsf{sInd}(\mathcal C)\simeq\mathcal P_{\mathrm{FinSet}}^{\mathrm{all}}(\mathcal C)=\Fun^\times(\mathcal C^{\mathrm{op}},\mathsf{An})$ {{< cite HTT "Prop. 5.5.8.10" >}}.
3. $\{\text{weakly contractible categories}\}\perp\{\varnothing\}$: for $\mathcal C$ with an initial object $\varnothing_{\mathcal C}$, $\mathcal P^{\mathrm{w.c.}}(\mathcal C)\simeq\mathcal P_{\{\varnothing\}}^{\mathrm{all}}(\mathcal C)=\Fun_\ast(\mathcal C^{\mathrm{op}},\mathsf{An})$ (reduced presheaves sending $\varnothing_{\mathcal C}$ to $\ast$; adjoining an initial cone point $J^\triangleleft$ decorated by $\varnothing_{\mathcal C}$ turns any diagram $J$ into a weakly contractible one).
4. $\{\text{all small categories}\}\perp\varnothing$: unconstrained cocompletion gives $\mathsf{PShv}(\mathcal C)$.
5. $\{\text{anima}\}\perp\{\text{weakly contractible categories}\}$ (and $\{n\text{-truncated anima}\}\perp\{\text{weakly }n\text{-connected categories}\}$ for $n\ge -1$): in $\mathsf{An}$, colimits indexed by an anima $K\in\mathsf{An}$ (such as binary coproducts $K=S^0$) commute with pullbacks and other weakly contractible limits, whereas weakly contractible colimits (such as the homotopy pushout $S^1=\ast\sqcup_{S^0}\ast$) fail to commute with binary products ($S^0$-limits) or free loop spaces ($S^1$-limits), so $\{\text{weakly contractible categories}\}\not\perp\{\text{anima}\}$.
{{< /example >}}

## Classical derived categories and left derived functors {#derived-categories-and-left-derived-functors}

### Nonabelian versus connective derived categories {#comparison-with-derived}

In {{< cite HTT "§5.5.8" >}}, Lurie calls $\mathsf{sInd}(\mathcal C)$ the **nonabelian derived category** of $\mathcal C$: by {{< thmref "ex-complementary-pairs" >}}(2) it either freely adjoins sifted colimits or preserves finite coproducts while freely adjoining all remaining colimits.

Applied directly to an entire abelian $1$-category $\mathcal A$, however, the classical connective derived category $\mathsf D_{\ge 0}(\mathcal A)$ cannot be written as $\mathcal P_{\mathcal K}^{\mathcal K'}(\mathcal A)$ for any classes of shapes. Consider the cokernel pushout square in $\mathcal A$:
{{< tikzcd width="220" alt="Cokernel pushout square of a morphism f in an abelian category" >}}
X \ar[r,"f"] \ar[d] \ar[dr,phantom,very near end,"\ulcorner"] & Y \ar[d] \\
0 \ar[r] & \operatorname{coker}(f)
{{< /tikzcd >}}
Under the fully faithful heart inclusion $\mathcal A\hookrightarrow\mathsf D_{\ge 0}(\mathcal A)$ placing objects in degree $0$, this square remains a homotopy pushout in $\mathsf D_{\ge 0}(\mathcal A)$ (a cofibre sequence in $\mathsf D(\mathcal A)$) if and only if $\ker(f)=0$—otherwise the homotopy cofibre acquires $\ker(f)[1]$ in degree $1$. Which pushouts survive depends on whether $f$ is monic, not merely on the indexing shape.

The obstruction disappears upon restricting to the full subcategory of projectives $\mathcal A_{\mathrm{proj}}\subseteq\mathcal A$ (when $\mathcal A$ has enough projectives): projective resolutions and the classical Dold–Kan correspondence (see [Stable Dold–Kan Correspondence and Descent](/en/notes/stable-doldkan-and-descent/#review-of-the-classical-doldkan-correspondence)) identify non-negatively graded projective chain complexes with simplicial objects in $\mathcal A_{\mathrm{proj}}$, returning $\mathsf D_{\ge 0}(\mathcal A)$ to a pure cocompletion.

{{< proposition id="prop-derived-vs-ani" title="Geometric realizations on projectives versus animation" >}}
Let $\mathcal A$ be a small abelian category with enough projectives and $\mathcal A_{\mathrm{proj}}\subseteq\mathcal A$ its full subcategory of projective objects. Then the connective derived category freely adjoins geometric realizations to $\mathcal A_{\mathrm{proj}}$ {{< cite HA "Lem. 1.3.3.17" >}}:
\[
    \mathsf D_{\ge 0}(\mathcal A)\simeq\mathcal P^{\{\mathbb{\Delta}^{\mathrm{op}}\}}(\mathcal A_{\mathrm{proj}}).
\]
Meanwhile, writing $\mathcal A^\wedge\coloneqq 1\text{-}\mathsf{sInd}(\mathcal A_{\mathrm{proj}})$ for the compactly projectively generated $1$-sifted closure,
\[
    \mathsf{Ani}(\mathcal A^\wedge)\simeq\mathsf{sInd}(\mathcal A_{\mathrm{proj}})
      \simeq\mathcal P^{\{\mathbb{\Delta}^{\mathrm{op}}\}\cup\{\text{filtered categories}\}}(\mathcal A_{\mathrm{proj}})
      \simeq\mathsf{Ind}\bigl(\mathsf D_{\ge 0}(\mathcal A)\bigr).
\]
{{< /proposition >}}

The two differ by a single Ind-completion. For $\mathcal M=\mathsf{Mod}_R$ over a ring $R$, starting from the **compact** projectives $\mathcal M^{\mathrm{cp}}=\operatorname{Proj}^{\mathrm{fg}}(R)$, adjoining geometric realizations yields bounded-below complexes of finitely generated projectives, and adjoining filtered colimits recovers the full connective derived category $\mathsf{Ani}(\mathsf{Mod}_R)\simeq\mathsf{sInd}(\operatorname{Proj}^{\mathrm{fg}}(R))\simeq\mathsf D_{\ge 0}(R)$ {{< cite CS24 "Ex. 5.1.6" >}}.

### Left derived functors and their composition {#left-derived-functors}

By the universal property of $\mathsf{Ani}(\mathcal C)=\mathsf{sInd}(\mathcal C^{\mathrm{cp}})$, for any compactly projectively generated $1$-category $\mathcal C$ and any category $\mathcal D$ admitting small sifted colimits, restriction gives an equivalence
\[
    \Fun^{\mathrm{sift}}\bigl(\mathsf{Ani}(\mathcal C),\,\mathcal D\bigr)
      \xrightarrow{\;\sim\;}\Fun(\mathcal C^{\mathrm{cp}},\mathcal D).
\]
Given a functor $F\colon\mathcal C\to\mathcal D$ between compactly projectively generated $1$-categories (typically preserving $1$-sifted colimits, such as a left adjoint or tensor product), restricting $F$ to $\mathcal C^{\mathrm{cp}}$ and composing with the static inclusion $\iota\colon\mathcal D\hookrightarrow\mathsf{Ani}(\mathcal D)$ uniquely extends to a sifted-colimit-preserving functor
\[
    \mathrm{L}F\colon\mathsf{Ani}(\mathcal C)\longrightarrow\mathsf{Ani}(\mathcal D),
\]
called the **left derived functor** (or **animation**) of $F$:
{{< tikzcd width="275" alt="Left derived functor LF obtained by restricting to compact projectives and extending along the static inclusion" >}}
\mathcal C^{\mathrm{cp}} \ar[r,hook] \ar[dr,hook] & \mathcal C \ar[r,"F"] \ar[d,hook,"\iota"] & \mathcal D \ar[d,hook,"\iota"] \\
& \mathsf{Ani}(\mathcal C) \ar[r,"\mathrm{L}F"',dashed] & \mathsf{Ani}(\mathcal D)
{{< /tikzcd >}}
The right-hand square need not commute: when $F$ preserves $1$-sifted colimits, $\pi_0((\mathrm{L}F)(\iota X))\cong F(X)$ recovers $F$ on static objects (as the left adjoint $\pi_0$ preserves sifted colimits and agrees with $F$ on $\mathcal C^{\mathrm{cp}}$), while the higher homotopy groups $\pi_i((\mathrm{L}F)(\iota X))$ capture the classical left derived functors $L_i F(X)$. Composing two animated functors therefore requires a compatibility check.

{{< proposition id="prop-LF-composition" title="Composition criterion for left derived functors" >}}
Let $F\colon\mathcal C\to\mathcal D$ and $G\colon\mathcal D\to\mathcal E$ be functors between compactly projectively generated $1$-categories preserving $1$-sifted colimits.
1. There is a canonical natural transformation $\alpha\colon\mathrm{L}G\circ\mathrm{L}F\Rightarrow\mathrm{L}(G\circ F)$.
2. The transformation $\alpha$ is a natural equivalence whenever either of the following holds {{< cite CS24 "Lem. 5.1.5" >}}:
   - (a) $F$ sends compact projectives to filtered colimits of compact projectives, $F(\mathcal C^{\mathrm{cp}})\subseteq 1\text{-}\mathsf{Ind}(\mathcal D^{\mathrm{cp}})$;
   - (b) for every $P\in\mathcal C^{\mathrm{cp}}$, $(\mathrm{L}G)(\iota_{\mathcal D} F(P))$ is static (lies in the essential image of $\iota_{\mathcal E}$).
{{< /proposition >}}

{{< proof >}}
Because $\pi_0$ is a left adjoint, both $\pi_0\circ\mathrm{L}G$ and $G\circ\pi_0\colon\mathsf{Ani}(\mathcal D)\to\mathcal E$ preserve small sifted colimits and agree on $\mathcal D^{\mathrm{cp}}$, giving $\pi_0\circ\mathrm{L}G\simeq G\circ\pi_0$. Composing the truncation unit $\mathrm{id}_{\mathsf{Ani}(\mathcal E)}\Rightarrow\iota_{\mathcal E}\circ\pi_0$ of $\pi_0\dashv\iota_{\mathcal E}$ with $\mathrm{L}G$ and restricting along $\iota_{\mathcal D}$ (using $\pi_0\circ\iota_{\mathcal D}\simeq\mathrm{id}_{\mathcal D}$) yields $\mathrm{L}G\circ\iota_{\mathcal D}\Rightarrow\iota_{\mathcal E}\circ G$. Precomposing further with $F|_{\mathcal C^{\mathrm{cp}}}$ produces a natural transformation $(\mathrm{L}G\circ\mathrm{L}F)|_{\mathcal C^{\mathrm{cp}}}\Rightarrow\mathrm{L}(G\circ F)|_{\mathcal C^{\mathrm{cp}}}$, which extends uniquely to $\alpha\colon\mathrm{L}G\circ\mathrm{L}F\Rightarrow\mathrm{L}(G\circ F)$ across $\mathsf{Ani}(\mathcal C)$ since both sides preserve small sifted colimits.

By the same universal property, $\alpha$ is an equivalence precisely when the truncation unit $(\mathrm{L}G)(\iota_{\mathcal D} F(P))\to\iota_{\mathcal E} G(F(P))$ is an equivalence for every $P\in\mathcal C^{\mathrm{cp}}$:
- Under (b), $(\mathrm{L}G)(\iota_{\mathcal D} F(P))$ is already static, where the truncation unit $Z\to\iota_{\mathcal E}\pi_0 Z$ is always an equivalence.
- Under (a), $F(P)\cong\operatorname*{colim}_j^{\mathcal D}Q_j$ is a filtered colimit of $Q_j\in\mathcal D^{\mathrm{cp}}$. Since homotopy groups of anima commute with filtered colimits, $\mathsf{Set}\hookrightarrow\mathsf{An}$ preserves filtered colimits, and hence so do the pointwise static inclusions $\iota_{\mathcal D}$ and $\iota_{\mathcal E}$. Thus $\iota_{\mathcal D}F(P)\simeq\operatorname*{colim}_j^{\mathsf{Ani}(\mathcal D)}Q_j$, and applying the sifted-colimit-preserving functor $\mathrm{L}G$ gives
\[
    (\mathrm{L}G)(\iota_{\mathcal D}F(P))
      \simeq\operatorname*{colim}_j^{\mathsf{Ani}(\mathcal E)}\iota_{\mathcal E}G(Q_j)
      \simeq\iota_{\mathcal E}\Bigl(\operatorname*{colim}_j^{\mathcal E}G(Q_j)\Bigr)
      \simeq\iota_{\mathcal E}G(F(P)),
\]
which is automatically static.
{{< /proof >}}

Classical homological algebra typically asks $F$ to preserve projectives or send projectives to $G$-acyclic objects (matching (b)); because static inclusions automatically preserve filtered colimits, condition (a) relaxes preservation of compact projectives to landing in $1\text{-}\mathsf{Ind}(\mathcal D^{\mathrm{cp}})$—satisfied automatically, for instance, by base change along any flat ring homomorphism by Lazard's theorem.

## Animated commutative rings and modules {#animated-rings-and-modules}

Applying animation to commutative rings $\mathsf{CRing}$, whose compact projectives are retracts of finite-variable integer polynomial rings $\mathsf{fPoly}\subseteq\mathsf{CRing}$ (objects $\mathbb Z[x_1,\ldots,x_n]$, with finite coproducts given by tensor products $\mathbb Z[x_1,\ldots,x_m]\otimes_{\mathbb Z}\mathbb Z[y_1,\ldots,y_n]\cong\mathbb Z[x_1,\ldots,x_m,y_1,\ldots,y_n]$), gives the algebraic foundation for derived geometry.

{{< definition id="def-ancring" title="Animated commutative ring" >}}
An **{{< wiki "animated-commutative-ring" "animated commutative ring" >}}** (or **animated ring** for short) is a finite-product-preserving contravariant functor
\[
    A\colon\mathsf{fPoly}^{\mathrm{op}}\longrightarrow\mathsf{An}.
\]
The category of animated rings is $\mathsf{AnCRing}\coloneqq\Fun^\times(\mathsf{fPoly}^{\mathrm{op}},\mathsf{An})\simeq\mathsf{sInd}(\mathsf{fPoly})\simeq\mathsf{Ani}(\mathsf{CRing})$ {{< cite CS24 "§5.1.4" >}}. Fixing an ordinary commutative base ring $k$ and replacing $\mathsf{fPoly}$ by finite-variable polynomial $k$-algebras $\mathsf{fPoly}_k$ defines the category of **animated commutative $k$-algebras** $\mathsf{AnCAlg}_k\coloneqq\Fun^\times(\mathsf{fPoly}_k^{\mathrm{op}},\mathsf{An})\simeq\mathsf{Ani}(\mathsf{CAlg}_k)$.
{{< /definition >}}

To animate rings and modules together—paralleling the total-category construction in [Basic Concepts in Higher Algebra](/en/notes/basic-concepts-on-higher-algebra/#algebras-and-actions) where algebras and modules vary jointly before passing to fibres—start from pairs of free generators. Define the $1$-category $\mathsf{fPolyMod}$ by:
- objects $(A,M)$ consisting of $A\in\mathsf{fPoly}$ and a finite free $A$-module $M$;
- morphisms $(f,\varphi)\colon(A,M)\to(A',M')$ consisting of a ring homomorphism $f\colon A\to A'$ and an $A'$-linear map $\varphi\colon M\otimes_A A'\to M'$ (equivalently an $f$-semilinear map $M\to M'$; see [From Solutions of Equations to Quasi-Coherent Modules](/en/notes/from-equations-to-quasi-coherent-modules/#base-change)).

Finite coproducts in $\mathsf{fPolyMod}$ take the form $(A_1,M_1)\sqcup(A_2,M_2)=\bigl(A_1\otimes_{\mathbb Z}A_2,\,(M_1\otimes_{\mathbb Z}A_2)\oplus(A_1\otimes_{\mathbb Z}M_2)\bigr)$. On the $1$-categorical level, writing $\mathsf{Mod}$ for the total category of all pairs $(A\in\mathsf{CRing},\,M\in\mathsf{Mod}_A)$ with semilinear maps, evaluating at $(\mathbb Z[t],0)$ and $(\mathbb Z,\mathbb Z)$ recovers $1\text{-}\mathsf{sInd}(\mathsf{fPolyMod})\simeq\mathsf{Mod}$. Moreover, the forgetful projection $\mathsf{fPolyMod}\to\mathsf{fPoly}$, $(A,M)\mapsto A$, is a cocartesian fibration (with cocartesian lifts $(A,M)\to(A',M\otimes_A A')$) whose straightening assigns to $A\in\mathsf{fPoly}$ the category of finite free $A$-modules.

{{< definition id="def-animated-modules" title="Animated modules" >}}
Define the total category of connective **animated modules** as the sifted cocompletion
\[
    \mathsf{Mod}_{\ge 0}\coloneqq\mathsf{sInd}(\mathsf{fPolyMod})
      \simeq\Fun^\times(\mathsf{fPolyMod}^{\mathrm{op}},\mathsf{An})
      \simeq\mathsf{Ani}(\mathsf{Mod}).
\]
The finite-coproduct-preserving forgetful functor $\mathsf{fPolyMod}\to\mathsf{fPoly}$ induces a projection $p\colon\mathsf{Mod}_{\ge 0}\to\mathsf{AnCRing}$. For an animated ring $A\in\mathsf{AnCRing}$, the category of connective **animated $A$-modules** $\mathsf{Mod}_{\ge 0}(A)$ is the homotopy fibre of $p$ at $A$:
{{< tikzcd width="230" alt="The category of animated A-modules defined as the pullback fibre of p over A" >}}
\mathsf{Mod}_{\ge 0}(A) \ar[d] \ar[r] \ar[dr,phantom,very near start,"\lrcorner"] & \mathsf{Mod}_{\ge 0} \ar[d,"p"] \\
\ast \ar[r,"A"] & \mathsf{AnCRing}
{{< /tikzcd >}}
{{< /definition >}}

The projection $p\colon\mathsf{Mod}_{\ge 0}\to\mathsf{AnCRing}$ remains a cocartesian fibration {{< cite CS24 "§5.1.7" >}}: viewing objects as finite-product-preserving presheaves, $A$ is read off along the left-adjoint zero-module inclusion $\mathsf{fPoly}\hookrightarrow\mathsf{fPolyMod}$, $R\mapsto(R,0)$, and sifted-colimit extension of free-module base change $(R,R^d)\mapsto(B,B^d)$ supplies $p$-cocartesian lifts $M\mapsto M\otimes_A^{\mathbb L}B$ along any animated ring map $A\to B$. Straightening $p$ yields $\mathsf{AnCRing}\to\mathsf{Cat}_\infty$, $A\mapsto\mathsf{Mod}_{\ge 0}(A)$; over a static ring $A\in\mathsf{CRing}$, the fibre $\mathsf{Mod}_{\ge 0}(A)\simeq\mathsf{Ani}(\mathsf{Mod}_A)\simeq\mathsf D_{\ge 0}(A)$ recovers the classical connective derived module category.

Finally, on the $1$-categorical level the symmetric algebra functor carries each finite free module to another finite-variable polynomial ring:
\[
    \operatorname{Sym}\colon\mathsf{fPolyMod}\longrightarrow\mathsf{fPoly},
    \qquad (A,M)\longmapsto\operatorname{Sym}_A(M)=\bigoplus_{n\ge 0}\bigl(M^{\otimes_A n}\bigr)_{\Sigma_n},
\]
where $(-)_{\Sigma_n}$ takes $1$-categorical $\Sigma_n$-coinvariants (so $\operatorname{Sym}_A(A^d)\cong A[y_1,\ldots,y_d]$ remains in $\mathsf{fPoly}$). Animating this functor via sifted cocompletion produces—without chain-level differentials or characteristic hypotheses—the **derived symmetric power functor**
\[
    \operatorname{LSym}\colon\mathsf{Mod}_{\ge 0}\longrightarrow\mathsf{AnCRing},
\]
inducing on each fibre over $A\in\mathsf{AnCRing}$ the left adjoint $\operatorname{LSym}_A\colon\mathsf{Mod}_{\ge 0}(A)\to\mathsf{AnCRing}_{A/}$ to the forgetful functor. What gets animated here are the $1$-categorical coinvariants $(M^{\otimes_A n})_{\Sigma_n}$ rather than the homotopy coinvariants $(M^{\otimes_A^{\mathbb L}n})_{h\Sigma_n}$ in the derived module category: the latter form free connective $\mathbb E_\infty$-algebras (acquiring group homology of $\Sigma_n$ away from characteristic zero, so the free $\mathbb E_\infty$-algebra on one generator differs from $\mathbb Z[x]$), whereas $\operatorname{LSym}_A(A[0])\simeq A[x]$ preserves classical polynomial rings over every base ring, providing the algebraic starting point for derived algebraic geometry.

## References {#references}

<ul class="refs">
  <li id="ref-ARV10">
    <span class="ref-label">[ARV10]</span>
    <strong>Jiří&nbsp;Adámek</strong>,
    <strong>Jiří&nbsp;Rosický</strong>,
    and <strong>Enrico&nbsp;M.&nbsp;Vitale</strong>.
    <em>Algebraic Theories: A Categorical Introduction to General Algebra</em>.
    Cambridge Tracts in Mathematics 184, Cambridge University Press, 2010.
    <a href="https://doi.org/10.1017/CBO9780511760754">DOI</a>.
  </li>

  <li id="ref-CS24">
    <span class="ref-label">[CS24]</span>
    <strong>Kęstutis&nbsp;Česnavičius</strong>
    and <strong>Peter&nbsp;Scholze</strong>.
    <em>Purity for flat cohomology</em>.
    Annals of Mathematics 199(1), 2024, 51–180.
    <a href="https://arxiv.org/abs/1912.10932">arXiv:1912.10932</a>.
    <a href="https://doi.org/10.4007/annals.2024.199.1.2">DOI</a>.
  </li>

  <li id="ref-HTT">
    <span class="ref-label">[HTT]</span>
    <strong>Jacob&nbsp;Lurie</strong>.
    <em>Higher Topos Theory</em>.
    Annals of Mathematics Studies 170, Princeton University Press, 2009.
    <a href="https://www.math.ias.edu/~lurie/papers/HTT.pdf">PDF</a>.
  </li>

  <li id="ref-HA">
    <span class="ref-label">[HA]</span>
    <strong>Jacob&nbsp;Lurie</strong>.
    <em>Higher Algebra</em>.
    2017.
    <a href="https://www.math.ias.edu/~lurie/papers/HA.pdf">PDF</a>.
  </li>
</ul>
