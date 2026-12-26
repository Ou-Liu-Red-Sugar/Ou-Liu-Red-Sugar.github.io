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
+++

# 几何实现（单纯对象）

把线段的两个端点粘到同一个顶点上，就得到圆周。[[simplicial-circle|单纯圆周]] $S^1_\bullet=\Delta^1/\partial\Delta^1$ 记录了这种粘法。它只有一个顶点 $*$，唯一的非退化边 $\sigma$ 的两个面都是这个顶点。

![边 σ 的两端都连向唯一的顶点。右图在圆周下端标出这个顶点，边绕圆周一周。](#fig-1)
*$d_1\sigma=d_0\sigma=*$。线段的两端粘到同一点，内部仍给出圆周上除顶点外的部分。*

在集合中取余极限，边 $\sigma$ 和它的两个面都代表同一个元素，结果只有一点。若把各层集合看作静止生象，在生象中取余极限，边就给出一条从顶点回到自身的路径，得到的正是圆周的同伦型。

这两次取的都是同一个单纯图表的**几何实现**。结果不同，是因为我们在不同的范畴中取余极限。

## 定义

记 $\mathbb{\Delta}$ 为单形范畴，其对象是非空有限全序集 $[n]=\{0<\cdots<n\}$，态射是保序映射。设 $X_\bullet\colon\mathbb{\Delta}^{\mathrm{op}}\to\mathcal C$ 是[[simplicial-object|单纯对象]]，记 $X_n=X_\bullet([n])$。若下列[[colimit|余极限]]存在，就称它为 $X_\bullet$ 的**几何实现**
$$
|X_\bullet|=\operatorname{colim}_{[n]\in\mathbb{\Delta}^{\mathrm{op}}}X_n.
$$

## 等价刻画

记余极限余锥的各个态射为 $\iota_n\colon X_n\to |X_\bullet|$。要从几何实现映到 $Y$，须给出各层到 $Y$ 的态射，连同它们对面映射和退化映射的相容同伦及所有高阶相容性。

![前三层各自映到几何实现。从第一层到第零层有两个面映射，退化映射沿相反方向。](#fig-2)
*单纯对象 $X_\bullet\colon\mathbb{\Delta}^{\mathrm{op}}\to\mathcal C$ 在低次的面映射 $d_i$、退化映射 $s_0$ 以及到几何实现 $|X_\bullet|$ 的典范映射。*

例如对单纯生象中的一条边 $e\in X_1$，余锥给出两条路径
$$
\iota_0(d_1e)\simeq\iota_1(e)\simeq\iota_0(d_0e).
$$
把它们接起来，就得到几何实现中从这条边的起点到终点的路径。

一般地，给单纯对象 $X_\bullet$ 配备顶点为 $P$ 的余锥。它给出几何实现当且仅当对每个 $Y$，沿余锥预复合所得的映射
$$
\operatorname{Map}_{\mathcal C}(P,Y)\longrightarrow\lim_{[n]\in\mathbb{\Delta}}\operatorname{Map}_{\mathcal C}(X_n,Y)
$$
是等价。右边是余单纯生象 $[n]\mapsto\operatorname{Map}_{\mathcal C}(X_n,Y)$ 的[[totalization|整体化]]。

## 例子

**经典范畴.** 映射生象都静止时，余锥的相容同伦由等式确定。把余锥在第零层的态射记作 $u\colon X_0\to Y$。它须满足 $ud_0=ud_1$。反过来，有了这个等式，沿任一顶点取值再作 $u$ 就给出 $u_n\colon X_n\to Y$。标准 $n$ 维单形的任意两个不同顶点都张成一条边。由 $ud_0=ud_1$，这个复合与所选顶点无关。

任意保序映射 $\alpha\colon[m]\to[n]$ 把顶点 $i$ 送到 $\alpha(i)$，所以 $u_m X_\bullet(\alpha)=u_n$。这样便得到整个余锥。由此可见，若 $d_0,d_1$ 的余等化子存在，就有
$$
|X_\bullet|\cong\operatorname{coeq}(d_0,d_1\colon X_1\rightrightarrows X_0).
$$
单纯圆周只有一个顶点，所以在集合中取几何实现只得到一点。

**单纯集合.** 现在把单纯集合各层看作静止生象，在生象中取余极限。要得到其几何实现的拓扑模型，可以给每个 $n$ 维单形配一份标准拓扑单形 $\Delta^n_{\mathrm{top}}$。面映射指定各个面粘在哪里，退化映射则把退化单形压到低维单形上。

单纯圆周只有一条非退化边，二维及以上的单形都是退化的。因而只需把一条线段的两端粘到同一点上。与刚才在集合中的计算对照，有
$$
|S^1_\bullet|_{\mathsf{An}}\simeq S^1,\qquad |S^1_\bullet|_{\mathsf{Set}}\cong *.
$$

**离散群的杠构造.** 若想让环路的拼接反映群 $G$ 的乘法，可以仍只取一个顶点，给每个群元配一条边。单位元对应退化边。先走 $g$ 再走 $h$，所得环路应当同伦于 $hg$ 对应的环路，这个同伦由一个三角形给出。

![三角形从左下角先经上方顶点再到右下角，箭头为 g 和 h，底边是它们的复合 hg。](#fig-3)
*三条边的标记分别是 $d_2(g,h)=g$、$d_0(g,h)=h$ 和 $d_1(g,h)=hg$。三个顶点都映到唯一的对象。*

把 $G$ 看作只有一个对象的群胚，取它的集合值[[nerve-category|脉]] $B_\bullet G$。每个 $n$ 维单形是一串可复合的 $n$ 条边，故 $B_nG=G^n$。中间的面映射把相邻两条边复合，首尾的面映射删去首边或末边，退化映射插入单位元。例如 $s_0(g)=(1,g)$，$s_1(g)=(g,1)$。

这个脉的几何实现是分类生象 $BG$。群胚只有一个对象，所以 $BG$ 连通，该对象的自同构群正是 $G$。因此
$$
\Omega BG\simeq G,\qquad BG\simeq K(G,1).
$$

## 性质

**常值图表.** 因为 $[0]$ 是 $\mathbb{\Delta}^{\mathrm{op}}$ 的始对象，这个指标范畴的几何实现可缩，所以 $|\operatorname{const} C|\simeq C$。几何实现是余极限，因而左伴随函子 $L$ 保持它
$$
L(|X_\bullet|)\simeq |L(X_\bullet)|.
$$

**有限积.** 单形范畴的反范畴 $\mathbb{\Delta}^{\mathrm{op}}$ 是[[sifted-category|筛范畴]]，几何实现因而是[[sifted-colimit|筛过余极限]]。在生象范畴和一般的[[infinity-topos|意象]]中，积对每个变量保持余极限，故先取两个几何实现再作积，相当于分别对 $m,n$ 取余极限。由于对角函子共尾，可以只取 $m=n$，于是
$$
|X_\bullet|\times|Y_\bullet|\simeq\operatorname{colim}_{[n]\in\mathbb{\Delta}^{\mathrm{op}}}(X_n\times Y_n).
$$
这就说明逐层的群或幺半群结构也能在几何实现上给出相应的结构。

**半单纯对象.** 记 $\mathbb{\Delta}_{\mathrm{inj}}$ 为只保留单射的单形范畴。对一般的半单纯生象 $\mathbb{\Delta}_{\mathrm{inj}}^{\mathrm{op}}\to\mathsf{An}$，取余极限不一定与有限积交换。例如取半单纯线段 $E$，它有两个顶点 $0,1$ 和一条边 $e$，没有更高维单形。

![四个顶点中只有左下角和右上角由一条斜边相连。](#fig-4)
*逐层取积后只有对角边 $(e,e)$。顶点 $(0,1)$ 和 $(1,0)$ 都是孤立的。*

在逐层的积 $E\times E$ 中，若要沿水平方向走一条边，就得让第二个分量停在原来的顶点。但这里没有退化边，两个分量都只能选 $e$，所以实现后有三个连通分支。另一方面，$|E|\times|E|$ 是可缩的。

## 关联

**范畴的几何实现.** 给定小范畴 $\mathcal C$，怎样把其中的每个态射都变成路径？把 $\mathcal C$ 写成[[complete-segal-anima|完备 Segal 生象]]
$$
X_n=\operatorname{Fun}([n],\mathcal C)^\simeq.
$$
第一层给出态射，第二层给出复合三角形。取几何实现时，每条边都给出路径，每个三角形都给出路径的拼接与复合边之间的同伦。

为了刻画从 $|X_\bullet|$ 到任意生象 $K$ 的映射，先看 $K$ 对应的完备 Segal 生象。由于 $[n]$ 的几何实现可缩，常值函子给出等价 $K\simeq\operatorname{Fun}([n],K)^\simeq$。这些等价把 $K$ 对应的完备 Segal 生象与常值图表 $\operatorname{const}K$ 等同起来。

记 $\mathsf{sAn}=\operatorname{Fun}(\mathbb{\Delta}^{\mathrm{op}},\mathsf{An})$。先用余极限的泛性质，再用完备 Segal 生象组成 $\mathsf{sAn}$ 的满子范畴这一事实，得到
$$
\begin{aligned}\operatorname{Map}_{\mathsf{An}}(|X_\bullet|,K)&\simeq\operatorname{Map}_{\mathsf{sAn}}(X_\bullet,\operatorname{const}K)\\&\simeq\operatorname{Map}_{\mathsf{Cat}}(\mathcal C,K).\end{aligned}
$$
这正是把 $\mathcal C$ 中尚不可逆的态射全部形式地逆掉的泛性质。因此 $|X_\bullet|$ 就是 $\mathcal C$ 的几何实现，也叫群胚化，记作 $|\mathcal C|$。

**群胚核与 Kan 延拓.** 若只想保留 $\mathcal C$ 中已有的等价，取第零层即可。因为 $[0]$ 是 $\mathbb{\Delta}^{\mathrm{op}}$ 的始对象，$X_0$ 也是整个图表的极限。完备性保证 $X_0$ 中的路径恰好对应 $\mathcal C$ 中的等价。

这两种构造可以一起用 [[kan-extension|Kan 延拓]] 来描述。设 $p\colon\mathbb{\Delta}^{\mathrm{op}}\to *$ 是唯一的函子。沿 $p$ 限制就是取常值图表，它的左右伴随分别给出
$$
\begin{aligned}\operatorname{Lan}_p X_\bullet&\simeq|X_\bullet|\simeq|\mathcal C|,\\\operatorname{Ran}_p X_\bullet&\simeq\lim_{\mathbb{\Delta}^{\mathrm{op}}}X_\bullet\simeq X_0\simeq\mathcal C^\simeq.\end{aligned}
$$
因而几何实现和取[[core|群胚核]]分别是包含 $\mathsf{An}\hookrightarrow\mathsf{Cat}$ 的左伴随和右伴随。

例如在 $[1]$ 中，唯一的非恒等态射 $0\to1$ 在几何实现中给出一条连接两端的路径，在核中则没有对应的路径。

![上方为从零到一的箭头，左下方画出连接这两个点的线段，右下方画出两个互不相连的点。](#fig-5)
*$|[1]|$ 可缩，$[1]^\simeq$ 有两个连通分支。*

**几何实现（拓扑）.** [[geometric-realization-functors|代数函子的几何实现]]沿仿射点组成的图表在拓扑空间范畴中对素谱取余极限。

# geometric realization (simplicial objects)

Gluing the two ends of an interval to a single vertex gives a circle. The [[simplicial-circle|simplicial circle]] $S^1_\bullet=\Delta^1/\partial\Delta^1$ records this gluing. It has one vertex $*$ and one nondegenerate edge $\sigma$, both of whose faces are that vertex.

![Both ends of the edge σ go to the same vertex. On the right the edge goes once around the circle from the vertex at the bottom.](#fig-1)
*The endpoints satisfy $d_1\sigma=d_0\sigma=*$. The interior of the interval maps onto the complement of the vertex in the circle.*

In the colimit of sets, the edge $\sigma$ and its two faces represent the same element, leaving just one point. Regard the sets in each degree as discrete animae and take the colimit in animae instead. The edge now gives a path from the vertex back to itself, yielding the homotopy type of a circle.

Both constructions are **geometric realizations**. The result depends on the category in which we take the colimit.

## Definition

Write $\mathbb{\Delta}$ for the simplex category of nonempty finite ordinals $[n]=\{0<\cdots<n\}$ and order-preserving maps. Let $X_\bullet\colon\mathbb{\Delta}^{\mathrm{op}}\to\mathcal C$ be a [[simplicial-object|simplicial object]] and put $X_n=X_\bullet([n])$. Its **geometric realization** is the following [[colimit|colimit]], when it exists
$$
|X_\bullet|=\operatorname{colim}_{[n]\in\mathbb{\Delta}^{\mathrm{op}}}X_n.
$$

## Equivalent characterizations

Write $\iota_n\colon X_n\to |X_\bullet|$ for the maps of the colimit cocone. A map from the realization to $Y$ specifies maps to $Y$ in every degree, with homotopies expressing compatibility with faces and degeneracies and all higher coherences.

![The first three levels map to the realization. Two face maps go from degree one to degree zero and a degeneracy goes back.](#fig-2)
*Low-degree face maps $d_i$, degeneracy $s_0$, and the colimit cocone realizing a simplicial object $X_\bullet\colon\mathbb{\Delta}^{\mathrm{op}}\to\mathcal C$ as $|X_\bullet|$.*

For example, given an edge $e\in X_1$ of a simplicial anima, the cocone provides two paths
$$
\iota_0(d_1e)\simeq\iota_1(e)\simeq\iota_0(d_0e).
$$
Concatenating them gives a path in the realization from the initial vertex of $e$ to its final vertex.

In general, a cocone on $X_\bullet$ with vertex $P$ exhibits $P$ as the realization if and only if for every $Y$ precomposition with the cocone induces an equivalence
$$
\operatorname{Map}_{\mathcal C}(P,Y)\longrightarrow\lim_{[n]\in\mathbb{\Delta}}\operatorname{Map}_{\mathcal C}(X_n,Y).
$$
The limit is the [[totalization|totalization]] of the cosimplicial anima $[n]\mapsto\operatorname{Map}_{\mathcal C}(X_n,Y)$.

## Examples

**Ordinary categories.** When mapping animae are static, equalities determine all the coherences of a cocone. Its map $u\colon X_0\to Y$ in degree zero must satisfy $ud_0=ud_1$. Conversely, given this equality, evaluate at any vertex and then apply $u$ to obtain $u_n\colon X_n\to Y$. Any two distinct vertices of the standard $n$-simplex span an edge. Since $ud_0=ud_1$, the composite is independent of the chosen vertex.

Every order-preserving map $\alpha\colon[m]\to[n]$ sends vertex $i$ to $\alpha(i)$, so $u_m X_\bullet(\alpha)=u_n$. This gives the entire cocone. Thus, if the coequalizer of $d_0,d_1$ exists,
$$
|X_\bullet|\cong\operatorname{coeq}(d_0,d_1\colon X_1\rightrightarrows X_0).
$$
The simplicial circle has one vertex, so its realization in sets is a point.

**Simplicial sets.** Now regard each level of a simplicial set as a static anima and take the colimit in animae. A topological model for its realization assigns a copy of the standard topological simplex $\Delta^n_{\mathrm{top}}$ to every $n$-simplex. Face maps specify where to attach the faces, and degeneracy maps collapse degenerate simplices onto lower-dimensional ones.

The simplicial circle has a single nondegenerate edge and no nondegenerate simplices in dimension two or higher. Gluing both ends of one interval to the same vertex gives a circle. Comparing the two calculations, we find
$$
|S^1_\bullet|_{\mathsf{An}}\simeq S^1,\qquad |S^1_\bullet|_{\mathsf{Set}}\cong *.
$$

**Bar construction of a discrete group.** To make concatenation of loops reflect the multiplication of a group $G$, keep one vertex and give each group element an edge. The identity corresponds to a degenerate edge. Traversing $g$ and then $h$ should be homotopic to traversing $hg$. A triangle supplies this homotopy.

![The edges g and h go from the lower left via the top to the lower right. The bottom edge is their composite hg.](#fig-3)
*The edge labels are $d_2(g,h)=g$, $d_0(g,h)=h$ and $d_1(g,h)=hg$. All three vertices map to the unique object.*

Regard $G$ as a one-object groupoid and take its set-valued [[nerve-category|nerve]] $B_\bullet G$. An $n$-simplex is a string of $n$ composable arrows, so $B_nG=G^n$. Inner face maps compose adjacent arrows, outer faces drop the first or last arrow, and degeneracies insert the identity. For example, $s_0(g)=(1,g)$ and $s_1(g)=(g,1)$.

Its realization is the classifying anima $BG$. The groupoid has one object, so $BG$ is connected, and the automorphism group of that object is $G$. Thus
$$
\Omega BG\simeq G,\qquad BG\simeq K(G,1).
$$

## Properties

**Constant diagrams.** The category $\mathbb{\Delta}^{\mathrm{op}}$ has an initial object $[0]$, so its realization is contractible and $|\operatorname{const} C|\simeq C$. Since realization is a colimit, every left adjoint $L$ preserves it
$$
L(|X_\bullet|)\simeq |L(X_\bullet)|.
$$

**Finite products.** The opposite simplex category $\mathbb{\Delta}^{\mathrm{op}}$ is [[sifted-category|sifted]], so geometric realization is a [[sifted-colimit|sifted colimit]]. In animae and more generally in any [[infinity-topos|∞-topos]], products preserve colimits separately in each variable. The product of two realizations is thus a colimit over two indices $m,n$. Cofinality of the diagonal lets us restrict to $m=n$, giving
$$
|X_\bullet|\times|Y_\bullet|\simeq\operatorname{colim}_{[n]\in\mathbb{\Delta}^{\mathrm{op}}}(X_n\times Y_n).
$$
In particular, realizing a simplicial group or monoid gives a group or monoid object, respectively.

**Semisimplicial objects.** Write $\mathbb{\Delta}_{\mathrm{inj}}$ for the simplex category with only injective maps. For arbitrary semisimplicial animae $\mathbb{\Delta}_{\mathrm{inj}}^{\mathrm{op}}\to\mathsf{An}$, taking the colimit need not preserve products. Take the semisimplicial interval $E$ with vertices $0,1$, one edge $e$ and no higher simplices.

![Of the four vertices, only the lower left and upper right are joined.](#fig-4)
*The only edge in the degreewise product is the diagonal $(e,e)$. The vertices $(0,1)$ and $(1,0)$ are isolated.*

A horizontal edge in the degreewise product $E\times E$ would require a degenerate edge in the second factor to stay at a single vertex. Here the only choice in either factor is $e$, so the realization has three connected components. In contrast, $|E|\times|E|$ is contractible.

## Connections

**Realization of a category.** How can we turn every morphism of a small category $\mathcal C$ into a path? Write $\mathcal C$ as the [[complete-segal-anima|complete Segal anima]]
$$
X_n=\operatorname{Fun}([n],\mathcal C)^\simeq.
$$
Degree one records morphisms and degree two records composition triangles. Upon realization, an edge gives a path and a triangle gives a homotopy between the concatenated paths and the path of the composite.

To describe maps from $|X_\bullet|$ to an arbitrary anima $K$, first consider the complete Segal anima of $K$. Since $[n]$ has contractible realization, constant functors give an equivalence $K\simeq\operatorname{Fun}([n],K)^\simeq$. These equivalences identify the complete Segal anima of $K$ with $\operatorname{const}K$.

Write $\mathsf{sAn}=\operatorname{Fun}(\mathbb{\Delta}^{\mathrm{op}},\mathsf{An})$. The first equivalence below uses the universal property of a colimit. The second uses the fact that complete Segal animae form a full subcategory of $\mathsf{sAn}$.
$$
\begin{aligned}\operatorname{Map}_{\mathsf{An}}(|X_\bullet|,K)&\simeq\operatorname{Map}_{\mathsf{sAn}}(X_\bullet,\operatorname{const}K)\\&\simeq\operatorname{Map}_{\mathsf{Cat}}(\mathcal C,K).\end{aligned}
$$
This is the universal property of formally inverting all morphisms of $\mathcal C$ that are not already invertible. Thus $|X_\bullet|$ is the geometric realization or groupoidification $|\mathcal C|$.

**The core and Kan extensions.** To retain just the equivalences already present in $\mathcal C$, take degree zero. Since $[0]$ is initial in $\mathbb{\Delta}^{\mathrm{op}}$, $X_0$ is also the limit of the diagram. Completeness identifies paths in $X_0$ with equivalences in $\mathcal C$.

Both constructions admit a description by [[kan-extension|Kan extensions]]. Restriction along the unique functor $p\colon\mathbb{\Delta}^{\mathrm{op}}\to *$ gives the constant diagram. Its left and right adjoints give
$$
\begin{aligned}\operatorname{Lan}_p X_\bullet&\simeq|X_\bullet|\simeq|\mathcal C|,\\\operatorname{Ran}_p X_\bullet&\simeq\lim_{\mathbb{\Delta}^{\mathrm{op}}}X_\bullet\simeq X_0\simeq\mathcal C^\simeq.\end{aligned}
$$
Thus realization is left adjoint to the inclusion $\mathsf{An}\hookrightarrow\mathsf{Cat}$, and the [[core|core]] is right adjoint to it.

For instance, the only nonidentity arrow $0\to1$ of $[1]$ gives a path between the two vertices in the realization. There is no such path in the core.

![An arrow from zero to one appears above. Below it are an interval on the left and two isolated points on the right.](#fig-5)
*The realization $|[1]|$ is contractible. The core $[1]^\simeq$ has two connected components.*

**Geometric realization (topology).** The [[geometric-realization-functors|construction of the same name]] takes an algebraic functor and forms a colimit of prime spectra over its affine points in the category of topological spaces.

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
\begin{tikzcd}[column sep=4.2em, row sep=3.3em]
X_2 \arrow[r, shift left=1.7ex, "d_0"] \arrow[r, "d_1" description] \arrow[r, shift right=1.7ex, "d_2"'] \arrow[dr, bend right=14, "\iota_2"'] & X_1 \arrow[r, shift left=1.9ex, "d_0"] \arrow[r, shift right=1.9ex, "d_1"'] \arrow[d, "\iota_1" description] & X_0 \arrow[l, "s_0" description] \arrow[dl, bend left=14, "\iota_0"] \\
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
\draw[->,teal!75!black,very thick,shorten >=2pt] (0,0)--node[above left] {$(e,e)$}(2,1.35);
\fill (0,0) circle (2pt) node[left] {$(0,0)$} (2,1.35) circle(2pt) node[right] {$(1,1)$};
\fill[red!65!black] (0,1.35) circle(2pt) node[left] {$(0,1)$} (2,0) circle(2pt) node[right] {$(1,0)$};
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
