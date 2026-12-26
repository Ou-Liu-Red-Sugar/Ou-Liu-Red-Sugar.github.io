+++
order = 24
catalog_order = 25
related = ["pushout", "colimit", "cartesian-square", "zariski-square", "distinguished-square"]
aliases = ["余笛卡尔方块", "pushout square"]
glossary = ["I:cocartesian square"]
tags = ["G6VK", "GB2H", "G2RX"]

[[references]]
author = "Tyrone Cutler"
title = "Homotopy Pushouts I"
url = "https://www.math.uni-bielefeld.de/~tcutler/pdf/Week%208%20-%20Homotopy%20Pushouts%20I.pdf"
lang = "en"
locators = [{ locator = "Proposition 4.2", page = 8 }]
+++

# 推出方块

给定集合 $T$，要指定从 $\{1,2,3\}$ 到 $T$ 的函数，可以先分别在 $\{1,2\}$ 和 $\{2,3\}$ 上指定它的值。只有 $2$ 出现了两次。只要两次给它指定的值相同，两个函数就能唯一地粘合起来。

![两个子集分别包含 2，右下角是它们的并集。](#fig-sets)
*无论怎样选取 $T$，相容的函数都有唯一的粘合。这四个集合组成推出方块。*

## 定义

设 $\mathcal C$ 是范畴。给定下图中的内方块及使它交换的同伦 $\eta\colon i_Xf\simeq i_Yg$。

![从 A 经 X 和 Y 到 P 的两条复合态射由 η 比较。从 P 到 T 的虚线 h 给出从 X 和 Y 到 T 的态射。](#fig-1)
*取 $h\colon P\to T$，就得到 $u=hi_X$、$v=hi_Y$ 及同伦 $h\eta\colon uf\simeq vg$。*

对 $T\in\mathcal C$，记 $M^T(B)=\operatorname{Map}_{\mathcal C}(B,T)$。若对每个 $T$，下列映射都是等价，就称内方块为**推出方块**，也称**余笛卡尔方块**。
$$
\begin{aligned}
M^T(P)&\longrightarrow M^T(X)\times_{M^T(A)}M^T(Y),\\
h&\longmapsto (hi_X,hi_Y,h\eta).
\end{aligned}
$$

## 等价刻画

**相容的粘合.** 给定 $u,v$ 和同伦 $\alpha\colon uf\simeq vg$，一种粘合包括 $h$ 和右边拉回生象中的一条路径
$$
(hi_X,hi_Y,h\eta)\simeq(u,v,\alpha).
$$
这条路径既给出两个三角形的交换同伦，也说明它们怎样与 $\alpha$ 相容。所有粘合组成定义中映射在 $(u,v,\alpha)$ 处的纤维。因此，内方块是推出方块当且仅当对每个 $T$ 和每个这样的三元组，这个纤维都可缩。

**余极限.** 同一条件恰好说这个余锥是[[span|伸展]] $X\xleftarrow{f}A\xrightarrow{g}Y$ 的余极限。若[[pushout|推出]]存在，只需检验方块给出的比较态射是否为等价
$$
X\amalg_A Y\longrightarrow P.
$$

## 例子

**有限集.** 在经典范畴中，映射生象静止。给定 $uf=vg$ 时，相容路径的选择可缩。因此推出方块要求满足下式的 $h$ 存在且唯一
$$
hi_X=u,\qquad hi_Y=v.
$$
在开头的例子中，取至少含两个元素的 $T$。若把右下角换成 $\{1,2,3,4\}$，$h(4)$ 可以任取，粘合就不再唯一。若在原来的并集中把 $1$ 和 $3$ 认作一点，遇到 $u(1)\ne v(3)$ 时，即使 $u(2)=v(2)$，也不存在粘合。

**二点集的纬悬.** 现在把交集的两条包含映射换成
$$
*_1\longleftarrow S^0=\{0,1\}\longrightarrow *_2.
$$
在集合中，$0$ 和 $1$ 都要求两个单点的像相等，推出就是单点。换成生象，给定两个像 $x,y\in T$ 后，$0$ 和 $1$ 各要求一条从 $x$ 到 $y$ 的路径。

![左右顶点分别为两个单点。两条半圆从左向右，对应于 0 和 1。](#fig-arcs)
*两条半圆都从 $*_1$ 到 $*_2$。映到 $T$ 时，一条给出路径 $p_0$，另一条给出 $p_1$。*

把圆周沿这两个顶点分开，就能看出从圆周映到 $T$ 恰好给出上述数据。换句话说，沿 $p_0$ 去，再沿 $p_1$ 反向返回，就得到自由环路。于是
$$
\operatorname{Map}_{\mathsf{An}}(S^1,T)
\simeq T\times_{T\times T}T,\qquad
*_1\amalg^{\mathsf{An}}_{S^0}*_2\simeq S^1.
$$
这里 $T\to T\times T$ 的两条映射都是对角线。

在拓扑空间的经典范畴中，同一伸展的严格推出仍是单点。一般地，若 $f,g$ 中有一条是闭余纤维化，则严格推出可以计算[[homotopy-pushout|同伦推出]]。例如，两条端点包含映射 $S^0\hookrightarrow[0,1]$ 都是闭余纤维化。把两份闭区间的对应端点粘合，严格推出就是上图的圆周。

## 性质

**拼接.** 设左方块是推出方块，外矩形取两个小方块拼成的交换同伦。

![上行从 A 经 X 到 Z，下行从 Y 经 P 到 Q。左方块标为推出。](#fig-2)
*对每个 $T$ 施以 $\operatorname{Map}_{\mathcal C}(-,T)$，箭头反向，左方块就成为右边的拉回方块。*

由[[cartesian-square|拉回方块]]的拼接性质，右方块是推出方块当且仅当外矩形是推出方块。同样由对偶性，若定义图中的上边 $f$ 是等价，沿 $g$ 推出后的 $i_Y$ 也是等价。

**伴随函子.** 左伴随保持余极限，因而保持推出。例如添不交基点的函子 $(-)_+\colon\mathsf{An}\to\mathsf{An}_*$ 满足
$$
(X\amalg_A Y)_+\simeq X_+\amalg_{A_+}Y_+.
$$
将集合看成静止生象的函子是 $\pi_0$ 的右伴随。对上面的伸展，先在集合中作推出，再把结果看成静止生象，得到的是单点。若先把三个集合看成静止生象，再作推出，得到的却是圆周。所以右伴随一般不保持推出。若两个范畴都[[stable-category|稳定]]，拉回方块与推出方块一致，右伴随保持拉回，因而也保持推出。

## 关联

**开集的粘合.** 设 $X=U\cup V$ 是两个开子概形的并。沿交集粘合 $U,V$ 给出概形范畴中的推出方块。生象值 Zariski 层 $F$ 将它送到拉回方块。

![左图把 U 和 V 沿 W 粘合，右图中从 F(X) 出发的两个限制映射在 F(W) 处比较。](#fig-sheaf)
*取 $W=U\cap V$。右图的拉回条件说，给出 $X$ 上的截面，就相当于给出两个开集上的截面及它们在交集上的相容同伦。*

**Nisnevich 切除.** 设 $S$ 是拟紧拟分离概形。在有限表现的光滑 $S$-概形中，保留开浸入 $j$，允许 $p\colon V\to X$ 是在既约闭补集上诱导同构的平展态射。取 $W=U\times_X V$，便得到 [[distinguished-square|Nisnevich 方块]]。左图经母题局部化成为推出方块。另一方面，把右图中的 $F$ 换成谱值 Nisnevich 层 $E$，所得方块仍是拉回方块。将这个拉回写成纤维序列，就得到
$$
E(X)\longrightarrow E(U)\oplus E(V)
\xrightarrow{\ p'^*-j'^*\ }E(W).
$$
这就是 Mayer–Vietoris 纤维序列。

# cocartesian square

To define a function from $\{1,2,3\}$ to a set $T$, we can first give its values on $\{1,2\}$ and on $\{2,3\}$. Only $2$ occurs twice. If the two values assigned to $2$ agree, the functions glue uniquely.

![The subsets meet at 2. Their union lies at the lower right.](#fig-sets)
*For every $T$, compatible functions glue uniquely. These four sets form a pushout square.*

## Definition

Consider the inner square in a category $\mathcal C$ with a specified homotopy $\eta\colon i_Xf\simeq i_Yg$ witnessing commutativity.

![A homotopy η compares the composites from A to P. The dashed map h induces the two outer maps to T.](#fig-1)
*A map $h\colon P\to T$ gives $u=hi_X$, $v=hi_Y$ and a homotopy $h\eta\colon uf\simeq vg$.*

For $T\in\mathcal C$, write $M^T(B)=\operatorname{Map}_{\mathcal C}(B,T)$. The inner square is **cocartesian**, or a **pushout square**, if the following map is an equivalence for every $T$.
$$
\begin{aligned}
M^T(P)&\longrightarrow M^T(X)\times_{M^T(A)}M^T(Y),\\
h&\longmapsto (hi_X,hi_Y,h\eta).
\end{aligned}
$$

## Equivalent characterizations

**Compatible gluings.** Given $u,v$ and a homotopy $\alpha\colon uf\simeq vg$, a gluing consists of a map $h$ and a path in the pullback on the right
$$
(hi_X,hi_Y,h\eta)\simeq(u,v,\alpha).
$$
This path supplies the homotopies in the two triangles and their compatibility with $\alpha$. The anima of gluings is the fiber of the defining map at $(u,v,\alpha)$. Thus the square is cocartesian if and only if this fiber is contractible for every $T$ and every such triple.

**Colimit.** The condition says exactly that this cocone is a colimit of the [[span|span]] $X\xleftarrow{f}A\xrightarrow{g}Y$. If the [[pushout|pushout]] exists, it suffices to check whether the comparison map supplied by the square is an equivalence.
$$
X\amalg_A Y\longrightarrow P.
$$

## Examples

**Finite sets.** In an ordinary category the mapping animae are static. When $uf=vg$, there is a contractible choice of path between them. For a pushout square we therefore require a unique $h$ satisfying
$$
hi_X=u,\qquad hi_Y=v.
$$
In the opening example, take $T$ with at least two elements. If we enlarge the lower right corner to $\{1,2,3,4\}$, we can choose $h(4)$ freely, so uniqueness fails. If instead we identify $1$ and $3$ in the original union, then a pair with $u(1)\ne v(3)$ cannot be glued even if $u(2)=v(2)$.

**Suspension of a two-point set.** Now replace the two inclusions of the intersection by the span
$$
*_1\longleftarrow S^0=\{0,1\}\longrightarrow *_2.
$$
In sets, both $0$ and $1$ impose the same equality on the images of the two singletons, so the pushout is a point. In animae, once we choose the images $x,y\in T$, each element of $S^0$ calls for a path from $x$ to $y$.

![Two semicircles oriented from the left vertex to the right are indexed by 0 and 1.](#fig-arcs)
*Both semicircles run from $*_1$ to $*_2$. A map to $T$ takes them to the paths $p_0$ and $p_1$.*

Cutting the circle at its two vertices shows that maps from the circle to $T$ give exactly these data. Following $p_0$ and returning along $p_1$ in reverse traces out a free loop. Hence
$$
\operatorname{Map}_{\mathsf{An}}(S^1,T)
\simeq T\times_{T\times T}T,\qquad
*_1\amalg^{\mathsf{An}}_{S^0}*_2\simeq S^1.
$$
Both maps $T\to T\times T$ are diagonals.

The strict pushout of the same span in ordinary topological spaces is a point. In general, if either $f$ or $g$ is a closed cofibration, the strict pushout computes the [[homotopy-pushout|homotopy pushout]]. For instance, both inclusions of the endpoints $S^0\hookrightarrow[0,1]$ are closed cofibrations. Gluing two copies of the interval at corresponding endpoints gives the circle above as a strict pushout.

## Properties

**Pasting.** Suppose the left square is cocartesian. Equip the outer rectangle with the homotopy obtained by pasting.

![The upper row runs from A through X to Z, and the lower from Y through P to Q. The left square is marked as a pushout.](#fig-2)
*Applying $\operatorname{Map}_{\mathcal C}(-,T)$ reverses arrows and turns the left square into a pullback on the right.*

By the pasting law for [[cartesian-square|pullback squares]], the right square is cocartesian if and only if the outer rectangle is. The duality also shows that if the upper edge $f$ of a pushout square is an equivalence, so is the lower edge $i_Y$.

**Adjoints.** Left adjoints preserve colimits and hence pushouts. For example, adjoining a disjoint basepoint by $(-)_+\colon\mathsf{An}\to\mathsf{An}_*$ gives
$$
(X\amalg_A Y)_+\simeq X_+\amalg_{A_+}Y_+.
$$
The inclusion of sets as discrete animae is right adjoint to $\pi_0$. It takes the one-point pushout in sets to a point, whereas the corresponding pushout in animae is a circle. Thus right adjoints need not preserve pushouts. Between [[stable-category|stable categories]] they do, since they preserve pullbacks and the two kinds of squares coincide.

## Connections

**Gluing open subschemes.** Let $X=U\cup V$ be a union of two open subschemes. Gluing $U,V$ along their intersection gives a pushout square of schemes. A Zariski sheaf of animae $F$ takes it to a pullback square.

![On the left U and V are glued along W. On the right the two restrictions from F(X) are compared in F(W).](#fig-sheaf)
*Here $W=U\cap V$. The pullback on the right describes a section on $X$ by sections on the two opens and a homotopy on their intersection.*

**Nisnevich excision.** Let $S$ be quasi-compact and quasi-separated. For smooth $S$-schemes of finite presentation, keep the open immersion $j$ and allow $p\colon V\to X$ to be an étale map inducing an isomorphism on reduced closed complements. Taking $W=U\times_X V$ gives a [[distinguished-square|Nisnevich square]]. The left square becomes a pushout after motivic localization. Replacing $F$ in the right square by a Nisnevich sheaf of spectra $E$ still gives a pullback. Writing this pullback as a fiber sequence gives
$$
E(X)\longrightarrow E(U)\oplus E(V)
\xrightarrow{\ p'^*-j'^*\ }E(W).
$$
This is the Mayer–Vietoris fiber sequence.

# 图源 / Figure sources

```tikz fig-sets
\begin{tikzcd}[column sep=3em,row sep=2.2em]
{\{2\}}\arrow[r,hook]\arrow[d,hook] & {\{1,2\}}\arrow[d,hook]\\
{\{2,3\}}\arrow[r,hook] & {\{1,2,3\}}\arrow[ul,phantom,"\ulcorner",very near start]
\end{tikzcd}
```

```tikz fig-1
\begin{tikzcd}[column sep=2.9em, row sep=2.4em]
A \arrow[r, "f"] \arrow[d, "g"'] & X \arrow[d, "i_X"] \arrow[ddr, bend left=18, "u"] & \\
Y \arrow[r, "i_Y"'] \arrow[drr, bend right=18, "v"'] & P \arrow[ul, phantom, "\eta" description] \arrow[dr, dashed, "h" description] & \\
& & T
\end{tikzcd}
```

```tikz fig-2
\begin{tikzcd}[column sep=2.8em, row sep=2.3em]
A \arrow[r, "f"] \arrow[d, "g"'] & X \arrow[r, "f'"] \arrow[d, "i_X"] & Z \arrow[d, "i_Z"] \\
Y \arrow[r, "i_Y"'] & P \arrow[ul, phantom, "\ulcorner", very near start] \arrow[r, "j"'] & Q
\end{tikzcd}
```

```tikz fig-arcs
\begin{tikzpicture}[>=Latex]
\draw[teal!75!black,very thick] (0,0) circle (1.1);
\draw[teal!75!black,very thick,->] (-1.1,0) arc (180:83:1.1);
\draw[teal!75!black,very thick,->] (-1.1,0) arc (180:277:1.1);
\node[above] at (0,1.16) {$0$};
\node[below] at (0,-1.16) {$1$};
\fill (-1.1,0) circle (2pt) node[left=3pt] {$*_1$};
\fill (1.1,0) circle (2pt) node[right=3pt] {$*_2$};
\end{tikzpicture}
```

```tikz fig-sheaf
\begin{tikzcd}[column sep=2.8em,row sep=2.5em]
W \arrow[r,"j'"] \arrow[d,"p'"'] & V \arrow[d,"p"] & F(X) \arrow[r,"j^*"] \arrow[d,"p^*"'] \arrow[dr,phantom,"\lrcorner",very near start] & F(U) \arrow[d,"p'^*"]\\
U \arrow[r,hook,"j"'] & X & F(V) \arrow[r,"j'^*"'] & F(W)
\end{tikzcd}
```
