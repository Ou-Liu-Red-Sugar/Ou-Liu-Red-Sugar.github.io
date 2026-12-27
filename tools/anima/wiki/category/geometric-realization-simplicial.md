+++
order = 4
catalog_order = 252
keywords = ["杠构造", "bar construction"]
related = ["simplicial-object", "colimit", "geometric-realization-functors", "sifted-colimit", "simplicial-circle", "totalization", "sifted-category"]
glossary = ["II:geometric realization"]
tags = ["GA85", "GGNK", "G279"]
passages = [
  { url = "/notes/from-trace-to-thh/#cospans-and-commutative-thh", order = 75 },
]

[[references]]
author = "Animarium"
title = "Stable Homotopy Theory and Higher Algebra"
url = "https://animarium.org/stable-homotopy-higher-algebra/section/introduction-to-infinity-categories/limits-and-colimits/index.html"
lang = "en"
locators = [{locator = "Definitions 1.7.19, 1.7.21 and Remark 1.7.20"}]

[[references]]
author = "Animarium"
title = "Stable Homotopy Theory and Higher Algebra"
url = "https://animarium.org/stable-homotopy-higher-algebra/section/adjunctions/filtered-and-sifted-categories/index.html"
lang = "en"
locators = [{locator = "Proposition 22.6.10 and Corollary 22.6.11"}]
+++

# 几何实现（单纯对象）

单纯对象的**几何实现**是它的余极限。把单纯集的各层集合看作静止生象，在生象范畴中取几何实现，就相当于按这个单纯集指定的方式把各维单形粘起来。

例如，[[simplicial-circle|单纯圆周]] $S^1_\bullet=\Delta^1/\partial\Delta^1$ 只有一个顶点 $*$ 和一条非退化边 $\sigma$，维数至少为二的单形全都退化。边 $\sigma$ 的两端都是 $*$，所以只需把一条线段的两端粘到同一点上，就得到了圆周。

