+++
order = 18
catalog_order = 305
related = ["vector-bundle", "cofiber", "punctured-affine-space", "tate-object", "homotopy-purity", "normal-bundle"]
aliases = ["Thom 空间", "Thom space"]
glossary = ["II:Thom space"]
tags = ["G7TH", "GYBP", "GAEM", "G2BE"]
use_order = { G9RK = 30 }

[[references]]
author = "Encyclopedia of Mathematics"
title = "Thom space"
url = "https://encyclopediaofmath.org/wiki/Thom_space"
lang = "en"
locators = [{locator = "Disk and sphere bundles"}]

[[references]]
author = "The Stacks Project Authors"
title = "Projective bundles"
url = "https://stacks.math.columbia.edu/tag/01OA"
lang = "en"
locators = [{locator = "§27.21, quotient convention"}]

[[references]]
author = "The Stacks Project Authors"
title = "Effective Cartier divisors and invertible sheaves"
url = "https://stacks.math.columbia.edu/tag/0B3P"
lang = "en"
locators = [{locator = "Lemma 31.15.2"}]

[[references]]
author = "Marc Hoyois"
title = "The six operations in equivariant motivic homotopy theory"
url = "https://arxiv.org/pdf/1509.02145"
lang = "en"
locators = [{locator = "§3.5, Theorem 3.23", page = 22}, {locator = "Purity equivalence", page = 23}]
+++

# Thom 空间（母题同伦论）

在母题同伦论中，给定[[vector-bundle|向量丛]] $V\to Z$，把总空间 $V$ 中零截面以外的部分压成基点，就得到 $V$ 的 **Thom 空间**。这里的“压成基点”要在同伦意义下理解。

在拓扑学中，把实直线看作一点上的向量丛，它的 Thom 空间就是实直线的单点紧化。我们用开区间 $(-1,1)$ 表示实直线，让原点对应中点 $0$。把闭区间 $[-1,1]$ 的两个端点认作同一点，就得到圆周。两端在圆周上的共同像就是新添的无穷远点，也是圆周的基点。

