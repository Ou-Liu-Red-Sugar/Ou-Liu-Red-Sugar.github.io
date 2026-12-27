+++
order = 24
catalog_order = 25
related = ["pushout", "colimit", "cartesian-square", "zariski-square", "distinguished-square", "homotopy-pushout", "suspension", "span", "stable-category", "motivic-localization"]
aliases = ["余笛卡尔方块", "pushout square"]
glossary = ["I:cocartesian square"]
tags = ["GQX7", "G6VK", "GB2H", "G2RX"]

[[references]]
author = "Tyrone Cutler"
title = "Homotopy Pushouts I"
url = "https://www.math.uni-bielefeld.de/~tcutler/pdf/Week%208%20-%20Homotopy%20Pushouts%20I.pdf"
lang = "en"
locators = [{ locator = "Proposition 4.2", page = 8 }]
+++

# 推出方块

给定集合 $T$，要指定从 $\{1,2,3\}$ 到 $T$ 的函数，可以先在 $\{1,2\}$ 和 $\{2,3\}$ 上各给一个函数。这两个子集的交集是 $\{2\}$。只要两个函数在 $2$ 处取值相同，它们就能唯一地粘合起来。

![两个子集分别包含 2，右下角是它们的并集。](#fig-sets)
*反过来，把粘合得到的函数限制到两个子集上，就恢复了原来的两个函数。对任意 $T$ 都有这样的对应，所以这是一个推出方块。*

## 定义

设 $\mathcal C$ 是范畴。给定下图中的内方块，包括使它交换的同伦 $\eta\colon i_Xf\simeq i_Yg$。从右下角的 $P$ 映到任意对象 $T$，可以像限制函数那样得到从 $X$ 和 $Y$ 到 $T$ 的态射。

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

**相容的粘合.** 反过来，给定 $u\colon X\to T$、$v\colon Y\to T$ 和同伦 $\alpha\colon uf\simeq vg$，怎样把 $u$ 和 $v$ 粘合起来？要给出 $h\colon P\to T$，再给出右边拉回生象中的一条路径
$$
(hi_X,hi_Y,h\eta)\simeq(u,v,\alpha).
$$
这条路径既给出两个三角形的交换同伦，也说明它们怎样与 $\alpha$ 相容。所有粘合组成定义中映射在 $(u,v,\alpha)$ 处的纤维。因此，内方块是推出方块当且仅当对每个 $T$ 和每个这样的三元组，这个纤维都可缩。

**余极限.** 方块中的 $i_X,i_Y$ 和 $\eta$ 给出[[span|伸展]] $X\xleftarrow{f}A\xrightarrow{g}Y$ 上的余锥。定义中的条件恰好说这个余锥是[[colimit|余极限]]。若该伸展的[[pushout|推出]]已经存在，则内方块是推出方块当且仅当这个余锥诱导的比较态射是等价。
$$
X\amalg_A Y\longrightarrow P.
$$

## 例子

**有限集.** 在经典范畴中，映射生象都是[[static-anima|静止的]]。只有 $uf=vg$ 时才有同伦 $\alpha$，这时 $\alpha$ 的选法组成可缩生象。因此，给定满足 $uf=vg$ 的 $u,v$，推出方块要求恰有一个 $h$ 满足
$$
hi_X=u,\qquad hi_Y=v.
$$
在开头的例子中，取至少含两个元素的 $T$。若把右下角换成 $\{1,2,3,4\}$，$h(4)$ 可以任取，粘合就不再唯一。若在原来的并集中把 $1$ 和 $3$ 认作一点，遇到 $u(1)\ne v(3)$ 时，即使 $u(2)=v(2)$，也不存在粘合。

**二点集的纬悬.** 现在考虑从二点集到两个单点集的映射。
$$
*_1\longleftarrow S^0=\{0,1\}\longrightarrow *_2.
$$
在集合中，$0$ 和 $1$ 都只要求两个单点的像相等，推出就是单点。换成生象，给定两个像 $x,y\in T$ 后，$0$ 和 $1$ 各要求一条从 $x$ 到 $y$ 的路径，两条路径可以不同。

![方块把两个单点映到圆周的左右两点。中图中，两条路径分别沿上、下半圆从左走到右。右图中，两条路径都走上半圆。](#fig-arcs)
*左图的 $i_1,i_2$ 分别选出圆周上的左、右顶点。中图的 $\eta$ 把 $0$ 和 $1$ 分别送到两条半圆弧，右图的 $\eta'$ 把两点送到同一条弧。*

先取中图的 $\eta$。把圆周在两个顶点处分成两条弧，从圆周映到 $T$ 就相当于选定这两个顶点的像 $x,y$，再给出两条从 $x$ 到 $y$ 的路径。沿第一条路径去，再沿第二条路径反向返回，就得到一条自由环路。因此
$$
\operatorname{Map}_{\mathsf{An}}(S^1,T)
\simeq T\times_{T\times T}T.
$$
这里的两条映射 $T\to T\times T$ 都是对角线。右边拉回生象中的一点由 $x,y\in T$ 和一条从 $(x,x)$ 到 $(y,y)$ 的路径组成。这样的路径恰好是一对从 $x$ 到 $y$ 的路径。由推出方块的定义，二点集的非约化[[suspension|纬悬]]便是圆周。
$$
*_1\amalg^{\mathsf{An}}_{S^0}*_2\simeq S^1.
$$

**交换同伦的选择.** 保持四条边不变，把 $\eta$ 换成右图的 $\eta'$。从推出到右下角的比较映射 $S^1\to S^1$ 把两条弧都送到上半圆。它经由可缩的上半圆分解，因而同伦于常值映射。这个比较映射不是等价，所以配上 $\eta'$ 的方块不是推出方块。

**拓扑空间.** 在拓扑空间的经典范畴中，把 $S^0$ 映到两个单点，严格推出仍是单点。怎样用严格推出算出刚才的圆周？

将两个单点各换成一份闭区间 $I=[0,1]$，用端点包含 $S^0\hookrightarrow I$ 替换原来的映射。保持 $S^0$ 不变，把两份区间各自收缩到一点，就得到这两个伸展在生象范畴中的等价。

只要伸展中有一条映射是闭余纤维化，严格推出就能计算[[homotopy-pushout|同伦推出]]。两条端点包含都满足这个条件。把两份区间的对应端点粘合，得到的严格推出就是圆周。

## 性质

**拼接.** 设左方块是推出方块。将两个小方块的交换同伦拼起来，作为外矩形的交换同伦。

![上行从 A 经 X 到 Z，下行从 Y 经 P 到 Q。左方块标为推出。](#fig-2)
*对两个方块施以反变函子 $M^T=\operatorname{Map}_{\mathcal C}(-,T)$，左方块就成为下图中右边的拉回方块。*

![反向后上行为 M(Q)、M(P)、M(Y)，下行为 M(Z)、M(X)、M(A)，右方块为拉回。](#fig-dual)
*图中简记 $M=M^T$。右方块是拉回，故左方块是拉回当且仅当外矩形是拉回。*

把[[cartesian-square|拉回方块]]的这条拼接性质用到每个 $T$，便知原图中右方块是推出方块当且仅当外矩形是推出方块。

**推出与等价.** 若定义图中的内方块是推出方块，且 $f$ 是等价，则 $i_Y$ 也是等价。事实上，$M^T$ 把 $i_Y$ 送到 $M^T(f)$ 的拉回，因而 $M^T(i_Y)$ 对每个 $T$ 都是等价。结论由 [[yoneda-lemma|Yoneda 引理]]得到。

**伴随函子.** 左伴随保持余极限，因而保持推出。例如，添不交基点的函子 $(-)_+\colon\mathsf{An}\to\mathsf{An}_*$ 左伴随于忘掉基点的函子，所以
$$
(X\amalg_A Y)_+\simeq X_+\amalg_{A_+}Y_+.
$$
将集合看成静止生象的函子是 $\pi_0$ 的右伴随。对 $*_1\leftarrow S^0\to *_2$，先在集合中作推出，再把结果看成静止生象，得到的是单点。若先把三个集合看成静止生象，再作推出，得到的却是圆周。所以右伴随一般不保持推出。若两个范畴都[[stable-category|稳定]]，拉回方块与推出方块一致，右伴随保持拉回，因而也保持推出。

## 关联

**开子概形的粘合.** 设 $X=U\cup V$，其中 $U,V$ 是开子概形，记 $W=U\cap V$。沿交集粘合 $U,V$ 恰好得到 $X$，所以下面的 [[zariski-square|Zariski 方块]]是概形范畴中的推出方块。生象值 Zariski 层 $F$ 将它送到拉回方块。

![左图把 U 和 V 沿 W 粘合，右图中从 F(X) 出发的两个限制映射在 F(W) 处比较。](#fig-sheaf)
*右图的拉回条件说，给出 $X$ 上的截面，就相当于给出两个开集上的截面及它们在交集上的相容同伦。*

**Nisnevich 切除.** 设 $S$ 是拟紧拟分离概形，以下在有限表现的光滑 $S$-概形中考虑上图。保留开浸入 $j\colon U\hookrightarrow X$，但不再要求 $V$ 是 $X$ 的开子概形，允许 $p\colon V\to X$ 是任意平展态射。记
$$
W=U\times_X V,\qquad Z=(X\setminus U)_{\mathrm{red}}.
$$
若 $V\times_X Z\to Z$ 是同构，左图就是 [[distinguished-square|Nisnevich 方块]]。

对于每个母题空间 $F$，Nisnevich 下降保证右图是拉回方块。由于 $F(X)$ 正是从 $X$ 的[[motivic-localization|母题局部化]]到 $F$ 的映射生象，推出方块的定义就说明左图经母题局部化后是推出方块。

若 $E$ 是谱值 Nisnevich 层，右图仍是拉回方块。此时拉回是两个限制映射之差的纤维，因而有 Mayer–Vietoris 纤维序列
$$
E(X)\xrightarrow{(j^*,\,p^*)} E(U)\oplus E(V)
\xrightarrow{\ p'^*-j'^*\ }E(W).
$$


# cocartesian square

To define a function from $\{1,2,3\}$ to a set $T$, we can start with two functions, one on $\{1,2\}$ and one on $\{2,3\}$. The subsets meet only at $2$. If the two functions agree there, they glue uniquely.

![The subsets meet at 2. Their union lies at the lower right.](#fig-sets)
*Conversely, restricting the glued function to the two subsets recovers the functions we started with. This correspondence holds for every $T$, so the square is a pushout.*

## Definition

Consider the inner square in a category $\mathcal C$, including a homotopy $\eta\colon i_Xf\simeq i_Yg$ witnessing commutativity. A map from $P$ to any object $T$ gives maps from $X$ and $Y$ to $T$, much as we restricted functions in the opening example.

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

**Compatible gluings.** Conversely, given $u\colon X\to T$, $v\colon Y\to T$ and a homotopy $\alpha\colon uf\simeq vg$, what does it mean to glue $u$ and $v$? We need a map $h\colon P\to T$ and a path in the pullback on the right
$$
(hi_X,hi_Y,h\eta)\simeq(u,v,\alpha).
$$
This path supplies the homotopies in the two triangles and their compatibility with $\alpha$. The anima of gluings is the fiber of the defining map at $(u,v,\alpha)$. Thus the square is cocartesian if and only if this fiber is contractible for every $T$ and every such triple.

**Colimits.** The maps $i_X,i_Y$ and the homotopy $\eta$ form a cocone on the [[span|span]] $X\xleftarrow{f}A\xrightarrow{g}Y$. The defining condition says exactly that this cocone is a [[colimit|colimit]]. If the [[pushout|pushout]] exists, the inner square is cocartesian if and only if the comparison map induced by this cocone is an equivalence.
$$
X\amalg_A Y\longrightarrow P.
$$

## Examples

**Finite sets.** In an ordinary category the mapping animae are [[static-anima|static]]. A homotopy $\alpha$ exists exactly when $uf=vg$, and in that case the choice of $\alpha$ is contractible. Thus for every pair $u,v$ satisfying $uf=vg$, a pushout square requires a unique $h$ such that
$$
hi_X=u,\qquad hi_Y=v.
$$
In the opening example, take $T$ with at least two elements. If we enlarge the lower right corner to $\{1,2,3,4\}$, we can choose $h(4)$ freely, so uniqueness fails. If instead we identify $1$ and $3$ in the original union, then a pair with $u(1)\ne v(3)$ cannot be glued even if $u(2)=v(2)$.

**Suspension of a two-point set.** Consider the two maps from a two-point set to singletons.
$$
*_1\longleftarrow S^0=\{0,1\}\longrightarrow *_2.
$$
In sets, both $0$ and $1$ impose the same equality on the images of the two singletons, so the pushout is a point. In animae, once we choose the images $x,y\in T$, each element of $S^0$ calls for a path from $x$ to $y$. The two paths can differ.

![The two singletons map to the left and right vertices of a circle. In the middle, the paths follow different semicircles from left to right. On the right both follow the upper semicircle.](#fig-arcs)
*The maps $i_1,i_2$ pick out the left and right vertices, respectively. The homotopy $\eta$ assigns a different semicircle to each point of $S^0$, while $\eta'$ assigns the upper semicircle to both.*

First use $\eta$. Cutting the circle at its two vertices shows that mapping the circle to $T$ amounts to choosing the images $x,y$ of the vertices and two paths from $x$ to $y$. Following the first path and returning along the second in reverse traces out a free loop. Thus
$$
\operatorname{Map}_{\mathsf{An}}(S^1,T)
\simeq T\times_{T\times T}T.
$$
Both maps $T\to T\times T$ are diagonals. A point of the pullback on the right consists of $x,y\in T$ and a path from $(x,x)$ to $(y,y)$, equivalently a pair of paths from $x$ to $y$. By the definition of a pushout square, the unreduced [[suspension|suspension]] of the two-point set is therefore a circle.
$$
*_1\amalg^{\mathsf{An}}_{S^0}*_2\simeq S^1.
$$

**Choice of homotopy.** Keep all four edges fixed and replace $\eta$ by $\eta'$. The comparison map $S^1\to S^1$ from the pushout to the lower right corner now takes both arcs to the upper semicircle. It factors through this contractible arc and is therefore nullhomotopic. The comparison map fails to be an equivalence, so the square with $\eta'$ is not cocartesian.

**Topological spaces.** The strict pushout of the two maps from $S^0$ to singletons in the ordinary category of topological spaces is a point. How can we use a strict pushout to recover the circle?

Replace each point by a copy of the closed interval $I=[0,1]$ and the two maps by the endpoint inclusions $S^0\hookrightarrow I$. Keeping $S^0$ fixed and collapsing each interval to a point gives an equivalence between the two spans in $\mathsf{An}$.

The strict pushout computes the [[homotopy-pushout|homotopy pushout]] whenever either map in the span is a closed cofibration. Both endpoint inclusions satisfy this condition. The strict pushout glues the two intervals at corresponding endpoints, giving a circle.

## Properties

**Pasting.** Suppose the left square is cocartesian. Equip the outer rectangle with the homotopy obtained by pasting.

![The upper row runs from A through X to Z, and the lower from Y through P to Q. The left square is marked as a pushout.](#fig-2)
*For each $T$, applying $M^T=\operatorname{Map}_{\mathcal C}(-,T)$ turns the left square into the pullback square on the right below.*

![Reversing arrows gives M(Q), M(P), M(Y) across the top and M(Z), M(X), M(A) across the bottom. The right square is a pullback.](#fig-dual)
*Write $M=M^T$. Since the right square is a pullback, the left square is a pullback if and only if the outer rectangle is.*

This pasting law for [[cartesian-square|pullback squares]] holds for every $T$. Hence the right square of the original diagram is cocartesian if and only if the outer rectangle is.

**Pushouts of equivalences.** If the inner square in the definition is cocartesian and $f$ is an equivalence, then $i_Y$ is an equivalence. Indeed, $M^T(i_Y)$ is a pullback of $M^T(f)$ and hence an equivalence for every $T$. The claim follows by the [[yoneda-lemma|Yoneda lemma]].

**Adjoints.** Left adjoints preserve colimits and hence pushouts. For example, the functor $(-)_+\colon\mathsf{An}\to\mathsf{An}_*$ adjoining a disjoint basepoint is left adjoint to the forgetful functor. Thus
$$
(X\amalg_A Y)_+\simeq X_+\amalg_{A_+}Y_+.
$$
The inclusion of sets as static animae is right adjoint to $\pi_0$. For $*_1\leftarrow S^0\to *_2$, it sends the pushout in sets to a point, whereas the corresponding pushout in animae is a circle. Thus right adjoints need not preserve pushouts. Between [[stable-category|stable categories]] they do, since they preserve pullbacks and the two kinds of squares coincide.

## Connections

**Gluing open subschemes.** Let $X=U\cup V$ be a union of two open subschemes and write $W=U\cap V$. Gluing $U$ and $V$ along $W$ recovers $X$, so the [[zariski-square|Zariski square]] below is a pushout of schemes. A Zariski sheaf of animae $F$ takes it to a pullback square.

![On the left U and V are glued along W. On the right the two restrictions from F(X) are compared in F(W).](#fig-sheaf)
*The pullback on the right describes a section on $X$ by sections on the two opens and a homotopy on their intersection.*

**Nisnevich excision.** Let $S$ be a quasi-compact, quasi-separated scheme and consider the diagram above for smooth $S$-schemes of finite presentation. Keep the open immersion $j\colon U\hookrightarrow X$, but allow $p\colon V\to X$ to be any étale morphism. Set
$$
W=U\times_X V,\qquad Z=(X\setminus U)_{\mathrm{red}}.
$$
If $V\times_X Z\to Z$ is an isomorphism, the square on the left is a [[distinguished-square|Nisnevich square]].

For every motivic space $F$, Nisnevich descent makes the square on the right a pullback. Since $F(X)$ is the mapping anima from the [[motivic-localization|motivic localization]] of $X$ to $F$, the square on the left becomes a pushout after motivic localization.

For a Nisnevich sheaf of spectra $E$, the square on the right is again a pullback. This pullback is the fiber of the difference of the two restriction maps, giving the Mayer–Vietoris fiber sequence
$$
E(X)\xrightarrow{(j^*,\,p^*)} E(U)\oplus E(V)
\xrightarrow{\ p'^*-j'^*\ }E(W).
$$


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
\begin{tikzpicture}[>=Latex, font=\small]
\node (A) at (0,0.78) {$S^0$};
\node (X) at (1.68,0.78) {$*_1$};
\node (Y) at (0,-0.78) {$*_2$};
\node (P) at (1.68,-0.78) {$S^1$};
\draw[->] (A)--(X);
\draw[->] (A)--(Y);
\draw[->] (X)--node[right] {$i_1$}(P);
\draw[->] (Y)--node[below] {$i_2$}(P);
\begin{scope}[shift={(4.05,0)}]
\draw[teal!70!black, very thick] (-.97,0) arc (180:0:.97);
\draw[teal!70!black, very thick,->] (-.97,0) arc (180:83:.97);
\draw[red!65!black, very thick] (-.97,0) arc (180:360:.97);
\draw[red!65!black, very thick,->] (-.97,0) arc (180:277:.97);
\node[above] at (0,.99) {$0$};
\node[below] at (0,-.99) {$1$};
\node at (0,0) {$\eta$};
\fill (-.97,0) circle (1.8pt) node[left=1pt] {$*_1$};
\fill (.97,0) circle (1.8pt) node[right=1pt] {$*_2$};
\end{scope}
\begin{scope}[shift={(7.35,0)}]
\draw[gray!74!black,densely dotted] (-.97,0) arc (180:360:.97);
\draw[teal!70!black, very thick] (-.97,0) arc (180:0:.97);
\draw[teal!70!black, very thick,->] (-.97,0) arc (180:83:.97);
\node[above] at (0,.99) {$0,1$};
\node at (0,0) {$\eta'$};
\fill (-.97,0) circle (1.8pt) node[left=1pt] {$*_1$};
\fill (.97,0) circle (1.8pt) node[right=1pt] {$*_2$};
\end{scope}
\end{tikzpicture}
```

```tikz fig-dual
\begin{tikzcd}[column sep=2.75em,row sep=2.2em]
M(Q) \arrow[r,"j^*"] \arrow[d,"i_Z^*"'] & M(P) \arrow[r,"i_Y^*"] \arrow[d,"i_X^*"'] \arrow[dr, phantom,"\lrcorner", very near start] & M(Y) \arrow[d,"g^*"] \\
M(Z) \arrow[r,"(f')^*"'] & M(X) \arrow[r,"f^*"'] & M(A)
\end{tikzcd}
```

```tikz fig-sheaf
\begin{tikzcd}[column sep=2.8em,row sep=2.5em]
W \arrow[r,"j'"] \arrow[d,"p'"'] & V \arrow[d,"p"] & F(X) \arrow[r,"j^*"] \arrow[d,"p^*"'] \arrow[dr,phantom,"\lrcorner",very near start] & F(U) \arrow[d,"p'^*"]\\
U \arrow[r,hook,"j"'] & X & F(V) \arrow[r,"j'^*"'] & F(W)
\end{tikzcd}
```
