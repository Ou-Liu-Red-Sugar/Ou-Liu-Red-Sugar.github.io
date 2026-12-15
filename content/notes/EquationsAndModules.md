---
title: "From Solutions of Equations to Quasi-Coherent Modules"
slug: from-equations-to-quasi-coherent-modules
date: 2026-12-15
lastmod: 2026-12-15
isCJKLanguage: false
math: true
draft: false
description: "Gluing solutions takes only double overlaps. Why do modules need triple overlaps? We start with a plane curve and work out group representations and line bundles on the projective line."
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

Consider the equation
\[
    y^2=x^3-x.
\]
Over the rationals there are just three solutions, $(-1,0),(0,0),(1,0)$. Over the reals we can draw a curve. If we pass to the complex numbers, where does the real curve we just drew go?

{{< equations-figure "points" >}}

Identify opposite sides of the square in the directions of the arrows. This gives a torus. Remove the point at infinity $O$ and we have the complex points of the affine curve. The two blue lines are the image of the real locus. The upper one closes up into a circle. The lower one is missing $O$ and comes from the unbounded branch. Here we have used the usual topology to draw the picture.[^curve]

For the moment let us just keep the sets of solutions. For any commutative ring $R$ put
\[
    X(R)=\{(a,b)\in R^2\mid b^2=a^3-a\}.
\]
The arrows in the picture come from the inclusions $\mathbb Q\hookrightarrow\mathbb R\hookrightarrow\mathbb C$. More generally, given a ring map $\varphi\colon R\to S$, apply $\varphi$ to both sides of $b^2=a^3-a$. We get a map
\[
    X(\varphi)\colon X(R)\longrightarrow X(S),
    \qquad (a,b)\longmapsto(\varphi(a),\varphi(b)).
\]
Applying a map coordinate by coordinate respects identities and composition. All these sets of solutions and the maps between them form a functor $X\colon\mathsf{CAlg}\to\mathsf{Set}$.

Now go the other way. Given a solution over $\mathbb C$, how do we tell whether it came from $\mathbb R$? Here we can simply check whether complex conjugation fixes it. For an arbitrary ring map $R\to S$ we may have no such convenient conjugation. What should we compare?

## Affine schemes {#affine-schemes}

### Equation functors and solution functors {#equation-functors}

Fix a ring of coefficients $k$. Rings are commutative with identity and ring maps preserve the identity. We now look for solutions in $k$-algebras and use maps of $k$-algebras throughout.

{{< definition id="def-equation" title="Equation functors" >}}
We shall call a functor
\[
    X\colon\mathsf{CAlg}_k\longrightarrow\mathsf{Set}
\]
an **equation functor over $k$**. An **$R$-point** of $X$ is an element of $X(R)$. Morphisms of equation functors are natural transformations. We write $\mathsf{PStk}_k$ for this category, and omit the base when $k=\mathbb Z$.
{{< /definition >}}

The word “equation” is meant to keep the idea of solving for something in view. So far we have specified only the sets $X(R)$ and how solutions vary with the ring. Which such functors actually come from systems of polynomial equations?

Start with variables $(x_i)_{i\in I}$ and impose no relations. Each variable can take any value in $R$. This gives affine $I$-space over $k$,
\[
    \mathbb A_k^I(R)=R^I.
\]
We write $\mathbb A_k^n$ when $I=\{1,\ldots,n\}$. Put $P=k[x_i\mid i\in I]$. Assigning values to the variables amounts to giving a $k$-algebra map $P\to R$. The universal property of the polynomial ring gives a natural isomorphism
\[
    \mathbb A_k^I\simeq\Hom_{\mathsf{CAlg}_k}(P,-).
\]

Now impose the equations $f_j=0$ for a family $\Sigma=(f_j)_{j\in J}$ of polynomials in $P$. Both $I$ and $J$ may be infinite. Each polynomial still has only finitely many terms and involves only finitely many variables.

{{< definition id="def-solutions" title="The solution functor of a polynomial system" >}}
The **solution functor** of $\Sigma$ is given by
\[
    \mathsf{Sol}_\Sigma(R)
       =\{a\in R^I\mid \forall j\in J,\ f_j(a)=0\}.
\]
Ring maps act coordinatewise.
{{< /definition >}}

Evaluating all the $f_j$ at $a$ gives a natural transformation $f_\Sigma\colon\mathbb A_k^I\to\mathbb A_k^J$. The equations hold simultaneously precisely when $f_\Sigma(a)$ is the origin. This gives a pullback square
\[
    \begin{CD}
    \mathsf{Sol}_\Sigma @>>> \mathbb A_k^I\\
    @VVV @VV{f_\Sigma}V\\
    \ast @>{0}>> \mathbb A_k^J .
    \end{CD}
\]
Here $\ast$ is the one-point functor. On the ring side, an evaluation map $P\to R$ kills every $f_j$ precisely when it factors through the quotient $k[\Sigma]=P/(f_j\mid j\in J)$. Such a factorisation is unique whenever it exists. Thus
\[
    \mathsf{Sol}_\Sigma\simeq
    \Hom_{\mathsf{CAlg}_k}(k[\Sigma],-).
\]

### Representability and affine schemes {#representability}

Our curve has a rather special solution. In $A=\mathbb Z[x,y]/(y^2-x^3+x)$ the pair $(\bar x,\bar y)$ is itself a solution. For every solution $(a,b)$ in any ring $R$ there is a unique ring map $A\to R$ taking $(\bar x,\bar y)$ to $(a,b)$. We call $(\bar x,\bar y)$ a **universal solution**.

