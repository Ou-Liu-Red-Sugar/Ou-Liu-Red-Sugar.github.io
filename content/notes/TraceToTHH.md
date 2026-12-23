---
title: "From the Linear-Algebraic Trace to Topological Hochschild Homology"
slug: from-trace-to-thh
date: 2026-12-23
lastmod: 2026-12-23
isCJKLanguage: false
math: true
draft: false
description: "Rewriting the trace of a matrix as the composite of coevaluation and evaluation in a symmetric monoidal category; passing to Span(C) for universal dualisability produces the circle cotensor X^{S¹}, translating spectral geometry Aff_{E∞} = CAlg(Sp)ᵒᵖ to Cospan(C) produces S¹ ⊙ X, and setting C = CAlg(Sp) yields Topological Hochschild Homology."
tags:
  - Categorical Trace
  - Dualisable Objects
  - Span Categories
  - Topological Hochschild Homology
  - Higher Algebra
categories:
  - Mathematics
ShowToc: true
TocOpen: false
comments: true
---

To compute the trace of a linear operator $f\in\operatorname{End}_k(V)$ on a finite-dimensional vector space $V$ over a field $k$, one customarily picks a basis $e_1,\dots,e_n$, writes $f(e_j)=\sum_{i=1}^n a_{ij}e_i$ as a square matrix $A=(a_{ij})$, sums the diagonal entries $\operatorname{tr}(f)=\sum_{i=1}^n a_{ii}$, and verifies $\operatorname{tr}(P^{-1}AP)=\operatorname{tr}(A)$ afterwards to check independence of the basis. Because $\operatorname{tr}\colon\operatorname{End}_k(V)\to k$ depends solely on $f$, it admits a coordinate-free formulation purely in terms of categorical composition.

## Coordinate-free trace and dualisable objects {#duality-and-categorical-trace}

Write $V^\vee=\Hom_k(V,k)$ for the dual space, and consider the canonical linear map
\[
    \Phi_V\colon V^\vee\otimes_k V\longrightarrow\Hom_k(V,V)=\operatorname{End}_k(V),
    \qquad \varphi\otimes v\longmapsto\bigl(w\mapsto\varphi(w)\,v\bigr).
\]
This separates out the exact role of finite-dimensionality: the **evaluation** map
\[
    \operatorname{ev}_V\colon V\otimes_k V^\vee\longrightarrow k,
    \qquad v\otimes\varphi\longmapsto\varphi(v)
\]
is defined for vector spaces of arbitrary dimension, whereas the image of $\Phi_V$ consists of finite-rank operators. Thus $\Phi_V$ is an isomorphism—equivalently, $\id_V$ lies in the image of $\Phi_V$—if and only if $V$ is finite-dimensional.

When $\dim_k V\lt\infty$, combining $\Phi_V^{-1}$ with $\Hom_k(k,W)\cong W$ turns the adjunction $V\otimes_k(-)\dashv V^\vee\otimes_k(-)$ at $k$ and $V$ into a natural isomorphism
\[
    \operatorname{End}_k(V)=\Hom_k(V,V)\xrightarrow{\;\sim\;}\Hom_k(k,V^\vee\otimes_k V).
\]
Every endomorphism $f\in\operatorname{End}_k(V)$ translates into a linear map $\tilde f\colon k\to V^\vee\otimes_k V$. In particular, $\id_V$ corresponds to the unit of the adjunction, namely **coevaluation**
\[
    \operatorname{coev}_V\colon k\longrightarrow V^\vee\otimes_k V,
\]
while a general endomorphism $f$ corresponds to $\tilde f=(\id_{V^\vee}\otimes f)\circ\operatorname{coev}_V$. Checking elements in any dual basis pair $\{e_j\}$ and $\{e^j\}$, the triangle identity
\[
    V\cong V\otimes_k k\xrightarrow{\;\id_V\otimes\operatorname{coev}_V\;}V\otimes_k V^\vee\otimes_k V\xrightarrow{\;\operatorname{ev}_V\otimes\id_V\;}k\otimes_k V\cong V
\]
returns every $w\in V$ to $\sum_{j=1}^n e^j(w)e_j=w$ precisely because $\operatorname{coev}_V(1)=\sum_{j=1}^n e^j\otimes e_j$, and hence $\tilde f(1)=\sum_{i,j=1}^n a_{ij}\,e^j\otimes e_i$.

Starting from $k\to V^\vee\otimes_k V$, swap the two tensor factors via the symmetry isomorphism $\sigma_{V^\vee,V}\colon V^\vee\otimes_k V\xrightarrow{\sim}V\otimes_k V^\vee$ and apply $\operatorname{ev}_V\colon V\otimes_k V^\vee\to k$. In coordinates, $1\in k$ travels along
\[
    1\longmapsto\sum_{i,j=1}^n a_{ij}\,e_i\otimes e^j\longmapsto\sum_{i,j=1}^n a_{ij}\,e^j(e_i)=\sum_{i=1}^n a_{ii}=\operatorname{tr}(f).
\]
Evaluation kills all off-diagonal pairs and sums along the diagonal, recovering the matrix trace; for $f=\id_V$ this yields $\operatorname{tr}(\id_V)=(\dim_k V)\cdot 1_k$.

