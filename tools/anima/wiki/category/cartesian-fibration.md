+++
order = 20
catalog_order = 16
related = ["cartesian-arrow", "cocartesian-arrow", "cocartesian-fibration", "grothendieck-construction", "straightening", "total-category"]
glossary = ["I:cartesian fibration"]
tags = ["GURB"]

[[references]]
author = "Rune Haugseng"
title = "Yet another introduction to ∞-categories"
url = "https://runegha.folk.ntnu.no/naivecat_web.pdf"
lang = "en"
locators = [{page = 66, locator = "Definition 3.5.7"}, {page = 67, locator = "Corollary 3.5.11 (dual)"}, {page = 68, locator = "Observation 3.5.13 (dual)"}]
+++

# 拉回纤维化

设 $V\subseteq U$ 是空间 $X$ 的两个开集。给定 $U$ 上的向量丛 $E$，就能把它限制到 $V$ 上。包含映射 $V\hookrightarrow U$ 因而有了一个指向 $E$ 的提升 $E|_V\to E$。

这个提升有什么特殊之处？再取开集 $W\subseteq V$ 和 $W$ 上的向量丛 $G$。若丛映射 $h\colon G\to E$ 覆盖 $W\hookrightarrow U$，它的像就落在 $E|_V$ 中。

![下排是开集之间的包含映射，上排从 G 到 E 的丛映射 h 经由 E 在 V 上的限制分解。](#fig-open)
*虚线唯一地由 $h$ 确定。这就是 $E|_V\to E$ 作为拉回态射的泛性质。*

无论怎样选取开集 $V\subseteq U$ 和 $U$ 上的向量丛，都有这样的提升。我们说，忘掉向量丛只保留开集的函子是**拉回纤维化**。

## 定义

设 $p\colon\mathcal E\to\mathcal B$ 是函子，记 $b$ 上方的纤维为
$$
\mathcal E_b=\mathcal E\times_{\mathcal B}\{b\}.
$$
若对每个 $f\colon a\to b$ 和每个 $y\in\mathcal E_b$，都存在以 $y$ 为终点、位于 $f$ 上方的 [[cartesian-arrow|$p$-拉回态射]] $\alpha_y\colon f^*y\to y$，则称 $p$ 为**拉回纤维化**，称 $\alpha_y$ 为 $f$ 的拉回提升。

## 例子

**向量丛的限制.** 在开头的例子中，[[total-category|全范畴]]的对象是 $(U,E)$，态射是覆盖开集间包含映射的丛映射。对 $i\colon V\hookrightarrow U$，有
$$
\operatorname{Hom}_{i}((V,F),(U,E))
\cong \operatorname{Hom}_V(F,E|_V).
$$
左边只取位于 $i$ 上方的态射。取 $F=E|_V$，右边的恒等态射给出开头的拉回提升。这里用的是经典范畴，映射生象静止，因而要求相容的分解组成可缩生象，就等于要求分解存在且唯一。

**光滑流形.** 在箭头范畴中，取终点的函子把交换方块送到它的下边。由 [[cartesian-arrow|拉回态射的判据]]，拉回提升正是把右边与下边补成拉回方块。因此这个函子是拉回纤维化当且仅当原范畴有拉回。

在无边界光滑流形的经典范畴中，横截足以保证拉回存在，却不是必要条件。例如一条直线到平面的嵌入与自身不横截，但它与自身的拉回仍是这条直线。换成平方映射 $q(t)=t^2$，下图中的拉回就不存在了。

![假设两个平方映射有拉回 P，投影为 p₁ 与 p₂。](#fig-test)
*若 $P$ 存在，从单点映入这个方块可知，$j=(p_1,p_2)$ 将 $P$ 的点一一对应到满足 $x^2=y^2$ 的点。*

由泛性质，两条曲线 $t\mapsto(t,\pm t)$ 都能光滑地提升到 $P$，在 $t=0$ 时经过同一点 $o$。

![两条斜率为 1 和负 1 的直线交于原点，箭头标出两个速度的方向。](#fig-cross)
*微分 $d j_o$ 的像含有 $(1,1)$ 和 $(1,-1)$，它们张成 $\mathbb R^2$，故 $d j_o$ 满射。*

由浸没定理，$j(P)$ 应含原点的一个开邻域，但这两条直线合起来也不包含这样的邻域。

## 性质

**分解.** 设 $p$ 是拉回纤维化。选定提升 $\alpha_y$ 后，给定另一条位于 $f$ 上方的态射 $\varphi\colon x\to y$，可以把 $f=f\operatorname{id}_a$ 这个分解提升到 $\mathcal E$ 中。

![从 x 到 y 的 φ 先经同一纤维内的虚线 v，再经拉回提升到 y。](#fig-1)
*由 $\alpha_y$ 的泛性质，纤维 $\mathcal E_a$ 中的 $v$ 连同与底下分解相容的同伦 $\alpha_y v\simeq\varphi$ 组成可缩生象。*

**拉回函子.** 若 $u\colon y_1\to y_2$ 是 $\mathcal E_b$ 中的态射，就把上述分解用于 $u\alpha_{y_1}$。

![右边的 u 与上边的提升复合，沿下边的提升分解，得到左边的虚线。](#fig-2)
*虚线给出 $f^*(u)$。固定 $f$ 时，$f^*$ 保持态射方向。*

这样得到函子 $f^*\colon\mathcal E_b\to\mathcal E_a$。反变的是 $b\mapsto\mathcal E_b$。沿 $a\xrightarrow f b\xrightarrow g c$ 逐次拉回时，两条拉回提升的复合仍是拉回提升。与直接沿 $gf$ 的提升比较，就得到自然等价
$$
f^*g^*\simeq(gf)^*.
$$
恒等态射本身就是拉回提升，故 $(\operatorname{id}_b)^*\simeq\operatorname{id}_{\mathcal E_b}$。由于相容比较的选法组成可缩生象，这些比较与更长的复合相容。

**右纤维化.** 若每个纤维都是生象，第一张分解图中的 $v$ 就是等价。因此每条 $\varphi$ 都是拉回态射，$p$ 是[[right-fibration|右纤维化]]。

**只检验同一纤维的局限.** 若只检验 $f\colon a\to b$ 上方指向 $y$ 的态射，就漏掉了 $fg$ 上方的态射，其中 $g\colon c\to a$ 可以任取。在经典范畴中，前一种检验只要求每个这样的态射唯一地分解成纤维 $\mathcal E_a$ 中的态射与 $\alpha_y$ 的复合。看下图的偏序集，令 $p$ 把 $x,x'$ 送到 $0$，把 $y,z$ 分别送到 $1,2$。

![偏序集有两条从 x 到 z 的链，分别经过 x′ 与 y。x′ 与 y 不可比。](#fig-poset)
*$u,v$ 都通过了各自的局部检验。对 $0\to2$，通过检验的是 $k$，因为 $vu=ki$。*

从 $z$ 先后取局部提升 $v,u$ 得到 $x$，直接提升 $0\to 2$ 却得到 $x'$。比较态射 $i$ 不可逆。

事实上，$k$ 不能经由 $v$ 分解，因为没有 $x'\to y$。所以 $v$ 不是拉回态射。它又是 $1\to2$ 上方唯一的态射，因而 $p$ 不是拉回纤维化。

## 关联

设 $\mathcal B$ 是小范畴。[[straightening|直化]]把拉回纤维化送到上述反变函子，给出等价
$$
\mathsf{Cart}(\mathcal B)\simeq\operatorname{Fun}(\mathcal B^{\mathrm{op}},\mathsf{Cat}).
$$
左边的态射是 $\mathcal B$ 上保持拉回态射的函子。取足够大的宇宙，在拟紧拟分离概形上，$\mathsf{QCoh}(-)$ 和 $\mathsf{SH}(-)$ 的拉回都给出这样的例子。沿底态射向前运输则用对偶的[[cocartesian-fibration|推出纤维化]]。

# cartesian fibration

Let $V\subseteq U$ be open subsets of a space $X$. Restrict a vector bundle $E$ on $U$ to $V$. This gives a lift $E|_V\to E$ of the inclusion $V\hookrightarrow U$ ending at $E$.

What distinguishes this lift? Take a smaller open set $W\subseteq V$ and a vector bundle $G$ on $W$. Any bundle map $h\colon G\to E$ covering $W\hookrightarrow U$ has image in $E|_V$.

![The lower row consists of two open inclusions. The bundle map h from G to E factors through the restriction of E to V.](#fig-open)
*The map $h$ uniquely determines the dashed arrow. This is the universal property of $E|_V\to E$ as a cartesian arrow.*

Every inclusion admits such a lift for every bundle on the larger open set. We say that the functor sending a bundle to its open set is a **cartesian fibration**.

## Definition

Let $p\colon\mathcal E\to\mathcal B$ be a functor. Write the fiber over $b$ as
$$
\mathcal E_b=\mathcal E\times_{\mathcal B}\{b\}.
$$
We call $p$ a **cartesian fibration** if for each $f\colon a\to b$ and $y\in\mathcal E_b$ there exists a [[cartesian-arrow|$p$-cartesian arrow]] $\alpha_y\colon f^*y\to y$ over $f$ ending at $y$. We call $\alpha_y$ a cartesian lift of $f$.

## Examples

**Restriction of vector bundles.** In the opening example the [[total-category|total category]] has pairs $(U,E)$ as objects and bundle maps covering open inclusions as morphisms. For $i\colon V\hookrightarrow U$ we have
$$
\operatorname{Hom}_{i}((V,F),(U,E))
\cong \operatorname{Hom}_V(F,E|_V).
$$
The left side consists of morphisms over $i$. For $F=E|_V$, the identity on the right gives the cartesian lift above. These are ordinary categories, so the mapping animae are static. Contractibility of the anima of compatible factorizations reduces to existence and uniqueness.

**Smooth manifolds.** On an arrow category, evaluation at the endpoint sends a commutative square to its bottom edge. By the [[cartesian-arrow|criterion for cartesian arrows]], a cartesian lift completes the right and bottom edges to a pullback square. Thus evaluation is a cartesian fibration exactly when the original category has pullbacks.

In the ordinary category of smooth manifolds without boundary, transversality suffices for a pullback to exist but is not necessary. The inclusion of a line in the plane is not transverse to itself, yet its pullback along itself is that line. In contrast, for the squaring map $q(t)=t^2$ the following pullback does not exist.

![A hypothetical pullback P of the two squaring maps with projections p₁ and p₂.](#fig-test)
*If $P$ existed, testing on a point would show that $j=(p_1,p_2)$ maps the points of $P$ bijectively to the solutions of $x^2=y^2$.*

The two curves $t\mapsto(t,\pm t)$ would lift smoothly to $P$ by the universal property and pass through the same point $o$ at $t=0$.

![The lines of slopes 1 and −1 cross at the origin. The arrows indicate the two velocity vectors.](#fig-cross)
*The image of the differential $d j_o$ contains both $(1,1)$ and $(1,-1)$, which span $\mathbb R^2$. Hence the differential is surjective.*

By the submersion theorem, $j(P)$ would contain a neighborhood of the origin. The union of the two lines contains no such neighborhood.

## Properties

**Factorization.** Suppose $p$ is a cartesian fibration. Fix a lift $\alpha_y$. Given another map $\varphi\colon x\to y$ over $f$, lift the factorization $f=f\operatorname{id}_a$ to $\mathcal E$.

![The arrow φ from x to y factors through the dashed arrow v in the first fiber followed by the cartesian lift.](#fig-1)
*By the universal property of $\alpha_y$, maps $v$ in $\mathcal E_a$ with homotopies $\alpha_y v\simeq\varphi$ compatible with the given factorization form a contractible anima.*

**Pullback functors.** For a morphism $u\colon y_1\to y_2$ in $\mathcal E_b$, apply the factorization to $u\alpha_{y_1}$.

![Compose the top lift with u on the right and factor through the bottom lift to obtain the dashed arrow on the left.](#fig-2)
*The dashed map gives $f^*(u)$. For fixed $f$, the functor $f^*$ preserves the direction of morphisms.*

This gives a functor $f^*\colon\mathcal E_b\to\mathcal E_a$. The assignment $b\mapsto\mathcal E_b$ is contravariant. For $a\xrightarrow f b\xrightarrow g c$, two successive cartesian lifts compose to a cartesian lift. Comparing it with a lift along $gf$ gives the natural equivalence
$$
f^*g^*\simeq(gf)^*.
$$
Identity arrows are cartesian lifts, so $(\operatorname{id}_b)^*\simeq\operatorname{id}_{\mathcal E_b}$. Uniqueness up to contractible choice makes these comparisons coherent for longer composites.

**Right fibrations.** If every fiber is an anima, $v$ in the factorization is an equivalence. Thus every $\varphi$ is cartesian and $p$ is a [[right-fibration|right fibration]].

**Testing a single fiber.** If we only test factorizations through $\alpha_y$ for maps over $f$, we miss maps over composites $fg$ for arbitrary $g\colon c\to a$. In ordinary categories the local test only asks for a unique factorization of each such map to $y$ as a map in the fiber $\mathcal E_a$ followed by $\alpha_y$. In the poset below, let $p$ send $x,x'$ to $0$ and $y,z$ to $1,2$, respectively.

![Two chains from x to z pass through x′ and y, which are incomparable.](#fig-poset)
*Both $u$ and $v$ pass the respective local tests. Over $0\to2$, it is $k$ that passes, since $vu=ki$.*

Following the local lifts $v$ and $u$ back from $z$ gives $x$, whereas lifting $0\to2$ directly gives $x'$. The comparison $i$ is not invertible.

In fact $k$ cannot factor through $v$, since there is no map $x'\to y$. Hence $v$ is not cartesian. It is the only map over $1\to2$, so $p$ is not a cartesian fibration.

## Connections

For a small category $\mathcal B$, [[straightening|straightening]] sends a cartesian fibration to the contravariant functor above, giving an equivalence
$$
\mathsf{Cart}(\mathcal B)\simeq\operatorname{Fun}(\mathcal B^{\mathrm{op}},\mathsf{Cat}).
$$
Morphisms on the left are functors over $\mathcal B$ preserving cartesian arrows. Working in a sufficiently large universe, pullback in $\mathsf{QCoh}(-)$ and $\mathsf{SH}(-)$ on quasi-compact quasi-separated schemes gives examples. Forward transport is described by the dual notion of a [[cocartesian-fibration|cocartesian fibration]].

# 图源 / Figure sources

```tikz fig-open
\begin{tikzcd}[column sep=2.1em]
G \arrow[r,dashed] \arrow[rr,bend left=34,"h"] \arrow[d] & E|_V \arrow[r,hook] \arrow[d] \arrow[dr,phantom,"\lrcorner",very near start] & E \arrow[d]\\
W \arrow[r,hook] & V \arrow[r,hook] & U
\end{tikzcd}
```

```tikz fig-1 zh
\begin{tikzpicture}[>=stealth, font=\small]
  \fill[teal!8, draw=teal!65!black, rounded corners=7pt] (-0.75,1.25) rectangle (0.75,3.45);
  \fill[teal!8, draw=teal!65!black, rounded corners=7pt] (2.85,1.25) rectangle (4.35,3.45);
  \node[teal!65!black] at (0,3.75) {$\mathcal{E}_a$};
  \node[teal!65!black] at (3.6,3.75) {$\mathcal{E}_b$};
  \node (x) at (0,3.0) {$x$};
  \node (fy) at (0,1.75) {$f^* y$};
  \node (y) at (3.6,1.75) {$y$};
  \draw[->, thick] (x) -- node[above right=-1pt] {$\varphi$} (y);
  \draw[->, very thick, dashed, red!62!black] (x) -- node[left] {$v$} (fy);
  \draw[->, very thick, teal!65!black] (fy) -- node[below] {$\alpha_y$} node[above, font=\scriptsize] {$\text{拉回提升}$} (y);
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
  \node (x) at (0,3.0) {$x$};
  \node (fy) at (0,1.75) {$f^* y$};
  \node (y) at (3.6,1.75) {$y$};
  \draw[->, thick] (x) -- node[above right=-1pt] {$\varphi$} (y);
  \draw[->, very thick, dashed, red!62!black] (x) -- node[left] {$v$} (fy);
  \draw[->, very thick, teal!65!black] (fy) -- node[below] {$\alpha_y$} node[above, font=\scriptsize] {$\text{cartesian}$} (y);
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
f^* y_1 \arrow[r, "\alpha_{y_1}"] \arrow[d, dashed, "f^*(u)"'] & y_1 \arrow[d, "u"] \\
f^* y_2 \arrow[r, "\alpha_{y_2}"'] \arrow[d, mapsto, "p"'] & y_2 \arrow[d, mapsto, "p"] \\
a \arrow[r, "f"'] & b
\end{tikzcd}
```

```tikz fig-test
\begin{tikzcd}[column sep=2.4em]
P \arrow[r,"p_2"] \arrow[d,"p_1"'] \arrow[dr,phantom,"\lrcorner",very near start] & \mathbb R \arrow[d,"q"]\\
\mathbb R \arrow[r,"q"'] & \mathbb R
\end{tikzcd}
```

```tikz fig-cross
\begin{tikzpicture}[scale=.94,>=stealth]
\draw[->,gray] (-2,0)--(2,0) node[right] {$x$};
\draw[->,gray] (0,-1.6)--(0,1.6) node[above] {$y$};
\draw[thick,teal!65!black] (-1.42,-1.42)--(1.42,1.42) node[right] {$y=x$};
\draw[thick,red!62!black] (-1.42,1.42)--(1.42,-1.42) node[right] {$y=-x$};
\draw[->,very thick,teal!65!black] (0,0)--(.85,.85);
\draw[->,very thick,red!62!black] (0,0)--(.85,-.85);
\fill (0,0) circle(1.7pt);
\end{tikzpicture}
```

```tikz fig-poset
\begin{tikzcd}[column sep=2.4em,row sep=1.65em]
x' \arrow[rr,"k"] && z \arrow[dd,mapsto]\\
x \arrow[u,"i"] \arrow[r,"u"'] \arrow[d,mapsto] & y \arrow[ur,"v"'] \arrow[d,mapsto] & {}\\
0 \arrow[r] & 1 \arrow[r] & 2
\end{tikzcd}
```
