+++
order = 12
catalog_order = 350
related = ["pullback-category", "terminal-object", "loop-space", "scheme-fiber", "cofiber"]
tags = ["GQ59"]
aliases = ["fibre (category theory)", "同伦纤维", "homotopy fiber"]
keywords = ["fiber (categories)", "fibre (categories)", "homotopy fibre", "fiber sequence", "纤维序列"]

[[references]]
author = "Animarium"
title = "Stable Homotopy Theory and Higher Algebra"
url = "https://animarium.org/stable-homotopy-higher-algebra/section/animae-as-spaces/computing-pushouts-and-pullbacks-of-animae/index.html"
lang = "en"
locators = [{locator = "Theorem 2.3.16, Construction 2.3.18, Lemma 2.3.19, Proposition 2.3.21"}]
+++

# 纤维（范畴论）

给定函数 $f\colon X\to Y$ 和元素 $y\in Y$，方程 $f(x)=y$ 的解集
$$
f^{-1}(y)=\{x\in X\mid f(x)=y\}
$$
称为 $f$ 在 $y$ 处的**纤维**。把 $y$ 看成从单点集 $*=\{\bullet\}$ 到 $Y$ 的映射，沿它拉回 $f$，得到
$$
X\times_Y *=\{(x,\bullet)\mid f(x)=y\}.
$$
第二个坐标只有一种选法，投到第一坐标就回到了原来的解集。单点集是集合范畴的终对象，因此在有终对象的范畴中，也可以用从终对象出发的态射表示一个点。

## 定义

设 $\mathcal C$ 是有[[terminal-object|终对象]] $*$ 的范畴，$f\colon X\to Y$ 是态射，$y\colon *\to Y$ 是一点。若下图的[[pullback-category|拉回]]存在，就称它为 $f$ 在 $y$ 处的**纤维**，记作 $F_y=\operatorname{fib}_y(f)$。

