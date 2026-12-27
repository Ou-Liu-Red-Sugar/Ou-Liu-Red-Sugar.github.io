+++
order = 22
catalog_order = 24
related = ["cocartesian-arrow", "cartesian-fibration", "category-of-elements", "grothendieck-construction", "straightening", "extension-of-scalars", "left-fibration", "cartesian-square", "motivic-space"]
glossary = ["I:cocartesian fibration"]
tags = ["G4YW", "GURB"]

[[references]]
author = "Rune Haugseng"
title = "Yet another introduction to ∞-categories"
url = "https://runegha.folk.ntnu.no/naivecat_web.pdf"
lang = "en"
locators = [{page = 66, locator = "Definition 3.5.7"}, {page = 67, locator = "Corollary 3.5.11"}, {page = 68, locator = "Observation 3.5.13"}, {page = 69, locator = "Proposition 3.5.15"}]
+++

# 推出纤维化

给定函数 $f\colon A\to B$，在 $A$ 中选定基点 $a$。要使 $f$ 保持基点，$B$ 的基点就只能选 $f(a)$。这样我们把 $f$ 提升为带基点集合之间的映射。

再取函数 $g\colon B\to C$，在 $C$ 中选定基点 $c$。若复合 $gf$ 保持基点，就有 $g(f(a))=c$，所以 $g$ 本身也保持基点。这样就能在带基点集合的范畴中补全下面的三角形。

