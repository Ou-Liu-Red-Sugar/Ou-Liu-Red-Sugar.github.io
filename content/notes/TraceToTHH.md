---
title: "From the Linear-Algebraic Trace to THH and TC"
slug: from-trace-to-thh
date: 2026-12-23
lastmod: 2026-12-25T00:00:00+08:00
traceSeries: true
isCJKLanguage: false
math: true
draft: false
description: "Rewriting the trace of a matrix via duality in a symmetric monoidal category; computing the circle power X^{S¹} in Span(C), passing via spectral algebraic geometry Aff_{E∞} = CAlg(Sp)ᵒᵖ to Cospan(C) for commutative THH(A) ≃ S¹ ⊙ A, extending to noncommutative ring spectra via the Lurie tensor product on Pr^L_st, and arriving at Topological Cyclic Homology TC from rotations and finite covers of S¹."
tags:
  - Categorical Trace
  - Dualisable Objects
  - Span Categories
  - Topological Hochschild Homology
  - Topological Cyclic Homology
  - Higher Algebra
categories:
  - Mathematics
ShowToc: true
TocOpen: false
comments: true
---

<nav class="trace-path" aria-label="Series">
  <a href="/en/notes/from-the-trace/">Starting from the Trace in Linear Algebra</a> <span>Opening note</span>
</nav>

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

