---
title: "The Circle in the Trace"
slug: the-circle-in-the-trace
date: 2026-12-25T00:00:00+08:00
lastmod: 2026-12-25T00:00:00+08:00
isCJKLanguage: false
math: true
traceSeries: true
draft: false
description: "Can we recover the circle acting on dimension from the operation of taking dimension itself? Start with two intervals, then pass to oriented bordisms and the universal dimension in Gestalten."
tags:
  - Categorical Trace
  - Gestalten
  - Dualisable Objects
  - Topological Hochschild Homology
categories:
  - Mathematics
ShowToc: true
TocOpen: false
comments: true
---

<nav class="trace-path" aria-label="Series">
  <a href="/en/notes/from-the-trace/">Starting from the Trace in Linear Algebra</a> <span>Gestalten and traces · I</span>
</nav>

In the [opening note](/en/notes/from-trace-to-thh/) we took the trace of an identity twice, with quite different results. In the category of spans of anima we computed the dimension of a space $X$. In the category of presentable stable categories we took the dimension of the category of right modules over an associative ring spectrum $A$ and evaluated the resulting functor on the sphere spectrum. Here are the two calculations side by side.
$$
\begin{aligned}
 \dim_{\mathsf{Span}(\mathsf{An})}(X)
    &\simeq X\times_{X\times X}X\simeq X^{S^1},\\
 \dim_{\mathrm{Pr}^L_{\mathrm{st}}}(\mathrm{Mod}_A)(\mathbb S)
    &\simeq A\otimes_{A\otimes_{\mathbb S}A^{\mathrm{op}}}A
    \simeq\mathrm{THH}(A).
\end{aligned}
$$
The circle in the first line is right there in the exponent. To rotate a free loop we just shift its parameter. The second line also carries a circle action. In the opening note we saw it in the cyclic bar construction by arranging the multiplications in $A$ around a circle.

Both traces use the same formula. Suppose we are given only a symmetric monoidal $\infty$-category $\mathcal M$ and a dualisable object $Y$ in it. Can we find a circle action on $\dim_{\mathcal M}(Y)$ using just coevaluation and evaluation? If so, when we put $\mathrm{Mod}_A$ back in, do we recover the action on the cyclic bar construction?

## Two copies of the diagonal {#the-diagonal}

