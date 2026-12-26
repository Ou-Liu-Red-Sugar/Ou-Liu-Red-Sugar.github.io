+++
order = 22
catalog_order = 24
related = ["cocartesian-arrow", "cartesian-fibration", "category-of-elements", "grothendieck-construction", "straightening", "extension-of-scalars"]
glossary = ["I:cocartesian fibration"]
tags = ["GURB"]

[[references]]
author = "Rune Haugseng"
title = "Yet another introduction to ∞-categories"
url = "https://runegha.folk.ntnu.no/naivecat_web.pdf"
lang = "en"
locators = [{page = 66, locator = "Definition 3.5.7"}, {page = 67, locator = "Corollary 3.5.11"}, {page = 68, locator = "Observation 3.5.13"}]
+++

# 推出纤维化

给定函数 $f\colon A\to B$，在 $A$ 中选定基点 $a$。要使 $f$ 保持基点，$B$ 的基点就只能选 $f(a)$。这样我们把 $f$ 提升为带基点集合之间的映射。

再取函数 $g\colon B\to C$。若 $gf$ 把 $a$ 送到 $C$ 的基点 $c$，那么 $g$ 就把 $f(a)$ 送到 $c$。因此，下面的三角形在带基点集合的范畴里也能补全。

![上边和斜边是给定的保基点映射。虚线由 g 给出。](#fig-points)
*要求忘掉基点后得到给定的 $g$，虚线就只有一种补法。*

我们可以从任意 $(A,a)$ 出发，沿任意 $f$ 取到有这种延拓性质的提升。因此，忘掉基点的函子 $\mathsf{Set}_*\to\mathsf{Set}$ 是**推出纤维化**。

## 定义

设 $p\colon\mathcal E\to\mathcal B$ 是函子，记 $a$ 上方的纤维为
$$
\mathcal E_a=\mathcal E\times_{\mathcal B}\{a\}.
$$
若对每个 $f\colon a\to b$ 和每个 $x\in\mathcal E_a$，都存在从 $x$ 出发、位于 $f$ 上方的 [[cocartesian-arrow|$p$-推出态射]] $\alpha_x\colon x\to f_!x$，则称 $p$ 为**推出纤维化**，称 $\alpha_x$ 为 $f$ 的推出提升。

这里要求对每个 $z\in\mathcal E$，下图都是生象的拉回方块。

![从 f_!x 和 x 到 z 的两个映射生象沿 p 映到下方，横向分别与 α_x 和 f 预复合。](#fig-maps)
*取 $c=p(z)$。给定右上角的一条态射和左下角的 $g$，还需指定它们在右下角的像之间的路径。*

## 例子

**带基点集合.** 开头的两个范畴都是经典范畴，映射生象静止。因此相容路径只要求两个像相等，而延拓组成可缩生象就意味着延拓存在且唯一。

若先指定终点 $(B,b)$，情况就不同了。提升 $f$ 需要在 $f^{-1}(b)$ 中选一点。原像为空时连提升都不存在，原像有两个或更多点时虽有提升，却没有拉回提升。

![两个不同的基点 a₁ 和 a₂ 都映到 b。虚线若存在，必须在 A 的恒等映射上方。](#fig-fail)
*若下边是拉回提升，虚线就得把 $a_2$ 送到 $a_1$。但 $\operatorname{id}_A$ 固定 $a_2$。*

**带基点生象.** 在 $\mathsf{An}_*\to\mathsf{An}$ 中，$f\colon X\to Y$ 上方从 $(X,x)$ 到 $(Y,y)$ 的态射由一条路径 $f(x)\simeq y$ 给出。取 $y=f(x)$ 及常值路径就得到推出提升。事实上，对任意 $g\colon Y\to Z$ 和 $z\in Z$，沿这个提升预复合，只在路径开头添一段常值路径，因而在相应的纤维间诱导等价
$$
\operatorname{Map}_{g}((Y,f(x)),(Z,z))
\simeq \operatorname{Path}_{Z}(g(f(x)),z)
\simeq \operatorname{Map}_{gf}((X,x),(Z,z)).
$$

## 性质

**分解.** 设 $p$ 是推出纤维化，$\varphi\colon x\to y$ 位于 $f\colon a\to b$ 上方。在定义的方块中取 $z=y$，再取 $\operatorname{id}_b$ 上方的纤维，就得到
$$
\operatorname{Map}_{\mathcal E_b}(f_!x,y)
\xrightarrow[\sim]{-\circ\alpha_x}
\operatorname{Map}_{f}(x,y).
$$
右边是 $\operatorname{Map}_{\mathcal E}(x,y)$ 在 $f$ 上方的纤维。因而 $\varphi$ 可以分成两步。

![从 x 到 y 的 φ 先经推出提升到 f_!x，再经右侧纤维内的虚线 v 到 y。](#fig-1)
*虚线 $v$ 连同 $f$ 上方的同伦 $v\alpha_x\simeq\varphi$ 组成可缩生象。*

**协变运输.** 若 $u\colon x_1\to x_2$ 是 $\mathcal E_a$ 中的态射，把这个分解用于 $\alpha_{x_2}u$。

![左边的 u 接下方的推出提升，沿上方的推出提升分解，得到右边的虚线。](#fig-2)
*右边的 $f_!(u)$ 是纤维 $\mathcal E_b$ 内的态射。*

这样就把 $x\mapsto f_!x$ 延拓为函子 $f_!\colon\mathcal E_a\to\mathcal E_b$。沿 $a\xrightarrow f b\xrightarrow g c$ 逐次取推出提升，复合仍是推出提升。与直接沿 $gf$ 取的提升比较，就得到自然等价
$$
g_! f_!\simeq(gf)_!,\qquad
(\operatorname{id}_a)_!\simeq\operatorname{id}_{\mathcal E_a}.
$$
第二个等价来自恒等提升。这些比较与更长的复合相容，因为相容分解的选择组成可缩生象。

**左纤维化.** 设 $p$ 是推出纤维化。若各纤维都是生象，分解图中的 $v$ 就是等价。因此每条态射都是 $p$-推出态射，$p$ 是[[left-fibration|左纤维化]]。开头的投影就是一个例子，它在 $A$ 上方的纤维是静止生象 $A$。

## 关联

设 $\mathcal B$ 是小范畴。[[straightening|直化]]将推出纤维化送到上述协变函子，给出等价
$$
\mathsf{Cocart}(\mathcal B)\simeq\operatorname{Fun}(\mathcal B,\mathsf{Cat}).
$$
左边的态射是 $\mathcal B$ 上保持推出态射的函子。沿 $u\colon\mathcal B'\to\mathcal B$ 作基变换，对应于将右边的函子 $F$ 换成 $Fu$。因此基变换仍给出推出纤维化。

只把各纤维换成反范畴，对应于把 $F$ 换成 $(-)^{\mathrm{op}}\circ F$，底范畴仍是 $\mathcal B$。若将整个函子取反，$p^{\mathrm{op}}\colon\mathcal E^{\mathrm{op}}\to\mathcal B^{\mathrm{op}}$ 就是[[cartesian-fibration|拉回纤维化]]。

取足够大的宇宙，带基点集合的范畴就是 $\operatorname{id}_{\mathsf{Set}}$ 的[[category-of-elements|元素范畴]]。[[extension-of-scalars|纯量扩张]]也给出协变运输。在母题同伦论中，沿有限表现的光滑态射 $f\colon T\to S$ 作运输，用的是拉回 $f^*$ 的左伴随
$$
f_\sharp\colon\mathsf H(T)\longrightarrow\mathsf H(S).
$$

# cocartesian fibration

Let $f\colon A\to B$ be a function and choose a basepoint $a$ in $A$. The only basepoint in $B$ that makes $f$ a pointed map is $f(a)$. This gives a lift of $f$ to the category of pointed sets.

Now take a function $g\colon B\to C$. If $gf$ sends $a$ to the basepoint $c$ of $C$, then $g$ sends $f(a)$ to $c$. We can therefore complete the triangle in pointed sets.

![The top and diagonal arrows are given pointed maps. The dashed arrow is induced by g.](#fig-points)
*There is exactly one way to fill the triangle over the specified function $g$.*

For every $(A,a)$ and every $f$ out of $A$ we have a lift with this extension property. Thus the functor $\mathsf{Set}_*\to\mathsf{Set}$ that forgets the basepoint is a **cocartesian fibration**.

## Definition

Let $p\colon\mathcal E\to\mathcal B$ be a functor. Write
$$
\mathcal E_a=\mathcal E\times_{\mathcal B}\{a\}.
$$
We call $p$ a **cocartesian fibration** if for every $f\colon a\to b$ and every $x$ in the fiber $\mathcal E_a$ there is a [[cocartesian-arrow|$p$-cocartesian arrow]] $\alpha_x\colon x\to f_!x$ over $f$. We call $\alpha_x$ a cocartesian lift of $f$.

The condition on $\alpha_x$ means that the following square of animae is a pullback for every $z\in\mathcal E$.

![The horizontal maps precompose with the lift and with f. The vertical maps are induced by p.](#fig-maps)
*Here $c=p(z)$. An arrow in the upper right and a map $g$ in the lower left must come with a path between their images in the lower right.*

## Examples

**Pointed sets.** Both categories in the opening example are ordinary categories. Their mapping animae are static, so the path condition reduces to equality of the two images. Contractibility of the anima of extensions means there is exactly one extension.

The situation changes if we prescribe the endpoint $(B,b)$. To lift $f$ we need a point of $f^{-1}(b)$. An empty fiber admits no lift. A fiber with two or more points admits lifts, but none is cartesian.

![Two distinct basepoints a₁ and a₂ map to b. The dashed arrow would have to lie over the identity of A.](#fig-fail)
*If the lower arrow were cartesian, the dashed map would have to send $a_2$ to $a_1$. But $\operatorname{id}_A$ fixes $a_2$.*

**Pointed animae.** For $\mathsf{An}_*\to\mathsf{An}$ a map from $(X,x)$ to $(Y,y)$ over $f\colon X\to Y$ is a path $f(x)\simeq y$. The constant path at $y=f(x)$ gives a cocartesian lift. Indeed, for every $g\colon Y\to Z$ and $z\in Z$, precomposition with this lift simply prepends a constant path. It therefore induces an equivalence on the corresponding fibers.
$$
\operatorname{Map}_{g}((Y,f(x)),(Z,z))
\simeq \operatorname{Path}_{Z}(g(f(x)),z)
\simeq \operatorname{Map}_{gf}((X,x),(Z,z)).
$$

## Properties

**Factorization.** Let $p$ be a cocartesian fibration and $\varphi\colon x\to y$ a map over $f\colon a\to b$. Set $z=y$ in the defining square and take the fiber over $\operatorname{id}_b$ to obtain
$$
\operatorname{Map}_{\mathcal E_b}(f_!x,y)
\xrightarrow[\sim]{-\circ\alpha_x}
\operatorname{Map}_{f}(x,y).
$$
The right side is the fiber of $\operatorname{Map}_{\mathcal E}(x,y)$ over $f$. Thus $\varphi$ factors in two steps.

![The map φ factors through the cocartesian lift out of x followed by a dashed arrow v in the fiber over b.](#fig-1)
*The choices of $v$ together with a homotopy $v\alpha_x\simeq\varphi$ over $f$ form a contractible anima.*

**Covariant transport.** For a morphism $u\colon x_1\to x_2$ in $\mathcal E_a$, apply this factorization to $\alpha_{x_2}u$.

![The composite down the left and across the bottom factors through the upper lift, giving the dashed arrow on the right.](#fig-2)
*The map $f_!(u)$ belongs to the fiber $\mathcal E_b$.*

This extends $x\mapsto f_!x$ to a functor $f_!\colon\mathcal E_a\to\mathcal E_b$. Along $a\xrightarrow f b\xrightarrow g c$, the composite of two cocartesian lifts is again cocartesian. Comparing with a lift along $gf$ gives the first natural equivalence below. The second uses the identity lift.
$$
g_! f_!\simeq(gf)_!,\qquad
(\operatorname{id}_a)_!\simeq\operatorname{id}_{\mathcal E_a}.
$$
These comparisons are coherent for longer composites because the choices of compatible factorizations form a contractible anima.

**Left fibrations.** Suppose $p$ is a cocartesian fibration. If every fiber is an anima, the vertical map $v$ in the factorization is an equivalence. Hence every arrow is $p$-cocartesian and $p$ is a [[left-fibration|left fibration]]. The opening projection is an example, with the static anima $A$ as its fiber over $A$.

## Connections

For a small category $\mathcal B$, [[straightening|straightening]] takes a cocartesian fibration to its covariant transport functor and gives an equivalence
$$
\mathsf{Cocart}(\mathcal B)\simeq\operatorname{Fun}(\mathcal B,\mathsf{Cat}).
$$
Morphisms on the left are functors over $\mathcal B$ preserving cocartesian arrows. Base change along $u\colon\mathcal B'\to\mathcal B$ corresponds to precomposing $F$ on the right with $u$, so the result is again a cocartesian fibration.

Taking opposites in each fiber corresponds to replacing $F$ by $(-)^{\mathrm{op}}\circ F$, leaving $\mathcal B$ unchanged. Taking the opposite of the whole functor gives a [[cartesian-fibration|cartesian fibration]] $p^{\mathrm{op}}\colon\mathcal E^{\mathrm{op}}\to\mathcal B^{\mathrm{op}}$.

In a sufficiently large universe, pointed sets form the [[category-of-elements|category of elements]] of $\operatorname{id}_{\mathsf{Set}}$. [[extension-of-scalars|Extension of scalars]] also gives covariant transport. In motivic homotopy theory, transport along a smooth morphism $f\colon T\to S$ of finite presentation is given by the left adjoint to pullback $f^*$
$$
f_\sharp\colon\mathsf H(T)\longrightarrow\mathsf H(S).
$$

# 图源 / Figure sources

```tikz fig-points
\begin{tikzcd}
{(A,a)} \arrow[r,"f"] \arrow[dr,"gf"'] & {(B,f(a))} \arrow[d,dashed,"g"]\\
& {(C,c)}
\end{tikzcd}
```

```tikz fig-maps
\begin{tikzcd}[column sep=3.25em]
{\operatorname{Map}_{\mathcal E}(f_!x,z)} \arrow[r,"-\circ\alpha_x"] \arrow[d,"p"'] \arrow[dr,phantom,"\lrcorner",very near start] & {\operatorname{Map}_{\mathcal E}(x,z)} \arrow[d,"p"]\\
{\operatorname{Map}_{\mathcal B}(b,c)} \arrow[r,"-\circ f"'] & {\operatorname{Map}_{\mathcal B}(a,c)}
\end{tikzcd}
```

```tikz fig-fail
\begin{tikzcd}
{(A,a_2)} \arrow[d,dashed,"\operatorname{id}_A"'] \arrow[dr,"f"] & \\
{(A,a_1)} \arrow[r,"f"'] & {(B,b)}
\end{tikzcd}
```

```tikz fig-1 zh
\begin{tikzpicture}[>=stealth, font=\small]
  \fill[teal!8, draw=teal!65!black, rounded corners=7pt] (-0.75,1.25) rectangle (0.75,3.45);
  \fill[teal!8, draw=teal!65!black, rounded corners=7pt] (2.85,1.25) rectangle (4.35,3.45);
  \node[teal!65!black] at (0,3.75) {$\mathcal{E}_a$};
  \node[teal!65!black] at (3.6,3.75) {$\mathcal{E}_b$};
  \node (x) at (0,1.75) {$x$};
  \node (fx) at (3.6,1.75) {$f_! x$};
  \node (y) at (3.6,3.0) {$y$};
  \draw[->, thick] (x) -- node[above left=-1pt] {$\varphi$} (y);
  \draw[->, very thick, teal!65!black] (x) -- node[below] {$\alpha_x$} node[above, font=\scriptsize] {$\text{推出提升}$} (fx);
  \draw[->, very thick, dashed, red!62!black] (fx) -- node[right] {$v$} (y);
  \draw[dotted, gray] (0,1.2) -- (0,0.55);
  \draw[dotted, gray] (3.6,1.2) -- (3.6,0.55);
  \node (a) at (0,0.25) {$a$};
  \node (b) at (3.6,0.25) {$b$};
  \draw[->, thick, teal!65!black] (a) -- node[above] {$f$} (b);
  \draw[|->, gray!75!black] (-1.25,2.35) -- node[left] {$p$} (-1.25,0.25);
\end{tikzpicture}
```

```tikz fig-1 en
\begin{tikzpicture}[>=stealth, font=\small]
  \fill[teal!8, draw=teal!65!black, rounded corners=7pt] (-0.75,1.25) rectangle (0.75,3.45);
  \fill[teal!8, draw=teal!65!black, rounded corners=7pt] (2.85,1.25) rectangle (4.35,3.45);
  \node[teal!65!black] at (0,3.75) {$\mathcal{E}_a$};
  \node[teal!65!black] at (3.6,3.75) {$\mathcal{E}_b$};
  \node (x) at (0,1.75) {$x$};
  \node (fx) at (3.6,1.75) {$f_! x$};
  \node (y) at (3.6,3.0) {$y$};
  \draw[->, thick] (x) -- node[above left=-1pt] {$\varphi$} (y);
  \draw[->, very thick, teal!65!black] (x) -- node[below] {$\alpha_x$} node[above, font=\scriptsize] {$\text{cocartesian}$} (fx);
  \draw[->, very thick, dashed, red!62!black] (fx) -- node[right] {$v$} (y);
  \draw[dotted, gray] (0,1.2) -- (0,0.55);
  \draw[dotted, gray] (3.6,1.2) -- (3.6,0.55);
  \node (a) at (0,0.25) {$a$};
  \node (b) at (3.6,0.25) {$b$};
  \draw[->, thick, teal!65!black] (a) -- node[above] {$f$} (b);
  \draw[|->, gray!75!black] (-1.25,2.35) -- node[left] {$p$} (-1.25,0.25);
\end{tikzpicture}
```

```tikz fig-2
\begin{tikzcd}[column sep=3.4em, row sep=2.2em]
x_1 \arrow[r, "\alpha_{x_1}"] \arrow[d, "u"'] & f_! x_1 \arrow[d, dashed, "f_!(u)"] \\
x_2 \arrow[r, "\alpha_{x_2}"'] \arrow[d, mapsto, "p"'] & f_! x_2 \arrow[d, mapsto, "p"] \\
a \arrow[r, "f"'] & b
\end{tikzcd}
```
