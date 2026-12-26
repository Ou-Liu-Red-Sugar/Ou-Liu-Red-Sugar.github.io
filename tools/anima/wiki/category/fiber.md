+++
order = 12
catalog_order = 350
related = ["pullback-category", "terminal-object", "loop-space", "scheme-fiber", "cofiber"]
tags = ["GQ59"]
aliases = ["fibre (categories)", "同伦纤维", "homotopy fiber"]
keywords = ["homotopy fibre", "fiber sequence", "纤维序列"]

[[references]]
author = "Animarium"
title = "Stable Homotopy Theory and Higher Algebra"
url = "https://animarium.org/stable-homotopy-higher-algebra/section/animae-as-spaces/computing-pushouts-and-pullbacks-of-animae/index.html"
lang = "en"
locators = [{locator = "Theorem 2.3.16, Construction 2.3.18, Lemma 2.3.19"}]
+++

# 纤维（范畴论）

给定函数 $f\colon X\to Y$ 和元素 $y\in Y$，方程 $f(x)=y$ 的解集
$$
f^{-1}(y)=\{x\in X\mid f(x)=y\}
$$
称为 $f$ 在 $y$ 处的**纤维**。把 $y$ 看成从单点集到 $Y$ 的映射，求原像就成了沿这个映射作拉回。这种写法也适用于一般范畴。

## 定义

设 $\mathcal C$ 是有[[terminal-object|终对象]] $*$ 的范畴，$f\colon X\to Y$ 是态射，$y\colon *\to Y$ 是一点。若下图的[[pullback-category|拉回]]存在，就称它为 $f$ 在 $y$ 处的**纤维**，记作 $F_y=\operatorname{fib}_y(f)$。

