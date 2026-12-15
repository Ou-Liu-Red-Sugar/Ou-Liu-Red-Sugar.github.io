---
title: "Synthetic category theory and type theory"
slug: synthetic-category-theory-and-type-theory
date: 2025-12-24
lastmod: 2026-12-15
isCJKLanguage: false
math: true
draft: false
description: "Why can pulling a point back along itself over BG give either one point or the whole group G? Two questions about isofibrations and weak factorization."
tags: [Synthetic Category Theory, Type Theory, Higher Category Theory]
categories: [Mathematics]
ShowToc: true
TocOpen: false
comments: true
aliases: ["/notes/synthetic-category-theory-and-type-theory/", "/type"]
---

In [computing quasi-coherent modules on $BG$](/en/notes/from-equations-to-quasi-coherent-modules/#bg) we used
\[
    \ast\times_{BG}\ast\simeq G.
\]
Here $BG$ is the groupoid with one object $\bullet$ and automorphism group $G$, and $\ast$ is the terminal groupoid. Yet when I write down the two copies of $\ast\to BG$ and take their pullback in the ordinary category of groupoids, I get just one point. Where did all the other elements of $G$ go?

In our second exercise class I asked Tashi two questions. How should I think about an isofibration in synthetic category theory? Do we still have a weak factorization system? I am grateful to Tashi for his answers. Let me start with the calculation above.

## Lifting isomorphisms {#display-maps-and-isofibrations}

An object of the strict pullback consists of a point on each side, subject to the condition that their images in $BG$ agree. This is automatic. Both sides have only identity arrows, so the strict pullback is indeed $\ast$.

What if we **choose an isomorphism** between the two images? We then have to specify some $g\colon\bullet\to\bullet$. A morphism from the choice $g$ to the choice $h$ consists of an arrow on each side making a square commute. Both arrows have to be identities, so the square commutes precisely when $g=h$. The homotopy pullback is therefore the discrete groupoid $G$. This is the pullback we used in the other note.

Can we replace the left-hand copy of $\ast$ by an equivalent groupoid so that the ordinary pullback gives us $G$? Try putting our choice of isomorphism on the left.

{{< example id="eg" title="Replacing a point" >}}
Let $EG$ have the elements of $G$ as objects and exactly one arrow between any two objects. Every object is isomorphic to $1$, which has only the identity automorphism. Hence the functor $i\colon\ast\to EG$ picking out $1$ is an equivalence. Send each object of $EG$ to $\bullet$. Which automorphism $k$ should we assign to the arrow $g\to h$? Following $g$ by $k$ should give $h$, so
\[
    kg=h,\qquad q(g\to h)=hg^{-1}.
\]
Since $(\ell h^{-1})(hg^{-1})=\ell g^{-1}$, the formula respects composition and defines a functor $q\colon EG\to BG$. Starting at $g$, we can now lift any $k$ downstairs to the arrow $g\to kg$. Pulling $q$ back strictly along the other copy of $\ast\to BG$ keeps all the objects but only the arrows with $hg^{-1}=1$. Thus
\[
    EG\times_{BG}\ast\cong G.
\]
{{< /example >}}

{{< type-figure "eg" >}}

What goes wrong with $\ast\to BG$? For $k\ne 1$ we have an isomorphism downstairs and no arrow over it. With $q$ we can even write down the endpoint of the lift.

{{< definition id="isofibration" title="Isofibration" >}}
A functor $q\colon E\to B$ between ordinary categories is an **isofibration** if, for every object $e\in E$ and isomorphism $\alpha\colon q(e)\xrightarrow{\sim} b$, there is an isomorphism $\widetilde\alpha\colon e\xrightarrow{\sim} e'$ with
\[
    q(e')=b,\qquad q(\widetilde\alpha)=\alpha,
\]
where both equalities hold strictly. There may be many choices of lift.
{{< /definition >}}

More generally, given functors $q\colon E\to B$ and $f\colon A\to B$ between groupoids, an object of the homotopy pullback looks like $(e,a,\alpha\colon q(e)\xrightarrow{\sim} f(a))$. If $q$ lifts isomorphisms, then $\widetilde\alpha$ identifies this triple with $(e',a,\mathrm{id}_{f(a)})$, which comes from the strict pullback. Between two such triples, commutativity of the square says exactly that the two arrows have the same image in $B$. Thus for groupoids the comparison from the strict pullback to the homotopy pullback is an equivalence as soon as one leg is an isofibration.

## Dependent types and fibrations {#type-theory}

In synthetic category theory, do we have to present every object as an ordinary category before we can say which maps are fibrations?

<span id="synthetic-category-theory"></span>In the notes on *Synthetic Category Theory*, the ambient category $\mathcal E$ comes equipped with a class $\mathcal F$ of maps. In the synthetic setting the notes call them isofibrations. In the general theory of clans they are simply fibrations. The category $\mathcal E$ has a terminal object. All isomorphisms and all maps to the terminal object belong to $\mathcal F$. Fibrations compose, and their pullbacks along arbitrary maps exist and are again fibrations. Ordinary categories with the isofibrations defined above give one example.[^clan]

Why ask for these particular properties? Read a fibration $E\to\Gamma$ as a dependent type in context $\Gamma$. We can already recognize some of them in the familiar operation of substitution.

### Contexts, terms and sections {#context}

<span id="example"></span>Suppose we want to add integers modulo $n$. Which set are we adding in? It depends on $n$. Working in sets, let us write this family as
\[
    n:\mathbb N\vdash A(n)\ \mathrm{type},
    \quad A(n)=\mathbb Z/n\mathbb Z.
\]
<span id="intuitive-interpretation"></span>The declaration $n:\mathbb N$ to the left of the turnstile records what we have been given. It is our **context**. At $n=2$ the type on the right is $\mathbb Z/2\mathbb Z$. At $n=0$ we quotient by the zero ideal and get $\mathbb Z$.

<span id="context-extension"></span>Now choose a residue class $a$ as well. In $(n:\mathbb N,a:A(n))$ the first variable determines which values are available for the second. Forgetting $a$ gives the projection
\[
    \pi\colon \sum_{n:\mathbb N}A(n)\longrightarrow\mathbb N,
    \qquad (n,a)\longmapsto n.
\]

<span id="terms"></span>Choosing $[1]_2$ picks a point in one fiber. To give a **term** in context $n:\mathbb N$ we have to let $n$ vary. For instance, $s(n)=[1]_n$ gives zero at $n=1$ and the integer $1$ at $n=0$. Keeping track of $n$ as well, we get a section $n\mapsto(n,s(n))$ of $\pi$.

{{< definition id="definition" title="Context extension" >}}
<span id="the-empty-context"></span>Start with the empty context $()$. <span id="context-induction"></span>Whenever we can derive the judgment $\Gamma\vdash A\ \mathrm{type}$ in a context already formed, we may add a variable to obtain
\[
    \Gamma.A=(\Gamma,a:A).
\]
A context is obtained by finitely many such extensions. The projection $\pi_A\colon\Gamma.A\to\Gamma$ forgetting the last variable is called a **display map**. A term $\Gamma\vdash s:A$ gives a section $(\mathrm{id}_\Gamma,s)$, and we recover the term as the last component of the section.
{{< /definition >}}

<span id="contexts-as--types"></span>With a unit type and dependent sums we can package the variables of a context into a term of a single type. For example, $(x:X,y:Y(x))$ gives a pair $(x,y):\sum_{x:X}Y(x)$. Later we will want to forget variables one by one, so it will be convenient to keep the context notation.

### Substitution and pullback {#base-change-and-substitution}

Substitute $2m$ for $n$. The type becomes $\mathbb Z/2m\mathbb Z$ and our term becomes $[1]_{2m}$. Equivalently, start with $m$ and a pair $(n,a)$ and impose $n=2m$. What remains is exactly the data of $(m,a)$ with $a\in A(2m)$. This is the pullback of $\pi$ along $m\mapsto 2m$.

In the **category of contexts**, a map $f\colon\Delta\to\Gamma$ is a tuple of terms in $\Delta$, one for each variable of $\Gamma$ in order. Maps are taken up to judgmental equality, and composition is successive substitution. Substituting $f$ into $A$ gives $A[f]$ and a pullback square
\[
    \begin{CD}
        \Delta.A[f] @>{(f,\mathrm{id})}>> \Gamma.A \\
        @V{\pi_{A[f]}}VV @VV{\pi_A}V \\
        \Delta @>>{f}> \Gamma .
    \end{CD}
\]
The top map sends $(\delta,a)$ to $(f(\delta),a)$. So if we interpret dependent types as fibrations, substitution asks us to pull a fibration back along an arbitrary $f$. Extend once more by a type $C$ depending on the preceding variables. Forgetting the last two variables gives the composite fibration $\Gamma.A.C\to\Gamma$. In the semantics of the lecture notes this composite interprets the dependent sum.

## Path objects and identity types {#path-objects}

Substitution explains the pullbacks. But where do the *isomorphisms* in my first question come in? Consider the following factorization of the diagonal of an ordinary category $B$.
\[
    B\xrightarrow{r}\operatorname{Iso}(B)
        \xrightarrow{(d_0,d_1)}B\times B.
\]
The objects of $\operatorname{Iso}(B)$ are isomorphisms $p\colon x\xrightarrow{\sim}y$ and its morphisms are commutative squares. The functor $r$ sends $x$ to $\mathrm{id}_x$, and $d_0,d_1$ take the two endpoints. A square from $\mathrm{id}_x$ to $\mathrm{id}_y$ is determined by a single arrow $x\to y$. Also, every $p$ is isomorphic to $\mathrm{id}_x$, so $r$ is an equivalence.

If we move the endpoints along isomorphisms $u\colon x\to x'$ and $v\colon y\to y'$, what happens to $p$? Fill in the fourth side of the square.
\[
    \begin{CD}
        x @>{p}>> y\\
        @V{u}VV @VV{v}V\\
        x' @>>{vpu^{-1}}> y'
    \end{CD}
\]
The square itself is an isomorphism in $\operatorname{Iso}(B)$ lifting $(u,v)$. This proves that the endpoint functor is an isofibration.

### Reflexivity and transport {#type-theoretic-semantics}

In type theory a path between $x,y:B$ is a term of the **identity type** $x=_B y$. Keeping the endpoints together with the path gives the path object
\[
    P(B)=(x,y:B,\ p:x=_B y).
\]
Here $r$ sends $x$ to $(x,x,\mathrm{refl}_x)$, and $(d_0,d_1)$ forgets $p$. Their composite is again the diagonal.
For a synthetic category $B$, what justifies reading a path here as an isomorphism? A path gives an isomorphism by sending reflexivity to the identity. To see why this is an equivalence, we use the Rezk axiom of the lecture notes. It asks that $B\to\operatorname{Iso}(B)$ be an equivalence. This gives a fiberwise equivalence between $P(B)$ and $\operatorname{Iso}(B)$ over $B\times B$. Fixing the endpoints, we get an equivalence between paths from $x$ to $y$ and isomorphisms from $x$ to $y$.[^rezk]

Now let $D$ be a dependent type over $B$. Given $z:D(x)$ and a path $p:x=_B y$, we want a term in $D(y)$. For the reflexivity path we can take $z$ itself. **Path induction** ($J$) extends this prescription to all pairs $(y,p)$, giving transport along $p$.
\[
    p_!z:D(y),\qquad (\mathrm{refl}_x)_!z\equiv z.
\]
A second path induction gives a path in the total space from $(x,z)$ to $(y,p_!z)$ whose projection is propositionally equal to $p$. This is how we lift paths in a dependent type. In $EG\to BG$, transporting $g$ along $k$ gives precisely $kg$.

At this point I find it tempting to argue as follows. There is only one object in $BG$. If it suffices to consider reflexivity, does that make every $g$ equal to $1$? Path induction fixes the source $x$ and lets **the target $y$ and the path $p$ vary together**. It gives no such rule for loops with both ends fixed. We saw the distinction in $EG$. Allowing the endpoint to vary gives a contractible groupoid. Taking the strict fiber leaves the discrete groupoid $G$.

## Mapping path spaces and weak factorization {#mapping-path-spaces-and-weak-factorization}

Now replace $\ast\to BG$ by any $f\colon A\to B$. To find a point over $b:B$, choose $a:A$ together with a path from $f(a)$ to $b$. With $b$ fixed we get the **homotopy fiber**
\[
    \operatorname{hofib}_b(f)=\sum_{a:A}(f(a)=_B b).
\]
Let $b$ vary as well and we get the **mapping path space** $M_f$. Put $b$ first so that projecting to $B$ just forgets the remaining variables.
\[
    \begin{gathered}
        M_f=(b{:}B,a{:}A,p{:}f(a)=_B b),\\
        i_f(a)=(f(a),a,\mathrm{refl}_{f(a)}),\\
        q_f(b,a,p)=b.
    \end{gathered}
\]
\[
    A\xrightarrow{i_f}M_f\xrightarrow{q_f} B,
    \qquad q_f i_f=f.
\]
Sending $(b,a,p)$ back to $a$ gives a left inverse of $i_f$. It is also a homotopy inverse. Fix $a$ and apply path induction to $(b,p)$ to get a path from $(f(a),a,\mathrm{refl}_{f(a)})$ to $(b,a,p)$.

Read $p$ as an isomorphism in groupoids. For $f\colon\ast\to BG$ the only choice in a triple is $p=g$. An arrow from $g$ to $h$ amounts to a $k$ with $kg=h$. Thus $M_f$ is just the groupoid $EG$ we wrote down at the start.

Does this answer the second question? Suppose all we know is that the first map is an equivalence and the second is a fibration. Take $EG\to\ast$ for a nontrivial $G$. This functor is both an equivalence and an isofibration. If it lifted on the left against every isofibration, we could put it on both sides of a square with identities across the top and bottom. A diagonal filler would be a strict inverse. But a functor back from $\ast$ can pick only one object.

### The lift supplied by path induction {#path-induction}

Write $i\pitchfork q$ when every commutative square with $i$ on the left and $q$ on the right has a diagonal filler making both triangles commute. We ask only for existence. For a class $\mathcal F$ of maps put
\[
    \mathcal L={}^{\pitchfork}\mathcal F,
    \qquad \mathcal R=\mathcal L^{\pitchfork}.
\]
Thus $\mathcal L$ consists of the maps that lift on the left against every map of $\mathcal F$, and $\mathcal R$ is defined by lifting on the right against $\mathcal L$. Since $\mathcal F\subseteq\mathcal R$, we have $\mathord{}^{\pitchfork}\mathcal R\subseteq\mathcal L$. The reverse inclusion follows from the definition of $\mathcal R$. For $(\mathcal L,\mathcal R)$ to be a weak factorization system, it remains to factor every $f$ as a map of $\mathcal L$ followed by one of $\mathcal R$.

{{< theorem id="identity-wfs" title="Gambino and Garner" >}}
In the category of contexts of a dependent type theory with intensional identity types, take $\mathcal F$ to be the dependent projections, obtained by forgetting a final string of variables. Then the pair $(\mathcal L,\mathcal R)$ defined above is a weak factorization system.
{{< /theorem >}}

In our factorization $q_f$ is already a dependent projection. It suffices to lift $i_f$ against a projection $\pi_D$ forgetting one variable, since we can supply any further variables one at a time. Here is the square we need to fill.[^gg]

{{< type-figure "lift" >}}

Commutativity determines the first component of $u(a)$ from $v$. Writing $d(a)$ for the last component, we have
\[
    \begin{aligned}
        u(a)&=(v(i_f(a)),d(a)),\\
        d(a)&:D(v(i_f(a))).
    \end{aligned}
\]
What is missing for the diagonal? For each $(b,a,p)$ we need a term $\widetilde d(b,a,p):D(v(b,a,p))$. Fix $a$. When $b=f(a)$ and $p=\mathrm{refl}_{f(a)}$, the term $d(a)$ has exactly the right type. Letting $b,p$ vary together, path induction gives the required $\widetilde d$. The computation rule for $J$ gives
\[
    \widetilde d(f(a),a,\mathrm{refl}_{f(a)})\equiv d(a).
\]
Take $j=(v,\widetilde d)$. The lower triangle commutes because the projection forgets $\widetilde d$. The upper triangle commutes strictly as well, since $\equiv$ here is judgmental equality. This proves $i_f\in\mathcal L$.

{{< proof title="Identity contexts with several variables" >}}
We wrote $a:A$ and $b:B$ as if each were a single variable. In general each stands for a tuple, and $f(a)=_B b$ denotes an identity context. For instance, when $B=(x:X,y:Y(x))$, going from $(x,y)$ to $(x',y')$ requires, in order,
\[
    \begin{gathered}
        p:x=_X x',\\
        q:p_!y=_{Y(x')}y'.
    \end{gathered}
\]
Apply path induction to $(x',p)$ with the remaining dependent variables as parameters. In the reflexivity case $p_!y\equiv y$, so we can apply path induction to $(y',q)$. Each step computes at reflexivity. Iterating this construction gives the rule used above without assuming judgmental equality between a context and a single dependent sum.
{{< /proof >}}

### The right class in synthetic category theory {#right-class}

Back to the question from the exercise class. The ambient category $\mathcal E$ of the lecture notes has the structure of a tribe. Take $\mathcal F$ to be its designated fibrations. Maps in $\mathcal L$ are called *anodyne*. One axiom of a tribe says precisely that every map factors as an anodyne map followed by a fibration. The other says that the pullback of an anodyne map along a fibration is again anodyne. The first axiom alone, together with the lifting argument above, gives us a weak factorization system $(\mathcal L,\mathcal R)$.[^tribe]

{{< proof title="The factorization using a strict path object" >}}
Factor the diagonal in the tribe to get a strict path object. Writing $d=(d_0,d_1)$ for the endpoint map, we have
\[
    \begin{gathered}
        B\xrightarrow{r}P(B)\xrightarrow{d}B\times B,\\
        r\in\mathcal L,\quad d\in\mathcal F.
    \end{gathered}
\]
For a path object in general, $r$ need only be a homotopy equivalence. This is what the Rezk axiom gives for $\operatorname{Iso}(B)$. To obtain the left lifting property by the following argument, choose a strict path object.
\[
    \begin{aligned}
        M_f&=A\times_{B,d_0}P(B),\\
        i_f&=(\mathrm{id}_A,rf),\\
        q_f&=d_1\operatorname{pr}_2.
    \end{aligned}
\]
The map $M_f\to A\times B$ is the pullback of the endpoint map along $f\times\mathrm{id}_B$. Composing with the projection gives $q_f\in\mathcal F$. For $i_f$, view $r$ as a map over $B$ from $\mathrm{id}_B$ to $d_0$. Both are fibrations, so Proposition 3.2.8 of the notes applies. Base change along any $f$ preserves anodyne maps between fibrations over $B$. The base change of $r$ is exactly $i_f$.
{{< /proof >}}

One question remains. We started with $\mathcal F$ and recovered $\mathcal R$ by lifting. How far apart can they be? Choose a factorization $E\xrightarrow{i_f}M_f\xrightarrow{q_f} B$ of $f\colon E\to B$ as above. If $f\in\mathcal R$, we can fill the following square with $j\colon M_f\to E$.
\[
    \begin{CD}
        E @>{\mathrm{id}}>> E\\
        @V{i_f}VV @VV{f}V\\
        M_f @>>{q_f}> B
    \end{CD}
\]
Thus $ji_f=\mathrm{id}_E$ and $fj=q_f$. In the arrow category this exhibits $f$ as a retract of the fibration $q_f$.[^retract] Conversely, right lifting properties are closed under retracts. It follows that
\[
    \mathcal R=\operatorname{Retr}(\mathcal F).
\]
So the designated fibrations form exactly the right class if and only if they are closed under retracts. For ordinary categories we can check this directly. Send the lifting problem into the larger isofibration, lift the isomorphism there, and retract the lift.

Finally, return to the category of contexts. What does the filler $j$ look like in terms of variables? Given $e:E$ and $p:f(e)=_B b$, it picks out $j(b,e,p):E$ with
\[
    \begin{aligned}
        f(j(b,e,p))&\equiv b,\\
        j(f(e),e,\mathrm{refl}_{f(e)})&\equiv e.
    \end{aligned}
\]
Conversely, given such a $j$, the same retract argument puts $f$ in the right class. This is what Gambino and Garner call a *normal isofibration*. In the example $EG\to BG$ we began with, the rule is particularly simple. Lift $k$ from $g$ by choosing the endpoint $kg$. Lift the identity and we stay at $g$.

[^clan]: Denis-Charles Cisinski, Bastiaan Cnossen, Kim Nguyen and Tashi Walde, [Synthetic Category Theory](https://drive.google.com/file/d/1l-pBUH8v2xKMlPmo_veIc0nxAwpUZEPo/view?usp=sharing), 4 November 2025, Part II, §§1 and 2.1–2.3, especially Example 2.1.8 and Definition 2.2.1.

[^rezk]: Part II of the same notes, §4.5, Tribe Axiom C and Corollary 4.5.8. For strict and general path objects see Definitions 3.3.1 and 3.3.27, respectively.

[^gg]: Nicola Gambino and Richard Garner, [The identity type weak factorisation system](https://arxiv.org/pdf/0803.4349#page=13), Theorem 10 and Lemmas 11 and 13(ii). I use based path induction with parameters and its judgmental computation rule at reflexivity. The paper derives the lift from the elimination rules for identity contexts.

[^tribe]: [Synthetic Category Theory](https://drive.google.com/file/d/1l-pBUH8v2xKMlPmo_veIc0nxAwpUZEPo/view?usp=sharing), Part II, Definitions 3.1.1 and 3.2.1, Example 3.2.5, Theorem 3.1.7 and Proposition 3.2.8.

[^retract]: For the retract argument and weak factorization systems see Lemma 2.2.15 and Definition 2.2.16 of my [notes on categories and model categories](/papers/notes/category-theory-and-model-categories.pdf#page=43) (in Chinese).
