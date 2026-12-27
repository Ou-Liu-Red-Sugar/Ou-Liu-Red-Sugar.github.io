+++
order = 19
catalog_order = 15
related = ["cartesian-fibration", "cartesian-square", "pullback-category", "cocartesian-arrow", "total-category"]
glossary = ["I:cartesian arrow"]
tags = ["G5CF"]
keywords = ["p-cartesian morphism", "拉回提升"]

[[references]]
author = "Rune Haugseng"
title = "Yet another introduction to ∞-categories"
url = "https://runegha.folk.ntnu.no/naivecat_web.pdf"
lang = "en"
locators = [{page = 64, locator = "Definition 3.5.1, Remark 3.5.2 (dual)"}, {page = 65, locator = "Lemma 3.5.3 (dual)"}]
+++

# p-拉回态射

设 $p\colon\mathcal E\to\mathcal B$ 是函子。固定态射 $\alpha\colon x\to y$，记 $f=p(\alpha)\colon a\to b$。现在任取一条也以 $y$ 为终点的态射 $\beta\colon z\to y$。若 $p(\beta)$ 经由 $f$ 分解，能否把这个分解提升到 $\mathcal E$ 中，使 $\beta$ 经由 $\alpha$ 分解？

记 $c=p(z)$。下图中，已知的分解由态射 $g\colon c\to a$ 和同伦 $\eta\colon p(\beta)\simeq fg$ 给出。我们要补出上方的虚线和使三角形交换的同伦。

