---
title: "An Introduction to Efimov K-Theory"
slug: introduction-to-efimov-k-theory
date: 2026-12-16
lastmod: 2026-12-17
isCJKLanguage: false
math: true
draft: false
description: "Applying algebraic K-theory directly to sheaves on the real line yields zero via the Eilenberg swindle, while passing to compact objects leaves only zero by Neeman's theorem. Using compact morphisms, dualisable categories and Calkin quotients, continuous K-theory bypasses both zeroes, recovers Ω𝕂(R) on the real line, and computes the continuous K-theory of formal schemes via nuclear modules."
tags:
  - K-Theory
  - Efimov K-Theory
  - Dualisable Categories
  - Nuclear Modules
  - Stable Categories
  - Sheaves
categories:
  - Mathematics
ShowToc: true
TocOpen: false
comments: true
---

Apply higher algebraic $K$-theory directly to the derived module category $\mathrm{Mod}_R$ of a ring $R$, and the answer collapses instantly to zero: in any category admitting countable direct sums, $M\oplus M^{\oplus\mathbb N}\simeq M^{\oplus\mathbb N}$ triggers the **Eilenberg swindle**, wiping out every $K$-group. The classical remedy is standard—pass to the {{< wiki "compact-object" "compact objects" >}} $\mathrm{Perf}(R)=\mathrm{Mod}_R^\omega$, excluding infinite direct sums, and define $\mathbb K(R)\coloneqq\mathbb K(\mathrm{Perf}(R))$ (for the construction and universal property of algebraic $K$-theory on $\mathrm{Cat}^{\mathrm{perf}}$, see [An Introduction to Algebraic K-Theory](/en/notes/introduction-to-algebraic-k-theory/)).

Now replace $\mathrm{Mod}_R$ by one of the simplest geometric categories imaginable: sheaves of spectra (or $R$-modules) on the real line, $\operatorname{Shv}(\mathbb R;\mathrm{Sp})$ or $\operatorname{Shv}(\mathbb R;\mathrm{Mod}_R)$. At the top, infinite direct sums still trigger the Eilenberg swindle and return zero. At the bottom, Neeman's theorem tells us that the real line carries not a single non-zero compact sheaf: $\operatorname{Shv}(\mathbb R;\mathrm{Sp})^\omega=0$. Zero at the top, zero at the bottom—can algebraic $K$-theory still extract anything non-trivial from sheaves on the real line?

Throughout this note, "category" means $\infty$-category unless stated otherwise; all limits, colimits, tensor products, pullbacks and pushforwards are derived. We write $\mathsf{An}$ for the category of anima (spaces), $\mathbb S$ for the sphere spectrum, $\Omega$ for the loop functor, $\Map$ for mapping anima (mapping spaces) and $\Hom$ for mapping spectra.

## Two zeroes on the real line {#two-zeroes-on-the-real-line}

First recall the vanishing at the top. Let $\mathcal D$ be a small stable category admitting countable coproducts (for a large category such as $\mathrm{Mod}_R$, enlarge the Grothendieck universe once so the same argument applies), and let $E\colon\mathrm{Cat}^{\mathrm{perf}}\to\mathcal T$ be any additive invariant valued in a stable category $\mathcal T$ (here we use only that $E$ preserves finite products, and in particular sends $0$ to $0$). The exact endofunctor $T(X)=\bigoplus_{n=0}^\infty X$ satisfies
\[
    \mathrm{id}_{\mathcal D}\oplus T\simeq T
\]
by shifting indices. Since $E(\mathcal D\times\mathcal D)\simeq E(\mathcal D)\oplus E(\mathcal D)$, direct sum $\oplus\colon\mathcal D\times\mathcal D\to\mathcal D$ induces addition on $E$, giving $\mathrm{id}+E(T)=E(T)$ in $\pi_0\operatorname{End}_{\mathcal T}(E(\mathcal D))$. Because $\mathcal T$ is stable, $\pi_0\operatorname{End}_{\mathcal T}(E(\mathcal D))$ is an abelian group under addition, so cancelling $E(T)$ forces $\mathrm{id}=0$ and hence $E(\mathcal D)\simeq 0$. In the third section, we will turn this very vanishing into a constructive tool.

Now look at the bottom. For an open subset $U\subset\mathbb R$ with inclusion $j_U\colon U\hookrightarrow\mathbb R$, write $j_{U!}\mathbb S$ for the extension by zero of the constant sphere sheaf $\underline{\mathbb S}_U$. By the adjunction $j_{U!}\dashv j_U^\ast$, for every $\mathcal F\in\operatorname{Shv}(\mathbb R;\mathrm{Sp})$ we have
\[
    \Hom_{\operatorname{Shv}(\mathbb R;\mathrm{Sp})}(j_{U!}\mathbb S,\mathcal F)
      \simeq\Gamma(U,\mathcal F).
\]
In $\mathrm{Mod}_R$, the free module $R$ representing the forgetful functor is the archetype of a compact generator; in $\operatorname{Shv}(\mathbb R;\mathrm{Sp})$, even on the open interval $U=(0,1)$, the representing sheaf $j_{U!}\mathbb S$ fails to be compact. Exhaust $U$ by the nested intervals $U_n=(1/n,\,1-1/n)$ ($n\ge 3$). For any sheaf $\mathcal F$, descent yields
\[
    \Hom\!\left(\operatorname*{colim}_{n\ge 3}j_{U_n!}\mathbb S,\,\mathcal F\right)
      \simeq\lim_{n\ge 3}\Gamma(U_n,\mathcal F)
      \xleftarrow{\;\sim\;}\Gamma(U,\mathcal F)
      \simeq\Hom(j_{U!}\mathbb S,\mathcal F),
\]
so $\operatorname*{colim}_{n\ge 3}j_{U_n!}\mathbb S\xrightarrow{\sim}j_{U!}\mathbb S$ by Yoneda. Were $j_{U!}\mathbb S$ compact, $\mathrm{id}_{j_{U!}\mathbb S}$ would factor through $j_{U_n!}\mathbb S$ for some finite $n$; yet taking the stalk $i_x^\ast$ at any point $x\in(0,1/n)$ (such as $x=1/(2n)$, with closed inclusion $i_x\colon\{x\}\hookrightarrow\mathbb R$) in the uncovered collar forces $\mathrm{id}_{\mathbb S}$ to factor through zero: $\mathbb S\to 0\to\mathbb S$, a contradiction.

Does support at a single point suffice for compactness? On the real line let $\delta=i_{0\ast}\mathbb S$ be the skyscraper sheaf at the origin. Push forward the constant sphere sheaf on $[-1/n,1/n]$ to get $F_n$. The restriction maps give $\operatorname*{colim}_n F_n\simeq\delta$. If $\delta$ were compact, $\mathrm{id}_\delta$ would factor through some $F_n$.

{{< breakable-proof "point" >}}

The origin is not isolated in the real line. Restrict from a sufficiently small open interval about the origin to an open subinterval that misses it. Every section of $\delta$ becomes zero, while constant sections of $F_n$ stay unchanged. Since sheaf maps commute with restriction, every map $\delta\to F_n$ is zero on the stalk at the origin. Thus $\mathrm{id}_\delta$ cannot factor through $F_n$. Neeman’s theorem says that no nonzero sheaf on the real line is compact.