{{< definition id="def-affine" title="Affine schemes" >}}
An **affine scheme** over $k$ is a representable equation functor over $k$. For a $k$-algebra $A$ write
\[
    \Spec A=\Hom_{\mathsf{CAlg}_k}(A,-).
\]
Write $\mathsf{Aff}_k$ for the full subcategory of affine schemes.
{{< /definition >}}

We have $\mathsf{Sol}_\Sigma\simeq\Spec k[\Sigma]$ and, in particular, $\mathbb A_k^I\simeq\Spec P$. Conversely, choose generators for any $k$-algebra and write their relations as polynomial equations. Allowing arbitrarily many variables and equations, we obtain precisely the affine schemes as solution functors.

To give a natural transformation from $\Spec A$ to $\Spec B$, it suffices to say where it takes the universal solution $\mathrm{id}_A$. Its image is an $A$-point of $\Spec B$, hence a map $B\to A$. This is the Yoneda lemma,
\[
    \Hom_{\mathsf{PStk}_k}(\Spec A,\Spec B)
      \simeq\Hom_{\mathsf{CAlg}_k}(B,A).
\]
Each $A\to R$ goes to the composite $B\to A\to R$. This reversal of arrows gives an equivalence $\mathsf{CAlg}_k^{\mathrm{op}}\simeq\mathsf{Aff}_k$. An equation functor is thus a presheaf of sets on $\mathsf{Aff}_k$. The notation $\mathsf{PStk}_k$ reflects our view of these functors as set-valued prestacks.

### All the affines mapping to a functor {#density}

An arbitrary equation functor $X$ need not have a universal solution. We can still use all its solutions together. By Yoneda,
\[
    X(R)\simeq\Hom_{\mathsf{PStk}_k}(\Spec R,X).
\]
The map $\widetilde x$ corresponding to $x$ sends $a\colon R\to T$ to $X(a)(x)$. If $\varphi\colon R\to S$ takes $x$ to $y$, then
\[
    \widetilde y=\widetilde x\circ\Spec(\varphi).
\]

{{< definition id="def-elements" title="The category of elements" >}}
For a functor $F\colon\mathcal C\to\mathsf{Set}$, the **category of elements** $\operatorname{El}(F)$ has objects $(c,x)$ with $x\in F(c)$. A morphism $(c,x)\to(d,y)$ is an arrow $f\colon c\to d$ satisfying $F(f)(x)=y$. Identities and composition are those of $\mathcal C$. This is the Grothendieck construction for a set-valued functor.
{{< /definition >}}

Here the arrows of $\operatorname{El}(X)$ follow the ring maps. To pass to affine schemes we reverse them once.[^variance]

{{< theorem id="thm-density" title="Density of the Yoneda embedding" >}}
The maps $\widetilde x\colon\Spec R\to X$ together induce a natural isomorphism
\[
    \operatorname*{colim}_{(R,x)\in\operatorname{El}(X)^{\mathrm{op}}}
        \Spec R\xrightarrow{\sim}X.
\]
We take this colimit in the category of equation functors.
{{< /theorem >}}

{{< proof >}}
Evaluate at a test ring $T$. On the left a representative is a pair $(x,a\colon R\to T)$. Its image on the right is $z=X(a)(x)$. The map $a$ itself is a morphism from $(R,x)$ to $(T,z)$, so the colimit identifies $(x,a)$ with $(z,\mathrm{id}_T)$. Thus $z\mapsto[(z,\mathrm{id}_T)]$ is an inverse.
{{< /proof >}}

