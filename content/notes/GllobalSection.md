---
title: "Sheaf Cohomology as Sheafification"
slug: sheaf-cohomology-as-sheafification
date: 2025-12-27
lastmod: 2026-12-17
isCJKLanguage: false
math: true
draft: false
description: "In the classical derived category of the projective line, a non-zero morphism can vanish on both standard affine charts—what goes missing when we glue? Sheaf cohomology as derived sheafification, and Zariski and faithfully flat descent for quasi-coherent modules."
tags:
  - Descent
  - Barr--Beck--Lurie
  - Higher Category Theory
  - Higher Algebra
  - Sheaf Cohomology
categories:
  - Mathematics
ShowToc: true
TocOpen: false
comments: true
aliases:
  - /notes/sheaf-cohomology-as-sheafification/
  - /global-section
  - /notes/spectral-sequences-as-bookkeeping-not-structure/
---

Let $\mathcal F$ be a sheaf of abelian groups on a scheme $X$. Placing the sections over each open $W$ in degree zero defines a presheaf with values in the derived $\infty$-category $\mathsf D(\mathbb Z)$:
\[
    P_{\mathcal F}(W)=\mathcal F(W)[0].
\]
If $\mathcal F$ is already a sheaf in the ordinary sense, what is left to sheafify? Consider a two-open cover $X=U\cup V$ and the restriction difference map
\[
    \delta\colon \mathcal F(U)\oplus\mathcal F(V)\longrightarrow\mathcal F(U\cap V),
    \qquad \delta(s_U,s_V)=s_U|_{U\cap V}-s_V|_{U\cap V}.
\]
In the category of abelian groups, the pullback of $\mathcal F(U)$ and $\mathcal F(V)$ over $\mathcal F(U\cap V)$ is $\ker\delta$, which the ordinary sheaf condition identifies with $\mathcal F(X)$. Forming the same pullback in the stable $\infty$-category $\mathsf D(\mathbb Z)$ yields instead the homotopy fibre of $\delta$, represented in cohomological degrees $0$ and $1$ by the two-term complex
\[
    \bigl[\,\mathcal F(U)\oplus\mathcal F(V)
       \xrightarrow{\delta}\mathcal F(U\cap V)\,\bigr].
\]
It retains $\ker\delta\simeq\mathcal F(X)$ in degree $0$ and records $\operatorname{coker}\delta$ in degree $1$. Ordinary gluing ensures that compatible local sections patch uniquely, but says nothing about surjectivity of $\delta$: need every section on the overlap be a difference of restrictions?[^course]

## A twisting sheaf on the projective line {#twisting-sheaf}

