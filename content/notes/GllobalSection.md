---
title: "Sheaf Cohomology as Sheafification"
date: 2025-12-27
lastmod: 2026-12-15
math: true
draft: false
description: "A non-zero morphism in the classical derived category of the projective line restricts to zero on both standard charts. What gluing data are we missing?"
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

Let $\mathcal F$ be a sheaf of abelian groups on a scheme $X$. If $\mathcal F$ is already a sheaf, what is left to sheafify?

Put the sections over each open $W$ in degree zero. This gives a presheaf with values in the derived $\infty$-category $\mathsf D(\mathbb Z)$,
\[
    P_{\mathcal F}(W)=\mathcal F(W)[0].
\]
Consider a cover by just two opens $X=U\cup V$. Write the difference of the two restrictions as
\[
    \delta(s_U,s_V)=s_U|_{U\cap V}-s_V|_{U\cap V}.
\]
The pullback of $\mathcal F(U)$ and $\mathcal F(V)$ along their restrictions to the overlap is $\ker\delta$. The ordinary sheaf condition identifies this kernel with $\mathcal F(X)$. Forming the same pullback in $\mathsf D(\mathbb Z)$ gives the homotopy fibre of $\delta$. It is represented in degrees $0$ and $1$ by the complex
\[
    \bigl[\,\mathcal F(U)\oplus\mathcal F(V)
       \xrightarrow{\delta}\mathcal F(U\cap V)\,\bigr].
\]
Its zeroth cohomology is still $\mathcal F(X)$. Its first cohomology is $\operatorname{coker}\delta$. We know how to glue two sections that agree on the overlap. Why should every section on the overlap be a difference of restrictions?

## A twisting sheaf on the projective line {#twisting-sheaf}

