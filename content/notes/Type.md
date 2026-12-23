---
title: "Synthetic Category Theory and Type Theory"
slug: synthetic-category-theory-and-type-theory
date: 2025-12-24
lastmod: 2026-12-16
isCJKLanguage: false
math: true
draft: false
description: "Taking the strict pullback of two points over BG yields a single point, whereas the homotopy pullback recovers the whole group G; from this gap we develop isofibrations, dependent types, path induction, weak factorisation systems in a tribe and normal isofibrations."
tags: [Synthetic Category Theory, Type Theory, Higher Category Theory]
categories: [Mathematics]
ShowToc: true
TocOpen: false
comments: true
aliases: ["/notes/synthetic-category-theory-and-type-theory/", "/type"]
---

In [computing quasi-coherent modules on $BG$](/en/notes/from-equations-to-quasi-coherent-modules/#bg), we used the homotopy fibre product
\[
    \ast\times_{BG}\ast\simeq G,
\]
where $BG$ is the groupoid with a single object $\bullet$ and automorphism group $G$, and $\ast$ is the terminal groupoid. Taking the {{< wiki "pullback-category" "strict pullback" >}} of two copies of $\ast\to BG$ in the ordinary category of groupoids, however, yields only a single point. Where did the elements $g\in G$ go?

This discrepancy raises two linked questions: in ordinary groupoids, what lifting property ensures that a strict pullback computes the homotopy pullback, and once that property is axiomatised in synthetic category theory and dependent type theory, how does path induction construct the accompanying weak factorisation system?[^origin]

## Lifting isomorphisms {#display-maps-and-isofibrations}

An object of the strict pullback consists of a point on each side whose images in $BG$ coincide strictly. That condition is automatic, and both sides carry only identity arrows, so the strict pullback is indeed the terminal groupoid $\ast$.

Relaxing strict equality of images to a **chosen isomorphism** between them gives the homotopy pullback. For two copies of $\ast\to BG$, an object simply specifies an automorphism $g\colon\bullet\to\bullet$; since both sides carry only identity arrows, a morphism from $g$ to $h$ is a commutative comparison square whose vertical sides are identities, forcing $g=h$. The homotopy pullback is therefore the discrete groupoid $G$, which is the fibre product used in the previous note.

To make the ordinary pullback compute $G$ directly, we replace the left-hand $\ast$ by an equivalent groupoid that absorbs the comparison isomorphism $g\colon\bullet\to\bullet$ into its objects.

{{< example id="eg" title="Replacing a point" >}}
Let $EG$ be the groupoid whose objects are the elements of $G$ (each recording a comparison isomorphism $\bullet\xrightarrow{g}\bullet$ attached to the left point), with a unique arrow between any two objects. Every object is isomorphic to $1$, which has only the identity automorphism, so the functor $i\colon\ast\to EG$ picking out $1$ is an equivalence. Define $q\colon EG\to BG$ by sending every object to $\bullet$; on the arrow $g\to h$, requiring $g$ followed by the downstairs automorphism $k$ to equal $h$ determines
\[
    kg=h,\qquad q(g\to h)=hg^{-1}.
\]
Since $(\ell h^{-1})(hg^{-1})=\ell g^{-1}$, $q$ respects composition. Starting at any $g$, every downstairs automorphism $k$ now lifts to the arrow $g\to kg$. Pulling $q$ back strictly along the right-hand $\ast\to BG$ retains all objects while keeping only the arrows with $hg^{-1}=1$, i.e. the identities. Hence
\[
    EG\times_{BG}\ast\cong G.
\]
{{< /example >}}

Take the smallest nontrivial group $G=C_2=\{1,\sigma\}$. Which arrows lift from a point, and which lift from $EC_2$? When we pass to the strict fibre, do the two objects remain connected?

{{< type-figure "eg" >}}

The obstruction for $\ast\to BG$ lies in lifting: whenever $k\ne 1$, the downstairs isomorphism $k$ admits no lift in $\ast$. Replacing it with $q\colon EG\to BG$ allows every downstairs isomorphism to be lifted from a given source.

{{< definition id="isofibration" title="Isofibration" >}}
A functor $q\colon E\to B$ between ordinary categories is an **isofibration** if, for every object $e\in E$ and every isomorphism $\alpha\colon q(e)\xrightarrow{\sim} b$, there exists an isomorphism $\widetilde\alpha\colon e\xrightarrow{\sim} e'$ such that
\[
    q(e')=b,\qquad q(\widetilde\alpha)=\alpha,
\]
where both equalities hold strictly. The lift $\widetilde\alpha$ need not be unique.
{{< /definition >}}

Given functors $q\colon E\to B$ and $f\colon A\to B$ between groupoids (or ordinary categories, taking the iso-pullback whose comparison arrows are isomorphisms), an object of the homotopy pullback is a triple $(e,a,\alpha\colon q(e)\xrightarrow{\sim} f(a))$ and a morphism is a pair of arrows making the comparison square commute. When $q$ is an isofibration, a lift $\widetilde\alpha\colon e\xrightarrow{\sim} e'$ of $\alpha$ supplies an isomorphism $(\widetilde\alpha,\mathrm{id}_a)\colon(e,a,\alpha)\xrightarrow{\sim}(e',a,\mathrm{id}_{f(a)})$ to an object coming from the strict pullback, so the natural functor from the strict pullback to the homotopy pullback is essentially surjective. Between two objects of the strict pullback, commutativity of the comparison square says precisely that the two arrows have the same image in $B$, making the functor fully faithful as well. Thus the strict and homotopy pullbacks are equivalent whenever one leg is an isofibration.

{{< breakable-proof "pullback" >}}

## Dependent types and fibrations {#type-theory}

In synthetic category theory, one does not first present every object as an ordinary category in order to test which maps lift isomorphisms.

<span id="synthetic-category-theory"></span>In the axiomatic framework of the *Synthetic Category Theory* notes, the ambient category $\mathcal E$ comes equipped from the outset with a distinguished class $\mathcal F$ of morphisms—called isofibrations in the synthetic setting, and simply fibrations in the general theory of clans. The axioms require $\mathcal E$ to have a terminal object, all isomorphisms and all maps to the terminal object to lie in $\mathcal F$, $\mathcal F$ to be closed under composition, and pullbacks of maps in $\mathcal F$ along arbitrary morphisms to exist and remain in $\mathcal F$. Ordinary categories together with the isofibrations of {{< thmref "isofibration" >}} form a clan.[^clan]

Reading a fibration $E\to\Gamma$ as a dependent type over a context $\Gamma$ makes the geometric origin of these axioms visible from substitution.

### Contexts, terms and sections {#context}

<span id="example"></span>Consider addition of integers modulo $n$. The set in which addition takes place depends on $n$; working in sets, we record this family as
\[
    n:\mathbb N\vdash A(n)\ \mathrm{type},
    \quad A(n)=\mathbb Z/n\mathbb Z.
\]
<span id="intuitive-interpretation"></span>The declaration $n:\mathbb N$ to the left of the turnstile specifies the given parameters and is called a **context**. At $n=2$ the type on the right is $\mathbb Z/2\mathbb Z$; at $n=0$ quotienting by the zero ideal yields $\mathbb Z$.

<span id="context-extension"></span>Now introduce a residue class variable $a$. In the list $(n:\mathbb N,a:A(n))$, the range of the second variable depends on the first; forgetting $a$ defines the projection from the disjoint union
\[
    \pi\colon \sum_{n:\mathbb N}A(n)\longrightarrow\mathbb N,
    \qquad (n,a)\longmapsto n.
\]

<span id="terms"></span>Picking $[1]_2$ chooses a point in a single fibre. To specify a **term** in context $n:\mathbb N$, we must let $n$ vary, as in $s(n)=[1]_n$ (which equals zero at $n=1$ and the integer $1$ at $n=0$). Retaining the base variable, $n\mapsto(n,s(n))$ is precisely a section of $\pi$.

{{< definition id="definition" title="Context extension" >}}
<span id="the-empty-context"></span>Start from the empty context $()$. <span id="context-induction"></span>Whenever a judgement $\Gamma\vdash A\ \mathrm{type}$ is derivable in an already formed context $\Gamma$, we may adjoin a variable to form the extended context
\[
    \Gamma.A=(\Gamma,a:A).
\]
A general context is formed by finitely many such extensions. The projection $\pi_A\colon\Gamma.A\to\Gamma$ forgetting the last variable displays a family of fibres over $\Gamma$ and is called a **display map**. A term $\Gamma\vdash s:A$ corresponds to the section $(\mathrm{id}_\Gamma,s)$, from whose final component the term is recovered.
{{< /definition >}}

<span id="contexts-as--types"></span>In the presence of a unit type and dependent sums, a context can be packaged into a single type—for instance $(x:X,y:Y(x))$ corresponds to a term of $\sum_{x:X}Y(x)$. Since we will forget variables one at a time and induct along projections, keeping context notation is more convenient.

### Substitution and pullback {#base-change-and-substitution}

Substituting $2m$ for $n$ turns the type into $\mathbb Z/2m\mathbb Z$ and the term $s$ into $[1]_{2m}$. Equivalently, pairing every $m$ with $(n,a)$ subject to $n=2m$ leaves precisely the pairs $(m,a)$ with $a\in A(2m)$, which is the pullback of $\pi$ along $m\mapsto 2m$.

In the **category of contexts**, the empty context $()$ is terminal, a morphism $f\colon\Delta\to\Gamma$ is a tuple of terms in $\Delta$ substituted sequentially for the variables of $\Gamma$, and composition is successive substitution. Morphisms are identified up to **judgemental equality** ($\equiv$)—strict definitional equality produced directly by syntactic computation rules, as opposed to the propositional equality introduced inside types below. Substituting $f$ into $A$ yields $A[f]$ together with a {{< wiki "cartesian-square" "pullback square" >}}
\[
    \begin{CD}
        \Delta.A[f] @>{(f,\mathrm{id})}>> \Gamma.A \\
        @V{\pi_{A[f]}}VV @VV{\pi_A}V \\
        \Delta @>>{f}> \Gamma ,
    \end{CD}
\]
whose top arrow sends $(\delta,a)$ to $(f(\delta),a)$. Interpreting dependent types as fibrations therefore requires fibrations to pull back along arbitrary morphisms. When we adjoin another type $C$ depending on the preceding variables, the projection $\Gamma.A.C\to\Gamma$ forgetting the last two variables is the composite of two fibrations; in the clan semantics of the lecture notes, this reflects closure of fibrations under composition and interprets the dependent sum.

## Path objects and identity types {#path-objects}

Substitution accounts for pullbacks along arbitrary maps. Yet what plays the role of an "isomorphism" inside type theory? Consider first the factorisation of the diagonal of an ordinary category $B$,
\[
    B\xrightarrow{r}\operatorname{Iso}(B)
        \xrightarrow{(d_0,d_1)}B\times B,
\]
where $\operatorname{Iso}(B)$ has isomorphisms $p\colon x\xrightarrow{\sim}y$ as objects and commutative squares as morphisms; $r$ sends $x$ to $\mathrm{id}_x$, and $d_0,d_1$ extract the source and target. A commutative square from $\mathrm{id}_x$ to $\mathrm{id}_y$ is uniquely determined by a single arrow $x\to y$, so $r$ is fully faithful; meanwhile every isomorphism $p\colon x\xrightarrow{\sim}y$ is isomorphic to $\mathrm{id}_x$ via the square $(\mathrm{id}_x,p)$, so $r$ is essentially surjective and hence an equivalence.

When the two endpoints move along isomorphisms $u\colon x\xrightarrow{\sim}x'$ and $v\colon y\xrightarrow{\sim}y'$, completing the fourth edge produces a commutative square:
\[
    \begin{CD}
        x @>{p}>> y\\
        @V{u}VV @VV{v}V\\
        x' @>>{vpu^{-1}}> y'.
    \end{CD}
\]
This square is itself an isomorphism in $\operatorname{Iso}(B)$ lifting $(u,v)$, proving that the endpoint functor $(d_0,d_1)$ is an isofibration.

### Reflexivity and transport {#type-theoretic-semantics}

In type theory, a path between $x,y:B$ is a term of the **identity type** $x=_B y$ (expressing **propositional equality**). Recording a path together with its endpoints gives the path object
\[
    P(B)=(x,y:B,\ p:x=_B y),
\]
where $r$ sends $x$ to reflexivity $(x,x,\mathrm{refl}_x)$ and $(d_0,d_1)$ forgets $p$, so their composite is again the diagonal. Defining maps or lifts on all paths rests on **path induction** ($J$): with the source $x:B$ fixed, to construct a section of a family indexed by $(y:B,\ p:x=_B y)$ it suffices to specify the value at $(x,\mathrm{refl}_x)$, and $J$ extends this assignment to all $(y,p)$ with a strict judgemental computation rule at $\mathrm{refl}_x$.

For instance, let $D$ be a dependent type over $B$. Given $z:D(x)$ and a path $p:x=_B y$, at $p=\mathrm{refl}_x$ we may simply take $z:D(x)$; path induction extends this choice to transport along $p$:
\[
    p_!z:D(y),\qquad (\mathrm{refl}_x)_!z\equiv z.
\]
A second path induction (taking $\mathrm{refl}_{(x,z)}$ at reflexivity) yields a path in the total space from $(x,z)$ to $(y,p_!z)$ whose projection is propositionally equal to $p$. This is the type-theoretic mechanism for lifting paths; in $EG\to BG$ from {{< thmref "eg" >}}, transporting $g$ along $k$ gives precisely $kg$.

By the same principle, for a synthetic category $B$, sending $\mathrm{refl}_x$ to $\mathrm{id}_x$ extends to a comparison map $P(B)\to\operatorname{Iso}(B)$ over $B\times B$. Since $r\colon B\to P(B)$ is an equivalence and the Rezk axiom of the notes requires $B\to\operatorname{Iso}(B)$ to be an equivalence, two-out-of-three makes $P(B)\to\operatorname{Iso}(B)$ an equivalence. As both endpoint projections to $B\times B$ are fibrations, this is automatically a fibrewise equivalence; fixing the endpoints identifies the path space $x=_B y$ with the isomorphism space $\operatorname{Iso}_B(x,y)$.[^rezk]

If path induction needs only reflexivity and $BG$ has just one object, why does it not force every $g\in G$ to equal $1$? Path induction fixes the source $x$ but lets **the target $y$ and path $p$ vary together**. On the circle start at $x=1$ and make one turn along $p(t)=e^{2\pi it}$. Replacing $p(t)$ by $p(rt)$ keeps the first fraction $r$ of the path.

{{< math-experiment "paths" >}}

With a free endpoint, shortening paths contracts $\sum_{y:B}(x=_B y)$ onto $(x,\mathrm{refl}_x)$. Fix both endpoints at $x$ and the intermediate paths leave the loop space. In fact the winding number of a loop on the circle is invariant under based homotopy, so a single turn cannot deform into the constant loop of winding number zero.

In $BG$ the sole object still admits arbitrary automorphisms $k$ along which the endpoint can move. These give the arrows $g\to kg$ in the contractible groupoid $EG$. Pin both ends, allowing only identities there, and the strict fibre is the discrete groupoid $G$.

## Mapping path spaces and weak factorisation {#mapping-path-spaces-and-weak-factorization}

Replace $\ast\to BG$ by an arbitrary map $f\colon A\to B$. To specify a point over $b:B$, choose $a:A$ together with a path $p:f(a)=_B b$. Fixing $b$ gives the **homotopy fibre**
\[
    \operatorname{hofib}_b(f)=\sum_{a:A}(f(a)=_B b).
\]
Letting $b$ vary as well produces the **mapping path space** $M_f$. Placing $b$ first makes the projection to $B$ simply forget the remaining variables:
\[
    \begin{gathered}
        M_f=(b{:}B,a{:}A,p{:}f(a)=_B b),\\
        i_f(a)=(f(a),a,\mathrm{refl}_{f(a)}),\\
        q_f(b,a,p)=b.
    \end{gathered}
\]
This factors $f$ as
\[
    A\xrightarrow{i_f}M_f\xrightarrow{q_f} B,
    \qquad q_f i_f=f.
\]
The projection $(b,a,p)\mapsto a$ is a strict left inverse of $i_f$, and also a homotopy inverse: fixing $a$ and applying path induction to $(b,p)$ constructs a path from $(f(a),a,\mathrm{refl}_{f(a)})$ to $(b,a,p)$.

Reading $p$ as an isomorphism in groupoids, for $f\colon\ast\to BG$ the only choice in a triple is $p=g$, and an arrow from $g$ to $h$ amounts to an automorphism $k$ with $kg=h$. Thus $M_f$ is precisely the groupoid $EG$ of {{< thmref "eg" >}}.

This factorisation writes every $f$ as an equivalence $i_f$ followed by a fibration $q_f$, yet "all equivalences" and "all fibrations" do not form a weak factorisation system. Consider $EG\to\ast$ for a non-trivial group $G\ne 1$: it is both an equivalence and an isofibration. If it lifted on the left against every isofibration, placing it on both sides of a commutative square with identities across the top and bottom would force a diagonal filler to be a strict inverse—impossible, since a functor from $\ast$ to $EG$ picks out only one object. Once the right class is set to fibrations, the left class must therefore narrow to maps lifting on the left against fibrations; it remains to check that $i_f$ itself lies in this left class.

### The lift supplied by path induction {#path-induction}

Write $i\pitchfork q$ when every commutative square with $i$ on the left and $q$ on the right admits a diagonal filler making both triangles commute; only existence is required, not uniqueness (the meaning of "weak" in a weak factorisation system). For a class $\mathcal F$ of morphisms, set
\[
    \mathcal L=\mathord{}^{\pitchfork}\mathcal F,
    \qquad \mathcal R=\mathcal L^{\pitchfork}.
\]
Thus $\mathcal L$ consists of the morphisms lifting on the left against $\mathcal F$, and $\mathcal R$ of those lifting on the right against $\mathcal L$. Since $\mathcal F\subseteq\mathcal R$, we have $\mathord{}^{\pitchfork}\mathcal R\subseteq\mathord{}^{\pitchfork}\mathcal F=\mathcal L$, while the reverse inclusion holds by definition of $\mathcal R$. The two classes are therefore already mutually determined by lifting; for $(\mathcal L,\mathcal R)$ to be a **weak factorisation system**, it remains only to verify that every morphism $f$ factors as a map in $\mathcal L$ followed by one in $\mathcal R$.

{{< theorem id="identity-wfs" title="Gambino and Garner" >}}
In the category of contexts of a dependent type theory with intensional identity types (where propositional equality is not forced to collapse to judgemental equality), take $\mathcal F$ to be the dependent projections (obtained by forgetting a final string of variables). Then $(\mathcal L,\mathcal R)$ is a weak factorisation system.
{{< /theorem >}}

In the factorisation $f=q_f i_f$, the map $q_f$ is already a dependent projection. Since variables in a multi-step projection can be supplied one by one, it suffices to lift $i_f$ against a single display map $\pi_D\colon\Gamma.D\to\Gamma$.[^gg] Consider the lifting square:

{{< type-figure "lift" >}}

Commutativity determines the base component of $u(a)$ from $v$. Writing $d(a)$ for its final component, we have
\[
    \begin{aligned}
        u(a)&=(v(i_f(a)),d(a)),\\
        d(a)&:D(v(i_f(a))).
    \end{aligned}
\]
To define the diagonal $j\colon M_f\to\Gamma.D$, we need a term $\widetilde d(b,a,p):D(v(b,a,p))$ for every $(b,a,p)$. Fix $a$. When $b=f(a)$ and $p=\mathrm{refl}_{f(a)}$, the term $d(a)$ has the required type; letting $b,p$ vary together, path induction produces $\widetilde d$, and the judgemental computation rule for $J$ gives
\[
    \widetilde d(f(a),a,\mathrm{refl}_{f(a)})\equiv d(a).
\]
Set $j=(v,\widetilde d)$. The lower triangle commutes because $\pi_D$ forgets the final component; since morphisms in the category of contexts are identified up to judgemental equality, the equation above makes the upper triangle commute strictly as well. Hence $i_f\in\mathcal L$, proving {{< thmref "identity-wfs" >}}.

Above we wrote $a:A$ and $b:B$ as single variables; for multi-variable contexts, $f(a)=_B b$ stands for an iterated identity context. When $B=(x:X,y:Y(x))$, a path from $(x,y)$ to $(x',y')$ consists successively of $p:x=_X x'$ and $q:p_!y=_{Y(x')}y'$. Apply path induction to $(x',p)$ carrying the remaining dependent variables $(y',q)$ in the motive, simplify $p_!y\equiv y$ at reflexivity, and then apply path induction to $(y',q)$; each step computes judgementally at reflexivity without assuming that a context is judgementally equal to a single dependent sum.