{{< proposition id="prop-neeman" title="No non-zero compact sheaves on the real line" >}}
In both $\operatorname{Shv}(\mathbb R;\mathsf D(\mathbb Z))$ and $\operatorname{Shv}(\mathbb R;\mathrm{Sp})$, the only compact object is zero:
\[
    \operatorname{Shv}(\mathbb R;\mathsf D(\mathbb Z))^\omega=0,
    \qquad
    \operatorname{Shv}(\mathbb R;\mathrm{Sp})^\omega=0.
\]
More generally, Neeman proved the first vanishing on every non-compact connected manifold of dimension at least $1$ {{< cite Nee01 "Theorem 0.1" >}} (and the same reduction gives the spectral version).
{{< /proposition >}}

{{< proof title="From abelian sheaves to sheaves of spectra" >}}
Because $\mathbb R$ has covering dimension $1$, its sheaf category is automatically hypercomplete ({{< cite HTT "Cor. 7.2.1.12, Thm. 7.2.3.6" >}}), identifying $\operatorname{Shv}(\mathbb R;\mathsf D(\mathbb Z))$ with the unbounded derived category of ordinary abelian sheaves; the first equality is therefore {{< cite Nee01 "Theorem 0.1" >}}.

Let $\mathcal F\in\operatorname{Shv}(\mathbb R;\mathrm{Sp})^\omega$. For each $x\in\mathbb R$, the closed pushforward $i_{x\ast}$ preserves all colimits, so its left adjoint $i_x^\ast$ preserves compact objects; every stalk $\mathcal F_x\in\mathrm{Sp}^\omega$ is thus a finite (hence bounded-below) spectrum. Similarly, base change $-\otimes_{\mathbb S}H\mathbb Z\colon\operatorname{Shv}(\mathbb R;\mathrm{Sp})\to\operatorname{Shv}(\mathbb R;\mathsf D(\mathbb Z))$ has a colimit-preserving forgetful right adjoint and therefore preserves compact objects, giving $\mathcal F\otimes_{\mathbb S}H\mathbb Z\simeq 0$ by the first equality. Each finite stalk satisfies $\mathcal F_x\otimes_{\mathbb S}H\mathbb Z\simeq 0$, which forces $\mathcal F_x\simeq 0$ by the Hurewicz theorem; hypercompleteness (joint conservativity of stalks) then gives $\mathcal F\simeq 0$.
{{< /proof >}}

Even on the compact circle $S^1$, the constant sphere sheaf $\underline{\mathbb S}_{S^1}$ becomes compact, yet every compact sheaf is locally constant; since locally constant sheaves are closed under all colimits, colimits of compact sheaves never reach skyscrapers such as $i_{x\ast}\mathbb S$, and $\operatorname{Shv}(S^1;\mathrm{Sp})$ still fails to be compactly generated. The mistake lay in insisting on compact *objects* instead of compact *arrows*.

## Compact morphisms and dualisable categories {#compact-morphisms-and-dualisable-categories}

Return to the open interval $U=(0,1)$. The sheaf $j_{U!}\mathbb S$ failed to be compact because $U$ itself is not compact, so $\Gamma(U,-)$ does not commute with filtered colimits. Now shrink slightly to $V=(1/4,3/4)$, whose closure $K=\overline V=[1/4,3/4]$ is **compact** and sits strictly inside $U$—we say $V$ is **relatively compact in $U$** (or **way below** $U$) and write $V\Subset U$.

Neither $j_{V!}\mathbb S$ nor $j_{U!}\mathbb S$ is compact, yet look at the inclusion $j_{V!}\mathbb S\to j_{U!}\mathbb S$ between them. For every sheaf $\mathcal F$, restriction $\Gamma(U,\mathcal F)\to\Gamma(V,\mathcal F)$ factors naturally through the compact closed subset $K$:
\[
    \Gamma(U,\mathcal F)\longrightarrow\Gamma(K,i_K^\ast\mathcal F)\longrightarrow\Gamma(V,\mathcal F).
\]
Since $K$ is compact Hausdorff, $\Gamma(K,-)$ preserves filtered colimits ({{< cite HTT "Cor. 7.3.4.12" >}}), as do the left adjoint $i_K^\ast$ and $\Omega^\infty$ (passing from $\Hom$ to $\Map$). Thus for **any filtered colimit**, a section over $U$ restricted to $K$ comes from some stage. We can then restrict to $V$. Try the open cover above. The endpoints of $U_4$ and $K$ coincide. Why do we need one more step?

{{< efimov-figure "waybelow" >}}

Moreover, letting $V\Subset U$ range over all relatively compact open subsets still reconstructs the entire sheaf: $j_{U!}\mathbb S\simeq\operatorname*{colim}_{V\Subset U}j_{V!}\mathbb S$. Compactness has not vanished on the real line; it has migrated from **objects** to **morphisms**.

{{< definition id="def-compactly-assembled" title="Compact morphisms and compactly assembled categories" >}}
Let $\mathcal C$ be a presentable stable category, and let $y\colon\mathcal C\hookrightarrow\operatorname{Ind}(\mathcal C)$ be the Yoneda embedding (adjoining small filtered colimits in a larger universe), with left adjoint $\operatorname{colim}\colon\operatorname{Ind}(\mathcal C)\to\mathcal C$.

- A morphism $f\colon X\to Y$ is **compact** if, in $\Fun(\operatorname{Ind}(\mathcal C),\mathsf{An})$, the natural transformation $f^\ast$ admits a factorisation through the canonical assembly map:
\[
    \Map_{\mathcal C}(Y,\operatorname{colim}(-))
      \xrightarrow{\;\exists\;}
    \Map_{\operatorname{Ind}(\mathcal C)}(y(X),-)
      \longrightarrow
    \Map_{\mathcal C}(X,\operatorname{colim}(-))
\]
(this factorisation need only exist, not be unique). In particular, $X$ is compact if and only if $\mathrm{id}_X$ is compact.
- The category $\mathcal C$ is **{{< wiki "compactly-assembled-category" "compactly assembled" >}}** if $\operatorname{colim}\colon\operatorname{Ind}(\mathcal C)\to\mathcal C$ admits a **left adjoint** $\hat y\colon\mathcal C\to\operatorname{Ind}(\mathcal C)$ {{< cite SAG "§21.1.2" >}}.
{{< /definition >}}

Intuitively, $\hat y$ sends each object $Y$ to its formal approximation by compact morphisms in $\operatorname{Ind}(\mathcal C)$—on $\mathbb R$, $\hat y(j_{U!}\mathbb S)$ is literally the formal filtered colimit $\text{``}\operatorname*{colim}_{V\Subset U}\text{''}y(j_{V!}\mathbb S)$. Evaluating the counit of $\hat y\dashv\operatorname{colim}$ at $y(Y)$ supplies a comparison arrow $c_Y\colon\hat y(Y)\to y(Y)$: a morphism $f\colon X\to Y$ is compact precisely when $y(f)$ factors through $c_Y$, and $Y$ is compact precisely when $c_Y$ is an equivalence.

