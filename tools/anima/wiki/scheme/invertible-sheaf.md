+++
order = 107
catalog_order = 427
related = ["vector-bundle", "picard-group", "cartier-divisor", "tautological-line-bundle", "finite-locally-free-module", "torsor", "line-over-a-ring", "multiplicative-group", "formal-group-law"]
tags = ["GXGF", "GHUX", "GQ2N", "G5NB", "GWAQ"]
keywords = ["代数线丛", "可逆函数的范畴化", "algebraic line bundle", "categorification of invertible functions"]

[[references]]
author = "The Stacks Project Authors"
title = "Invertible modules"
url = "https://stacks.math.columbia.edu/tag/0B8M"
lang = "en"
locators = [{ locator = "Lemma 17.25.4" }]

[[references]]
author = "The Stacks Project Authors"
title = "First cohomology and invertible sheaves"
url = "https://stacks.math.columbia.edu/tag/09NU"
lang = "en"
locators = [{ locator = "Lemma 20.6.1" }]

[[references]]
author = "Allen Hatcher"
title = "Vector Bundles & K-Theory"
url = "https://pi.math.cornell.edu/~hatcher/VBKT/VB.pdf"
lang = "en"
locators = [{ locator = "Example 1.10", page = 27 }, { locator = "Corollary 2.3", page = 45 }]

[[references]]
author = "Matthew Ando, Andrew J. Blumberg, David Gepner, Michael J. Hopkins and Charles Rezk"
title = "An ∞-categorical approach to R-line bundles, R-module Thom spectra, and twisted R-homology"
url = "https://arxiv.org/pdf/1403.4325"
lang = "en"
locators = [{ locator = "Definition 2.16", page = 11 }, { locator = "Theorem 2.24", page = 13 }]
+++

# 线丛与可逆层

给定概形 $X$ 的一个 $R$-点 $x$，可逆函数 $u$ 在 $x$ 处的值是可逆元 $u(x)\in R^\times$。线丛 $L$ 在同一点给出一条 $R$ 上的线 $L(x)$。

可逆函数可以相乘，线丛可以作张量积。把线丛和它们之间的同构放在一起，就得到一个群胚。张量积的单位是平凡线丛，每条线丛的对偶都是它的张量逆。在平凡线丛上，乘以可逆函数就给出一个自同构。每个自同构都可以这样得到，复合对应于函数的乘法。在这个意义下，我们可以把线丛看作**可逆函数的范畴化**。

平凡线丛的截面就是函数。一般线丛的截面在局部选定基后，也能用函数表示。这些截面连同限制映射组成的层，就是与线丛对应的可逆层。

## 定义