### The right class in synthetic category theory {#right-class}

Returning to the ambient category $\mathcal E$ of synthetic category theory, a tribe adds two axioms to a clan. Write $\mathcal F$ for the designated fibrations and call maps in $\mathcal L=\mathord{}^{\pitchfork}\mathcal F$ **anodyne**; the axioms require (T1) every morphism to factor as an anodyne map followed by a fibration, and (T2) pullbacks of anodyne maps along fibrations to remain anodyne. Axiom (T1) alone, combined with $\mathcal L=\mathord{}^{\pitchfork}\mathcal R$ from above, already equips any tribe with a weak factorisation system $(\mathcal L,\mathcal R)$.[^tribe]

Axiom (T1) only asserts the existence of a factorisation; to realise it explicitly as a mapping path space as above, we factor the diagonal into a strict path object.

{{< proposition id="prop-tribe-mapping-path" title="Mapping path space factorisation in a tribe" >}}
In a tribe, choose a strict path object $B\xrightarrow{r}P(B)\xrightarrow{d}B\times B$ for $B$ (with $r\in\mathcal L$ and $d=(d_0,d_1)\in\mathcal F$). For any morphism $f\colon A\to B$, set
\[
    M_f=A\times_{B,d_0}P(B),\qquad i_f=(\mathrm{id}_A,rf),\qquad q_f=d_1\operatorname{pr}_2.
\]
Then $f=q_f i_f$ with $i_f\in\mathcal L$ and $q_f\in\mathcal F$.
{{< /proposition >}}