![上边和斜边是给定的保基点映射。虚线由 g 给出。](#fig-points)
*要求忘掉基点后得到给定的 $g$，虚线就只有一种补法。*

从任意带基点集合 $(A,a)$ 出发，沿任意函数 $f\colon A\to B$，都能找到有这种延拓性质的提升。因此，忘掉基点的函子 $\mathsf{Set}_*\to\mathsf{Set}$ 是**推出纤维化**。

## 定义

设 $p\colon\mathcal E\to\mathcal B$ 是函子。对 $a\in\mathcal B$，记 $a$ 上方的纤维为
$$
\mathcal E_a=\mathcal E\times_{\mathcal B}\{a\}.
$$
若对每个 $f\colon a\to b$ 和每个 $x\in\mathcal E_a$，都存在从 $x$ 出发、位于 $f$ 上方的 [[cocartesian-arrow|$p$-推出态射]] $\alpha_x\colon x\to f_!x$，则称 $p$ 为**推出纤维化**，称 $\alpha_x$ 为 $f$ 的推出提升。

这里 $f_!x$ 表示提升的终点。对 $z\in\mathcal E$，记 $c=p(z)$。推出态射的条件是，对每个 $z$，下图都是生象的[[cartesian-square|拉回方块]]。

![从 f_!x 和 x 到 z 的两个映射生象沿 p 映到下方，横向分别与 α_x 和 f 预复合。](#fig-maps)
*右上角的 $\beta\colon x\to z$、左下角的 $g\colon b\to c$ 和同伦 $p(\beta)\simeq gf$ 给出拉回中的一点。它在左上角的全部提升组成可缩生象。*

## 例子

**带基点集合.** 开头的两个范畴都是经典范畴，映射生象都是静止的。此时给出 $p(\beta)\simeq gf$ 只需 $p(\beta)=gf$，可缩性则要求恰有一种补法。取 $\beta$ 为三角形的斜边，所求的延拓就是保基点的 $g$。

若先指定终点 $(B,b)$，情况就不同了。要把 $f$ 提升为保基点的映射，须在 $f^{-1}(b)$ 中选一个基点。原像为空时没有提升。若原像中有两个不同的点 $a_1,a_2$，选择 $a_1$ 就得到下图的底边。

![两个不同的基点 a₁ 和 a₂ 都映到 b。虚线若存在，必须在 A 的恒等映射上方。](#fig-fail)
*若底边是拉回提升，就能在 $\operatorname{id}_A$ 上方补出虚线。但恒等映射把 $a_2$ 送到自身，不能把它送到 $a_1$。*

对原像中任意一个点，都能用另一个点作同样的检验。因此当原像中至少有两个点时，虽然有提升，却没有拉回提升。

**带基点生象.** 在 $\mathsf{An}_*\to\mathsf{An}$ 中，要把 $f\colon X\to Y$ 提升为从 $(X,x)$ 到 $(Y,y)$ 的态射，须给出一条路径 $f(x)\simeq y$。取 $y=f(x)$，再选常值路径，就得到了推出提升。

任取带基点生象 $(Z,z)$，在定义的方块中固定左下角的一点 $g\colon Y\to Z$。下标 $g$ 和 $gf$ 分别表示取两个映射生象在相应映射处的纤维。两边的点都是从 $g(f(x))$ 到 $z$ 的路径。沿所选提升预复合，只在路径开头添一段常值路径，因而诱导等价
$$
\begin{aligned}
&\operatorname{Map}_{g}((Y,f(x)),(Z,z))\\
&\quad\simeq\operatorname{Path}_{Z}(g(f(x)),z)\\
&\quad\simeq\operatorname{Map}_{gf}((X,x),(Z,z)).
\end{aligned}
$$
这就验证了方块在每个 $g$ 上方都诱导纤维间的等价，所以它是拉回方块。

## 性质

**分解.** 设 $p$ 是推出纤维化，$\varphi\colon x\to y$ 位于 $f\colon a\to b$ 上方。取一条从 $x$ 出发的推出提升 $\alpha_x$。在定义的方块中令 $z=y$，再取左下角 $\operatorname{id}_b$ 上方的纤维，得到
$$
\operatorname{Map}_{\mathcal E_b}(f_!x,y)
\xrightarrow[\sim]{-\circ\alpha_x}
\operatorname{Map}_{f}(x,y).
$$
右边是 $\operatorname{Map}_{\mathcal E}(x,y)$ 在 $f$ 上方的纤维。把 $\varphi$ 沿这个等价送回左边，就得到下图中纤维 $\mathcal E_b$ 内的态射 $v$。

![从 x 到 y 的 φ 先经推出提升到 f_!x，再经右侧纤维内的虚线 v 到 y。](#fig-1)
*虚线 $v$ 连同 $f$ 上方的同伦 $v\alpha_x\simeq\varphi$ 组成可缩生象。*

**协变运输.** 固定 $f\colon a\to b$。给定纤维 $\mathcal E_a$ 中的态射 $u\colon x_1\to x_2$，怎样把它送到一条从 $f_!x_1$ 到 $f_!x_2$ 的态射？由于 $u$ 位于 $\operatorname{id}_a$ 上方，复合 $\alpha_{x_2}u$ 位于 $f$ 上方，可以经由 $\alpha_{x_1}$ 分解。

![左图中，复合 α_{x₂}u 沿 α_{x₁} 分解，得到虚线。右图是左图在 p 下的像，两条横边都是 f，两条竖边都是恒等态射。](#fig-2)
*左图的虚线给出 $f_!(u)$。右图表明它位于 $\operatorname{id}_b$ 上方，因此是 $\mathcal E_b$ 中的态射。*

记 $\mathcal L_f$ 为 $f$ 的推出提升所成的范畴。其中的态射是左图那样的交换方块，连同它在 $p$ 下的像与右图的认同。分别取提升的起点和终点，得到
$$
\mathcal E_a\xleftarrow[\sim]{e_0}\mathcal L_f\xrightarrow{e_1}\mathcal E_b.
$$
每个 $x\in\mathcal E_a$ 都是某条推出提升的起点，所以 $e_0$ 本质满。给定两条提升和它们的起点之间的态射 $u$，补全方块的所有选择组成可缩生象。事实上，这就是上面分解公式中的等价在 $\alpha_{x_2}u$ 处的纤维。由此可知 $e_0$ 还全忠实。于是 $e_0$ 是等价，所求的运输函子就是 $f_!=e_1e_0^{-1}$。

沿 $a\xrightarrow f b\xrightarrow g c$ 逐次取推出提升，复合仍是推出提升。与直接沿 $gf$ 取的提升比较，再考虑恒等态射本身给出的提升，就得到自然等价
$$
g_! f_!\simeq(gf)_!,\qquad
(\operatorname{id}_a)_!\simeq\operatorname{id}_{\mathcal E_a}.
$$
比较态射连同相容同伦的选法组成可缩生象，因此这些比较与更长的复合也相容。

**左纤维化.** 设 $p$ 是推出纤维化。若各纤维都是生象，分解图中的 $v$ 就是等价。等价是推出态射，而推出态射的复合仍是推出态射，故每条 $\varphi$ 都是 $p$-推出态射。于是 $p$ 是[[left-fibration|左纤维化]]。

## 关联

**直化.** 设 $\mathcal B$ 是小范畴，记 $\mathsf{Cocart}(\mathcal B)$ 为 $\mathcal B$ 上纤维小的推出纤维化所成的范畴。态射是 $\mathcal B$ 上保持推出态射的函子。[[straightening|直化]]把 $p$ 送到协变函子 $F$，其中 $F(a)=\mathcal E_a$、$F(f)=f_!$。这样得到等价
$$
\mathsf{Cocart}(\mathcal B)\simeq\operatorname{Fun}(\mathcal B,\mathsf{Cat}).
$$
沿 $u\colon\mathcal B'\to\mathcal B$ 作基变换，对应于把 $F$ 换成 $F\circ u$。所得的投影仍是推出纤维化。

只把各纤维换成反范畴，对应于把 $F$ 换成 $(-)^{\mathrm{op}}\circ F$，底范畴仍是 $\mathcal B$。若将整个函子取反，$p^{\mathrm{op}}\colon\mathcal E^{\mathrm{op}}\to\mathcal B^{\mathrm{op}}$ 就是[[cartesian-fibration|拉回纤维化]]。

**运输的例子.** 开头的投影在 $A$ 上方的纤维是以 $A$ 为对象集的离散范畴。沿 $f$ 的运输把 $a$ 送到 $f(a)$。因此这个投影的直化把每个集合看成离散范畴，把每个函数看成相应的函子。在足够大的宇宙中，带基点集合的范畴就是 $\operatorname{id}_{\mathsf{Set}}$ 的[[category-of-elements|元素范畴]]。

在模的全范畴中，沿交换环同态 $A\to B$ 的运输是[[extension-of-scalars|纯量扩张]] $M\mapsto B\otimes_A M$。

在母题同伦论中，设 $f\colon T\to S$ 是拟紧拟分离概形之间的有限表现光滑态射。沿 $f$ 运输[[motivic-space|母题空间]]，用的是拉回 $f^*$ 的左伴随
$$
f_\sharp\colon\mathsf H(T)\longrightarrow\mathsf H(S).
$$
例如，有限表现光滑 $T$-概形 $X$ 给出 $\mathsf H(T)$ 中的对象。对它施以 $f_\sharp$，就得到复合 $X\to T\to S$ 所给出的母题空间。

# cocartesian fibration

Let $f\colon A\to B$ be a function and choose a basepoint $a$ in $A$. The only basepoint in $B$ that makes $f$ a pointed map is $f(a)$. This gives a lift of $f$ to the category of pointed sets.

Now take $g\colon B\to C$ and choose a basepoint $c$ in $C$. If $gf$ preserves the basepoint, then $g(f(a))=c$, so $g$ preserves the basepoint as well. We can therefore complete the triangle in pointed sets.

![The top and diagonal arrows are given pointed maps. The dashed arrow is induced by g.](#fig-points)
*There is exactly one way to fill the triangle over the specified function $g$.*

For every $(A,a)$ and every $f$ out of $A$ we have a lift with this extension property. Thus the functor $\mathsf{Set}_*\to\mathsf{Set}$ that forgets the basepoint is a **cocartesian fibration**.

## Definition

Let $p\colon\mathcal E\to\mathcal B$ be a functor. For $a\in\mathcal B$, write
$$
\mathcal E_a=\mathcal E\times_{\mathcal B}\{a\}.
$$
We call $p$ a **cocartesian fibration** if for every $f\colon a\to b$ and every $x$ in the fiber $\mathcal E_a$ there is a [[cocartesian-arrow|$p$-cocartesian arrow]] $\alpha_x\colon x\to f_!x$ over $f$. We call $\alpha_x$ a cocartesian lift of $f$.

Here $f_!x$ denotes the endpoint of the lift. For $z\in\mathcal E$ put $c=p(z)$. The condition on $\alpha_x$ is that the following square of animae be a [[cartesian-square|pullback]] for every such $z$.

![The horizontal maps precompose with the lift and with f. The vertical maps are induced by p.](#fig-maps)
*A map $\beta\colon x\to z$ in the upper right, a map $g\colon b\to c$ in the lower left and a homotopy $p(\beta)\simeq gf$ specify a point of the pullback. Its lifts to the upper left form a contractible anima.*

## Examples

**Pointed sets.** Both categories in the opening example are ordinary categories. Their mapping animae are static, so the homotopy condition reduces to $p(\beta)=gf$ and contractibility means that there is exactly one extension. Taking $\beta$ to be the diagonal of the opening triangle, we recover the pointed map $g$ as the unique extension.

The situation changes if we prescribe the endpoint $(B,b)$. To lift $f$ we must choose a basepoint in $f^{-1}(b)$. If the fiber is empty, no lift exists. If it contains distinct points $a_1,a_2$, choosing $a_1$ gives the bottom arrow below.

![Two distinct basepoints a₁ and a₂ map to b. The dashed arrow would have to lie over the identity of A.](#fig-fail)
*If the lower arrow were cartesian, the dashed map would have to send $a_2$ to $a_1$. But $\operatorname{id}_A$ fixes $a_2$.*

Whichever point we choose, we can use a different point to run the same test. Thus a fiber with at least two points admits lifts, but none is cartesian.

**Pointed animae.** For $\mathsf{An}_*\to\mathsf{An}$, lifting $f\colon X\to Y$ to a map from $(X,x)$ to $(Y,y)$ amounts to choosing a path $f(x)\simeq y$. Taking $y=f(x)$ and the constant path gives a cocartesian lift.

Fix a pointed anima $(Z,z)$ and a map $g\colon Y\to Z$. The subscripts $g$ and $gf$ denote fibers over the indicated maps. Both fibers consist of paths from $g(f(x))$ to $z$. Precomposition with the chosen lift prepends a constant path and is therefore an equivalence.
$$
\begin{aligned}
&\operatorname{Map}_{g}((Y,f(x)),(Z,z))\\
&\quad\simeq\operatorname{Path}_{Z}(g(f(x)),z)\\
&\quad\simeq\operatorname{Map}_{gf}((X,x),(Z,z)).
\end{aligned}
$$
Thus the square induces an equivalence on fibers over each $g$, so it is a pullback.

## Properties

**Factorization.** Let $p$ be a cocartesian fibration and let $\varphi\colon x\to y$ lie over $f\colon a\to b$. Choose a cocartesian lift $\alpha_x$ of $f$ starting at $x$. Set $z=y$ in the defining square and take fibers over $\operatorname{id}_b$ in the lower left to obtain
$$
\operatorname{Map}_{\mathcal E_b}(f_!x,y)
\xrightarrow[\sim]{-\circ\alpha_x}
\operatorname{Map}_{f}(x,y).
$$
The right side is the fiber of $\operatorname{Map}_{\mathcal E}(x,y)$ over $f$. The map corresponding to $\varphi$ on the left is the dashed arrow $v$ in $\mathcal E_b$ below.

![The map φ factors through the cocartesian lift out of x followed by a dashed arrow v in the fiber over b.](#fig-1)
*The choices of $v$ together with a homotopy $v\alpha_x\simeq\varphi$ over $f$ form a contractible anima.*

**Covariant transport.** Fix $f\colon a\to b$. Given a morphism $u\colon x_1\to x_2$ in $\mathcal E_a$, how do we get a morphism from $f_!x_1$ to $f_!x_2$? Since $u$ lies over $\operatorname{id}_a$, the composite $\alpha_{x_2}u$ lies over $f$, so it factors through $\alpha_{x_1}$.

![The left square shows the factorization giving the dashed arrow. Its image under p is the square on the right, with f across both rows and identities down both columns.](#fig-2)
*The dashed arrow $f_!(u)$ lies over $\operatorname{id}_b$, so it is a morphism in $\mathcal E_b$.*

Let $\mathcal L_f$ be the category of cocartesian lifts of $f$. Its morphisms are commutative squares as on the left, together with an identification of their images under $p$ with the square on the right. Evaluation at the two endpoints gives functors
$$
\mathcal E_a\xleftarrow[\sim]{e_0}\mathcal L_f\xrightarrow{e_1}\mathcal E_b.
$$
Every $x\in\mathcal E_a$ is the starting object of a cocartesian lift of $f$, so $e_0$ is essentially surjective. Given two lifts and any map $u$ between their starting objects, the anima of ways to complete the square is contractible. Indeed, it is the fiber of the equivalence in the factorization formula over $\alpha_{x_2}u$. Thus $e_0$ is fully faithful as well. It follows that $e_0$ is an equivalence, and the transport functor is $f_!=e_1e_0^{-1}$.

Along $a\xrightarrow f b\xrightarrow g c$ the composite of two cocartesian lifts is again cocartesian. Comparing it with a lift along $gf$ gives the first natural equivalence below. Taking identity arrows as lifts gives the second.
$$
g_! f_!\simeq(gf)_!,\qquad
(\operatorname{id}_a)_!\simeq\operatorname{id}_{\mathcal E_a}.
$$
These comparisons are coherent for longer composites because the choices of comparison maps and their compatibility homotopies form a contractible anima.

**Left fibrations.** Suppose $p$ is a cocartesian fibration. If every fiber is an anima, the map $v$ in the factorization is an equivalence. Equivalences are cocartesian and cocartesian arrows are closed under composition, so every $\varphi$ is $p$-cocartesian. Thus $p$ is a [[left-fibration|left fibration]].

## Connections

**Straightening.** For a small category $\mathcal B$, let $\mathsf{Cocart}(\mathcal B)$ denote the category of cocartesian fibrations over $\mathcal B$ with small fibers. Morphisms are functors over $\mathcal B$ preserving cocartesian arrows. [[straightening|Straightening]] takes $p$ to the covariant functor $F$ given by $F(a)=\mathcal E_a$ and $F(f)=f_!$. This gives an equivalence
$$
\mathsf{Cocart}(\mathcal B)\simeq\operatorname{Fun}(\mathcal B,\mathsf{Cat}).
$$
Base change along $u\colon\mathcal B'\to\mathcal B$ corresponds to replacing $F$ by $F\circ u$. The resulting projection is again a cocartesian fibration.

Taking opposites in each fiber corresponds to replacing $F$ by $(-)^{\mathrm{op}}\circ F$, leaving $\mathcal B$ unchanged. Taking the opposite of the whole functor gives a [[cartesian-fibration|cartesian fibration]] $p^{\mathrm{op}}\colon\mathcal E^{\mathrm{op}}\to\mathcal B^{\mathrm{op}}$.

**Examples of transport.** The fiber over $A$ in the opening example is the discrete category on $A$. Transport along $f$ sends $a$ to $f(a)$. Straightening this projection thus gives the functor that views sets as discrete categories and functions as functors between them. In a sufficiently large universe, pointed sets form the [[category-of-elements|category of elements]] of $\operatorname{id}_{\mathsf{Set}}$.

In the total category of modules, transport along a map of commutative rings $A\to B$ is [[extension-of-scalars|extension of scalars]], $M\mapsto B\otimes_A M$.

In motivic homotopy theory, let $f\colon T\to S$ be a smooth morphism of finite presentation between quasi-compact, quasi-separated schemes. Transport of [[motivic-space|motivic spaces]] along $f$ is given by the left adjoint to pullback $f^*$,
$$
f_\sharp\colon\mathsf H(T)\longrightarrow\mathsf H(S).
$$
For instance, a smooth $T$-scheme $X$ of finite presentation gives an object of $\mathsf H(T)$. Applying $f_\sharp$ gives the motivic space associated to the composite $X\to T\to S$.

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

```tikz fig-1
\begin{tikzpicture}[>=stealth, font=\small]
  \fill[teal!8, draw=teal!65!black, rounded corners=7pt] (-0.75,1.25) rectangle (0.75,3.45);
  \fill[teal!8, draw=teal!65!black, rounded corners=7pt] (2.85,1.25) rectangle (4.35,3.45);
  \node[teal!65!black] at (0,3.75) {$\mathcal{E}_a$};
  \node[teal!65!black] at (3.6,3.75) {$\mathcal{E}_b$};
  \node (x) at (0,1.75) {$x$};
  \node (fx) at (3.6,1.75) {$f_! x$};
  \node (y) at (3.6,3.0) {$y$};
  \draw[->, thick] (x) -- node[above left=-1pt] {$\varphi$} (y);
  \draw[->, very thick, teal!65!black] (x) -- node[below] {$\alpha_x$} (fx);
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
\begin{tikzcd}[column sep=2.4em, row sep=2.1em]
x_1 \arrow[r, "\alpha_{x_1}"] \arrow[d, "u"'] & f_!x_1 \arrow[d, dashed, "f_!(u)"] &[3.5em] a \arrow[r, "f"] \arrow[d, "\operatorname{id}_a"'] & b \arrow[d, "\operatorname{id}_b"] \\
x_2 \arrow[r, "\alpha_{x_2}"'] & f_!x_2 & a \arrow[r, "f"'] & b
\end{tikzcd}
```