Inside the symmetric monoidal category $(\mathrm{Pr}^{\mathrm L}_{\mathrm{st}},\otimes)$ of presentable stable categories and colimit-preserving functors equipped with the Lurie tensor product (see [Basic Concepts in Higher Algebra](/en/notes/basic-concepts-on-higher-algebra/#-monoidal-category-and--algebra) for symmetric monoidal $\infty$-categories), compact assembly coincides with categorical dualisability.

{{< proposition id="prop-dualisable" title="Characterisations of dualisable categories" >}}
For a presentable stable category $\mathcal C\in\mathrm{Pr}^{\mathrm L}_{\mathrm{st}}$, the following four conditions are equivalent {{< cite SAG "§21.1.2, §D.7.3" >}} {{< cite Efi24 >}} {{< cite Ram24 "§1.3" >}}:

1. $\mathcal C$ is **{{< wiki "dualizable-category" "dualisable" >}}** in the symmetric monoidal category $(\mathrm{Pr}^{\mathrm L}_{\mathrm{st}},\otimes)$;
2. $\mathcal C$ is compactly assembled (i.e. $\operatorname{colim}\colon\operatorname{Ind}(\mathcal C)\to\mathcal C$ admits a left adjoint $\hat y$);
3. $\mathcal C$ is a retract in $\mathrm{Pr}^{\mathrm L}_{\mathrm{st}}$ of a compactly generated stable category;
4. for every uncountable regular cardinal $\kappa\ge\omega_1$ (in particular $\kappa=\omega_1$), $\mathcal C$ is $\kappa$-compactly generated and the colimit functor $p_\kappa\colon\operatorname{Ind}(\mathcal C^\kappa)\to\mathcal C$ admits a fully faithful left adjoint $\hat y_\kappa$.
{{< /proposition >}}

The Calkin construction below relies directly on part (4): every dualisable category is automatically $\omega_1$-compactly generated, since the colimit of any countable chain of compact morphisms is $\omega_1$-compact, forcing $\hat y$ to land inside $\operatorname{Ind}(\mathcal C^{\omega_1})$.

To treat dualisable categories as inputs for $K$-theory, we must also pick the right morphisms. A functor $F\colon\mathcal C\to\mathcal D$ in $\mathrm{Pr}^{\mathrm L}_{\mathrm{st}}$ is **strongly continuous** (an internal left adjoint) if its right adjoint $F^R$ also preserves all colimits—note that "continuous" here follows Efimov and domain theory (preserving compact morphisms), not limit preservation. Let $\mathrm{Cat}_{\mathrm{st}}^{\mathrm{dual}}$ denote the category of dualisable presentable stable categories and strongly continuous functors. For small idempotent-complete stable categories $\mathcal A,\mathcal B\in\mathrm{Cat}^{\mathrm{perf}}$, a functor $\operatorname{Ind}(\mathcal A)\to\operatorname{Ind}(\mathcal B)$ in $\mathrm{Pr}^{\mathrm L}_{\mathrm{st}}$ is strongly continuous precisely when it preserves compact objects (coming from an exact functor $\mathcal A\to\mathcal B$), so
\[
    \operatorname{Ind}\colon\mathrm{Cat}^{\mathrm{perf}}\hookrightarrow\mathrm{Cat}_{\mathrm{st}}^{\mathrm{dual}}
\]
is fully faithful, with essential image the compactly generated stable categories.

Check this on our sheaf functors. For an open subset $j\colon U\hookrightarrow X$ with closed complement $i\colon Z\hookrightarrow X$ in a locally compact Hausdorff space $X$, we have the adjunctions $j_!\dashv j^\ast\dashv j_\ast$ and $i^\ast\dashv i_\ast\dashv i^!$. Both $j_!$ (whose right adjoint $j^\ast$ is a left adjoint) and $i^\ast$ (whose right adjoint is the proper pushforward $i_\ast=i_!$, which preserves colimits) **are strongly continuous**; by contrast, $i_\ast$ is generally **not** strongly continuous (see below).

<details class="ef-aside" id="aside-duality">
<summary>Dual categories, flatness and why closed pushforward is not strongly continuous</summary>

The dual of a dualisable category $\mathcal C$ is $\mathcal C^\vee\simeq\Fun^{\mathrm L}(\mathcal C,\mathrm{Sp})$: for compactly generated categories $\operatorname{Ind}(\mathcal A)^\vee\simeq\operatorname{Ind}(\mathcal A^{\mathrm{op}})$, while for a locally compact Hausdorff space $X$, covariant Verdier duality shows that non-hypercomplete $\operatorname{Shv}(X;\mathrm{Sp})$ is self-dual {{< cite HA "§5.5.5" >}} {{< cite SAG "§21.1.7" >}}. Efimov further proves that $\mathcal C\in\mathrm{Pr}^{\mathrm L}_{\mathrm{st}}$ is dualisable if and only if it is "flat" in $\mathrm{Pr}^{\mathrm L}_{\mathrm{st}}$, meaning $\mathcal C\otimes-$ preserves fully faithful functors {{< cite Efi24 >}} {{< cite Ram24 >}}.

For the closed point $i\colon\{0\}\hookrightarrow\mathbb R$, the right adjoint $i^!$ of $i_\ast$ fails to preserve colimits. Set $\mathcal F=\bigoplus_{n\ge 1}i_{1/n,\ast}\mathbb S=\operatorname*{colim}_N\bigoplus_{n=1}^N i_{1/n,\ast}\mathbb S$. Each finite sum vanishes near $0$, so $\operatorname*{colim}_N i^!(\bigoplus_{n=1}^N i_{1/n,\ast}\mathbb S)\simeq 0$. Yet $\mathcal F$ is supported on the compact set $\{0\}\cup\{1/n\mid n\ge 1\}$, giving $\Gamma(\mathbb R,\mathcal F)\simeq\bigoplus_{n\ge 1}\mathbb S$, whereas $\{1/n\mid n\ge 1\}$ is closed and discrete in $\mathbb R\setminus\{0\}$, giving $\Gamma(\mathbb R\setminus\{0\},\mathcal F)\simeq\prod_{n\ge 1}\mathbb S$; hence $i^!\mathcal F\simeq\operatorname{fib}(\bigoplus\mathbb S\to\prod\mathbb S)\not\simeq 0$. This simultaneously shows that $i_\ast\mathbb S$ is not compact.

</details>

## Calkin categories and continuous $K$-theory {#calkin-and-continuous-k-theory}

On small idempotent-complete stable categories $\mathrm{Cat}^{\mathrm{perf}}$, a **Verdier sequence** (or short exact sequence) $\mathcal A\hookrightarrow\mathcal B\twoheadrightarrow\mathcal B/\mathcal A$, with the quotient idempotent-completed, captures categorical localisation. A functor $E\colon\mathrm{Cat}^{\mathrm{perf}}\to\mathcal E$ to a stable category $\mathcal E$ is a **{{< wiki "localizing-invariant" "localising invariant" >}}** if it sends $0$ to $0$ and every Verdier sequence to a fibre sequence in $\mathcal E$ {{< cite BGT13 >}}; it is **finitary** if it also preserves filtered colimits. Non-connective (Bass–Thomason–Trobaugh) $K$-theory $\mathbb K$ and topological Hochschild homology $\mathrm{THH}$ are finitary localising invariants; by contrast, connective $K$-theory is only additive and fails localisation (missing negative $K$-groups), while $\mathrm{TC}$ is localising but not finitary.

In $\mathrm{Cat}_{\mathrm{st}}^{\mathrm{dual}}$ we have the exact counterpart: a Verdier sequence $\mathcal C'\xrightarrow{i}\mathcal C\xrightarrow{q}\mathcal C''$ of strongly continuous functors where $i$ is fully faithful and $q$ is the localisation quotient by $i(\mathcal C')$. How can a localising invariant $E$ on small categories extend uniquely to $\mathrm{Cat}_{\mathrm{st}}^{\mathrm{dual}}$?

Warm up on a compactly generated category $\mathcal C=\operatorname{Ind}(\mathcal A)$ with $\kappa=\omega_1$. Look at the Verdier sequence of small stable categories
\[
    \mathcal A=\mathcal C^\omega\longrightarrow\mathcal C^{\omega_1}
      \longrightarrow\operatorname{Calk}(\mathcal A)\coloneqq\mathcal C^{\omega_1}/\mathcal A.
\]
Because $\mathcal C^{\omega_1}$ admits countable coproducts, the Eilenberg swindle from the first section forces $E(\mathcal C^{\omega_1})\simeq 0$. The localisation fibre sequence therefore deloops $E(\mathcal A)$ into the quotient (the categorical analogue of bounded operators modulo compact operators in functional analysis):
\[
    E(\mathcal A)\xrightarrow{\;\sim\;}\Omega\,E\!\left(\mathcal C^{\omega_1}/\mathcal A\right).
\]
For $E=\mathbb K$, this is the classical Bass–Schlichting delooping from [An Introduction to Algebraic K-Theory](/en/notes/introduction-to-algebraic-k-theory/#nonconnective-k-theory)—immediately explaining why non-connective $\mathbb K$ is required ($\Omega$ shifts $K_0$ of the quotient down into $K_{-1}(\mathcal A)$).

Now let $\mathcal C\in\mathrm{Cat}_{\mathrm{st}}^{\mathrm{dual}}$ be **arbitrary**, even with $\mathcal C^\omega=0$ as for $\operatorname{Shv}(\mathbb R;\mathrm{Sp})$. Forming $\mathcal C^{\omega_1}/\mathcal C^\omega$ would leave $\mathcal C^{\omega_1}$ unchanged and still swindle to zero. Instead, fix any uncountable regular cardinal $\kappa\ge\omega_1$ (such as $\kappa=\omega_1$) and use {{< thmref "prop-dualisable" >}} (4) to form the adjunction triple
\[
    \hat y_\kappa\dashv p_\kappa\dashv i_R\colon
    \mathcal C\rightleftarrows\operatorname{Ind}(\mathcal C^\kappa).
\]
Here $i_R$ is the restricted Yoneda inclusion $\mathcal C\simeq\operatorname{Ind}_\kappa(\mathcal C^\kappa)\hookrightarrow\operatorname{Ind}(\mathcal C^\kappa)$, which is fully faithful ($p_\kappa i_R\simeq\mathrm{id}_{\mathcal C}$); Yoneda on $\Map_{\mathcal C}(p_\kappa\hat y_\kappa X,Z)\simeq\Map(\hat y_\kappa X,i_R Z)\simeq\Map_{\mathcal C}(X,p_\kappa i_R Z)$ then yields $\mathrm{id}_{\mathcal C}\xrightarrow{\sim}p_\kappa\hat y_\kappa$, so $\hat y_\kappa$ is automatically fully faithful. Define the **continuous {{< wiki "calkin-category" "Calkin category" >}}** as the kernel of $p_\kappa$:
\[
    \operatorname{Calk}_\kappa^{\mathrm{cont}}(\mathcal C)
      \coloneqq\ker\!\left(p_\kappa\colon\operatorname{Ind}(\mathcal C^\kappa)\longrightarrow\mathcal C\right).
\]
For every $G\in\operatorname{Ind}(\mathcal C^\kappa)$, the cofibre $q(G)=\cofib(\hat y_\kappa p_\kappa G\to G)$ lies in $\ker(p_\kappa)$, supplying a left adjoint $q$ to the inclusion $j\colon\operatorname{Calk}_\kappa^{\mathrm{cont}}(\mathcal C)\hookrightarrow\operatorname{Ind}(\mathcal C^\kappa)$ and assembling a Verdier sequence in $\mathrm{Cat}_{\mathrm{st}}^{\mathrm{dual}}$:
\[
    \mathcal C\xrightarrow{\;\hat y_\kappa\;}
    \operatorname{Ind}(\mathcal C^\kappa)\xrightarrow{\;q\;}
    \operatorname{Calk}_\kappa^{\mathrm{cont}}(\mathcal C).
\]
Two short checks settle the key properties:
1. **Both arrows are strongly continuous**: $\hat y_\kappa^R=p_\kappa$ preserves all colimits, so $\ker(p_\kappa)$ is closed under all colimits in $\operatorname{Ind}(\mathcal C^\kappa)$ and $q^R=j$ preserves all colimits as well.
2. **The quotient is compactly generated**: since $q^R=j$ preserves colimits, $q$ carries the compact generators $\mathcal C^\kappa$ of $\operatorname{Ind}(\mathcal C^\kappa)$ to compact objects; because $q$ is essentially surjective and colimit-preserving, $q(\mathcal C^\kappa)$ generates $\operatorname{Calk}_\kappa^{\mathrm{cont}}(\mathcal C)$ by compact objects.

Even when $\mathcal C$ possesses no non-zero compact objects at all, embedding it via $\hat y_\kappa$ into $\operatorname{Ind}(\mathcal C^\kappa)$ and passing to the quotient produces a **compactly generated** Calkin category (quotienting by $\hat y_\kappa(\mathcal C)$ breaks countable coproducts on $\operatorname{Calk}_\kappa^{\mathrm{cont}}(\mathcal C)^\omega$—for $\mathcal C=\operatorname{Ind}(\mathcal A)$, each non-zero $A\in\mathcal A$ vanishes in the quotient while $A^{\oplus\mathbb N}$ survives—and thus escapes the swindle). Applying any localising extension of $E$ to this sequence kills the middle term by the Eilenberg swindle on $\mathcal C^\kappa$, leaving only one possible value.

{{< theorem id="thm-efimov-extension" title="Efimov's continuous extension theorem" >}}
For any stable category $\mathcal E$, restriction along the fully faithful embedding $\operatorname{Ind}\colon\mathrm{Cat}^{\mathrm{perf}}\hookrightarrow\mathrm{Cat}_{\mathrm{st}}^{\mathrm{dual}}$ induces an equivalence
\[
    \Fun_{\mathrm{loc}}\!\left(\mathrm{Cat}_{\mathrm{st}}^{\mathrm{dual}},\mathcal E\right)
      \xrightarrow{\;\sim\;}
    \Fun_{\mathrm{loc}}\!\left(\mathrm{Cat}^{\mathrm{perf}},\mathcal E\right).
\]
For every localising invariant $E$, its unique extension $E^{\mathrm{cont}}$ is given on any dualisable category $\mathcal C$ and any uncountable regular cardinal $\kappa\ge\omega_1$ (in particular $\kappa=\omega_1$) by
\[
    E^{\mathrm{cont}}(\mathcal C)\;\simeq\;\Omega\,E\!\left(\operatorname{Calk}_\kappa^{\mathrm{cont}}(\mathcal C)^\omega\right).
\]
When $\mathcal E$ admits filtered colimits, $E^{\mathrm{cont}}$ preserves filtered colimits in $\mathrm{Cat}_{\mathrm{st}}^{\mathrm{dual}}$ if and only if $E$ is finitary {{< cite Efi24 >}} {{< cite Hoy18 >}}.
{{< /theorem >}}

Setting $E=\mathbb K$ defines **{{< wiki "continuous-k-theory" "continuous $K$-theory" >}}** $\mathbb K^{\mathrm{cont}}$ (also called **Efimov $K$-theory**). Note the terminology: "continuous" in $E^{\mathrm{cont}}$ refers to extending from compactly generated to dualisable categories (valid equally for non-finitary invariants such as $\mathrm{TC}$), not to preserving filtered colimits.

<details class="ef-aside" id="aside-kappa">
<summary>Independence of $\kappa$ and why the extension is localising</summary>

For $\omega_1\le\kappa\lt\lambda$, stacking the $\kappa$- and $\lambda$-Calkin sequences into a commutative ladder puts $\mathrm{id}_{\mathcal C}$ on the left (as both $\hat y_\kappa$ and $\hat y_\lambda$ factor $\hat y$) and the fully faithful embedding $\operatorname{Ind}(\mathcal C^\kappa)\hookrightarrow\operatorname{Ind}(\mathcal C^\lambda)$ in the middle; since the left-hand arrow is the identity, the middle and right-hand vertical maps of compactly generated categories have equivalent Verdier quotients; passing to compact objects yields two Verdier sequences in $\mathrm{Cat}^{\mathrm{perf}}$ sharing the quotient $\mathcal C^\lambda/\mathcal C^\kappa$, namely $\mathcal C^\kappa\hookrightarrow\mathcal C^\lambda\twoheadrightarrow\mathcal C^\lambda/\mathcal C^\kappa$ and $\operatorname{Calk}_\kappa^{\mathrm{cont}}(\mathcal C)^\omega\hookrightarrow\operatorname{Calk}_\lambda^{\mathrm{cont}}(\mathcal C)^\omega\twoheadrightarrow\mathcal C^\lambda/\mathcal C^\kappa$. Since $\mathcal C^\kappa$ and $\mathcal C^\lambda$ both admit countable coproducts, the Eilenberg swindle forces $E(\mathcal C^\kappa)\simeq 0\simeq E(\mathcal C^\lambda)$, hence $E(\mathcal C^\lambda/\mathcal C^\kappa)\simeq 0$, which yields $E(\operatorname{Calk}_\kappa^{\mathrm{cont}}(\mathcal C)^\omega)\xrightarrow{\sim}E(\operatorname{Calk}_\lambda^{\mathrm{cont}}(\mathcal C)^\omega)$.

Checking that $E^{\mathrm{cont}}$ sends every Verdier sequence in $\mathrm{Cat}_{\mathrm{st}}^{\mathrm{dual}}$ to a fibre sequence relies on Neeman's $\kappa$-localisation theorem (every strongly continuous Verdier sequence remains a Verdier sequence on $\kappa$-compact objects) together with the $3\times 3$ lemma, showing that $\mathcal C\mapsto\operatorname{Calk}_\kappa^{\mathrm{cont}}(\mathcal C)^\omega$ preserves Verdier sequences; see {{< cite Efi24 >}} and {{< cite Hoy18 >}}.

</details>

## Continuous $K$-theory of the real line {#continuous-k-theory-of-the-real-line}

Return now to the real line with $\mathbb K^{\mathrm{cont}}$ in hand. For any locally compact Hausdorff space $X$, the non-hypercomplete sheaf category $\operatorname{Shv}(X;\mathrm{Sp})$ is compactly assembled and hence dualisable ({{< cite SAG "§21.1.7" >}}); for any dualisable $\mathcal C$, it satisfies $\operatorname{Shv}(X;\mathcal C)\simeq\operatorname{Shv}(X;\mathrm{Sp})\otimes\mathcal C$ ({{< cite HA "Prop. 4.8.1.17" >}}) and remains dualisable (on spaces of finite covering dimension such as $\mathbb R^d$, $S^d$ or $[0,1]$, the underlying $\infty$-topos is automatically hypercomplete, so $\mathrm{Sp}$ coefficients yield hypercomplete sheaves of spectra while $\mathrm{Mod}_R$ coefficients agree with the classical unbounded derived category of $R$-module sheaves). By our check on $j_!$ and $i^\ast$ at the end of the second section, every open–closed decomposition $U\xhookrightarrow{j}X\xhookleftarrow{i}Z$ yields a Verdier sequence in $\mathrm{Cat}_{\mathrm{st}}^{\mathrm{dual}}$,
\[
    \operatorname{Shv}(U;\mathcal C)\xrightarrow{\;j_!\;}
    \operatorname{Shv}(X;\mathcal C)\xrightarrow{\;i^\ast\;}
    \operatorname{Shv}(Z;\mathcal C),
\]
echoing the Mayer–Vietoris pullback squares of derived sections in [Sheaf Cohomology as Sheafification](/en/notes/sheaf-cohomology-as-sheafification/#the-thesis-cohomology--sheafification--global-sections). Applying $E^{\mathrm{cont}}$ produces a fibre sequence that is covariant on open subsets and contravariant on closed subsets—matching the excision axiom for **compactly supported sections** $\Gamma_c$.

{{< theorem id="thm-real-line" title="Continuous K-theory on locally compact spaces and the real line" >}}
Let $X$ be a locally compact Hausdorff space, $\mathcal C\in\mathrm{Cat}_{\mathrm{st}}^{\mathrm{dual}}$, and $E\colon\mathrm{Cat}^{\mathrm{perf}}\to\mathcal E$ a **finitary** localising invariant valued in a presentable stable category (in particular $E=\mathbb K$). Then there is a natural equivalence
\[
    E^{\mathrm{cont}}\!\left(\operatorname{Shv}(X;\mathcal C)\right)
      \;\simeq\;\Gamma_c\!\left(X;\,\underline{E^{\mathrm{cont}}(\mathcal C)}_X\right).
\]
In particular, for every $d\ge 1$ and every dualisable $\mathcal C$, we have $E^{\mathrm{cont}}(\operatorname{Shv}([0,\infty);\mathcal C))\simeq 0$ and
\[
    E^{\mathrm{cont}}\!\left(\operatorname{Shv}(\mathbb R^d;\mathcal C)\right)
      \;\simeq\;\Omega^d E^{\mathrm{cont}}(\mathcal C).
\]
See {{< cite Efi24 >}} and {{< cite Hoy18 >}}.
{{< /theorem >}}

For any compactly generated target $\mathcal E$ (such as $\mathcal E=\mathrm{Sp}$ and $E=\mathbb K$; dualisable targets follow immediately as retracts via {{< thmref "prop-dualisable" >}} (3)), the formula on $S^d$, $[0,1]$, $[0,\infty)$ and $\mathbb R^d$ can be deduced directly; the full theorem for arbitrary locally compact Hausdorff spaces and general presentable targets $\mathcal E$ is proved without stalk conservativity in {{< cite Efi24 >}}. On the compact space $K=S^d$ or $[0,1]$, assign to each compact subset $K'\subset K$ the object $F(K')\coloneqq E^{\mathrm{cont}}(\operatorname{Shv}(K';\mathcal C))$. Then $F(\varnothing)\simeq 0$, open–closed Verdier sequences give Mayer–Vietoris pullbacks for unions $K_1\cup K_2$, and for any downward-directed family of compact subsets $\{K_\alpha\}$ the equivalence $\operatorname*{colim}_\alpha\operatorname{Shv}(K_\alpha;\mathcal C)\simeq\operatorname{Shv}(\bigcap_\alpha K_\alpha;\mathcal C)$ combined with **finitariness** of $E$ gives $\operatorname*{colim}_\alpha F(K_\alpha)\simeq F(\bigcap_\alpha K_\alpha)$. By Lurie's $\mathcal K$-sheaf theorem ({{< cite HTT "Thm. 7.3.4.9" >}}), $F$ defines a sheaf $\mathcal F\in\operatorname{Shv}(K;\mathcal E)$.

Meanwhile, constant-sheaf pullback $\pi_K^\ast\colon\mathcal C\to\operatorname{Shv}(K;\mathcal C)$ has colimit-preserving right adjoint $\Gamma(K,-)$, hence is strongly continuous and induces $E^{\mathrm{cont}}(\mathcal C)\to F(K)=\Gamma(K,\mathcal F)$; by the adjunction $\underline{(-)}_K\dashv\Gamma(K,-)$ this yields a map of sheaves $\underline{E^{\mathrm{cont}}(\mathcal C)}_K\to\mathcal F$ whose stalk at every $x\in K$ is $E^{\mathrm{cont}}(i_x^\ast\pi_K^\ast)\simeq\mathrm{id}$. Because $S^d$ and $[0,1]$ have finite covering dimension, $\operatorname{Shv}(K;\mathsf{An})$ has finite homotopy dimension and is hypercomplete ({{< cite HTT "Cor. 7.2.1.12, Thm. 7.2.3.6" >}}); since $\mathcal E$ is compactly generated, testing against compact objects reduces to $\mathsf{An}$ and makes stalks jointly conservative in $\operatorname{Shv}(K;\mathcal E)$, yielding $E^{\mathrm{cont}}(\operatorname{Shv}(K;\mathcal C))\simeq\Gamma(K;\underline{E^{\mathrm{cont}}(\mathcal C)}_K)$. Since $S^d$ and $[0,1]$ are finite CW complexes, $\Gamma(K;\underline{M}_K)\simeq M^K$; applying the open–closed fibre sequence to $\mathbb R^d\hookrightarrow S^d\hookleftarrow\{\infty\}$ and to $[0,1)\hookrightarrow[0,1]\hookleftarrow\{1\}$ then yields $\Omega^d E^{\mathrm{cont}}(\mathcal C)$ and the vanishing on $[0,\infty)\cong[0,1)$.

For $d=1$ the shift follows directly from vanishing on the half-line $X=[0,\infty)$. Split $X$ into the open ray $U=(0,\infty)\cong\mathbb R$ and the origin. The last row applies $E^{\mathrm{cont}}$ to the sheaf categories, with $M=E^{\mathrm{cont}}(\mathcal C)$. The middle term vanishes, so the left term is the fibre $\Omega M$ of $0\to M$.

{{< efimov-figure "excision" >}}

Finitariness is genuinely sharp here: for the non-finitary localising invariant $E=\prod_{m\in\mathbb N}\mathbb K$ (whose continuous extension is again $\prod_m\mathbb K^{\mathrm{cont}}$), evaluating on the discrete space $X=\mathbb N$ yields $\prod_m\bigoplus_k\mathbb K^{\mathrm{cont}}(\mathcal C)$ on the left versus $\bigoplus_k\prod_m\mathbb K^{\mathrm{cont}}(\mathcal C)$ on the right, and whenever $\mathbb K^{\mathrm{cont}}(\mathcal C)\not\simeq 0$ (for instance $\mathcal C=\mathrm{Sp}$) the canonical comparison map $\bigoplus_k\prod_m\mathbb K^{\mathrm{cont}}(\mathcal C)\to\prod_m\bigoplus_k\mathbb K^{\mathrm{cont}}(\mathcal C)$ misses diagonal elements and fails to be an equivalence.

Returning to our opening paradox with $\mathcal C=\mathrm{Mod}_R$ and $d=1$, continuous $K$-theory gives
\[
    \mathbb K^{\mathrm{cont}}\!\left(\operatorname{Shv}(\mathbb R;\mathrm{Mod}_R)\right)
      \;\simeq\;\Omega\,\mathbb K(R),
    \qquad
    \pi_n\,\mathbb K^{\mathrm{cont}}\!\left(\operatorname{Shv}(\mathbb R;\mathrm{Mod}_R)\right)
      \cong K_{n+1}(R).
\]
Even without a single non-zero compact object, $\operatorname{Shv}(\mathbb R;\mathrm{Mod}_R)$ retains the entire algebraic $K$-theory of $R$, shifted down by one loop: for a field $k$, its $\pi_0$ is $K_1(k)=k^\times$ and its $\pi_{-1}$ is $K_0(k)=\mathbb Z$ (confirming once more why negative $K$-groups are unavoidable); for the integers $\mathbb Z$, its $\pi_0$ is $K_1(\mathbb Z)=\{\pm 1\}$. Just as the opening square of [Stable Dold–Kan and Descent](/en/notes/stable-doldkan-and-descent/#introduction) carves a non-trivial loop space $\Omega$ out of an edge with both endpoints zero, the real line turns a two-sided zero into a single exact loop $\Omega$.

Following this line further, analysing discrete spaces, their compactifications and the real line leads to Efimov's conceptual new proof of the Kasprowski–Winges theorem that algebraic $K$-theory commutes with arbitrary infinite products of small stable categories {{< cite KW19 >}} {{< cite Efi24 >}}. Meanwhile, condensed mathematics and analytic geometry supply a second major family of dualisable categories that fail to be compactly generated: categories of {{< wiki "nuclear-module" "nuclear modules" >}}.

## Nuclear modules and continuous $K$-theory of formal completions {#nuclear-modules}

The second section replaced compact objects with compact morphisms, upgrading compactly generated categories to compactly assembled ones. In the symmetric monoidal setting, the exact counterpart replaces dualisable objects with **trace-class morphisms**, leading to Clausen and Scholze's theory of nuclear objects and nuclear modules {{< cite CS20 >}} {{< cite Efi25 >}}.

Let $\mathcal C\in\mathrm{CAlg}(\mathrm{Pr}^{\mathrm L}_{\mathrm{st}})$ be a compactly generated symmetric monoidal stable category with compact monoidal unit $\mathbb 1_{\mathcal C}$, and write $X^\vee\coloneqq\underline{\Hom}(X,\mathbb 1_{\mathcal C})$ for the predual of $X$ (where $\underline{\Hom}$ denotes the internal Hom of $\mathcal C$). For any morphism $f\colon X\to Y$, evaluation induces a canonical comparison map
\[
    \Map_{\mathcal C}\!\left(\mathbb 1_{\mathcal C},\,Y\otimes X^\vee\right)
      \longrightarrow
    \Map_{\mathcal C}\!\left(\mathbb 1_{\mathcal C},\,\underline{\Hom}(X,Y)\right)
      \simeq\Map_{\mathcal C}(X,Y).
\]
We say that $f$ is **trace-class** if it lies in the image of this map (coming from a tensor $\mathbb 1_{\mathcal C}\to Y\otimes X^\vee$); for ordinary vector spaces, a tensor $\sum_i y_i\otimes\ell_i\in Y\otimes X^\vee$ represents a finite-rank operator $v\mapsto\sum_i\ell_i(v)y_i$. In particular, a compact object $P$ is dualisable if and only if $\mathrm{id}_P$ is trace-class.

{{< definition id="def-nuclear" title="Nuclear and basic nuclear objects" >}}
Let $\mathcal C\in\mathrm{CAlg}(\mathrm{Pr}^{\mathrm L}_{\mathrm{st}})$ be a compactly generated symmetric monoidal stable category with compact unit $\mathbb 1_{\mathcal C}$. An object $M\in\mathcal C$ is **nuclear** if every morphism $P\to M$ from a compact object $P\in\mathcal C^\omega$ is trace-class {{< cite CS20 >}} {{< cite Efi25 "Def. 1.25" >}}; write $\mathrm{Nuc}(\mathcal C)\subseteq\mathcal C$ for the full subcategory of nuclear objects. An object $M$ is **basic nuclear** if $M\simeq\operatorname*{colim}(P_0\to P_1\to P_2\to\cdots)$ is a sequential colimit of compact objects along trace-class maps.
{{< /definition >}}

Just as sheaves on $\mathbb R$ assemble from nested compact inclusions $V\Subset U$, basic nuclear objects are built from compact objects along trace-class transitions. Whenever the compact objects of $\mathcal C$ are closed under tensor products and their preduals are nuclear (as in solid and liquid modules), $\mathrm{Nuc}(\mathcal C)$ coincides with the **rigidification** $\mathcal C^{\mathrm{rig}}$: it is automatically a rigid symmetric monoidal category, hence **dualisable** in $(\mathrm{Pr}^{\mathrm L}_{\mathrm{st}},\otimes)$, even though it typically fails to be compactly generated {{< cite Efi25 "§1" >}}.

For a commutative ring $R$ with a finitely generated ideal $I$, Clausen and Scholze take the nuclear objects among the solid modules over the $I$-adic completion $R^\wedge_I$. This gives the category $\mathrm{Nuc}^{\mathrm{CS}}(R^\wedge_I)$ of nuclear modules.

<details class="ef-aside" id="aside-nuclear-modules">
<summary>Construction in solid modules and a p-adic example</summary>

The cleanest examples come from solid abelian groups and $I$-adically complete rings. The derived category $\mathsf D(\mathrm{Solid}_{\mathbb Z})$ of light solid abelian groups is compactly generated by the compact projective object $\prod_{\mathbb N}\mathbb Z$ (which is not dualisable; its predual is $\bigoplus_{\mathbb N}\mathbb Z$), with compact unit $\mathbb Z$; over discrete $\mathbb Z$, nuclear objects simply recover ordinary complexes, $\mathrm{Nuc}(\mathsf D(\mathrm{Solid}_{\mathbb Z}))\simeq\mathrm{Mod}_{\mathbb Z}$ {{< cite CS22 >}} {{< cite Efi25 "§7.2" >}}. Now take a commutative ring $R$ with a finitely generated ideal $I=(a_1,\dots,a_m)$, and form the inverse limit $R^\wedge_I\coloneqq\lim_n R/\!\!/(a_1^n,\dots,a_m^n)$ of derived Koszul quotients **inside** $\mathsf D(\mathrm{Solid}_{\mathbb Z})$, retaining its $I$-adic solid topology (its underlying ring agrees with the ordinary $I$-adic completion when $R$ is Noetherian). Passing to nuclear objects inside solid modules $\mathsf D(\mathrm{Solid}_{(R^\wedge_I,\mathbb Z)})=\mathrm{Mod}_{R^\wedge_I}(\mathsf D(\mathrm{Solid}_{\mathbb Z}))$ defines the Clausen–Scholze category of **nuclear modules**
\[
    \mathrm{Nuc}^{\mathrm{CS}}(R^\wedge_I)\;\coloneqq\;\mathrm{Nuc}\!\left(\mathsf D(\mathrm{Solid}_{(R^\wedge_I,\mathbb Z)})\right).
\]

Over $R^\wedge_I=\mathbb Z_p$, nuclearity immediately separates functional analysis from discrete algebra. For the one-point compactification $S=\mathbb N\cup\{\infty\}$, continuous functions split as $C(S,\mathbb Z_p)\simeq\mathbb Z_p\oplus c_0(\mathbb N,\mathbb Z_p)$, and the $p$-adic Banach $\mathbb Z_p$-module $c_0(\mathbb N,\mathbb Z_p)=(\bigoplus_{\mathbb N}\mathbb Z_p)^\wedge_p$ of null sequences is **nuclear**; by contrast, the compact generator $\prod_{\mathbb N}\mathbb Z_p$ is **not** nuclear, since a compact nuclear object must be dualisable, and the dualisable objects of $\mathsf D(\mathrm{Solid}_{(\mathbb Z_p,\mathbb Z)})$ are precisely $\mathrm{Perf}(\mathbb Z_p)$. Even though $\mathrm{Nuc}^{\mathrm{CS}}(\mathbb Z_p)$ contains plenty of compact objects—precisely $\mathrm{Perf}(\mathbb Z_p)$—it is **not compactly generated**: otherwise the canonical $\mathbb Z$-linear functor $\mathrm{Mod}_{\mathbb Z_p}\to\mathrm{Nuc}^{\mathrm{CS}}(\mathbb Z_p)$ would be an equivalence, yet Efimov computes continuous relative Hochschild homology $\mathrm{HH}^{\mathrm{cont}}(\mathrm{Nuc}^{\mathrm{CS}}(\mathbb Z_p)/\mathbb Z)\simeq\mathbb Z_p$ {{< cite Efi25 "Cor. 7.20" >}}, whereas ordinary Hochschild homology has $\mathrm{HH}_1(\mathbb Z_p/\mathbb Z)\cong\Omega^1_{\mathbb Z_p/\mathbb Z}\neq 0$.

</details>

Efimov also rigidifies the derived $I$-complete module category $\mathsf D_{I\text{-}\mathrm{compl}}(R)$ directly to obtain a variant $\mathrm{Nuc}(R^\wedge_I)$ (equivalent to the inverse limit $\lim^{\mathrm{dual}}_n\mathrm{Mod}_{R/\!\!/(a_1^n,\dots,a_m^n)}$ in $\mathrm{Cat}_{\mathrm{st}}^{\mathrm{dual}}$), which contains $\mathrm{Nuc}^{\mathrm{CS}}(R^\wedge_I)$ as a full subcategory sharing the compact objects $\mathrm{Perf}(R^\wedge_I)$, and proves the Clausen–Scholze conjecture for continuous $K$-theory of formal schemes.

{{< theorem id="thm-nuclear-k" title="Continuous K-theory of nuclear modules" >}}
Let $R$ be a commutative ring and $I=(a_1,\dots,a_m)\subseteq R$ a finitely generated ideal. For every finitary localising invariant $E$, the inclusion $\mathrm{Nuc}^{\mathrm{CS}}(R^\wedge_I)\hookrightarrow\mathrm{Nuc}(R^\wedge_I)$ induces an equivalence $E^{\mathrm{cont}}(\mathrm{Nuc}^{\mathrm{CS}}(R^\wedge_I))\xrightarrow{\sim}E^{\mathrm{cont}}(\mathrm{Nuc}(R^\wedge_I))$ {{< cite Efi25 "Cor. 7.11" >}}; furthermore, for continuous $K$-theory $\mathbb K^{\mathrm{cont}}$ (and any finitary localising invariant commuting with countable products),
\[
    \mathbb K^{\mathrm{cont}}\!\left(\mathrm{Nuc}^{\mathrm{CS}}(R^\wedge_I)\right)
      \;\simeq\;
    \mathbb K^{\mathrm{cont}}\!\left(\mathrm{Nuc}(R^\wedge_I)\right)
      \;\simeq\;
    \lim_{n\to\infty}\mathbb K\!\left(R/\!\!/(a_1^n,\dots,a_m^n)\right).
\]
When $R$ is Noetherian, the right-hand side simplifies to classical continuous $K$-theory $\lim_n\mathbb K(R/I^n)$ {{< cite Efi25 "Cor. 6.3, Cor. 7.10" >}}.
{{< /theorem >}}

Over $R^\wedge_I=\mathbb Z_p$, restricting to compact objects $\mathrm{Perf}(\mathbb Z_p)$ yields only the discrete algebraic $K$-theory $\mathbb K(\mathbb Z_p)$, forgetting the $p$-adic topology; applying Efimov's continuous $K$-theory to the single dualisable category $\mathrm{Nuc}^{\mathrm{CS}}(\mathbb Z_p)$ directly recovers the continuous $K$-theory $\lim_n\mathbb K(\mathbb Z/p^n)$ of $\operatorname{Spf}\mathbb Z_p$. Following the same trace-class and rigidification paradigm, nuclear modules on analytic Huber pairs and rigidifications of Archimedean liquid $\mathbb C$-modules likewise live inside $\mathrm{Cat}_{\mathrm{st}}^{\mathrm{dual}}$ ({{< cite CS20 >}} {{< cite CS22 >}}), bringing topological sheaves, formal schemes and analytic geometry under a single roof.

## References {#references}

<ul class="refs">
  <li id="ref-Efi24">
    <span class="ref-label">[Efi24]</span>
    <strong>Alexander&nbsp;I.&nbsp;Efimov</strong>.
    <em>K-theory and localizing invariants of large categories</em>.
    arXiv:2405.12169, 2024.
    <a href="https://arxiv.org/abs/2405.12169">arXiv</a>.
  </li>

  <li id="ref-Efi25">
    <span class="ref-label">[Efi25]</span>
    <strong>Alexander&nbsp;I.&nbsp;Efimov</strong>.
    <em>Localizing invariants of inverse limits</em>.
    arXiv:2502.04123, 2025.
    <a href="https://arxiv.org/abs/2502.04123">arXiv</a>.
  </li>

  <li id="ref-CS20">
    <span class="ref-label">[CS20]</span>
    <strong>Dustin&nbsp;Clausen</strong>
    and <strong>Peter&nbsp;Scholze</strong>.
    <em>Lectures on Analytic Geometry</em>.
    Lecture notes, 2019/20.
    <a href="https://people.mpim-bonn.mpg.de/scholze/Analytic.pdf">PDF</a>.
  </li>

  <li id="ref-CS22">
    <span class="ref-label">[CS22]</span>
    <strong>Dustin&nbsp;Clausen</strong>
    and <strong>Peter&nbsp;Scholze</strong>.
    <em>Condensed Mathematics and Complex Geometry</em>.
    Lecture notes, 2022.
    <a href="https://people.mpim-bonn.mpg.de/scholze/Complex.pdf">PDF</a>.
  </li>

  <li id="ref-Hoy18">
    <span class="ref-label">[Hoy18]</span>
    <strong>Marc&nbsp;Hoyois</strong>.
    <em>K-Theory of Dualizable Categories (After A. Efimov)</em>.
    Lecture notes, 2018.
    <a href="https://hoyois.app.uni-regensburg.de/papers/efimov.pdf">PDF</a>.
  </li>

  <li id="ref-Ram24">
    <span class="ref-label">[Ram24]</span>
    <strong>Maxime&nbsp;Ramzi</strong>.
    <em>Dualizable presentable ∞-categories</em>.
    arXiv:2410.21537, 2024.
    <a href="https://arxiv.org/abs/2410.21537">arXiv</a>.
  </li>

  <li id="ref-Nee01">
    <span class="ref-label">[Nee01]</span>
    <strong>Amnon&nbsp;Neeman</strong>.
    <em>On the derived category of sheaves on a manifold</em>.
    Documenta Mathematica 6, 2001, 483–488.
  </li>

  <li id="ref-BGT13">
    <span class="ref-label">[BGT13]</span>
    <strong>Andrew&nbsp;J.&nbsp;Blumberg</strong>,
    <strong>David&nbsp;Gepner</strong>,
    and <strong>Gonçalo&nbsp;Tabuada</strong>.
    <em>A universal characterization of higher algebraic K-theory</em>.
    Geometry &amp; Topology 17, 2013, 733–838.
    <a href="https://arxiv.org/abs/1001.2282">arXiv</a>.
  </li>

  <li id="ref-KW19">
    <span class="ref-label">[KW19]</span>
    <strong>Daniel&nbsp;Kasprowski</strong>
    and <strong>Christoph&nbsp;Winges</strong>.
    <em>Algebraic K-theory of stable ∞-categories via binary complexes</em>.
    Journal of Topology 12(2), 2019, 442–462.
    <a href="https://arxiv.org/abs/1805.06175">arXiv</a>.
  </li>

  <li id="ref-HTT">
    <span class="ref-label">[HTT]</span>
    <strong>Jacob&nbsp;Lurie</strong>.
    <em>Higher Topos Theory</em>.
    Princeton University Press, 2009.
    <a href="https://www.math.ias.edu/~lurie/papers/HTT.pdf">PDF</a>.
  </li>

  <li id="ref-HA">
    <span class="ref-label">[HA]</span>
    <strong>Jacob&nbsp;Lurie</strong>.
    <em>Higher Algebra</em>.
    2017.
    <a href="https://www.math.ias.edu/~lurie/papers/HA.pdf">PDF</a>.
  </li>

  <li id="ref-SAG">
    <span class="ref-label">[SAG]</span>
    <strong>Jacob&nbsp;Lurie</strong>.
    <em>Spectral Algebraic Geometry</em>.
    2018.
    <a href="https://www.math.ias.edu/~lurie/papers/SAG-rootfile.pdf">PDF</a>.
  </li>
</ul>