::: definition [线丛] {#def-line-bundle}
设 $X$ 是概形，$L$ 是 $X$ 上的[[quasi-coherent-module|拟凝聚模]]。若对每个交换环 $R$ 和每个 $x\in X(R)$，$L(x)$ 都是 $R$ 上的线，就称 $L$ 为 $X$ 上的**线丛**。

对环同态 $R\to S$，记 $x_S$ 为 $x$ 诱导的 $S$-点。拟凝聚模的结构给出同构
$$
L(x)\otimes_R S\xrightarrow{\sim}L(x_S),
$$
这些同构与恒等映射和环同态的复合相容。
:::

::: definition [可逆层] {#def-invertible-sheaf}
设 $(X,\mathcal O_X)$ 是赋环空间，$\mathcal L$ 是 $\mathcal O_X$-模。若存在 $\mathcal O_X$-模 $\mathcal M$ 使得
$$
\mathcal L\otimes_{\mathcal O_X}\mathcal M\simeq\mathcal O_X,
$$
就称 $\mathcal L$ 为**可逆层**。
:::

## 等价刻画

在概形 $X$ 上，$\mathcal O_X$-模 $\mathcal L$ 可逆当且仅当它是秩一的[[finite-locally-free-module|有限局部自由模]]。换句话说，可以取开覆盖 $\{U_i\}$ 使得
$$
\mathcal L|_{U_i}\simeq\mathcal O_{U_i}.
$$

先设 $\mathcal L$ 局部自由秩一，记它的对偶层为 $\mathcal L^\vee=\underline{\operatorname{Hom}}_{\mathcal O_X}(\mathcal L,\mathcal O_X)$。求值映射
$$
\mathcal L\otimes_{\mathcal O_X}\mathcal L^\vee
\xrightarrow{\ \mathrm{ev}\ }\mathcal O_X
$$
在每个 $U_i$ 上都是同构，因而在 $X$ 上也是同构。

反过来，设有定义中的同构。对任意一点 $p$，在茎上把 $1$ 的原像写成有限和 $\sum_i e_i\otimes m_i$。各项的像之和是 $1$，所以在局部环 $\mathcal O_{X,p}$ 中至少有一项的像可逆。在 $p$ 的一个邻域上取截面 $e,m$ 代表这一项的两个因子，再缩小邻域，使 $e\otimes m$ 的像在其上可逆。

在这个邻域的每个茎上，两个模互为张量逆，因而都是局部环上的秩一自由模。选基后，$e,m$ 的系数之积可逆，故两个系数都可逆。于是 $e$ 在每个茎上都是基，也就给出了这个邻域上的基。

**从截面到全空间.** 在每个仿射开集 $\operatorname{Spec}A$ 上，线丛给出一条[[line-over-a-ring|环上的线]]，即秩一有限投射 $A$-模，因而局部有基。这些模的关联层黏合成 $X$ 上的可逆层。反过来，把可逆层 $\mathcal L$ 沿 $x\colon\operatorname{Spec}R\to X$ 拉回，取整体截面就得到 $R$ 上的线 $L(x)$。这两种构造在每个仿射开集上互逆。

要使全空间中位于 $x$ 上方的 $R$-点恰好对应于 $L(x)$ 的元素，取
$$
\mathbf V(L)=
\operatorname{Spec}_X\!\bigl(\operatorname{Sym}(\mathcal L^\vee)\bigr).
$$
这样的点由线性映射 $L(x)^\vee\to R$ 给出，而 $L(x)$ 自然同构于它的双对偶。局部选基后，$\mathbf V(L)$ 就是底上的仿射直线，其截面层正是 $\mathcal L$。

## 例子

**射影直线.** 设 $k$ 为域，$R$ 为 $k$-代数。[[projective-line|射影直线]] $\mathbb P^1_k$ 的 $R$-点给出一条[[quotient-line|商线]] $R^2\twoheadrightarrow Q$。[[tautological-line-bundle|重言线丛]] $\mathcal O(1)$ 在这一点的值就是 $Q$。两个标准基向量的像随点变化，给出两个整体截面 $s_0,s_1$。标准开集 $U_i$ 由 $s_i$ 成为基这一条件给出。在交集上令 $t=s_1/s_0$，于是
$$
s_1=t s_0,\qquad s_1^\vee=t^{-1}s_0^\vee.
$$
第二式给出了对偶线丛 $\mathcal O(-1)$ 的换基公式。一般地，按 $e_1=t^n e_0$ 黏合两条平凡线丛，就得到 [[serre-twist|Serre 扭曲]] $\mathcal O(n)$。两张坐标卡都是仿射直线，其上的可逆函数都是非零常数。因此换基不能改变指数 $n$。只有 $n=0$ 时这条线丛才平凡。

**锥面.** 局部有基的条件可以只在一个点失效。设 $k$ 是域，令
$$
A=k[x,y,z]/(xy-z^2),\quad X=\operatorname{Spec}A.
$$
考虑直线 $x=z=0$ 的理想 $I=(x,z)$。在 $D(x)$ 上，$I$ 以 $1$ 为基。在 $D(y)$ 上，$x=z^2/y$，故 $I$ 由 $z$ 生成。又因 $A_y=k[y,y^{-1},z]$，$z$ 是非零因子，故它是基。这两片覆盖了锥顶以外的部分。

在锥顶 $\mathfrak m=(x,y,z)$ 处，$x,z$ 在 $I/\mathfrak m I$ 中的像线性无关，因为 $\mathfrak m I$ 中没有非零一次式。因此这里需要两个生成元，理想层不可逆。这条直线也就不是 $X$ 上的[[effective-cartier-divisor|有效 Cartier 除子]]。

## 性质

**平凡线丛的自同构.** $\mathcal O_X$ 的模自同态由截面 $1$ 的像决定。若 $1$ 映到 $u$，这个自同态就是乘以 $u$，记作 $m_u$。它是自同构当且仅当 $u$ 可逆。由 $m_u\circ m_v=m_{uv}$ 得到群同构
$$
\Gamma(X,\mathcal O_X^\times)\xrightarrow{\sim}
\operatorname{Aut}_{\mathcal O_X}(\mathcal O_X).
$$

**换基与黏合.** 在开覆盖 $\{U_i\}$ 的各片上为 $\mathcal L$ 选基 $e_i$。限制到 $U=U_i\cap U_j$ 后，两个基只相差一个可逆函数 $g_{ij}$。记 $\varphi_i(a)=ae_i$。

![交集上先乘以 g_ij 再用第 i 个基写截面，与直接用第 j 个基写截面相同。](#fig-frame)
*沿图中两条路径计算 $1$ 的像，得到 $e_j=g_{ij}e_i$。*

在三重交叠上，把 $e_k$ 先用 $e_j$ 表示，再改用 $e_i$ 表示，就得到[[cocycle-condition|上闭链条件]]
$$
g_{ik}=g_{ij}g_{jk}.
$$
反过来，这个条件保证可以按 $g_{ij}$ 黏合各片上的平凡线丛。若把基改为 $e_i'=u_i e_i$，转移函数就变为 $g'_{ij}=u_jg_{ij}u_i^{-1}$。

允许加细覆盖后，按这样的换基关系给上闭链分类，得到 $H^1(X,\mathcal O_X^\times)$。两条线丛作张量积时，转移函数逐项相乘。因此线丛同构类组成的 [[picard-group|Picard 群]]满足
$$
\operatorname{Pic}(X)\simeq H^1(X,\mathcal O_X^\times).
$$

## 关联

从全空间中去掉零截面，得到[[multiplicative-group|乘法群]] $\mathbb G_m$ 的[[torsor|挠子]]。它在 $x\in X(R)$ 上的点是 $L(x)$ 的基。例如在平凡线丛上，$2\in\mathbb Z$ 非零，却不能作 $\mathbb Z$ 的基。要落在零截面的开补集里，坐标必须可逆。

对[[vector-bundle|向量丛]] $\mathcal E$ 作射影化，$\pi\colon\mathbb P(\mathcal E)\to X$ 上的万有商线是 $\pi^*\mathcal E\twoheadrightarrow\mathcal O(1)$。

有效 Cartier 除子 $D$ 的理想层是 $\mathcal O_X(-D)$，对偶为 $\mathcal O_X(D)$。

## 补充

### 锥顶处的延拓

理想层在锥顶不可逆。去掉锥顶后得到的线丛能否以别的方式延拓？令 $B=k[x,y]$。作为 $B$-模，有
$$
A=B\oplus zB,\qquad I=xB\oplus zB.
$$
因为 $B_x\cap B_y=B$ 在 $B_{xy}$ 中成立，逐项取交便得
$$
A_x\cap A_y=A,\qquad I_x\cap I_y=I.
$$
两式左边分别是去掉锥顶后的函数和理想层的截面。再对任意 $f\notin\mathfrak m$ 作局部化，等式仍成立，因为局部化保持核，而取交就是取两次限制之差的核。

若能延拓成线丛，就能在锥顶的某个主开邻域 $D(f)$ 上选基。去掉锥顶后，这个基把两种截面模认作同一个模。由上面的计算便有 $I_f\simeq A_f$，与锥顶处需要两个生成元矛盾。

### 复射影直线与定向

取 $k=\mathbb C$。把 $\mathbb{CP}^1$ 看作球面 $S^2$。当 $t$ 沿赤道 $|t|=1$ 逆时针走一圈时，$\mathcal O(-1)$ 的转移函数 $t^{-1}$ 的环绕数为 $-1$。在[[bott-periodicity-topology|复拓扑 K-理论]]中，$[\mathcal O(-1)]$ 和平凡复线丛的类 $1$ 限制到基点后相同。它们的差 $[\mathcal O(-1)]-1$ 生成限制映射的核，即约化复 K-理论群 $\widetilde K^0(S^2)\simeq\mathbb Z$。

把这个差看作虚秩为零的[[virtual-vector-bundle|虚向量丛]] $V$。对这样的虚丛，稳定 $J$-同态给出球谱的[[local-system|局部系]]。沿球谱到交换环谱 $E$ 的单位映射作纯量扩张，就得到每根纤维都等价于 $E$ 的 $E$-模局部系。给这个局部系选定一个到常值局部系 $E$ 的等价，就是给 $V$ 选定一个 $E$-定向。

# line bundle and invertible sheaf

At a point $x\in X(R)$ of a scheme $X$, an invertible function $u$ takes a value $u(x)\in R^\times$. A line bundle $L$ assigns to the same point a line $L(x)$ over $R$.

We multiply invertible functions and take tensor products of line bundles. Line bundles and their isomorphisms form a groupoid. The trivial line bundle is the unit for the tensor product, and the dual of each line bundle is its tensor inverse. Every automorphism of the trivial line bundle is multiplication by a unique invertible function. Composition corresponds to multiplication of functions. In this sense, line bundles give a **categorification of invertible functions**.

Sections of the trivial line bundle are functions. Once we choose a local basis for a line bundle, we can write its sections locally as functions too. The sheaf of sections is the corresponding invertible sheaf.

## Definition

::: definition [Line bundle] {#def-line-bundle}
A **line bundle** on a scheme $X$ is a [[quasi-coherent-module|quasi-coherent module]] $L$ such that $L(x)$ is a line over $R$ for every commutative ring $R$ and every $x\in X(R)$.

For a ring map $R\to S$, write $x_S$ for the induced point in $X(S)$. The quasi-coherent structure supplies isomorphisms
$$
L(x)\otimes_R S\xrightarrow{\sim}L(x_S)
$$
compatible with identities and composition of ring maps.
:::

::: definition [Invertible sheaf] {#def-invertible-sheaf}
On a ringed space $(X,\mathcal O_X)$, an $\mathcal O_X$-module $\mathcal L$ is an **invertible sheaf** if there exists an $\mathcal O_X$-module $\mathcal M$ such that
$$
\mathcal L\otimes_{\mathcal O_X}\mathcal M\simeq\mathcal O_X.
$$
:::

## Equivalent characterizations

On a scheme $X$, an $\mathcal O_X$-module $\mathcal L$ is invertible if and only if it is [[finite-locally-free-module|finite locally free]] of rank one. In other words, there is an open cover $\{U_i\}$ on which
$$
\mathcal L|_{U_i}\simeq\mathcal O_{U_i}.
$$

Given such local bases, consider the dual sheaf $\mathcal L^\vee=\underline{\operatorname{Hom}}_{\mathcal O_X}(\mathcal L,\mathcal O_X)$. Evaluation
$$
\mathcal L\otimes_{\mathcal O_X}\mathcal L^\vee
\xrightarrow{\ \mathrm{ev}\ }\mathcal O_X
$$
is an isomorphism on each $U_i$ and hence on $X$.

Conversely, suppose we have the isomorphism in the definition of an invertible sheaf. At any point $p$, write the preimage of $1$ on stalks as a finite sum $\sum_i e_i\otimes m_i$. The images of the summands add up to $1$ in the local ring $\mathcal O_{X,p}$, so at least one is a unit. Represent the two factors of this summand by sections $e,m$ on a neighborhood of $p$. Shrink the neighborhood so that the image of $e\otimes m$ is a unit throughout.

At each stalk in this neighborhood the two modules are tensor inverses, so each is free of rank one over the local ring. In any choice of bases, the product of the coordinates of $e$ and $m$ is a unit. Both coordinates are therefore units. Thus $e$ is a basis at each stalk and hence on the whole neighborhood.

**From sections to the total space.** On each affine open $\operatorname{Spec}A$, a line bundle gives a [[line-over-a-ring|line over the coordinate ring]], that is, a finitely generated projective $A$-module of rank one, so local bases exist. The associated sheaves glue to an invertible sheaf on $X$. Conversely, pull an invertible sheaf $\mathcal L$ back along $x\colon\operatorname{Spec}R\to X$ and take global sections to obtain the line $L(x)$ over $R$. The constructions are inverse to each other on every affine open.

We want the points of the total space over $x$ to correspond to elements of $L(x)$. Take
$$
\mathbf V(L)=
\operatorname{Spec}_X\!\bigl(\operatorname{Sym}(\mathcal L^\vee)\bigr).
$$
A point over $x$ specifies a linear map $L(x)^\vee\to R$, and $L(x)$ is canonically isomorphic to its double dual. A local basis identifies $\mathbf V(L)$ with the affine line over the given open. Its sheaf of sections is $\mathcal L$.

## Examples

**The projective line.** Let $k$ be a field. A point of the [[projective-line|projective line]] $\mathbb P^1_k$ over a $k$-algebra $R$ specifies a [[quotient-line|quotient line]] $R^2\twoheadrightarrow Q$. The [[tautological-line-bundle|tautological line bundle]] $\mathcal O(1)$ assigns $Q$ to this point. As the point varies, the images of the two standard basis vectors define global sections $s_0,s_1$. The standard open $U_i$ is the locus where $s_i$ is a basis. On the overlap put $t=s_1/s_0$. Then
$$
s_1=t s_0,\qquad s_1^\vee=t^{-1}s_0^\vee.
$$
The second formula gives the change of basis for the dual bundle $\mathcal O(-1)$. More generally, gluing two trivial line bundles by $e_1=t^n e_0$ gives the [[serre-twist|Serre twist]] $\mathcal O(n)$. Both charts are affine lines, so their only units are nonzero constants. No change of basis on the charts can alter the exponent $n$. Hence the bundle is trivial exactly when $n=0$.

**A quadric cone.** A sheaf can fail to have a local basis at just one point. For a field $k$, set
$$
A=k[x,y,z]/(xy-z^2),\quad X=\operatorname{Spec}A.
$$
The ideal $I=(x,z)$ of the line $x=z=0$ has basis $1$ on $D(x)$. On $D(y)$ we have $x=z^2/y$, so $z$ generates the ideal. It is a basis since $z$ is a nonzerodivisor in $A_y=k[y,y^{-1},z]$. These opens cover the complement of the vertex.

At the vertex $\mathfrak m=(x,y,z)$ the images of $x,z$ in $I/\mathfrak m I$ are linearly independent since $\mathfrak m I$ has no nonzero linear forms. The ideal needs two generators here, so the ideal sheaf is not invertible. In particular, the line is not an [[effective-cartier-divisor|effective Cartier divisor]] on $X$.

## Properties

**Automorphisms of the trivial line bundle.** An endomorphism of $\mathcal O_X$ as a module is determined by the image of the section $1$. If this image is $u$, the endomorphism is multiplication by $u$, denoted $m_u$. It is an automorphism exactly when $u$ is a unit. Since $m_u\circ m_v=m_{uv}$, we obtain an isomorphism of groups
$$
\Gamma(X,\mathcal O_X^\times)\xrightarrow{\sim}
\operatorname{Aut}_{\mathcal O_X}(\mathcal O_X).
$$

**Change of basis and gluing.** Choose a basis $e_i$ for $\mathcal L$ on each member of a trivializing cover $\{U_i\}$. On $U=U_i\cap U_j$ the two bases differ by a unit $g_{ij}$. Write $\varphi_i(a)=ae_i$.

![Multiplying by g_ij and using the ith basis gives the same section as using the jth basis directly.](#fig-frame)
*Following $1$ along the two paths gives $e_j=g_{ij}e_i$.*

On a triple overlap, express $e_k$ first in terms of $e_j$ and then in terms of $e_i$. This gives the [[cocycle-condition|cocycle condition]]
$$
g_{ik}=g_{ij}g_{jk}.
$$
Conversely, this condition lets us glue the trivial line bundles on the opens using the functions $g_{ij}$. Replacing the bases by $e_i'=u_i e_i$ changes the transition functions to $g'_{ij}=u_jg_{ij}u_i^{-1}$.

Taking cocycles modulo these changes of basis and allowing refinements of the cover gives $H^1(X,\mathcal O_X^\times)$. Tensoring line bundles multiplies their transition functions, so the [[picard-group|Picard group]] of isomorphism classes of line bundles satisfies
$$
\operatorname{Pic}(X)\simeq H^1(X,\mathcal O_X^\times).
$$

## Connections

Removing the zero section from the total space gives a [[torsor]] under the [[multiplicative-group|multiplicative group]] $\mathbb G_m$. Its points over $x\in X(R)$ are the bases of $L(x)$. For instance, $2$ is nonzero in $\mathbb Z$ but is not a basis of the trivial line over $\mathbb Z$. To land in the open complement of the zero section, the coordinate must be a unit.

For a [[vector-bundle|vector bundle]] $\mathcal E$, its projectivization $\pi\colon\mathbb P(\mathcal E)\to X$ carries the universal quotient line $\pi^*\mathcal E\twoheadrightarrow\mathcal O(1)$.

The ideal sheaf of an effective Cartier divisor $D$ is $\mathcal O_X(-D)$. Its dual is $\mathcal O_X(D)$.

## Supplements

### Extending across the vertex

The ideal sheaf fails to be invertible at the vertex. Could the line bundle on the punctured cone extend in some other way? Put $B=k[x,y]$. As modules over $B$ we have
$$
A=B\oplus zB,\qquad I=xB\oplus zB.
$$
Since $B_x\cap B_y=B$ inside $B_{xy}$, we can intersect summand by summand to get
$$
A_x\cap A_y=A,\qquad I_x\cap I_y=I.
$$
The left sides are the functions and the sections of the ideal sheaf on the punctured cone, respectively. Both identities persist after localization at any $f\notin\mathfrak m$. Indeed, each intersection is the kernel of the difference of two restriction maps, and localization preserves kernels.

An extension to a line bundle would admit a basis on some principal open $D(f)$ containing the vertex. On deleting the vertex, this basis would identify the two modules of sections. The calculation gives $I_f\simeq A_f$, contradicting the need for two generators at the vertex.

### The complex projective line and orientations

Take $k=\mathbb C$. As $t$ goes counterclockwise around the equator $|t|=1$ of $\mathbb{CP}^1\simeq S^2$, the transition function $t^{-1}$ of $\mathcal O(-1)$ has winding number $-1$. In [[bott-periodicity-topology|complex topological K-theory]], $[\mathcal O(-1)]$ and the class $1$ of the trivial complex line bundle agree on restriction to the basepoint. Their difference $[\mathcal O(-1)]-1$ generates the kernel of restriction, the reduced group $\widetilde K^0(S^2)\simeq\mathbb Z$.

Regard this difference as a [[virtual-vector-bundle|virtual vector bundle]] $V$ of rank zero. For such a bundle, the stable $J$-homomorphism gives a [[local-system|local system]] of sphere spectra. Extending scalars along the unit of a commutative ring spectrum $E$ gives a local system of $E$-modules with all fibers equivalent to $E$. An $E$-orientation of $V$ is a choice of equivalence from this local system to the constant one with value $E$.

# 图源 / Figure sources

```tikz fig-frame
\begin{tikzcd}[column sep=4.1em,row sep=2.8em]
\mathcal O_U\arrow[r,"{\times g_{ij}}",draw=teal!65!black,text=teal!65!black]\arrow[dr,"{\varphi_j}"'] &\mathcal O_U\arrow[d,"{\varphi_i}"]\\
& \mathcal L|_U
\end{tikzcd}
```