Let $k$ be a field. Following the functor-of-points viewpoint of [From Solutions of Equations to Quasi-Coherent Modules](/en/notes/from-equations-to-quasi-coherent-modules/#twisting-sheaves), we study the line bundle $\mathcal F=\mathcal O_X(-2)$ on $X=\mathbb P^1_k$. To match the cover $X=U\cup V$ above and avoid clashing with $s_U,s_V$, we denote the two standard charts by $U,V$ and the quotient-line coordinates by $a_0,a_1$. For any commutative $k$-algebra $A$, an $A$-point $x=[a_0:a_1]$ of $X$ is an isomorphism class of quotient lines
\[
    q\colon A^2\twoheadrightarrow L,\qquad a_i=q(e_i),
\]
with $L$ an invertible $A$-module. By [Remark 3.4.7 of *Algebraic Geometry: A Functor-of-Points Viewpoint*](/papers/notes/AG.pdf#page=124), $\mathcal O_X(1)(x)=L$, so we set
\[
    \mathcal F(x)=\mathcal O_X(-2)(x)
    =\Hom_A(L^{\otimes 2},A).
\]
Base change along $A\to B$ sends $x$ to the quotient $B^2\twoheadrightarrow L\otimes_A B$; since $L$ is invertible, $\mathcal F(x_B)\simeq\mathcal F(x)\otimes_A B$. A section over an open assigns such a functional to every $A$-point $x$ in that open, compatibly with base change.

On the affine open $U=\Spec k[t]$ where $a_0$ generates $L$, we have $a_1=t a_0$; on $V=\Spec k[u]$ where $a_1$ generates $L$, we have $a_0=u a_1$. Taking functionals $\eta_0,\eta_1$ normalised by $\eta_i(a_i\otimes a_i)=1$ gives bases of $\mathcal F$ on the two charts (the squares of the dual bases). On the overlap $U\cap V$, $u=t^{-1}$ and $a_1\otimes a_1=t^2(a_0\otimes a_0)$, whence $\eta_1=t^{-2}\eta_0$.

Because both $a_0$ and $a_1$ generate $L$ on $U\cap V$, setting $\omega(a_0\otimes a_1)=1$ defines the overlap section
\[
    \omega=t^{-1}\eta_0=u^{-1}\eta_1.
\]
To test whether $\omega$ lies in the image of $\delta$, express the difference map in the basis $\eta_0$:
\[
    \delta\bigl(f(t)\eta_0,g(u)\eta_1\bigr)
    =\bigl(f(t)-t^{-2}g(t^{-1})\bigr)\eta_0.
\]
Terms from $U$ span all non-negative powers of $t$, while terms from $V$ span all powers $t^m$ with $m\le -2$; the two ranges are disjoint and miss precisely the power $t^{-1}$ corresponding to $\omega$. Thus $\ker\delta=0$ and $\operatorname{coker}\delta=k\cdot[\omega]$: if $P_{\mathcal F}$ were a derived sheaf, its value on $X$ would carry this non-zero first cohomology, yet by definition $P_{\mathcal F}(X)=\mathcal F(X)[0]=0$.

So $P_{\mathcal F}$ genuinely requires derived {{< wiki "sheafification" "sheafification" >}}. Yet sheafifying alters a presheaf globally: why does it change the value on $X$ while leaving the values on $U$, $V$ and $U\cap V$ unchanged? All three opens are affine, and for quasi-coherent modules affineness forces higher cohomology to vanish; we establish this vanishing theorem below.

## Sheafification and derived sections {#the-thesis-cohomology--sheafification--global-sections}

Let $L_X$ denote sheafification on the small Zariski site $X_{\mathrm{Zar}}$ with values in $\mathsf D(\mathbb Z)$.

{{< proposition id="prop-cohomology-sheafification" title="Derived sheafification yields derived sections" >}}
For any sheaf of abelian groups $\mathcal F$ on a scheme $X$ and any open subset $W\subset X$, the derived sections $\Gamma(W,\mathcal F)$ (using homological indexing, so $H^i(W,\mathcal F)=\pi_{-i}\Gamma(W,\mathcal F)$) satisfy a natural equivalence
\[
    \Gamma(W,\mathcal F)\simeq (L_XP_{\mathcal F})(W).
\]
{{< /proposition >}}

The cohomology **sheaves** of $L_XP_{\mathcal F}$ remain concentrated in degree zero and recover $\mathcal F$, yet the complex $(L_XP_{\mathcal F})(W)$ evaluated on an individual open $W$ can still have higher cohomology.

{{< proof title="Comparison with an injective resolution" >}}
Choose an injective resolution $\mathcal F\to I^\bullet$; we verify that $W\mapsto I^\bullet(W)$ satisfies derived descent. Write $\mathbb Z[W]$ for the extension by zero of the constant sheaf $\mathbb Z$ on $W$, which satisfies $\Hom(\mathbb Z[W],\mathcal G)=\mathcal G(W)$. For any open cover of $W$, taking the free sheaf of abelian groups $\mathbb Z[-]$ levelwise on the Čech nerve produces a resolution of $\mathbb Z[W]$: exactness may be checked on stalks, where any member of the cover containing the point supplies a contraction. Applying $\Hom(-,I^q)$ shows that the augmented Čech complex with coefficients in each injective sheaf $I^q$ is exact; since $I^\bullet$ is bounded below, rowwise exactness yields descent on totalisations.

The natural map $P_{\mathcal F}\to I^\bullet(-)$ induces isomorphisms on sheafified cohomology presheaves. Because sheafification preserves cohomological lower bounds and equivalences between bounded-below sheaves are detected on cohomology sheaves, it follows that $L_XP_{\mathcal F}\simeq I^\bullet(-)$. Evaluating on $W$ recovers the classical derived sections.
{{< /proof >}}

Applying {{< thmref "prop-cohomology-sheafification" >}} to our two-open cover $X=U\cup V$ produces the **Mayer–Vietoris** homotopy pullback square
{{< tikzcd width="270" alt="Derived sections on X are the homotopy pullback of the sections on U and V over their intersection" >}}
\Gamma(X, \mathcal{F}) \ar[r] \ar[d] \ar[dr, phantom, very near start, "\lrcorner"] & \Gamma(U, \mathcal{F}) \ar[d] \\
\Gamma(V, \mathcal{F}) \ar[r] & \Gamma(U \cap V, \mathcal{F}).
{{< /tikzcd >}}
Its long exact sequence contains
\[
    0\longrightarrow\operatorname{coker}\delta
    \xrightarrow{\partial} H^1(X,\mathcal F)
    \longrightarrow H^1(U,\mathcal F)\oplus H^1(V,\mathcal F).
\]

### Descent for morphisms in the classical derived category {#descent-for-morphisms}

Return to $X=\mathbb P^1_k$ and $\mathcal F=\mathcal O_X(-2)$: given the zero morphism on each chart, how many ways can we glue them into a global morphism? Write $\mathcal D(W)$ for the derived $\infty$-category of sheaves of $\mathcal O_W$-modules and $h\mathcal D(W)$ for its homotopy category (the classical derived category). Under the identification
\[
    H^1(X,\mathcal F)\simeq
    \Hom_{h\mathcal D(X)}(\mathcal O_X,\mathcal F[1]),
\]
the non-zero class $\alpha=\partial[\omega]$ from the Mayer–Vietoris exact sequence corresponds to a non-zero morphism $\mathcal O_X\to\mathcal F[1]$ whose restrictions to both $U$ and $V$ vanish. Thus $0$ and $\alpha$ are two distinct gluings of the same pair of local zero morphisms; even with source and target fixed, gluing morphisms is not unique, so the presheaf of ordinary categories $W\mapsto h\mathcal D(W)$ fails Zariski descent.

To distinguish these two gluings we pass to the untruncated mapping space
\[
    M(W)=\Map_{\mathcal D(W)}(\mathcal O_W,\mathcal F|_W[1])
        \simeq\Omega^\infty\bigl(\Gamma(W,\mathcal F)[1]\bigr),
\]
where $\Omega^\infty$ extracts the underlying space of a spectrum, retaining all non-negative homotopy groups ($\pi_k(\Omega^\infty E)\simeq\pi_k(E)$ for $k\ge 0$), while $[1]$ is suspension ($\pi_{k+1}(E[1])\simeq\pi_k(E)$). Because both the shift equivalence $[1]$ and the right adjoint $\Omega^\infty$ preserve pullbacks, the Mayer–Vietoris square exhibits $M(X)$ as the homotopy pullback of $M(U)$ and $M(V)$ over $M(U\cap V)$: after choosing the zero map on both $U$ and $V$, gluing still requires a homotopy from zero to zero on $U\cap V$, i.e. a loop based at $0$.

Since $\pi_1(M(W),0)\simeq\pi_0\Gamma(W,\mathcal F)=\mathcal F(W)$, the overlap section $\omega$ supplies a loop class: gluing along the constant loop yields $0$, whereas gluing along $\omega$ yields $\alpha$. If a global morphism is null-homotopic on both charts, altering the two null-homotopies shifts the overlap loop class by $\delta(s_U,s_V)$, accounting for $\operatorname{coker}\delta$ in the exact sequence. Passing to $\pi_0 M(W)=H^1(W,\mathcal F)$ on each open before gluing erases this loop information on the overlap.

{{< math-experiment "gluing" >}}

### The derived Čech complex {#derived-cech}

For an arbitrary open cover $\mathfrak U=(U_i)_{i\in I}$, write $U_{i_0\ldots i_p}=U_{i_0}\cap\cdots\cap U_{i_p}$ and form the cosimplicial object of derived sections
\[
    C^p(\mathfrak U,\mathcal F)=
    \prod_{i_0,\ldots,i_p}\Gamma(U_{i_0\ldots i_p},\mathcal F).
\]
Derived descent reads $\Gamma(X,\mathcal F)\simeq\mathrm{Tot}\,C^\bullet(\mathfrak U,\mathcal F)$, where the right-hand side is the **{{< wiki "cech-cohomology" "derived Čech complex" >}}** and totalisation $\mathrm{Tot}$ denotes the limit over $\mathbb{\Delta}$.

<span id="rmk-naive-cech"></span>Truncating the sections on each intersection to $H^0$ before totalising yields the classical **naïve Čech complex**. Whenever higher cohomology vanishes on every finite intersection, this truncation loses nothing; in general, however, information is lost—for instance, covering $X$ by itself via $\{X\}$ produces $\mathcal F(X)[0]$ from the naïve Čech complex, whereas the derived Čech complex still recovers $\Gamma(X,\mathcal F)$.

The same viewpoint also describes **derived pushforward** directly: given a morphism $f\colon Y\to X$ and a sheaf $\mathcal G$ on $Y$, the preimage of an open cover is again an open cover, so $W\mapsto\Gamma(f^{-1}W,\mathcal G)$ already satisfies derived descent and hence
\[
    \Gamma(W,f_\ast\mathcal G)\simeq\Gamma(f^{-1}W,\mathcal G).
\]
Setting $W=X$ yields the equivalence on {{< wiki "global-sections" "global sections" >}}, while the higher direct images $R^if_\ast\mathcal G$ arise by sheafifying $W\mapsto H^i(f^{-1}W,\mathcal G)$ to obtain the homotopy sheaves $\pi_{-i}(f_\ast\mathcal G)$.

## Affine descent for quasi-coherent modules {#quasi-coherent-sheaves-are-sheaves}

<span id="conventions"></span>From now on we omit the $\mathrm R$-prefix on derived functors, and all limits, colimits and tensor products are derived. For a connective ($\pi_{\lt 0}=0$) $\mathbb E_\infty$-ring $R$, write $\mathrm{Mod}_R$ for the stable $\infty$-category of $R$-module spectra and $\Hom_R(M,N)$ for its derived mapping spectrum. For an ordinary commutative ring $R$, one may simply read $\mathrm{Mod}_R$ as $\mathsf D(R)$; in the spectral setting, principal opens and localisations $A_f$ are still controlled by $\pi_0 A$.

On $\Spec R$, an $R$-module $M$ assigns $M\otimes_R R_f$ to each principal open $D(f)$. Expressing this via base change extends it to any connective $R$-algebra $A$ (a commutative $R$-algebra whose underlying $\mathbb E_\infty$-ring is connective):
\[
    \mathcal F_M(A)=M\otimes_R A,
\]
extending scalars along $R\to A$ and then viewing the result as an $R$-module by restriction of scalars. This defines a presheaf on the big affine Zariski site $(\mathrm{Aff}/\Spec R)_{\mathrm{Zar}}$ (allowing spectral affines), where a finite principal open cover of $\Spec A$ is specified by elements $f_1,\ldots,f_r$ generating the unit ideal in $\pi_0 A$.

{{< theorem id="thm-qcoh-sheaf" title="Quasi-coherent modules are Zariski sheaves" >}}
For any connective $\mathbb E_\infty$-ring $R$ and any $M\in\mathrm{Mod}_R$, the presheaf $\mathcal F_M$ satisfies Zariski descent: for every connective $R$-algebra $A$ and every finite principal open cover $(D(f_i))_i$ of $\Spec A$, there is a natural equivalence
\[
    M\otimes_R A \xrightarrow{\;\sim\;}
    \lim_{[p]\in\mathbb{\Delta}}\prod_{i_0,\ldots,i_p}
    \bigl(M\otimes_R A_{f_{i_0}\cdots f_{i_p}}\bigr).
\]
{{< /theorem >}}

{{< corollary id="cor-affine-vanishing" title="Affine vanishing" >}}
For an ordinary commutative ring $R$ and an ordinary $R$-module $M$,
\[
    \Gamma(\Spec R,\widetilde M)\simeq M[0],
    \qquad H^i(\Spec R,\widetilde M)=0\quad(i\gt 0).
\]
{{< /corollary >}}

{{< proof >}}
Restrict the sheaf of {{< thmref "thm-qcoh-sheaf" >}} to the basis of principal opens in the small site. Since localisation is flat, $M[0]\otimes_R R_f\simeq M_f[0]$, and forgetting the $R$-module structure recovers the values of $P_{\widetilde M}$ on that basis. The forgetful functor preserves limits, so $P_{\widetilde M}$ already satisfies derived descent on the basis; because principal opens are quasi-compact and form a basis of $\Spec R$, sheafification depends only on values on this basis and therefore leaves them unchanged. Setting $f=1$ gives the result.
{{< /proof >}}

Accepting {{< thmref "thm-qcoh-sheaf" >}}, one may jump directly to [the first cohomology of the projective line](#projective-line) to complete the opening computation.

To prove {{< thmref "thm-qcoh-sheaf" >}}, combine the finite principal cover into a single ring map $A\to S=\prod_{i=1}^r A_{f_i}$; it is {{< wiki "faithfully-flat" "faithfully flat" >}} because each localisation is flat, the product is finite and the principal opens cover $\Spec A$. Setting $N=M\otimes_R A$, the tensor product formula for localisations identifies the product of sections on $(p+1)$-fold intersections with
\[
    N\otimes_A S^{\otimes_A(p+1)}.
\]
The proof thus reduces to determining when totalising these modules recovers $N$.

## Faithfully flat descent {#faithfully-flat-descent}

### Descendable algebras {#descendable-algebras}

When $N$ already carries an $S$-module structure, letting the first factor of $S$ act on $N$ yields an extra codegeneracy (analogous to multiplying adjacent factors in commutative algebra) that contracts the augmented cosimplicial object. How can we extend this argument to an arbitrary $A$-module?

Following Mathew, let $\mathcal C$ be a stable presentable symmetric monoidal $\infty$-category whose tensor product preserves colimits separately in each variable (our main example being $\mathcal C=\mathrm{Mod}_A$).

{{< definition id="def-descendable" title="Thick tensor ideals and descendable algebras" >}}
<span id="def-thick-tensor-ideal"></span>For a commutative algebra $B\in\mathrm{CAlg}(\mathcal C)$ in $\mathcal C$, the **thick tensor ideal** $\langle B\rangle$ generated by $B$ is the smallest full subcategory containing $B$ and closed under finite limits, finite colimits, retracts and tensoring with arbitrary objects. We call $B$ **descendable** if the tensor unit $\mathbf 1$ belongs to $\langle B\rangle$ {{< cite "mathew-galois" "Def. 3.18" >}}.
{{< /definition >}}

Returning to $S=\prod_{i=1}^r A_{f_i}$, each $A_{f_i}$ is an $A$-module retract of $S$ and hence belongs to $\langle S\rangle$. Put
\[
    \begin{gathered}
        K_i = \operatorname{fib}(A\to A_{f_i}), \\
        E_j = K_1\otimes_A\cdots\otimes_A K_j, \\
        E_0 = A.
    \end{gathered}
\]
Localising $E_r$ at any $f_i$ kills the factor $K_i$ and therefore kills $E_r$; since $f_1,\ldots,f_r$ generate the unit ideal in $\pi_0 A$, every $\pi_0 A$-module $\pi_q E_r$ vanishes after localisation at each $f_i$ and hence vanishes, so $E_r=0$. On the other hand, the cofibre sequences
\[
    E_j\longrightarrow E_{j-1}\longrightarrow E_{j-1}\otimes_A A_{f_j}
\]
all have right-hand term in $\langle S\rangle$. Working backwards from $E_r=0$ to $E_0=A$ shows that $S$ is descendable over $A$.

The remaining obstacle is that totalisation $\mathrm{Tot}$ is an infinite limit, which tensoring with an arbitrary object need not preserve. Consider instead the partial totalisations of a cosimplicial object $Y^\bullet$,
\[
    T_n(Y^\bullet)=\mathrm{Tot}_{\le n}Y^\bullet
        =\lim_{[p]\in\mathbb{\Delta}_{\le n}}Y^p,
\]
forming an inverse tower $\cdots\to T_2\to T_1\to T_0$ (by coinitiality of the poset of non-empty faces $\mathcal P_\ast([n])\to\mathbb{\Delta}_{\le n}$, each stage reduces to a finite limit; see [Stable Dold–Kan and Descent](/en/notes/stable-doldkan-and-descent/#coinitial)).

{{< definition id="def-pro-constant" title="Pro-constancy" >}}
A cosimplicial object $Y^\bullet$ is **pro-constant** with value $Y$ if its inverse tower $\{T_n(Y^\bullet)\}_n$ is equivalent in $\mathrm{Pro}(\mathcal C)$ to the constant tower on $Y$.
{{< /definition >}}

In $\mathrm{Pro}(\mathcal C)$, the mapping space from $\{X_m\}$ to $\{Y_n\}$ is $\lim_n\operatorname*{colim}_m\Map_{\mathcal C}(X_m,Y_n)$: for each target level $n$, a map need only be defined from some sufficiently high stage $m$. A pro-constant tower therefore need not stabilise at any finite stage—taking the same non-zero object at every level with zero transition maps gives a tower equivalent to zero in $\mathrm{Pro}(\mathcal C)$, since the identity on any stage vanishes after precomposing with one transition map, even though no transition map is an equivalence.

{{< lemma id="lem-pro-constant" title="Two basic properties of pro-constancy" >}}
<span id="ex-split-pro-constant"></span><span id="ex-tensor-pro-constant"></span>In $\mathcal C$:
1. If an augmented cosimplicial object $Y^{-1}\to Y^\bullet$ is split (i.e. admits extra codegeneracies compatible with the cosimplicial operators), then $Y^\bullet$ is pro-constant with value $Y^{-1}$ {{< cite "mathew-galois" "Ex. 3.11" >}}.
2. If $Y^\bullet$ is pro-constant with value $Y$, then for every $Z\in\mathcal C$ the object $Y^\bullet\otimes Z$ is pro-constant with value $Y\otimes Z$, and the canonical map
\[
    (\mathrm{Tot}\,Y^\bullet)\otimes Z
    \xrightarrow{\;\sim\;}\mathrm{Tot}(Y^\bullet\otimes Z)
\]
is an equivalence, with $\mathrm{Tot}\,Y^\bullet\simeq Y$ {{< cite "mathew-galois" "Ex. 3.13" >}}.
{{< /lemma >}}

{{< proof >}}
For (1), the extra codegeneracies furnish a retraction of $Y^{-1}\to T_n(Y^\bullet)$ via $T_n(Y^\bullet)\to Y^0\xrightarrow{s^{-1}}Y^{-1}$, and make each transition map $T_{n+1}(Y^\bullet)\to T_n(Y^\bullet)$ factor through $Y^{-1}$ via that retraction and the augmentation. Individual stages $T_n(Y^\bullet)$ need not equal $Y^{-1}$, but the transition maps kill the discrepancy one step higher, giving a pro-equivalence $\mathrm{const}(Y^{-1})\xrightarrow{\sim}\{T_n(Y^\bullet)\}_n$. For (2), exactness of $-\otimes Z$ preserves the finite limits defining each $T_n$, carrying the pro-equivalence to one between $\{T_n(Y^\bullet\otimes Z)\}_n$ and $\mathrm{const}(Y\otimes Z)$; taking limits yields $\mathrm{Tot}\,Y^\bullet\simeq Y$ and $(\mathrm{Tot}\,Y^\bullet)\otimes Z\simeq Y\otimes Z\simeq\mathrm{Tot}(Y^\bullet\otimes Z)$.
{{< /proof >}}

Write $B^\bullet$ for the Amitsur object of $B$, with $B^p=B^{\otimes(p+1)}$, cofaces inserting the unit and codegeneracies multiplying adjacent factors (for $A\to S$, tensoring with $N$ recovers $N\otimes_A S^{\otimes_A(p+1)}$).

{{< theorem id="thm-mathew-procon" title="Mathew's pro-constancy characterisation" >}}
An algebra $B\in\mathrm{CAlg}(\mathcal C)$ is descendable if and only if the augmentation $\mathbf 1\to B^\bullet$ induces a pro-equivalence
\[
    \mathrm{const}(\mathbf 1)\xrightarrow{\;\sim\;}
    \{T_n(B^\bullet)\}_n.
\]
See {{< cite "mathew-galois" "Prop. 3.20" >}}.
{{< /theorem >}}

{{< proof >}}
Consider the objects $Z$ for which $\mathrm{const}(Z)\to\{T_n(Z\otimes B^\bullet)\}_n$ is a pro-equivalence. Exactness of partial totalisations gives closure under finite limits, finite colimits and retracts, and {{< thmref "lem-pro-constant" >}} (2) gives closure under tensoring, so these objects form a thick tensor ideal. When $Z=B$, multiplying the two leftmost factors of $B$ supplies a splitting, placing $B$ in the ideal by {{< thmref "lem-pro-constant" >}} (1); if $B$ is descendable, the ideal also contains $\mathbf 1$.

Conversely, an inverse map from the tower to the constant object $\mathbf 1$ is represented by a map $T_n(B^\bullet)\to\mathbf 1$ at some finite stage. Composing with the augmentation gives the identity, making $\mathbf 1$ a retract of $T_n(B^\bullet)$; since $T_n(B^\bullet)$ is built from tensor powers of $B$ by finite limits, it lies in $\langle B\rangle$, whence $\mathbf 1\in\langle B\rangle$.
{{< /proof >}}

### Proof of Zariski descent {#proof-of-the-main-theorem}

We can now complete the proof of {{< thmref "thm-qcoh-sheaf" >}}. Fix a connective $R$-algebra $A$ and a finite principal open cover $(D(f_i))_i$. We have already shown that $S=\prod_i A_{f_i}$ is descendable over $A$. Applying {{< thmref "thm-mathew-procon" >}} to $S$ and tensoring with $N=M\otimes_R A$ via {{< thmref "lem-pro-constant" >}} (2) yields
\[
    N\xrightarrow{\;\sim\;}
    \lim_{[p]\in\mathbb{\Delta}}\bigl(N\otimes_A S^{\otimes_A(p+1)}\bigr).
\]
Distributing the tensor products over the finite products gives
\[
    S^{\otimes_A(p+1)}\simeq
    \prod_{i_0,\ldots,i_p} A_{f_{i_0}\cdots f_{i_p}},
\]
under which inserting a unit corresponds to restricting to an intersection. The displayed limit therefore expresses precisely Zariski descent for $\mathcal F_M$ on $\Spec A$.

### Descent for module categories {#descent-for-module-categories}

So far we started with a global module $N$, restricted it to a cover and recovered it by totalising. What if we are given only local modules equipped with coherent {{< wiki "descent-datum" "descent data" >}}? That requires descent for the entire module category.

{{< theorem id="thm-mathew-bbl" title="Mathew's descent for module categories" >}}
If $B\in\mathrm{CAlg}(\mathcal C)$ is descendable, base change induces an equivalence of $\infty$-categories
\[
    \mathcal C\xrightarrow{\;\sim\;}
    \lim_{[p]\in\mathbb{\Delta}}\mathrm{Mod}_{B^{\otimes(p+1)}}(\mathcal C).
\]
See {{< cite "mathew-galois" "Prop. 3.22" >}}.
{{< /theorem >}}

{{< proof >}}
Apply the Barr–Beck–Lurie comonadic descent criterion to the free module functor $F(Z)=B\otimes Z$ and its right adjoint, the forgetful functor: it suffices to check that $F$ is conservative and preserves totalisations of $F$-split cosimplicial objects. If $B\otimes Z=0$, the objects $W$ with $W\otimes Z=0$ form a thick tensor ideal containing $B$; by descendability, setting $W=\mathbf 1$ gives $Z=0$, and exactness of $F$ makes $F$ conservative.

Now suppose $F(Y^\bullet)$ admits an extension to a split augmented cosimplicial object. The objects $W$ for which $W\otimes Y^\bullet$ is pro-constant again form a thick tensor ideal (constant pro-objects are closed under finite limits, finite colimits and retracts, while {{< thmref "lem-pro-constant" >}} (2) handles tensor products). By {{< thmref "lem-pro-constant" >}} (1) this ideal contains $B$ and hence $\mathbf 1$, so $Y^\bullet$ itself is pro-constant. A second application of {{< thmref "lem-pro-constant" >}} (2) shows that $F$ preserves its totalisation. Together with the Beck–Chevalley condition for base change and the fact that the forgetful functor creates limits and detects equivalences, Barr–Beck–Lurie comonadic descent {{< cite "lurie-ha" "Cor. 4.7.5.3" >}} yields the asserted equivalence.
{{< /proof >}}

For a treatment of partial totalisation towers and the nilpotence characterisation of descendability via the stable Dold–Kan correspondence and Adams towers—as well as an alternative proof of comonadicity without pro-objects—see [Stable Dold–Kan and Descent](/en/notes/stable-doldkan-and-descent/#chap:application).

### Descendability of faithfully flat maps {#faithfully-flat-maps-are-descendable}

For a general faithfully flat map $R\to S$, we no longer have a family of principal opens to kill one by one, but we can still iterate tensor powers of the single fibre $K=\operatorname{fib}(R\to S)$. Unlike the vanishing $E_r=0$ above, exhibiting $R$ as a retract of a cofibre requires only that the map $K^{\otimes m}\to R$ be null-homotopic, even when $K^{\otimes m}$ itself is non-zero.

{{< definition id="def-flat-ff" title="Flatness and faithful flatness" >}}
Let $R$ be a connective $\mathbb E_\infty$-ring. A connective $R$-module $M$ is **flat** if $-\otimes_R M$ is $t$-exact (preserving connectivity and truncation bounds)—equivalently, $\pi_0 M$ is flat over $\pi_0 R$ and the canonical map
\[
    \pi_i R\otimes_{\pi_0 R}\pi_0 M\longrightarrow\pi_i M
\]
is an isomorphism for every $i$. A map $R\to S$ of connective $\mathbb E_\infty$-rings is **faithfully flat** if $S$ is flat over $R$ and $\pi_0 R\to\pi_0 S$ is faithfully flat in the classical sense.
{{< /definition >}}

We write $\operatorname{Ext}^i_R(M,N)=\pi_{-i}\Hom_R(M,N)$; for connective $R$-modules $M,N$, one has $\pi_0(M\otimes_R N)\simeq\pi_0 M\otimes_{\pi_0 R}\pi_0 N$. To bound the stage at which a null-homotopy appears, we impose a cardinality bound on a **module** (not algebra) presentation: for a non-negative integer $n$, an ordinary module is **$\aleph_n$-presentable** if it admits a presentation with fewer than $\aleph_n$ generators and relations (so $n=0$ means finitely presented and $n=1$ means at most countably presented).

{{< lemma id="lem-flat-ext" title="Lurie's Ext vanishing for flat modules" >}}
Let $M$ be a flat $R$-module whose $\pi_0 M$ is $\aleph_n$-presentable over $\pi_0 R$. Then for every connective $R$-module $N$,
\[
    \operatorname{Ext}^m_R(M,N)=0\qquad(m\gt n).
\]
See {{< cite "lurie-sag" "Lemma D.3.3.7" >}}.
{{< /lemma >}}

With this vanishing lemma in hand, writing $K$ as the shift $C[-1]$ of $C=\cofib(R\to S)$ allows the cardinality bound to force some tensor power $K^{\otimes m}\to R$ to be null-homotopic, exhibiting $R$ as a retract.

{{< theorem id="thm-ff-descent" title="Faithfully flat descent with a size bound" >}}
Let $R\to S$ be a faithfully flat map of connective $\mathbb E_\infty$-rings. If there exists a finite $n$ such that $\pi_0 S$ is $\aleph_n$-presentable as a $\pi_0 R$-module, then $S$ is descendable over $R$, and hence
\[
    \mathrm{Mod}_R\xrightarrow{\;\sim\;}
    \lim_{[p]\in\mathbb{\Delta}}\mathrm{Mod}_{S^{\otimes_R(p+1)}}.
\]
See {{< cite "lurie-sag" "Prop. D.3.3.1" >}}.
{{< /theorem >}}

{{< proof >}}
Write $\rho\colon K\to R$ for the fibre map and set $C=\cofib(R\to S)$. To see that $C$ is flat, base change along $R\to S$: the map $S\to S\otimes_R S$ is split by multiplication, making $C\otimes_R S$ a retract of the flat $S$-module $S\otimes_R S$. Since
\[
    \pi_i(P\otimes_R S)\simeq
    \pi_i P\otimes_{\pi_0 R}\pi_0 S
\]
for every $R$-module $P$, faithfully flat base change detects the vanishing of homotopy groups, so $t$-exactness of $-\otimes_R C$ may be tested after base change (faithfulness is essential: the flat map $\mathbb Z\to\mathbb Q$ has non-flat cofibre $\mathbb Q/\mathbb Z$).

Since $K\simeq C[-1]$, we have $K^{\otimes m}\simeq C^{\otimes m}[-m]$ (all tensor products over $R$), placing the homotopy class of the $m$th tensor power $\rho^{(m)}$ in
\[
    [K^{\otimes m},R]\simeq
    \operatorname{Ext}^m_R(C^{\otimes m},R).
\]
The module $\pi_0 C$ is obtained from $\pi_0 S$ by imposing the single additional relation $1_S=0$; tensoring generators and imposing the relations in each factor gives a presentation of $\pi_0(C^{\otimes m})$ with fewer than $\aleph_n$ generators and relations. Since $C^{\otimes m}$ remains flat, {{< thmref "lem-flat-ext" >}} shows that $\rho^{(m)}$ is null-homotopic for $m\gt n$.

Finally, factoring $\rho^{(m+1)}$ as
\[
    K^{\otimes(m+1)}\xrightarrow{\rho\otimes\mathrm{id}}
    K^{\otimes m}\xrightarrow{\rho^{(m)}}R
\]
yields a cofibre sequence
\[
    K^{\otimes m}\otimes_R S\longrightarrow
    \cofib(\rho^{(m+1)})\longrightarrow
    \cofib(\rho^{(m)}).
\]
Starting from $\cofib(\rho)=S$, induction places every $\cofib(\rho^{(m)})$ in $\langle S\rangle$. Once $m\gt n$, the null-homotopy of $\rho^{(m)}$ gives
\[
    \cofib(\rho^{(m)})\simeq R\oplus K^{\otimes m}[1],
\]
so taking a retract yields $R\in\langle S\rangle$. Descent for module categories follows from {{< thmref "thm-mathew-bbl" >}}.
{{< /proof >}}

Returning to a finite principal open cover, {{< thmref "thm-ff-descent" >}} gives an alternative proof that $A\to\prod_i A_{f_i}$ is descendable: each localisation $\pi_0(A_f)$ has a countable $\pi_0 A$-module presentation with generators $e_j$ representing $f^{-j}$ and relations $fe_{j+1}=e_j$ ($j\ge 0$), so a finite product is still countably presented and $n=1$ suffices. By contrast, our earlier argument established descendability directly from the cover without invoking $\operatorname{Ext}$-vanishing.

## The naïve Čech complex and sheaf cohomology {#naïve-čech-as-a-special-case}

Return to a sheaf of abelian groups $\mathcal F$ on an ordinary scheme $X$. Whenever a fixed open cover $\mathfrak U$ satisfies $H^q(W,\mathcal F)=0$ ($q\gt 0$) on every non-empty finite intersection $W$, we may replace each $\Gamma(W,\mathcal F)$ by $\mathcal F(W)[0]$ in the derived Čech complex, so naïve Čech cohomology computes sheaf cohomology.

{{< corollary id="cor-naive-cech-separated" title="Affine covers of separated schemes" >}}
Let $X$ be a separated scheme, $\mathfrak U$ an affine open cover and $\mathcal F$ a {{< wiki "quasi-coherent-sheaf" "quasi-coherent sheaf" >}}. Then
\[
    \check H^i(\mathfrak U,\mathcal F)
    \xrightarrow{\;\sim\;} H^i(X,\mathcal F)\qquad(i\ge 0).
\]
{{< /corollary >}}

{{< proof >}}
The intersection of two affine opens is the pullback of their product along the diagonal $X\to X\times X$; by separatedness it is a closed subscheme of an affine scheme, hence affine. By induction every finite intersection is affine, so higher cohomology vanishes there by {{< thmref "cor-affine-vanishing" >}}. Totalisation therefore reduces to the cochain complex associated to the cosimplicial abelian group of ordinary sections. See also [Stacks Project, Tag 01XD](https://stacks.math.columbia.edu/tag/01XD).
{{< /proof >}}

This acyclicity criterion also appears directly in the **Cartan–Leray spectral sequence**: for an ordinary sheaf, the derived Čech complex induces a first-quadrant spectral sequence
\[
    E_1^{p,q}=\prod_{i_0,\ldots,i_p}H^q(U_{i_0\ldots i_p},\mathcal F)
    \ \Longrightarrow\ H^{p+q}(X,\mathcal F),
\]
where $d_1$ is the alternating sum of restrictions and row $q$ is the Čech complex of the presheaf $W\mapsto H^q(W,\mathcal F)$. Sheafifying this presheaf first would wipe out every row with $q\gt 0$ even when the groups on individual intersections are non-zero; under affine vanishing (or general acyclicity), those rows already vanish on the intersections.

### First cohomology of the projective line {#projective-line}

Returning to $X=\mathbb P^1_k$ and $\mathcal F=\mathcal O_X(-2)$, {{< thmref "cor-naive-cech-separated" >}} shows that the naïve Čech complex of the two standard charts $U,V$—whose alternating subcomplex (on strictly increasing indices) is our opening two-term complex—computes sheaf cohomology exactly:
\[
    H^1(X,\mathcal O_X(-2))
    \simeq\frac{k[t,t^{-1}]\,\eta_0}{(k[t]+t^{-2}k[t^{-1}])\,\eta_0}
    =k\cdot[\omega].
\]
Hence the connecting map $\partial$ is an isomorphism, and the gluings of the local zero morphisms on $U$ and $V$ correspond bijectively to elements $c\in k$, with $c\omega$ gluing to $c\alpha$.

More generally, replacing $\mathcal O_X(-2)$ by $\mathcal O_X(-2m)$ ($m\ge 1$), how does non-vanishing $H^1$ on a non-affine scheme block gluing local lifts into a global section?

{{< breakable-proof "cech" >}}

In terms of differential forms, $du=-t^{-2}dt$ shows that $\eta_0\mapsto dt$ and $\eta_1\mapsto -du$ agree on the overlap and define an isomorphism $\mathcal O_X(-2)\simeq\Omega^1_{X/k}$, under which the functional $\omega(a_0\otimes a_1)=1$ corresponds to the logarithmic differential $dt/t$.

In the Cartan–Leray spectral sequence, covering $X$ by $\{X\}$ places $\alpha$ in $E_2^{0,1}$, where truncating to $H^0$ erases it; passing to the two affine charts moves the same class into $E_2^{1,0}$, where degree $1$ comes entirely from the Čech direction and is represented by the ordinary overlap section $\omega$.

## Connection with the locally ringed space picture {#connection-with-the-locally-ringed-space-picture}

From the functor-of-points viewpoint, assigning a derived module $M(x)\in\mathrm{Mod}_A$ to each affine probe $x\colon\Spec A\to X$ compatibly with base change defines the stable $\infty$-category
\[
    \mathsf D_{\mathrm{qc}}(X)\simeq
    \lim_{(\Spec A\to X)\in(\mathrm{Aff}/X)^{\mathrm{op}}}\mathrm{Mod}_A,
\]
where $A\to B$ induces derived extension of scalars $M\mapsto M\otimes_A B$. For an ordinary scheme $X$, Zariski descent for module categories ({{< thmref "thm-mathew-bbl" >}}) identifies this limit with the limit over affine open subschemes of $X$ alone, and gluing the standard $t$-structures across affine opens produces a $t$-structure whose heart (the full subcategory of objects concentrated in degree zero, which is an ordinary category) is
\[
    \mathsf D_{\mathrm{qc}}(X)^\heartsuit
    \simeq\mathrm{QCoh}(|X|,\mathcal O_X).
\]
Restricting to affine opens is crucial here: derived pullback along an arbitrary affine probe can produce higher $\operatorname{Tor}$ groups even for an ordinary quasi-coherent sheaf $\mathcal F$, whereas restriction to an affine open is flat.

For an ordinary quasi-coherent sheaf $\mathcal F$, the limit description on the functor-of-points side meets {{< thmref "cor-affine-vanishing" >}} on the locally ringed space side (which ensures $(L_XP_{\mathcal F})(U)\simeq\mathcal F(U)[0]$ on the basis of affine opens $U\subset X$):
\[
    \Hom_{\mathsf D_{\mathrm{qc}}(X)}(\mathcal O_X,\mathcal F[0])
    \simeq\lim_{U\subset X\text{ affine}}\mathcal F(U)[0]
    \simeq (L_XP_{\mathcal F})(X)
    \simeq \Gamma(X,\mathcal F).
\]
At the opening we placed the sections on each open in degree zero to form $P_{\mathcal F}$; what turns $\mathcal F$ into an object of the heart of the derived category is precisely this derived sheafification.

## References {#references}

<ul class="refs">
<li id="ref-lurie-sag"><span class="ref-label">[lurie-sag]</span> <strong>J. Lurie</strong>. <em>Spectral Algebraic Geometry</em>. Book draft. <a href="https://www.math.ias.edu/~lurie/papers/SAG-rootfile.pdf">PDF</a>.</li>
<li id="ref-mathew-galois"><span class="ref-label">[mathew-galois]</span> <strong>A. Mathew</strong>. <em>The Galois group of a stable homotopy theory</em>. Adv. Math. <strong>291</strong> (2016), 403–541. <a href="https://arxiv.org/abs/1404.2156">arXiv:1404.2156</a>.</li>
<li id="ref-lurie-ha"><span class="ref-label">[lurie-ha]</span> <strong>J. Lurie</strong>. <em>Higher Algebra</em>. <a href="https://www.math.ias.edu/~lurie/papers/HA.pdf">PDF</a>.</li>
</ul>

[^course]: This supplement to the course grew out of discussions on the derived viewpoint on sheaf cohomology; see also [Appendix A of *Algebraic Geometry: A Functor-of-Points Viewpoint*](/papers/notes/AG.pdf#page=304). The descent arguments below follow Mathew and Lurie.