Because this composite uses only the tensor product, unit object, duality pairings and symmetry braiding, it carries over verbatim to any symmetric monoidal category (for the general operadic framework of monoidal categories, see [Basic Concepts of Higher Algebra](/en/notes/basic-concepts-on-higher-algebra/#-monoidal-category-and--algebra)). From here on, "category" means $\infty$-category unless stated otherwise; $\mathsf{An}$ denotes the category of anima (spaces), $\mathrm{Sp}$ spectra, $\mathbb S$ the sphere spectrum, and $\Map$ mapping anima.

{{< definition id="def-categorical-trace" title="Dualisable objects and categorical trace" >}}
Let $(\mathcal M,\otimes,\mathbf 1)$ be a symmetric monoidal category with symmetry equivalence $\sigma_{A,B}\colon A\otimes B\xrightarrow{\sim}B\otimes A$. An object $X\in\mathcal M$ is **dualisable** if there exist a dual object $X^\vee\in\mathcal M$ together with coevaluation and evaluation morphisms
\[
    \operatorname{coev}_X\colon\mathbf 1\longrightarrow X^\vee\otimes X,
    \qquad
    \operatorname{ev}_X\colon X\otimes X^\vee\longrightarrow\mathbf 1,
\]
such that the two triangle composites
\[
    X\simeq X\otimes\mathbf 1\xrightarrow{\;\id_X\otimes\operatorname{coev}_X\;}X\otimes X^\vee\otimes X\xrightarrow{\;\operatorname{ev}_X\otimes\id_X\;}\mathbf 1\otimes X\simeq X,
\]
\[
    X^\vee\simeq\mathbf 1\otimes X^\vee\xrightarrow{\;\operatorname{coev}_X\otimes\id_{X^\vee}\;}X^\vee\otimes X\otimes X^\vee\xrightarrow{\;\id_{X^\vee}\otimes\operatorname{ev}_X\;}X^\vee\otimes\mathbf 1\simeq X^\vee
\]
are homotopic to $\id_X$ and $\id_{X^\vee}$, respectively {{< cite HA "§4.6.1" >}}. For any endomorphism $f\colon X\to X$ of a dualisable object, its **categorical trace** $\operatorname{tr}(f)\in\Map_{\mathcal M}(\mathbf 1,\mathbf 1)$ is the composite
\[
    \operatorname{tr}(f)\colon\mathbf 1\xrightarrow{\;\operatorname{coev}_X\;}X^\vee\otimes X\xrightarrow{\;\id_{X^\vee}\otimes f\;}X^\vee\otimes X\xrightarrow{\;\sigma_{X^\vee,X}\;}X\otimes X^\vee\xrightarrow{\;\operatorname{ev}_X\;}\mathbf 1.
\]
{{< /definition >}}

{{< tikz width="530" alt="Left string diagram connecting coevaluation and evaluation into an open S-shaped curve straightening to the identity; right string diagram crossing the strands via symmetry to close into a loop carrying f" caption="Left: the triangle identity joins coevaluation and evaluation end to end, straightening into $\id_X$ on an open interval. Right: the symmetry $\sigma_{X^\vee,X}$ crosses the outputs of $\operatorname{coev}_X$ into $\operatorname{ev}_X$, closing the strand into a loop decorated by $f$." >}}
\begin{scope}[line width=1.1pt, >=Stealth]
  % Left panel: Triangle identity (S-bend)
  \node[font=\footnotesize, text=oxblue] at (2.1, 2.35) {$(\operatorname{ev}_X\otimes\operatorname{id}_X)\circ(\operatorname{id}_X\otimes\operatorname{coev}_X)\simeq\operatorname{id}_X$};
  \draw[prussianblue, ->] (0.2, 1.45) -- (1.55, 1.45);
  \node[font=\footnotesize, text=prussianblue, above] at (0.75, 1.48) {$X$};
  \draw[prussianblue] (1.55, 1.45) -- (2.55, 1.45) arc[start angle=90, end angle=-90, radius=0.425];
  \node[font=\scriptsize, text=winered, right] at (3.02, 1.025) {$\operatorname{ev}_X$};
  \draw[burntorange, ->] (2.55, 0.6) -- (1.75, 0.6);
  \node[font=\footnotesize, text=burntorange, above] at (2.12, 0.62) {$X^\vee$};
  \draw[burntorange] (1.75, 0.6) -- (1.45, 0.6) arc[start angle=90, end angle=270, radius=0.425];
  \node[font=\scriptsize, text=agreen, left] at (0.98, 0.175) {$\operatorname{coev}_X$};
  \draw[prussianblue, ->] (1.45, -0.25) -- (3.85, -0.25);
  \node[font=\footnotesize, text=prussianblue, below] at (3.2, -0.28) {$X$};
  \fill[winered] (2.975, 1.025) circle (1.6pt);
  \fill[agreen] (1.025, 0.175) circle (1.6pt);
\end{scope}

\draw[gray!35, line width=0.6pt, dashed] (4.7, -0.6) -- (4.7, 2.55);

\begin{scope}[xshift=5.25cm, line width=1.1pt, >=Stealth]
  % Right panel: Categorical trace (closed loop with generous crossing clearance)
  \node[font=\footnotesize, text=oxblue] at (2.88, 2.35) {$\operatorname{tr}(f)=\operatorname{ev}_X\circ\sigma_{X^\vee,X}\circ(\operatorname{id}_{X^\vee}\otimes f)\circ\operatorname{coev}_X$};
  % Coev arc on the left: center (1.75, 0.60), radius 0.75
  \draw[burntorange] (1.00, 0.60) arc[start angle=180, end angle=90, radius=0.75];
  \draw[burntorange] (2.80, 1.35) -- (2.15, 1.35);
  \draw[burntorange, ->] (2.80, 1.35) -- (2.18, 1.35);
  \draw[burntorange] (2.18, 1.35) -- (1.75, 1.35);
  \node[font=\footnotesize, text=burntorange, above] at (2.28, 1.38) {$X^\vee$};
  \draw[prussianblue] (1.00, 0.60) arc[start angle=180, end angle=270, radius=0.75] -- (1.90, -0.15);
  \fill[agreen] (1.00, 0.60) circle (1.7pt);
  \node[font=\scriptsize, text=agreen, left] at (0.93, 0.60) {$\operatorname{coev}_X$};
  % Morphism bead f on bottom X strand: x in [1.90, 2.40], centered at y = -0.15
  \draw[prussianblue, fill=white, line width=0.95pt] (1.90, -0.40) rectangle (2.40, 0.10);
  \node[font=\footnotesize, text=oxblue] at (2.15, -0.15) {$f$};
  \draw[prussianblue, ->] (2.40, -0.15) -- (2.78, -0.15);
  \draw[prussianblue] (2.70, -0.15) -- (2.80, -0.15);
  \node[font=\footnotesize, text=prussianblue, below] at (2.68, -0.26) {$X$};
  % Symmetry crossing sigma on x in [2.80, 4.00], exact midpoint (3.40, 0.60)
  \draw[burntorange] (2.80, 1.35) to[out=0, in=180] (4.00, -0.15);
  \fill[white] (3.40, 0.60) circle (3.8pt);
  \draw[prussianblue] (2.80, -0.15) to[out=0, in=180] (4.00, 1.35);
  \node[font=\scriptsize, text=oxblue, above] at (3.40, 0.98) {$\sigma$};
  % Ev arc on the right: center (4.00, 0.60), radius 0.75, meeting at (4.75, 0.60)
  \draw[prussianblue] (4.00, 1.35) arc[start angle=90, end angle=0, radius=0.75];
  \draw[burntorange] (4.00, -0.15) arc[start angle=-90, end angle=0, radius=0.75];
  \fill[winered] (4.75, 0.60) circle (1.7pt);
  \node[font=\scriptsize, text=winered, right] at (4.82, 0.60) {$\operatorname{ev}_X$};
\end{scope}
{{< /tikz >}}

In plain vector spaces $\mathsf{Vect}_k$, $\sigma_{V^\vee,V}(\varphi\otimes v)=v\otimes\varphi$ carries no sign, making it easy to overlook that $\operatorname{coev}_X$ and $\operatorname{ev}_X$ order their factors oppositely and require a crossing $\sigma_{X^\vee,X}$ to close. Once we pass to graded vector spaces, chain complexes $\mathrm{Ch}(k)$, or the higher-categorical incarnation of abelian groups $\mathsf{Ab}$—the symmetric monoidal category of spectra $(\mathrm{Sp},\otimes,\mathbb S)$—the braiding $\sigma$ introduces the Koszul sign $(-1)^d$ in degree $d$. Dualisable objects in $(\mathrm{Sp},\otimes,\mathbb S)$ are finite spectra $\mathrm{Sp}^\omega$, and on the suspension spectrum $\Sigma^\infty_+ K$ of any finite anima $K$, that single crossing supplies the alternating signs turning $\operatorname{tr}(\id_{\Sigma^\infty_+ K})\in\pi_0\Map_{\mathrm{Sp}}(\mathbb S,\mathbb S)=\pi_0(\mathbb S)\cong\mathbb Z$ into the Euler characteristic $\chi(K)$ {{< cite DP80 >}}.

## Trace in span categories and circle powers {#trace-in-spans}

Leaving additive and stable categories altogether, what geometric shape does categorical trace take on anima $\mathsf{An}$, or on a general non-additive category $\mathcal C$?

Testing the Cartesian monoidal structure $(\mathcal C,\times,\ast)$ directly—where $\mathcal C$ has finite products and terminal unit $\ast$—runs into an immediate obstruction. Because $\ast$ is terminal, any candidate evaluation $\operatorname{ev}_X\colon X\times X^\vee\to\ast$ must be the unique terminal projection up to contractible choice. The first triangle composite
\[
    X\simeq X\times\ast\xrightarrow{\;\id_X\times\operatorname{coev}_X\;}X\times X^\vee\times X\xrightarrow{\;\operatorname{ev}_X\times\id_X\;}\ast\times X\simeq X
\]
therefore discards the first two factors and factors through $\ast$ as $X\to\ast\to X$. For this composite to be homotopic to $\id_X$, $X$ must be a retract of $\ast$, forcing $X\simeq\ast$. In any Cartesian monoidal category $(\mathcal C,\times,\ast)$, the terminal object is the only dualisable object.

The missing arrows are already visible inside $\mathcal C$: the terminal map $p\colon X\to\ast$ and the diagonal $\Delta\colon X\to X\times X$ provide half of $\operatorname{coev}_X$ and $\operatorname{ev}_X$, while the other half requires reversing $p$ in $\operatorname{coev}_X$ and reversing $\Delta$ in $\operatorname{ev}_X$. Passing to the **span category** $\mathsf{Span}(\mathcal C)$ formally adjoins backward legs precisely so that every object becomes dualisable.

Let $\mathcal C$ be a category admitting finite limits (pullbacks and a terminal object $\ast$). Objects of $\mathsf{Span}(\mathcal C)$ are objects of $\mathcal C$, morphisms from $X$ to $Y$ are roof diagrams
\[
    X\xleftarrow{\;s\;}Z\xrightarrow{\;t\;}Y,
\]
and composition of $X\leftarrow Z\rightarrow Y$ with $Y\leftarrow W\rightarrow U$ is given by the pullback $Z\times_Y W$ in $\mathcal C$ {{< cite Bar17 "§3" >}} {{< cite Hau18 "§5" >}}. Because Cartesian product $\times$ in $\mathcal C$ preserves pullbacks, it induces a symmetric monoidal structure $(\mathsf{Span}(\mathcal C),\times,\ast)$ with unit $\ast$. Inside $\mathsf{Span}(\mathcal C)$, $\ast$ is no longer terminal: a span $\ast\leftarrow Z\rightarrow\ast$ is simply an object $Z\in\mathcal C$, giving
\[
    \Map_{\mathsf{Span}(\mathcal C)}(\ast,\ast)\;\simeq\;\mathcal C^\simeq.
\]

Every object $X\in\mathcal C$ is now **self-dual** ($X^\vee=X$) in $(\mathsf{Span}(\mathcal C),\times,\ast)$, with coevaluation and evaluation given by mirror-image spans built from $p$ and $\Delta$:
\[
    \operatorname{coev}_X=\bigl(\ast\xleftarrow{\;p\;}X\xrightarrow{\;\Delta\;}X\times X\bigr),
    \qquad
    \operatorname{ev}_X=\bigl(X\times X\xleftarrow{\;\Delta\;}X\xrightarrow{\;p\;}\ast\bigr).
\]
Comparing the triangle composite with the trace shows why the former contracts while the latter does not. In $(\operatorname{ev}_X\times\id_X)\circ(\id_X\times\operatorname{coev}_X)$, pulling $\id_X\times\Delta\colon(x,y)\mapsto(x,y,y)$ back along $\Delta\times\id_X\colon(u,z)\mapsto(u,u,z)$ over $X^3$ links four variables by three paths into an unclosed chain $x\simeq u\simeq y\simeq z$, which contracts free endpoints one by one back to $X$ with both outer legs equal to $\id_X$. When computing $\operatorname{tr}(\id_X)$, swapping factors fixes the diagonal ($\sigma_{X,X}\circ\Delta\simeq\Delta$), so composing $\operatorname{coev}_X$ with $\operatorname{ev}_X$ pulls $\Delta\colon X\to X\times X$ back along itself to form $X\times_{X\times X}X$: two variables $x,y$ are linked simultaneously by **two independent paths** $\alpha,\beta\colon x\simeq y$, closing into a loop.

{{< cdrow >}}
{{< tikzcd width="195" alt="Pushout square in Anima gluing two points along the zero-sphere to form the circle S^1" >}}
\ast \sqcup \ast \ar[r] \ar[d] & \ast \ar[d] \\
\ast \ar[r] & S^1 \ar[ul, phantom, very near start, "\ulcorner"]
{{< /tikzcd >}}
<span class="cdsep">\(\xrightarrow{\;X^{(-)}\;}\)</span>
{{< tikzcd width="225" alt="Pullback square in C turning the circle pushout into the self-intersection of the diagonal" >}}
X^{S^1} \ar[r] \ar[d] \ar[dr, phantom, very near start, "\lrcorner"] & X \ar[d, "\Delta"] \\
X \ar[r, "\Delta"'] & X \times X
{{< /tikzcd >}}
{{< /cdrow >}}

To state this universally for arbitrary $\mathcal C$ with finite limits, recall that for any finite anima $K$, the **cotensor** (or power, i.e. the limit of the constant $K$-indexed diagram) $X^K\coloneqq\lim_K X\in\mathcal C$ is characterised by
\[
    \Map_{\mathcal C}(T,X^K)\;\simeq\;\Map_{\mathsf{An}}\bigl(K,\Map_{\mathcal C}(T,X)\bigr).
\]

{{< proposition id="prop-span-trace" title="Trace in span categories and circle powers" >}}
Let $\mathcal C$ be a category admitting finite limits. Every object $X\in\mathcal C$ is self-dual in $(\mathsf{Span}(\mathcal C),\times,\ast)$, and the categorical trace of its identity morphism in $\Map_{\mathsf{Span}(\mathcal C)}(\ast,\ast)\simeq\mathcal C^\simeq$ is the circle cotensor:
\[
    \operatorname{tr}(\id_X)\;\simeq\;X\times_{X\times X}X\;\simeq\;X^{S^1}.
\]
{{< /proposition >}}

{{< proof >}}
In $\mathsf{An}$, the circle $S^1$ is the pushout $S^1\simeq\ast\sqcup_{\ast\sqcup\ast}\ast$ gluing two points along $S^0=\ast\sqcup\ast$. The contravariant functor $K\mapsto X^K$ sends colimits of finite anima to limits in $\mathcal C$, with $X^\ast\simeq X$ and $X^{\ast\sqcup\ast}\simeq X\times X$, while the fold map $\ast\sqcup\ast\to\ast$ induces the diagonal $\Delta\colon X\to X\times X$. Applying $X^{(-)}$ therefore turns the pushout square on the left into the pullback square on the right, giving $X^{S^1}\simeq X\times_{X\times X}X\simeq\operatorname{tr}(\id_X)$.
{{< /proof >}}

Taking $\mathcal C=\mathsf{An}$, cotensors are mapping anima, so we immediately obtain the **free loop space**
\[
    \operatorname{tr}(\id_X)\;\simeq\;\Map_{\mathsf{An}}(S^1,X)\;=\;\mathcal LX,
\]
and embedding an ordinary morphism $f\colon X\to X$ as the forward span $X\xleftarrow{\id_X}X\xrightarrow{f}X$ yields the homotopy fixed-point anima $\operatorname{tr}(f)\simeq X\times_{(\id_X,f),\,X\times X,\,\Delta}X=\mathcal L_f X$. By contrast, in an ordinary $1$-category such as $\mathcal C=\mathsf{Set}$, mapping spaces are $0$-truncated (discrete), so every map out of the connected anima $S^1$ is constant and $X^{S^1}$ collapses back to $X$ (whose cardinality $|X|$ on finite sets recovers dimension). The circle $S^1$ was present in categorical trace all along; $1$-categories simply truncated away the higher self-homotopies along the diagonal.

## From spectral geometry back to algebra: cospans and circle tensoring {#cospans-and-circle-tensoring}

Moving from plain anima to algebraic geometry and **spectral algebraic geometry**, affine geometric objects are defined as the opposite category of algebras: just as classical affine schemes form $\mathsf{Aff}=\mathsf{CRing}^{\mathrm{op}}$ (see [From Solutions of Equations to Quasi-Coherent Modules](/en/notes/from-equations-to-quasi-coherent-modules/)), affine $\mathbb E_\infty$-schemes form the opposite category of commutative ring spectra, $\mathsf{Aff}_{\mathbb E_\infty}\coloneqq\mathrm{CAlg}(\mathrm{Sp})^{\mathrm{op}}$. Running the span trace of {{< thmref "prop-span-trace" >}} on a geometric category $\mathcal G=\mathcal C^{\mathrm{op}}$ and rewriting the diagrams on the algebraic side $\mathcal C$ turns spans directly into **cospans**:
\[
    \mathsf{Span}(\mathcal C^{\mathrm{op}})\;\simeq\;\mathsf{Cospan}(\mathcal C).
\]

Concretely, let $\mathcal C$ be a category admitting finite colimits (pushouts and an initial object $\varnothing$). In the **cospan category** $\mathsf{Cospan}(\mathcal C)$, morphisms from $X$ to $Y$ are cospans
\[
    X\xrightarrow{\;i\;}Z\xleftarrow{\;j\;}Y,
\]
composed via pushouts $Z\sqcup_Y W$ in $\mathcal C$. Finite products and the terminal object on the geometric side $\mathcal C^{\mathrm{op}}$ become finite coproducts $\sqcup$ and the initial object $\varnothing$ in $\mathcal C$, endowing $\mathsf{Cospan}(\mathcal C)$ with the symmetric monoidal structure $(\mathsf{Cospan}(\mathcal C),\sqcup,\varnothing)$ where $\Map_{\mathsf{Cospan}(\mathcal C)}(\varnothing,\varnothing)\simeq\mathcal C^\simeq$. Writing $\eta_X\colon\varnothing\to X$ for the unique initial morphism and $\nabla\colon X\sqcup X\to X$ for the codiagonal fold morphism, every $X\in\mathcal C$ is self-dual ($X^\vee=X$) via
\[
    \operatorname{coev}_X=\bigl(\varnothing\xrightarrow{\;\eta_X\;}X\xleftarrow{\;\nabla\;}X\sqcup X\bigr),
    \qquad
    \operatorname{ev}_X=\bigl(X\sqcup X\xrightarrow{\;\nabla\;}X\xleftarrow{\;\eta_X\;}\varnothing\bigr).
\]

Whenever $\mathcal C$ is a presentable category, it admits all small colimits and is naturally **tensored over $\mathsf{An}$**: for any anima $K\in\mathsf{An}$ and object $X\in\mathcal C$, the colimit of the constant $K$-indexed diagram defines the copower (tensor)
\[
    K\odot X\;\coloneqq\;\operatorname*{colim}_{K}X,
\]
characterised by the adjunction $\Map_{\mathcal C}(K\odot X,Y)\simeq\Map_{\mathsf{An}}\bigl(K,\Map_{\mathcal C}(X,Y)\bigr)$—viewed on the dual geometric side $\mathcal C^{\mathrm{op}}$, $K\odot X$ is the coordinate algebra of the power $(\Spec X)^K$. Because the left adjoint $(-)\odot X\colon\mathsf{An}\to\mathcal C$ preserves all colimits, feeding $S^1\simeq\ast\sqcup_{\ast\sqcup\ast}\ast$ into $(-)\odot X$ sends the fold maps to $\nabla\colon X\sqcup X\to X$, matching the trace computed by {{< thmref "prop-span-trace" >}} on $\mathcal C^{\mathrm{op}}$.

{{< corollary id="cor-cospan-trace" title="Trace in cospan categories and circle tensoring" >}}
Let $\mathcal C$ be a presentable category (or any category admitting finite colimits). Every object $X\in\mathcal C$ is self-dual in $(\mathsf{Cospan}(\mathcal C),\sqcup,\varnothing)$, and the categorical trace of its identity morphism in $\Map_{\mathsf{Cospan}(\mathcal C)}(\varnothing,\varnothing)\simeq\mathcal C^\simeq$ is given by tensoring with the circle:
\[
    \operatorname{tr}(\id_X)\;\simeq\;X\sqcup_{X\sqcup X}X\;\simeq\;S^1\odot X\;=\;\operatorname*{colim}_{S^1}X.
\]
{{< /corollary >}}

## Commutative ring spectra and Topological Hochschild Homology {#calg-sp-and-thh}

Returning now to spectral algebraic geometry $\mathsf{Aff}_{\mathbb E_\infty}=\mathrm{CAlg}(\mathrm{Sp})^{\mathrm{op}}$, specialise {{< thmref "cor-cospan-trace" >}} to the presentable category $\mathcal C=\mathrm{CAlg}(\mathrm{Sp})$ of commutative ($\mathbb E_\infty$-)ring spectra {{< cite HA "§3.2.4" >}}.

Recall the dictionary of finite colimits in $\mathrm{CAlg}(\mathrm{Sp})$ (dual to the terminal scheme $\Spec\mathbb S$, Cartesian products, and fibre products in $\mathsf{Aff}_{\mathbb E_\infty}$):
- the **initial object** is the sphere spectrum $\mathbb S$, with unique initial morphism the unit map $\eta_A\colon\mathbb S\to A$;
- the **binary coproduct** is the smash (derived tensor) product $A\otimes_{\mathbb S}B$, so the codiagonal fold $\nabla\colon A\otimes_{\mathbb S}A\to A$ is the ring multiplication $\mu_A$ (dual to the geometric diagonal $\Delta\colon\Spec A\to\Spec A\times_{\Spec\mathbb S}\Spec A$);
- the **pushout** $B\sqcup_R C$ is given by the relative tensor product $B\otimes_R C$ {{< cite HA "Prop. 3.2.4.7" >}}.

Substituting these three entries into $(\mathsf{Cospan}(\mathrm{CAlg}(\mathrm{Sp})),\otimes_{\mathbb S},\mathbb S)$—equivalently, taking the span trace of the affine $\mathbb E_\infty$-scheme $\Spec A$ inside $\mathsf{Span}(\mathsf{Aff}_{\mathbb E_\infty})$—automatically yields **Topological Hochschild Homology** for any $A\in\mathrm{CAlg}(\mathrm{Sp})$ (McClure–Staffeldt {{< cite MS93 >}}, Nikolaus–Scholze {{< cite NS18 "§IV.2" >}}):
\[
    \mathrm{THH}(A)\;\coloneqq\;\operatorname{tr}(\id_A)\;\simeq\;S^1\odot A\;=\;\operatorname*{colim}_{S^1}{}^{\mathrm{CAlg}(\mathrm{Sp})}A\;\simeq\;A\otimes_{A\otimes_{\mathbb S}A}A,
\]
where $A\otimes_{\mathbb S}A$ acts on both copies of $A$ along multiplication $\mu_A\colon A\otimes_{\mathbb S}A\to A$. By the tensoring adjunction, for every $B\in\mathrm{CAlg}(\mathrm{Sp})$,
\[
    \Map_{\mathsf{Aff}_{\mathbb E_\infty}}\bigl(\Spec B,\Spec\mathrm{THH}(A)\bigr)\;\simeq\;\Map_{\mathrm{CAlg}(\mathrm{Sp})}\bigl(S^1\odot A,B\bigr)\;\simeq\;\Map_{\mathsf{An}}\bigl(S^1,\Map_{\mathsf{Aff}_{\mathbb E_\infty}}(\Spec B,\Spec A)\bigr),
\]
so $\Spec\mathrm{THH}(A)\simeq(\Spec A)^{S^1}$ is literally the spectral free loop space of $\Spec A$.

Along this route via $S^1\odot A$, the remaining structure drops out without further construction. First, because the colimit $S^1\odot A$ is formed inside $\mathrm{CAlg}(\mathrm{Sp})$, $\mathrm{THH}(A)$ automatically carries an $\mathbb E_\infty$-ring structure; basepoint inclusion $\ast\to S^1$ induces the unit map $A\simeq\ast\odot A\to\mathrm{THH}(A)$, and functoriality of $(-)\odot A$ under the rotation group $S^1\to\operatorname{Aut}_{\mathsf{An}}(S^1)$ endows $\mathrm{THH}(A)$ with a coherent $S^1$-action by $\mathbb E_\infty$-ring equivalences—the starting point for cyclotomic structure and topological cyclic homology $\mathrm{TC}(A)$ {{< cite NS18 >}}.

{{< tikz width="360" alt="Simplicial circle at degree 3 arranging four tensor factors a_0, a_1, a_2, a_3 around a loop, where inner faces merge adjacent arcs and the last face wraps past the basepoint to multiply a_3 with a_0" caption="At simplicial degree $n=3$, the simplicial circle $\Delta^1/\partial\Delta^1$ has $4$ vertices corresponding to $A^{\otimes 4}$ in the cyclic bar construction: $d_0,d_1,d_2$ merge clockwise adjacent factors, while $d_3$ wraps back across the basepoint to form $(a_3a_0)\otimes a_1\otimes a_2$." >}}
\begin{scope}[line width=1.05pt, >=Stealth]
  \draw[prussianblue!35, line width=1.2pt] (0,0) circle (1.45cm);
  % Directed arcs indicating cyclic order
  \draw[prussianblue, ->] (82:1.45cm) arc[start angle=82, end angle=10, radius=1.45cm];
  \draw[prussianblue, ->] (-10:1.45cm) arc[start angle=-10, end angle=-82, radius=1.45cm];
  \draw[prussianblue, ->] (-98:1.45cm) arc[start angle=-98, end angle=-170, radius=1.45cm];
  \draw[winered, ->, line width=1.2pt] (170:1.45cm) arc[start angle=170, end angle=98, radius=1.45cm];
  % 4 vertices around the circle
  \fill[oxblue] (90:1.45cm) circle (2.2pt);
  \fill[prussianblue] (0:1.45cm) circle (2.0pt);
  \fill[prussianblue] (-90:1.45cm) circle (2.0pt);
  \fill[prussianblue] (180:1.45cm) circle (2.0pt);
  % Vertex labels
  \node[font=\footnotesize, text=oxblue, above] at (90:1.58cm) {$a_0$};
  \node[font=\footnotesize, text=prussianblue, right] at (0:1.58cm) {$a_1$};
  \node[font=\footnotesize, text=prussianblue, below] at (-90:1.58cm) {$a_2$};
  \node[font=\footnotesize, text=prussianblue, left] at (180:1.58cm) {$a_3$};
  % Face map labels anchored outward from the circle
  \node[font=\scriptsize, text=agreen, above right] at (45:1.54cm) {$d_0\colon a_0a_1$};
  \node[font=\scriptsize, text=agreen, below right] at (-45:1.54cm) {$d_1\colon a_1a_2$};
  \node[font=\scriptsize, text=agreen, below left] at (-135:1.54cm) {$d_2\colon a_2a_3$};
  \node[font=\scriptsize, text=winered, above left] at (135:1.54cm) {$d_3\colon a_3a_0$};
  % Center label
  \node[font=\footnotesize, text=oxblue] at (0,0) {$S^1\odot A$};
\end{scope}
{{< /tikz >}}

Second, presenting $S^1$ as the geometric realisation of the simplicial circle $S^1\simeq|\Delta^1/\partial\Delta^1|$ (which has $n+1$ points in degree $n$) rather than a two-hemisphere pushout, the forgetful functor $\mathrm{CAlg}(\mathrm{Sp})\to\mathrm{Sp}$ preserves all sifted colimits—in particular geometric realisations over $\Delta^{\mathrm{op}}$ (see [Animation: From Product-Preserving Presheaves to Animated Commutative Rings](/en/notes/animation-and-animated-rings/#sifted-colimits))—unfolding the underlying spectrum of $\mathrm{THH}(A)$ directly into the **cyclic bar construction**:
\[
    \mathrm{THH}(A)\;\simeq\;\operatorname*{colim}_{[n]\in\Delta^{\mathrm{op}}}\bigl((\Delta^1/\partial\Delta^1)_n\odot A\bigr)\;\simeq\;\operatorname*{colim}_{[n]\in\Delta^{\mathrm{op}}}A^{\otimes(n+1)},
\]
where the first $n$ face maps multiply adjacent factors and the final face map wraps around the circle to multiply the last factor into the first.

Finally, replacing $\mathrm{CAlg}(\mathrm{Sp})$ by derived commutative algebras $\mathrm{CAlg}(\mathsf D(k))$ over an ordinary commutative ring $k$ turns the initial object from $\mathbb S$ back into $k$, and the same formula $S^1\odot A\simeq A\otimes^{\mathbb L}_{A\otimes^{\mathbb L}_k A}A$ recovers classical derived Hochschild homology $\mathrm{HH}(A/k)$. Working over the absolute base $\mathbb S$ rather than $\mathbb Z$ or $\mathbb F_p$ alters the invariant substantially: for $A=\mathbb F_p$, one has $\mathrm{HH}(\mathbb F_p/\mathbb F_p)\simeq\mathbb F_p$ and divided-power homotopy $\pi_\ast\mathrm{HH}(\mathbb F_p/\mathbb Z)\cong\Gamma_{\mathbb F_p}(x)$ ($|x|=2$, with $x^p=0$), whereas descending to $\mathbb S$ removes every nilpotent truncation by Bökstedt's theorem to give the polynomial ring $\pi_\ast\mathrm{THH}(\mathbb F_p)\cong\mathbb F_p[u]$ ($|u|=2$) {{< cite Bok85 >}} {{< cite NS18 "Thm. IV.4.11" >}}.

<details class="ha-aside" id="noncommutative-thh-via-prl">
<summary>Noncommutative associative ring spectra via categorical 2-traces</summary>

When $A\in\mathrm{Alg}(\mathrm{Sp})$ is merely an associative ($\mathbb E_1$-)ring spectrum without commutativity, $A\otimes_{\mathbb S}B$ is no longer the coproduct in $\mathrm{Alg}(\mathrm{Sp})$, so $A$ cannot be placed directly into $\mathsf{Cospan}(\mathrm{Alg}(\mathrm{Sp}))$. Stepping up one categorical level to the symmetric monoidal category $(\mathrm{Pr}^{\mathrm L}_{\mathrm{st}},\otimes,\mathrm{Sp})$ of presentable stable categories and colimit-preserving functors under the Lurie tensor product (see [An Introduction to Efimov K-Theory](/en/notes/introduction-to-efimov-k-theory/#compact-morphisms-and-dualisable-categories) for dualisable categories), the right-module category $\mathcal M=\mathrm{RMod}_A$ is dualisable with dual $\mathcal M^\vee=\mathrm{LMod}_A$ and $\mathrm{LMod}_A\otimes\mathrm{RMod}_A\simeq{}_A\mathrm{BMod}_A$.

Here coevaluation $\operatorname{coev}\colon\mathrm{Sp}\to{}_A\mathrm{BMod}_A$ sends $\mathbb S$ to the diagonal bimodule ${}_A A_A$, while evaluation $\operatorname{ev}\colon\mathrm{RMod}_A\otimes\mathrm{LMod}_A\to\mathrm{Sp}$ takes the relative tensor product $(N_A,{}_A M)\mapsto N\otimes_A M$, whose composite with the factor swap $\sigma$ acts on bimodules as $(-)\otimes_{A\otimes_{\mathbb S}A^{\mathrm{op}}}A$. Applying {{< thmref "def-categorical-trace" >}} directly in $(\mathrm{Pr}^{\mathrm L}_{\mathrm{st}},\otimes,\mathrm{Sp})$ and evaluating at $\mathbb S$ yields Topological Hochschild Homology for arbitrary associative ring spectra {{< cite HSS17 "§2, §4" >}}:
\[
    \mathrm{THH}(A)\;\coloneqq\;\operatorname{tr}\bigl(\id_{\mathrm{RMod}_A}\bigr)(\mathbb S)\;\simeq\;A\otimes_{A\otimes_{\mathbb S}A^{\mathrm{op}}}A.
\]
Closing the two-sided bar resolution of ${}_A A_A$ under $(-)\otimes_{A\otimes_{\mathbb S}A^{\mathrm{op}}}A$ again produces the cyclic bar construction $\operatorname*{colim}_{[n]\in\Delta^{\mathrm{op}}}A^{\otimes(n+1)}$, while depending only on $\mathrm{RMod}_A\simeq\operatorname{Ind}(\mathrm{Perf}(A))$ establishes Morita invariance and localisation properties automatically.

</details>

## References {#references}

<ul class="refs">
  <li id="ref-Bar17">
    <span class="ref-label">[Bar17]</span>
    <strong>Clark&nbsp;Barwick</strong>.
    <em>Spectral Mackey functors and equivariant algebraic K-theory (I)</em>.
    Advances in Mathematics 304, 2017, 646–727.
    <a href="https://arxiv.org/abs/1404.0108">arXiv:1404.0108</a>.
  </li>

  <li id="ref-Bok85">
    <span class="ref-label">[Bok85]</span>
    <strong>Marcel&nbsp;Bökstedt</strong>.
    <em>Topological Hochschild homology of $\mathbb Z$ and $\mathbb Z/p$</em>.
    Preprint, Universität Bielefeld, 1985.
  </li>

  <li id="ref-DP80">
    <span class="ref-label">[DP80]</span>
    <strong>Albrecht&nbsp;Dold</strong> and <strong>Dieter&nbsp;Puppe</strong>.
    <em>Duality, trace, and transfer</em>.
    In <em>Proceedings of the International Conference on Geometric Topology (Warsaw, 1978)</em>, PWN, 1980, 81–102.
  </li>

  <li id="ref-HA">
    <span class="ref-label">[HA]</span>
    <strong>Jacob&nbsp;Lurie</strong>.
    <em>Higher Algebra</em>.
    2017.
    <a href="https://www.math.ias.edu/~lurie/papers/HA.pdf">PDF</a>.
  </li>

  <li id="ref-Hau18">
    <span class="ref-label">[Hau18]</span>
    <strong>Rune&nbsp;Haugseng</strong>.
    <em>Iterated spans and classical topological field theories</em>.
    Mathematische Zeitschrift 289(3–4), 2018, 1427–1488.
    <a href="https://arxiv.org/abs/1409.0837">arXiv:1409.0837</a>.
  </li>

  <li id="ref-HSS17">
    <span class="ref-label">[HSS17]</span>
    <strong>Marc&nbsp;Hoyois</strong>, <strong>Sarah&nbsp;Scherotzke</strong>, and <strong>Nicolò&nbsp;Sibilla</strong>.
    <em>Higher traces, noncommutative motives, and the categorified Chern character</em>.
    Advances in Mathematics 309, 2017, 97–154.
    <a href="https://arxiv.org/abs/1511.03589">arXiv:1511.03589</a>.
  </li>

  <li id="ref-MS93">
    <span class="ref-label">[MS93]</span>
    <strong>James&nbsp;E.&nbsp;McClure</strong> and <strong>Ross&nbsp;E.&nbsp;Staffeldt</strong>.
    <em>On the topological Hochschild homology of $bu$, I</em>.
    American Journal of Mathematics 115(1), 1993, 1–45.
  </li>

  <li id="ref-NS18">
    <span class="ref-label">[NS18]</span>
    <strong>Thomas&nbsp;Nikolaus</strong> and <strong>Peter&nbsp;Scholze</strong>.
    <em>On topological cyclic homology</em>.
    Acta Mathematica 221(2), 2018, 203–409.
    <a href="https://arxiv.org/abs/1707.01799">arXiv:1707.01799</a>.
  </li>
</ul>