![左图中，边 σ 的起点和终点都映到同一顶点。右图中，边从圆周下端的顶点出发，绕一周后回到原处。](#fig-1)
*边 $\sigma$ 的起点是 $d_1\sigma$，终点是 $d_0\sigma$。虽然 $d_1\sigma=d_0\sigma=*$，线段的内部仍对应圆周上除顶点外的部分。*

若在集合范畴中取余极限，边 $\sigma$ 和它的两个面就代表同一个元素。同一个单纯集，为什么在集合中得到一点，在生象中却得到圆周？

## 定义

记 $\mathbb{\Delta}$ 为单形范畴。它的对象是非空有限全序集 $[n]=\{0<\cdots<n\}$，态射是保序映射。设 $\mathcal C$ 是范畴，$X_\bullet\colon\mathbb{\Delta}^{\mathrm{op}}\to\mathcal C$ 是[[simplicial-object|单纯对象]]，记 $X_n=X_\bullet([n])$。若 $X_\bullet$ 的[[colimit|余极限]]存在，就称它为 $X_\bullet$ 的**几何实现**，记作
$$
|X_\bullet|=\operatorname{colim}_{[n]\in\mathbb{\Delta}^{\mathrm{op}}}X_n.
$$

## 等价刻画

给定对象 $Y$，怎样从 $|X_\bullet|$ 映到 $Y$？把 $f\colon |X_\bullet|\to Y$ 与下图中的典范态射 $\iota_n\colon X_n\to|X_\bullet|$ 复合，就得到各层的态射 $f_n=f\iota_n\colon X_n\to Y$。

![图中 X₂、X₁、X₀ 分别沿典范态射映到几何实现。两个面映射从 X₁ 指向 X₀，退化映射指向相反的方向。](#fig-2)
*每条面映射或退化映射都与相应的两条典范态射组成交换三角形。退化映射中只画出了 $s_0\colon X_0\to X_1$。*

对两个面映射 $d_i\colon X_1\to X_0$，余锥给出同伦 $H_i\colon\iota_1\simeq\iota_0d_i$（$i=0,1$）。若 $X_\bullet$ 是单纯生象，取一条边 $e\in X_1$。从起点的像 $\iota_0(d_1e)$ 出发，先沿 $H_1(e)$ 反向走到 $\iota_1(e)$，再沿 $H_0(e)$ 走到终点的像，就得到路径
$$
\iota_0(d_1e)\simeq\iota_1(e)\simeq\iota_0(d_0e).
$$
在单纯圆周中取 $e=\sigma$，这条路径的两端都是 $\iota_0(*)$，因而它是一条环路。

把 $H_i$ 与 $f$ 复合，就得到同伦 $f_1\simeq f_0d_i$。反过来，要给出 $f$，除了各层的 $f_n$，还须给出它们与所有面映射、退化映射相容的同伦，以及这些同伦之间的高阶相容性。

一般地，给定 $X_\bullet$ 的一个余锥，记它的顶点为 $P$。这个余锥给出 $X_\bullet$ 的几何实现，当且仅当对每个对象 $Y$，沿余锥预复合所得的映射
$$
\operatorname{Map}_{\mathcal C}(P,Y)\longrightarrow\lim_{[n]\in\mathbb{\Delta}}\operatorname{Map}_{\mathcal C}(X_n,Y)
$$
是等价。右边是余单纯生象 $[n]\mapsto\operatorname{Map}_{\mathcal C}(X_n,Y)$ 的[[totalization|整体化]]。

## 例子

**经典范畴.** 在经典范畴中，映射生象是静止的，前面的两条同伦就归结为等式 $f_0d_1=f_1=f_0d_0$。给出满足 $ud_0=ud_1$ 的态射 $u\colon X_0\to Y$，能否还原整个余锥？

取标准 $n$ 维单形的任一顶点 $v\colon[0]\to[n]$，令
$$
u_n\colon X_n\xrightarrow{X_\bullet(v)}X_0\xrightarrow{u}Y.
$$
任意两个不同的顶点都张成一条边。由 $ud_0=ud_1$，选这条边的任一端点作上述复合，结果都相同。因此 $u_n$ 与顶点的选择无关。

保序映射 $\alpha\colon[m]\to[n]$ 把顶点 $i$ 送到 $\alpha(i)$，所以 $u_m X_\bullet(\alpha)=u_n$。这就给出了余锥。反过来，凡是第零层为 $u$ 的余锥，都要与每个顶点映射相容，因而第 $n$ 层只能是 $u_n$。这正是余等化子的泛性质。若 $d_0,d_1$ 的余等化子存在，就有
$$
|X_\bullet|\cong\operatorname{coeq}(d_0,d_1\colon X_1\rightrightarrows X_0).
$$
退化映射 $s_0$ 是 $d_0,d_1$ 的公共截面，即 $d_0s_0=d_1s_0=\mathrm{id}_{X_0}$。单纯圆周只有一个顶点，所以在集合范畴中取这个余等化子只得到一点。

**单纯集在生象中的几何实现.** 把各层集合看作静止生象，余锥中的同伦就为每条边给出一条路径，连接两个端点的像。要构造几何实现的拓扑模型，可以给每个 $n$ 维单形配一份标准拓扑单形 $\Delta^n_{\mathrm{top}}$。面映射指定各个面粘在哪里，退化映射把退化单形压到低维单形上。这样粘成的空间的同伦型就是这个单纯集在生象范畴中的几何实现。

单纯圆周的非退化单形只有顶点 $*$ 和边 $\sigma$，所以粘好这条边的两端就得到了圆周。对照在集合范畴中的计算，我们有
$$
|S^1_\bullet|_{\mathsf{An}}\simeq S^1,\qquad |S^1_\bullet|_{\mathsf{Set}}\cong *.
$$

**离散群的杠构造.** 若再添上三角形，边与边之间会有什么关系？例如，要让环路的拼接反映离散群 $G$ 的乘法，可以让所有边共用同一顶点，每个群元对应一条边，其中单位元对应退化边。先走 $g$ 再走 $h$，所得环路应当同伦于 $hg$ 对应的环路。下图中的三角形就给出了这个同伦。

![沿三角形的两条斜边从左下角经上方顶点到右下角，先走 g 再走 h。底边从左下角直达右下角，标作 hg。](#fig-3)
*三角形 $(g,h)$ 的三条边分别是 $d_2(g,h)=g$、$d_0(g,h)=h$ 和 $d_1(g,h)=hg$。三个顶点都映到同一顶点 $*$。*

把 $G$ 看作只有一个对象的群胚，取它的集合值[[nerve-category|脉]] $B_\bullet G$。每个 $n$ 维单形由 $n$ 个依次可复合的态射组成，故 $B_nG=G^n$。中间的面映射把相邻两个态射复合，首尾的面映射删去第一个或最后一个态射，退化映射插入单位元。例如 $s_0(g)=(1,g)$，$s_1(g)=(g,1)$。

把这个脉的各层看作静止生象，在生象范畴中取几何实现，就得到分类生象 $BG$。由于群胚只有一个对象，$BG$ 连通。以唯一的顶点为基点，环路生象就是该对象的自同构群 $G$，所以
$$
\Omega BG\simeq G,\qquad BG\simeq K(G,1).
$$

## 性质

**常值图表.** 因为 $[0]$ 是 $\mathbb{\Delta}^{\mathrm{op}}$ 的始对象，这个指标范畴的几何实现可缩。因此对任意对象 $C$ 都有 $|\operatorname{const} C|\simeq C$。

**左伴随保持几何实现.** 左伴随函子 $L$ 保持余极限，因而只要 $|X_\bullet|$ 存在，就有
$$
L(|X_\bullet|)\simeq |L(X_\bullet)|.
$$

**有限积.** 几何实现何时与积交换？由于 $\mathbb{\Delta}^{\mathrm{op}}$ 是[[sifted-category|筛范畴]]，几何实现是[[sifted-colimit|筛过余极限]]。在生象范畴和一般的[[infinity-topos|意象]]中，积对每个变量都保持余极限。因此要计算 $|X_\bullet|\times|Y_\bullet|$，可以对 $X_m\times Y_n$ 分别按 $m,n$ 取余极限。又因为筛范畴的对角函子共尾，把图表限制到对角线 $m=n$ 上，余极限不变。于是
$$
\begin{aligned}
|X_\bullet|\times|Y_\bullet|
&\simeq\operatorname{colim}_{[m],[n]}(X_m\times Y_n)\\
&\simeq\operatorname{colim}_{[n]}(X_n\times Y_n)\\
&=|X_\bullet\times Y_\bullet|.
\end{aligned}
$$
最后一个等号成立，是因为单纯对象的积可以逐层计算。常值终对象的几何实现仍是终对象，所以几何实现也保持空积，从而保持所有有限积。特别地，若各层都有群或幺半群结构，且面映射和退化映射都保持这些结构，几何实现也就有相应的结构。

**半单纯对象.** 半单纯对象有面映射，无须指定退化映射。记 $\mathbb{\Delta}_{\mathrm{inj}}$ 为单形范畴中只保留单射所得的子范畴。对一般的半单纯生象 $\mathbb{\Delta}_{\mathrm{inj}}^{\mathrm{op}}\to\mathsf{An}$，沿这个指标范畴取余极限不一定保持积。

例如，取半单纯线段 $E$，它有两个顶点 $0,1$，只有一条从 $0$ 到 $1$ 的边 $e$，没有更高维单形。若从单纯线段 $\Delta^1$ 出发，只忘掉退化映射，第一层仍保留着两条退化边，所得的半单纯对象就与 $E$ 不同。

![左图中，对角边从左下角连向右上角，另两个顶点各自孤立。右图是实心正方形，图中标出了同一条对角线。](#fig-4)
*左图是逐层取积后得到的几何实现 $|E\times E|$。右图是两个闭区间的积 $|E|\times|E|$。*

在逐层的积 $E\times E$ 中，要有横边，第二个分量就得是起点和终点相同的边。要有竖边，第一个分量也得满足这个条件。但 $E$ 只有一条边 $e$，所以积中只有从 $(0,0)$ 到 $(1,1)$ 的对角边 $(e,e)$，其余两个顶点各自孤立。这样一来，$|E\times E|$ 有三个连通分支，而 $|E|\times|E|$ 可缩。

## 关联

**范畴的几何实现.** 在杠构造中，我们把群 $G$ 看作只有一个对象的群胚，因而每个群元都给出一条环路。换成任意小范畴 $\mathcal C$，态射的两端可以是不同的对象。这时每个态射又会给出怎样的路径？

前面我们把集合值脉的各层都看作静止生象。若 $G$ 非平凡，这个单纯生象就不完备。第一层中的每个群元都是等价，但退化映射 $s_0\colon *\to G$ 只选出单位元，因而不是等价。对一般的 $\mathcal C$，我们取它的[[complete-segal-anima|完备 Segal 生象]] $X_\bullet$，其中
$$
X_n=\operatorname{Fun}([n],\mathcal C)^\simeq.
$$
第零层 $X_0$ 是 $\mathcal C$ 的群胚核，第一层 $X_1$ 给出态射，第二层 $X_2$ 给出复合三角形。借助余锥中的同伦，每个态射 $x\to y$ 在几何实现中都给出一条从 $\iota_0(x)$ 到 $\iota_0(y)$ 的路径。把两个可复合态射给出的路径依次拼接，所得路径同伦于复合态射给出的路径。这个同伦由相应的三角形给出。

要刻画从 $|X_\bullet|$ 到任意生象 $K$ 的映射，先看 $K$ 对应的完备 Segal 生象。把每个点送到相应的常值函子，就得到关于 $[n]$ 自然的映射
$$
K\longrightarrow \operatorname{Fun}([n],K)^\simeq.
$$
固定 $n$，在 $0$ 处取值就给出了它的逆。事实上，给定函子 $F\colon[n]\to K$，各个态射 $0\to i$ 在 $K$ 中的像都是等价，合起来给出从常值函子 $\operatorname{const}F(0)$ 到 $F$ 的自然等价。因此 $K$ 对应的完备 Segal 生象等价于常值图表 $\operatorname{const}K$。

记 $\mathsf{sAn}=\operatorname{Fun}(\mathbb{\Delta}^{\mathrm{op}},\mathsf{An})$。由余极限的泛性质和完备 Segal 脉的全忠实性，依次得到
$$
\begin{aligned}
\operatorname{Map}_{\mathsf{An}}(|X_\bullet|,K)
&\simeq\operatorname{Map}_{\mathsf{sAn}}(X_\bullet,\operatorname{const}K)\\
&\simeq\operatorname{Map}_{\mathsf{Cat}}(\mathcal C,K).
\end{aligned}
$$
也就是说，给出从 $|X_\bullet|$ 到 $K$ 的映射，等同于给出函子 $\mathcal C\to K$。由于 $K$ 是群胚，这样的函子把所有态射都送到可逆态射。因而 $|X_\bullet|$ 满足将 $\mathcal C$ 中所有态射形式地取逆的泛性质。我们称它为 $\mathcal C$ 的几何实现，也称为群胚化，记作 $|\mathcal C|$。

**群胚核与 Kan 延拓.** 若只想保留 $\mathcal C$ 中已有的等价，取第零层 $X_0$ 即可。完备性保证 $X_0$ 中的路径恰好对应 $\mathcal C$ 中的等价。又因为 $[0]$ 是 $\mathbb{\Delta}^{\mathrm{op}}$ 的始对象，$X_0$ 就是整个图表的极限。

用 [[kan-extension|Kan 延拓]]可以同时描述这两种构造。设 $p\colon\mathbb{\Delta}^{\mathrm{op}}\to *$ 是唯一的函子。沿 $p$ 限制得到常值图表函子 $p^*\colon\mathsf{An}\to\mathsf{sAn}$。它的左伴随和右伴随分别给出
$$
\begin{aligned}
\operatorname{Lan}_p X_\bullet&\simeq|X_\bullet|\simeq|\mathcal C|,\\
\operatorname{Ran}_p X_\bullet&\simeq\lim_{\mathbb{\Delta}^{\mathrm{op}}}X_\bullet\simeq X_0\simeq\mathcal C^\simeq.
\end{aligned}
$$
因而几何实现和取[[core|群胚核]]分别是包含函子 $\mathsf{An}\hookrightarrow\mathsf{Cat}$ 的左伴随和右伴随。

例如，$[1]$ 中唯一的非恒等态射 $0\to1$ 在几何实现中给出一条从 $0$ 到 $1$ 的路径。由于这个态射不可逆，群胚核中的两个点之间没有路径。

![上方是从零到一的箭头。左下方的线段连接这两个点，右下方的两个点互不相连。](#fig-5)
*$|[1]|$ 可缩，$[1]^\simeq$ 有两个连通分支。*

**同名构造.** [[geometric-realization-functors|几何实现（拓扑）]]从代数函子 $X$ 出发，对每个 $R$-点取 $R$ 的素谱。由于素谱反变，取余极限时用的指标范畴是元素范畴的反范畴 $\mathrm{El}(X)^{\mathrm{op}}$。所得的余极限就是 $X$ 的底拓扑空间。

# geometric realization (simplicial objects)

The **geometric realization** of a simplicial object is its colimit. If we view each level of a simplicial set as a discrete anima, taking this colimit in animae amounts to gluing simplices together as prescribed by the simplicial set.

For example, the only nondegenerate simplices of the [[simplicial-circle|simplicial circle]] $S^1_\bullet=\Delta^1/\partial\Delta^1$ are a vertex $*$ and an edge $\sigma$. Both ends of $\sigma$ are $*$, so we obtain a circle by identifying the endpoints of an interval.

![Both ends of the edge σ go to the same vertex. On the right the edge goes once around the circle from the vertex at the bottom.](#fig-1)
*The edge $\sigma$ starts at $d_1\sigma$ and ends at $d_0\sigma$. Both endpoints map to $*$, and the interior of the interval maps onto the rest of the circle.*

In the colimit of sets, the edge $\sigma$ and its two faces all represent the same element. How can one simplicial set give a point in sets and a circle in animae?

## Definition

Let $\mathbb{\Delta}$ be the simplex category, whose objects are the nonempty finite ordinals $[n]=\{0<\cdots<n\}$ and whose morphisms are order-preserving maps. Let $X_\bullet\colon\mathbb{\Delta}^{\mathrm{op}}\to\mathcal C$ be a [[simplicial-object|simplicial object]] in a category $\mathcal C$, and write $X_n=X_\bullet([n])$. If the [[colimit|colimit]] of $X_\bullet$ exists, we call it the **geometric realization** of $X_\bullet$ and write
$$
|X_\bullet|=\operatorname{colim}_{[n]\in\mathbb{\Delta}^{\mathrm{op}}}X_n.
$$

## Equivalent characterizations

Fix an object $Y$. What does it take to give a map $f\colon |X_\bullet|\to Y$? Composing $f$ with the canonical maps $\iota_n\colon X_n\to|X_\bullet|$ in the diagram gives a map $f_n=f\iota_n\colon X_n\to Y$ in each degree.

![The first three levels map to the realization. Two face maps go from degree one to degree zero, and a degeneracy map goes in the opposite direction.](#fig-2)
*Each face or degeneracy map forms a commutative triangle with the two corresponding canonical maps. The only degeneracy shown is $s_0\colon X_0\to X_1$.*

For the two face maps $d_i\colon X_1\to X_0$, the cocone supplies homotopies $H_i\colon\iota_1\simeq\iota_0d_i$ for $i=0,1$. If $X_\bullet$ is a simplicial anima, take an edge $e\in X_1$. Starting at the image of its initial vertex, follow $H_1(e)$ in reverse to $\iota_1(e)$, then follow $H_0(e)$ to the image of its final vertex. This gives a path
$$
\iota_0(d_1e)\simeq\iota_1(e)\simeq\iota_0(d_0e).
$$
For the edge $\sigma$ of the simplicial circle, this is a loop based at $\iota_0(*)$.

Postcomposing $H_i$ with $f$ gives a homotopy $f_1\simeq f_0d_i$. Conversely, to specify $f$ we need the maps $f_n$, homotopies expressing their compatibility with all face and degeneracy maps, and all higher coherences.

In general, a cocone on $X_\bullet$ with vertex $P$ exhibits $P$ as the realization if and only if, for every object $Y$, precomposition with the cocone induces an equivalence
$$
\operatorname{Map}_{\mathcal C}(P,Y)\longrightarrow\lim_{[n]\in\mathbb{\Delta}}\operatorname{Map}_{\mathcal C}(X_n,Y).
$$
The limit is the [[totalization|totalization]] of the cosimplicial anima $[n]\mapsto\operatorname{Map}_{\mathcal C}(X_n,Y)$.

## Examples

**Ordinary categories.** In an ordinary category, mapping animae are discrete, so these two homotopies reduce to the equalities $f_0d_1=f_1=f_0d_0$. Can we recover the entire cocone from a map $u\colon X_0\to Y$ satisfying $ud_0=ud_1$?

Pick any vertex $v\colon[0]\to[n]$ of the standard $n$-simplex and set
$$
u_n\colon X_n\xrightarrow{X_\bullet(v)}X_0\xrightarrow{u}Y.
$$
Any two distinct vertices span an edge. Since $ud_0=ud_1$, choosing either endpoint of this edge gives the same composite. Thus $u_n$ is independent of the chosen vertex.

An order-preserving map $\alpha\colon[m]\to[n]$ sends vertex $i$ to $\alpha(i)$, so $u_m X_\bullet(\alpha)=u_n$. This gives a cocone. Conversely, any cocone extending $u$ must be compatible with every vertex map, so its map in degree $n$ must be $u_n$. This is precisely the universal property of a coequalizer. If the coequalizer of $d_0,d_1$ exists, we have
$$
|X_\bullet|\cong\operatorname{coeq}(d_0,d_1\colon X_1\rightrightarrows X_0).
$$
The degeneracy map $s_0$ is a common section of the two faces, since $d_0s_0=d_1s_0=\mathrm{id}_{X_0}$. For the simplicial circle, the vertex set is a singleton, so the coequalizer in sets is a point.

**Realization in animae.** Now view each level of a simplicial set as a discrete anima. For each edge the homotopies in the cocone give a path between the images of its endpoints. To construct a topological model, take a copy of the standard topological simplex $\Delta^n_{\mathrm{top}}$ for each $n$-simplex. Face maps specify where to attach the faces, and degeneracy maps collapse degenerate simplices onto lower-dimensional ones. The homotopy type of the resulting space is the realization of the simplicial set in animae.

For the simplicial circle, the only nondegenerate simplices are the vertex $*$ and the edge $\sigma$. Identifying the endpoints of this edge gives a circle. Comparing the two calculations, we find
$$
|S^1_\bullet|_{\mathsf{An}}\simeq S^1,\qquad |S^1_\bullet|_{\mathsf{Set}}\cong *.
$$

**Bar construction of a discrete group.** What relation can a triangle impose on the edges? To make concatenation of loops reflect multiplication in a discrete group $G$, take a single vertex and give each group element its own edge. The identity corresponds to the degenerate edge. Following $g$ and then $h$ should give a loop homotopic to the one for $hg$. The triangle below supplies this homotopy.

![The edges g and h go from the lower left via the top to the lower right. The bottom edge is their composite hg.](#fig-3)
*The faces of the triangle $(g,h)$ are $d_2(g,h)=g$, $d_0(g,h)=h$ and $d_1(g,h)=hg$. All three vertices map to the same vertex $*$.*

Regard $G$ as a one-object groupoid and take its set-valued [[nerve-category|nerve]] $B_\bullet G$. An $n$-simplex is a string of $n$ composable morphisms, so $B_nG=G^n$. Inner face maps compose adjacent morphisms, outer face maps drop the first or last morphism, and degeneracy maps insert the identity. For example, $s_0(g)=(1,g)$ and $s_1(g)=(g,1)$.

View each level as a discrete anima. Realizing this nerve in animae gives the classifying anima $BG$. Since the groupoid has one object, $BG$ is connected. Its loop anima at the unique vertex is the automorphism group $G$ of that object. Thus
$$
\Omega BG\simeq G,\qquad BG\simeq K(G,1).
$$

## Properties

**Constant diagrams.** The category $\mathbb{\Delta}^{\mathrm{op}}$ has an initial object $[0]$, so its realization is contractible and $|\operatorname{const} C|\simeq C$.

**Left adjoints.** A left adjoint $L$ preserves colimits. In particular, whenever $|X_\bullet|$ exists, we have
$$
L(|X_\bullet|)\simeq |L(X_\bullet)|.
$$

**Finite products.** When does realization preserve products? The opposite simplex category $\mathbb{\Delta}^{\mathrm{op}}$ is [[sifted-category|sifted]], so geometric realization is a [[sifted-colimit|sifted colimit]]. In animae, and more generally in any [[infinity-topos|∞-topos]], products preserve colimits separately in each variable. Thus we can compute $|X_\bullet|\times|Y_\bullet|$ by taking the colimit of $X_m\times Y_n$ over the two indices $m,n$. The diagonal functor of a sifted category is cofinal, so restricting this diagram to the diagonal $m=n$ leaves the colimit unchanged. We obtain
$$
\begin{aligned}
|X_\bullet|\times|Y_\bullet|
&\simeq\operatorname{colim}_{[m],[n]}(X_m\times Y_n)\\
&\simeq\operatorname{colim}_{[n]}(X_n\times Y_n)\\
&=|X_\bullet\times Y_\bullet|.
\end{aligned}
$$
The last line uses the fact that products of simplicial objects are computed degreewise. The constant diagram at the terminal object realizes to the terminal object, so realization also preserves the empty product. Thus realization preserves all finite products. In particular, if each level carries a group or monoid structure and all face and degeneracy maps preserve it, the realization inherits the corresponding structure.

**Semisimplicial objects.** A semisimplicial object has face maps but no specified degeneracy maps. Write $\mathbb{\Delta}_{\mathrm{inj}}$ for the subcategory of the simplex category with all objects and only injective maps. For general semisimplicial animae $\mathbb{\Delta}_{\mathrm{inj}}^{\mathrm{op}}\to\mathsf{An}$, realization need not preserve products.

For example, take the semisimplicial interval $E$ with vertices $0,1$, a single edge $e$ from $0$ to $1$, and no higher simplices. Forgetting the degeneracy maps of the simplicial interval $\Delta^1$ would give a different semisimplicial object. Its two degenerate edges would still be present in degree one.

![On the left, a diagonal joins the bottom left vertex to the top right vertex, leaving two isolated points. On the right, the same diagonal lies in a filled square.](#fig-4)
*The left side shows $|E\times E|$, the realization of the degreewise product. The right side shows $|E|\times|E|$, the product of two closed intervals.*

A horizontal edge in $E\times E$ would require an edge that starts and ends at the same vertex in the second factor. A vertical edge would require such an edge in the first factor. But the only choice in either factor is $e$, so the product has just the diagonal edge $(e,e)$ from $(0,0)$ to $(1,1)$. The other two vertices are isolated. Thus $|E\times E|$ has three connected components, whereas $|E|\times|E|$ is contractible.

## Connections

**Realization of a category.** In the bar construction, we view $G$ as a one-object groupoid, so each group element gives a loop. In an arbitrary small category $\mathcal C$, the source and target of a morphism may differ. What path does such a morphism give?

The set-valued nerve of the groupoid above, viewed as a simplicial anima with discrete levels, fails to be complete when $G$ is nontrivial. Every element of $G$ in degree one is an equivalence, but the degeneracy map $s_0\colon *\to G$ picks out only the identity and hence is not an equivalence. For a general category $\mathcal C$, we use its [[complete-segal-anima|complete Segal anima]] $X_\bullet$, given by
$$
X_n=\operatorname{Fun}([n],\mathcal C)^\simeq.
$$
Degree zero is the core of $\mathcal C$, degree one records morphisms, and degree two records composition triangles. As before, the homotopies in the cocone give a path from $\iota_0(x)$ to $\iota_0(y)$ for each morphism $x\to y$. For two composable morphisms, the corresponding triangle gives a homotopy between the concatenation of their paths and the path of their composite.

To describe maps from $|X_\bullet|$ to an arbitrary anima $K$, first consider the complete Segal anima of $K$. Sending each point to the corresponding constant functor gives a map
$$
K\longrightarrow \operatorname{Fun}([n],K)^\simeq.
$$
This map is natural in $[n]$. For fixed $n$, evaluation at $0$ is an inverse. Indeed, given $F\colon[n]\to K$, the images of the morphisms $0\to i$ are equivalences in $K$. Together they give a natural equivalence from the constant functor at $F(0)$ to $F$. Thus the complete Segal anima of $K$ is equivalent to the constant diagram $\operatorname{const}K$.

Write $\mathsf{sAn}=\operatorname{Fun}(\mathbb{\Delta}^{\mathrm{op}},\mathsf{An})$. The universal property of the colimit gives the first equivalence below, and full faithfulness of the complete Segal nerve gives the second.
$$
\begin{aligned}
\operatorname{Map}_{\mathsf{An}}(|X_\bullet|,K)
&\simeq\operatorname{Map}_{\mathsf{sAn}}(X_\bullet,\operatorname{const}K)\\
&\simeq\operatorname{Map}_{\mathsf{Cat}}(\mathcal C,K).
\end{aligned}
$$
Thus giving a map from $|X_\bullet|$ to $K$ is equivalent to giving a functor $\mathcal C\to K$. Since $K$ is a groupoid, every such functor sends all morphisms to equivalences. This is the universal property of formally inverting all morphisms of $\mathcal C$. We call $|X_\bullet|$ the geometric realization or groupoidification of $\mathcal C$ and denote it by $|\mathcal C|$.

**The core and Kan extensions.** To retain just the equivalences already present in $\mathcal C$, take degree zero. Completeness identifies paths in $X_0$ with equivalences in $\mathcal C$. Since $[0]$ is initial in $\mathbb{\Delta}^{\mathrm{op}}$, $X_0$ is the limit of the diagram.

We can describe both constructions using [[kan-extension|Kan extensions]]. Restriction along the unique functor $p\colon\mathbb{\Delta}^{\mathrm{op}}\to *$ gives the constant diagram functor $p^*\colon\mathsf{An}\to\mathsf{sAn}$. Its left and right adjoints give
$$
\begin{aligned}
\operatorname{Lan}_p X_\bullet&\simeq|X_\bullet|\simeq|\mathcal C|,\\
\operatorname{Ran}_p X_\bullet&\simeq\lim_{\mathbb{\Delta}^{\mathrm{op}}}X_\bullet\simeq X_0\simeq\mathcal C^\simeq.
\end{aligned}
$$
Thus realization is left adjoint to the inclusion $\mathsf{An}\hookrightarrow\mathsf{Cat}$, and the [[core|core]] is right adjoint to it.

For example, the only nonidentity morphism $0\to1$ in $[1]$ gives a path from $0$ to $1$ in the realization. Since the morphism is not invertible, there is no path between these points in the core.

![An arrow from zero to one appears above. Below it are an interval on the left and two isolated points on the right.](#fig-5)
*The realization $|[1]|$ is contractible. The core $[1]^\simeq$ has two connected components.*

**Another use of the term.** [[geometric-realization-functors|Geometric realization (topology)]] assigns an underlying topological space to an algebraic functor $X$. For each $R$-point of $X$, take the prime spectrum of $R$. Since the prime spectrum is contravariant, we obtain the underlying space by taking the colimit over $\mathrm{El}(X)^{\mathrm{op}}$, the opposite of the category of elements of $X$.

# 图源 / Figure sources

```tikz fig-1 zh
\begin{tikzpicture}[scale=1.0, >=Latex]
  % Left: combinatorial 1-simplex sigma gluing endpoints to *
  \draw[->, teal!65!black, very thick] (-1.25,1.05) -- node[above, font=\small] {$\sigma \in (S^1_\bullet)_1$} (0.75,1.05);
  \fill[red!62!black] (-1.25,1.05) circle (2.1pt);
  \fill[red!62!black] (0.75,1.05) circle (2.1pt);
  \draw[->, red!62!black!75, dashed, line width=0.75pt] (-1.20,0.96) .. controls (-1.05,0.35) and (-0.65,0.12) .. (-0.33,0.04) node[midway, left, font=\scriptsize] {$d_1$};
  \draw[->, red!62!black!75, dashed, line width=0.75pt] (0.70,0.96) .. controls (0.55,0.35) and (0.15,0.12) .. (-0.17,0.04) node[midway, right, font=\scriptsize] {$d_0$};
  \fill[red!62!black] (-0.25,0) circle (2.4pt);
  \node[below, font=\small, text=red!62!black] at (-0.25,-0.05) {$* \in (S^1_\bullet)_0$};
  % Colimit arrow in An
  \draw[->, thick, teal!65!black] (1.35,0.55) -- node[above, font=\small] {$|-|_{\mathsf{An}}$} (2.65,0.55);
  % Right: circle S^1 with unfilled interior
  \begin{scope}[shift={(4.35,0.55)}]
    \draw[teal!65!black, very thick] (0,0) circle (1.02);
    \draw[->, teal!65!black, very thick] (0.05,1.02) -- (-0.08,1.02);
    \node[above, font=\small, text=teal!65!black] at (0,1.06) {$\sigma$};
    \fill[red!62!black] (0,-1.02) circle (2.4pt);
    \node[below, font=\small, text=red!62!black] at (0,-1.06) {$*\ \text{（顶点）}$};
  \end{scope}
\end{tikzpicture}
```

```tikz fig-1 en
\begin{tikzpicture}[scale=1.0, >=Latex]
  % Left: combinatorial 1-simplex sigma gluing endpoints to *
  \draw[->, teal!65!black, very thick] (-1.25,1.05) -- node[above, font=\small] {$\sigma \in (S^1_\bullet)_1$} (0.75,1.05);
  \fill[red!62!black] (-1.25,1.05) circle (2.1pt);
  \fill[red!62!black] (0.75,1.05) circle (2.1pt);
  \draw[->, red!62!black!75, dashed, line width=0.75pt] (-1.20,0.96) .. controls (-1.05,0.35) and (-0.65,0.12) .. (-0.33,0.04) node[midway, left, font=\scriptsize] {$d_1$};
  \draw[->, red!62!black!75, dashed, line width=0.75pt] (0.70,0.96) .. controls (0.55,0.35) and (0.15,0.12) .. (-0.17,0.04) node[midway, right, font=\scriptsize] {$d_0$};
  \fill[red!62!black] (-0.25,0) circle (2.4pt);
  \node[below, font=\small, text=red!62!black] at (-0.25,-0.05) {$* \in (S^1_\bullet)_0$};
  % Colimit arrow in An
  \draw[->, thick, teal!65!black] (1.35,0.55) -- node[above, font=\small] {$|-|_{\mathsf{An}}$} (2.65,0.55);
  % Right: circle S^1 with unfilled interior
  \begin{scope}[shift={(4.35,0.55)}]
    \draw[teal!65!black, very thick] (0,0) circle (1.02);
    \draw[->, teal!65!black, very thick] (0.05,1.02) -- (-0.08,1.02);
    \node[above, font=\small, text=teal!65!black] at (0,1.06) {$\sigma$};
    \fill[red!62!black] (0,-1.02) circle (2.4pt);
    \node[below, font=\small, text=red!62!black] at (0,-1.06) {$*\ \text{(vertex)}$};
  \end{scope}
\end{tikzpicture}
```

```tikz fig-2
\begin{tikzcd}[column sep=4.6em, row sep=4em]
X_2 \arrow[r, shift left=2.5ex, "d_0"] \arrow[r, "d_1" description] \arrow[r, shift right=2.5ex, "d_2"'] \arrow[dr, bend right=14, "\iota_2"'] & X_1 \arrow[r, shift left=2.5ex, "d_0"] \arrow[r, shift right=2.5ex, "d_1"'] \arrow[d, "\iota_1" description] & X_0 \arrow[l, "s_0" description] \arrow[dl, bend left=14, "\iota_0"] \\
& {|X_\bullet|} &
\end{tikzcd}
```

```tikz fig-3
\begin{tikzcd}[column sep=2.5em,row sep=2em]
& *\arrow[dr,"h"]&\\
*\arrow[ur,"g"]\arrow[rr,"hg"']&&*
\end{tikzcd}
```

```tikz fig-4
\begin{tikzpicture}[>=Latex]
\node at (1,2.05) {$|E\times E|$};
\draw[->,teal!75!black,very thick,shorten >=2pt] (0,0)--node[above left] {$(e,e)$}(2,1.35);
\fill (0,0) circle (2pt) node[left] {$(0,0)$} (2,1.35) circle(2pt) node[right] {$(1,1)$};
\fill[red!65!black] (0,1.35) circle(2pt) node[left] {$(0,1)$} (2,0) circle(2pt) node[right] {$(1,0)$};
\draw[->,semithick] (3.44,.675)--(4.42,.675);
\node at (5.7,2.05) {$|E|\times|E|$};
\draw[teal!75!black, fill=teal!12,thick] (5.025,0) rectangle (6.375,1.35);
\draw[teal!75!black,very thick] (5.025,0)--(6.375,1.35);
\fill (5.025,0) circle (2pt) (6.375,1.35) circle (2pt);
\fill[red!65!black] (5.025,1.35) circle (2pt) (6.375,0) circle (2pt);
\end{tikzpicture}
```

```tikz fig-5
\begin{tikzpicture}[>=Latex]
\draw[->,thick] (-.7,1.6) node[left] {$0$}--(.7,1.6) node[right] {$1$};
\draw[->] (-.38,1.3)--(-1.75,.48) node[midway,above left] {$|{-}|$};
\draw[->] (.38,1.3)--(1.75,.48) node[midway,above right] {$(-)^\simeq$};
\draw[teal!75!black,very thick] (-2.4,0)--(-1.1,0);
\foreach \x/\n in {-2.4/0,-1.1/1,1.1/0,2.4/1}{\fill (\x,0) circle(2.1pt) node[below=2pt] {$\n$};}
\end{tikzpicture}
```