{{< proof >}}
Since $d_0=\pi_1\circ d$ is a composite of fibrations, it lies in $\mathcal F$, so the pullback $M_f=A\times_{B,d_0}P(B)$ exists in the clan. By pullback pasting, $(\operatorname{pr}_1,q_f)\colon M_f\to A\times B$ is the pullback of the fibration $d$ along $f\times\mathrm{id}_B$, and composing with $A\times B\to B$ gives $q_f\in\mathcal F$.

For $i_f$, view $r$ as a map over $B$ from $\mathrm{id}_B$ to $d_0$: both are fibrations, and choosing a strict path object ensures $r\in\mathcal L$ (whereas a general path object, such as $\operatorname{Iso}(B)$ under the Rezk axiom, only makes $r$ a homotopy equivalence). By Proposition 3.2.8 of the lecture notes, base change along any morphism into $B$ preserves anodyne maps between fibrations over $B$; the base change of $r$ along $f$ is precisely $i_f$, so $i_f\in\mathcal L$.
{{< /proof >}}

One common question remains in both settings: we began with a designated class $\mathcal F$ of fibrations and recovered $\mathcal R=\mathcal L^{\pitchfork}$ by lifting. How far apart can they be?

{{< proposition id="prop-retract" title="Retract characterisation of the right class" >}}
Suppose $\mathcal L=\mathord{}^{\pitchfork}\mathcal F$ and $\mathcal R=\mathcal L^{\pitchfork}$, and every morphism factors as a map in $\mathcal L$ followed by a map in $\mathcal F$. Then
\[
    \mathcal R=\operatorname{Retr}(\mathcal F),
\]
where $\operatorname{Retr}(\mathcal F)$ denotes the closure of $\mathcal F$ under retracts in the arrow category. In particular, $\mathcal F=\mathcal R$ if and only if $\mathcal F$ is closed under retracts.
{{< /proposition >}}

