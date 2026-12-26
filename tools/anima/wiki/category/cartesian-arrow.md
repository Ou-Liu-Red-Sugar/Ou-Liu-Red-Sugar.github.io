+++
order = 19
catalog_order = 15
related = ["cartesian-fibration", "cartesian-square", "pullback-category", "cocartesian-arrow", "total-category"]
glossary = ["I:cartesian arrow"]
keywords = ["p-cartesian morphism", "拉回提升"]

[[references]]
author = "Rune Haugseng"
title = "Yet another introduction to ∞-categories"
url = "https://runegha.folk.ntnu.no/naivecat_web.pdf"
lang = "en"
locators = [{page = 64, locator = "Definition 3.5.1, Remark 3.5.2"}]
+++

# p-拉回态射

设函子 $p\colon\mathcal E\to\mathcal B$ 把 $\alpha\colon x\to y$ 送到 $f\colon a\to b$。另有一条态射 $\beta\colon z\to y$。假设我们已经把 $p(\beta)$ 经由 $f$ 分解了，能否把这个分解提升到 $\mathcal E$ 中？

记 $c=p(z)$。下图中已给定 $g\colon c\to a$ 和同伦 $\eta\colon p(\beta)\simeq fg$，要找的是上方的虚线。

![下方三角形由 g、f 和 p(β) 以及同伦 η 给出。上方三角形缺少从 z 到 x 的一边。](#fig-1)
*虚线应位于 $g$ 上方。上方三角形的交换同伦还须与 $\eta$ 相容。*

若对每个这样的分解，相容的提升都组成可缩生象，就称 $\alpha$ 为 **$p$-拉回态射**。

## 定义

设 $p\colon\mathcal E\to\mathcal B$ 是函子，$\alpha\colon x\to y$ 是 $\mathcal E$ 中的态射，记 $f=p(\alpha)\colon a\to b$。给定 $z\in\mathcal E$，记 $c=p(z)$。若对每个 $z$，下图都是生象的[[cartesian-square|拉回方块]]，则称 $\alpha$ 为 **$p$-拉回态射**。

![两条横向映射分别与 α 和 f 后复合，竖向映射由 p 诱导。](#fig-def)
*函子 $p$ 与复合相容，给出方块的交换同伦。*

## 等价刻画

右上角和左下角在右下角上的拉回有怎样的点？恰好是开头给定的三项数据 $(\beta,g,\eta)$。因此，定义要求从左上角到这个拉回的典范映射在每个 $(\beta,g,\eta)$ 处的[[fiber|纤维]]都可缩。

纤维中的一点给出 $\tilde g\colon z\to x$ 以及同伦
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

**取箭头的终点.** 取 $p=\operatorname{ev}_1\colon\operatorname{Fun}([1],\mathcal B)\to\mathcal B$。从 $r\colon X\to a$ 到 $s\colon Y\to b$ 的态射 $\alpha$ 是一个交换方块。

![从 X 到 Y 的 u 和从 a 到 b 的 f 分别是上边和下边，竖向是 r 和 s。](#fig-square)
*投影 $p$ 取出下边 $f$。态射 $\alpha$ 是 $p$-拉回态射当且仅当这个方块是拉回方块。*

先设方块是拉回。给定 $t\colon Z\to c$ 和 $g\colon c\to a$，要把下边为 $fg$ 的外框经由 $\alpha$ 分解，需补出虚线 $w$。

![已知外框从 t 到 s，右方块是拉回，虚线 w 从 Z 指向 X。](#fig-test)
*给定 $v$、$g$ 和同伦 $sv\simeq fgt$，由右方块的泛性质，$w$ 连同相容同伦的选法组成可缩生象。*

反过来，若 $\alpha$ 是 $p$-拉回态射，在定义中取 $z=\operatorname{id}_Z$。从 $\operatorname{id}_Z$ 到 $r$ 作方块，一旦给出上边 $Z\to X$，下边连同交换同伦的选法就组成可缩生象。因此
$$
\operatorname{Map}_{\mathcal E}(\operatorname{id}_Z,r)
\simeq\operatorname{Map}_{\mathcal B}(Z,X).
$$
对 $s$ 也一样。于是定义中的方块就是从 $Z$ 映入原方块所得的拉回方块。由于 $Z$ 任意，原方块也是拉回。

**两种失败.** 在经典概形范畴中取 $a=b=Y=\operatorname{Spec}k$，其中 $k$ 是域，$f,s$ 都取恒等态射。要把恒等方块经由 $\alpha$ 分解，就要选 $X$ 的一个 $k$-点。若 $X=\varnothing$，无从选择。若 $X=\mathbb A^1_k$，则 $0$ 和 $1$ 就是两种不同的选择。

## 性质

**拉回提升的唯一性.** 固定 $f\colon a\to b$ 和 $b$ 上方的 $y$。若 $x\to y$ 和 $x'\to y$ 都是 $f$ 上方的 $p$-拉回态射，就可以沿 $\operatorname{id}_a$ 把它们相互分解。再把分解复合起来，由于每条态射经自身分解的方式组成可缩生象，两个复合都同伦于恒等态射。故所得的比较是纤维 $\mathcal E_a$ 中的等价，连同相容同伦在内，所有这样的比较组成可缩生象。

**复合与消去.** 在 $\mathcal E$ 中取 $w\xrightarrow{\alpha}x\xrightarrow{\beta}y$。若 $\beta$ 是 $p$-拉回态射，把定义中的方块拼起来就得到下图。

![两个后复合方块沿中间的 p 拼在一起，右方块标为拉回。](#fig-2)
*记 $p(w)=a'$、$p(x)=a$、$p(y)=b$。右方块是拉回，故左方块是拉回当且仅当外矩形是拉回。*

因此 $\beta\alpha$ 是 $p$-拉回态射当且仅当 $\alpha$ 是。特别地，两个 $p$-拉回态射的复合仍是 $p$-拉回态射。

**等价上方的态射.** 若 $p(\alpha)$ 是等价，则定义中的下边是等价。方块是拉回当且仅当上边也是等价。对每个 $z$ 用这个判据，由 [[yoneda-lemma|Yoneda 引理]]可知，此时 $\alpha$ 是 $p$-拉回态射当且仅当它本身是等价。前例中，$\mathbb A^1_k\to\operatorname{Spec}k$ 就不是同构。

## 关联

若每个 $f\colon a\to b$ 和每个 $b$ 上方的 $y$ 都有以 $y$ 为终点的 $p$-拉回提升，就称 $p$ 为[[cartesian-fibration|拉回纤维化]]。例如，概形上的拟凝聚层可以沿概形态射拉回。固定起点并反转泛性质中的箭头，就得到对偶的 [[cocartesian-arrow|$p$-推出态射]]。

# cartesian arrow

Let $p\colon\mathcal E\to\mathcal B$ take $\alpha\colon x\to y$ to $f\colon a\to b$. Given another morphism $\beta\colon z\to y$, suppose we have factored $p(\beta)$ through $f$. Can we lift this factorization to $\mathcal E$?

Write $c=p(z)$. We are given $g\colon c\to a$ and a homotopy $\eta\colon p(\beta)\simeq fg$ in the lower triangle. We seek the dashed arrow above it.

![The lower triangle consists of g, f and p(β) with a homotopy η. The side from z to x is missing in the upper triangle.](#fig-1)
*The dashed arrow must lie over $g$. The homotopy making the upper triangle commute must agree with $\eta$ downstairs.*

We call $\alpha$ **$p$-cartesian** if the anima of compatible lifts is contractible for every such factorization.

## Definition

Let $p\colon\mathcal E\to\mathcal B$ be a functor and $\alpha\colon x\to y$ a morphism in $\mathcal E$. Write $f=p(\alpha)\colon a\to b$. Then $\alpha$ is **$p$-cartesian** if for every $z\in\mathcal E$ with $c=p(z)$ the following square of animae is a [[cartesian-square|pullback]].

![The horizontal maps postcompose with α and f. Both vertical maps are induced by p.](#fig-def)
*The square commutes by compatibility of $p$ with composition.*

## Equivalent characterizations

A point of the pullback of the upper right and lower left corners over the lower right corner is exactly a triple $(\beta,g,\eta)$ as in the introduction. Thus the canonical map from the upper left corner to that pullback must have contractible [[fiber|fiber]] over every such triple.

A point of this fiber gives a map $\tilde g\colon z\to x$ and homotopies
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

**Evaluation at the endpoint.** Take $p=\operatorname{ev}_1\colon\operatorname{Fun}([1],\mathcal B)\to\mathcal B$. A morphism $\alpha$ from $r\colon X\to a$ to $s\colon Y\to b$ is a commutative square.

![The top and bottom maps are u and f, respectively. The vertical maps are r and s.](#fig-square)
*The projection $p$ picks out the bottom map $f$. The morphism $\alpha$ is $p$-cartesian exactly when this square is a pullback.*

First suppose the square is a pullback. Fix $t\colon Z\to c$ and $g\colon c\to a$. To factor the outer square with bottom edge $fg$ through $\alpha$, we seek the dashed map $w$.

![The outer square goes from t to s. The right square is a pullback. The dashed map w goes from Z to X.](#fig-test)
*Given $v$, $g$ and a homotopy $sv\simeq fgt$, the right pullback makes the anima of choices of $w$ with its compatibility data contractible.*

Conversely, suppose $\alpha$ is $p$-cartesian. Test the definition on $z=\operatorname{id}_Z$. In a square from $\operatorname{id}_Z$ to $r$, fixing the top edge $Z\to X$ leaves a contractible choice of bottom edge and homotopy. Thus
$$
\operatorname{Map}_{\mathcal E}(\operatorname{id}_Z,r)
\simeq\operatorname{Map}_{\mathcal B}(Z,X).
$$
The same holds for $s$. The defining pullback square is therefore the result of mapping $Z$ into the original square. Since $Z$ was arbitrary, the original square is a pullback.

**Two ways to fail.** In the ordinary category of schemes let $a=b=Y=\operatorname{Spec}k$ for a field $k$, and let $f,s$ be identities. Factoring the identity square through $\alpha$ amounts to choosing a $k$-point of $X$. For $X=\varnothing$ none exists. For $X=\mathbb A^1_k$, the points $0$ and $1$ already give two distinct choices.

## Properties

**Uniqueness of cartesian lifts.** Fix $f\colon a\to b$ and $y$ over $b$. Two $p$-cartesian arrows $x\to y$ and $x'\to y$ over $f$ factor through one another over $\operatorname{id}_a$. The composites are homotopic to the identities since each arrow has a contractible anima of factorizations through itself over $\operatorname{id}_a$. The resulting comparisons are equivalences in the fiber $\mathcal E_a$ and form a contractible anima when taken together with the compatibility data.

**Composition and cancellation.** Consider $w\xrightarrow{\alpha}x\xrightarrow{\beta}y$ in $\mathcal E$ with $\beta$ $p$-cartesian. Paste the two squares in the definition.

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
c \arrow[r,"g"'] & a \arrow[r,"f"'] & b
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
  \draw[->, very thick, teal!65!black] (x) -- node[below] {$\alpha$} node[above, font=\scriptsize] {$\text{拉回}$} (y);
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
  \draw[->, very thick, teal!65!black] (x) -- node[below] {$\alpha$} node[above, font=\scriptsize] {$\text{cart}$} (y);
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