Because this composite uses only the tensor product, unit object, duality pairings and symmetry braiding, it carries over verbatim to any {{< wiki "symmetric-monoidal-category" "symmetric monoidal category" >}} (for the general operadic framework of monoidal categories, see [Basic Concepts of Higher Algebra](/en/notes/basic-concepts-on-higher-algebra/#-monoidal-category-and--algebra)). From here on, "category" means $\infty$-category unless stated otherwise; $\mathsf{An}$ denotes the category of anima (spaces), $\mathrm{Sp}$ spectra, $\mathbb S$ the sphere spectrum, and $\Map$ mapping anima.

{{< definition id="def-categorical-trace" title="Dualisable objects and categorical trace" >}}
Let $(\mathcal M,\otimes,\mathbb{1})$ be a symmetric monoidal category with symmetry equivalence $\sigma_{A,B}\colon A\otimes B\xrightarrow{\sim}B\otimes A$. An object $X\in\mathcal M$ is **{{< wiki "dualizable-object" "dualisable" >}}** if there exist a dual object $X^\vee\in\mathcal M$ together with coevaluation and evaluation morphisms
\[
    \operatorname{coev}_X\colon\mathbb{1}\longrightarrow X^\vee\otimes X,
    \qquad
    \operatorname{ev}_X\colon X\otimes X^\vee\longrightarrow\mathbb{1},
\]
such that the two triangle composites
\[
    X\simeq X\otimes\mathbb{1}\xrightarrow{\;\id_X\otimes\operatorname{coev}_X\;}X\otimes X^\vee\otimes X\xrightarrow{\;\operatorname{ev}_X\otimes\id_X\;}\mathbb{1}\otimes X\simeq X,
\]
\[
    X^\vee\simeq\mathbb{1}\otimes X^\vee\xrightarrow{\;\operatorname{coev}_X\otimes\id_{X^\vee}\;}X^\vee\otimes X\otimes X^\vee\xrightarrow{\;\id_{X^\vee}\otimes\operatorname{ev}_X\;}X^\vee\otimes\mathbb{1}\simeq X^\vee
\]
are homotopic to $\id_X$ and $\id_{X^\vee}$, respectively {{< cite HA "§4.6.1" >}}. For any endomorphism $f\colon X\to X$ of a dualisable object, its **categorical trace** $\operatorname{tr}(f)\in\Map_{\mathcal M}(\mathbb{1},\mathbb{1})$ is the composite
\[
    \operatorname{tr}(f)\colon\mathbb{1}\xrightarrow{\;\operatorname{coev}_X\;}X^\vee\otimes X\xrightarrow{\;\id_{X^\vee}\otimes f\;}X^\vee\otimes X\xrightarrow{\;\sigma_{X^\vee,X}\;}X\otimes X^\vee\xrightarrow{\;\operatorname{ev}_X\;}\mathbb{1}.
\]
{{< /definition >}}

Coevaluation $\operatorname{coev}_X$ gives two strands, $X^\vee$ and $X$, joined on the left. After the $X$ strand passes through $f$, the ends on the right are still ordered as $X^\vee\otimes X$. Evaluation takes its factors in the opposite order, so we first swap them and then evaluate. The dashed red bend in the diagram represents these two steps together.

{{< tikz class="tikz trace-closure" width="500" alt="Above, a strand with two free ends straightens to the identity. Below, coevaluation joins the strands on the left. The dashed bend on the right swaps the factors and evaluates them, closing a single loop through f." caption="The upper strand has two free ends and straightens to $\id_X$. Below, follow the dashed bend from the output of $f$ to the $X^\vee$ strand. The left bend takes us back to the input of $f$, completing a single circle." >}}
\begin{scope}[line width=1.05pt, >=Stealth, line cap=round,
  bead/.style={draw=prussianblue,fill=white,rounded corners=1.4pt,
               text=oxblue,minimum size=16pt,inner sep=0pt}]
  % The triangle has a free input and a free output.
  \draw[prussianblue,->] (0,1) -- (1.25,1);
  \draw[prussianblue] (1.25,1) -- (2.65,1) arc[start angle=90,end angle=0,radius=.5];
  \draw[burntorange,->] (3.15,.5) arc[start angle=0,end angle=-90,radius=.5] -- (1.99,0);
  \draw[burntorange] (1.99,0) -- (1.50,0) arc[start angle=90,end angle=180,radius=.5];
  \draw[prussianblue,->] (1,-.5) arc[start angle=180,end angle=270,radius=.5] -- (4.15,-1);
  \node[text=prussianblue,above] at (.60,1) {$X$};
  \node[text=burntorange,above] at (2.08,.03) {$X^\vee$};
  \node[text=prussianblue,below] at (3.50,-1) {$X$};
  \fill[agreen] (1,-.5) circle (1.65pt);
  \fill[winered] (3.15,.5) circle (1.65pt);
  \node[font=\small,text=agreen,left] at (.96,-.5) {$\operatorname{coev}_X$};
  \node[font=\small,text=winered,right] at (3.19,.5) {$\operatorname{ev}_X$};

  \node[text=oxblue,font=\large] at (5.03,0) {$\simeq$};
  \draw[prussianblue,->] (5.94,0) -- (8.66,0);
  \node[text=prussianblue,above] at (7.30,.04) {$X$};
  \node[text=oxblue,below] at (7.30,-.07) {$\operatorname{id}_X$};

  \draw[gray!40,line width=.45pt] (0,-1.72) -- (8.66,-1.72);

  % The two free ends of (id tensor f) coev meet along the dashed cap.
  \begin{scope}[yshift=-3.53cm]
    \draw[burntorange,->] (3.20,1) -- (2.33,1);
    \draw[burntorange] (2.33,1) -- (2,1) arc[start angle=90,end angle=180,radius=1];
    \draw[prussianblue] (1,0) arc[start angle=180,end angle=270,radius=1] -- (3.20,-1);
    \draw[prussianblue,->] (2.36,-1) -- (3.07,-1);
    \node[bead] at (2,-1) {$f$};
    \node[text=burntorange,above] at (2.55,1.02) {$X^\vee$};
    \node[text=prussianblue,below] at (2.89,-1.05) {$X$};
    \fill[agreen] (1,0) circle (1.65pt);
    \node[font=\small,text=agreen,left] at (.96,0) {$\operatorname{coev}_X$};
    \draw[winered,dash pattern=on 2.5pt off 2.5pt] (3.2,-1) arc[start angle=-90,end angle=90,radius=1];
    \node[text=winered,font=\small] at (3.10,0) {$\operatorname{ev}_X\circ\sigma$};
    \fill[winered] (3.2,-1) circle (1.65pt) (3.2,1) circle (1.65pt);
    \draw[oxblue,->,line width=.7pt] (4.55,0) -- (5.51,0);

    % The completed trace has no free ends.
    \begin{scope}[xshift=7.3cm]
      \draw[prussianblue,postaction={decorate},decoration={
        markings,mark=at position .26 with {\arrow{Stealth}}}]
        (0,-1) arc[start angle=-90,end angle=270,radius=1];
      \node[text=prussianblue,right] at (1.06,0) {$X$};
      \node[text=oxblue] at (0,0) {$\operatorname{tr}(f)$};
      \node[bead] at (0,-1) {$f$};
    \end{scope}
  \end{scope}
\end{scope}
{{< /tikz >}}

In plain vector spaces $\mathsf{Vect}_k$, $\sigma_{V^\vee,V}(\varphi\otimes v)=v\otimes\varphi$ carries no sign. Once we pass to graded vector spaces, chain complexes $\mathrm{Ch}(k)$, or the higher-categorical incarnation of abelian groups $\mathsf{Ab}$—the symmetric monoidal category of {{< wiki "spectrum" "spectra" >}} $(\mathrm{Sp},\otimes,\mathbb S)$—the braiding $\sigma$ introduces the Koszul sign $(-1)^d$ in degree $d$. Dualisable objects in $(\mathrm{Sp},\otimes,\mathbb S)$ are finite spectra $\mathrm{Sp}^\omega$, and on the suspension spectrum $\Sigma^\infty_+ K$ of any finite anima $K$, the symmetry supplies the alternating signs turning $\operatorname{tr}(\id_{\Sigma^\infty_+ K})\in\pi_0\Map_{\mathrm{Sp}}(\mathbb S,\mathbb S)=\pi_0(\mathbb S)\cong\mathbb Z$ into the Euler characteristic $\chi(K)$ {{< cite DP80 >}}.

## Trace in span categories and circle powers {#trace-in-spans}

Leaving additive and stable categories altogether, what geometric shape does categorical trace take on {{< wiki "anima" "anima" >}} $\mathsf{An}$, or on a general non-additive category $\mathcal C$?

Testing the product symmetric monoidal structure $(\mathcal C,\times,\ast)$ directly—where $\mathcal C$ has finite products and terminal unit $\ast$—runs into an immediate obstruction. Because $\ast$ is terminal, any candidate evaluation $\operatorname{ev}_X\colon X\times X^\vee\to\ast$ is the unique terminal projection up to contractible choice. The first triangle composite
\[
    X\simeq X\times\ast\xrightarrow{\;\id_X\times\operatorname{coev}_X\;}X\times X^\vee\times X\xrightarrow{\;\operatorname{ev}_X\times\id_X\;}\ast\times X\simeq X
\]
therefore discards the first two factors and factors through $\ast$ as $X\to\ast\to X$. Requiring this composite to be homotopic to $\id_X$ exhibits $X$ as a retract of $\ast$, forcing $X\simeq\ast$. In any product monoidal category $(\mathcal C,\times,\ast)$, the terminal object is the only dualisable object.

The missing arrows are already visible inside $\mathcal C$: the terminal map $p\colon X\to\ast$ and the diagonal $\Delta\colon X\to X\times X$ provide half of $\operatorname{coev}_X$ and $\operatorname{ev}_X$, while the other half requires reversing $p$ in $\operatorname{coev}_X$ and reversing $\Delta$ in $\operatorname{ev}_X$. Passing to the **{{< wiki "span" "span category" >}}** $\mathsf{Span}(\mathcal C)$ formally adjoins backward legs precisely so that every object becomes dualisable.

Let $\mathcal C$ be a category admitting finite limits (pullbacks and a terminal object $\ast$). Objects of $\mathsf{Span}(\mathcal C)$ are objects of $\mathcal C$, morphisms from $X$ to $Y$ are roof diagrams
\[
    X\xleftarrow{\;s\;}Z\xrightarrow{\;t\;}Y,
\]
and composition of $X\leftarrow Z\rightarrow Y$ with $Y\leftarrow W\rightarrow U$ is given by the {{< wiki "pullback-category" "pullback" >}} $Z\times_Y W$ in $\mathcal C$ {{< cite Bar17 "§3" >}} {{< cite Hau18 "§5" >}}. Because the product $\times$ in $\mathcal C$ preserves pullbacks, it induces a symmetric monoidal structure $(\mathsf{Span}(\mathcal C),\times,\ast)$ with unit $\ast$. Inside $\mathsf{Span}(\mathcal C)$, $\ast$ is no longer terminal: a span $\ast\leftarrow Z\rightarrow\ast$ is simply an object $Z\in\mathcal C$, giving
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
    \operatorname{tr}(\id_X)\;\simeq\;\Map_{\mathsf{An}}(S^1,X)\;=\;\mathcal L X,
\]
and embedding an ordinary morphism $f\colon X\to X$ as the forward span $X\xleftarrow{\id_X}X\xrightarrow{f}X$ yields the homotopy fixed-point anima $\operatorname{tr}(f)\simeq X\times_{(\id_X,f),\,X\times X,\,\Delta}X=\mathcal L_f X$. By contrast, in an ordinary $1$-category such as $\mathcal C=\mathsf{Set}$, the mapping anima are {{< wiki "static-anima" "static" >}}, so every map out of the connected anima $S^1$ is constant and $X^{S^1}$ collapses back to $X$ (whose cardinality $|X|$ on finite sets recovers dimension). The circle $S^1$ was present in categorical trace all along; $1$-categories simply truncated away the higher self-homotopies along the diagonal.

## Spectral geometry, cospans, and commutative $\mathrm{THH}$ {#cospans-and-commutative-thh}

Moving from plain anima to algebraic geometry and **spectral algebraic geometry**, affine geometric objects are defined as the opposite category of algebras: just as classical affine schemes form $\mathsf{Aff}=\mathsf{CRing}^{\mathrm{op}}$ (see [From Solutions of Equations to Quasi-Coherent Modules](/en/notes/from-equations-to-quasi-coherent-modules/)), affine $\mathbb E_\infty$-schemes form the opposite category of commutative ring spectra, $\mathsf{Aff}_{\mathbb E_\infty}\coloneqq\mathrm{CAlg}(\mathrm{Sp})^{\mathrm{op}}$. Running the span trace of {{< thmref "prop-span-trace" >}} on a geometric category $\mathcal G=\mathcal C^{\mathrm{op}}$ and rewriting the diagrams on the algebraic side $\mathcal C$ turns spans directly into **cospans**:
\[
    \mathsf{Span}(\mathcal C^{\mathrm{op}})\;\simeq\;\mathsf{Cospan}(\mathcal C).
\]

Concretely, let $\mathcal C$ be a category admitting finite colimits (pushouts and an initial object $\varnothing$). In the **cospan category** $\mathsf{Cospan}(\mathcal C)$, morphisms from $X$ to $Y$ are cospans $X\xrightarrow{i}Z\xleftarrow{j}Y$, composed via pushouts $Z\sqcup_Y W$ in $\mathcal C$. Finite products and the terminal object on the geometric side $\mathcal C^{\mathrm{op}}$ become finite coproducts $\sqcup$ and the initial object $\varnothing$ in $\mathcal C$, endowing $\mathsf{Cospan}(\mathcal C)$ with the symmetric monoidal structure $(\mathsf{Cospan}(\mathcal C),\sqcup,\varnothing)$ where $\Map_{\mathsf{Cospan}(\mathcal C)}(\varnothing,\varnothing)\simeq\mathcal C^\simeq$. Writing $\eta_X\colon\varnothing\to X$ for the unique initial morphism and $\nabla\colon X\sqcup X\to X$ for the codiagonal fold morphism, every $X\in\mathcal C$ is self-dual ($X^\vee=X$) via
\[
    \operatorname{coev}_X=\bigl(\varnothing\xrightarrow{\;\eta_X\;}X\xleftarrow{\;\nabla\;}X\sqcup X\bigr),
    \qquad
    \operatorname{ev}_X=\bigl(X\sqcup X\xrightarrow{\;\nabla\;}X\xleftarrow{\;\eta_X\;}\varnothing\bigr).
\]

Whenever $\mathcal C$ is a {{< wiki "presentable-category" "presentable category" >}}, it admits all small colimits and is naturally **tensored over $\mathsf{An}$**: for any anima $K\in\mathsf{An}$ and object $X\in\mathcal C$, the colimit of the constant $K$-indexed diagram defines the copower (tensor)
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

Returning to spectral algebraic geometry $\mathsf{Aff}_{\mathbb E_\infty}=\mathrm{CAlg}(\mathrm{Sp})^{\mathrm{op}}$, specialise {{< thmref "cor-cospan-trace" >}} to $\mathcal C=\mathrm{CAlg}(\mathrm{Sp})$ {{< cite HA "§3.2.4" >}}. Recall the dictionary of finite colimits in $\mathrm{CAlg}(\mathrm{Sp})$ (dual to the terminal scheme $\Spec\mathbb S$, products, and fibre products in $\mathsf{Aff}_{\mathbb E_\infty}$):
- the **initial object** is the sphere spectrum $\mathbb S$, with unique initial morphism the unit map $\eta_A\colon\mathbb S\to A$;
- the **binary coproduct** is the smash (derived tensor) product $A\otimes_{\mathbb S}B$, so the codiagonal fold $\nabla\colon A\otimes_{\mathbb S}A\to A$ is the ring multiplication $\mu_A$ (dual to the geometric diagonal $\Delta\colon\Spec A\to\Spec A\times_{\Spec\mathbb S}\Spec A$);
- the **pushout** $B\sqcup_R C$ is given by the relative tensor product $B\otimes_R C$ {{< cite HA "Prop. 3.2.4.7" >}}.

Substituting these three entries into $(\mathsf{Cospan}(\mathrm{CAlg}(\mathrm{Sp})),\otimes_{\mathbb S},\mathbb S)$—equivalently, taking the span trace of $\Spec A$ inside $\mathsf{Span}(\mathsf{Aff}_{\mathbb E_\infty})$—automatically yields **Topological Hochschild Homology** for any $A\in\mathrm{CAlg}(\mathrm{Sp})$ (McClure–Staffeldt {{< cite MS93 >}}, Nikolaus–Scholze {{< cite NS18 "§IV.2" >}}):
\[
    \mathrm{THH}(A)\;\coloneqq\;\operatorname{tr}(\id_A)\;\simeq\;S^1\odot A\;=\;\operatorname*{colim}_{S^1}{}^{\mathrm{CAlg}(\mathrm{Sp})}A\;\simeq\;A\otimes_{A\otimes_{\mathbb S}A}A,
\]
where $A\otimes_{\mathbb S}A$ acts on both copies of $A$ along multiplication $\mu_A\colon A\otimes_{\mathbb S}A\to A$. By the tensoring adjunction, for every $B\in\mathrm{CAlg}(\mathrm{Sp})$,
\[
    \Map_{\mathsf{Aff}_{\mathbb E_\infty}}\bigl(\Spec B,\Spec\mathrm{THH}(A)\bigr)\;\simeq\;\Map_{\mathrm{CAlg}(\mathrm{Sp})}\bigl(S^1\odot A,B\bigr)\;\simeq\;\Map_{\mathsf{An}}\bigl(S^1,\Map_{\mathsf{Aff}_{\mathbb E_\infty}}(\Spec B,\Spec A)\bigr),
\]
so $\Spec\mathrm{THH}(A)\simeq(\Spec A)^{S^1}$ is literally the spectral free loop space of $\Spec A$; moreover, forming $S^1\odot A$ inside $\mathrm{CAlg}(\mathrm{Sp})$ automatically endows $\mathrm{THH}(A)$ with an $\mathbb E_\infty$-ring structure and a coherent $S^1$-action by $\mathbb E_\infty$-ring automorphisms induced from rotations $S^1\to\operatorname{Aut}_{\mathsf{An}}(S^1)$.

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

Presenting $S^1$ as the {{< wiki "geometric-realization-simplicial" "geometric realisation" >}} of the {{< wiki "simplicial-circle" "simplicial circle" >}} $S^1\simeq|\Delta^1/\partial\Delta^1|$ (which has $n+1$ points in degree $n$), the forgetful functor $\mathrm{CAlg}(\mathrm{Sp})\to\mathrm{Sp}$ preserves all {{< wiki "sifted-colimit" "sifted colimits" >}}—in particular geometric realisations over $\mathbb{\Delta}^{\mathrm{op}}$ (see [Animation: From Product-Preserving Presheaves to Animated Commutative Rings](/en/notes/animation-and-animated-rings/#sifted-colimits))—unfolding the underlying spectrum of $\mathrm{THH}(A)$ into the **cyclic bar construction** $\operatorname*{colim}_{[n]\in\mathbb{\Delta}^{\mathrm{op}}}A^{\otimes(n+1)}$. Replacing $\mathrm{CAlg}(\mathrm{Sp})$ by derived commutative algebras $\mathrm{CAlg}(\mathsf D(k))$ over an ordinary commutative ring $k$ turns the initial object from $\mathbb S$ back into $k$ and recovers derived Hochschild homology $\mathrm{HH}(A/k)\simeq A\otimes^{\mathbb L}_{A\otimes^{\mathbb L}_k A}A$. Descending to the absolute base $\mathbb S$ changes homotopy groups substantially: for $A=\mathbb F_p$, relative to $\mathbb Z$ one gets only the divided-power algebra $\pi_\ast\mathrm{HH}(\mathbb F_p/\mathbb Z)\cong\Gamma_{\mathbb F_p}(x)$ ($|x|=2$, $x^p=0$), whereas over $\mathbb S$, Bökstedt's theorem eliminates all nilpotent truncations to yield the polynomial ring $\pi_\ast\mathrm{THH}(\mathbb F_p)\cong\mathbb F_p[u]$ ($|u|=2$) {{< cite Bok85 >}} {{< cite NS18 "Thm. IV.4.11" >}}.

## The noncommutative case: module categories and the Lurie tensor product {#noncommutative-thh}

When $A\in\mathrm{Alg}(\mathrm{Sp})$ is merely an associative ($\mathbb E_1$-)ring spectrum without commutativity, $A\otimes_{\mathbb S}B$ is no longer the coproduct in $\mathrm{Alg}(\mathrm{Sp})$, so $A$ cannot be placed into $\mathsf{Cospan}(\mathrm{Alg}(\mathrm{Sp}))$. To define the same trace for noncommutative ring spectra, we step up one categorical level and return directly to the linear-algebraic prototype of the first section, replacing vector spaces by **module categories**.

Write $(\mathrm{Pr}^{\mathrm L}_{\mathrm{st}},\otimes,\mathrm{Sp})$ for the symmetric monoidal category of presentable {{< wiki "stable-category" "stable categories" >}} and colimit-preserving functors equipped with the Lurie tensor product $\otimes$ and unit $\mathrm{Sp}$ (see [An Introduction to Efimov K-Theory](/en/notes/introduction-to-efimov-k-theory/#compact-morphisms-and-dualisable-categories) for dualisable categories). Consider the module-category functor
\[
    \mathrm{Mod}_{(-)}\colon\mathrm{Alg}(\mathrm{Sp})\longrightarrow\mathrm{Pr}^{\mathrm L}_{\mathrm{st}},
    \qquad A\longmapsto\mathrm{Mod}_A,
\]
where $\mathrm{Mod}_A$ denotes right $A$-modules (so left $A$-modules are $\mathrm{Mod}_{A^{\mathrm{op}}}$) and a ring map $A\to B$ acts by extension of scalars $(-)\otimes_A B$ {{< cite HA "§4.8.5" >}}. Generated under colimits by the compact object $A$, each $\mathrm{Mod}_A$ is dualisable in $(\mathrm{Pr}^{\mathrm L}_{\mathrm{st}},\otimes,\mathrm{Sp})$, with dual given by modules over the opposite ring spectrum: $(\mathrm{Mod}_A)^\vee\simeq\mathrm{Mod}_{A^{\mathrm{op}}}$.

Mirroring $\Hom_k(V,W)\cong V^\vee\otimes_k W$ from the first section, the Lurie tensor product computes colimit-preserving functors between two module categories via $\mathrm{Mod}_{A^{\mathrm{op}}}\otimes\mathrm{Mod}_B\simeq\mathrm{Mod}_{A^{\mathrm{op}}\otimes_{\mathbb S}B}$, giving canonical equivalences {{< cite HA "Thm. 4.8.4.6" >}}
\[
    \Fun^{\mathrm L}(\mathrm{Mod}_A,\mathrm{Mod}_B)
    \;\simeq\;(\mathrm{Mod}_A)^\vee\otimes\mathrm{Mod}_B
    \;\simeq\;\mathrm{Mod}_{A^{\mathrm{op}}}\otimes\mathrm{Mod}_B
    \;\simeq\;{}_A\mathrm{Bimod}_B,
\]
under which an $(A,B)$-bimodule $P\in{}_A\mathrm{Bimod}_B$ (left $A$-action, right $B$-action) corresponds to the colimit-preserving tensor functor $X\mapsto X\otimes_A P$.

Setting $B=A$, and using $\Fun^{\mathrm L}(\mathrm{Sp},\mathcal E)\simeq\mathcal E$ (determined by evaluation at $\mathbb S$), the adjunction translation of our opening section reappears one categorical level higher as
\[
    \operatorname{End}_{\mathrm{Pr}^{\mathrm L}_{\mathrm{st}}}(\mathrm{Mod}_A)
    =\Fun^{\mathrm L}(\mathrm{Mod}_A,\mathrm{Mod}_A)
    \;\simeq\;\Fun^{\mathrm L}\bigl(\mathrm{Sp},(\mathrm{Mod}_A)^\vee\otimes\mathrm{Mod}_A\bigr)
    \;\simeq\;{}_A\mathrm{Bimod}_A.
\]
Both duality morphisms of $\mathrm{Mod}_A$ now become completely explicit:
- **coevaluation** $\operatorname{coev}_{\mathrm{Mod}_A}\colon\mathrm{Sp}\to(\mathrm{Mod}_A)^\vee\otimes\mathrm{Mod}_A\simeq{}_A\mathrm{Bimod}_A$ corresponds to the identity endofunctor $\id_{\mathrm{Mod}_A}\simeq(-)\otimes_A A$, sending $\mathbb S$ to the diagonal bimodule ${}_A A_A$;
- **evaluation** $\operatorname{ev}_{\mathrm{Mod}_A}\colon\mathrm{Mod}_A\otimes\mathrm{Mod}_{A^{\mathrm{op}}}\to\mathrm{Sp}$ contracts right and left modules via the relative tensor product $X_A\boxtimes{}_A Y\mapsto X\otimes_A Y$. Swapping factors via $\sigma\colon\mathrm{Mod}_{A^{\mathrm{op}}}\otimes\mathrm{Mod}_A\xrightarrow{\sim}\mathrm{Mod}_A\otimes\mathrm{Mod}_{A^{\mathrm{op}}}$ before applying $\operatorname{ev}_{\mathrm{Mod}_A}$ sends the free generator ${}_A A\otimes_{\mathbb S}A_A$ to $A_A\otimes_A{}_A A\simeq A$, and by colimit preservation acts on every bimodule $M\in{}_A\mathrm{Bimod}_A$ as $M\mapsto M\otimes_{A\otimes_{\mathbb S}A^{\mathrm{op}}}A$.

Applying {{< thmref "def-categorical-trace" >}} directly to $\mathrm{Mod}_A$ in $(\mathrm{Pr}^{\mathrm L}_{\mathrm{st}},\otimes,\mathrm{Sp})$ and evaluating at $\mathbb S\in\mathrm{Sp}$ yields **Topological Hochschild Homology** for any associative ring spectrum $A\in\mathrm{Alg}(\mathrm{Sp})$ {{< cite HSS17 "§2, §4" >}}:
\[
    \mathrm{THH}(A)\;\coloneqq\;\operatorname{tr}\bigl(\id_{\mathrm{Mod}_A}\bigr)(\mathbb S)\;\simeq\;A\otimes_{A\otimes_{\mathbb S}A^{\mathrm{op}}}A.
\]
When $A$ is commutative, $A^{\mathrm{op}}=A$ recovers the formula $A\otimes_{A\otimes_{\mathbb S}A}A$ from $S^1\odot A$. Moreover, because $\mathrm{THH}(A)$ depends solely on the dualisable module category $\mathrm{Mod}_A\simeq\operatorname{Ind}(\mathrm{Perf}(A))$ inside $\mathrm{Pr}^{\mathrm L}_{\mathrm{st}}$, any equivalence $\mathrm{Mod}_A\simeq\mathrm{Mod}_B$ (such as for a matrix ring spectrum $B=M_r(A)$) immediately induces $\mathrm{THH}(A)\simeq\mathrm{THH}(B)$—giving **Morita invariance** directly from the definition.

At the same time, the circle $S^1$ that stood in plain sight in $S^1\odot A$ and in the span trace $X^{S^1}$ is no longer visible in $A\otimes_{A\otimes_{\mathbb S}A^{\mathrm{op}}}A$: without falling back on any simplicial resolution of the ring $A$, why does coevaluation and evaluation alone still endow $\mathrm{THH}(A)$ with a continuous $S^1$-action? That question opens the next note, [The Circle in the Trace](/en/notes/the-circle-in-the-trace/); for the remainder of this opening note we take that compatible $S^1$-action on $\mathrm{THH}(A)$ as given and see how the symmetries of the circle itself lead on to $\mathrm{TC}$.

## Rotations and finite covers of the circle: Topological Cyclic Homology $\mathrm{TC}$ {#circle-covers-and-tc}

Across both anima ($\mathcal L X=\Map(S^1,X)$) and ring spectra ($\mathrm{THH}(A)$), categorical trace revolves around one geometric object: the circle $S^1\simeq\mathbb R/\mathbb Z$. Passing from $\mathrm{THH}$ to **Topological Cyclic Homology** ($\mathrm{TC}$) amounts to exploiting both families of self-symmetries of $S^1$:
1. **continuous rotations**, via the translation action of the circle group $S^1$ on itself;
2. **finite covers**: for every prime $p$ (and integer $n\ge 1$), the $p$-fold power map gives a $p$-sheeted finite covering of $S^1$ over itself, identifying the quotient back with $S^1$:
\[
    \rho_p\colon S^1\twoheadrightarrow S^1/C_p\cong S^1,\qquad z\longmapsto z^p,
\]
with kernel the cyclic subgroup $C_p\subset S^1$ of order $p$, so that each fibre is a free $C_p$-orbit of $p$ points.

On the free loop space $\mathcal L X=\Map_{\mathsf{An}}(S^1,X)$ of the second section, these two symmetries interact transparently. Rotations give $\mathcal L X$ an $S^1$-action; when taking homotopy fixed points under $C_p\subset S^1$, freeness of the $C_p$-action on $S^1$ identifies the homotopy quotient $S^1_{hC_p}$ with $S^1/C_p$, so pulling loops back along $S^1/C_p\cong S^1$ (winding a loop $p$ times via $\gamma\mapsto\gamma\circ\rho_p$) produces an $S^1$-equivariant equivalence
\[
    \varphi_p^{\mathrm{un}}\colon\mathcal L X=\Map(S^1,X)\xrightarrow{\;\sim\;}\Map(S^1/C_p,X)\simeq(\mathcal L X)^{hC_p}.
\]

How does pulling back along the $p$-fold cover translate to $\mathrm{THH}(A)$ in spectra? For any spectrum $M$ with a $C_p$-action, homotopy orbits $M_{hC_p}$ and homotopy fixed points $M^{hC_p}$ are linked by the norm map $\mathrm{Nm}_{C_p}$, whose cofibre defines the **Tate construction**:
\[
    M_{hC_p}\xrightarrow{\;\mathrm{Nm}_{C_p}\;}M^{hC_p}\xrightarrow{\;\mathrm{can}\;}M^{tC_p}\coloneqq\cofib(\mathrm{Nm}_{C_p}).
\]
Inspecting a single fibre of $S^1\twoheadrightarrow S^1/C_p$, a point on the base circle carries one copy of $A$, whereas its $p$ preimages on the covering circle carry $A^{\otimes p}$ with $C_p$ permuting the factors. In rings or spectra, the naive diagonal $a\mapsto a\otimes\cdots\otimes a$ fails to be additive because $(a+b)^{\otimes p}$ produces mixed cross terms; yet all mixed terms are induced from free $C_p$-orbits and vanish once we quotient by $\mathrm{Nm}_{C_p}$ into the Tate construction, yielding for every spectrum $A$ a canonical **Tate diagonal** $\Delta_p\colon A\to(A^{\otimes p})^{tC_p}$ (which is an $\mathbb E_\infty$-ring map when $A\in\mathrm{CAlg}(\mathrm{Sp})$) {{< cite NS18 "§III.1" >}}.

{{< tikz width="500" alt="Left base circle S^1/C_p with a single vertex A and residual circle rotation; right p-fold covering circle S^1 (drawn for p=3) with three fibre points A permuted by C_p, joined by the covering map above and the Tate-diagonal cyclotomic Frobenius below" caption="The $p$-fold cover $\rho_p\colon S^1\twoheadrightarrow S^1/C_p\cong S^1$ (drawn for $p=3$): a copy of $A$ over one point of the base circle lifts to $A^{\otimes p}$ permuted by $C_p$ across the fibre, and assembling the Tate diagonal $\Delta_p$ fibrewise produces the $S^1$-equivariant cyclotomic Frobenius $\varphi_p\colon\mathrm{THH}(A)\to\mathrm{THH}(A)^{tC_p}$." >}}
\begin{scope}[line width=1.05pt, >=Stealth]
  % Left circle: Base S^1 / C_p \cong S^1
  \node[font=\footnotesize, text=oxblue] at (-3.15, 1.82) {$S^1/C_p\cong S^1$};
  \draw[prussianblue!75, line width=1.2pt] (-3.15, 0) circle (1.08cm);
  \fill[oxblue] (-3.15, 1.08) circle (2.2pt);
  \node[font=\footnotesize, text=oxblue, above] at (-3.15, 1.15) {$A$};
  \draw[agreen, ->, line width=0.95pt] (-3.15, 0) ++(215:0.52cm) arc[start angle=215, end angle=-75, radius=0.52cm];
  \node[font=\scriptsize, text=agreen] at (-3.15, 0) {$S^1$};

  % Middle arrows: p-fold cover vs Tate diagonal / cyclotomic Frobenius
  \draw[prussianblue, <-, line width=1.05pt] (-1.45, 0.38) -- (1.45, 0.38);
  \node[font=\scriptsize, text=prussianblue, above] at (0, 0.42) {$\rho_p\colon z\mapsto z^p$};
  \draw[winered, ->, line width=1.05pt] (-1.45, -0.32) -- (1.45, -0.32);
  \node[font=\scriptsize, text=winered, above] at (0, -0.28) {$\Delta_p\colon A\to(A^{\otimes p})^{tC_p}$};
  \node[font=\scriptsize, text=winered, below] at (0, -0.40) {$\varphi_p\colon\mathrm{THH}(A)\to\mathrm{THH}(A)^{tC_p}$};

  % Right circle: Covering S^1 with p=3 fiber points
  \node[font=\footnotesize, text=oxblue] at (3.15, 1.82) {$S^1$};
  \draw[prussianblue!75, line width=1.2pt] (3.15, 0) circle (1.08cm);
  \fill[prussianblue] (3.15, 1.08) circle (2.1pt);
  \fill[prussianblue] (3.15, 0) ++(210:1.08cm) circle (2.1pt);
  \fill[prussianblue] (3.15, 0) ++(330:1.08cm) circle (2.1pt);
  \node[font=\footnotesize, text=prussianblue, above] at (3.15, 1.15) {$A$};
  \node[font=\footnotesize, text=prussianblue, below left] at ($(3.15,0)+(210:1.12cm)$) {$A$};
  \node[font=\footnotesize, text=prussianblue, below right] at ($(3.15,0)+(330:1.12cm)$) {$A$};
  % Internal C_p cyclic permutation arrows
  \draw[burntorange, ->, dashed, line width=0.9pt] (3.15, 0) ++(102:0.62cm) arc[start angle=102, end angle=198, radius=0.62cm];
  \draw[burntorange, ->, dashed, line width=0.9pt] (3.15, 0) ++(222:0.62cm) arc[start angle=222, end angle=318, radius=0.62cm];
  \draw[burntorange, ->, dashed, line width=0.9pt] (3.15, 0) ++(342:0.62cm) arc[start angle=342, end angle=438, radius=0.62cm];
  \node[font=\scriptsize, text=burntorange] at (3.15, 0) {$C_p$};
\end{scope}
{{< /tikz >}}

Assembling the pointwise Tate diagonal across the fibres of the $p$-fold cover $S^1\twoheadrightarrow S^1/C_p\cong S^1$—directly on $(S^1/C_p)\odot A$ in the commutative setting, and via $p$-fold edgewise subdivision of the cyclic bar construction into levelwise $(A^{\otimes(n+1)})^{\otimes p}$ for general associative ring spectra—produces for each prime $p$ an $S^1$-equivariant **cyclotomic Frobenius** {{< cite NS18 "§III.3, §IV.2" >}}
\[
    \varphi_p\colon\mathrm{THH}(A)\longrightarrow\mathrm{THH}(A)^{tC_p},
\]
where the target carries the residual circle action via $S^1/C_p\cong S^1$. A spectrum equipped with an $S^1$-action and $S^1$-equivariant maps $\{\varphi_p\}_p$ is a **cyclotomic spectrum** in the sense of Nikolaus–Scholze.

Combining both symmetries of the circle now yields $\mathrm{TC}$. Taking homotopy fixed points and the Tate construction under full circle rotations defines negative and periodic topological cyclic homology:
\[
    \mathrm{TC}^-(A)\coloneqq\mathrm{THH}(A)^{hS^1},
    \qquad
    \mathrm{TP}(A)\coloneqq\mathrm{THH}(A)^{tS^1}.
\]
Out of $\mathrm{THH}(A)^{hS^1}$ into $\bigl(\mathrm{THH}(A)^{tC_p}\bigr)^{h(S^1/C_p)}$ there are two natural maps: the canonical projection $\mathrm{can}_p$ from rotation fixed points to the Tate quotient (using $\mathrm{THH}(A)^{hS^1}\simeq(\mathrm{THH}(A)^{hC_p})^{h(S^1/C_p)}$), and the $S^1$-homotopy fixed points $\varphi_p^{hS^1}$ of the $p$-fold cover Frobenius. Requiring both symmetries to agree across all primes $p$—taking the equaliser, i.e. the homotopy fibre of their difference—defines **Topological Cyclic Homology** for any connective associative ring spectrum $A$ (for which $\mathrm{THH}(A)$ is bounded below, eliminating higher $C_{p^n}$-cover towers by Nikolaus–Scholze's theorem {{< cite NS18 "Def. II.1.8, Thm. II.3.8" >}}):
\[
    \mathrm{TC}(A)\;\coloneqq\;\operatorname{Eq}\!\left(
        \mathrm{THH}(A)^{hS^1}
        \;\underset{\varphi}{\overset{\mathrm{can}}{\rightrightarrows}}\;
        \prod_{p}\bigl(\mathrm{THH}(A)^{tC_p}\bigr)^{h(S^1/C_p)}
    \right).
\]
After $p$-adic completion at a single prime $p$, the Tate orbit lemma identifies $(\mathrm{THH}(A)^{tC_p})^{h(S^1/C_p)}\simeq\mathrm{TP}(A)^\wedge_p$, reducing the formula to a single fibre sequence $\mathrm{TC}(A)^\wedge_p\simeq\operatorname{fib}\bigl(\mathrm{can}_p-\varphi_p\colon\mathrm{TC}^-(A)^\wedge_p\to\mathrm{TP}(A)^\wedge_p\bigr)$ {{< cite NS18 "Cor. II.4.9" >}}.

Return to a perfect $A$-module. Its identity map gives a trace in $\mathrm{THH}(A)$. The **cyclotomic trace** $K(A)\to\mathrm{TC}(A)$ retains more information. Projection to $\mathrm{TC}^-(A)$ gives a coherent structure of invariance under circle rotations. For each prime $p$ we also have a specified homotopy between the images under $\mathrm{can}_p$ and $\varphi_p^{hS^1}$ in their common target. Forgetting these structures gives the Dennis trace as the composite $K(A)\to\mathrm{TC}(A)\to\mathrm{THH}(A)$. The cyclotomic trace lets us compute algebraic $K$-theory (see [An Introduction to Algebraic K-Theory](/en/notes/introduction-to-algebraic-k-theory/)) via homotopy theory {{< cite BHM93 >}} {{< cite DGM13 >}}.

<nav class="trace-next" aria-label="Series">
  <a href="/en/notes/the-circle-in-the-trace/">Next · The Circle in the Trace</a>
</nav>

## References {#references}

<ul class="refs">
  <li id="ref-Bar17">
    <span class="ref-label">[Bar17]</span>
    <strong>Clark&nbsp;Barwick</strong>.
    <em>Spectral Mackey functors and equivariant algebraic K-theory (I)</em>.
    Advances in Mathematics 304, 2017, 646–727.
    <a href="https://arxiv.org/abs/1404.0108">arXiv:1404.0108</a>.
  </li>

  <li id="ref-BHM93">
    <span class="ref-label">[BHM93]</span>
    <strong>Marcel&nbsp;Bökstedt</strong>, <strong>Wu&nbsp;Chung&nbsp;Hsiang</strong>, and <strong>Ib&nbsp;Madsen</strong>.
    <em>The cyclotomic trace and algebraic K-theory of spaces</em>.
    Inventiones Mathematicae 111(3), 1993, 465–539.
  </li>

  <li id="ref-Bok85">
    <span class="ref-label">[Bok85]</span>
    <strong>Marcel&nbsp;Bökstedt</strong>.
    <em>Topological Hochschild homology of $\mathbb Z$ and $\mathbb Z/p$</em>.
    Preprint, Universität Bielefeld, 1985.
  </li>

  <li id="ref-DGM13">
    <span class="ref-label">[DGM13]</span>
    <strong>Bjørn&nbsp;Ian&nbsp;Dundas</strong>, <strong>Thomas&nbsp;G.&nbsp;Goodwillie</strong>, and <strong>Randy&nbsp;McCarthy</strong>.
    <em>The Local Structure of Algebraic K-Theory</em>.
    Algebra and Applications 18, Springer, 2013.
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