![下边是 f，右边是点 y。左上角是纤维，向下投影到 X。](#fig-def)
*$F_y=X\times_Y *$，投影 $p$ 忘掉了使方块交换的同伦。*

## 等价刻画

固定 $y$。给定 $u\colon T\to X$，怎样把它提升到 $F_y$？从 $T$ 到 $*$ 的态射组成可缩生象，记复合 $T\to *\xrightarrow{y}Y$ 为 $y_T$。由拉回的泛性质，只需再选定同伦 $\gamma\colon fu\simeq y_T$。也就是说，自然地有
$$
\begin{aligned}
&\operatorname{Map}_{\mathcal C}(T,F_y)\\
&\qquad\simeq\operatorname{Map}_{\mathcal C}(T,X)
\times_{\operatorname{Map}_{\mathcal C}(T,Y)}\{y_T\}.
\end{aligned}
$$

若 $\mathcal C$ 是带基点范畴，则 $*$ 是[[zero-object|零对象]]，$y_T$ 是零态射。这时纤维简记为 $\operatorname{fib}(f)$，要选的同伦就是 $fu$ 的零同伦。

## 例子

**经典范畴.** 此时映射生象是静止的。只有 $fu=y_T$ 时才有这样的 $\gamma$，而此时所有 $\gamma$ 组成可缩生象。因此 $u$ 能提升到 $F_y$ 当且仅当 $fu=y_T$，而且提升唯一。在集合范畴中取 $T=*$，这就给出开头的解集。在模范畴中，条件简化为 $fu=0$，纤维就是[[kernel|核]]。

**生象中的纤维.** 在[[anima|生象]]范畴中取 $T=*$。此时 $u$ 选出 $X$ 中的一点 $x$，同伦 $\gamma$ 就是 $Y$ 中从 $f(x)$ 到 $y$ 的一条路径。

![虚线把 X 中的 x 映到 Y 中的 f(x)。红色路径 γ 从 f(x) 通向 y。](#fig-1)
*固定 $x$ 后，不同的路径仍可能给出 $F_y$ 中不同的点。*

**圆周上的基点.** 取包含映射 $i\colon\{1\}\hookrightarrow S^1$。在拓扑空间的经典范畴中，$i$ 在 $1$ 处的纤维就是单点 $\{1\}$。若把圆周看作生象，$x$ 虽然只有一种选法，$\gamma$ 却可以是以 $1$ 为基点的任意环路。因此
$$
\operatorname{fib}_1(i)\simeq *\times_{S^1}*
\simeq\Omega_1 S^1\simeq\mathbb Z.
$$
最后一个等价由环绕数给出。环绕数相同的环路组成一个可缩的路径分支。

**拓扑空间的同伦纤维.** 若要在拓扑空间中也保留这条路径，可以从连续映射 $f\colon X\to Y$ 构造空间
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
把每条路径收缩到它的起点，便知 $j$ 是同伦等价，同伦逆可取 $(x,\gamma)\mapsto x$。又因为 $r$ 是 Serre 纤维化，取原像
$$
r^{-1}(y)=\{(x,\gamma)\in P(f)\mid\gamma(1)=y\}
$$
就得到 $f$ 在 $y$ 处的同伦纤维。

## 性质

**沿路径运输.** 在生象中，若有路径 $\alpha\colon y\simeq y'$，就能把它接在 $\gamma$ 后面，将 $F_y$ 的点送到 $F_{y'}$。
$$
\alpha_*\colon F_y\xrightarrow{\sim}F_{y'},\qquad
(x,\gamma)\longmapsto(x,\alpha\circ\gamma).
$$
沿反向路径运输就得到逆等价。因此同一路径分支上的纤维彼此等价。不同分支上则未必如此，例如从单点嵌入两点集，在另一点处的纤维为空。

取 $y'=y$，就得到[[loop-space|环路生象]] $\Omega_yY$ 在 $F_y$ 上的作用。取路径分支，便得到[[fundamental-group-and-monodromy|基本群]] $\pi_1(Y,y)$ 在 $\pi_0F_y$ 上的作用。

**纤维序列.** 设 $f\colon(X,x_0)\to(Y,y)$ 是带基点生象之间的映射。带基点映射的数据包括一条路径 $\gamma_0\colon f(x_0)\simeq y$。它在 $F_y$ 中选出基点 $z_0=(x_0,\gamma_0)$。现在沿 $x_0$ 拉回投影 $p\colon F_y\to X$。

![右边是定义纤维的方块，左边沿 x₀ 拉回投影 p。左上角为环路生象，向右的箭头是连接映射。](#fig-2)
*两个方块都是拉回方块，因而外框也是拉回方块。用 $\gamma_0$ 把下边的复合与 $y$ 等同，左上角就是 $*\times_Y *\simeq\Omega_yY$。*

上排的连接映射把环路 $\alpha$ 送到 $(x_0,\alpha\circ\gamma_0)$。继续向左取纤维，就能延长这条序列。
$$
\cdots\to\Omega_{x_0}X\xrightarrow{\Omega f}\Omega_yY
\xrightarrow{\partial} F_y\xrightarrow{p}X\xrightarrow{f}Y.
$$
图中 $f$ 把以 $x_0$ 为基点的环路 $\beta$ 送到以 $f(x_0)$ 为基点的环路。要把基点移到 $y$，就用
$$
(\Omega f)(\beta)=\gamma_0\circ f(\beta)\circ\gamma_0^{-1}.
$$
按上述基点取同伦群，得到长正合列。其中 $n\ge1$ 时的一段和末尾分别为
$$
\begin{gathered}
\pi_{n+1}Y\longrightarrow\pi_n F_y\longrightarrow\pi_n X\longrightarrow\pi_n Y,\\
\pi_1Y\longrightarrow\pi_0 F_y\longrightarrow\pi_0 X\longrightarrow\pi_0 Y.
\end{gathered}
$$
末行的 $\pi_0$ 是带基点集合。这里的正合是指前一映射的像恰好是后一映射下基点的原像。

## 关联

**余纤维.** 在带基点范畴中，对偶的构造是[[cofiber|余纤维]]。由 $F_y\to X$ 取余纤维，能还原 $Y$ 吗？在带基点生象中，若 $X=*$ 而 $Y$ 是带基点的两点集，则 $F_y\simeq *$，$*\to *$ 的余纤维仍为一点。

在[[stable-category|稳定范畴]]中，拉回方块也是推出方块。因此纤维序列也是余纤维序列，并且
$$
\operatorname{fib}(f)\simeq\Omega\operatorname{cofib}(f).
$$

**概形的纤维.** 对概形态射 $f\colon X\to Y$，底拓扑空间中的点 $y\in Y$ 给出态射 $\operatorname{Spec}\kappa(y)\to Y$，其中 $\kappa(y)$ 是剩余域。沿这个态射作基变换，得到[[scheme-fiber|概形纤维]]
$$
X_y=X\times_Y\operatorname{Spec}\kappa(y).
$$
这里 $\operatorname{Spec}\kappa(y)$ 一般不是概形范畴的终对象。

# fiber (categories)

For a function $f\colon X\to Y$ and an element $y\in Y$, the set of solutions of $f(x)=y$
$$
f^{-1}(y)=\{x\in X\mid f(x)=y\}
$$
is called the **fiber** of $f$ over $y$. Regard $y$ as a map from a singleton to $Y$. We can now compute the preimage of $y$ by pulling $f$ back along this map. The same construction works in other categories.

## Definition

Let $\mathcal C$ have a [[terminal-object|terminal object]] $*$. Given a morphism $f\colon X\to Y$ and a point $y\colon *\to Y$, the **fiber** $F_y=\operatorname{fib}_y(f)$ of $f$ over $y$ is the following [[pullback-category|pullback]], when it exists.

![The bottom arrow is f and the right arrow selects y. The fiber at the upper left projects down to X.](#fig-def)
*$F_y=X\times_Y *$. The projection $p$ forgets the homotopy making the square commute.*

## Equivalent characterizations

Fix $y$. What does it take to lift $u\colon T\to X$ to $F_y$? The map from $T$ to $*$ is unique up to contractible choice. Write $y_T$ for its composite with $y$. By the universal property of the pullback, it remains to choose a homotopy $\gamma\colon fu\simeq y_T$. Thus we have a natural equivalence
$$
\begin{aligned}
&\operatorname{Map}_{\mathcal C}(T,F_y)\\
&\qquad\simeq\operatorname{Map}_{\mathcal C}(T,X)
\times_{\operatorname{Map}_{\mathcal C}(T,Y)}\{y_T\}.
\end{aligned}
$$

In a pointed category $*$ is a [[zero-object|zero object]], so $y_T$ is the zero map. We write $\operatorname{fib}(f)$ for the fiber. The homotopy we choose is a nullhomotopy of $fu$.

## Examples

**Ordinary categories.** The mapping animae are static. A path $\gamma$ exists only when $fu=y_T$, and then the anima of choices is contractible. Thus $u$ lifts to $F_y$ precisely when $fu=y_T$, and the lift is unique. Taking $T=*$ in sets recovers the solution set in the introduction. For modules the condition is $fu=0$, and the fiber is the [[kernel|kernel]].

**Fibers of animae.** In [[anima|animae]], take $T=*$. Now $u$ selects a point $x$ of $X$ and the homotopy $\gamma$ is a path in $Y$ from $f(x)$ to $y$.

![The dashed arrow takes x to f(x). The red path γ joins f(x) to y in Y.](#fig-1)
*Even with $x$ fixed, different paths can give different points of $F_y$.*

**The basepoint of the circle.** Consider the inclusion $i\colon\{1\}\hookrightarrow S^1$. In the ordinary category of topological spaces the fiber over $1$ is the singleton $\{1\}$. In animae we still have only one choice for $x$, but $\gamma$ can be any loop based at $1$. Hence
$$
\operatorname{fib}_1(i)\simeq *\times_{S^1}*
\simeq\Omega_1 S^1\simeq\mathbb Z.
$$
Winding number gives the last equivalence. Each winding number specifies a contractible component of the loop anima.

**Homotopy fibers of spaces.** To retain the choice of path in a calculation with topological spaces, form the mapping path space of a continuous map $f\colon X\to Y$,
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
Shrinking each path to its starting point shows that $j$ is a homotopy equivalence with homotopy inverse $(x,\gamma)\mapsto x$. Since $r$ is a Serre fibration, its ordinary fiber
$$
r^{-1}(y)=\{(x,\gamma)\in P(f)\mid\gamma(1)=y\}
$$
models the homotopy fiber of $f$ over $y$.

## Properties

**Transport along paths.** In animae, given a path $\alpha\colon y\simeq y'$, append it to $\gamma$ to transport a point of $F_y$ to $F_{y'}$.
$$
\alpha_*\colon F_y\xrightarrow{\sim}F_{y'},\qquad
(x,\gamma)\longmapsto(x,\alpha\circ\gamma).
$$
Transport along the reverse path gives the inverse equivalence. Hence fibers over the same component are equivalent. This can fail on different components. For the inclusion of a point into a two-point set, the fiber over the other point is empty.

Taking $y'=y$ gives an action of the [[loop-space|loop anima]] $\Omega_yY$ on $F_y$. Passing to components gives an action of the [[fundamental-group-and-monodromy|fundamental group]] $\pi_1(Y,y)$ on $\pi_0F_y$.

**Fiber sequences.** Let $f\colon(X,x_0)\to(Y,y)$ be a map of pointed animae. Its specified path $\gamma_0\colon f(x_0)\simeq y$ gives a basepoint $z_0=(x_0,\gamma_0)$ of $F_y$. Now pull the projection $p\colon F_y\to X$ back along $x_0$.

![The right square defines the fiber. The left pulls p back along x₀. The upper left corner is the loop anima and the arrow to its right is the connecting map.](#fig-2)
*Both squares are pullbacks, so the outer rectangle is a pullback. The path $\gamma_0$ identifies the bottom composite with $y$, giving $*\times_Y *\simeq\Omega_yY$ at the upper left.*

The connecting map in the top row sends a loop $\alpha$ to $(x_0,\alpha\circ\gamma_0)$. Iterating the fiber construction extends the sequence to the left.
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
\pi_{n+1}Y\longrightarrow\pi_n F_y\longrightarrow\pi_n X\longrightarrow\pi_n Y,\\
\pi_1Y\longrightarrow\pi_0 F_y\longrightarrow\pi_0 X\longrightarrow\pi_0 Y.
\end{gathered}
$$
The terms involving $\pi_0$ are pointed sets. Exactness means that the image of each map is the preimage of the basepoint under the next map.

## Connections

**Cofibers.** In a pointed category the dual construction is the [[cofiber|cofiber]]. Does taking the cofiber of $F_y\to X$ recover $Y$? In pointed animae let $X=*$ and take $Y$ to be a pointed two-element set. Then $F_y\simeq *$ and the cofiber of $*\to *$ is again a point.

In a [[stable-category|stable category]] pullback squares are also pushout squares. Fiber sequences are therefore cofiber sequences, and
$$
\operatorname{fib}(f)\simeq\Omega\operatorname{cofib}(f).
$$

**Fibers of schemes.** For a morphism of schemes $f\colon X\to Y$, a point $y$ of the underlying topological space of $Y$ gives a map $\operatorname{Spec}\kappa(y)\to Y$ from the spectrum of its residue field. Base change along this map gives the [[scheme-fiber|scheme-theoretic fiber]]
$$
X_y=X\times_Y\operatorname{Spec}\kappa(y).
$$
Here $\operatorname{Spec}\kappa(y)$ is generally not the terminal object in the category of schemes.

# 图源 / Figure sources

```tikz fig-def
\begin{tikzcd}[column sep=2.9em, row sep=2.4em]
F_y\arrow[r,"!"]\arrow[d,"p"']\arrow[dr,phantom,"\lrcorner",very near start]& *\arrow[d,"y"]\\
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