Let $k$ be a field. On $X=\mathbf P^1_k$ we can define the line bundle $\mathcal F=\mathcal O_X(-2)$ directly in terms of the functor of points. For any commutative $k$-algebra $A$, an $A$-point $x=[a_0:a_1]$ of $X$ is an isomorphism class of quotient lines
\[
    q\colon A^2\twoheadrightarrow L,\qquad a_i=q(e_i)
\]
with $L$ an invertible $A$-module. By [Remark 3.4.7 of the lecture notes](/papers/notes/AG.pdf#page=124), $\mathcal O_X(1)(x)=L$. We therefore set
\[
    \mathcal F(x)=\mathcal O_X(-2)(x)
    =\operatorname{Hom}_A(L^{\otimes 2},A).
\]
The base change $x_B$ of $x$ along $A\to B$ corresponds to the quotient $B^2\twoheadrightarrow L\otimes_A B$. Since $L$ is invertible, $\mathcal F(x_B)\simeq\mathcal F(x)\otimes_A B$. A section over an open assigns such a functional to every $A$-point $x$ of that open, compatibly with base change.

On the open $U$ where $a_0$ generates $L$, we can write $a_1=t a_0$, so $U=\Spec k[t]$. Similarly, on the open $V=\Spec k[u]$ where $a_1$ generates $L$, we have $a_0=u a_1$. On each chart we get a basis $\eta_i$ by requiring $\eta_i(a_i\otimes a_i)=1$. On the overlap $u=t^{-1}$ and $a_1\otimes a_1=t^2(a_0\otimes a_0)$, so $\eta_1=t^{-2}\eta_0$.

On the overlap both $a_0$ and $a_1$ generate $L$. Why not use each of them once? Setting $\omega(a_0\otimes a_1)=1$ gives the section
\[
    \omega=t^{-1}\eta_0=u^{-1}\eta_1.
\]
Can we write it as a difference of restrictions? In the basis $\eta_0$ we have
\[
    \delta\bigl(f(t)\eta_0,g(u)\eta_1\bigr)
    =\bigl(f(t)-t^{-2}g(t^{-1})\bigr)\eta_0.
\]
The terms from $U$ account for all non-negative powers of $t$, those from $V$ for all powers of degree at most $-2$. The two ranges are disjoint and miss just the power $t^{-1}$ that gives $\omega$. Thus $\ker\delta=0$ and $\operatorname{coker}\delta=k\cdot[\omega]$. If $P_{\mathcal F}$ were a sheaf, its value on $X$ would have this first cohomology group. Yet by definition $P_{\mathcal F}(X)=0$.

So there is something to sheafify after all. But what entitles us to change the value on $X$ and leave the values on $U,V$ and $U\cap V$ alone? All three opens are affine. For a quasi-coherent sheaf this suffices, and proving it will take up most of the note.

*This supplement to the course grew out of discussions about the derived approach to sheaf cohomology. See also [Appendix A of Algebraic Geometry: A Functor-of-Points Viewpoint](/papers/notes/AG.pdf#page=304). The descent arguments follow Mathew and Lurie.*

## Sheafification and derived sections {#the-thesis-cohomology--sheafification--global-sections}

Let $L_X$ denote sheafification on the small Zariski site $X_{\mathrm{Zar}}$ with values in $\mathsf D(\mathbb Z)$. For an ordinary sheaf $\mathcal F$ we have
\[
    \boxed{\;\Gamma(W,\mathcal F)\simeq (L_XP_{\mathcal F})(W).\;}
\]
On the right we first sheafify and then evaluate on $W$. On the left $\Gamma$ denotes derived sections, so $H^i(W,\mathcal F)=\pi_{-i}\Gamma(W,\mathcal F)$. The cohomology sheaves of $L_XP_{\mathcal F}$ are concentrated in degree zero, where we recover $\mathcal F$. The complex $(L_XP_{\mathcal F})(W)$ on a particular open $W$ can nevertheless have higher cohomology.

{{< proof title="Comparison with an injective resolution" >}}
Choose an injective resolution $\mathcal F\to I^\bullet$. The presheaf $W\mapsto I^\bullet(W)$ satisfies derived descent. Indeed, the augmented Čech complex of any cover with coefficients in an injective sheaf $I^q$ is exact. To see this, apply the free abelian sheaf functor to the Čech nerve of the cover. The resulting augmented chain complex resolves the free abelian sheaf $\mathbb Z[W]$ on the open being covered. Exactness can be checked on stalks, where any member of the cover containing the point supplies a contraction. Now apply $\Hom(-,I^q)$. Totalising these rows gives descent since $I^\bullet$ is bounded below.

The natural map $P_{\mathcal F}\to I^\bullet(-)$ induces isomorphisms on sheafified cohomology presheaves. In this bounded below setting it follows that $L_XP_{\mathcal F}\simeq I^\bullet(-)$. Evaluating on $W$ recovers the usual derived sections.
{{< /proof >}}

For our two opens the sheaf condition now gives the **Mayer–Vietoris** pullback square
{{< tikzcd width="270" alt="Derived sections on X are the homotopy pullback of the sections on U and V over their intersection" >}}
\Gamma(X, \mathcal{F}) \ar[r] \ar[d] \ar[dr, phantom, very near start, "\lrcorner"] & \Gamma(U, \mathcal{F}) \ar[d] \\
\Gamma(V, \mathcal{F}) \ar[r] & \Gamma(U \cap V, \mathcal{F}).
{{< /tikzcd >}}
Part of the long exact sequence reads
\[
    0\longrightarrow\operatorname{coker}\delta
    \xrightarrow{\partial} H^1(X,\mathcal F)
    \longrightarrow H^1(U,\mathcal F)\oplus H^1(V,\mathcal F).
\]
### Descent for morphisms in the classical derived category {#descent-for-morphisms}

Back on the projective line, suppose we take the zero morphism on each chart. How many global morphisms restrict to this pair?

Write $\mathcal D(W)$ for the derived $\infty$-category of sheaves of $\mathcal O_W$-modules and $h\mathcal D(W)$ for its classical derived category. Under the identification
\[
    H^1(X,\mathcal F)\simeq
    \operatorname{Hom}_{h\mathcal D(X)}(\mathcal O_X,\mathcal F[1]),
\]
the class $\alpha=\partial[\omega]$ is a morphism $\mathcal O_X\to\mathcal F[1]$. The exact sequence tells us that $\alpha$ is non-zero but restricts to zero on both $U$ and $V$. Thus $0$ and $\alpha$ are two gluings of the same pair of local morphisms. Even with source and target fixed, gluing morphisms fails to be unique. So $W\mapsto h\mathcal D(W)$ fails Zariski descent as a presheaf of ordinary categories.

What distinguishes the two gluings? Consider the mapping space
\[
    M(W)=\Map_{\mathcal D(W)}(\mathcal O_W,\mathcal F|_W[1]).
\]
Since $M(W)\simeq\Omega^\infty(\Gamma(W,\mathcal F)[1])$, the Mayer–Vietoris square identifies $M(X)$ with the homotopy pullback of $M(U)$ and $M(V)$ over $M(U\cap V)$. Having chosen the zero map on both $U$ and $V$, we still need a homotopy from zero to zero on the overlap, that is, a loop based at zero.

Now $\pi_1(M(W),0)\simeq\mathcal F(W)$, so the section $\omega$ on the overlap gives a loop class. Gluing along the constant loop gives the zero morphism. Gluing along $\omega$ gives $\alpha$. Conversely, given a global map nullhomotopic on both charts, changing the two nullhomotopies changes the loop class by a difference $\delta(s_U,s_V)$. This accounts for the cokernel in the exact sequence. Taking $\pi_0 M(W)=H^1(W,\mathcal F)$ on each open before gluing loses the loop on the overlap.

### The derived Čech complex {#derived-cech}

For an arbitrary open cover $\mathfrak U=(U_i)_{i\in I}$, write $U_{i_0\ldots i_p}=U_{i_0}\cap\cdots\cap U_{i_p}$. Derived sections on the intersections form a cosimplicial object
\[
    C^p(\mathfrak U,\mathcal F)=
    \prod_{i_0,\ldots,i_p}\Gamma(U_{i_0\ldots i_p},\mathcal F).
\]
The sheaf condition gives $\Gamma(X,\mathcal F)\simeq\mathrm{Tot}\,C^\bullet(\mathfrak U,\mathcal F)$. The right-hand side is the **derived Čech complex**. Here totalisation $\mathrm{Tot}$ means the limit over $\Delta$.

{{< remark id="rmk-naive-cech" title="The naïve Čech complex" >}}
Keeping only $H^0$ on each intersection before totalising gives the naïve Čech complex. If higher cohomology vanishes on all the intersections, the two constructions agree term by term. In general we can lose information by taking $H^0$ first. Cover $X$ by itself. The naïve Čech complex gives just $\mathcal F(X)[0]$, while the derived Čech complex gives $\Gamma(X,\mathcal F)$.
{{< /remark >}}

**Pushforward** can also be read off one open at a time. Given $f\colon Y\to X$ and a sheaf $\mathcal G$ on $Y$, we have
\[
    \Gamma(W,f_*\mathcal G)\simeq\Gamma(f^{-1}W,\mathcal G).
\]
Here $f_*$ denotes derived pushforward. Setting $W=X$ gives the equivalence on global sections. To obtain the higher direct image $R^if_*\mathcal G$, sheafify the presheaf $W\mapsto H^i(f^{-1}W,\mathcal G)$. This gives the homotopy sheaf $\pi_{-i}(f_*\mathcal G)$ on $X$.

### Conventions

We omit the $\mathrm R$-prefix on derived functors. All limits, colimits and tensor products are derived. For a connective $\mathbb E_\infty$-ring $R$, let $\mathrm{Mod}_R$ be the stable $\infty$-category of $R$-module spectra, equivalent to $\mathsf D(R)$ for $R$ discrete. We write $\operatorname{Ext}^i_R(M,N)=\pi_{-i}\Hom_R(M,N)$. When $M$ and $N$ are connective,
\[
    \pi_0(M\otimes_R N)\simeq
    \pi_0 M\otimes_{\pi_0 R}\pi_0 N.
\]

## Affine descent for quasi-coherent modules {#quasi-coherent-sheaves-are-sheaves}

On $\Spec R$, an $R$-module $M$ should give $M\otimes_R R_f$ on the principal open $D(f)$. Once we write this as base change, we might as well do it for every connective commutative $R$-algebra $A$. Set
\[
    \mathcal F_M(A)=M\otimes_R A.
\]
We first extend scalars along $R\to A$, then regard the resulting $A$-module as an $R$-module by restriction of scalars. This defines a presheaf on the big affine Zariski site $(\mathrm{Aff}/\Spec R)_{\mathrm{Zar}}$. We allow spectral affines here. A finite principal cover of $\Spec A$ is given by elements $f_1,\ldots,f_r$ generating the unit ideal in $\pi_0 A$.

{{< theorem id="thm-qcoh-sheaf" title="Quasi-coherent modules are Zariski sheaves" >}}
Let $R$ be a connective $\mathbb E_\infty$-ring and $M\in\mathrm{Mod}_R$. Then $\mathcal F_M$ satisfies Zariski descent. In other words, for every connective $R$-algebra $A$ and every finite principal open cover $(D(f_i))_i$ of $\Spec A$, we have an equivalence
\[
    M\otimes_R A \xrightarrow{\sim}
    \lim_{[p]\in\Delta}\prod_{i_0,\ldots,i_p}
    \bigl(M\otimes_R A_{f_{i_0}\cdots f_{i_p}}\bigr).
\]
{{< /theorem >}}

{{< corollary id="cor-affine-vanishing" title="Affine vanishing" >}}
For an ordinary commutative ring $R$ and an ordinary $R$-module $M$,
\[
    \Gamma(\Spec R,\widetilde M)\simeq M[0],
    \qquad H^i(\Spec R,\widetilde M)=0\quad(i>0).
\]
{{< /corollary >}}

{{< proof >}}
Restrict the sheaf of {{< thmref "thm-qcoh-sheaf" >}} to the basis of principal opens in the small site. Since localisation is flat, $M[0]\otimes_R R_f$ is just $M_f[0]$. Forgetting the $R$-module structure gives precisely the values of $P_{\widetilde M}$ on the basis. The forgetful functor preserves limits, so derived descent already holds there and sheafification leaves these values alone. Take $f=1$.
{{< /proof >}}

We can now go straight back to [the calculation on the projective line](#projective-line). To prove {{< thmref "thm-qcoh-sheaf" >}}, combine the finite principal cover into a single map $A\to S=\prod_i A_{f_i}$. It is flat because each localisation is flat and the product is finite, and faithfully flat because the principal opens cover $\Spec A$. Write $N=M\otimes_R A$. The tensor product formula for localisations identifies the product of sections on the $(p+1)$-fold intersections with
\[
    N\otimes_A S^{\otimes_A(p+1)}.
\]
When can we recover $N$ by totalising these modules?

## Faithfully flat descent

### Descendable algebras

If $N$ already carries an $S$-module structure, there is an easy answer. Let the first copy of $S$ act on $N$. This gives an extra codegeneracy contracting the augmented cosimplicial object. How can we extend this argument to an arbitrary $A$-module?

Following Mathew, let $\mathcal C$ be a stable presentable symmetric monoidal $\infty$-category whose tensor product preserves colimits separately in each variable. Our example is $\mathcal C=\mathrm{Mod}_A$.

{{< definition id="def-thick-tensor-ideal" title="Thick tensor ideal" >}}
The **thick tensor ideal** $\langle B\rangle$ generated by $B\in\mathrm{CAlg}(\mathcal C)$ is the smallest full subcategory containing $B$ and closed under finite limits and colimits, retracts and tensoring with arbitrary objects.
{{< /definition >}}

{{< definition id="def-descendable" title="Descendable algebra" >}}
We say that $B$ is **descendable** if the tensor unit $\mathbf 1$ belongs to $\langle B\rangle$ {{< cite "mathew-galois" "Def. 3.18" >}}.
{{< /definition >}}

Return to $S=\prod_{i=1}^r A_{f_i}$. Each $A_{f_i}$ is a retract of $S$ as an $A$-module, so it belongs to $\langle S\rangle$. To build $A$ out of these localisations, set
\[
    K_i=\operatorname{fib}(A\to A_{f_i}),\qquad
    E_j=K_1\otimes_A\cdots\otimes_A K_j,\quad E_0=A.
\]
Localising $E_r$ at any $f_i$ kills the factor $K_i$, hence the whole tensor product. Thus each module $\pi_q E_r$ vanishes on the members of a cover of $\Spec A$. It follows that $\pi_q E_r=0$ for all $q$, so $E_r=0$. On the other hand, we have cofibre sequences
\[
    E_j\longrightarrow E_{j-1}\longrightarrow E_{j-1}\otimes_A A_{f_j}.
\]
The last term always belongs to $\langle S\rangle$. Working backwards from $E_r=0$ to $E_0=A$ proves that $S$ is descendable.

One difficulty remains. Totalisation is an infinite limit, and tensoring with an arbitrary module need not preserve it. Consider first the partial totalisations of a cosimplicial object $Y^\bullet$,
\[
    T_n(Y^\bullet)=\mathrm{Tot}_{\le n}Y^\bullet
        =\lim_{[p]\in\Delta_{\le n}}Y^p.
\]
Each stage uses only finite limits. As $n$ increases we obtain a tower $\cdots\to T_2\to T_1\to T_0$.

{{< definition id="def-pro-constant" title="Pro-constancy" >}}
A cosimplicial object $Y^\bullet$ is **pro-constant** with value $Y$ if its tower of partial totalisations is equivalent in $\mathrm{Pro}(\mathcal C)$ to the constant tower on $Y$.
{{< /definition >}}

A pro-constant tower need not stabilise at any finite stage. For instance, take the same non-zero object at every stage and let every transition map be zero. This tower is pro-zero since the map into any given stage is already zero one step further up the tower.

{{< example id="ex-split-pro-constant" title="Split cosimplicial objects" >}}
Suppose the augmented cosimplicial object $Y^{-1}\to Y^\bullet$ is split, i.e. it admits extra codegeneracies compatible with the cosimplicial operators. Its tower of partial totalisations is then pro-equivalent to the constant tower on $Y^{-1}$ {{< cite "mathew-galois" "Ex. 3.11" >}}. This applies to the $S$-module we started with.
{{< /example >}}

{{< example id="ex-tensor-pro-constant" title="Tensor products and totalisation" >}}
Suppose $Y^\bullet$ is pro-constant with value $Y$. Since $-\otimes Z$ is exact, it carries $T_n(Y^\bullet)$ to $T_n(Y^\bullet\otimes Z)$. Applying it levelwise to the pro-equivalence gives a new tower pro-equivalent to the constant tower on $Y\otimes Z$. Taking limits gives
\[
    (\mathrm{Tot}\,Y^\bullet)\otimes Z
    \simeq \mathrm{Tot}(Y^\bullet\otimes Z).
\]
We have used preservation of finite limits and pro-constancy of the tower {{< cite "mathew-galois" "Ex. 3.13" >}}.
{{< /example >}}

Write $B^\bullet$ for the Amitsur object of $B$, with $B^p=B^{\otimes(p+1)}$. The cofaces insert the unit and the codegeneracies multiply adjacent factors.

{{< theorem id="thm-mathew-procon" title="Mathew" >}}
The algebra $B$ is descendable if and only if the augmentation $\mathbf 1\to B^\bullet$ induces a pro-equivalence
\[
    \mathrm{const}(\mathbf 1)\xrightarrow{\sim}
    \{T_n(B^\bullet)\}_n.
\]
See {{< cite "mathew-galois" "Prop. 3.20" >}}.
{{< /theorem >}}

{{< proof >}}
Consider the objects $Z$ for which $\mathrm{const}(Z)\to\{T_n(Z\otimes B^\bullet)\}_n$ is an equivalence. Exactness of partial totalisations gives closure under finite limits, finite colimits and retracts. By {{< thmref "ex-tensor-pro-constant" >}} these objects form a thick tensor ideal. When $Z=B$, multiplication of the two leftmost factors gives a splitting. Thus the ideal contains $B$ by {{< thmref "ex-split-pro-constant" >}}. If $B$ is descendable, it also contains $\mathbf 1$.

Conversely, the inverse map from the tower to the constant object $\mathbf 1$ is represented by a map $T_n(B^\bullet)\to\mathbf 1$ at some finite stage. Its composite with the augmentation is the identity, making $\mathbf 1$ a retract of $T_n(B^\bullet)$. Each partial totalisation is built from tensor powers of $B$ by finite limits and hence belongs to $\langle B\rangle$.
{{< /proof >}}

### Proof of the main theorem

{{< proof title="Proof of Theorem 1" >}}
Fix any connective $R$-algebra $A$. Finite principal open covers generate the affine Zariski topology. For such a cover we have seen that $S=\prod_i A_{f_i}$ is descendable over $A$. Apply {{< thmref "thm-mathew-procon" >}} to $S$ and tensor with $N=M\otimes_R A$ using {{< thmref "ex-tensor-pro-constant" >}}. This gives
\[
    N\xrightarrow{\sim}
    \lim_{[p]\in\Delta}\bigl(N\otimes_A S^{\otimes_A(p+1)}\bigr).
\]
Distributing the tensor products over the finite products gives
\[
    S^{\otimes_A(p+1)}\simeq
    \prod_{i_0,\ldots,i_p} A_{f_{i_0}\cdots f_{i_p}}.
\]
Under this identification, inserting a unit amounts to restriction to an intersection. Thus the displayed limit expresses exactly Čech descent for $\mathcal F_M$ on $\Spec A$.
{{< /proof >}}

### Descent for module categories

We started with a module $N$, restricted it to the members of a cover and recovered it by gluing. What if we are only given the local modules with coherent descent data? Do they come from some $N$? This asks for descent of the whole module category.

{{< theorem id="thm-mathew-bbl" title="Mathew" >}}
If $B\in\mathrm{CAlg}(\mathcal C)$ is descendable, the canonical base change functor is an equivalence
\[
    \mathcal C\xrightarrow{\sim}
    \lim_{[p]\in\Delta}\mathrm{Mod}_{B^{\otimes(p+1)}}(\mathcal C).
\]
See {{< cite "mathew-galois" "Prop. 3.22" >}}.
{{< /theorem >}}

{{< proof >}}
Apply Barr–Beck–Lurie to the free module functor $F(Z)=B\otimes Z$ and its right adjoint, the forgetful functor. If $B\otimes Z=0$, the objects $W$ with $W\otimes Z=0$ form a thick tensor ideal containing $B$. Taking $W=\mathbf 1$ shows that $Z=0$. Since $F$ is exact, it is conservative.

Now suppose $F(Y^\bullet)$ is split. The objects $W$ for which $W\otimes Y^\bullet$ is pro-constant again form a thick tensor ideal. Indeed, constant pro-objects are closed under finite limits, finite colimits and retracts, and {{< thmref "ex-tensor-pro-constant" >}} handles tensor products. By {{< thmref "ex-split-pro-constant" >}} this ideal contains $B$, hence $\mathbf 1$. Thus $Y^\bullet$ itself is pro-constant. A second application of {{< thmref "ex-tensor-pro-constant" >}} shows that $F$ preserves its totalisation. This proves comonadicity, with the descent category given by the limit in the statement.
{{< /proof >}}

### Descendability of faithfully flat maps {#faithfully-flat-maps-are-descendable}

For a general faithfully flat map $R\to S$, we no longer have a collection of principal opens. We can still try tensoring fibres together. There is now just one fibre $K=\operatorname{fib}(R\to S)$, so we tensor it with itself. To exhibit $R$ as a retract of a cofibre it suffices for the map $K^{\otimes m}\to R$ to be null-homotopic. The object $K^{\otimes m}$ itself may well be non-zero.

{{< definition id="def-flat-ff" title="Flatness and faithful flatness" >}}
Let $R$ be a connective $\mathbb E_\infty$-ring. A connective $R$-module $M$ is **flat** if $-\otimes_R M$ is $t$-exact. Equivalently, $\pi_0 M$ is flat over $\pi_0 R$ and the canonical map
\[
    \pi_i R\otimes_{\pi_0 R}\pi_0 M\longrightarrow\pi_i M
\]
is an isomorphism for every $i$. A map $R\to S$ of connective rings is **faithfully flat** if $S$ is flat over $R$ and $\pi_0 R\to\pi_0 S$ is faithfully flat in the classical sense.
{{< /definition >}}

The following size bound concerns a **module** presentation. For a finite $n\ge 0$, an ordinary module is $\aleph_n$-presentable if it has a presentation with fewer than $\aleph_n$ generators and relations. Thus $n=0$ means finitely presented, and $n=1$ allows countably many generators and relations.

{{< lemma id="lem-flat-ext" title="Lurie's Ext vanishing for flat modules" >}}
Let $M$ be a flat $R$-module such that $\pi_0 M$ is $\aleph_n$-presentable over $\pi_0 R$. For any connective $R$-module $N$,
\[
    \operatorname{Ext}^m_R(M,N)=0\qquad(m>n).
\]
See {{< cite "lurie-sag" "Lemma D.3.3.7" >}}.
{{< /lemma >}}

{{< theorem id="thm-ff-descent" title="Faithfully flat descent with a size bound" >}}
Let $R\to S$ be a faithfully flat map of connective $\mathbb E_\infty$-rings. Suppose that $\pi_0 S$ is $\aleph_n$-presentable as a $\pi_0 R$-module for some finite $n$. Then $S$ is descendable over $R$, and hence
\[
    \mathrm{Mod}_R\xrightarrow{\sim}
    \lim_{[p]\in\Delta}\mathrm{Mod}_{S^{\otimes_R(p+1)}}.
\]
See {{< cite "lurie-sag" "Prop. D.3.3.1" >}}.
{{< /theorem >}}

{{< proof >}}
Write $\rho\colon K\to R$ for the fibre map and set $C=\operatorname{cofib}(R\to S)$. Why is $C$ flat? After base change to $S$ the map $S\to S\otimes_R S$ is split by multiplication, so $C\otimes_R S$ is a retract of the flat $S$-module $S\otimes_R S$. Since
\[
    \pi_i(P\otimes_R S)\simeq
    \pi_i P\otimes_{\pi_0 R}\pi_0 S
\]
for any $R$-module $P$, faithfully flat base change detects the vanishing of homotopy groups. We can therefore check $t$-exactness of $-\otimes_R C$ after base change. Faithfulness matters here. The flat map $\mathbb Z\to\mathbb Q$ has non-flat cofibre $\mathbb Q/\mathbb Z$.

Since $K\simeq C[-1]$, the homotopy class of the $m$th tensor power $\rho^{(m)}$ of $\rho$ lies in
\[
    [K^{\otimes m},R]\simeq
    \operatorname{Ext}^m_R(C^{\otimes m},R).
\]
Tensor products here are over $R$. The module $\pi_0 C$ is obtained from $\pi_0 S$ by imposing one more relation, $1_S=0$. Tensoring the generators and imposing the relations in each factor gives a presentation of $\pi_0(C^{\otimes m})$ with fewer than $\aleph_n$ generators and relations. Moreover $C^{\otimes m}$ is still flat. By {{< thmref "lem-flat-ext" >}}, $\rho^{(m)}$ is null-homotopic for $m>n$.

Finally the factorisation of $\rho^{(m+1)}$ as
\[
    K^{\otimes(m+1)}\xrightarrow{\rho\otimes\id}
    K^{\otimes m}\xrightarrow{\rho^{(m)}}R
\]
gives a cofibre sequence
\[
    K^{\otimes m}\otimes_R S\longrightarrow
    \operatorname{cofib}(\rho^{(m+1)})\longrightarrow
    \operatorname{cofib}(\rho^{(m)}).
\]
Starting with $\operatorname{cofib}(\rho)=S$, induction puts all these cofibres in $\langle S\rangle$. For $m>n$ we have
\[
    \operatorname{cofib}(\rho^{(m)})\simeq R\oplus K^{\otimes m}[1].
\]
Taking a retract gives $R\in\langle S\rangle$. The equivalence of module categories follows from {{< thmref "thm-mathew-bbl" >}}.
{{< /proof >}}

For a finite principal open cover, {{< thmref "thm-ff-descent" >}} gives another proof of descendability of $A\to\prod_i A_{f_i}$. Each localisation $\pi_0(A_f)$ has a countable presentation over $\pi_0 A$, with generators $e_j$ representing $f^{-j}$ and relations $fe_{j+1}=e_j$ for $j\ge 0$. A finite product is still countably presented, so $n=1$ suffices. Our direct argument used only the fact that the principal opens cover $\Spec A$.

## The naïve Čech complex and sheaf cohomology {#naïve-čech-as-a-special-case}

Return to a sheaf of abelian groups $\mathcal F$ on an ordinary scheme. Fix an open cover. If $H^q(W,\mathcal F)=0$ for $q>0$ on every non-empty finite intersection $W$, we may replace $\Gamma(W,\mathcal F)$ by $\mathcal F(W)[0]$ throughout the derived Čech complex. This is a sufficient condition for naïve Čech cohomology to compute sheaf cohomology.

{{< corollary id="cor-naive-cech-separated" title="Affine covers of separated schemes" >}}
Let $X$ be a separated scheme, $\mathfrak U$ an affine open cover and $\mathcal F$ a quasi-coherent sheaf. Then
\[
    \check H^i(\mathfrak U,\mathcal F)
    \xrightarrow{\sim} H^i(X,\mathcal F)\qquad(i\ge 0).
\]
{{< /corollary >}}

{{< proof >}}
The intersection of two affine opens is the pullback of their product along the diagonal $X\to X\times X$. By separatedness it is a closed subscheme of an affine scheme, hence affine. Inductively every finite intersection is affine. By {{< thmref "cor-affine-vanishing" >}}, higher cohomology vanishes on these intersections. Totalisation thus reduces to the cochain complex associated to the cosimplicial abelian group of ordinary sections. See also [Stacks Project, Tag 01XD](https://stacks.math.columbia.edu/tag/01XD).
{{< /proof >}}

We can also read this condition off the **Cartan–Leray spectral sequence**. For an ordinary sheaf the derived Čech complex gives a first-quadrant spectral sequence
\[
    E_1^{p,q}=\prod_{i_0,\ldots,i_p}H^q(U_{i_0\ldots i_p},\mathcal F)
    \ \Longrightarrow\ H^{p+q}(X,\mathcal F),
\]
where $d_1$ is the alternating sum of restrictions. Row $q$ is the Čech complex of the presheaf $W\mapsto H^q(W,\mathcal F)$. Sheafifying this presheaf first would wipe out every row with $q>0$, even when some of the groups on the intersections are non-zero. Under the acyclicity hypothesis these rows vanish already on the intersections.

### First cohomology of the projective line {#projective-line}

Return to $X=\mathbf P^1_k$. By {{< thmref "cor-naive-cech-separated" >}}, the naïve Čech complex of the two standard charts suffices. Taking strictly increasing indices gives exactly the two-term complex we started with. Thus
\[
    H^1(X,\mathcal O_X(-2))
    \simeq\frac{k[t,t^{-1}]\,\eta_0}{(k[t]+t^{-2}k[t^{-1}])\,\eta_0}
    =k\cdot[\omega].
\]
The connecting map $\partial$ is therefore an isomorphism. How many ways can we glue the zero maps on the two charts? Exactly one for each $c\in k$. Gluing along $c\omega$ gives $c\alpha$.

We can also write $\omega$ as a familiar differential. Since $du=-t^{-2}dt$, the assignments $\eta_0\mapsto dt$ and $\eta_1\mapsto -du$ agree on the overlap and give an isomorphism $\mathcal O_X(-2)\simeq\Omega^1_{X/k}$. The functional sending $a_0\otimes a_1$ to $1$ corresponds to $dt/t$.

Cover $X$ by itself and $\alpha$ lies in $E_2^{0,1}$. Taking ordinary sections first would lose it. With the two affine charts the same class lies in $E_2^{1,0}$. Its degree now comes from the Čech direction, so an ordinary section $\omega$ on the overlap represents it.

## Connection with the locally ringed space picture

In the functor-of-points description we assign a module $M(x)$ to each affine probe $x\colon\Spec A\to X$, compatibly with base change. This gives the stable $\infty$-category
\[
    \mathsf D_{\mathrm{qc}}(X)\simeq
    \lim_{(\Spec A\to X)\in(\mathrm{Aff}/X)^{\mathrm{op}}}\mathrm{Mod}_A,
\]
where a ring map $A\to B$ induces the transition functor $M\mapsto M\otimes_A^{\mathbf L}B$ by derived extension of scalars. For an ordinary scheme $X$, the standard $t$-structures on affine opens glue to a $t$-structure with heart
\[
    \mathsf D_{\mathrm{qc}}(X)^\heartsuit
    \simeq\mathrm{QCoh}(|X|,\mathcal O_X).
\]
The use of affine opens here matters. Even for an ordinary quasi-coherent sheaf $\mathcal F$, derived pullback along an arbitrary affine probe can produce higher $\operatorname{Tor}$ groups. On affine opens flatness rules these out.

On each affine open $U$, the derived mapping object from the structure sheaf to $\mathcal F[0]$ is $\mathcal F(U)[0]$ by {{< thmref "cor-affine-vanishing" >}}. These opens form a basis. Gluing over the basis gives
\[
    \Hom_{\mathcal O_X}(\mathcal O_X,\mathcal F[0])
    \simeq (L_XP_{\mathcal F})(X).
\]
Putting the sections over every open in degree zero gave us the presheaf $P_{\mathcal F}$. To put the sheaf $\mathcal F$ itself in the heart of the derived category, we need exactly one more operation, sheafification.

## References

<ul class="refs">
<li id="ref-lurie-sag"><strong>J. Lurie</strong>. <em>Spectral Algebraic Geometry</em>. Book draft. <a href="https://www.math.ias.edu/~lurie/papers/SAG-rootfile.pdf">PDF</a>.</li>
<li id="ref-mathew-galois"><strong>A. Mathew</strong>. <em>The Galois group of a stable homotopy theory</em>. Adv. Math. <strong>291</strong> (2016), 403–541. <a href="https://arxiv.org/abs/1404.2156">arXiv:1404.2156</a>.</li>
<li id="ref-lurie-htt"><strong>J. Lurie</strong>. <em>Higher Topos Theory</em>. Ann. Math. Stud. 170, Princeton Univ. Press, 2009.</li>
<li id="ref-lurie-ha"><strong>J. Lurie</strong>. <em>Higher Algebra</em>. <a href="https://www.math.ias.edu/~lurie/papers/HA.pdf">PDF</a>.</li>
</ul>