The argument takes a single square: for any $f\colon E\to B$, choose a factorisation $E\xrightarrow{i_f}M_f\xrightarrow{q_f}B$ with $i_f\in\mathcal L$ and $q_f\in\mathcal F$. If $f\in\mathcal R$, then the commutative square
\[
    \begin{CD}
        E @>{\mathrm{id}}>> E\\
        @V{i_f}VV @VV{f}V\\
        M_f @>>{q_f}> B
    \end{CD}
\]
admits a diagonal filler $j\colon M_f\to E$. Commutativity of the two triangles reads $ji_f=\mathrm{id}_E$ and $fj=q_f$, exhibiting $f$ as a retract of the fibration $q_f$ in the arrow category. Conversely, right lifting properties are closed under retracts and $\mathcal F\subseteq\mathcal R$, so $\operatorname{Retr}(\mathcal F)\subseteq\mathcal R$.[^retract]

This characterises both examples immediately. For ordinary categories, isofibrations are closed under retracts: if $f$ is a retract of an isofibration, send the lifting problem into the larger fibration, lift the isomorphism there, and retract the lift.

Returning to the category of contexts, {{< thmref "prop-retract" >}} translates the filler $j\colon M_f\to E$ in the square above into variables: given $e:E$, $b:B$ and $p:f(e)=_B b$, it selects an endpoint $j(b,e,p):E$ satisfying the two judgemental equalities
\[
    \begin{aligned}
        f(j(b,e,p))&\equiv b,\\
        j(f(e),e,\mathrm{refl}_{f(e)})&\equiv e.
    \end{aligned}
\]
Conversely, any such $j$ exhibits $f$ as a retract of $q_f$ via the same square and therefore places $f$ in $\mathcal R$. This is what Gambino and Garner call a **normal isofibration**. No separate lifted path needs to be supplied: applying path induction once more to $(b,p)$ using the second (normalisation) equation—taking $\mathrm{refl}_e$ at reflexivity—automatically yields a path from $e$ to $j(b,e,p)$ whose projection is propositionally equal to $p$. In our opening example $EG\to BG$ of {{< thmref "eg" >}}, lifting $k$ from $g$ to the endpoint $kg$—and staying at $g$ when lifting the identity—gives precisely a normal isofibration.