![闭区间的两个端点 −1 和 1 都映到圆周上的无穷远点。中点 0 映到圆周上与无穷远点相对的点。](#fig-1)

实直线的零截面是原点。若直接把所有非零实数认作同一点，商集里就只剩原点和这个新点。怎样才能得到刚才的圆周？

在同伦意义下把全体非零实数压成基点，就是取包含映射 $\mathbb R\setminus\{0\}\hookrightarrow\mathbb R$ 的同伦余纤维。为了计算它，我们在实轴上取闭区间 $[-1,1]$，比较下图中的两行。

![上行是两个端点到闭区间的包含映射，下行是全体非零实数到实直线的包含映射。竖直向下的两个包含映射都是同伦等价。](#fig-endpoints)
*图中四个映射都是包含映射。这里的 $-1$ 和 $1$ 是实轴上的两个有限点，分别在负半轴和正半轴上。*

负半轴能形变收缩到 $-1$，正半轴能形变收缩到 $1$，实直线也能形变收缩到闭区间 $[-1,1]$。因此两个竖直的包含映射都是同伦等价，两行的同伦余纤维也就等价。

求上行的同伦余纤维，可以在两个端点上各接一条线段，再把两条线段的另一端粘在一起。这样得到的仍是圆周，粘合处就是基点。于是
$$
\operatorname{cofib}\bigl(\mathbb R\setminus\{0\}\hookrightarrow\mathbb R\bigr)\simeq S^1.
$$
对一般的实向量丛，求 Thom 空间也只需把零截面的补集嵌入总空间，再取这个包含映射的同伦余纤维。对代数向量丛，我们在母题空间中作同样的构造。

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

定义中用的是包含映射 $j\colon V^\times\hookrightarrow V$。若改用投影 $p\circ j\colon V^\times\to Z$，所得的余纤维会变吗？先给这两个映射都添上不交基点。

![上行是包含映射，下行是到 Z 的投影。左边是恒等映射，右边是向量丛的投影。四个空间都添了不交基点。](#fig-projection)

左边是恒等映射，所以只需看右边的投影 $p_+$。在整个向量丛 $V$ 上沿纤维作数乘
$$
V\times_S\mathbb A^1_S\longrightarrow V,\qquad (v,t)\longmapsto tv.
$$

当 $t=0$ 时，每个向量都映到所在纤维的原点，$t=1$ 时则保持不变。这样就得到从 $0_Z\circ p$ 到 $\mathrm{id}_V$ 的同伦。又因为 $p\circ 0_Z=\mathrm{id}_Z$，所以在 $\mathsf H(S)$ 中，$p$ 与零截面互逆。添上不交基点后，$p_+$ 仍是等价。将 $j_+$ 与 $p_+$ 复合不改变余纤维，故有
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

用 $0=[0:1]$ 和 $\infty=[1:0]$ 分别表示零截面和无穷远截面的像。取射影直线的两张仿射图
$$
U=\mathbb P^1_S\setminus\{\infty\},\qquad W=\mathbb P^1_S\setminus\{0\}.
$$

它们的交集是 $\mathbb G_{m,S}$。若 $x$ 和 $y$ 分别是 $U$ 和 $W$ 上的标准坐标，则在交集上 $y=1/x$。由 Zariski 下降，这个开覆盖在 $\mathsf H(S)$ 中给出推出方块。

![射影直线的两张仿射图 U 和 W 相交于乘法群。将 U 中的交集压成基点，等价于将射影直线中的 W 压成基点。](#fig-4)

对两行分别取商，得到下式中向右的等价。向左的映射由包含 $\{\infty\}\hookrightarrow W$ 诱导。由于 $\infty$ 在 $W$ 中的坐标为 $y=0$，数乘 $y\mapsto ty$ 把 $W$ 收缩到 $\infty$。因此向左的映射也是等价。
$$
\mathbb A^1_S/\mathbb G_{m,S}
\xrightarrow{\sim}\mathbb P^1_S/W
\xleftarrow{\sim}(\mathbb P^1_S,\infty).
$$
于是
$$
\operatorname{Th}_S(\mathbb A^1_S)\simeq(\mathbb P^1_S,\infty).
$$
这就是 [[tate-object|Tate 对象]] $\mathbb T_S$，也就是[[motivic-sphere|母题球面]] $S^{2,1}$。

## 性质

**外直和.** 设 $X$ 和 $Y$ 是有限表现光滑 $S$-概形，$V\to X$ 和 $W\to Y$ 是向量丛。以下乘积都在 $S$ 上取。沿两个投影将这两个丛分别拉回到 $X\times Y$，再取直和，就得到它们的外直和 $V\boxplus W$。外直和的 Thom 空间是两个 Thom 空间的[[smash-product|缩积]]。
$$
\operatorname{Th}_{X\times Y}(V\boxplus W)\simeq\operatorname{Th}_X(V)\wedge\operatorname{Th}_Y(W).
$$

外直和的总空间是 $V\times W$。在零截面上，两个分量同时为零。在零截面以外，至少有一个分量非零，因而有下图中的开覆盖。

![外直和去掉零截面后，由第一分量非零和第二分量非零这两块开集覆盖。在交集上，两个分量都非零。](#fig-5)

这里取的是开子概形的并。要判断态射 $T\to V\times W$ 的像是否落在这个并里，可以在 $T$ 上取开覆盖。只要每一片的像都落在两块开集中的一块里就够了。不同的片可以落在不同的开集里。

在 $\mathsf H(S)$ 中，乘积对每个变元都保持余极限。因此要在 $V\times W$ 中把这两块开集的并压成基点，可以分两步来做。先分别取商 $V/V^\times$ 和 $W/W^\times$，再在两个商的积中，把至少有一个分量为基点的部分压成一点。这样得到的正是两个商在 $\mathsf H_*(S)$ 中的缩积。

**平凡丛.** 对 $S$ 上的 $n$ 份平凡线丛作外直和，得到 $S$ 上秩为 $n$ 的平凡丛。再与 $Z$ 上的零向量丛作外直和，底从 $S$ 变成 $Z$，相应的 Thom 空间多出因子 $Z_+$。于是
$$
\operatorname{Th}_Z(\mathbb A^n_Z)\simeq Z_+\wedge\mathbb T_S^{\wedge n}\simeq Z_+\wedge S^{2n,n}.
$$
当 $n=0$ 时，零次缩积是单位对象 $S_+$。

## 关联

**同伦纯性.** 定义中的零截面 $Z\hookrightarrow V$ 是闭浸入。一般地，给定有限表现光滑 $S$-概形间的闭浸入 $Z\hookrightarrow X$，也可以在 $X$ 中把 $Z$ 的开补集压成基点。[[homotopy-purity|同伦纯性定理]]给出典范等价
$$
X/(X\setminus Z)\simeq\operatorname{Th}_Z(N_{Z/X}),
$$
其中 $N_{Z/X}$ 是 $Z$ 在 $X$ 中的[[normal-bundle|法丛]]。

**射影直线上的线丛.** 同一概形上的两个线丛，它们的 Thom 空间一定等价吗？我们在射影直线上比较平凡线丛和 $\mathcal O(1)$。

在射影平面 $\mathbb P^2_S$ 中取直线 $H=\{x_2=0\}$。把它的理想层 $\mathcal I_H\simeq\mathcal O_{\mathbb P^2_S}(-1)$ 限制到 $H$ 上，得到余法丛 $\mathcal I_H/\mathcal I_H^2\simeq\mathcal O_H(-1)$。取对偶就得到法丛 $\mathcal O_H(1)$。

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

在平凡线丛的例子里，我们给仿射直线添上了无穷远点。一般地，若 $V\to Z$ 的秩为 $n\geq 1$，就给每条纤维添上维数为 $n-1$ 的无穷远超平面。

设 $\mathcal E$ 是 $V$ 的截面层。我们约定 $\mathbb P_Z(\mathcal F)$ 参数化 $\mathcal F$ 的商线，即秩一局部自由商。记
$$
P=\mathbb P_Z(\mathcal E^\vee\oplus\mathcal O_Z),\qquad H=\mathbb P_Z(\mathcal E^\vee).
$$
我们要说明 $\operatorname{Th}_Z(V)\simeq P/H$。秩为零时，$P=Z$，$H$ 为空，右边便是 $Z_+$。以下设 $n\geq 1$。这时 $H$ 是 $P$ 的无穷远超平面。

为什么这里要取对偶？给定 $T\to Z$，记 $\mathcal E_T$ 为 $\mathcal E$ 在 $T$ 上的拉回。$P$ 的 $T$-点由商线
$$
[a:b]\colon\mathcal E_T^\vee\oplus\mathcal O_T\twoheadrightarrow L
$$
给出，其中 $L$ 是 $T$ 上的线丛。两个商映射给出同一个点，当且仅当它们的目标线丛之间有与这两个映射相容的同构。

方程 $b=0$ 切出 $H$。这个 $T$-点落在 $P\setminus H$ 中，当且仅当 $b\colon\mathcal O_T\to L$ 是同构。用 $b$ 把 $L$ 认作 $\mathcal O_T$ 后，只需给出
$$
b^{-1}a\colon\mathcal E_T^\vee\longrightarrow\mathcal O_T.
$$
由于 $\mathcal E_T$ 是有限局部自由层，这样的映射恰好对应于 $\mathcal E_T$ 的截面。于是 $P\setminus H$ 就是 $V$，零截面写作 $[0:1]$。

现在从 $P$ 中去掉零截面，记所得的开集为 $W$。它和 $V$ 一起覆盖 $P$，两者的交集就是 $V$ 中零截面的开补集 $V^\times$。

![射影丛 P 由向量丛 V 和零截面在 P 中的开补集 W 覆盖。两者的交集是零截面在 V 中的开补集。](#fig-6)

对两行取商，得到 $V/V^\times\simeq P/W$。要把商中的 $W$ 换成 $H$，只需把 $W$ 形变收缩到 $H$。

$T$-点 $[a:b]$ 落在 $W$ 中，当且仅当它处处避开零截面 $[0:1]$，即 $a$ 在 $T$ 的每个点的剩余域上都非零。由于 $L$ 是线丛，这等价于 $a\colon\mathcal E_T^\vee\to L$ 是满射。因此无论 $t$ 取何值，$[a:tb]$ 仍给出 $W$ 的点。由此得到同伦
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

### 实向量丛的 Thom 空间和单点紧化有什么关系？

设 $E\to B$ 是秩为 $n\geq 1$ 的实向量丛，在 $E$ 上取定度量。先对每条纤维作单点紧化，这样每条纤维都有自己的无穷远点。再把这些无穷远点认作同一个基点，便得到 $E$ 的 Thom 空间。

在实直线的例子里，闭区间 $[-1,1]$ 是一维闭单位圆盘，两个端点组成它的边界。在 $\mathbb R^n$ 中，同胚
$$
v\longmapsto\frac{v}{1+\lVert v\rVert}
$$
把整个空间映到开单位圆盘。把闭单位圆盘的边界球面压成一点，得到的就是 $\mathbb R^n$ 的单点紧化。

在每条纤维中取闭单位圆盘和边界球面，分别得到圆盘丛 $D(E)$ 和球面丛 $S(E)$。把所有纤维的无穷远点认作同一点，就相当于在 $D(E)$ 中把整个 $S(E)$ 压成一点。因此
$$
\operatorname{Th}(E)=D(E)/S(E).
$$
各纤维的原点仍然彼此不同，它们组成零截面。

记 $E^\times$ 为 $E$ 中零截面的补集。与实直线的情形一样，比较下图中的两行。

![上行是球面丛到圆盘丛的包含映射，下行是零截面的补集到总空间的包含映射。两个竖直的包含映射都是同伦等价。](#fig-2)

沿径向把每个非零向量缩放到单位长度，就把 $E^\times$ 形变收缩到 $S(E)$。而 $D(E)$ 和 $E$ 都能沿纤维收缩到同一个零截面。因此图中两个竖直的包含映射都是同伦等价，两行的同伦余纤维也就等价。

沿 $S(E)$ 给 $D(E)$ 接上一个锥，就得到上行的同伦余纤维。这相当于把每个圆盘的半径从 $1$ 增至 $2$，再把各纤维中半径为 $2$ 的球面一起压成一点。这一点就是锥顶。现在将所有半径减半，所得的空间就是 $D(E)/S(E)$。换用下行计算，便有
$$
\operatorname{Th}(E)\simeq\operatorname{cofib}(E^\times\hookrightarrow E).
$$
右边只用到总空间和零截面，无须选取度量。

## 书中用法

### G9RK

在平凡线丛 $\mathbb A^1_S\to S$ 中去掉零截面，得到 $\mathbb G_{m,S}$。射影直线的两张标准仿射图 $U$ 和 $W$ 分别是去掉 $\infty=[1:0]$ 和去掉 $0=[0:1]$ 所得的开集，两者相交于 $\mathbb G_{m,S}$。由这个开覆盖给出的推出方块可知，$U/\mathbb G_{m,S}\simeq\mathbb P^1_S/W$。又因为 $W$ 能收缩到 $\infty$，所以
$$
\operatorname{Th}_S(\mathbb A^1_S)=\mathbb A^1_S/\mathbb G_{m,S}\simeq(\mathbb P^1_S,\infty).
$$

# Thom space (motivic homotopy theory)

In motivic homotopy theory, we form the **Thom space** of a [[vector-bundle|vector bundle]] $V\to Z$ by collapsing the complement of its zero section in $V$ to a basepoint. We take this quotient up to homotopy.

Consider the real line as a topological vector bundle over a point. Its Thom space is the one-point compactification of the real line. Identify the real line with the open interval $(-1,1)$, taking the origin to the midpoint $0$. Gluing the endpoints of $[-1,1]$ together gives a circle. Their common image is the point at infinity, which we take as the basepoint.

![Both endpoints of the closed interval, −1 and 1, map to the point at infinity on the circle. The midpoint 0 maps to the point opposite infinity.](#fig-1)

The zero section is the origin. If we simply identify all nonzero real numbers, the quotient has just two points, the origin and the common image of the nonzero numbers. How do we recover the circle?

Taking the quotient up to homotopy means forming the homotopy cofiber of the inclusion $\mathbb R\setminus\{0\}\hookrightarrow\mathbb R$. To compute it, take the closed interval $[-1,1]$ in the real line and compare the two rows below.

![The top row shows the inclusion of the two endpoints in the closed interval. The bottom row shows the inclusion of the nonzero real numbers in the real line. Both vertical inclusions are homotopy equivalences.](#fig-endpoints)
*All four maps are inclusions. Here $-1$ and $1$ are finite points on the real line, one on each side of the origin.*

The negative half-line deformation retracts onto $-1$, the positive half-line onto $1$, and the real line onto the closed interval $[-1,1]$. Both vertical inclusions are therefore homotopy equivalences, so the two rows have equivalent homotopy cofibers.

To form the homotopy cofiber of the top row, attach a segment to each endpoint and glue the two free ends together. This again gives a circle, with the glued point as its basepoint. Thus
$$
\operatorname{cofib}\bigl(\mathbb R\setminus\{0\}\hookrightarrow\mathbb R\bigr)\simeq S^1.
$$
The same description works for a real vector bundle. Take the inclusion of the complement of the zero section into the total space and form its homotopy cofiber. For an algebraic vector bundle, we carry out the same construction in motivic spaces.

## Definition

Let $S$ be a quasi-compact, quasi-separated scheme and $Z$ a smooth $S$-scheme of finite presentation. For a vector bundle $p\colon V\to Z$ of finite rank with zero section $0_Z\colon Z\to V$, write
$$
V^\times=V\setminus 0_Z(Z),\qquad j\colon V^\times\hookrightarrow V.
$$

The subscript $+$ denotes the addition of a [[disjoint-basepoint|disjoint basepoint]]. The **Thom space** of $V$ is the following [[cofiber|cofiber]] in the category $\mathsf H_*(S)$ of [[pointed-motivic-space|pointed motivic spaces]].
$$
\operatorname{Th}_Z(V)\coloneqq V/V^\times=\operatorname{cofib}(j_+).
$$

Equivalently, form the following [[pushout|pushout]] in the category $\mathsf H(S)$ of unpointed motivic spaces.

![Map the complement of the zero section in V to the terminal object and take the pushout along the open immersion j. The result is the Thom space, with basepoint given by the bottom map.](#fig-3)

The bottom map $*\to\operatorname{Th}_Z(V)$ supplies the basepoint.

## Equivalent characterizations

What happens to the cofiber if we replace the inclusion $j\colon V^\times\hookrightarrow V$ by the projection $p\circ j\colon V^\times\to Z$? Adjoin disjoint basepoints to compare the maps.

![The top map is the inclusion and the bottom one is the projection to Z. The left map is the identity and the right map is the bundle projection. All four spaces have disjoint basepoints.](#fig-projection)

Since the map on the left is the identity, it suffices to examine the projection $p_+$ on the right. Consider fiberwise scalar multiplication on the entire bundle $V$,
$$
V\times_S\mathbb A^1_S\longrightarrow V,\qquad (v,t)\longmapsto tv.
$$

At $t=0$ each vector maps to the origin of its fiber, and at $t=1$ it stays fixed. This gives a homotopy from $0_Z\circ p$ to $\mathrm{id}_V$. Since $p\circ 0_Z=\mathrm{id}_Z$, the projection $p$ is inverse to the zero section in $\mathsf H(S)$. Adjoining disjoint basepoints preserves this equivalence. Composing $j_+$ with $p_+$ therefore leaves the cofiber unchanged, giving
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

Write $0=[0:1]$ and $\infty=[1:0]$ for the images of the zero section and the section at infinity. Consider the two affine charts
$$
U=\mathbb P^1_S\setminus\{\infty\},\qquad W=\mathbb P^1_S\setminus\{0\}.
$$

Their intersection is $\mathbb G_{m,S}$. The standard coordinates $x$ on $U$ and $y$ on $W$ satisfy $y=1/x$ on the intersection. By Zariski descent this cover gives a pushout square in $\mathsf H(S)$.

![The two affine charts U and W of the projective line intersect in the multiplicative group. Collapsing the intersection in U gives the same motivic space up to equivalence as collapsing W in the projective line.](#fig-4)

Taking quotients along the two rows gives the rightward equivalence below. The leftward map is induced by the inclusion $\{\infty\}\hookrightarrow W$. The point at infinity has coordinate $y=0$ on $W$, so scaling by $y\mapsto ty$ contracts $W$ to $\infty$. Thus the leftward map is also an equivalence.
$$
\mathbb A^1_S/\mathbb G_{m,S}
\xrightarrow{\sim}\mathbb P^1_S/W
\xleftarrow{\sim}(\mathbb P^1_S,\infty).
$$
Combining these equivalences gives
$$
\operatorname{Th}_S(\mathbb A^1_S)\simeq(\mathbb P^1_S,\infty).
$$
This is the [[tate-object|Tate object]] $\mathbb T_S$, or equivalently the [[motivic-sphere|motivic sphere]] $S^{2,1}$.

## Properties

**External direct sums.** Let $X$ and $Y$ be smooth $S$-schemes of finite presentation, and let $V\to X$ and $W\to Y$ be vector bundles. Take all products over $S$. Pull the bundles back to $X\times Y$ along the respective projections and take their direct sum. The resulting bundle $V\boxplus W$ is their external direct sum. Its Thom space is the [[smash-product|smash product]] of the two Thom spaces.
$$
\operatorname{Th}_{X\times Y}(V\boxplus W)\simeq\operatorname{Th}_X(V)\wedge\operatorname{Th}_Y(W).
$$

The total space of the external direct sum is $V\times W$. Its zero section is the locus where both components vanish. Away from the zero section, at least one component is nonzero, giving the following open cover.

![The complement of the zero section in the external direct sum is covered by the open sets where the first or the second component is nonzero. Both components are nonzero on the intersection.](#fig-5)

This is a union of open subschemes. A morphism $T\to V\times W$ factors through the union precisely when we can cover $T$ by open sets, each mapping into one of the two opens. Different sets in the cover may map into different opens.

Cartesian products in $\mathsf H(S)$ preserve colimits in each variable. We can therefore collapse the union of the two opens in $V\times W$ in two steps. First form the quotients $V/V^\times$ and $W/W^\times$. Then, in their product, collapse the locus where at least one coordinate is the basepoint. This gives precisely the smash product of the two quotients in $\mathsf H_*(S)$.

**Trivial bundles.** The external direct sum of $n$ copies of the trivial line bundle on $S$ is the trivial bundle of rank $n$ on $S$. Taking its external direct sum with the zero bundle on $Z$ changes the base to $Z$ and introduces a factor of $Z_+$ in the Thom space. Thus
$$
\operatorname{Th}_Z(\mathbb A^n_Z)\simeq Z_+\wedge\mathbb T_S^{\wedge n}\simeq Z_+\wedge S^{2n,n}.
$$
For $n=0$ the zeroth smash power is the unit $S_+$.

## Connections

**Homotopy purity.** The zero section $Z\hookrightarrow V$ in the definition is a closed immersion. More generally, for a closed immersion $Z\hookrightarrow X$ between smooth $S$-schemes of finite presentation, we can collapse the complement of $Z$ in $X$ to a point. The [[homotopy-purity|homotopy purity theorem]] gives a canonical equivalence
$$
X/(X\setminus Z)\simeq\operatorname{Th}_Z(N_{Z/X}),
$$
where $N_{Z/X}$ is the [[normal-bundle|normal bundle]] of $Z$ in $X$.

**Line bundles on the projective line.** Must two line bundles on the same scheme have equivalent Thom spaces? Compare the trivial line bundle on the projective line with $\mathcal O(1)$.

Take the line $H=\{x_2=0\}$ in $\mathbb P^2_S$. Restricting its ideal sheaf $\mathcal I_H\simeq\mathcal O_{\mathbb P^2_S}(-1)$ to $H$ gives the conormal bundle $\mathcal I_H/\mathcal I_H^2\simeq\mathcal O_H(-1)$. Dualizing gives the normal bundle $\mathcal O_H(1)$.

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

For the trivial line bundle we added a point at infinity to the affine line. For a vector bundle $V\to Z$ of rank $n\geq 1$, we can add a hyperplane of dimension $n-1$ at infinity to each fiber.

Let $\mathcal E$ be the sheaf of sections of $V$. We use the quotient convention, so $\mathbb P_Z(\mathcal F)$ parametrizes locally free quotients of $\mathcal F$ of rank one. Set
$$
P=\mathbb P_Z(\mathcal E^\vee\oplus\mathcal O_Z),\qquad H=\mathbb P_Z(\mathcal E^\vee).
$$
We claim that $\operatorname{Th}_Z(V)\simeq P/H$. In rank zero, $P=Z$ and $H$ is empty, so the quotient is $Z_+$. Now suppose $n\geq 1$. Then $H$ is the hyperplane at infinity in $P$.

Why use the dual here? Given $T\to Z$, write $\mathcal E_T$ for the pullback of $\mathcal E$ to $T$. A $T$-point of $P$ is represented by a line quotient
$$
[a:b]\colon\mathcal E_T^\vee\oplus\mathcal O_T\twoheadrightarrow L,
$$
where $L$ is a line bundle on $T$. Two quotients represent the same point precisely when an isomorphism between their target line bundles identifies the quotient maps.

The equation $b=0$ cuts out $H$. The $T$-point lies in $P\setminus H$ precisely when $b\colon\mathcal O_T\to L$ is an isomorphism. Once we use $b$ to identify $L$ with $\mathcal O_T$, the remaining datum is a map
$$
b^{-1}a\colon\mathcal E_T^\vee\longrightarrow\mathcal O_T.
$$
Since $\mathcal E_T$ is finite locally free, such maps correspond precisely to sections of $\mathcal E_T$. Thus $P\setminus H$ identifies with $V$, with zero section $[0:1]$.

Now remove the zero section from $P$ and call the resulting open subset $W$. The opens $W$ and $V$ cover $P$, and their intersection is the complement $V^\times$ of the zero section in $V$.

![The vector bundle V and the complement W of its zero section in the projective bundle P cover P. Their intersection is the complement of the zero section in V.](#fig-6)

Taking quotients along the two rows gives $V/V^\times\simeq P/W$. To replace $W$ by $H$ in the quotient, it suffices to exhibit a deformation retraction of $W$ onto $H$.

A $T$-point $[a:b]$ lies in $W$ precisely when it avoids the zero section $[0:1]$ everywhere. In other words, $a$ must be nonzero over the residue field of every point of $T$. Since $L$ is a line bundle, this is equivalent to surjectivity of $a\colon\mathcal E_T^\vee\to L$. Thus $[a:tb]$ stays in $W$ for every $t$, giving a homotopy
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

### How does the Thom space of a real vector bundle relate to one-point compactification?

Let $E\to B$ be a real vector bundle of rank $n\geq 1$ with a metric. First take the one-point compactification of each fiber. Each fiber now has its own point at infinity. Identifying all these points with a single basepoint gives the Thom space of $E$.

In the example of the real line, the closed interval $[-1,1]$ is the closed unit disk in dimension one, with the two endpoints as its boundary. In $\mathbb R^n$ the homeomorphism
$$
v\longmapsto\frac{v}{1+\lVert v\rVert}
$$
identifies the whole space with the open unit disk. Collapsing the boundary sphere of the closed unit disk to a point gives the one-point compactification of $\mathbb R^n$.

The closed unit disks in the fibers form the disk bundle $D(E)$, and their boundaries form the sphere bundle $S(E)$. Identifying all the points at infinity amounts to collapsing the entire sphere bundle $S(E)$ to a single point in $D(E)$. Thus
$$
\operatorname{Th}(E)=D(E)/S(E).
$$
The origins of the fibers remain distinct and form the zero section.

Write $E^\times$ for the complement of the zero section in $E$. As for the real line, compare the two rows below.

![The top row shows the inclusion of the sphere bundle in the disk bundle. The bottom row shows the inclusion of the complement of the zero section in the total space. Both vertical inclusions are homotopy equivalences.](#fig-2)

Rescaling each nonzero vector radially to unit length gives a deformation retraction of $E^\times$ onto $S(E)$. Scaling the fibers contracts both $D(E)$ and $E$ onto the same zero section. Thus the vertical inclusions are homotopy equivalences, and the two rows have equivalent homotopy cofibers.

To form the homotopy cofiber of the top row, attach a cone on $S(E)$ to $D(E)$. Geometrically, extend the radius of each disk from $1$ to $2$, then collapse all the spheres of radius $2$ to a single point, the cone vertex. Halving all radii gives $D(E)/S(E)$. The bottom row therefore gives
$$
\operatorname{Th}(E)\simeq\operatorname{cofib}(E^\times\hookrightarrow E).
$$
The right-hand side uses only the total space and the zero section, with no choice of metric.

## Uses in the book

### G9RK

Removing the zero section from the trivial line bundle $\mathbb A^1_S\to S$ leaves $\mathbb G_{m,S}$. The standard affine charts $U$ and $W$ of the projective line omit $\infty=[1:0]$ and $0=[0:1]$, respectively, and intersect in $\mathbb G_{m,S}$. The pushout square for this cover gives $U/\mathbb G_{m,S}\simeq\mathbb P^1_S/W$. Since $W$ contracts to $\infty$, we obtain
$$
\operatorname{Th}_S(\mathbb A^1_S)=\mathbb A^1_S/\mathbb G_{m,S}\simeq(\mathbb P^1_S,\infty).
$$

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

```tikz fig-endpoints
\begin{tikzcd}[column sep=3.4em,row sep=2.25em]
{\{-1,1\}} \arrow[r,hook] \arrow[d,hook,"\sim"'] & {[-1,1]} \arrow[d,hook,"\sim"] \\
\mathbb R\setminus\{0\} \arrow[r,hook] & \mathbb R
\end{tikzcd}
```

```tikz fig-projection
\begin{tikzcd}[column sep=4.4em,row sep=2.8em]
(V^\times)_+ \arrow[r,hook,"j_+"] \arrow[d,equal]& V_+ \arrow[d,"p_+","\sim"']\\
(V^\times)_+ \arrow[r,"(p\circ j)_+"'] & Z_+
\end{tikzcd}
```
