+++
order = 18
catalog_order = 305
related = ["vector-bundle", "cofiber", "punctured-affine-space", "tate-object", "homotopy-purity", "normal-bundle"]
aliases = ["Thom 空间", "Thom space"]
glossary = ["II:Thom space"]
tags = ["G7TH", "GYBP", "GAEM", "G2BE"]
use_order = { G9RK = 30 }
+++

# Thom 空间（母题同伦论）

在拓扑学中，**Thom 空间**的构造把有限维实向量空间的单点紧化推广到实[[vector-bundle|向量丛]]。例如，把实直线看作一点上的向量丛，它的 Thom 空间就是实直线的单点紧化。

要给实直线添上无穷远点，我们可以先把它看作开区间 $(-1,1)$，让原点对应中点 $0$。再把闭区间 $[-1,1]$ 的两个端点认作同一点，就得到圆周。两个端点的共同像便是新添的无穷远点。

![闭区间的两个端点 −1 和 1 都映到圆周上的无穷远点。中点 0 映到圆周上与无穷远点相对的点。](#fig-1)

图中的闭区间是一维闭单位圆盘，刚才认作同一点的两个端点恰好组成它的边界。对 $\mathbb R^n$（$n\geq 1$）也可以这样做。用径向同胚 $v\mapsto v/(1+\|v\|)$ 把 $\mathbb R^n$ 看作开单位圆盘，再把闭单位圆盘的边界球面压成一点，就得到 $\mathbb R^n$ 的单点紧化。

现在设 $E\to B$ 是带度量的实向量丛，秩为 $n\geq 1$。它的每根纤维都是 $n$ 维欧氏空间。各纤维中的闭单位圆盘组成圆盘丛 $D(E)$，它们的边界组成球面丛 $S(E)$。

如果把各个圆盘的边界分别压成一点，每根纤维就有了自己的无穷远点。要得到 $E$ 的 Thom 空间，还要把这些无穷远点认作同一个基点。把这两步合起来，就是在 $D(E)$ 中把整个球面丛 $S(E)$ 压成一点。于是
$$
\operatorname{Th}(E)=D(E)/S(E).
$$
各纤维的原点仍然彼此不同，它们组成零截面。

取单位圆盘用到了度量。要在代数几何中作类似的构造，我们先看看怎样只用总空间和零截面来描述这个商的同伦型。记 $E^\times$ 为从 $E$ 中去掉零截面所得的空间。下图中的四个映射都是包含映射。

![上行是球面丛到圆盘丛的包含映射，下行是零截面的补空间到总空间的包含映射。两条竖直的包含映射都是同伦等价。](#fig-2)

沿径向把每个非零向量缩放到单位长度，就把 $E^\times$ 形变收缩到 $S(E)$。另一方面，$D(E)$ 和 $E$ 都能沿纤维收缩到同一个零截面。因此图中两条竖直的包含映射都是同伦等价，两行的同伦余纤维也就等价。

沿 $S(E)$ 给 $D(E)$ 接上锥，就得到上行的同伦余纤维。这相当于把每个圆盘的半径从 $1$ 增至 $2$，再把各纤维中半径为 $2$ 的球面一起压成一点，这一点就是锥顶。现在将所有半径减半，所得的空间就是 $D(E)/S(E)$。

换用下行来计算，便有
$$
\operatorname{Th}(E)\simeq\operatorname{cofib}(E^\times\hookrightarrow E).
$$
这里为什么要取同伦余纤维？回到实直线的例子，若把所有非零实数直接认作同一点，商集就只剩下这个点和原点，得不到圆周。

改用零截面的开补集和同伦余纤维后，构造中就不再用到度量。对于代数向量丛，我们可以在母题空间范畴中用同样的公式定义 Thom 空间。

## 定义

设 $S$ 是拟紧拟分离概形，$Z$ 是有限表现光滑 $S$-概形。设 $p\colon V\to Z$ 是有限秩向量丛，零截面为 $0_Z\colon Z\to V$。记
$$
V^\times=V\setminus 0_Z(Z),\qquad j\colon V^\times\hookrightarrow V.
$$

用下标 $+$ 表示添上[[disjoint-basepoint|不交基点]]。在[[pointed-motivic-space|带基点母题空间]]范畴 $\mathsf H_*(S)$ 中，称下列[[cofiber|余纤维]]为 $V$ 的 **Thom 空间**。
$$
\operatorname{Th}_Z(V)\coloneqq V/V^\times=\operatorname{cofib}(j_+).
$$

也可以在无基点的母题空间范畴 $\mathsf H(S)$ 中作如下[[pushout|推出]]。

![把 V 中零截面的开补集映到终对象，沿开浸入 j 作推出，得到 Thom 空间。下方从终对象出发的态射给出基点。](#fig-3)

下方的态射 $*\to\operatorname{Th}_Z(V)$ 给出基点。

## 等价刻画

把开浸入 $j$ 与投影 $p$ 复合，得到 $p\circ j\colon V^\times\to Z$。用这个投影也能计算 Thom 空间。为此，考虑 $V$ 上沿纤维的数乘
$$
V\times_S\mathbb A^1_S\longrightarrow V,\qquad (v,t)\longmapsto tv.
$$

这是从 $0_Z\circ p$ 到 $\mathrm{id}_V$ 的同伦，两端分别对应 $t=0$ 和 $t=1$。又因为 $p\circ 0_Z=\mathrm{id}_Z$，所以在 $\mathsf H(S)$ 中，$p$ 与零截面互逆。添上基点后，$p_+$ 仍是等价。将 $j_+$ 与 $p_+$ 复合不改变余纤维，故有
$$
\operatorname{Th}_Z(V)\simeq\operatorname{cofib}\bigl((V^\times)_+\xrightarrow{(p\circ j)_+}Z_+\bigr).
$$

## 例子

**零向量丛.** 秩为零时，向量丛的总空间就是 $Z$，零截面的补集为空。此时定义中的推出只给 $Z$ 添上不交基点，故 $\operatorname{Th}_Z(0)=Z_+$。

**平凡线丛.** $S$ 上的平凡线丛以仿射直线为总空间。去掉零截面就得到乘法群 $\mathbb G_{m,S}$，因而
$$
\operatorname{Th}_S(\mathbb A^1_S)=\mathbb A^1_S/\mathbb G_{m,S}.
$$

在实直线的例子里，圆周的基点正是添上的无穷远点。给仿射直线添上无穷远点，就得到[[projective-line|射影直线]]。以无穷远点为基点的射影直线和刚才的商有什么关系？

用 $0$ 和 $\infty$ 分别表示零截面和无穷远截面的像。取射影直线的两张仿射图
$$
U=\mathbb P^1_S\setminus\{\infty\},\qquad W=\mathbb P^1_S\setminus\{0\}.
$$

它们的交集是 $\mathbb G_{m,S}$。若 $x$ 和 $y$ 分别是 $U$ 和 $W$ 上的标准坐标，则在交集上 $y=1/x$。由 Zariski 下降，这个开覆盖在 $\mathsf H(S)$ 中给出推出方块。

![射影直线的两张仿射图 U 和 W 相交于乘法群。将 U 中的交集压成基点，等价于将射影直线中的 W 压成基点。](#fig-4)

对两行分别取商，便得到等价
$$
\mathbb A^1_S/\mathbb G_{m,S}\xrightarrow{\sim}\mathbb P^1_S/W.
$$

在 $W$ 上，$\infty$ 的坐标是 $y=0$。数乘 $y\mapsto ty$ 把 $W$ 收缩到 $\infty$，所以 $(\mathbb P^1_S,\infty)\to\mathbb P^1_S/W$ 也是等价。于是
$$
\operatorname{Th}_S(\mathbb A^1_S)\simeq(\mathbb P^1_S,\infty).
$$
这就是 [[tate-object|Tate 对象]] $\mathbb T_S$，也就是[[motivic-sphere|母题球面]] $S^{2,1}$。

## 性质

**外直和.** 设 $X$ 和 $Y$ 是有限表现光滑 $S$-概形，$V\to X$ 和 $W\to Y$ 是向量丛。以下乘积都在 $S$ 上取。沿两个投影将这两个丛分别拉回到 $X\times Y$，再取直和，就得到它们的外直和 $V\boxplus W$。外直和的 Thom 空间是两个 Thom 空间的[[smash-product|缩积]]。
$$
\operatorname{Th}_{X\times Y}(V\boxplus W)\simeq\operatorname{Th}_X(V)\wedge\operatorname{Th}_Y(W).
$$

外直和的总空间是 $V\times W$，零截面由两个分量同时为零给出。因此去掉零截面后，余下的部分由两块开集覆盖。

![外直和去掉零截面后，由第一分量非零和第二分量非零这两块开集覆盖。在交集上，两个分量都非零。](#fig-5)

在 $\mathsf H(S)$ 中，乘积对每个变元都保持余极限。因此要在 $V\times W$ 中把这两块开集的并压成基点，可以分两步来做。先分别取商 $V/V^\times$ 和 $W/W^\times$，再在两个商的积中，把至少有一个分量为基点的部分压成一点。这样得到的正是两个商在 $\mathsf H_*(S)$ 中的缩积。

**平凡丛.** 对 $S$ 上的 $n$ 份平凡线丛作外直和，得到 $S$ 上秩为 $n$ 的平凡丛。再与 $Z$ 上的零向量丛作外直和，底从 $S$ 变成 $Z$，相应的 Thom 空间多出因子 $Z_+$。于是
$$
\operatorname{Th}_Z(\mathbb A^n_Z)\simeq Z_+\wedge\mathbb T_S^{\wedge n}\simeq Z_+\wedge S^{2n,n}.
$$
当 $n=0$ 时，零次缩积是单位对象 $S_+$。

## 关联

**同伦纯性.** 在定义中，$Z$ 通过零截面嵌入 $V$。若改取有限表现光滑 $S$-概形间的闭浸入 $Z\hookrightarrow X$，也可以在 $X$ 中把 $Z$ 的开补集压成基点。[[homotopy-purity|同伦纯性定理]]给出典范等价
$$
X/(X\setminus Z)\simeq\operatorname{Th}_Z(N_{Z/X}),
$$
其中 $N_{Z/X}$ 是 $Z$ 在 $X$ 中的[[normal-bundle|法丛]]。

**射影直线上的线丛.** 在射影平面 $\mathbb P^2_S$ 中取直线 $H=\{x_2=0\}$。把它的理想层 $\mathcal I_H\simeq\mathcal O_{\mathbb P^2_S}(-1)$ 限制到 $H$ 上，得到余法丛 $\mathcal I_H/\mathcal I_H^2\simeq\mathcal O_H(-1)$。取对偶就得到法丛 $\mathcal O_H(1)$。

$H$ 的开补集是仿射平面 $x_2\ne 0$，可以收缩到原点 $q=[0:0:1]$。由同伦纯性便有
$$
\operatorname{Th}_H(\mathcal O_H(1))\simeq\mathbb P^2_S/(\mathbb P^2_S\setminus H)\simeq(\mathbb P^2_S,q).
$$

若改取 $H$ 上的平凡线丛，所得的 Thom 空间是 $H_+\wedge S^{2,1}$。当 $S=\operatorname{Spec}\mathbb C$ 时，可以用复 [[betti-realization|Betti 实现]]区分这两个 Thom 空间。

平凡线丛的 Thom 空间实现为 $(\mathbb C\mathrm P^1)_+\wedge S^2$。这是二重约化[[suspension|纬悬]]，任意两个正次数的整系数上同调类的杯积都为零。而 $\mathcal O_H(1)$ 的 Thom 空间实现为复射影平面，其整系数上同调环为
$$
H^*(\mathbb C\mathrm P^2;\mathbb Z)\cong\mathbb Z[h]/(h^3),\qquad |h|=2.
$$
这里 $h^2\ne 0$，所以两个实现的上同调环不同构，原来的两个 Thom 空间也就不等价。

## 补充

### 怎样把 Thom 空间写成射影丛的商？

在平凡线丛的例子里，我们给仿射直线添上了无穷远点。对一般的向量丛 $V\to Z$，也可以给每根纤维添上无穷远超平面。

设 $\mathcal E$ 是 $V$ 的截面层。我们约定 $\mathbb P_Z(\mathcal F)$ 参数化 $\mathcal F$ 的商线，即秩一局部自由商。记
$$
P=\mathbb P_Z(\mathcal E^\vee\oplus\mathcal O_Z),\qquad H=\mathbb P_Z(\mathcal E^\vee).
$$
这里 $H$ 是 $P$ 的无穷远超平面。我们要说明 $\operatorname{Th}_Z(V)\simeq P/H$。

为什么这里要取对偶？给定 $T\to Z$，记 $\mathcal E_T$ 为 $\mathcal E$ 在 $T$ 上的拉回。$P$ 的 $T$-点由商线
$$
[a:b]\colon\mathcal E_T^\vee\oplus\mathcal O_T\twoheadrightarrow L
$$
给出，其中 $L$ 是 $T$ 上的线丛。两个商映射给出同一个点，当且仅当它们的目标线丛之间有与这两个映射相容的同构。

方程 $b=0$ 切出 $H$。这个 $T$-点落在 $P\setminus H$ 中，当且仅当 $b\colon\mathcal O_T\to L$ 是同构。用 $b$ 把 $L$ 认作 $\mathcal O_T$ 后，只需给出
$$
b^{-1}a\colon\mathcal E_T^\vee\longrightarrow\mathcal O_T.
$$
由于 $\mathcal E_T$ 有限局部自由，这恰好给出 $\mathcal E_T$ 的截面。于是 $P\setminus H$ 就是 $V$，零截面写作 $[0:1]$。

现在从 $P$ 中去掉零截面，记所得的开集为 $W$。它和 $V$ 一起覆盖 $P$，两者的交集就是 $V$ 中零截面的开补集 $V^\times$。

![射影丛 P 由向量丛 V 和零截面在 P 中的开补集 W 覆盖。两者的交集是零截面在 V 中的开补集。](#fig-6)

对两行取商，得到 $V/V^\times\simeq P/W$。要把商中的 $W$ 换成 $H$，只需把 $W$ 形变收缩到 $H$。

$T$-点 $[a:b]$ 落在 $W$ 中，恰好是说它处处避开零截面 $[0:1]$，即 $a$ 在 $T$ 的每个点的剩余域上都非零。由于 $L$ 是线丛，这等价于 $a\colon\mathcal E_T^\vee\to L$ 是满射。因此无论 $t$ 取何值，$[a:tb]$ 仍给出 $W$ 的点。由此得到同伦
$$
W\times_S\mathbb A^1_S\longrightarrow W,\qquad ([a:b],t)\longmapsto[a:tb].
$$

当 $t=1$ 时，这是恒等映射。当 $t=0$ 时，它把 $[a:b]$ 送到 $H$ 上的 $[a:0]$。整个同伦都固定 $H$ 上的点，因而
$$
\operatorname{Th}_Z(V)=V/V^\times\xrightarrow{\sim}P/W\xleftarrow{\sim}P/H.
$$

特别地，在 $S$ 上取秩为 $n\geq 1$ 的平凡丛，便得到
$$
\mathbb P^n_S/\mathbb P^{n-1}_S\simeq S^{2n,n}.
$$

## 书中用法

### G9RK

在平凡线丛 $\mathbb A^1_S\to S$ 中去掉零截面，得到 $\mathbb G_{m,S}$。射影直线的两张标准仿射图相交于 $\mathbb G_{m,S}$，其中去掉 $0$ 的那张图可以收缩到 $\infty$。因此 $\operatorname{Th}_S(\mathbb A^1_S)=\mathbb A^1_S/\mathbb G_{m,S}\simeq(\mathbb P^1_S,\infty)$。

# Thom space (motivic homotopy theory)

In topology, the **Thom space** construction extends one-point compactification from finite-dimensional real vector spaces to real [[vector-bundle|vector bundles]]. For example, take the real line as a vector bundle over a point. Its Thom space is its one-point compactification.

To add the point at infinity, we can first view the real line as the open interval $(-1,1)$, with the origin at the midpoint $0$. Identifying the two endpoints of the closed interval $[-1,1]$ gives a circle. The common image of the endpoints is the new point at infinity.

![Both endpoints of the closed interval, −1 and 1, map to the point at infinity on the circle. The midpoint 0 maps to the point opposite infinity.](#fig-1)

The two endpoints we identified form the boundary of the closed unit disk in dimension one. The same construction works for $\mathbb R^n$ in any dimension $n\geq 1$. The radial homeomorphism $v\mapsto v/(1+\|v\|)$ identifies $\mathbb R^n$ with the open unit disk. Collapsing the boundary sphere of the closed unit disk to a point then gives the one-point compactification of $\mathbb R^n$.

Now let $E\to B$ be a real vector bundle of rank $n\geq 1$ equipped with a metric. Each fiber is an $n$-dimensional Euclidean space. The closed unit disks in the fibers form the disk bundle $D(E)$, and their boundaries form the sphere bundle $S(E)$.

Collapsing the boundary of each disk separately gives each fiber its own point at infinity. To form the Thom space of $E$, we then identify all these points at infinity to obtain a single basepoint. We can do both at once by collapsing the entire sphere bundle $S(E)$ in $D(E)$ to a point. Thus
$$
\operatorname{Th}(E)=D(E)/S(E).
$$
The origins of the fibers remain distinct and form the zero section.

The unit disks depend on a metric. To carry this construction over to algebraic geometry, we first describe the homotopy type of the quotient using only the total space and the zero section. Write $E^\times$ for the complement of the zero section in $E$. All four maps in the diagram are inclusions.

![The top row includes the sphere bundle in the disk bundle. The bottom row includes the complement of the zero section in the total space. Both vertical inclusions are homotopy equivalences.](#fig-2)

Rescaling each nonzero vector radially to unit length gives a deformation retraction of $E^\times$ onto $S(E)$. Scaling the fibers contracts both $D(E)$ and $E$ onto the same zero section. Thus the vertical inclusions are homotopy equivalences, and the two rows have equivalent homotopy cofibers.

To form the homotopy cofiber of the top row, attach a cone on $S(E)$ to $D(E)$. Geometrically, extend the radius of each disk from $1$ to $2$, then collapse all the spheres of radius $2$ to a single point, the cone vertex. Halving all radii now gives $D(E)/S(E)$.

The bottom row therefore gives
$$
\operatorname{Th}(E)\simeq\operatorname{cofib}(E^\times\hookrightarrow E).
$$
Why take the homotopy cofiber here? Simply identifying all nonzero real numbers would leave just two points, the origin and the common image of the nonzero numbers. Such a quotient cannot be a circle.

Expressing the construction in terms of the open complement of the zero section and a homotopy cofiber removes the need for a metric. For an algebraic vector bundle we can use the same formula in motivic spaces to define its Thom space.

## Definition

Let $S$ be a quasi-compact, quasi-separated scheme and $Z$ a smooth $S$-scheme of finite presentation. For a vector bundle $p\colon V\to Z$ of finite rank with zero section $0_Z\colon Z\to V$, write
$$
V^\times=V\setminus 0_Z(Z),\qquad j\colon V^\times\hookrightarrow V.
$$

Use the subscript $+$ to denote adjoining a [[disjoint-basepoint|disjoint basepoint]]. The **Thom space** of $V$ is the following [[cofiber|cofiber]] in the category $\mathsf H_*(S)$ of [[pointed-motivic-space|pointed motivic spaces]].
$$
\operatorname{Th}_Z(V)\coloneqq V/V^\times=\operatorname{cofib}(j_+).
$$

Equivalently, form the following [[pushout|pushout]] in the category $\mathsf H(S)$ of unpointed motivic spaces.

![Map the complement of the zero section in V to the terminal object and take the pushout along the open immersion j. The result is the Thom space, with basepoint given by the bottom map.](#fig-3)

The bottom map $*\to\operatorname{Th}_Z(V)$ supplies the basepoint.

## Equivalent characterizations

Composing the open immersion $j$ with $p$ gives the projection $p\circ j\colon V^\times\to Z$. We can also use this projection to compute the Thom space. To see why, consider the fiberwise scalar multiplication map
$$
V\times_S\mathbb A^1_S\longrightarrow V,\qquad (v,t)\longmapsto tv.
$$

This is a homotopy from $0_Z\circ p$ at $t=0$ to $\mathrm{id}_V$ at $t=1$. Since $p\circ 0_Z=\mathrm{id}_Z$, the projection $p$ is inverse to the zero section in $\mathsf H(S)$. After adjoining disjoint basepoints, $p_+$ is still an equivalence. Composing $j_+$ with $p_+$ therefore leaves the cofiber unchanged, giving
$$
\operatorname{Th}_Z(V)\simeq\operatorname{cofib}\bigl((V^\times)_+\xrightarrow{(p\circ j)_+}Z_+\bigr).
$$

## Examples

**The zero bundle.** In rank zero the total space is $Z$ and the complement of the zero section is empty. The defining pushout simply adjoins a disjoint basepoint, so $\operatorname{Th}_Z(0)=Z_+$.

**The trivial line bundle.** The total space of the trivial line bundle over $S$ is the affine line. Removing its zero section leaves the multiplicative group $\mathbb G_{m,S}$, so
$$
\operatorname{Th}_S(\mathbb A^1_S)=\mathbb A^1_S/\mathbb G_{m,S}.
$$

For the real line, the point at infinity became the basepoint of the circle. Adding a point at infinity to the affine line gives the [[projective-line|projective line]]. How does the projective line pointed at infinity compare with this quotient?

Write $0$ and $\infty$ for the images of the zero section and the section at infinity. Consider the two affine charts
$$
U=\mathbb P^1_S\setminus\{\infty\},\qquad W=\mathbb P^1_S\setminus\{0\}.
$$

Their intersection is $\mathbb G_{m,S}$. The standard coordinates $x$ on $U$ and $y$ on $W$ satisfy $y=1/x$ on the intersection. By Zariski descent this cover gives a pushout square in $\mathsf H(S)$.

![The two affine charts U and W of the projective line intersect in the multiplicative group. Collapsing the intersection in U gives the same motivic space up to equivalence as collapsing W in the projective line.](#fig-4)

Taking quotients along the two rows gives an equivalence
$$
\mathbb A^1_S/\mathbb G_{m,S}\xrightarrow{\sim}\mathbb P^1_S/W.
$$

On $W$ the point at infinity has coordinate $y=0$. Scaling by $y\mapsto ty$ contracts $W$ to $\infty$, so the map $(\mathbb P^1_S,\infty)\to\mathbb P^1_S/W$ is also an equivalence. Thus
$$
\operatorname{Th}_S(\mathbb A^1_S)\simeq(\mathbb P^1_S,\infty).
$$
This is the [[tate-object|Tate object]] $\mathbb T_S$, or equivalently the [[motivic-sphere|motivic sphere]] $S^{2,1}$.

## Properties

**External direct sums.** Let $X$ and $Y$ be smooth $S$-schemes of finite presentation, and let $V\to X$ and $W\to Y$ be vector bundles. Take all products over $S$. Pull the bundles back to $X\times Y$ along the respective projections and take their direct sum. The resulting bundle $V\boxplus W$ is their external direct sum. Its Thom space is the [[smash-product|smash product]] of the two Thom spaces.
$$
\operatorname{Th}_{X\times Y}(V\boxplus W)\simeq\operatorname{Th}_X(V)\wedge\operatorname{Th}_Y(W).
$$

The total space of the external direct sum is $V\times W$. Its zero section is the locus where both components vanish, so the complement has the following open cover.

![The complement of the zero section in the external direct sum is covered by the open sets where the first or the second component is nonzero. Both components are nonzero on the intersection.](#fig-5)

Cartesian products in $\mathsf H(S)$ preserve colimits in each variable. We can therefore collapse the union of the two opens in $V\times W$ in two steps. First form the quotients $V/V^\times$ and $W/W^\times$. Then, in their product, collapse the locus where at least one coordinate is the basepoint. This gives precisely the smash product of the two quotients in $\mathsf H_*(S)$.

**Trivial bundles.** The external direct sum of $n$ copies of the trivial line bundle on $S$ is the trivial bundle of rank $n$ on $S$. Taking its external direct sum with the zero bundle on $Z$ changes the base to $Z$ and introduces a factor of $Z_+$ in the Thom space. Thus
$$
\operatorname{Th}_Z(\mathbb A^n_Z)\simeq Z_+\wedge\mathbb T_S^{\wedge n}\simeq Z_+\wedge S^{2n,n}.
$$
For $n=0$ the zeroth smash power is the unit $S_+$.

## Connections

**Homotopy purity.** In the definition, the zero section embeds $Z$ in $V$. More generally, for a closed immersion $Z\hookrightarrow X$ between smooth $S$-schemes of finite presentation, we can collapse the complement of $Z$ in $X$ to a point. The [[homotopy-purity|homotopy purity theorem]] gives a canonical equivalence
$$
X/(X\setminus Z)\simeq\operatorname{Th}_Z(N_{Z/X}),
$$
where $N_{Z/X}$ is the [[normal-bundle|normal bundle]] of $Z$ in $X$.

**Line bundles on the projective line.** Take the line $H=\{x_2=0\}$ in $\mathbb P^2_S$. Restricting its ideal sheaf $\mathcal I_H\simeq\mathcal O_{\mathbb P^2_S}(-1)$ to $H$ gives the conormal bundle $\mathcal I_H/\mathcal I_H^2\simeq\mathcal O_H(-1)$. Dualizing gives the normal bundle $\mathcal O_H(1)$.

The complement of $H$ is the affine plane $x_2\ne 0$, which contracts to the origin $q=[0:0:1]$. Homotopy purity therefore gives
$$
\operatorname{Th}_H(\mathcal O_H(1))\simeq\mathbb P^2_S/(\mathbb P^2_S\setminus H)\simeq(\mathbb P^2_S,q).
$$

The trivial line bundle on $H$ has Thom space $H_+\wedge S^{2,1}$. When $S=\operatorname{Spec}\mathbb C$, complex [[betti-realization|Betti realization]] distinguishes these two Thom spaces.

The Thom space of the trivial line bundle realizes to $(\mathbb C\mathrm P^1)_+\wedge S^2$. This is a double reduced [[suspension|suspension]], so the cup product of any two integral cohomology classes of positive degree vanishes. The Thom space of $\mathcal O_H(1)$ realizes to the complex projective plane, whose integral cohomology ring is
$$
H^*(\mathbb C\mathrm P^2;\mathbb Z)\cong\mathbb Z[h]/(h^3),\qquad |h|=2.
$$
Here $h^2\ne 0$, so the cohomology rings of the realizations are not isomorphic. It follows that the original Thom spaces are inequivalent.

## Supplements

### How can we express a Thom space as a quotient of a projective bundle?

For the trivial line bundle we added a point at infinity to the affine line. For a general vector bundle $V\to Z$, we can add a hyperplane at infinity to each fiber.

Let $\mathcal E$ be the sheaf of sections of $V$. We use the quotient convention, so $\mathbb P_Z(\mathcal F)$ parametrizes locally free quotients of $\mathcal F$ of rank one. Set
$$
P=\mathbb P_Z(\mathcal E^\vee\oplus\mathcal O_Z),\qquad H=\mathbb P_Z(\mathcal E^\vee).
$$
Here $H$ is the hyperplane at infinity in $P$. We will show that $\operatorname{Th}_Z(V)\simeq P/H$.

Why use the dual here? Given $T\to Z$, write $\mathcal E_T$ for the pullback of $\mathcal E$ to $T$. A $T$-point of $P$ is represented by a line quotient
$$
[a:b]\colon\mathcal E_T^\vee\oplus\mathcal O_T\twoheadrightarrow L,
$$
where $L$ is a line bundle on $T$. Two quotients represent the same point precisely when an isomorphism between their target line bundles identifies the quotient maps.

The equation $b=0$ cuts out $H$. The $T$-point lies in $P\setminus H$ precisely when $b\colon\mathcal O_T\to L$ is an isomorphism. Once we use $b$ to identify $L$ with $\mathcal O_T$, the remaining datum is a map
$$
b^{-1}a\colon\mathcal E_T^\vee\longrightarrow\mathcal O_T.
$$
Since $\mathcal E_T$ is finite locally free, this is precisely a section of $\mathcal E_T$. Thus $P\setminus H$ identifies with $V$, with zero section $[0:1]$.

Now remove the zero section from $P$ and call the resulting open subset $W$. The opens $W$ and $V$ cover $P$, and their intersection is the complement $V^\times$ of the zero section in $V$.

![The vector bundle V and the complement W of its zero section in the projective bundle P cover P. Their intersection is the complement of the zero section in V.](#fig-6)

Taking quotients along the two rows gives $V/V^\times\simeq P/W$. To replace $W$ by $H$ in the quotient, it suffices to exhibit a deformation retraction of $W$ onto $H$.

A $T$-point $[a:b]$ lies in $W$ if it avoids the zero section $[0:1]$ everywhere. This happens precisely when $a$ is nonzero over the residue field of every point of $T$. Since $L$ is a line bundle, this is equivalent to surjectivity of $a\colon\mathcal E_T^\vee\to L$. Thus $[a:tb]$ stays in $W$ for every $t$, giving a homotopy
$$
W\times_S\mathbb A^1_S\longrightarrow W,\qquad ([a:b],t)\longmapsto[a:tb].
$$

At $t=1$ this is the identity. At $t=0$ it sends $[a:b]$ to $[a:0]$ on $H$. The homotopy fixes $H$ pointwise throughout. We obtain
$$
\operatorname{Th}_Z(V)=V/V^\times\xrightarrow{\sim}P/W\xleftarrow{\sim}P/H.
$$

In particular, the trivial bundle of rank $n\geq 1$ over $S$ gives
$$
\mathbb P^n_S/\mathbb P^{n-1}_S\simeq S^{2n,n}.
$$

## Uses in the book

### G9RK

Removing the zero section from the trivial line bundle $\mathbb A^1_S\to S$ leaves $\mathbb G_{m,S}$. The two standard affine charts of the projective line intersect in $\mathbb G_{m,S}$, and the chart omitting $0$ contracts to $\infty$. Hence $\operatorname{Th}_S(\mathbb A^1_S)=\mathbb A^1_S/\mathbb G_{m,S}\simeq(\mathbb P^1_S,\infty)$.

# 图源 / Figure sources

```tikz fig-1
\begin{tikzpicture}[x=1cm,y=1cm,line cap=round]
\definecolor{leftarc}{HTML}{136D63}
\definecolor{rightarc}{HTML}{AD4B31}
\draw[leftarc,line width=1.2pt] (0,0) -- (1.48,0);
\draw[rightarc,line width=1.2pt] (1.48,0) -- (2.96,0);
\draw[->,line width=.55pt] (3.45,0) -- (4.52,0);
\draw[leftarc,line width=1.2pt] (5.91,.91) arc[start angle=90,end angle=270,radius=.91];
\draw[rightarc,line width=1.2pt] (5.91,-.91) arc[start angle=-90,end angle=90,radius=.91];
\foreach \pt in {(0,0),(2.96,0),(5.91,.91)}{\fill \pt circle[radius=2pt];}
\foreach \pt in {(1.48,0),(5.91,-.91)}{\fill \pt ++(-2pt,-2pt) rectangle ++(4pt,4pt);}
\node[below=3pt] at (0,0) {$-1$};
\node[below=3pt] at (1.48,0) {$0$};
\node[below=3pt] at (2.96,0) {$1$};
\node[above=2pt] at (5.91,.91) {$\infty$};
\node[below=2pt] at (5.91,-.91) {$0$};
\end{tikzpicture}
```

```tikz fig-2
\begin{tikzcd}[column sep=3em,row sep=2.55em]
S(E) \arrow[r,hook] \arrow[d,hook,"\sim"'] & D(E) \arrow[d,hook,"\sim"] \\
E^\times \arrow[r,hook] & E
\end{tikzcd}
```

```tikz fig-3
\begin{tikzcd}[column sep=3em,row sep=2.55em]
V^\times \arrow[r,hook,"j"] \arrow[d] & V \arrow[d] \\
{*} \arrow[r] & \operatorname{Th}_Z(V) \arrow[ul,phantom,"\ulcorner",very near start]
\end{tikzcd}
```

```tikz fig-4
\begin{tikzcd}[column sep=3em,row sep=2.55em]
\mathbb G_{m,S} \arrow[r,hook] \arrow[d,hook] & U \arrow[d,hook] \\
W \arrow[r,hook] & \mathbb P^1_S \arrow[ul,phantom,"\ulcorner",very near start]
\end{tikzcd}
```

```tikz fig-5
\begin{tikzcd}[column sep=2.6em,row sep=2.55em]
V^\times\times W^\times \arrow[r,hook] \arrow[d,hook] & V^\times\times W \arrow[d,hook] \\
V\times W^\times \arrow[r,hook] & (V\boxplus W)^\times \arrow[ul,phantom,"\ulcorner",very near start]
\end{tikzcd}
```

```tikz fig-6
\begin{tikzcd}[column sep=3em,row sep=2.55em]
V^\times \arrow[r,hook] \arrow[d,hook] & V \arrow[d,hook] \\
W \arrow[r,hook] & P \arrow[ul,phantom,"\ulcorner",very near start]
\end{tikzcd}
```