[^origin]: This note grew out of a discussion with Tashi Walde during an exercise class on isofibrations and weak factorisation systems in synthetic category theory; I am grateful to him for his explanations.

[^clan]: Denis-Charles Cisinski, Bastiaan Cnossen, Kim Nguyen and Tashi Walde, [Synthetic Category Theory](https://drive.google.com/file/d/1l-pBUH8v2xKMlPmo_veIc0nxAwpUZEPo/view?usp=sharing), 4 November 2025, Part II, §§1 and 2.1–2.3, especially Example 2.1.8 and Definition 2.2.1.

[^rezk]: Part II of the same notes, §4.5, Tribe Axiom C and Corollary 4.5.8. For strict and general path objects see Definitions 3.3.1 and 3.3.27, respectively.

[^gg]: Nicola Gambino and Richard Garner, [The identity type weak factorisation system](https://arxiv.org/pdf/0803.4349#page=13), Theorem 10 and Lemmas 11 and 13(ii). The text uses based path induction with parameters and its judgemental computation rule at reflexivity; the paper derives the lift from the elimination rules for identity contexts.

[^tribe]: [Synthetic Category Theory](https://drive.google.com/file/d/1l-pBUH8v2xKMlPmo_veIc0nxAwpUZEPo/view?usp=sharing), Part II, Definitions 3.1.1 and 3.2.1, Example 3.2.5, Theorem 3.1.7 and Proposition 3.2.8.

[^retract]: For the retract argument and equivalent characterisations of weak factorisation systems see Lemma 2.2.14 and Definition 2.2.15 of my [notes on categories and model categories](/papers/notes/category-theory-and-model-categories.pdf#page=33) (in Chinese).