![下方三角形由 g、f 和 p(β) 以及同伦 η 给出。上方三角形缺少从 z 到 x 的一边。](#fig-1)
*虚线应位于 $g$ 上方。上方三角形的交换同伦还须与 $\eta$ 相容。*

若对每条 $\beta$ 和每个这样的分解，相容的提升都组成可缩生象，就称 $\alpha$ 为 **$p$-拉回态射**。

## 定义

设 $p\colon\mathcal E\to\mathcal B$ 是函子，$\alpha\colon x\to y$ 是 $\mathcal E$ 中的态射，记 $f=p(\alpha)\colon a\to b$。若对每个 $z\in\mathcal E$，下图都是生象的[[cartesian-square|拉回方块]]，则称 $\alpha$ 为 **$p$-拉回态射**。图中 $c=p(z)$。

![两条横向映射分别与 α 和 f 后复合，竖向映射由 p 诱导。](#fig-def)
*函子 $p$ 与复合相容，给出方块的交换同伦。*

## 等价刻画

要看出这个方块与开头的分解有什么关系，先考虑拉回
$$
P_z=\operatorname{Map}_{\mathcal E}(z,y)
\times_{\operatorname{Map}_{\mathcal B}(c,b)}
\operatorname{Map}_{\mathcal B}(c,a).
$$
$P_z$ 的一点恰好给出开头的三项数据 $(\beta,g,\eta)$。方块是拉回方块，当且仅当典范映射
$$
\operatorname{Map}_{\mathcal E}(z,x)\longrightarrow P_z
$$
是等价，也就是说，它在每个 $(\beta,g,\eta)$ 处的[[fiber|纤维]]都可缩。

这个纤维正是所有相容提升组成的生象。其中一点给出 $\tilde g\colon z\to x$ 以及同伦
$$
\lambda\colon\alpha\tilde g\simeq\beta,\qquad
\mu\colon p(\tilde g)\simeq g.
$$
还要指定以下复合路径与 $\eta$ 之间的同伦
$$
p(\beta)\xrightarrow{\,p(\lambda)^{-1}\,}
p(\alpha\tilde g)\simeq f p(\tilde g)
\xrightarrow{\,f\mu\,}fg.
$$

## 例子

**经典范畴.** 若 $\mathcal E,\mathcal B$ 都是经典范畴，映射生象都是静止的。于是只要 $p(\beta)=fg$，就要求有唯一的 $\tilde g\colon z\to x$ 使得
$$
p(\tilde g)=g,\qquad \alpha\tilde g=\beta.
$$

**取箭头的终点.** 为什么称这种态射为拉回态射？考虑箭头范畴 $\mathcal E=\operatorname{Fun}([1],\mathcal B)$ 和取终点的函子 $p=\operatorname{ev}_1\colon\mathcal E\to\mathcal B$。从 $r\colon X\to a$ 到 $s\colon Y\to b$ 的态射 $\alpha$ 是一个交换方块。

![从 X 到 Y 的 u 和从 a 到 b 的 f 分别是上边和下边，竖向是 r 和 s。](#fig-square)
*投影 $p$ 取出下边 $f$。态射 $\alpha$ 是 $p$-拉回态射当且仅当这个方块是拉回方块。*

先设图中的方块是拉回方块。给定从 $t\colon Z\to c$ 到 $s$ 的交换方块，记其上边为 $v$，下边为 $h$。再给定 $g\colon c\to a$ 和同伦 $h\simeq fg$。现在要把外框经由 $\alpha$ 分解。

![外框从 t 到 s，上边为 v，下边为 h。右方块是拉回，虚线 w 从 Z 指向 X。](#fig-test)
*外框给出 $sv\simeq ht$。将 $h\simeq fg$ 与 $t$ 预复合，又有 $ht\simeq fgt$。因此 $v$ 和 $gt$ 给出右方块所需的锥。*

由右方块的泛性质，满足 $uw\simeq v$、$rw\simeq gt$ 的 $w\colon Z\to X$ 连同与外框相容的同伦组成可缩生象。这就补出了所需的左方块。

反过来，设 $\alpha$ 是 $p$-拉回态射。要检验原方块是否为拉回，只需对每个 $Z$ 应用 $\operatorname{Map}_{\mathcal B}(Z,-)$。在箭头范畴中，这相当于取 $z=\operatorname{id}_Z$。事实上，在从 $\operatorname{id}_Z$ 到 $r$ 的方块中，一旦给定上边 $Z\to X$，下边连同交换同伦的选法就组成可缩生象。因此
$$
\operatorname{Map}_{\mathcal E}(\operatorname{id}_Z,r)
\simeq\operatorname{Map}_{\mathcal B}(Z,X).
$$
对 $s$ 也一样。于是对 $z=\operatorname{id}_Z$，定义中的拉回方块恰好是对原方块应用 $\operatorname{Map}_{\mathcal B}(Z,-)$ 所得的方块。由于 $Z$ 任意，原方块也是拉回。

**提升不存在或不唯一.** 设 $k$ 是域，$S=\operatorname{Spec}k$，$X$ 是 $k$-概形。在经典概形范畴中，取下图的外框为恒等方块。

![外框的边都是 S 上的恒等态射。要经由右方块分解这个外框，须从 S 到 X 补出虚线 w。](#fig-fail)
*从 $X$ 到 $S$ 的两条态射都是结构态射 $\pi$。左方块交换当且仅当 $w$ 是 $\pi$ 的截面。*

这样的截面正是 $X$ 的 $k$-点。若 $X=\varnothing$，就没有这样的点。若 $X=\mathbb A^1_k$，则 $0$ 和 $1$ 就是两种不同的选择。

## 性质

**拉回提升的唯一性.** 固定 $f\colon a\to b$ 和 $b$ 上方的 $y$。设 $\alpha\colon x\to y$ 和 $\alpha'\colon x'\to y$ 都是 $f$ 上方的 $p$-拉回态射。将 $\alpha$ 经由 $\alpha'$ 分解，得到纤维 $\mathcal E_a$ 中的态射 $u\colon x\to x'$ 及相容同伦 $\alpha'u\simeq\alpha$。交换两者的角色，得到 $v\colon x'\to x$ 及相容同伦 $\alpha v\simeq\alpha'$。

于是 $vu$ 和 $\mathrm{id}_x$ 都给出 $\alpha$ 经自身的分解。这样的分解组成可缩生象，故 $vu\simeq\mathrm{id}_x$。同理 $uv\simeq\mathrm{id}_{x'}$。因此 $u$ 是等价，所有这样的比较等价连同相容同伦组成可缩生象。

**复合与消去.** 在 $\mathcal E$ 中取 $w\xrightarrow{\alpha}x\xrightarrow{\beta}y$。设 $\beta$ 是 $p$-拉回态射。对任意 $z\in\mathcal E$，记 $c=p(z)$，把定义中的两个方块拼起来。

![两个后复合方块沿中间的 p 拼在一起，右方块标为拉回。](#fig-2)
*记 $p(w)=a'$、$p(x)=a$、$p(y)=b$。右方块是拉回，故左方块是拉回当且仅当外矩形是拉回。*

因此 $\beta\alpha$ 是 $p$-拉回态射当且仅当 $\alpha$ 是。特别地，两个 $p$-拉回态射的复合仍是 $p$-拉回态射。

**等价上方的态射.** 若 $p(\alpha)$ 是等价，则定义中的下边是等价。方块是拉回当且仅当上边也是等价。对每个 $z$ 用这个判据，由 [[yoneda-lemma|Yoneda 引理]]可知，此时 $\alpha$ 是 $p$-拉回态射当且仅当它本身是等价。前例中，$\mathbb A^1_k\to\operatorname{Spec}k$ 就不是同构。

## 关联

若每个 $f\colon a\to b$ 和每个 $b$ 上方的 $y$ 都有以 $y$ 为终点的 $p$-拉回提升，就称 $p$ 为[[cartesian-fibration|拉回纤维化]]。例如，概形上的拟凝聚层可以沿概形态射拉回。固定起点并反转泛性质中的箭头，就得到对偶的 [[cocartesian-arrow|$p$-推出态射]]。

# cartesian arrow

Let $p\colon\mathcal E\to\mathcal B$ be a functor. Fix a morphism $\alpha\colon x\to y$ and write $f=p(\alpha)\colon a\to b$. Given another morphism $\beta\colon z\to y$, suppose we have factored $p(\beta)$ through $f$. Can we lift this factorization to one of $\beta$ through $\alpha$ in $\mathcal E$?

Write $c=p(z)$. The given factorization consists of a map $g\colon c\to a$ and a homotopy $\eta\colon p(\beta)\simeq fg$. We seek the dashed arrow and a homotopy making the upper triangle commute.

![The lower triangle consists of g, f and p(β) with a homotopy η. The side from z to x is missing in the upper triangle.](#fig-1)
*The dashed arrow must lie over $g$. The homotopy making the upper triangle commute must agree with $\eta$ downstairs.*

We call $\alpha$ **$p$-cartesian** if the anima of compatible lifts is contractible for every $\beta$ and every such factorization.

## Definition

Let $p\colon\mathcal E\to\mathcal B$ be a functor and $\alpha\colon x\to y$ a morphism in $\mathcal E$. Write $f=p(\alpha)\colon a\to b$. Then $\alpha$ is **$p$-cartesian** if for every $z\in\mathcal E$ with $c=p(z)$ the following square of animae is a [[cartesian-square|pullback]].

![The horizontal maps postcompose with α and f. Both vertical maps are induced by p.](#fig-def)
*The square commutes by compatibility of $p$ with composition.*

## Equivalent characterizations

To relate the square to the factorization problem, consider the pullback
$$
P_z=\operatorname{Map}_{\mathcal E}(z,y)
\times_{\operatorname{Map}_{\mathcal B}(c,b)}
\operatorname{Map}_{\mathcal B}(c,a).
$$
A point of $P_z$ is precisely a triple $(\beta,g,\eta)$ as in the introduction. The square is a pullback if and only if the canonical map
$$
\operatorname{Map}_{\mathcal E}(z,x)\longrightarrow P_z
$$
is an equivalence, or equivalently, has a contractible [[fiber|fiber]] over each such triple.

This fiber is the anima of compatible lifts. A point of it gives a map $\tilde g\colon z\to x$ and homotopies
$$
\lambda\colon\alpha\tilde g\simeq\beta,\qquad
\mu\colon p(\tilde g)\simeq g.
$$
It also specifies a homotopy between $\eta$ and the composite path
$$
p(\beta)\xrightarrow{\,p(\lambda)^{-1}\,}
p(\alpha\tilde g)\simeq f p(\tilde g)
\xrightarrow{\,f\mu\,}fg.
$$

## Examples

**Ordinary categories.** If $\mathcal E$ and $\mathcal B$ are ordinary, their mapping animae are static. Thus whenever $p(\beta)=fg$ there must be a unique $\tilde g\colon z\to x$ satisfying
$$
p(\tilde g)=g,\qquad \alpha\tilde g=\beta.
$$

**Evaluation at the endpoint.** What do cartesian arrows have to do with pullbacks? Consider the arrow category $\mathcal E=\operatorname{Fun}([1],\mathcal B)$ and the functor $p=\operatorname{ev}_1\colon\mathcal E\to\mathcal B$ that evaluates an arrow at its endpoint. A morphism $\alpha$ from $r\colon X\to a$ to $s\colon Y\to b$ is a commutative square.

![The top and bottom maps are u and f, respectively. The vertical maps are r and s.](#fig-square)
*The projection $p$ picks out the bottom map $f$. The morphism $\alpha$ is $p$-cartesian exactly when this square is a pullback.*

First suppose the square is a pullback. Given a commutative square from $t\colon Z\to c$ to $s$, write $v$ for its top edge and $h$ for its bottom edge. Given $g\colon c\to a$ and a homotopy $h\simeq fg$, we want to factor the outer square through $\alpha$.

![The outer square from t to s has top edge v and bottom edge h. The right square is a pullback. The dashed map w goes from Z to X.](#fig-test)
*The outer square gives $sv\simeq ht$. Precomposing $h\simeq fg$ with $t$ gives $ht\simeq fgt$. Thus $v$ and $gt$ form a cone over the cospan on the right.*

By the universal property of this pullback we get a map $w\colon Z\to X$ with $uw\simeq v$ and $rw\simeq gt$. The choices of $w$ together with homotopies compatible with the outer square form a contractible anima. This supplies the square on the left.

Conversely, suppose $\alpha$ is $p$-cartesian. To test whether the original square is a pullback, it suffices to apply $\operatorname{Map}_{\mathcal B}(Z,-)$ for each $Z$. In the arrow category this amounts to taking $z=\operatorname{id}_Z$. Indeed, in a square from $\operatorname{id}_Z$ to $r$, fixing the top edge $Z\to X$ leaves a contractible choice of bottom edge and homotopy. Thus
$$
\operatorname{Map}_{\mathcal E}(\operatorname{id}_Z,r)
\simeq\operatorname{Map}_{\mathcal B}(Z,X).
$$
The same holds for $s$. The defining pullback square is therefore the result of mapping $Z$ into the original square. Since $Z$ was arbitrary, the original square is a pullback.

**Failure of existence or uniqueness.** Let $k$ be a field, $S=\operatorname{Spec}k$ and $X$ a $k$-scheme. In the ordinary category of schemes take the outer square below to be an identity square.

![Every edge of the outer square is the identity of S. Factoring it through the right square requires a dashed arrow w from S to X.](#fig-fail)
*Both maps from $X$ to $S$ are the structure map $\pi$. The left square commutes precisely when $w$ is a section of $\pi$.*

Such sections are exactly the $k$-points of $X$. For $X=\varnothing$ no such point exists. For $X=\mathbb A^1_k$, the points $0$ and $1$ already give two distinct choices.

## Properties

**Uniqueness of cartesian lifts.** Fix $f\colon a\to b$ and $y$ over $b$. Let $\alpha\colon x\to y$ and $\alpha'\colon x'\to y$ be $p$-cartesian arrows over $f$. Factoring $\alpha$ through $\alpha'$ gives a map $u\colon x\to x'$ in the fiber $\mathcal E_a$ and a compatible homotopy $\alpha'u\simeq\alpha$. Interchanging the two arrows gives $v\colon x'\to x$ and a compatible homotopy $\alpha v\simeq\alpha'$.

Now $vu$ and $\mathrm{id}_x$ both give factorizations of $\alpha$ through itself. Such factorizations form a contractible anima, so $vu\simeq\mathrm{id}_x$. Similarly $uv\simeq\mathrm{id}_{x'}$. Hence $u$ is an equivalence, and all such comparison equivalences together with their compatibility data form a contractible anima.

**Composition and cancellation.** Consider $w\xrightarrow{\alpha}x\xrightarrow{\beta}y$ in $\mathcal E$ with $\beta$ $p$-cartesian. For any $z\in\mathcal E$ write $c=p(z)$ and paste the two squares in the definition.

![Two postcomposition squares share the middle vertical map p. Only the right square is marked as a pullback.](#fig-2)
*Write $p(w)=a'$, $p(x)=a$, $p(y)=b$. Since the right square is a pullback, the left square is a pullback exactly when the outer rectangle is.*

Thus $\beta\alpha$ is $p$-cartesian if and only if $\alpha$ is. In particular, $p$-cartesian arrows are closed under composition.

**Arrows over equivalences.** If $p(\alpha)$ is an equivalence, so is the bottom map in the defining square. The square is then a pullback exactly when its top map is an equivalence. Applying this criterion for all $z$ and using the [[yoneda-lemma|Yoneda lemma]], we see that $\alpha$ is $p$-cartesian precisely when it is an equivalence. In the preceding example $\mathbb A^1_k\to\operatorname{Spec}k$ is not an isomorphism.

## Connections

If every $f\colon a\to b$ and every $y$ over $b$ admit a $p$-cartesian lift ending at $y$, then $p$ is a [[cartesian-fibration|cartesian fibration]]. Pulling back quasi-coherent sheaves along maps of schemes gives one example. Fixing the starting object and reversing the arrows in the universal property gives the dual notion of a [[cocartesian-arrow|$p$-cocartesian arrow]].

# 图源 / Figure sources

```tikz fig-test
\begin{tikzcd}[column sep=2.7em, row sep=1.9em]
Z \arrow[r,dashed,"w"] \arrow[d,"t"'] \arrow[rr,bend left=32,"v"] & X \arrow[r,"u"] \arrow[d,"r"] \arrow[dr,phantom,"\lrcorner",very near start] & Y \arrow[d,"s"]\\
c \arrow[r,"g"'] \arrow[rr,bend right=32,"h"'] & a \arrow[r,"f"'] & b
\end{tikzcd}
```

```tikz fig-1 zh
\begin{tikzpicture}[>=stealth, font=\small]
  \fill[teal!8, draw=teal!65!black, rounded corners=7pt] (-0.55,1.35) rectangle (0.55,3.2);
  \fill[teal!8, draw=teal!65!black, rounded corners=7pt] (2.25,1.35) rectangle (3.35,3.2);
  \fill[teal!8, draw=teal!65!black, rounded corners=7pt] (5.05,1.35) rectangle (6.15,3.2);
  \node[teal!65!black] at (0,3.52) {$\mathcal{E}_c$};
  \node[teal!65!black] at (2.8,3.52) {$\mathcal{E}_a$};
  \node[teal!65!black] at (5.6,3.52) {$\mathcal{E}_b$};
  \node (z) at (0,2.45) {$z$};
  \node (x) at (2.8,1.95) {$x$};
  \node (y) at (5.6,1.95) {$y$};
  \draw[->, thick] (z) to[bend left=20] node[above=1pt, pos=0.26] {$\beta$} (y);
  \draw[->, very thick, teal!65!black] (x) -- node[below] {$\alpha$} (y);
  \draw[->, very thick, dashed, red!62!black] (z) -- node[below left=-1pt] {$\tilde{g}$} (x);
  \draw[|->, gray!75!black] (-1.05,2.28) -- node[left] {$p$} (-1.05,0.25);
  \node at (-1.05,2.65) {$\mathcal{E}$};
  \node at (-1.05,-0.05) {$\mathcal{B}$};
  \draw[dotted, gray] (0,1.3) -- (0,0.55);
  \draw[dotted, gray] (2.8,1.3) -- (2.8,0.55);
  \draw[dotted, gray] (5.6,1.3) -- (5.6,0.55);
  \node (c) at (0,0.25) {$c$};
  \node (a) at (2.8,0.25) {$a$};
  \node (b) at (5.6,0.25) {$b$};
  \draw[->, thick] (c) -- node[above] {$g$} (a);
  \draw[->, thick, teal!65!black] (a) -- node[above] {$f$} (b);
  \draw[->, gray!80!black] (c) to[bend right=20] node[below] {$\eta\colon p(\beta)\simeq fg$} (b);
\end{tikzpicture}
```

```tikz fig-1 en
\begin{tikzpicture}[>=stealth, font=\small]
  \fill[teal!8, draw=teal!65!black, rounded corners=7pt] (-0.55,1.35) rectangle (0.55,3.2);
  \fill[teal!8, draw=teal!65!black, rounded corners=7pt] (2.25,1.35) rectangle (3.35,3.2);
  \fill[teal!8, draw=teal!65!black, rounded corners=7pt] (5.05,1.35) rectangle (6.15,3.2);
  \node[teal!65!black] at (0,3.52) {$\mathcal{E}_c$};
  \node[teal!65!black] at (2.8,3.52) {$\mathcal{E}_a$};
  \node[teal!65!black] at (5.6,3.52) {$\mathcal{E}_b$};
  \node (z) at (0,2.45) {$z$};
  \node (x) at (2.8,1.95) {$x$};
  \node (y) at (5.6,1.95) {$y$};
  \draw[->, thick] (z) to[bend left=20] node[above=1pt, pos=0.26] {$\beta$} (y);
  \draw[->, very thick, teal!65!black] (x) -- node[below] {$\alpha$} (y);
  \draw[->, very thick, dashed, red!62!black] (z) -- node[below left=-1pt] {$\tilde{g}$} (x);
  \draw[|->, gray!75!black] (-1.05,2.28) -- node[left] {$p$} (-1.05,0.25);
  \node at (-1.05,2.65) {$\mathcal{E}$};
  \node at (-1.05,-0.05) {$\mathcal{B}$};
  \draw[dotted, gray] (0,1.3) -- (0,0.55);
  \draw[dotted, gray] (2.8,1.3) -- (2.8,0.55);
  \draw[dotted, gray] (5.6,1.3) -- (5.6,0.55);
  \node (c) at (0,0.25) {$c$};
  \node (a) at (2.8,0.25) {$a$};
  \node (b) at (5.6,0.25) {$b$};
  \draw[->, thick] (c) -- node[above] {$g$} (a);
  \draw[->, thick, teal!65!black] (a) -- node[above] {$f$} (b);
  \draw[->, gray!80!black] (c) to[bend right=20] node[below] {$\eta\colon p(\beta)\simeq fg$} (b);
\end{tikzpicture}
```

```tikz fig-2
\begin{tikzcd}[column sep=3.0em, row sep=2.4em]
\operatorname{Map}_{\mathcal{E}}(z,w) \arrow[r, "\alpha_*"] \arrow[d, "p"'] & \operatorname{Map}_{\mathcal{E}}(z,x) \arrow[r, "\beta_*"] \arrow[d, "p"] \arrow[dr, phantom, "\lrcorner", very near start] & \operatorname{Map}_{\mathcal{E}}(z,y) \arrow[d, "p"] \\
\operatorname{Map}_{\mathcal{B}}(c,a') \arrow[r, "p(\alpha)_*"'] & \operatorname{Map}_{\mathcal{B}}(c,a) \arrow[r, "p(\beta)_*"'] & \operatorname{Map}_{\mathcal{B}}(c,b)
\end{tikzcd}
```

```tikz fig-def
\begin{tikzcd}[column sep=3em]
{\operatorname{Map}_{\mathcal E}(z,x)} \arrow[r,"\alpha\circ -"] \arrow[d,"p"'] \arrow[dr,phantom,"\lrcorner",very near start] & {\operatorname{Map}_{\mathcal E}(z,y)} \arrow[d,"p"]\\
{\operatorname{Map}_{\mathcal B}(c,a)} \arrow[r,"f\circ - "'] & {\operatorname{Map}_{\mathcal B}(c,b)}
\end{tikzcd}
```

```tikz fig-square
\begin{tikzcd}
X \arrow[r,"u"] \arrow[d,"r"'] & Y \arrow[d,"s"]\\
a \arrow[r,"f"'] & b
\end{tikzcd}
```

```tikz fig-fail
\begin{tikzcd}[column sep=2.8em,row sep=2em]
S\arrow[r,dashed,"w"]\arrow[rr,bend left=32,"\mathrm{id}_S"]\arrow[d,"\mathrm{id}_S"'] & X\arrow[r,"\pi"]\arrow[d,"\pi"] & S\arrow[d,"\mathrm{id}_S"]\\
S\arrow[r,"\mathrm{id}_S"']& S\arrow[r,"\mathrm{id}_S"']&S
\end{tikzcd}
```
