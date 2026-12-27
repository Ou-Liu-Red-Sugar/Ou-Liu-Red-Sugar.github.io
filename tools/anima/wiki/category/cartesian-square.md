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

在生象范畴中，只看四条边，能否判断一个方块是不是**拉回方块**？下图中，两条标为 $\iota$ 的映射都选出圆周的基点 $1$，左上角是由整数组成的静止生象。

![整数分别映到两个单点，再由两个基点映射 ι 映入圆周。](#fig-loop)
*两条复合映射都把每个整数送到 $1$。*

既然两条复合映射都是常值映射，同伦 $\eta$ 还能怎样选？从 $\mathbb Z$ 出发，只需为每个整数 $n$ 指定一条从 $1$ 回到 $1$ 的环路。下面两种选法给出的环路，环绕数分别是 $n$ 和 $0$。
$$
\eta_n(t)=e^{2\pi i nt},\qquad \eta'_n(t)=1,\qquad 0\le t\le1.
$$
四条边完全一样，只有第一种选法给出拉回方块。要看出两者的区别，得看交换同伦怎样参与拉回的泛性质。

## 定义

设 $\mathcal C$ 是范畴。给定下图中的内方块，连同使它交换的同伦 $\eta\colon fp_X\simeq gp_Y$。

![内方块从 P 经 X 或 Y 到 Z，指定同伦 η。外部从 T 出发的 u 和 v 待经 h 分解。](#fig-1)
*给定虚线 $h$，就得到 $u=p_Xh$、$v=p_Yh$ 以及同伦 $\eta h\colon fu\simeq gv$。*

对 $T\in\mathcal C$，记 $M_T(A)=\operatorname{Map}_{\mathcal C}(T,A)$。若对每个 $T$，下面把 $h$ 送到这三项数据的映射都是等价，就称内方块为**拉回方块**，也称**笛卡尔方块**。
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

**逐个比较纤维.** 定义中的比较映射两边都自然地映到 $M_T(Y)$。左边把 $h$ 送到 $p_Yh$，右边把 $(u,v,\theta)$ 送到 $v$，其中 $\theta\colon fu\simeq gv$。固定 $v\colon T\to Y$，在 $v$ 处取纤维，就得到
$$
\operatorname{fib}_v\bigl(M_T(P)\to M_T(Y)\bigr)
\longrightarrow
\operatorname{fib}_{gv}\bigl(M_T(X)\to M_T(Z)\bigr).
$$
左边的一点由 $h\colon T\to P$ 和同伦 $\lambda\colon p_Yh\simeq v$ 给出。映射的作用为
$$
(h,\lambda)\longmapsto (p_Xh,g\lambda\circ\eta h).
$$
由于生象之间的等价可以逐纤维检验，原方块是拉回方块当且仅当对每个 $T$ 和 $v$，这个映射都是等价。

## 例子

**圆周.** 纤维积 $*\times_{S^1}*$ 的一个点恰好给出一条从 $1$ 回到 $1$ 的路径。因此开头的比较态射把 $n$ 送到为它选定的环路。

怎样判断这个映射是不是等价？沿[[covering-space|万有覆叠]] $t\mapsto e^{2\pi it}$ 把环路提升到实直线上。若提升从 $0$ 出发，终点就是一个整数，即环路的环绕数。提升连续地依赖于环路。固定终点 $n$ 后，用直线同伦就能把所有这样的路径收缩到 $t\mapsto nt$。故环绕数给出等价
$$
*\times_{S^1}*\simeq\Omega_1 S^1\xrightarrow{\sim}\mathbb Z.
$$
在这个等价下，两种选法给出的比较态射分别是
$$
n\longmapsto n,\qquad n\longmapsto 0.
$$
前者是恒等映射，后者漏掉了所有环绕数非零的分支。因此只有第一种选择给出拉回方块。

**经典范畴.** 在经典范畴中，映射生象都是静止的。只有当 $fu=gv$ 时，二者间才有路径，且此时路径的选择可缩。因而方块是拉回方块当且仅当每对这样的 $u,v$ 都通过唯一的 $h\colon T\to P$ 分解。

**抛物线与切线.** 即使只需核对等式，也要留意用哪些对象来检验。设 $k$ 是域，在仿射平面 $Z=\operatorname{Spec}k[x,y]$ 中取抛物线 $X=V(y-x^2)$ 和它在原点的切线 $Y=V(y)$。

对任意扩域 $K/k$，两条曲线公共的 $K$-点只有原点，因为 $r^2=0$ 在域中只有零解。这样能否断定既约原点 $\operatorname{Spec}k$ 就是纤维积？取任意交换 $k$-代数 $R$，有
$$
X(R)\times_{Z(R)}Y(R)
=\{(r,0)\mid r\in R,\ r^2=0\}.
$$
给出这样的 $r$，正是给出一个把 $x$ 送到 $r$ 的 $k$-代数同态 $k[x]/(x^2)\to R$。因此这个函子由二重点 $P=\operatorname{Spec}(k[x]/(x^2))$ 表出。对坐标环作张量积也得到
$$
k[x,y]/(y-x^2)\otimes_{k[x,y]}k[x,y]/(y)
\cong k[x]/(x^2).
$$
要区分二重点与既约原点，可以取 $R=k[\varepsilon]/(\varepsilon^2)$。此时 $\varepsilon$ 是 $r^2=0$ 的一个非零解。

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

**右方块的条件.** 若不要求右方块是拉回方块，左方块与外矩形就未必同时是拉回方块。在集合范畴中，取 $Q=\{0,1\}$，让 $A$ 依次取单点集和空集。

![上行从 A 经两点集 Q 到单点集。下行从 A 经单点集到单点集。第一条竖边为恒等映射。](#fig-counter)
*映射 $a$ 把 $A$ 的每个元素送到 $0$。右方块的比较映射是 $Q\to *$，它不是双射。*

外矩形总是拉回方块。左方块的比较映射是
$$
A\longrightarrow Q\times A,\qquad x\longmapsto (0,x).
$$

当 $A$ 是单点集时，比较映射漏掉了一个点，左方块就不是拉回方块。当 $A$ 为空时，比较映射是双射，左方块和外矩形都是拉回方块。可见即使这两个方块都是拉回方块，也推不出右方块是拉回方块。

**等价与单态射.** 若 $f\colon X\to Z$ 是等价，则对每个 $T$，$M_T(X)\to M_T(Z)$ 的每个纤维都可缩。若 $f$ 是单态射，则每个纤维或空或可缩。逐个比较纤维可知，沿 $g$ 拉回后得到的 $p_Y$ 也相应地是等价或单态射。

## 关联

在概形范畴中，将态射沿另一条态射拉回，称为[[base-change-schemes|基变换]]。平坦、光滑和平展态射在基变换下仍分别具有这些性质。

设 $S$ 是拟紧拟分离概形。在有限表现的光滑 $S$-概形所成的范畴 $\mathsf{Sm}_S$ 中，将平展态射 $p$ 沿开浸入 $j$ 拉回。

![V 到 X 的平展态射沿 U 到 X 的开浸入拉回，得到左上角的纤维积。](#fig-nis)
*记 $W=U\times_X V$。沿开浸入 $j$ 拉回，得到的是 $V$ 中的开子概形 $p^{-1}(U)$。*

要使上图成为 [[distinguished-square|Nisnevich 方块]]，还要求 $p$ 在既约闭补集上诱导同构
$$
(V\setminus p^{-1}(U))_{\mathrm{red}}\xrightarrow{\sim}(X\setminus U)_{\mathrm{red}}.
$$
把四个概形换成它们表出的 Nisnevich 层。由于 Yoneda 嵌入保持拉回，所得方块仍是拉回方块。另一方面，对任意 Nisnevich 生象层 $\mathcal F$，由 Nisnevich 切除有
$$
\mathcal F(X)\xrightarrow{\sim}
\mathcal F(U)\times_{\mathcal F(W)}\mathcal F(V).
$$
由 Yoneda 引理，$\mathcal F(X)$ 正是从 $X$ 所表出的层到 $\mathcal F$ 的映射生象。其余三项也一样。于是这个等价说明所得方块在层范畴中又是[[cocartesian-square|推出方块]]。再作 $\mathbb A^1$-局部化仍得到推出方块，因为局部化函子保持余极限。

# cartesian square

Can we tell from its four edges whether a square of animae is a **pullback square**? In the example below, both maps $\iota$ pick out the basepoint $1$ of the circle, and the upper left corner is the static anima of integers.

![The integers map to two singletons, which both map to the circle by ι.](#fig-loop)
*Both composites send every integer to $1$.*

Both composites are constant. What choices are there for the homotopy $\eta$ between them? Since the integers form a discrete set, we can choose a loop at $1$ independently for each integer $n$. The following two choices give loops of winding numbers $n$ and $0$, respectively.
$$
\eta_n(t)=e^{2\pi i nt},\qquad \eta'_n(t)=1,\qquad 0\le t\le1.
$$
The four edges are the same, but only the first choice gives a pullback square. To see why, consider how the homotopy enters the universal property.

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

**Fiberwise criterion.** Both sides of the comparison map in the definition lie over $M_T(Y)$. On the left we send $h$ to $p_Yh$. On the right we send $(u,v,\theta)$ to $v$, where $\theta\colon fu\simeq gv$. Taking fibers over a fixed $v\colon T\to Y$ gives
$$
\operatorname{fib}_v\bigl(M_T(P)\to M_T(Y)\bigr)
\longrightarrow
\operatorname{fib}_{gv}\bigl(M_T(X)\to M_T(Z)\bigr).
$$
A point on the left consists of $h\colon T\to P$ and a homotopy $\lambda\colon p_Yh\simeq v$. The map is given by
$$
(h,\lambda)\longmapsto (p_Xh,g\lambda\circ\eta h).
$$
Since equivalences of animae can be detected on fibers, the original square is cartesian if and only if this map is an equivalence for every $T$ and $v$.

## Examples

**The circle.** A point of $*\times_{S^1}*$ specifies a path from $1$ back to $1$. Thus the comparison map in the opening example sends $n$ to its chosen loop.

To test whether this map is an equivalence, lift each loop to the real line along the [[covering-space|universal cover]] $t\mapsto e^{2\pi it}$, starting at $0$. The endpoint is an integer, the winding number of the loop. The lift depends continuously on the loop. For a fixed endpoint $n$, linear interpolation contracts the space of lifted paths to $t\mapsto nt$. Thus winding number gives an equivalence
$$
*\times_{S^1}*\simeq\Omega_1 S^1\xrightarrow{\sim}\mathbb Z.
$$
Under this equivalence, the two comparison maps become
$$
n\longmapsto n,\qquad n\longmapsto 0.
$$
The first is the identity. The second misses every component of nonzero winding number. Only the first choice gives a pullback square.

**Ordinary categories.** In an ordinary category all mapping animae are static. A path between $fu$ and $gv$ exists precisely when $fu=gv$, in which case the space of choices is contractible. The square is therefore cartesian if and only if each such pair $u,v$ factors through a unique $h\colon T\to P$.

**A parabola and its tangent.** Even when paths reduce to equalities, the choice of test objects matters. Let $k$ be a field. In the affine plane $Z=\operatorname{Spec}k[x,y]$, take the parabola $X=V(y-x^2)$ and its tangent line $Y=V(y)$ at the origin.

Over any field extension $K/k$, the only common $K$-point of the two curves is the origin, since $r^2=0$ forces $r=0$ in a field. Does it follow that the reduced origin $\operatorname{Spec}k$ is the fiber product? For any commutative $k$-algebra $R$ we have
$$
X(R)\times_{Z(R)}Y(R)
=\{(r,0)\mid r\in R,\ r^2=0\}.
$$
Such an $r$ determines and is determined by a $k$-algebra map $k[x]/(x^2)\to R$ sending $x$ to $r$. Thus the double point $P=\operatorname{Spec}(k[x]/(x^2))$ represents this functor. Taking the tensor product of coordinate rings gives the same result,
$$
k[x,y]/(y-x^2)\otimes_{k[x,y]}k[x,y]/(y)
\cong k[x]/(x^2).
$$
To distinguish the double point from the reduced origin, take $R=k[\varepsilon]/(\varepsilon^2)$. Then $\varepsilon$ is a nonzero solution of $r^2=0$.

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

**The hypothesis on the right.** If the right square is not assumed to be cartesian, the left square and the outer rectangle can behave differently. In sets let $Q=\{0,1\}$ and take $A$ to be first a singleton and then the empty set.

![The top row runs from A through the two-element set Q to a singleton. The bottom row runs from A through two singletons. The left vertical map is the identity.](#fig-counter)
*The map $a$ sends each element of $A$ to $0$. The comparison map for the right square is $Q\to *$, which is not bijective.*

The outer rectangle is always cartesian. The comparison map for the left square is
$$
A\longrightarrow Q\times A,\qquad x\longmapsto (0,x).
$$

If $A$ is a singleton, the comparison map misses one point, so the left square is not cartesian. If $A$ is empty, the comparison map is a bijection. Thus even when both the left square and the outer rectangle are cartesian, the right square need not be.

**Equivalences and monomorphisms.** If $f\colon X\to Z$ is an equivalence, all fibers of $M_T(X)\to M_T(Z)$ are contractible for every $T$. For a monomorphism, each fiber is empty or contractible. The fiberwise criterion gives the same property for the pullback $p_Y$ along $g$.

## Connections

For schemes, pulling a morphism back along another is called [[base-change-schemes|base change]]. Flat, smooth and étale morphisms are stable under base change.

Let $S$ be a quasi-compact, quasi-separated scheme. In the category $\mathsf{Sm}_S$ of smooth $S$-schemes of finite presentation, pull an étale map $p$ back along an open immersion $j$.

![The étale map from V to X is pulled back along the open immersion from U to X.](#fig-nis)
*Write $W=U\times_X V$. Pulling back along the open immersion $j$ gives the open subscheme $p^{-1}(U)$ of $V$.*

For this to be a [[distinguished-square|Nisnevich square]], we also require $p$ to induce an isomorphism on reduced closed complements
$$
(V\setminus p^{-1}(U))_{\mathrm{red}}\xrightarrow{\sim}(X\setminus U)_{\mathrm{red}}.
$$
Replace the four schemes by the Nisnevich sheaves they represent. The resulting square is still cartesian because the Yoneda embedding preserves pullbacks. On the other hand, Nisnevich excision gives an equivalence
$$
\mathcal F(X)\xrightarrow{\sim}
\mathcal F(U)\times_{\mathcal F(W)}\mathcal F(V)
$$
for every Nisnevich sheaf of animae $\mathcal F$. By the Yoneda lemma, $\mathcal F(X)$ is the anima of maps from the sheaf represented by $X$ to $\mathcal F$, and similarly for the other three terms. This equivalence therefore says that the square is also a [[cocartesian-square|pushout square]] of sheaves. It remains a pushout after $\mathbb A^1$-localization since localization preserves colimits.

# 图源 / Figure sources

```tikz fig-loop
\begin{tikzcd}
\mathbb Z \arrow[d] \arrow[r] \arrow[dr,phantom,"\eta" description] & * \arrow[d,"\iota"] \\
* \arrow[r,"\iota"'] & S^1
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
  \node[red!62!black, below] at (0.15,-0.64) {$x\mapsto\varepsilon,\quad y\mapsto 0$};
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
  \node[red!62!black, below] at (0.15,-0.64) {$x\mapsto\varepsilon,\quad y\mapsto 0$};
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

```tikz fig-counter
\begin{tikzcd}[column sep=2.9em,row sep=2.1em]
A\arrow[r,"a"]\arrow[d,"\mathrm{id}_A"']&Q\arrow[r]\arrow[d]& *\arrow[d,"\mathrm{id}"]\\
A\arrow[r]& *\arrow[r,"\mathrm{id}"']& *
\end{tikzcd}
```