Each point in this colimit comes with a ring $R$. We can do linear algebra on every $\Spec R$. Can we put all that linear algebra together too? We will return to the question of recovering solutions over $R$ from solutions over $S$ in [the section on local solutions](#stacks).

## Quasi-coherent modules on an equation functor {#quasi-coherent-modules}

Given a quasi-coherent sheaf $M$ on a scheme $X$ and a point $x\colon\Spec R\to X$, the pullback $x^\ast M$ gives an $R$-module $M_x$. If $x$ becomes $y$ along $R\to S$, we expect $M_y$ to be $M_x\otimes_R S$. For a general equation functor we can start with these data.

### Semilinear maps and base change {#base-change}

{{< definition id="def-module" title="Modules on an equation functor" >}}
A **module** $M$ on $X$ assigns an $R$-module $M_x$ to each $(R,x)\in\operatorname{El}(X)$ and a semilinear map to each $\varphi\colon(R,x)\to(S,y)$. This is an additive map $M_\varphi\colon M_x\to M_y$ satisfying
\[
    M_\varphi(rm)=\varphi(r)M_\varphi(m).
\]
We require $M_{\mathrm{id}}=\mathrm{id}$ and $M_{\psi\circ\varphi}=M_\psi\circ M_\varphi$. A morphism $\eta\colon M\to N$ is a family of $R$-linear maps $\eta_x\colon M_x\to N_x$ satisfying $\eta_y M_\varphi=N_\varphi\eta_x$. Write $\mathsf{Mod}(X)$ for the resulting category.
{{< /definition >}}

To compare the two modules, first put them over the same ring. Semilinearity lets us extend $M_\varphi$ uniquely to the $S$-linear map
\[
    \theta_\varphi\colon M_x\otimes_R S\longrightarrow M_y,
    \qquad m\otimes s\longmapsto sM_\varphi(m).
\]

{{< definition id="def-qcoh" title="Quasi-coherent modules" >}}
A module $M$ is **quasi-coherent** if $\theta_\varphi$ is an isomorphism for every morphism $\varphi$ of $\operatorname{El}(X)$. These modules form the full subcategory $\mathsf{QCoh}(X)$.
{{< /definition >}}

Should we change rings twice along $R\to S\to T$ or once along $R\to T$? Under the canonical isomorphism $(M_x\otimes_R S)\otimes_S T\simeq M_x\otimes_R T$, the two maps agree. Evaluating on $m\otimes1\otimes1$ reduces this to $M_{\psi\circ\varphi}=M_\psi M_\varphi$.

{{< proposition id="prop-affine-module" title="Quasi-coherent modules on an affine scheme" >}}
Evaluation at the universal point $\mathrm{id}_A\in(\Spec A)(A)$ gives an equivalence
\[
    \mathsf{QCoh}(\Spec A)\xrightarrow{\sim}\mathsf{Mod}_A.
\]
{{< /proposition >}}

{{< proof >}}
Every $R$-point $x$ is a map $A\to R$. Quasi-coherence gives $M_x\simeq M_{\mathrm{id}_A}\otimes_A R$. Conversely, given an $A$-module $N$, put $N\otimes_A R$ at $x$ and use $n\otimes r\mapsto n\otimes\varphi(r)$ along $\varphi\colon R\to S$. These constructions are inverse up to natural isomorphism. A morphism is likewise determined by its value at $\mathrm{id}_A$.
{{< /proof >}}

For general $X$ we can collect the modules and their base-change isomorphisms into a single formula,
\[
    \mathsf{QCoh}(X)\simeq
      \lim_{(R,x)\in\operatorname{El}(X)}\mathsf{Mod}_R.
\]
Here and below, limits of categories are **pseudolimits**. An object includes both the modules $M_x$ and the coherent isomorphisms $M_x\otimes_R S\simeq M_y$. Extension of scalars goes in the direction of the ring map $R\to S$, which is why the $\mathrm{op}$ in {{< thmref "thm-density" >}} has disappeared.[^limit]

### The structure module, pullback and sections {#pullback}

The simplest example assigns $R$ itself to each $x\in X(R)$ and $\varphi$ to each map $\varphi$. This gives the **structure module** $\mathcal O_X$. It is quasi-coherent since $R\otimes_R S\simeq S$. Multiplication and the unit are compatible with ring maps as well. The tensor product of two quasi-coherent modules is given pointwise by
\[
    (M\otimes_{\mathcal O_X}N)_x=M_x\otimes_R N_x.
\]
It is again quasi-coherent because tensor products commute with base change. The tensor unit is $\mathcal O_X$.

For $f\colon Y\to X$, the **pullback** of a module along $f$ is given at $y\in Y(R)$ by
\[
    (f^\ast M)_y=M_{f_R(y)}.
\]
Use the corresponding semilinear maps of $M$. Thus pullback preserves quasi-coherence, giving $f^\ast\colon\mathsf{QCoh}(X)\to\mathsf{QCoh}(Y)$. For $\Spec B\to\Spec A$ it becomes $-\otimes_A B$ under {{< thmref "prop-affine-module" >}}. In particular, pullback along $x\colon\Spec R\to X$ recovers $M_x$.

A **global section** is a module map $\mathcal O_X\to M$. Taking the image of $1$ at every point gives a family $m_x\in M_x$ with $M_\varphi(m_x)=m_y$. Conversely, any such family gives a section. We write $\Gamma(X,M)$ for the module of global sections.

## Quasi-coherent modules on $BG$ {#bg}

We have just written $\mathsf{QCoh}(X)$ as a limit of module categories over the points of $X$. If we already have a presentation of $X$ as a colimit, can we compute along that diagram instead?

### Geometric realisation of the nerve {#cech-nerve}

Take $k=\mathbb Z$ and write $\ast=\Spec\mathbb Z$. In this section we view sets as discrete groupoids and allow prestacks to take values in groupoids. Given a group $G$, use its multiplication and identity to form a simplicial object $B_\bullet G$. Put
\[
    B_nG=G^{\times n},\qquad B_0G=\ast.
\]
Here $G^{\times n}$ denotes the constant prestack, the coproduct of copies of $\ast$ indexed by the set $G^{\times n}$. Write an $n$-simplex as $(g_1,\ldots,g_n)$. The outer faces drop the first or last entry, the inner faces replace two consecutive entries $g_i,g_{i+1}$ by $g_{i+1}g_i$, and degeneracies insert the identity.

We define $BG$ to be the geometric realisation of this nerve,
\[
    BG\coloneqq |B_\bullet G|
      =\operatorname*{colim}_{[n]\in\Delta^{\mathrm{op}}}
          G^{\times n}.
\]
What is this 2-colimit, computed pointwise in groupoids? Degree zero gives a single object. Each $g$ in degree one gives an automorphism of that object. In degree two the simplex $(g,h)$ has edges $g,h,hg$, prescribing that $g$ followed by $h$ is $hg$. The degenerate edge gives the identity. We obtain the one-object groupoid with automorphism group $G$.

Now consider the map $\ast\to BG$ from degree zero. The fibre product of two copies of $\ast$ over $BG$ parametrises isomorphisms from that object to itself, so $\ast\times_{BG}\ast\simeq G$. With $n+1$ copies we choose $n$ composable isomorphisms. Forgetting an intermediate object composes the adjacent arrows. Thus the very diagram $B_\bullet G$ defining $BG$ is the Čech nerve of $\ast\to BG$.

### A limit of functor categories {#representations}

For a groupoid-valued $X$ we still put an $R$-module at each $x\in X(R)$. Now an arrow from $(R,x)$ to $(S,y)$ includes a choice of isomorphism $X(\varphi)(x)\simeq y$ over the ring map $\varphi\colon R\to S$. In particular, automorphisms of a point act on its module. The base-change isomorphisms must still respect composition.

By this definition $\mathsf{QCoh}$ is the right Kan extension of $R\mapsto\mathsf{Mod}_R$ along $\Spec^{\mathrm{op}}$, the opposite of the Yoneda embedding. On prestacks it takes colimits to limits. A module on each copy of $\ast$ is an abelian group, so in degree $n$ we just give a family of abelian groups indexed by $G^{\times n}$. Thus
\[
    \mathsf{QCoh}(BG)\simeq
       \lim_{[n]\in\Delta}\Fun(G^{\times n},\mathsf{Ab}).
\]
The functors in the diagram are given by precomposition with the face and degeneracy maps of the nerve.

{{< proof title="Why this colimit suffices" >}}
Let $\mathcal M(R)$ be the groupoid of $R$-modules and their isomorphisms. Extension of scalars makes $\mathcal M$ a groupoid-valued prestack. By definition a quasi-coherent module on $X$ amounts to a map $X\to\mathcal M$. If $X\simeq\operatorname{colim}_i X_i$, the universal property of the colimit identifies such maps with compatible maps $X_i\to\mathcal M$.

What about module maps that need not be invertible? Replace $\mathcal M(R)$ by the groupoid whose objects are $R$-linear maps and whose arrows are commutative squares with invertible vertical sides. The same argument now accounts for all module maps. Applying it to composable pairs accounts for composition as well. We get an equivalence of categories
\[
    \mathsf{QCoh}(X)\simeq\lim_i\mathsf{QCoh}(X_i).
\]
{{< /proof >}}

Can we write this limit as a single functor category? Every functor category has the same target $\mathsf{Ab}$. Only the source varies. The colimit of the sources is the one-object groupoid we just constructed, so
\[
    \lim_{[n]\in\Delta}\Fun(G^{\times n},\mathsf{Ab})
        \simeq\Fun(BG,\mathsf{Ab}).
\]

Finally, a functor $BG\to\mathsf{Ab}$ sends the unique object to an abelian group $M$ and each arrow $g$ to an automorphism $\rho(g)$. A $2$-simplex $(g,h)$ in the nerve has edges $g,h,hg$. Preservation of composition reads
\[
    \rho(h)\circ\rho(g)=\rho(hg).
\]
Preservation of the identity gives $\rho(1)=\mathrm{id}_M$. This is a representation of $G$ on $M$. Natural transformations are precisely $G$-equivariant homomorphisms.

{{< proposition id="prop-bg" title="Quasi-coherent modules and representations" >}}
For any discrete group $G$ there are equivalences of categories
\[
    \begin{gathered}
    \mathsf{QCoh}(BG)\\
      \simeq\lim_{[n]\in\Delta}
         \Fun(G^{\times n},\mathsf{Ab})\\
      \simeq\Fun(BG,\mathsf{Ab})\\
      \simeq\mathsf{Rep}_{\mathbb Z}(G).
    \end{gathered}
\]
We allow arbitrary abelian groups as the underlying groups of representations. Over $\Spec k$ the same calculation replaces $\mathsf{Ab}$ by $\mathsf{Mod}_k$.
{{< /proposition >}}

For example, take $G=C_2=\{1,\sigma\}$ and send the unique object to $\mathbb Z$. Since $\sigma^2=1$, we can take either $\rho(\sigma)=+1$ or $\rho(\sigma)=-1$.

{{< equations-figure "action" >}}

Under {{< thmref "prop-bg" >}} the structure module corresponds to $\mathbb Z$ with the trivial action. A global section is a natural transformation from this constant functor to $M$. If $1$ maps to $m$, naturality asks precisely that $\rho(g)m=m$ for every $g\in G$. Thus $\Gamma(BG,M)\simeq M^G$. For the trivial representation all integers are sections. For the sign representation the condition becomes $-m=m$, leaving only the zero section.

## Stacks and local solutions {#stacks}

Return to an arbitrary base ring $k$ and a set-valued equation functor $X$. Our opening question about recovering solutions over $R$ from solutions over $S$ is still open. The colimit describing $X$ in {{< thmref "thm-density" >}} used all its points. To write down that diagram we would have to know the solutions over every test ring, including the very set $X(R)$ we want to find. Can we choose just a few maps $R\to S_i$ and solve over the $S_i$ first?

### Zariski localisation and covering sieves {#zariski}

Suppose $f_1,\ldots,f_n\in R$ generate the unit ideal. The basic opens $D(f_i)=\Spec R_{f_i}$ cover $\Spec R$. Choose a solution $x_i$ over each $R_{f_i}$. If these all come from a single $x\in X(R)$, we must get the same answer whether we invert $f_i$ or $f_j$ first. Since
\[
    R_{f_i}\otimes_R R_{f_j}\simeq R_{f_if_j},
\]
we compare the images of $x_i$ and $x_j$ in $X(R_{f_if_j})$. The compatible families form the equaliser on the right in
\[
    X(R)\longrightarrow
    \operatorname{Eq}\bigl(
    \prod_i X(R_{f_i})\rightrightarrows
    \prod_{i,j}X(R_{f_if_j})\bigr).
\]
In component $(i,j)$ the two arrows restrict the $i$th and $j$th solutions respectively. **Descent** for this cover means that the displayed map is bijective. Every compatible family comes from a unique global solution.

Which test maps $R\to S$ factor through some member of the cover? By the universal property of localisation, precisely those for which at least one $f_i$ becomes a unit in $S$. This property persists under any further map $S\to T$.

{{< definition id="def-sieve" title="Sieves and the Zariski topology" >}}
A **sieve** on $\Spec R$ is a subfunctor $\mathcal U\hookrightarrow\Spec R$. It selects maps in each $\Hom_{\mathsf{CAlg}_k}(R,S)$ and is closed under postcomposition. The sieve generated by a family $R\to S_i$ consists of the maps factoring through some $S_i$.

A **Zariski covering sieve** is one containing the sieve generated by a finite basic open cover. These covering sieves define the Zariski topology on $\mathsf{Aff}_k$.
{{< /definition >}}

Finite families suffice because an expression for $1$ as a linear combination uses only finitely many generators. We allow the empty cover, which covers only $\Spec 0$.

Does a covering sieve already contain every map? Take the cover of $\Spec\mathbb Z$ given by $2$ and $3$. We have $3-2=1$, yet the identity of $\mathbb Z$ factors through neither $\mathbb Z[1/2]$ nor $\mathbb Z[1/3]$. There is still a gluing problem to solve.

### Faithfully flat base change {#faithfully-flat}

Now take just one ring map $R\to S$. With only one piece, where is the overlap? Take its fibre product with itself. The corresponding ring is $S\otimes_R S$, and we have two maps
\[
    p_1,p_2\colon S\rightrightarrows S\otimes_R S,
    \qquad p_1(s)=s\otimes1,\quad p_2(s)=1\otimes s.
\]
If $x\in X(S)$ comes from $X(R)$, then $X(p_1)(x)=X(p_2)(x)$ because $p_1$ and $p_2$ agree on $R$. For a localisation the two maps already agree on all of $S$. What happens for $\mathbb R\to\mathbb C$?

{{< example id="ex-conjugation" title="Complex conjugation on the overlap" >}}
Write the ring of functions on the overlap as
\[
    \mathbb C\otimes_{\mathbb R}\mathbb C
       \xrightarrow{\sim}\mathbb C\times\mathbb C,
    \qquad z\otimes w\longmapsto(zw,z\bar w).
\]
To see this, write the second copy of $\mathbb C$ as $\mathbb R[T]/(T^2+1)$. Over the first copy, evaluate $T$ at $i$ and $-i$. We obtain
\[
    p_1(z)=(z,z),\qquad p_2(z)=(z,\bar z).
\]
Comparing the two coordinates of a point of our curve recovers the conjugation test. Now take the equation $z^2+1=0$. The two images of the solution $i$ are $(i,i)$ and $(i,-i)$. Neither $i$ nor its conjugate $-i$ descends to the reals.
{{< /example >}}

Conversely, when is compatibility enough? Even for a single unconstrained variable, one localisation $R\to R_f$ can fail us. The element $1/2$ in $\mathbb Z[1/2]$ passes the test on the self-overlap. The trouble is that $D(2)$ misses part of $\Spec\mathbb Z$.

{{< definition id="def-fpqc" title="Faithful flatness and the fpqc topology" >}}
A ring map $R\to S$ is **faithfully flat** if extension of scalars
\[
    -\otimes_R S\colon\mathsf{Mod}_R\to\mathsf{Mod}_S
\]
is exact and faithful. Equivalently, the corresponding map of affine schemes is flat and surjective.

An **fpqc covering sieve** contains the sieve generated by a finite family $(R\to S_i)_{i\in I}$ for which $R\to\prod_i S_i$ is faithfully flat. These sieves define the fpqc topology on $\mathsf{Aff}_k$. The empty product is the zero ring.
{{< /definition >}}

For a finite family the condition says that each $R\to S_i$ is flat and that the maps $\Spec S_i\to\Spec R$ are jointly surjective. In particular, every Zariski cover is an fpqc cover.[^fpqc] Descent for the family reads
\[
    X(R)\xrightarrow{\sim}
    \operatorname{Eq}\bigl(
      \prod_i X(S_i)\rightrightarrows
      \prod_{i,j}X(S_i\otimes_R S_j)\bigr).
\]
Even with a single member we still have the pair of arrows $X(S)\rightrightarrows X(S\otimes_R S)$.

### $\tau$-stacks and equations for a topology {#tau-equations}

Let $\tau$ be a Grothendieck topology on $\mathsf{Aff}_k$. For a covering sieve $\mathcal U$ on $\Spec R$, a natural transformation $\mathcal U\to X$ picks a solution $x_a\in X(S)$ for every map $a\colon R\to S$ in the sieve. Naturality says that $x_{\varphi a}=X(\varphi)(x_a)$ for every $\varphi\colon S\to T$. This is a compatible family of solutions on the sieve.

{{< definition id="def-stack" title="Set-valued stacks" >}}
An equation functor $X$ is a **$\tau$-stack** if for every $R$ and every $\tau$-covering sieve $\mathcal U\hookrightarrow\Spec R$ the restriction map
\[
    X(R)\simeq\Hom(\Spec R,X)
        \longrightarrow\Hom(\mathcal U,X)
\]
is bijective. Both $\Hom$ sets are taken in $\mathsf{PStk}_k$.
{{< /definition >}}

For sets this is the usual sheaf condition. In the language of equations we might call a $\tau$-stack an “equation for the topology $\tau$”. The topology tells us which covers we may use. Descent says that compatible local solutions glue uniquely. Whether we can find any local solutions still depends on the equation.

{{< proof title="From covering families to sieves" >}}
Take a sieve generated by a family $R\to S_i$ and a compatible family $x_i$. For $R\to T$ factoring through $S_i$, use the image of $x_i$ in $X(T)$. A second factorisation through $S_j$ gives, together with the first, a map $S_i\otimes_R S_j\to T$. Compatibility gives the same answer, including when $i=j$. This defines the natural transformation on the generated sieve.

For a larger sieve containing this one, glue over the generating family first. On any $R\to T$ in the larger sieve compare the restriction of the resulting global solution with the prescribed solution. They agree on the base-changed cover $T\to T\otimes_R S_i$, hence on $T$ by uniqueness. Thus for either topology above it suffices to check the indicated covering families.
{{< /proof >}}

What if we remember only that a solution exists? On $\mathbb R$-algebras let $P(S)$ be a singleton if $z^2+1=0$ has a solution in $S$, and empty otherwise. This too is an equation functor. The unique element of $P(\mathbb C)$ has equal images on the overlap, yet $P(\mathbb R)$ is empty. We have forgotten the distinction between $i$ and $-i$ that we used in {{< thmref "ex-conjugation" >}}. This functor fails fpqc descent.

{{< proposition id="prop-affine-descent" title="Descent for affine schemes" >}}
Every affine scheme $\Spec A$ satisfies fpqc descent and hence Zariski descent.
{{< /proposition >}}

{{< proof >}}
First take a single faithfully flat map $R\to S$. We use the equaliser of rings
\[
    R\longrightarrow S\rightrightarrows S\otimes_R S.
\]
Why is this an equaliser? For any $R$-module $M$ consider
\[
    0\longrightarrow M\longrightarrow M\otimes_R S
       \xrightarrow{d} M\otimes_R S\otimes_R S,
\]
The first map sends $m$ to $m\otimes1$, and $d(m\otimes s)=m\otimes s\otimes1-m\otimes1\otimes s$. By faithful flatness we may test exactness after tensoring on the right with one more copy of $S$. Multiplying the last two factors now gives a left inverse to the first nonzero map. For $\sum m_i\otimes s_i\otimes t_i$ in the kernel of $d\otimes\mathrm{id}$, multiply the last two factors on both sides of the kernel identity. We get
\[
    \sum_i m_i\otimes s_i\otimes t_i
       =\sum_i m_i\otimes1\otimes s_it_i.
\]
The right side lies in the image. Taking $M=R$ gives the asserted equaliser. A map $A\to S$ equalised by the two arrows therefore factors uniquely through $R$.

For a finite family put $S=\prod_i S_i$. We use
\[
    \begin{gathered}
    \Hom(A,S)\simeq\prod_i\Hom(A,S_i),\\
    S\otimes_R S\simeq\prod_{i,j}(S_i\otimes_R S_j).
    \end{gathered}
\]
These reduce the family to the single faithfully flat map. The empty cover works as well, since $\Hom(A,0)$ is a singleton.
{{< /proof >}}

In passing from a family to a single ring we used that $\Spec A$ takes finite products of rings to products of sets. For a general equation functor this property needs to be checked.

## Descent for modules and isomorphisms on overlaps {#module-descent}

What becomes of the equaliser when we pass from solutions to modules? Take a faithfully flat map $R\to S$. Earlier we started with $x\in X(S)$. Now we start with an $S$-module $N$. On the overlap $B=S\otimes_R S$ we again have $p_1,p_2\colon S\to B$. If $N=M\otimes_R S$, both pullbacks are canonically isomorphic to $M\otimes_R B$. To work backwards from $N$ we need to be given this identification as well.

{{< definition id="def-descent-datum" title="Descent data for modules" >}}
A descent datum consists of an $S$-module $N$ and a $B$-linear isomorphism
\[
    \alpha\colon N\otimes_{S,p_1} B
       \xrightarrow{\sim}N\otimes_{S,p_2} B
\]
subject to the following condition. Write $C=S\otimes_R S\otimes_R S$ and let $p_{ij}\colon B\to C$ put the two factors in positions $i,j$, filling the remaining position with $1$. On the triple overlap we require the **cocycle condition**
\[
    p_{23}^\ast\alpha\circ p_{12}^\ast\alpha
       =p_{13}^\ast\alpha.
\]
Morphisms are $S$-linear maps compatible with the isomorphisms. Write $\operatorname{Desc}(S/R)$ for this category.
{{< /definition >}}

Why has a triple overlap appeared? For two equal elements there is no choice of how to identify them. Between two isomorphic modules there can be many isomorphisms. Going from the first copy to the third via the second must give the same isomorphism as going directly.

{{< theorem id="thm-module-descent" title="Faithfully flat descent for modules" >}}
If $R\to S$ is faithfully flat, extension of scalars with its canonical descent isomorphism gives an equivalence
\[
    \mathsf{Mod}_R\xrightarrow{\sim}\operatorname{Desc}(S/R).
\]
Its inverse sends $(N,\alpha)$ to the $R$-module
\[
    M=\{n\in N\mid\alpha(n\otimes1)=n\otimes1\}.
\]
The two occurrences of $n\otimes1$ belong to $p_1^\ast N$ and $p_2^\ast N$, respectively.
{{< /theorem >}}

The equality resembles our test for solutions. Send the same element to the overlap twice. This time we first use $\alpha$ to put the two images in the same module, and only then ask whether they are equal.[^descent]

{{< proof title="Recovering the module from the cocycle" >}}
If we start with $N=M_0\otimes_R S$, the elements satisfying the equality recover $M_0$ by the exactness proved for arbitrary modules in {{< thmref "prop-affine-descent" >}}.

Conversely, start with $(N,\alpha)$. Identify $p_2^\ast N$ with $N\otimes_R S$ by $n\otimes(s\otimes t)\mapsto tn\otimes s$. Put
\[
    \delta(n)=\alpha(n\otimes1),\qquad
    \iota(n)=n\otimes1.
\]
Then $M=\ker(\delta-\iota)$ and $\delta(sn)=(1\otimes s)\delta(n)$. Pull $\alpha$ back along the diagonal. The cocycle condition makes this automorphism idempotent, hence the identity. In formulas, $\mu\delta=\mathrm{id}_N$ for $\mu(n\otimes s)=sn$.

It remains to see why $\delta(n)$ lands in $M\otimes_R S$. Write $\delta(n)=\sum_j n_j\otimes s_j$. On the triple overlap, going via the second copy gives $\sum_j\delta(n_j)\otimes s_j$. Going directly to the third gives $\sum_j n_j\otimes1\otimes s_j$. Thus
\[
    (\delta\otimes\mathrm{id}_S)\delta(n)
       =(\iota\otimes\mathrm{id}_S)\delta(n).
\]
Flatness of $S$ preserves the kernel, so $\delta(n)\in M\otimes_R S$. For $m\in M$ we also have $\delta(sm)=m\otimes s$. It follows that
\[
    M\otimes_R S\longrightarrow N,\qquad
    m\otimes s\longmapsto sm
\]
is inverse to $\delta$. The same identity shows that the isomorphism carries the canonical descent datum to $\alpha$. Compatible maps preserve the kernel, so the constructions are inverse on morphisms as well.
{{< /proof >}}

For a finite covering family $R\to S_i$, take modules $N_i$ on the pieces, isomorphisms over $S_i\otimes_R S_j$ and the cocycle condition over $S_i\otimes_R S_j\otimes_R S_\ell$. Put $S=\prod_i S_i$. Since $\mathsf{Mod}_S\simeq\prod_i\mathsf{Mod}_{S_i}$, these data amount to a single pair $(N,\alpha)$ as above.

{{< corollary id="cor-sieve" title="Quasi-coherent modules on a covering sieve" >}}
For any fpqc covering sieve $\mathcal U\hookrightarrow\Spec R$, restriction gives equivalences
\[
    \mathsf{Mod}_R\simeq\mathsf{QCoh}(\mathcal U)
       \simeq\lim_{(S,u)\in\operatorname{El}(\mathcal U)}
                    \mathsf{Mod}_S.
\]
This applies in particular to Zariski covering sieves.
{{< /corollary >}}

{{< proof >}}
Choose an fpqc covering family $R\to S_i$ in the sieve. A quasi-coherent module on the sieve gives modules $N_i$ there. The two routes to an overlap identify the pullbacks of both modules with the module at that overlap. These identifications supply the descent isomorphisms, and compatibility with composition gives the cocycle condition. Apply {{< thmref "thm-module-descent" >}} to recover an $R$-module $M$.

For any $u\colon R\to T$ in the sieve we now have compatible isomorphisms between the prescribed module and $M\otimes_R T$ over the cover $T\to T\otimes_R S_i$. Descent for morphisms gives a unique isomorphism over $T$. Uniqueness makes these isomorphisms compatible with $T\to T'$. The same argument applies to maps of modules.
{{< /proof >}}

Thus for a point $x\in X(R)$ of any equation functor, we may first pass to the points $x_i$ on a cover and then recover $M_x$ from the modules $M_{x_i}$ and their descent data. This uses descent for modules. Descent for $X$ itself is a separate question.

## Line bundles on the projective line {#projective-line}

### Quotient lines and two affine charts {#quotient-lines}

What is an $R$-point of $\mathbb P^1_k$? We are used to writing a pair of homogeneous coordinates. Over a general ring the line in which those coordinates live need not have a global basis.

With the quotient line convention, an $R$-point $x$ is an isomorphism class of pairs
\[
    (L,q),\qquad q\colon R^2\twoheadrightarrow L,
\]
where $L$ is an invertible $R$-module, a finitely generated projective module locally of rank one. An isomorphism $\lambda\colon L\to L'$ must satisfy $\lambda q=q'$. Since $q$ is surjective, such an isomorphism is unique if it exists. Along $R\to S$ the point becomes $(L\otimes_R S,q\otimes_R S)$.[^projective]

Write $s_0=q(1,0)$ and $s_1=q(0,1)$. Whenever $s_0$ generates $L$ it is a basis, and we can write $s_1=t s_0$ uniquely. Conversely, each $t\in R$ gives a quotient line with coordinates $1,t$. Repeating this with $s_1$ gives the two standard affine charts
\[
    U_0=\Spec k[t],\qquad U_\infty=\Spec k[u].
\]
On the second chart $s_0=u s_1$. On the overlap both sections are bases, so $u=t^{-1}$ and the overlap is $\Spec k[t,t^{-1}]$.

An $R$-point need not lie in either chart. Over $R=\mathbb Z$ take the quotient $\mathbb Z^2\to\mathbb Z$ with coordinates $2,3$. Together they generate $\mathbb Z$, but neither is a basis. How do we pull the modules on the charts back to this point? We meet our earlier cover $D(2),D(3)$ again.

{{< example id="ex-charts" title="Modules on the two charts" >}}
A quasi-coherent module on $\mathbb P^1_k$ amounts to a $k[t]$-module $N_0$, a $k[u]$-module $N_\infty$ and an isomorphism
\[
    \beta\colon N_0\otimes_{k[t]}D
       \xrightarrow{\sim}N_\infty\otimes_{k[u]}D,
    \qquad D=k[t,t^{-1}],
\]
where $u$ maps to $t^{-1}$. Use $\beta^{-1}$ in the other direction and the identity on each chart. In any triple of charts at least one repeats, so the cocycle condition is automatic. Morphisms are pairs of module maps respecting the identification.
{{< /example >}}

Indeed, for any $x\colon\Spec R\to\mathbb P^1_k$, the sections $s_0,s_1$ generate $L$ together. The opens where each is a basis therefore cover $\Spec R$. Refine to a finite basic open cover, pull back $N_0,N_\infty$ on the pieces and glue using $\beta$. This recovers $M_x$ by {{< thmref "cor-sieve" >}}. Uniqueness in descent for isomorphisms identifies the results of different refinements canonically and ensures compatibility with base change.

### Twisting sheaves and global sections {#twisting-sheaves}

Taking $L$ itself at the point $x=[L,q]$ defines $\mathcal O(1)$. Thus for any integer $n$ we put
\[
    \mathcal O(n)_x=L^{\otimes n}.
\]
Here $L^{\otimes0}=R$, and for $n\lt0$ we use $(L^\vee)^{\otimes(-n)}$. Since $L$ is invertible, duality too commutes with base change. Hence
\[
    L^{\otimes n}\otimes_R S
       \simeq(L\otimes_R S)^{\otimes n}.
\]
These isomorphisms respect composition, giving quasi-coherence.

Use the $n$th tensor powers of $s_0,s_1$ as bases $e_0,e_\infty$ on the two charts. Then $N_0=k[t]e_0$ and $N_\infty=k[u]e_\infty$. The relation $s_1=t s_0$ gives $e_\infty=t^n e_0$. The map $\beta$ in {{< thmref "ex-charts" >}} expresses the first basis in terms of the second, so the exponent changes sign,
\[
    \beta_n\colon D e_0\xrightarrow{\sim}D e_\infty,
    \qquad e_0\longmapsto t^{-n}e_\infty.
\]

A global section is given by $a(t)e_0$ and $b(u)e_\infty$ agreeing on the overlap. Express both in the basis $e_0$ to get
\[
    a(t)=t^n b(t^{-1}).
\]
On the left only nonnegative powers occur. On the right all exponents are at most $n$. Which powers occur on both sides?

{{< equations-figure "powers" >}}

Each common power $t^j$ gives the compatible pair $t^j e_0$ and $u^{n-j}e_\infty$. We obtain
\[
    \Gamma(\mathbb P^1_k,\mathcal O(n))\simeq
    \begin{cases}
       k^{n+1} & n\geq0,\\
       0 & n\lt0.
    \end{cases}
\]
For $n=-2$ the two sides have no power in common and together miss just $t^{-1}$. Asking which sections on the overlap fail to be differences of local sections brings us to the opening question of [Sheaf Cohomology as Sheafification](/en/notes/sheaf-cohomology-as-sheafification/#twisting-sheaf).[^sections]

[^curve]: Adding $O$ gives an elliptic curve $E$. Its [Mordell–Weil group](https://www.lmfdb.org/EllipticCurve/Q/32/a/3) is $E(\mathbb Q)\simeq(\mathbb Z/2)^2$. Removing $O$ leaves the three points shown. For the picture we can take $E(\mathbb C)\simeq\mathbb C/(\mathbb Z+i\mathbb Z)$ with conjugation induced by $z\mapsto\bar z$. The fixed points satisfy $2\operatorname{Im}z\in\mathbb Z$, giving two circles. The fundamental domain has been shifted to place $O$ in the interior. See also the [preface to Algebraic Geometry, A Functor-of-Points Viewpoint](/papers/notes/AG.pdf#page=7).

[^variance]: The [convention following Definition 1.1.8 in the lecture notes](/papers/notes/AG.pdf#page=19) starts from the presheaf on affines. Its $\operatorname{El}(X)$ is our $\operatorname{El}(X)^{\mathrm{op}}$.

[^fpqc]: See the Stacks Project, [Lemma 34.9.2](https://stacks.math.columbia.edu/tag/022A) and [Lemma 7.48.1](https://stacks.math.columbia.edu/tag/00ZB).

[^limit]: See [Definition 3.1.9 in the lecture notes](/papers/notes/AG.pdf#page=107).

[^descent]: For a single faithfully flat map see the Stacks Project, [Proposition 35.3.9](https://stacks.math.columbia.edu/tag/023F). For general fpqc covers see [Proposition 35.5.2](https://stacks.math.columbia.edu/tag/023R).

[^projective]: See the Stacks Project, [Lemma 27.13.1](https://stacks.math.columbia.edu/tag/01ND) and [Remark 3.4.7 in the lecture notes](/papers/notes/AG.pdf#page=124).

[^sections]: For twists on projective space over any base ring see the Stacks Project, [Lemma 30.8.1](https://stacks.math.columbia.edu/tag/01XT).