![下边是 f，右边是点 y。左上角是纤维，向下投影到 X。](#fig-def)
*拉回方块给出投影 $p\colon F_y\to X$ 和同伦 $\eta\colon fp\simeq y\circ {!}$。*

## 等价刻画

给定 $u\colon T\to X$，怎样把它提升到 $F_y$？这样的提升由态射 $\tilde u\colon T\to F_y$ 和同伦 $p\tilde u\simeq u$ 组成。

因为 $*$ 是终对象，从 $T$ 到 $*$ 的态射组成可缩生象。选定这样的态射 $!_T$，记 $y_T=y\circ {!_T}$。由拉回的泛性质，只需再选定同伦 $\gamma\colon fu\simeq y_T$。

确切地说，$p$ 和 $\eta$ 给出纤维，当且仅当对每个 $T$，它们诱导自然等价
$$
\begin{aligned}
&\operatorname{Map}_{\mathcal C}(T,F_y)\\
&\qquad\simeq\operatorname{Map}_{\mathcal C}(T,X)
\times_{\operatorname{Map}_{\mathcal C}(T,Y)}\{y_T\}.
\end{aligned}
$$

若 $\mathcal C$ 是带基点范畴，则 $*$ 是[[zero-object|零对象]]，$y_T$ 是零态射。这时纤维简记为 $\operatorname{fib}(f)$，要选的同伦就是 $fu$ 的零同伦。

给定序列 $A\xrightarrow{a}X\xrightarrow{f}Y$ 和零同伦 $fa\simeq0$。若 $f$ 的纤维存在，且由这些数据诱导的态射 $A\to\operatorname{fib}(f)$ 是等价，就称这个序列连同给定的零同伦为**纤维序列**。

## 例子

**经典范畴.** 此时映射生象是静止的。只有 $fu=y_T$ 时才有这样的 $\gamma$，而此时所有 $\gamma$ 组成可缩生象。因此 $u$ 能提升到 $F_y$ 当且仅当 $fu=y_T$，而且提升唯一。在集合范畴中取 $T=*$，这就给出开头的解集。在模范畴中，条件简化为 $fu=0$，纤维就是[[kernel|核]]。

**生象中的纤维.** 在[[anima|生象]]范畴中取 $T=*$。此时 $u$ 选出 $X$ 中的一点 $x$，同伦 $\gamma$ 就是 $Y$ 中从 $f(x)$ 到 $y$ 的一条路径。

![虚线把 X 中的 x 映到 Y 中的 f(x)。红色路径 γ 从 f(x) 通向 y。](#fig-1)
*投影 $p$ 把 $(x,\gamma)$ 送到 $x$。即使固定 $x$，路径 $\gamma$ 仍可能有不同的选法。*

**圆周上的基点.** 取包含映射 $i\colon\{1\}\hookrightarrow S^1$。在拓扑空间的经典范畴中，$i$ 在 $1$ 处的纤维就是单点 $\{1\}$。若把圆周看作生象，$x$ 虽然只有一种选法，$\gamma$ 却可以是以 $1$ 为基点的任意环路。因此
$$
\operatorname{fib}_1(i)\simeq *\times_{S^1}*
\simeq\Omega_1 S^1\simeq\mathbb Z.
$$
最后一个等价由环绕数给出。沿万有覆叠 $t\mapsto e^{it}$ 提升环路，令起点为 $0$。环绕数为 $n$ 的环路恰好对应于从 $0$ 到 $2\pi n$ 的路径。两端固定时，用直线插值就可以把这些路径一起收缩到连接两端的直线段。

**拓扑空间的同伦纤维.** 上例中，直接取原像会忘掉环路。对一般的连续映射 $f\colon X\to Y$，可以先把从 $f(x)$ 出发的路径添到 $x$ 上，得到空间
$$
P(f)=\{(x,\gamma)\in X\times Y^{[0,1]}\mid\gamma(0)=f(x)\}.
$$
给路径空间赋予紧开拓扑。将 $f$ 分解为
$$
\begin{gathered}
X\xrightarrow{j}P(f)\xrightarrow{r}Y,\\
j(x)=(x,\mathrm{const}_{f(x)}),\qquad r(x,\gamma)=\gamma(1).
\end{gathered}
$$
把每条路径收缩到起点，便知 $j$ 是同伦等价，同伦逆可取 $(x,\gamma)\mapsto x$。现在求端点评价 $r$ 在 $y$ 处的原像。

![沿 y 拉回路径的端点评价 r，得到由终点为 y 的路径和相应的 x 组成的空间。](#fig-path)
*在拓扑空间中，左上角是经典纤维。*

$$
r^{-1}(y)=\{(x,\gamma)\in P(f)\mid\gamma(1)=y\}.
$$
这里 $r$ 是 Serre 纤维化，沿它作的拉回在转到生象范畴后仍是拉回。又因为 $j$ 是同伦等价且 $rj=f$，所以 $r^{-1}(y)$ 表示 $f$ 在 $y$ 处的**同伦纤维**。

## 性质

**沿路径运输.** 在生象中，若有路径 $\alpha\colon y\simeq y'$，就能把它接在 $\gamma$ 后面，将 $F_y$ 的点送到 $F_{y'}$。
$$
\alpha_*\colon F_y\xrightarrow{\sim}F_{y'},\qquad
(x,\gamma)\longmapsto(x,\alpha\circ\gamma).
$$
沿反向路径运输就得到逆等价。因此同一路径分支上的纤维彼此等价。不同分支上则未必如此，例如从单点嵌入两点集，在另一点处的纤维为空。

取 $y'=y$，就得到[[loop-space|环路生象]] $\Omega_yY$ 在 $F_y$ 上的作用。取路径分支，便得到[[fundamental-group-and-monodromy|基本群]] $\pi_1(Y,y)$ 在 $\pi_0F_y$ 上的作用。

**纤维序列.** 设 $f\colon(X,x_0)\to(Y,y)$ 是带基点生象之间的映射。带基点映射的数据包括一条路径 $\gamma_0\colon f(x_0)\simeq y$。它在 $F_y$ 中选出基点 $z_0=(x_0,\gamma_0)$。

拉回方块给出的零同伦 $\eta\colon fp\simeq0$ 在 $(x,\gamma)$ 处就是从 $f(x)$ 到 $y$ 的路径 $\gamma$，在基点 $z_0$ 处就是 $\gamma_0$。连同这个零同伦，$F_y\xrightarrow{p}X\xrightarrow{f}Y$ 构成纤维序列。

投影 $p$ 在 $x_0$ 处的纤维是什么？沿 $x_0$ 拉回 $p$，得到左边的方块。

![右边是定义纤维的方块，左边沿 x₀ 拉回投影 p。左上角为环路生象，向右的箭头是连接映射。](#fig-2)
*两个方块都是拉回方块，因而外框也是拉回方块。用 $\gamma_0$ 把下边的复合与 $y$ 等同，左上角就是 $*\times_Y *\simeq\Omega_yY$。*

上排的连接映射 $\partial$ 正是沿环路运输基点 $z_0$ 所得的映射。
$$
\partial(\alpha)=(x_0,\alpha\circ\gamma_0).
$$
继续向左取纤维，就能延长这条序列。
$$
\cdots\to\Omega_{x_0}X\xrightarrow{\Omega f}\Omega_yY
\xrightarrow{\partial} F_y\xrightarrow{p}X\xrightarrow{f}Y.
$$
这里 $f$ 把以 $x_0$ 为基点的环路 $\beta$ 送到以 $f(x_0)$ 为基点的环路。要把基点移到 $y$，就用
$$
(\Omega f)(\beta)=\gamma_0\circ f(\beta)\circ\gamma_0^{-1}.
$$
按上述基点取同伦群，得到长正合列。其中 $n\ge1$ 时的一段和末尾分别为
$$
\begin{gathered}
\pi_{n+1}Y\xrightarrow{\partial_*}\pi_n F_y\xrightarrow{p_*}\pi_n X\xrightarrow{f_*}\pi_n Y,\\
\pi_1Y\xrightarrow{\partial_*}\pi_0 F_y\xrightarrow{p_*}\pi_0 X\xrightarrow{f_*}\pi_0 Y.
\end{gathered}
$$
末行的 $\pi_0$ 是带基点集合。这里的正合是指前一映射的像恰好是后一映射下基点的原像。

例如，设 $[(x,\gamma)]\in\pi_0F_y$ 映到 $[x_0]$。取一条从 $x_0$ 到 $x$ 的路径 $\beta$。让 $t$ 从 $1$ 减到 $0$，点 $\beta(t)$ 就从 $x$ 移回 $x_0$。在 $\beta(t)$ 处，先沿 $f(\beta|_{[t,1]})$ 走到 $f(x)$，再沿 $\gamma$ 走到 $y$。这样就在 $F_y$ 中把 $(x,\gamma)$ 与 $(x_0,\gamma\circ f(\beta))$ 连了起来。

![从 y 沿 γ₀ 的逆到 f(x₀)，再沿 f(β) 到 f(x)，最后沿 γ 回到 y。](#fig-orbit)
*从 $y$ 出发沿图中三段路径走一圈，得到环路 $\alpha=\gamma\circ f(\beta)\circ\gamma_0^{-1}$。*

在 $\partial(\alpha)=(x_0,\alpha\circ\gamma_0)$ 中，$\gamma_0$ 与它的逆复合所得的环路同伦于常值环路，所以 $\partial_*[\alpha]=[(x,\gamma)]$。反过来，$\partial$ 的像都投到 $x_0$。这就说明了在 $\pi_0F_y$ 处的正合性。

## 关联

**余纤维.** 在带基点范畴中，对偶的构造是[[cofiber|余纤维]]。由 $F_y\to X$ 取余纤维，能还原 $Y$ 吗？在带基点生象中，若 $X=*$ 而 $Y$ 是带基点的两点集，则 $F_y\simeq *$，$*\to *$ 的余纤维仍为一点。

在[[stable-category|稳定范畴]]中，拉回方块也是推出方块。因此纤维序列也是余纤维序列。令 $F=\operatorname{fib}(f)$，$Q=\operatorname{cofib}(f)$。把 $f$ 的纤维方块和余纤维方块沿 $f$ 拼在一起。

![上方从 F 到零对象的方块给出 f 的纤维，下方从 X 到零对象的方块给出 f 的余纤维 Q。](#fig-stable)
*下方的推出方块也是拉回方块，因此外框是拉回方块。*

于是 $F\simeq *\times_Q *$，即
$$
\operatorname{fib}(f)\simeq\Omega\operatorname{cofib}(f).
$$

**概形的纤维.** 对概形态射 $f\colon X\to Y$，底拓扑空间中的点 $y\in Y$ 给出态射 $\operatorname{Spec}\kappa(y)\to Y$，其中 $\kappa(y)$ 是剩余域。沿这个态射作基变换，得到[[scheme-fiber|概形纤维]]
$$
X_y=X\times_Y\operatorname{Spec}\kappa(y).
$$
这里用的是点 $y$ 的剩余域。经典概形范畴的终对象是 $\operatorname{Spec}\mathbb Z$，从这个终对象出发的态射给出的是 $Y$ 的整点。

# fiber (category theory)

For a function $f\colon X\to Y$ and an element $y\in Y$, the set of solutions of $f(x)=y$
$$
f^{-1}(y)=\{x\in X\mid f(x)=y\}
$$
is called the **fiber** of $f$ over $y$. Regard $y$ as a map from the singleton $*=\{\bullet\}$ to $Y$. Pulling $f$ back along this map gives
$$
X\times_Y *=\{(x,\bullet)\mid f(x)=y\}.
$$
There is only one choice for the second coordinate, so projecting onto the first recovers the solution set. The singleton is terminal in sets. In any category with a terminal object, we can likewise describe a point by a morphism from that object.

## Definition

Let $\mathcal C$ have a [[terminal-object|terminal object]] $*$. Given a morphism $f\colon X\to Y$ and a point $y\colon *\to Y$, the **fiber** $F_y=\operatorname{fib}_y(f)$ of $f$ over $y$ is the following [[pullback-category|pullback]], when it exists.

![The bottom arrow is f and the right arrow selects y. The fiber at the upper left projects down to X.](#fig-def)
*The pullback square supplies a projection $p\colon F_y\to X$ and a homotopy $\eta\colon fp\simeq y\circ {!}$.*

## Equivalent characterizations

What does it take to lift $u\colon T\to X$ to $F_y$? Such a lift consists of a map $\tilde u\colon T\to F_y$ and a homotopy $p\tilde u\simeq u$.

Since $*$ is terminal, the anima of maps from $T$ to $*$ is contractible. Choose such a map $!_T$ and write $y_T=y\circ {!_T}$. By the universal property of the pullback, it remains to choose a homotopy $\gamma\colon fu\simeq y_T$.

More precisely, $p$ and $\eta$ exhibit $F_y$ as the fiber if and only if, for every $T$, they induce a natural equivalence
$$
\begin{aligned}
&\operatorname{Map}_{\mathcal C}(T,F_y)\\
&\qquad\simeq\operatorname{Map}_{\mathcal C}(T,X)
\times_{\operatorname{Map}_{\mathcal C}(T,Y)}\{y_T\}.
\end{aligned}
$$

In a pointed category $*$ is a [[zero-object|zero object]], so $y_T$ is the zero map. We write $\operatorname{fib}(f)$ for the fiber. The homotopy we choose is a nullhomotopy of $fu$.

Consider a sequence $A\xrightarrow{a}X\xrightarrow{f}Y$ together with a nullhomotopy of $fa$. We call this a **fiber sequence** if the fiber of $f$ exists and the induced map $A\to\operatorname{fib}(f)$ is an equivalence.

## Examples

**Ordinary categories.** The mapping animae are static. A path $\gamma$ exists only when $fu=y_T$, and then the anima of choices is contractible. Thus $u$ lifts to $F_y$ precisely when $fu=y_T$, and the lift is unique. Taking $T=*$ in sets recovers the solution set in the introduction. For modules the condition is $fu=0$, and the fiber is the [[kernel|kernel]].

**Fibers of animae.** In [[anima|animae]], take $T=*$. Now $u$ selects a point $x$ of $X$ and the homotopy $\gamma$ is a path in $Y$ from $f(x)$ to $y$.

![The dashed arrow takes x to f(x). The red path γ joins f(x) to y in Y.](#fig-1)
*The projection $p$ sends $(x,\gamma)$ to $x$. Even with $x$ fixed, there may be different paths $\gamma$ to choose from.*

**The basepoint of the circle.** Consider the inclusion $i\colon\{1\}\hookrightarrow S^1$. In the ordinary category of topological spaces the fiber over $1$ is the singleton $\{1\}$. In animae we still have only one choice for $x$, but $\gamma$ can be any loop based at $1$. Hence
$$
\operatorname{fib}_1(i)\simeq *\times_{S^1}*
\simeq\Omega_1 S^1\simeq\mathbb Z.
$$
Winding number gives the last equivalence. Lift each loop along the universal cover $t\mapsto e^{it}$ starting at $0$. Loops of winding number $n$ correspond to paths from $0$ to $2\pi n$. Linear interpolation contracts the space of these paths to the straight segment with the same endpoints.

**Homotopy fibers of spaces.** In the preceding example, taking the preimage forgets the loop. For a general continuous map $f\colon X\to Y$, we can retain the path by pairing each $x$ with a path starting at $f(x)$. This gives the mapping path space
$$
P(f)=\{(x,\gamma)\in X\times Y^{[0,1]}\mid\gamma(0)=f(x)\}.
$$
Give the path space the compact-open topology. Factor $f$ as
$$
\begin{gathered}
X\xrightarrow{j}P(f)\xrightarrow{r}Y,\\
j(x)=(x,\mathrm{const}_{f(x)}),\qquad r(x,\gamma)=\gamma(1).
\end{gathered}
$$
Shrinking each path to its starting point shows that $j$ is a homotopy equivalence with homotopy inverse $(x,\gamma)\mapsto x$. Now take the preimage of $y$ under the endpoint evaluation $r$.

![Pulling back endpoint evaluation along y gives the space of pairs with path ending at y.](#fig-path)
*In topological spaces the upper left corner is the ordinary fiber.*

$$
r^{-1}(y)=\{(x,\gamma)\in P(f)\mid\gamma(1)=y\}.
$$
Since $r$ is a Serre fibration, this square remains a pullback on passage to animae. As $j$ is a homotopy equivalence and $rj=f$, the space $r^{-1}(y)$ represents the **homotopy fiber** of $f$ over $y$.

## Properties

**Transport along paths.** In animae, given a path $\alpha\colon y\simeq y'$, append it to $\gamma$ to transport a point of $F_y$ to $F_{y'}$.
$$
\alpha_*\colon F_y\xrightarrow{\sim}F_{y'},\qquad
(x,\gamma)\longmapsto(x,\alpha\circ\gamma).
$$
Transport along the reverse path gives the inverse equivalence. Hence fibers over the same component are equivalent. This can fail on different components. For the inclusion of a point into a two-point set, the fiber over the other point is empty.

Taking $y'=y$ gives an action of the [[loop-space|loop anima]] $\Omega_yY$ on $F_y$. Passing to components gives an action of the [[fundamental-group-and-monodromy|fundamental group]] $\pi_1(Y,y)$ on $\pi_0F_y$.

**Fiber sequences.** Let $f\colon(X,x_0)\to(Y,y)$ be a map of pointed animae. Its specified path $\gamma_0\colon f(x_0)\simeq y$ gives a basepoint $z_0=(x_0,\gamma_0)$ of $F_y$.

The pullback square supplies a nullhomotopy $\eta\colon fp\simeq0$. At $(x,\gamma)$ it is the path $\gamma$ from $f(x)$ to $y$, and at $z_0$ it is $\gamma_0$. Together with this nullhomotopy, $F_y\xrightarrow{p}X\xrightarrow{f}Y$ is a fiber sequence.

What is the fiber of $p$ over $x_0$? Pulling $p$ back along $x_0$ gives the square on the left.

![The right square defines the fiber. The left pulls p back along x₀. The upper left corner is the loop anima and the arrow to its right is the connecting map.](#fig-2)
*Both squares are pullbacks, so the outer rectangle is a pullback. The path $\gamma_0$ identifies the bottom composite with $y$, giving $*\times_Y *\simeq\Omega_yY$ at the upper left.*

The connecting map $\partial$ in the top row transports the basepoint $z_0$ along each loop.
$$
\partial(\alpha)=(x_0,\alpha\circ\gamma_0).
$$
Iterating the fiber construction extends the sequence to the left.
$$
\cdots\to\Omega_{x_0}X\xrightarrow{\Omega f}\Omega_yY
\xrightarrow{\partial} F_y\xrightarrow{p}X\xrightarrow{f}Y.
$$
For a loop $\beta$ based at $x_0$, the loop $f(\beta)$ is based at $f(x_0)$. Changing its basepoint to $y$ gives
$$
(\Omega f)(\beta)=\gamma_0\circ f(\beta)\circ\gamma_0^{-1}.
$$
Taking homotopy groups at the specified basepoints gives a long exact sequence. A segment for $n\ge1$ and the final terms are
$$
\begin{gathered}
\pi_{n+1}Y\xrightarrow{\partial_*}\pi_n F_y\xrightarrow{p_*}\pi_n X\xrightarrow{f_*}\pi_n Y,\\
\pi_1Y\xrightarrow{\partial_*}\pi_0 F_y\xrightarrow{p_*}\pi_0 X\xrightarrow{f_*}\pi_0 Y.
\end{gathered}
$$
The terms involving $\pi_0$ are pointed sets. Exactness means that the image of each map is the preimage of the basepoint under the next map.

For example, suppose $[(x,\gamma)]\in\pi_0F_y$ maps to $[x_0]$. Choose a path $\beta$ from $x_0$ to $x$. As $t$ decreases from $1$ to $0$, $\beta(t)$ moves from $x$ back to $x_0$. At $\beta(t)$, follow $f(\beta|_{[t,1]})$ to $f(x)$ and then $\gamma$ to $y$. This gives a path in $F_y$ from $(x,\gamma)$ to $(x_0,\gamma\circ f(\beta))$.

![From y follow the reverse of γ₀ to f(x₀), then f(β) to f(x), then γ back to y.](#fig-orbit)
*Starting at $y$ and following the three paths around the triangle gives the loop $\alpha=\gamma\circ f(\beta)\circ\gamma_0^{-1}$.*

In $\partial(\alpha)=(x_0,\alpha\circ\gamma_0)$ the path $\gamma_0$ cancels with its reverse up to homotopy. Thus $\partial_*[\alpha]=[(x,\gamma)]$. Conversely, every point in the image of $\partial$ projects to $x_0$. This proves exactness at $\pi_0F_y$.

## Connections

**Cofibers.** In a pointed category the dual construction is the [[cofiber|cofiber]]. Does taking the cofiber of $F_y\to X$ recover $Y$? In pointed animae let $X=*$ and take $Y$ to be a pointed two-element set. Then $F_y\simeq *$ and the cofiber of $*\to *$ is again a point.

In a [[stable-category|stable category]] pullback squares are also pushout squares. Fiber sequences are therefore cofiber sequences. Write $F=\operatorname{fib}(f)$ and $Q=\operatorname{cofib}(f)$. Paste the fiber and cofiber squares along $f$.

![The top square exhibits F as the fiber of f. The bottom square exhibits Q as its cofiber.](#fig-stable)
*The lower pushout square is also a pullback, so the outer rectangle is a pullback.*

Thus $F\simeq *\times_Q *$, or equivalently
$$
\operatorname{fib}(f)\simeq\Omega\operatorname{cofib}(f).
$$

**Fibers of schemes.** For a morphism of schemes $f\colon X\to Y$, a point $y$ of the underlying topological space of $Y$ gives a map $\operatorname{Spec}\kappa(y)\to Y$ from the spectrum of its residue field. Base change along this map gives the [[scheme-fiber|scheme-theoretic fiber]]
$$
X_y=X\times_Y\operatorname{Spec}\kappa(y).
$$
This construction uses the residue field of $y$. The terminal object in the ordinary category of schemes is $\operatorname{Spec}\mathbb Z$, and maps from it to $Y$ give integral points of $Y$.

# 图源 / Figure sources

```tikz fig-def
\begin{tikzcd}[column sep=2.9em, row sep=2.4em]
F_y\arrow[r,"!"]\arrow[d,"p"']\arrow[dr,phantom,"\lrcorner",very near start]\arrow[dr,phantom,"\eta" description]& *\arrow[d,"y"]\\
X\arrow[r,"f"']&Y
\end{tikzcd}
```

```tikz fig-1 zh
\begin{tikzpicture}[x=1cm,y=1cm,>=Latex]
  \filldraw[fill=teal!8, draw=teal!65!black, thick, rounded corners=8pt] (-2.2,2.05) rectangle (2.2,3.10);
  \filldraw[fill=teal!8, draw=teal!65!black, thick] (0,0) ellipse [x radius=2.40, y radius=0.90];
  \node[font=\small] at (-2.55,2.58) {$X$};
  \node[font=\small] at (-2.75,0) {$Y$};
  \draw[-{Latex[length=1.8mm,width=1.3mm]}, thick] (-2.55,1.90) -- (-2.55,0.55) node[midway,left=2pt,font=\small] {$f$};
  \fill[teal!65!black] (-0.95,2.55) circle [radius=2pt] node[above=2pt,font=\small] {$x$};
  \draw[-{Latex[length=1.6mm,width=1.2mm]}, densely dashed, teal!65!black, thick] (-0.95,2.45) -- (-0.95,-0.04);
  \fill[teal!65!black] (-0.95,-0.12) circle [radius=2pt] node[below=2pt,font=\small] {$f(x)$};
  \fill[red!62!black] (1.05,-0.12) circle [radius=2.1pt] node[below=2pt,font=\small,text=red!62!black] {$y$};
  \draw[-{Latex[length=1.8mm,width=1.3mm]}, red!62!black, very thick] (-0.87,-0.08) .. controls (-0.28,0.26) and (0.35,-0.36) .. (0.96,-0.10) node[pos=0.52,above=4pt,font=\small,text=red!62!black] {$\gamma\colon f(x)\simeq y$};
  \node[anchor=west, font=\small] at (2.60,1.58) {$(x,\gamma)\in\operatorname{fib}_y(f)$};
  \node[anchor=west, font=\small] at (2.60,1.12) {$\text{同伦纤维中的点}$};
\end{tikzpicture}
```

```tikz fig-1 en
\begin{tikzpicture}[x=1cm,y=1cm,>=Latex]
  \filldraw[fill=teal!8, draw=teal!65!black, thick, rounded corners=8pt] (-2.2,2.05) rectangle (2.2,3.10);
  \filldraw[fill=teal!8, draw=teal!65!black, thick] (0,0) ellipse [x radius=2.40, y radius=0.90];
  \node[font=\small] at (-2.55,2.58) {$X$};
  \node[font=\small] at (-2.75,0) {$Y$};
  \draw[-{Latex[length=1.8mm,width=1.3mm]}, thick] (-2.55,1.90) -- (-2.55,0.55) node[midway,left=2pt,font=\small] {$f$};
  \fill[teal!65!black] (-0.95,2.55) circle [radius=2pt] node[above=2pt,font=\small] {$x$};
  \draw[-{Latex[length=1.6mm,width=1.2mm]}, densely dashed, teal!65!black, thick] (-0.95,2.45) -- (-0.95,-0.04);
  \fill[teal!65!black] (-0.95,-0.12) circle [radius=2pt] node[below=2pt,font=\small] {$f(x)$};
  \fill[red!62!black] (1.05,-0.12) circle [radius=2.1pt] node[below=2pt,font=\small,text=red!62!black] {$y$};
  \draw[-{Latex[length=1.8mm,width=1.3mm]}, red!62!black, very thick] (-0.87,-0.08) .. controls (-0.28,0.26) and (0.35,-0.36) .. (0.96,-0.10) node[pos=0.52,above=4pt,font=\small,text=red!62!black] {$\gamma\colon f(x)\simeq y$};
  \node[anchor=west, font=\small] at (2.60,1.58) {$(x,\gamma)\in\operatorname{fib}_y(f)$};
  \node[anchor=west, font=\small] at (2.60,1.12) {$\text{Point of the homotopy fiber}$};
\end{tikzpicture}
```

```tikz fig-2
\begin{tikzcd}[column sep=2.8em, row sep=2.3em]
\Omega_y Y \arrow[r, "\partial"] \arrow[d,"!"'] \arrow[dr, phantom, "\lrcorner", very near start] & \operatorname{fib}_y(f) \arrow[r,"!"] \arrow[d, "p"] \arrow[dr, phantom, "\lrcorner", very near start] & * \arrow[d, "y"] \\
* \arrow[r, "x_0"'] & X \arrow[r, "f"'] & Y
\end{tikzcd}
```

```tikz fig-path
\begin{tikzcd}[column sep=3.5em, row sep=2.5em]
r^{-1}(y)\arrow[r,"!"]\arrow[d,hook]\arrow[dr,phantom,"\lrcorner",very near start] & *\arrow[d,"y"]\\
P(f)\arrow[r,"r"'] & Y
\end{tikzcd}
```

```tikz fig-orbit
\begin{tikzcd}[column sep=2.3em,row sep=2.6em]
& y\arrow[dl,"\gamma_0^{-1}"'] &\\
f(x_0)\arrow[rr,"f(\beta)"'] && f(x)\arrow[ul,"\gamma"']
\end{tikzcd}
```

```tikz fig-stable
\begin{tikzcd}[column sep=3.5em,row sep=2.2em]
F\arrow[r]\arrow[d,"p"']\arrow[dr,phantom,"\lrcorner",very near start]& *\arrow[d]\\
X\arrow[r,"f" description]\arrow[d]&Y\arrow[d,"q"]\\
{*}\arrow[r]&Q\arrow[ul,phantom,"\ulcorner",very near start]
\end{tikzcd}
```