Look again at the [calculation with spans](/en/notes/from-trace-to-thh/#trace-in-spans). The diagonal $\Delta\colon X\to X\times X$ occurs twice, first as the right leg of coevaluation and then as the left leg of evaluation.
$$
 *\longleftarrow X\xrightarrow{\ \Delta\ }X\times X
 \xleftarrow{\ \Delta\ }X\longrightarrow *.
$$
In sets, pulling back the two middle arrows gives just $X$. In anima, identifying $(x,x)$ with $(y,y)$ involves a path from $x$ to $y$ in each coordinate. Follow one path out and the other back and we have made a loop.

To see how the paths fit together, write each copy of the diagonal in a different form. Put $I=[0,1]$. Sending $x$ to the constant path at $x$ gives the factorisation
$$
 X\xrightarrow[\sim]{\ c\ }X^I
 \xrightarrow{\ (\mathrm{ev}_0,\mathrm{ev}_1)\ }X\times X.
$$
The first arrow is an equivalence since the interval is contractible. For example, $\gamma$ contracts to its starting point by $\gamma_s(t)=\gamma((1-s)t)$. The endpoint moves in the process. The inclusion $c$ of constant paths followed by evaluation at both endpoints is exactly $\Delta$. So the inclusion gives an equivalence over $X\times X$. We never had to contract a path relative to its endpoints.

Take a second interval $J$. Join $1_I$ to $0_J$ for now, leaving $0_I$ and $1_J$ free. The long interval is still contractible, so constant paths give $X\simeq X^I\times_X X^J$. Composing with either outer evaluation gives $\mathrm{id}_X$. Hence the span on the left of Figure 1
$$
 X\xleftarrow{\ \mathrm{ev}_{0_I}\ }X^I\times_X X^J
 \xrightarrow{\ \mathrm{ev}_{1_J}\ }X
$$
is equivalent to the identity span. With one incoming and one outgoing end we can go on attaching intervals.

<figure id="trace-fig-1" class="trace-figure">
  <a href="/notebook/trace/en/fig-01-intervals-to-circle.svg" data-trace-view="image" aria-label="Enlarge figure 1 · Join two intervals at one end and then identify the two free ends.">
    <picture>
      <source media="(max-width: 630px)" srcset="/notebook/trace/en/compact/fig-01-intervals-to-circle.svg">
      <img src="/notebook/trace/en/fig-01-intervals-to-circle.svg" alt="Join two intervals at one end and then identify the two free ends." width="824" height="270" loading="lazy" decoding="async">
    </picture>
  </a>
</figure>

**Figure 1. Gluing the paths.** The blue arc $I$ goes down and the orange arc $J$ goes up. Reading the endpoints at the upper cut and then at the lower cut gives $(0_I,1_I)$ and $(1_J,0_J)$ respectively.

Now join $1_J$ back to $0_I$. The two paths must agree at both cuts. The endpoints of the second path occur in reverse order, bringing back the swap that $\sigma\circ\Delta=\Delta$ concealed in the opening note. Pair the two values in $X^2$ in the order of Figure 1. This gives
$$
 X^{S^1}\simeq X^I\times_{X^2} X^J
          \simeq X\times_{X\times X}X.
$$

The calculation tells us how to read a diagram as a span. Take a shape $W$ with incoming boundary $P$ and outgoing boundary $Q$. Taking powers along $P\to W\leftarrow Q$ gives $X^P\leftarrow X^W\to X^Q$. Gluing along a common cut is a homotopy pushout. Contravariance of $X^{(-)}$ turns it into the homotopy pullback that composes spans. Disjoint unions become products and the empty set becomes terminal. If $\mathcal C$ has finite limits, these suffice to compute powers by the finite cell complexes used here.

## Signs at a cut {#signed-points}

In spans we could apply the same construction to a fork. But if a strand stands for an ordinary vector space $V$, a fork splitting it in two would ask for a map $V\to V\otimes V$. Duality alone supplies no such map. Which strands can we join?

Cut the circle along the vertical dashed line on the right of Figure 1. The left half is a cup and the right half a cap. As in the opening note, composition runs from left to right. The lower strand crosses the cut in that direction, so we mark the point $+$ and assign it $V$. The upper strand crosses in the opposite direction, so we mark it $-$ and assign it $V^\vee$. The cup creates a pair of points from the empty cut, giving
$$
 \operatorname{coev}_V(1)=\sum_i e^i\otimes e_i\in V^\vee\otimes V.
$$
The cap on the right swaps the two factors and pairs them by $\operatorname{ev}_V(v\otimes\varphi)=\varphi(v)$. Join just one end of the cup to the cap, leaving an input and an output. Following the strand now computes the triangle identity
$$
 w\longmapsto \sum_i w\otimes e^i\otimes e_i
 \longmapsto\sum_i e^i(w)e_i=w .
$$
Joining the other end gives $\sum_i\varphi(e_i)e^i=\varphi$. Only when we join both ends do we get the scalar $\sum_i e^i(e_i)=\dim_k(V)\cdot 1_k$.

In spans, $X$ is its own dual and both signs carry $X$, making the distinction easy to miss. Forgetting orientation would identify the two kinds of points. That would require a compatible self-duality on $Y$. On a finite-dimensional vector space we can choose a nondegenerate symmetric pairing, but $V$ alone singles out no such pairing.

Collecting these unbranched strands and their cuts gives the **oriented one-dimensional bordism category** $\mathcal B=\mathrm{Bord}^{\mathrm{or}}_1$. Objects are finite sets of signed points. A morphism from $P$ to $Q$ is a compact oriented one-manifold $W$ with boundary identified with $(-P)\sqcup Q$. Gluing along collars defines composition. Disjoint union gives the symmetric monoidal structure with the empty set as its unit. Between two such diagrams we keep the entire space of orientation-preserving diffeomorphisms respecting the boundary identifications. Passing to diffeomorphism classes would lose the motion of the rotating circle.

In $\mathcal B$, the dual of $+$ is $-$. The cup and cap exhibit this duality. The triangle identities straighten bent intervals. Joining the last two ends gives a circle from a point,
$$
 d=\dim_{\mathcal B}(+)=
 \bigl(\varnothing\xrightarrow{\ S^1\ }\varnothing\bigr).
$$
This gives a precise sense in which the circle belongs to a category. It is an endomorphism of the unit. To interpret it in another category we take along the points and intervals obtained by cutting it.

By the [one-dimensional cobordism hypothesis](https://arxiv.org/pdf/1210.0229#page=2), evaluation at the positive point is an equivalence
$$
 \operatorname{Fun}^{\otimes}(\mathcal B,\mathcal M)^\simeq
 \xrightarrow[\sim]{\ Z\mapsto Z(+)\ }
 (\mathcal M^{\mathrm{dual}})^\simeq .
$$
A dualisable object $Y$ thus gives us a bordism functor $Z_Y$ with which to read the diagrams. It sends $d$ to $\dim_{\mathcal M}(Y)$, coherently with changes of cut and deformations. Let us set the diagram in motion.

## Automorphisms of one circle {#rotation}

The component of a single circle is $B\mathrm{Diff}^+(S^1)$. Write $\mathbb T=\mathbb R/\mathbb Z$ for the rotation group. Every orientation-preserving diffeomorphism $g$ factors as one fixing $0$ followed by rotation through $g(0)$. The factor fixing $0$ has a unique based lift to the real line. This smooth function satisfies $f(0)=0$, $f(t+1)=f(t)+1$ and $f'(t)>0$. Interpolating by $f_s(t)=(1-s)f(t)+st$ preserves all three conditions, so the subgroup fixing the basepoint is contractible.

It follows that the inclusion of rotations $\mathbb T\hookrightarrow\mathrm{Diff}^+(S^1)$ is a homotopy equivalence. Restricting $Z_Y$ to this component gives
$$
 B\mathbb T\longrightarrow\operatorname{Map}_{\mathcal B}(\varnothing,\varnothing)
 \xrightarrow{\ Z_Y\ }\operatorname{Map}_{\mathcal M}(\mathbb 1,\mathbb 1).
$$
The basepoint picks out $\dim(Y)$, and its loop group $\Omega B\mathbb T\simeq\mathbb T$ acts on that value. A symmetric monoidal $(\infty,1)$-category suffices. The **anima** of endomorphisms of the unit retains equivalences between endomorphisms and all their higher homotopies (see [Lurie, Proposition 4.2.1](https://www.math.ias.edu/~lurie/papers/cobordism.pdf#page=92)).

Back in spans, the bordism functor given by powers takes the positive point $+$ to $X$, so it is $Z_X$. Powers are contravariant in the parameter, hence a left action uses precomposition by the inverse rotation.
$$
 (u\cdot\gamma)(z)=\gamma(u^{-1}z).
$$
Take $X=S^1$. Each rotation can be joined to the identity, so the map it induces on the free loop space is homotopic to the identity. What happens when we keep the whole family?

Choose the loop $\gamma_m(z)=z^m$ and let $u$ turn once in the positive direction. We trace a closed path in the free loop space starting at $\gamma_m$. Just evaluate it at $1$.
$$
\mathbb T \xrightarrow{\ u\mapsto u\cdot\gamma_m\ }
\mathcal LS^1\xrightarrow{\ \mathrm{ev}_1\ }S^1,
\qquad u\longmapsto u^{-m}.
$$

<figure id="trace-fig-2" class="trace-figure">
  <a href="/notebook/trace/en/fig-02-bordism-circle/" data-trace-view="lab" aria-label="Open interactive figure 2 · Rotate the parameter of the identity loop anticlockwise. At the fixed input 1 the value turns clockwise. Lift its angle to the real line.">
    <picture>
      <source media="(max-width: 630px)" srcset="/notebook/trace/en/compact/fig-02-bordism-circle.svg">
      <img src="/notebook/trace/en/fig-02-bordism-circle.svg" alt="Rotate the parameter of the identity loop anticlockwise. At the fixed input 1 the value turns clockwise. Lift its angle to the real line." width="835" height="234" loading="lazy" decoding="async">
    </picture>
  </a>
</figure>

**Figure 2. The orbit of the identity loop.** Put $u=e^{2\pi it}$. At $t=1/4$ the rotation $u$ reaches $i$ and the value at $1$ is $-i$. Switch to $\gamma_2$ in the [interactive figure](/notebook/trace/en/fig-02-bordism-circle/). Halfway round, the value is already back at $1$. It returns once more in the second half.

If the action admitted a trivialisation, each orbit loop would contract, and so would its image under evaluation. But for $m=1$ in Figure 2 the evaluated loop winds once in the negative direction. Its lift starting at $0$ ends at $-1$. What winds backwards is the point read at the fixed input $1$. Each loop $z\mapsto u^{-1}z$ along the way still has degree $1$.

## Reversal and universal dimension {#reversal}

A free loop can also be run backwards. This operation is natural in the space and is given by
$$
 r(\gamma)(z)=\gamma(\bar z).
$$
Reversal conjugates rotations to their inverses, $r(u\cdot\gamma)=u^{-1}\cdot r(\gamma)$. It cannot itself be homotopic to a rotation. On $\mathcal LS^1$ it takes degree $1$ to $-1$, whereas rotations preserve degree.

In spans the object whose dimension we took was a space $X$, and its dimension was the free loop space $\mathcal LX$. Now take any symmetric monoidal $\infty$-category $\mathcal M$ and a dualisable object $Y$ in it. Rotations already act on $\dim_{\mathcal M}(Y)$. Can reversal extend in the same way?

For example, take $Y=\mathbb Q^2$. Its dimension in the discrete set $\mathbb Q$ is just $2$. Even rotations are invisible there. We need a family of automorphisms of $\dim_{\mathcal M}(Y)$, compatible with equivalences between dualisable objects. A symmetric monoidal functor $H\colon\mathcal M\to\mathcal N$ carries $Y$ to $H(Y)$ and must take the automorphism of $\dim_{\mathcal M}(Y)$ to the corresponding one of $\dim_{\mathcal N}(H(Y))$. If the value of this family at one dualisable object determined all the others, a single calculation would settle the question.

We will do the calculation using the theory of Gestalten developed by Peter Scholze and Germán Stefanich. We follow [Bastiaan Cnossen’s notes for the Regensburg seminar](https://animarium.org/gestalten/) and [Scholze’s notes](https://people.mpim-bonn.mpg.de/scholze/Gestalten.pdf#page=5). Over the absolute base $\mathbb P=(*,\mathsf{An},1\mathrm{Pr},\ldots)$ fix $\kappa=\aleph_1$. The objects of $1\mathrm{Pr}=\mathrm{Pr}^L_\kappa$ are $\kappa$-presentable categories and the morphisms preserve small colimits and $\kappa$-compact objects.

Let $R$ range over Stefanich rings. Take the dualisable objects at level one and the scalars at level zero. This gives two functors of points,
$$
\begin{aligned}
 \mathfrak D(R)&=(R_1^{\mathrm{dual}})^\simeq,\\
 \mathbb A^1_0(R)&=R_0
   \simeq\operatorname{Map}_{R_1}(\mathbb 1,\mathbb 1).
\end{aligned}
$$
The superscript $\simeq$ denotes the core. Scalars have a multiplication here. We have yet to assume any addition. A map of rings $R\to R'$ preserves duality at level one, so changing scalars on the object and then taking its dimension agrees with taking its dimension first and applying $R_0\to R'_0$. We have a natural transformation of functors of points
$$
 \dim\colon\mathfrak D\longrightarrow\mathbb A^1_0.
$$
Rotations have already given us a map $\mathbb T\to\operatorname{Aut}(\dim)$. Does it account for every symmetry? To find out, we locate the component of $\dim$ in the space of natural transformations and take loops based at the universal dimension.

## The representing ring and the universal point {#universal-point}

Suppose we can find a Stefanich ring $\mathcal A$ and a dualisable object $u\in\mathcal A_1$ such that for every test ring $R$, evaluation at $u$ gives an equivalence
$$
 \operatorname{Map}_{\mathrm{StRing}}(\mathcal A,R)
 \xrightarrow[\sim]{\ p\mapsto p_1(u)\ }\mathfrak D(R).
$$
Then $\mathcal A$ represents $\mathfrak D$. By the Yoneda lemma a natural scalar function $a$, with all its homotopies, is determined by its value $a_{\mathcal A}(u)\in\mathcal A_0$ at the universal point. Concretely, $X\in\mathfrak D(R)$ corresponds to a classifying map $p_X\colon\mathcal A\to R$, so
$$
 a_R(X)\simeq(p_X)_0\bigl(a_{\mathcal A}(u)\bigr).
$$
The positive point $+$ looks like a candidate. But $\mathcal B$ is small. How can we use it to build an object of $1\mathrm{Pr}$?

Embed $\mathcal B$ into its presheaf category $\mathcal P(\mathcal B)=\operatorname{Fun}(\mathcal B^{\mathrm{op}},\mathsf{An})$. Equip the latter with [Day convolution](https://www.math.ias.edu/~lurie/papers/HA.pdf#page=711). We prescribe
$$
 y(P)\otimes y(Q)\simeq y(P\sqcup Q),
$$
and extend by colimits separately in each variable. The unit is $y(\varnothing)$. Giving a symmetric monoidal functor $\mathcal B\to R_1$ now amounts to giving a colimit-preserving symmetric monoidal functor $\mathcal P(\mathcal B)\to R_1$.

There is a compactness condition to check. The $\kappa$-compact presheaves are generated by the representables under $\kappa$-small colimits and retracts. Day convolution takes two representables to a representable, hence preserves such compact objects. On the other side, the unit of $R_1$ is $\kappa$-compact since the unit functor $\mathsf{An}\to R_1$ preserves $\kappa$-compact objects. For $X$ dualisable, the functor
$$
 \operatorname{Map}_{R_1}(X,-)
 \simeq\operatorname{Map}_{R_1}(\mathbb 1,X^\vee\otimes-)
$$
also preserves $\kappa$-filtered colimits. Every object of the bordism category is dualisable. The extension therefore takes representables to $\kappa$-compact objects and hence preserves all $\kappa$-compact objects.

The functor taking level $j$ has a fully faithful left adjoint $i_j$. Put
$$
 \mathcal A=i_1\mathcal P(\mathcal B),\qquad
 u=y(+)\in\mathcal A_1.
$$
The [adjunction for passing to higher levels](https://animarium.org/gestalten.pdf#page=47), the universal property of presheaves and the one-dimensional cobordism hypothesis give, in turn,
$$
\begin{aligned}
 \operatorname{Map}_{\mathrm{StRing}}(\mathcal A,R)
 &\simeq\operatorname{Map}_{\mathrm{CAlg}(1\mathrm{Pr})}
   (\mathcal P(\mathcal B),R_1)\\
 &\simeq\operatorname{Fun}^\otimes(\mathcal B,R_1)^\simeq\\
 &\simeq\mathfrak D(R).
\end{aligned}
$$
The first step restricts a ring map to level one, the second restricts along $y$, and the last evaluates at $+$. Together these give precisely $p\mapsto p_1(u)$. The intermediate presheaf formula also appears on [page 12 of Adam Dauser’s Oberwolfach report](https://publications.mfo.de/bitstream/handle/mfo/4464/OWR_2026_37.pdf?sequence=1#page=12).

We have proved two things. In $\mathrm{Gest}=\mathrm{StRing}^{\mathrm{op}}$ we have $\mathfrak D\simeq\operatorname{Gest}(\mathcal A)$, giving us a universal point. Moreover, the particular ring $\mathcal A$ we built lies in the essential image of $i_1$, so $\mathfrak D$ over $\mathbb P$ is $1$-affine. This is the extra condition on the representing ring in [Definition 6.5](https://people.mpim-bonn.mpg.de/scholze/Gestalten.pdf#page=50). Evaluation at the universal point uses only the first assertion.

## Automorphisms of the universal dimension {#automorphisms-of-dimension}

By the same adjunction the scalar line $\mathbb A^1_0$ is represented by $i_0\operatorname{Free}_{\mathbb E_\infty}(*)$. Evaluate natural scalar functions at $u$ and use full faithfulness of the symmetric monoidal Yoneda embedding. We get
$$
\begin{aligned}
 &\operatorname{Map}_{\mathrm{Gest}}(\mathfrak D,\mathbb A^1_0)\\
 &\quad\simeq\mathcal A_0\\
 &\quad\simeq\operatorname{Map}_{\mathcal P(\mathcal B)}
      (y(\varnothing),y(\varnothing))\\
 &\quad\simeq\operatorname{Map}_{\mathcal B}(\varnothing,\varnothing).
\end{aligned}
$$
On the right are exactly our closed bordisms. A compact closed oriented one-manifold is a finite disjoint union of circles. Each of $m$ circles can rotate independently, and they can be permuted, so this space is
$$
 \coprod_{m\geq 0}\bigl((B\mathbb T)^m\bigr)_{h\Sigma_m}
 \simeq\operatorname{Free}_{\mathbb E_\infty}(B\mathbb T).
$$
Pointwise multiplication becomes disjoint union. Evaluated on the rational plane, the functions in the three components in Figure 3 give $1,2,4$ respectively. The number $4$ alone has forgotten that the two circles can trade places. For the decomposition of closed bordisms see [Steinebrunner, Lemma 5.8](https://arxiv.org/pdf/1811.11654#page=22).

<figure id="trace-fig-3" class="trace-figure">
  <a href="/notebook/trace/en/fig-03-disjoint-circles.svg" data-trace-view="image" aria-label="Enlarge figure 3 · Natural functions and symmetries for the empty bordism, one circle and two circles.">
    <picture>
      <source media="(max-width: 630px)" srcset="/notebook/trace/en/compact/fig-03-disjoint-circles.svg">
      <img src="/notebook/trace/en/fig-03-disjoint-circles.svg" alt="Natural functions and symmetries for the empty bordism, one circle and two circles." width="838" height="250" loading="lazy" decoding="async">
    </picture>
  </a>
</figure>

**Figure 3. Natural functions from closed bordisms.** On components we add the numbers of circles. The single circle is the only nonunit component that cannot be factored into two nonunits.

At the universal point, $\dim(u)=y(d)$ is exactly this single circle. What does our original action become at $u$? Since $Z_u$ is the Yoneda embedding $y$ itself, the action comes from the map $B\mathbb T\to B\mathrm{Diff}^+(S^1)$ induced by the rotation subgroup. We have already shown this map to be an equivalence. Looping gives
$$
 \mathbb T\xrightarrow{\ \sim\ }
 \Omega_{\dim}\operatorname{Map}_{\mathrm{Gest}}(\mathfrak D,\mathbb A^1_0)
 =\operatorname{Aut}(\dim).
$$

**Can we recover the circle just from the operation of taking dimension?** Put the bordism diagrams away and keep the multiplicative monoid $M$ of natural scalar functions. In $\pi_0 M\simeq(\mathbb N,+)$, Figure 3 singles out the unique indecomposable nonunit. Take the **whole component** $M_1$ it represents. We have recovered $B\mathbb T$, with dimension as a basepoint. Evaluate at any $X\in\mathfrak D(R)$ and take loops,
$$
 \Omega_{\dim}M_1
 \xrightarrow{\ \Omega\mathrm{ev}_X\ }
 \Omega_{\dim(X)}R_0 .
$$
On the left is the circle we were looking for. On the right is the automorphism group of the scalar $\dim(X)$. This map is the circle action. The set of components alone would tell us which component holds dimension. The paths in that component give us the action.

So far we have yet to choose a positive direction for this circle. We fix the identification by taking anticlockwise rotation of the source circle to be positive, as in Figure 2. Fix the universal dimension $\dim$. A circle action on it, natural in every test ring and dualisable object, amounts to a based map $B\mathbb T\to B\operatorname{Aut}(\dim)$. We just identified the target with $B\mathbb T\simeq K(\mathbb Z,2)$. The space of actions is therefore
$$
 \operatorname{Map}_*(B\mathbb T,B\operatorname{Aut}(\dim))
 \simeq\mathbb Z.
$$
Indeed the components are given by $H^2(B\mathbb T;\mathbb Z)=\mathbb Z$. The higher homotopy groups are lower reduced cohomology groups, which all vanish. The integer $k$ pulls the standard action back along $u\mapsto u^k$.

How do we measure $k$? In spans take just $X=S^1$. Select “Action” in [Figure 2](/notebook/trace/en/fig-02-bordism-circle/#action) to keep the identity loop fixed as input. Let $u$ turn once and read its value at $1$. It is $u^{-k}$, with lift from $0$ to $-k$. This one example distinguishes all natural circle actions. Taking $k=-1$ rotates the loop backwards while its degree remains $1$. Running the loop itself backwards changes its degree to $-1$. Since $\operatorname{Aut}(\dim)$ is connected, each element preserves degree. Reversal cannot extend to an automorphism of the universal dimension.

Why does the argument apply to arbitrary $\mathcal M$? In a sufficiently large universe take $R=i_1\mathcal P(\mathcal M)$. The symmetric monoidal Yoneda embedding sends $Y$ to $y(Y)$ and preserves the entire anima of endomorphisms of the unit.

Why, then, does every $Y$ satisfy $\dim(Y^\vee)\simeq\dim(Y)$? Reversing the orientation of the circle does give an orientation-preserving isomorphism by reflection from the oppositely oriented circle to the original one. This compares dimensions at two different inputs, $Y^\vee$ and $Y$. A compatible symmetric self-duality lets us join the ends to obtain a reflection at the same input. In spans, $X$ has just such a pairing.

We can also ask what $0$-affine targets can see of $\mathfrak D$. Given a commutative monoid in anima $C$, the adjunction $i_0\dashv(-)_0$ identifies maps from $\mathfrak D$ to $\operatorname{Gest}(i_0C)$ with maps $C\to\mathcal A_0$. Thus [$0$-affinisation over the absolute base](https://animarium.org/gestalten.pdf#page=94) gives $\operatorname{Gest}(i_0\mathcal A_0)$. Evaluating at $R$ and substituting the free commutative monoid we just found gives
$$
\begin{aligned}
 \operatorname{Aff}_0(\mathfrak D)(R)
 &\simeq\operatorname{Map}_{\mathrm{CAlg}(\mathsf{An})}(\mathcal A_0,R_0)\\
 &\simeq\operatorname{Map}(B\mathbb T,R_0).
\end{aligned}
$$
Consequently $\mathfrak D\to\operatorname{Aff}_0(\mathfrak D)\simeq(\mathbb A^1_0)^{B\mathbb T}$ takes a dualisable object to its dimension together with the circle action on it. For $R=i_1\mathrm{Vect}_{\mathbb Q}$ the right-hand side is just the discrete set $\mathbb Q$. The automorphism group $\mathbb Q^\times$ of a line has disappeared. Conversely, $-1$ has no preimage. This map fails to be an equivalence, so $\mathfrak D$ cannot be $0$-affine.

## Once around the circle {#universal-trace}

So far we have taken only the dimension of $Y$. Where does the linear map in the opening note fit in? If $F\colon Y\xrightarrow{\sim}Y$ is invertible, glue the fibres $Y$ at the ends of an interval by $F$ to obtain a local system on the circle. Conversely, cut at a point to read off the fibre. Parallel transport once around the positive direction takes us back to the cut by $F$. Since $S^1\simeq B\mathbb Z$, these are precisely the points of the free loop space
$$
 (\mathcal L\mathfrak D)(R)=
 \operatorname{Map}(S^1,\mathfrak D(R))
$$
Taking the trace around the loop gives us the missing function,
$$
 \operatorname{tr}\colon\mathcal L\mathfrak D\longrightarrow\mathbb A^1_0,
 \qquad(Y,F)\longmapsto\operatorname{tr}(F).
$$
On constant loops $c(Y)=(Y,\mathrm{id}_Y)$ we have $\operatorname{tr}\circ c\simeq\dim$. A general endomorphism also has a trace, but we used invertibility to make a local system out of it.

Evaluation at the universal point tells us which function we picked. Given a small anima $K$, label each bordism by a map to $K$, gluing the maps along with the bordisms. Denote the resulting category by $\mathcal B(K)$. By the [one-dimensional cobordism hypothesis with background space](https://arxiv.org/pdf/1811.11654#page=15), evaluation at labelled positive points gives a family of dualisable objects over $K$. The same presheaf calculation shows that $\mathfrak D^K$ is represented by $i_1\mathcal P(\mathcal B(K))$. A label on a circle is a free loop $S^1\to K$. Rotating the source circle reparametrises the same bordism. Hence
$$
 \operatorname{Map}_{\mathrm{Gest}}(\mathfrak D^K,\mathbb A^1_0)
 \simeq\operatorname{Free}_{\mathbb E_\infty}
 \bigl((\mathcal LK)_{h\mathbb T}\bigr).
$$

Take $K=S^1$ and draw one labelled circle. If the label winds $m$ times, transport from the cut reads $F^m$, so closing up gives $\operatorname{tr}(F^m)$. Every integer $m$ gives dimension on constant loops. That test alone cannot single out the once-around trace. We choose the identity label $\mathrm{id}_{S^1}$, one positive turn. Test it on multiplication by $2$ on the rational line. Going forwards once gives $2$, going backwards once gives $1/2$ and going round twice gives $4$.

Suppose we also specify an identification of the restriction to constant families with $\dim$. This identifies the underlying unlabelled circle with $d$. In other words, we take the homotopy fibre of $(\mathcal LK)_{h\mathbb T}\to B\mathbb T$ at $d$, leaving the whole of $\mathcal LK$. This fixes the parametrisation of the source circle while leaving the loop in $K$ free to pass through any point.

Now reverse the question. If we ask for the standard circle action we just identified on constant loops, can we single out the once-around trace among all the $\operatorname{tr}(F^m)$?

Two circles are involved. One is the source of the labelled bordism. The other parametrises the local system. In degree $m$ we can work with the family $\gamma_b(z)=bz^m$. Evaluation at $1$ has contractible fibres, so the inclusion of this family is an equivalence compatible with both rotations (see [Steinebrunner, Lemma 5.9](https://arxiv.org/pdf/1811.11654#page=22)). If the source turns by $u$ and the parameter by $v$, the label becomes $v\gamma_b(u^{-1}z)$. The phase changes by
$$
 b\longmapsto vbu^{-m}.
$$
Preserving the label requires $v=u^m$. For example, if $m=2$, one turn of the parameter makes the source turn halfway and stop at $-1$. Each rotation has a square root, but we cannot choose one continuously all the way around.

Homotopy orbits capture all the required coherence. First take homotopy orbits for the source. This gives the component of $\operatorname{tr}(F^m)$. Now take homotopy orbits for the parameter as well. The two circles act transitively on the phases $b$, with stabiliser $\{(u,u^m)\}$. The total space is therefore the classifying space of this stabiliser. Its projection to the classifying space of the parameter circle is
$$
 B\mathbb T\xrightarrow{\,B(u\mapsto u^m)\,}B\mathbb T.
$$
A coherent rotation invariance structure is a homotopy section of this map. Forgetting the label leaves just the source rotation $u$. Thus the integer $k$ induced by the section on $\pi_2$ records precisely the action on dimensions at constant loops. The section condition forces $mk=1$.

One positive turn gives the standard action and one negative turn gives the inverse action. Specifying the standard action $k=1$ detected by Figure 2 leaves only $m=1$, giving $\operatorname{tr}(F)$. In this case the projection above is an equivalence and the space of sections is contractible. This ties rotation invariance of the trace to the circle action on dimension (see [HSS, Theorem 2.14 and Remark 2.17](https://arxiv.org/pdf/1511.03589#page=13)).

## The dimension of a category of right modules {#right-modules}

Return to $Y=\mathrm{Mod}_A$. Regard $\mathcal M=\mathrm{Pr}^L_{\mathrm{st},\mathbb U}$ as a small category in a larger universe $\mathbb V$ and put $R=i_1\mathcal P_{\mathbb V}(\mathcal M)$. Morphisms in $\mathcal M$ preserve $\mathbb U$-small colimits. Using presheaves to bring in the whole of $\mathcal M$ avoids imposing a further compactness condition on $A$ in our fixed $1\mathrm{Pr}$. Evaluation on the sphere spectrum gives
$$
 R_0\simeq\operatorname{Map}_{\mathcal M}(\mathrm{Sp},\mathrm{Sp})
 \xrightarrow[\sim]{\ H\mapsto H(\mathbb S)\ }\mathrm{Sp}_{\mathbb U}^\simeq .
$$
The dimension with its action is therefore specified by a map $B\mathbb T\to\mathrm{Sp}^\simeq$.

To identify this action, first assign $A$ to the positive point in the Morita category of associative ring spectra and bimodules. The circle takes the value $\int_{S^1}A$ in factorisation homology (see [Lurie, Example 4.2.2](https://www.math.ias.edu/~lurie/papers/cobordism.pdf#page=92)). Following the [right module convention of the opening note](/en/notes/from-trace-to-thh/#noncommutative-thh), send $A$ to $\mathrm{Mod}_A$ and a left $A$, right $B$ bimodule $P$ to $M\mapsto M\otimes_A P$. Associativity of the relative tensor product gives compatibility with composition, and the external tensor product corresponds to the Lurie tensor product of module categories. This takes the entire bordism functor into $\mathcal M$.

Its value at $+$ is again $\mathrm{Mod}_A$. The one-dimensional cobordism hypothesis identifies the two functors on the entire component of the single circle. Now use the [equivariant comparison of factorisation homology on the circle with the cyclic bar construction](https://arxiv.org/pdf/2302.11702#page=4). In $\operatorname{Fun}(B\mathbb T,\mathrm{Sp})$ we obtain
$$
 \dim_{\mathcal M}(\mathrm{Mod}_A)(\mathbb S)
 \simeq\int_{S^1}A
 \simeq |B^{\mathrm{cy}}_\bullet(A)|.
$$

Try one step with four arcs. Move the cut back from just before $a_0$ to just before $a_3$. We read $(a_3,a_0,a_1,a_2)$. This uses only the symmetric tensor product of spectra. Only now do we merge the first two arcs, giving the last face
$$
 d_3(a_0,a_1,a_2,a_3)=(a_3a_0,a_1,a_2).
$$
Take the matrix units $a_3=E_{12}$ and $a_0=E_{21}$. Multiplying in cyclic order gives $E_{11}$. Reversing that order gives $E_{22}$. Their ordinary traces are both $1$, but we could already tell the products apart when we merged adjacent arcs. Moving the cut changes where we begin to read. It leaves every arc with the same successor.

<nav class="trace-next" aria-label="Series">
  <a href="/en/notes/from-trace-to-thh/">Previous · From the Linear-Algebraic Trace to THH and TC</a>
  <a href="/en/notes/from-universal-dimension-to-higher-traces/">Next · From Universal Dimension to Higher Traces</a>
</nav>
