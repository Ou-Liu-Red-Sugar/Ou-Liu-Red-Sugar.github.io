+++
order = 23
catalog_order = 17
related = ["pullback-category", "base-change-schemes", "limit", "cocartesian-square", "distinguished-square"]
aliases = ["笛卡尔方块", "pullback square"]
glossary = ["I:cartesian square"]
tags = ["GN9H", "G6VK", "G2RX"]
passages = [
  { url = "/notes/stable-doldkan-and-descent/#the-cube-lemma-in-stable-categories", order = 61 },
  { url = "/notes/synthetic-category-theory-and-type-theory/#base-change-and-substitution", order = 79 },
]

[[references]]
author = "The Stacks Project Authors"
title = "Fibre products of schemes"
url = "https://stacks.math.columbia.edu/tag/01JQ"
lang = "en"
locators = [{locator = "Lemma 26.17.2"}]
+++

# 拉回方块

在生象范畴中，下面的方块是不是**拉回方块**？两条 $i$ 都选出圆周的基点 $1$，左上角是由整数组成的静止生象。

![整数分别映到两个单点，再由两个基点映射 i 映入圆周。](#fig-loop)
*两条复合映射都把每个整数送到 $1$。*

要指定两条复合映射之间的同伦，还要为每个整数 $n$ 选一条从 $1$ 出发又回到 $1$ 的路径。例如，下面两种选法分别给出环绕数为 $n$ 和为 $0$ 的环路。
$$
\eta_n(t)=e^{2\pi i nt},\qquad \eta'_n(t)=1,\qquad 0\le t\le1.
$$
四条边完全一样，只有第一种选法给出拉回方块。

## 定义

设 $\mathcal C$ 是范畴。给定下图中的内方块，连同使它交换的同伦 $\eta\colon fp_X\simeq gp_Y$。

![内方块从 P 经 X 或 Y 到 Z，指定同伦 η。外部从 T 出发的 u 和 v 待经 h 分解。](#fig-1)
*给定虚线 $h$，就得到 $u=p_Xh$、$v=p_Yh$ 以及同伦 $\eta h\colon fu\simeq gv$。*

对 $T\in\mathcal C$，记 $M_T(A)=\operatorname{Map}_{\mathcal C}(T,A)$。若对每个 $T$，下列映射都是等价，就称内方块为**拉回方块**，也称**笛卡尔方块**。
$$
\begin{aligned}
M_T(P)&\longrightarrow M_T(X)\times_{M_T(Z)}M_T(Y),\\
h&\longmapsto(p_Xh,p_Yh,\eta h).
\end{aligned}
$$

## 等价刻画

**比较态射.** 这个条件恰好说给定的锥是 $X\xrightarrow{f}Z\xleftarrow{g}Y$ 的极限。因此若[[pullback-category|纤维积]]存在，只需判断由方块给出的比较态射是否为等价
$$
(p_X,p_Y,\eta)\colon P\longrightarrow X\times_Z Y.
$$
即使 $P$ 与 $X\times_ZY$ 等价，方块给出的这个态射也未必是等价。

**逐个比较纤维.** 对每个 $T$，定义中的映射位于 $M_T(Y)$ 上方。生象之间的映射可逐纤维检验是否为等价，故只需对每个 $v\colon T\to Y$ 检验下列映射是否为等价
$$
\operatorname{fib}_v\bigl(M_T(P)\to M_T(Y)\bigr)
\longrightarrow
\operatorname{fib}_{gv}\bigl(M_T(X)\to M_T(Z)\bigr).
$$
这里用 $p_X$ 复合，并用 $\eta$ 比较到 $Z$ 的两条复合态射。

## 例子

**圆周.** 开头的方块中，比较态射把 $n$ 送到为它选定的环路。沿[[covering-space|万有覆叠]] $t\mapsto e^{2\pi it}$ 将环路提升到实直线上，取 $0$ 为起点，终点就是环绕数。终点固定后，这些路径可以沿直线同伦收缩到连接两端点的线段，故环绕数给出等价
$$
*\times_{S^1}*\simeq\Omega_1 S^1\xrightarrow{\sim}\mathbb Z.
$$
在这个等价下，两种选法给出的比较态射分别是
$$
n\longmapsto n,\qquad n\longmapsto 0.
$$
前者是恒等映射，后者漏掉了所有环绕数非零的分支。

**经典范畴.** 在经典范畴中，映射生象都是静止的。只有当 $fu=gv$ 时，二者间才有路径，且此时路径的选择可缩。因而方块是拉回方块当且仅当每对这样的 $u,v$ 都通过唯一的 $h\colon T\to P$ 分解。

**抛物线与切线.** 即使只需核对等式，也要留意用哪些对象来检验。设 $k$ 是域。在仿射平面 $Z=\operatorname{Spec}k[x,y]$ 中取抛物线 $X=V(y-x^2)$ 和它在原点的切线 $Y=V(y)$。两者相交的条件在任意交换 $k$-代数 $R$ 上写作
$$
X(R)\times_{Z(R)}Y(R)
=\{(r,0)\mid r\in R,\ r^2=0\}.
$$
这个函子由二重点 $P=\operatorname{Spec}(k[x]/(x^2))$ 表出。相应的坐标环正是
$$
k[x,y]/(y-x^2)\otimes_{k[x,y]}k[x,y]/(y)
\cong k[x]/(x^2).
$$
若只取扩域 $K/k$，$r^2=0$ 就迫使 $r=0$。这时把 $P$ 换成既约原点 $\operatorname{Spec}k$ 也得到同样的点集。取 $R=k[\varepsilon]/(\varepsilon^2)$，两者就能区分开来。

![抛物线在原点与横轴相切，红箭头表示两者共有的非零切向量。](#fig-2)
*点 $(\varepsilon,0)$ 同时落在两条曲线上。它给出的态射 $\operatorname{Spec}R\to Z$ 经过 $P$，却不经过既约原点，因为 $\varepsilon\ne0$。*

## 性质

**拼接.** 设下图的右方块是拉回方块。

![上行从 P 经 Q 到 X，下行从 W 经 Y 到 Z。右方块为拉回。](#fig-3)
*外矩形中的交换同伦由两个小方块的交换同伦拼成。*

对每个 $T$，简记 $M=M_T$。把右方块给出的等价代入左方块的比较映射，就得到
$$
\begin{aligned}
M(P)&\longrightarrow M(Q)\times_{M(Y)}M(W)\\
&\simeq (M(X)\times_{M(Z)}M(Y))\times_{M(Y)}M(W)\\
&\simeq M(X)\times_{M(Z)}M(W).
\end{aligned}
$$
复合正是外矩形的比较映射。因此左方块是拉回方块当且仅当外矩形是拉回方块。

**右方块的条件.** 沿用上图的记号，去掉右方块是拉回方块的假设。在集合中取 $Q=\{0,1\}$，其余五个顶点都是单点，让 $P\to Q$ 选出 $0$。外矩形是拉回方块，而左方块不满足条件，因为 $Q\times_Y W$ 有两个点。若再把 $P,W$ 都换成空集，左方块和外矩形就都是拉回方块，右方块仍然不是。

**等价与单态射.** 若 $f\colon X\to Z$ 是等价，则对每个 $T$，$M_T(X)\to M_T(Z)$ 的每个纤维都可缩。若 $f$ 是单态射，则每个纤维或空或可缩。逐个比较纤维可知，沿 $g$ 拉回后得到的 $p_Y$ 也相应地是等价或单态射。

## 关联

在概形范畴中，将态射沿另一条态射拉回，称为[[base-change-schemes|基变换]]。平坦、光滑和平展态射在基变换下仍分别具有这些性质。

设 $S$ 是拟紧拟分离概形。在有限表现的光滑 $S$-概形所成的范畴 $\mathsf{Sm}_S$ 中，将平展态射 $p$ 沿开浸入 $j$ 拉回。

![V 到 X 的平展态射沿 U 到 X 的开浸入拉回，得到左上角的纤维积。](#fig-nis)
*当 $p$ 在既约闭补集上诱导同构时，这就是 Nisnevich 方块。*

具体地，[[distinguished-square|Nisnevich 方块]]还要求
$$
(V\setminus p^{-1}(U))_{\mathrm{red}}\xrightarrow{\sim}(X\setminus U)_{\mathrm{red}}.
$$
将概形送到它所表出的 Nisnevich 层，所得的 Yoneda 嵌入保持拉回。由 Nisnevich 切除，向任意 Nisnevich 生象层映射时，所得方块也是拉回，因而原方块在层范畴中又是[[cocartesian-square|推出方块]]。再作 $\mathbb A^1$-局部化仍得到推出方块，因为局部化函子保持余极限。

# cartesian square

Is the following square of animae a **pullback square**? Both maps $i$ pick out the basepoint $1$ of the circle, and the upper left corner is the discrete anima of integers.

![The integers map to two singletons, which both map to the circle by i.](#fig-loop)
*Both composites send every integer to $1$.*

To specify a homotopy between the composites we still have to choose a loop based at $1$ for each integer $n$. For example, the following two choices give loops of winding numbers $n$ and $0$ respectively.
$$
\eta_n(t)=e^{2\pi i nt},\qquad \eta'_n(t)=1,\qquad 0\le t\le1.
$$
The four edges are the same, but only the first choice gives a pullback square.

## Definition

In a category $\mathcal C$, consider the inner square below with a specified homotopy $\eta\colon fp_X\simeq gp_Y$ witnessing commutativity.

![The inner square commutes by η. The outer maps u and v from T are to factor through h.](#fig-1)
*The dashed arrow $h$ gives $u=p_Xh$, $v=p_Yh$ and a homotopy $\eta h\colon fu\simeq gv$.*

For $T\in\mathcal C$, write $M_T(A)=\operatorname{Map}_{\mathcal C}(T,A)$. The inner square is **cartesian**, or a **pullback square**, if the following map is an equivalence for every $T$.
$$
\begin{aligned}
M_T(P)&\longrightarrow M_T(X)\times_{M_T(Z)}M_T(Y),\\
h&\longmapsto(p_Xh,p_Yh,\eta h).
\end{aligned}
$$

## Equivalent characterizations

**Comparison map.** The condition says exactly that the given cone is a limit of $X\xrightarrow{f}Z\xleftarrow{g}Y$. Thus if the [[pullback-category|fiber product]] exists, it suffices to test whether the comparison map determined by the square is an equivalence.
$$
(p_X,p_Y,\eta)\colon P\longrightarrow X\times_Z Y.
$$
Even if the objects $P$ and $X\times_Z Y$ are equivalent, this particular map need not be an equivalence.

**Fiberwise criterion.** For each $T$ the defining map is a map over $M_T(Y)$. An equivalence of animae over a base can be detected on fibers. It thus suffices to test the following map for every $v\colon T\to Y$.
$$
\operatorname{fib}_v\bigl(M_T(P)\to M_T(Y)\bigr)
\longrightarrow
\operatorname{fib}_{gv}\bigl(M_T(X)\to M_T(Z)\bigr).
$$
This map uses postcomposition with $p_X$ and the homotopy $\eta$ between the two composites to $Z$.

## Examples

**The circle.** In the opening square, the comparison map sends $n$ to its chosen loop. Lift loops through the [[covering-space|universal cover]] $t\mapsto e^{2\pi it}$ starting at $0$. The endpoint is the winding number. With the endpoint fixed, linear interpolation contracts the space of such paths to the straight path between the endpoints. Thus winding number gives an equivalence
$$
*\times_{S^1}*\simeq\Omega_1 S^1\xrightarrow{\sim}\mathbb Z.
$$
Under this equivalence, the two comparison maps become
$$
n\longmapsto n,\qquad n\longmapsto 0.
$$
The first is the identity. The second misses every component of nonzero winding number.

**Ordinary categories.** In an ordinary category all mapping animae are static. A path between $fu$ and $gv$ exists precisely when $fu=gv$, in which case the space of choices is contractible. The square is therefore cartesian if and only if each such pair $u,v$ factors through a unique $h\colon T\to P$.

**A parabola and its tangent.** Even when paths reduce to equalities, the choice of test objects matters. Let $k$ be a field. In the affine plane $Z=\operatorname{Spec}k[x,y]$, take the parabola $X=V(y-x^2)$ and its tangent line $Y=V(y)$ at the origin. Over any commutative $k$-algebra $R$, the intersection is given by
$$
X(R)\times_{Z(R)}Y(R)
=\{(r,0)\mid r\in R,\ r^2=0\}.
$$
This functor is represented by the double point $P=\operatorname{Spec}(k[x]/(x^2))$. Its coordinate ring is
$$
k[x,y]/(y-x^2)\otimes_{k[x,y]}k[x,y]/(y)
\cong k[x]/(x^2).
$$
For a field extension $K/k$, the equation $r^2=0$ forces $r=0$. Replacing $P$ by the reduced origin $\operatorname{Spec}k$ would give the same sets of field-valued points. Take $R=k[\varepsilon]/(\varepsilon^2)$ to see the difference.

![The parabola is tangent to the horizontal axis at the origin. The red arrow denotes a nonzero tangent vector common to both.](#fig-2)
*The point $(\varepsilon,0)$ lies on both curves. The resulting map $\operatorname{Spec}R\to Z$ factors through $P$ but not through the reduced origin, since $\varepsilon\ne0$.*

## Properties

**Pasting.** Suppose the right square is cartesian.

![The top row runs from P through Q to X, and the bottom from W through Y to Z. The right square is cartesian.](#fig-3)
*The homotopy in the outer rectangle is obtained by pasting the two given homotopies.*

For each $T$, write $M=M_T$. Substituting the equivalence from the right square into the comparison map for the left square gives
$$
\begin{aligned}
M(P)&\longrightarrow M(Q)\times_{M(Y)}M(W)\\
&\simeq (M(X)\times_{M(Z)}M(Y))\times_{M(Y)}M(W)\\
&\simeq M(X)\times_{M(Z)}M(W).
\end{aligned}
$$
The composite is precisely the comparison map for the outer rectangle. Thus the left square is cartesian if and only if the outer rectangle is.

**The hypothesis on the right.** Keep the notation of the diagram, but drop the assumption that the right square is cartesian. In sets let $Q=\{0,1\}$, take all other corners to be singletons and let $P\to Q$ pick $0$. The outer rectangle is cartesian, but the left square is not, since $Q\times_Y W$ has two points. Replacing both $P,W$ by the empty set makes the left square and rectangle cartesian, while the right square still fails to be cartesian.

**Equivalences and monomorphisms.** If $f\colon X\to Z$ is an equivalence, all fibers of $M_T(X)\to M_T(Z)$ are contractible for every $T$. For a monomorphism, each fiber is empty or contractible. The fiberwise criterion gives the same property for the pullback $p_Y$ along $g$.

## Connections

For schemes, pulling a morphism back along another is called [[base-change-schemes|base change]]. Flat, smooth and étale morphisms are stable under base change.

Let $S$ be a quasi-compact, quasi-separated scheme. In the category $\mathsf{Sm}_S$ of smooth $S$-schemes of finite presentation, pull an étale map $p$ back along an open immersion $j$.

![The étale map from V to X is pulled back along the open immersion from U to X.](#fig-nis)
*This is a Nisnevich square when $p$ induces an isomorphism on reduced closed complements.*

Explicitly, the extra condition for a [[distinguished-square|Nisnevich square]] is
$$
(V\setminus p^{-1}(U))_{\mathrm{red}}\xrightarrow{\sim}(X\setminus U)_{\mathrm{red}}.
$$
The Yoneda embedding into Nisnevich sheaves preserves this pullback. By Nisnevich excision, mapping into any Nisnevich sheaf of animae gives a pullback as well, so the original square is also a [[cocartesian-square|pushout square]] of sheaves. It remains a pushout after $\mathbb A^1$-localization since localization preserves colimits.

# 图源 / Figure sources

```tikz fig-loop
\begin{tikzcd}
\mathbb Z \arrow[d] \arrow[r] \arrow[dr,phantom,"\eta" description] & * \arrow[d,"i"] \\
* \arrow[r,"i"'] & S^1
\end{tikzcd}
```

```tikz fig-1
\begin{tikzcd}[column sep=3.0em, row sep=2.4em]
T \arrow[drr, bend left=18, "u"] \arrow[ddr, bend right=18, "v"'] \arrow[dr, dashed, "h" description] & & \\
& P \arrow[r, "p_X"] \arrow[d, "p_Y"'] \arrow[dr, phantom, "\eta" description] & X \arrow[d, "f"] \\
& Y \arrow[r, "g"'] & Z
\end{tikzcd}
```

```tikz fig-2 zh
\begin{tikzpicture}[>=stealth, font=\small]
  \fill[teal!8, draw=teal!65!black, dashed, rounded corners=10pt] (-1.35,-0.54) rectangle (1.65,0.34);
  \draw[thick, gray!85!black] (-2.65,0) -- (2.65,0) node[right] {$Y = V(y)$};
  \draw[very thick, teal!65!black, domain=-1.55:1.55, samples=65] plot (\x, {0.82*\x*\x});
  \node[teal!65!black, right] at (1.62,1.95) {$X = V(y - x^2)$};
  \node[gray!75!black, left] at (-1.62,1.95) {$Z = \operatorname{Spec}k[x,y]$};
  \draw[->, very thick, red!62!black] (0,0) -- (1.05,0);
  \fill[black] (0,0) circle (1.8pt);
  \node[teal!65!black, font=\scriptsize] at (0.15,-0.28) {$\text{二重点}$};
  \node[red!62!black, below] at (0.15,-0.64) {$T = \operatorname{Spec}(k[\varepsilon]/(\varepsilon^2)) \cong P = \operatorname{Spec}(k[x]/(x^2))$};
\end{tikzpicture}
```

```tikz fig-2 en
\begin{tikzpicture}[>=stealth, font=\small]
  \fill[teal!8, draw=teal!65!black, dashed, rounded corners=10pt] (-1.35,-0.54) rectangle (1.65,0.34);
  \draw[thick, gray!85!black] (-2.65,0) -- (2.65,0) node[right] {$Y = V(y)$};
  \draw[very thick, teal!65!black, domain=-1.55:1.55, samples=65] plot (\x, {0.82*\x*\x});
  \node[teal!65!black, right] at (1.62,1.95) {$X = V(y - x^2)$};
  \node[gray!75!black, left] at (-1.62,1.95) {$Z = \operatorname{Spec}k[x,y]$};
  \draw[->, very thick, red!62!black] (0,0) -- (1.05,0);
  \fill[black] (0,0) circle (1.8pt);
  \node[teal!65!black, font=\scriptsize] at (0.15,-0.28) {$\text{double point}$};
  \node[red!62!black, below] at (0.15,-0.64) {$T = \operatorname{Spec}(k[\varepsilon]/(\varepsilon^2)) \cong P = \operatorname{Spec}(k[x]/(x^2))$};
\end{tikzpicture}
```

```tikz fig-3
\begin{tikzcd}[column sep=3.5em,row sep=2.5em]
P \arrow[r,"a"] \arrow[d,"p"'] & Q \arrow[r,"b"] \arrow[d,"q"] \arrow[dr,phantom,"\lrcorner",very near start] & X \arrow[d,"f"]\\
W \arrow[r,"u"'] & Y \arrow[r,"v"'] & Z
\end{tikzcd}
```

```tikz fig-nis
\begin{tikzcd}
U\times_X V \arrow[r] \arrow[d] \arrow[dr,phantom,"\lrcorner",very near start] & V \arrow[d,"p"]\\
U \arrow[r,hook,"j"'] & X
\end{tikzcd}
```
