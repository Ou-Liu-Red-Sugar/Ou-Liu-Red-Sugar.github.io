+++
order = 5
catalog_order = 347
related = ["extension-of-scalars", "ring-action", "pushout", "scheme-fiber", "derived-tensor-product"]
tags = ["GAN5", "G3UZ"]
+++

# 张量积（模）

借助张量积，可以把双线性映射分解为典范双线性映射和线性映射的复合。取域 $k$ 上的两个列向量 $u,v\in k^2$，把它们的坐标两两相乘，排成矩阵
$$
uv^{\mathsf T}=\begin{pmatrix}u_1v_1&u_1v_2\\u_2v_1&u_2v_2\end{pmatrix}.
$$
设 $e_1,e_2$ 是标准基。对任意双线性型 $b$，分别按两个变元展开，得到
$$
b(u,v)=\sum_{i,j=1}^2 b(e_i,e_j)\,u_i v_j.
$$
右边是四个矩阵元的线性组合。因此算 $b(u,v)$ 时，可以先作矩阵 $uv^{\mathsf T}$，再对矩阵作用一个线性函数。

即使 $b$ 取值于向量空间，同一个展开式仍然适用，只是 $b(e_i,e_j)$ 也成了向量。要把这个做法用于没有基的模，怎样找到能代替矩阵空间的模？

## 定义

设 $R$ 是交换环，$M,N$ 是 $R$-模。它们的**张量积**是 $R$-模 $M\otimes_R N$，连同满足下述泛性质的 $R$-双线性映射
$$
\tau\colon M\times N\longrightarrow M\otimes_R N,\qquad(m,n)\longmapsto m\otimes n.
$$
对任意 $R$-模 $P$ 和 $R$-双线性映射 $b\colon M\times N\to P$，存在唯一的 $R$-线性映射 $\widetilde b$ 使下图交换。

![双线性映射 b 经由张量积唯一分解为典范双线性映射和线性映射的复合。](#fig-1)
*图中 $\tau$ 和 $b$ 是双线性映射。虚线所示的线性映射由 $\widetilde b(m\otimes n)=b(m,n)$ 唯一确定。*

形如 $m\otimes n$ 的元素称为**纯张量**。

## 例子

**矩阵与纯张量.** 设 $V=k^2$，取标准基 $e_1,e_2$。矩阵 $e_i e_j^{\mathsf T}$ 恰好是各个矩阵单位，构成矩阵空间的一组基。因此把 $e_i e_j^{\mathsf T}$ 送到 $b(e_i,e_j)$ 就唯一确定了所需的线性映射。这说明
$$
V\otimes_k V\cong\operatorname{Mat}_{2\times 2}(k),\qquad u\otimes v\longmapsto uv^{\mathsf T}.
$$
纯张量对应的矩阵秩至多为 $1$。而 $e_1\otimes e_1+e_2\otimes e_2$ 对应单位矩阵，秩为 $2$。可见两个纯张量的和未必是纯张量。

**有限循环群.** 张量积 $(\mathbb Z/4)\otimes_{\mathbb Z}(\mathbb Z/6)$ 由 $e=\bar 1\otimes\bar 1$ 生成。由 $4e=6e=0$ 得 $2e=0$。$e$ 本身会不会就是零？双线性映射 $(\bar a,\bar b)\mapsto ab\bmod 2$ 诱导的同态把 $e$ 送到 $\mathbb Z/2$ 中的非零元，所以 $e$ 的阶恰为 $2$。一般地，若 $m,n\ge1$，取 $d=\gcd(m,n)$，由 Bézout 等式知 $d$ 消去相应的生成元。把乘积模 $d$ 就得到同构
$$
(\mathbb Z/m)\otimes_{\mathbb Z}(\mathbb Z/n)\xrightarrow{\sim}\mathbb Z/d,\qquad\bar a\otimes\bar b\mapsto ab\bmod d.
$$

**可除群与挠群的张量积.** 设 $G$ 是可除交换群，$T$ 是挠交换群。给定 $g\otimes t\in G\otimes_{\mathbb Z}T$，先取正整数 $n$ 使 $nt=0$，再取 $h\in G$ 使 $nh=g$。于是
$$
g\otimes t=(nh)\otimes t=h\otimes(nt)=0.
$$
纯张量生成整个张量积，故 $G\otimes_{\mathbb Z}T=0$。例如 $\mathbb Q\otimes_{\mathbb Z}(\mathbb Z/n)=0$。

## 性质

**构造.** 从以 $M\times N$ 为基的自由 $R$-模出发，记基向量为 $[m,n]$。取商，使 $[m,n]$ 对两个变元分别可加，并满足
$$
[rm,n]=r[m,n]=[m,rn]\qquad(r\in R).
$$
规定 $[m,n]\mapsto b(m,n)$ 就得到自由模上的线性映射。它能经由商模分解，恰好要求 $b$ 双线性。因此商模满足定义中的泛性质，$[m,n]$ 的像就是 $m\otimes n$。由上式可把系数移到第一个因子里，故每个张量都是有限个纯张量的和。

**对称幺半结构.** 张量积使 $\mathsf{Mod}_R$ 成为[[symmetric-monoidal-category|对称幺半范畴]]。幺半单位是 $R$，交换同构由 $m\otimes n\mapsto n\otimes m$ 给出。

**张量积与 Hom 的伴随.** 固定 $m$ 后，$n\mapsto b(m,n)$ 是从 $N$ 到 $P$ 的线性映射。它又线性地依赖于 $m$。因此从 $M\times N$ 到 $P$ 的双线性映射有两种等价的写法，
$$
\begin{aligned}\operatorname{Hom}_R(M\otimes_R N,P)&\cong \operatorname{Hom}_R(M,\operatorname{Hom}_R(N,P)),\\ \varphi&\longmapsto \bigl(m\mapsto(n\mapsto\varphi(m\otimes n))\bigr).\end{aligned}
$$
作为左伴随，$(-)\otimes_R N$ 保持所有小余极限，特别是直和与[[cokernel|余核]]，因此右正合。

**与商环作张量积.** 设 $I$ 是 $R$ 的理想。把 $I\to R\to R/I\to 0$ 与 $M$ 作张量积，得到正合列
$$
I\otimes_R M\longrightarrow M\longrightarrow (R/I)\otimes_R M\longrightarrow0.
$$
第一个映射将 $a\otimes m$ 送到 $am$，像为 $IM$，故
$$
(R/I)\otimes_R M\cong M/IM,\qquad\bar r\otimes m\longmapsto rm+IM.
$$
逆映射把 $m+IM$ 送到 $\bar 1\otimes m$。

**张量积未必保持单射.** 把单射 $\mathbb Z\xrightarrow{2}\mathbb Z$ 与 $\mathbb Z/2$ 作张量积，得到零映射 $\mathbb Z/2\xrightarrow{0}\mathbb Z/2$。它的核同构于 $\operatorname{Tor}_1^{\mathbb Z}(\mathbb Z/2,\mathbb Z/2)\cong\mathbb Z/2$。

## 关联

**纯量扩张与仿射纤维积.** 给定交换 $R$-代数 $B$，函子 $B\otimes_R(-)$ 把 $R$-模扩张为 $B$-模。若 $A$ 也是交换 $R$-代数，则 $A\otimes_R B$ 上有乘法和单位元
$$
\begin{aligned}(a\otimes b)(a'\otimes b')&=aa'\otimes bb',\\1&=1\otimes1.\end{aligned}
$$
设 $T$ 是交换环，$x,y$ 分别为 $\operatorname{Spec} A,\operatorname{Spec} B$ 的 $T$-点。什么时候它们能给出 $\operatorname{Spec}(A\otimes_R B)$ 的 $T$-点？

![从 T 的谱到 A 和 B 的谱的两个态射若在 R 的谱上相合，便唯一地给出一个到张量积的谱的态射。](#fig-2)
*设 $\alpha\colon R\to A$，$\beta\colon R\to B$。图中 $p_A,p_B$ 分别由 $a\mapsto a\otimes1$ 和 $b\mapsto1\otimes b$ 诱导。两个点 $x,y$ 在 $\operatorname{Spec}R$ 上相合，才给出纤维积上的点。*

设 $x,y$ 对应的环同态是 $\varphi\colon A\to T$ 和 $\psi\colon B\to T$。它们在 $R$ 上一致时，$(a,b)\mapsto\varphi(a)\psi(b)$ 是 $R$-双线性映射，因而给出线性映射
$$
A\otimes_R B\longrightarrow T,\qquad a\otimes b\longmapsto\varphi(a)\psi(b).
$$
由乘法公式和 $T$ 的交换性，这个映射保持乘法和单位元。又因 $a\otimes b=(a\otimes1)(1\otimes b)$，满足要求的环同态只能这样取。这个对应对 $T$ 自然，所以上图中的方块是拉回方块。

**导出张量积与相交重数.** 上面乘以 $2$ 的例子中出现的核，可以从[[derived-tensor-product|导出张量积]] $(\mathbb Z/2)\otimes^{\mathbf L}_{\mathbb Z}(\mathbb Z/2)$ 的一次同调读出。一般地，
$$
H_i(M\otimes_R^{\mathbf L}N)\cong\operatorname{Tor}_i^R(M,N),\quad H_0\cong M\otimes_R N.
$$
设 $R$ 是正则局部环，$M,N$ 是有限生成模，且 $M\otimes_R N$ 的长度有限。此时 Serre 相交重数为
$$
\chi^R(M,N)=\sum_{i\ge 0}(-1)^i\ell_R(\operatorname{Tor}_i^R(M,N)).
$$
正则性保证只有有限项可能非零。每个 $\operatorname{Tor}$ 模都有限生成，其支撑都包含在
$$
\operatorname{Supp} M\cap\operatorname{Supp}N=\operatorname{Supp}(M\otimes_R N)
$$
中，因而长度有限。

## 补充

### 在模的张量积下，为什么可对偶对象恰好是有限生成投射模？

**对称幺半对偶与三角恒等式.** 在对称幺半范畴 $(\mathsf{Mod}_R,\otimes_R,\mathbb{1})$（幺半单位 $\mathbb{1}\coloneqq R$）中，称 $R$-模 $P$ 为[[dualizable-object|可对偶对象]]，若存在 $R$-模 $Q$、求值同态 $\varepsilon\colon Q\otimes_R P\to R$ 与余求值同态 $\eta\colon R\to P\otimes_R Q$，满足两条三角恒等式。以下省略结合与单位同构。
$$
\begin{aligned}(\operatorname{id}_P\otimes\varepsilon)\circ(\eta\otimes\operatorname{id}_P)&=\operatorname{id}_P,\\(\varepsilon\otimes\operatorname{id}_Q)\circ(\operatorname{id}_Q\otimes\eta)&=\operatorname{id}_Q.\end{aligned}
$$

**可对偶模是有限秩自由模的直和项.** 把 $\eta(1)$ 写成有限和 $\sum_{i=1}^r p_i\otimes q_i$，令 $\lambda_i(p)=\varepsilon(q_i\otimes p)$。第一条三角恒等式给出 $p=\sum_{i=1}^r\lambda_i(p)p_i$。因此
$$
\alpha(p)=(\lambda_i(p))_{i=1}^r,\qquad \beta((a_i))=\sum_{i=1}^r a_i p_i
$$
定义了下图中的两个映射。

![从 P 经由有限秩自由模到 P 的复合等于恒等映射。](#fig-3)
*第一条三角恒等式给出 $\beta\circ\alpha=\operatorname{id}_P$，故 $\alpha$ 把 $P$ 嵌入 $R^r$，其像是直和项。*

于是 $P$ 是有限生成投射模。若 $R\ne0$，则无穷秩自由模不可对偶。

**由直和分解构造对偶.** 反过来，若 $P$ 是有限生成投射模，就能选取图中的 $\alpha,\beta$ 使 $\beta\circ\alpha=\mathrm{id}_P$。记 $e_i$ 为 $R^r$ 的标准基，取 $p_i=\beta(e_i)$，$\lambda_i$ 为 $\alpha$ 的第 $i$ 个分量。令 $Q=P^*=\operatorname{Hom}_R(P,R)$，定义
$$
\varepsilon(\varphi\otimes p)=\varphi(p),\qquad\eta(1)=\sum_{i=1}^r p_i\otimes\lambda_i.
$$
第一条三角恒等式就是 $p=\sum_i\lambda_i(p)p_i$。对它两边作用任意 $\varphi\in P^*$，得到 $\varphi=\sum_i\varphi(p_i)\lambda_i$，即第二条三角恒等式。

# tensor product (modules)

Every bilinear map factors through the tensor product by a unique linear map. For two column vectors $u,v\in k^2$ over a field $k$, arrange the pairwise products of their coordinates in a matrix
$$
uv^{\mathsf T}=\begin{pmatrix}u_1v_1&u_1v_2\\u_2v_1&u_2v_2\end{pmatrix}.
$$
Write $e_1,e_2$ for the standard basis. Expanding a bilinear form $b$ in each variable gives
$$
b(u,v)=\sum_{i,j=1}^2 b(e_i,e_j)\,u_i v_j.
$$
This is a linear combination of the four matrix entries. Thus we can evaluate $b$ by first forming $uv^{\mathsf T}$ and then applying a linear functional to this matrix.

The same expansion works for a vector-valued bilinear map, with the $b(e_i,e_j)$ now vectors. For modules that need not have bases, what takes the place of the matrix space?

## Definition

Let $M,N$ be modules over a commutative ring $R$. Their **tensor product** is an $R$-module $M\otimes_R N$ together with an $R$-bilinear map
$$
\tau\colon M\times N\longrightarrow M\otimes_R N,\qquad(m,n)\longmapsto m\otimes n
$$
with the following universal property. For any $R$-module $P$ and $R$-bilinear map $b\colon M\times N\to P$, there is a unique $R$-linear map $\widetilde b$ making the diagram commute.

![A bilinear map b factors uniquely through the tensor product as the canonical bilinear map followed by a linear map.](#fig-1)
*Both $\tau$ and $b$ are bilinear. The formula $\widetilde b(m\otimes n)=b(m,n)$ uniquely determines the dashed linear map.*

An element of the form $m\otimes n$ is a **pure tensor**.

## Examples

**Matrices and pure tensors.** Let $V=k^2$ with standard basis $e_1,e_2$. The matrices $e_i e_j^{\mathsf T}$ are the matrix units and form a basis. Sending each to $b(e_i,e_j)$ therefore determines the required linear map uniquely. This gives
$$
V\otimes_k V\cong\operatorname{Mat}_{2\times 2}(k),\qquad u\otimes v\longmapsto uv^{\mathsf T}.
$$
A pure tensor gives a matrix of rank at most $1$. But $e_1\otimes e_1+e_2\otimes e_2$ gives the identity matrix, of rank $2$. Thus the sum of two pure tensors need not be pure.

**Finite cyclic groups.** The tensor product $(\mathbb Z/4)\otimes_{\mathbb Z}(\mathbb Z/6)$ is generated by $e=\bar 1\otimes\bar 1$. Since $4e=6e=0$, we have $2e=0$. Could $e$ itself vanish? The homomorphism induced by the bilinear map $(\bar a,\bar b)\mapsto ab\bmod 2$ sends $e$ to the nonzero element of $\mathbb Z/2$, so $e$ has order exactly $2$. For $m,n\ge1$ put $d=\gcd(m,n)$. Bézout's identity shows that $d$ annihilates the corresponding generator. Multiplication modulo $d$ gives an isomorphism
$$
(\mathbb Z/m)\otimes_{\mathbb Z}(\mathbb Z/n)\xrightarrow{\sim}\mathbb Z/d,\qquad\bar a\otimes\bar b\mapsto ab\bmod d.
$$

**A divisible group tensored with a torsion group.** Let $G$ be a divisible abelian group and $T$ a torsion abelian group. Given $g\otimes t\in G\otimes_{\mathbb Z}T$, first choose $n\ge1$ with $nt=0$, then $h\in G$ with $nh=g$. Thus
$$
g\otimes t=(nh)\otimes t=h\otimes(nt)=0.
$$
Since pure tensors generate, $G\otimes_{\mathbb Z}T=0$. In particular, $\mathbb Q\otimes_{\mathbb Z}(\mathbb Z/n)=0$.

## Properties

**Construction.** Start with the free $R$-module on $M\times N$, writing $[m,n]$ for the basis elements. Take the quotient imposing additivity in each variable and the relations
$$
[rm,n]=r[m,n]=[m,rn]\qquad(r\in R).
$$
Sending $[m,n]$ to $b(m,n)$ defines a linear map on the free module. It factors through the quotient exactly when $b$ is bilinear. Thus the quotient has the required universal property, with $m\otimes n$ the class of $[m,n]$. Since a coefficient can be absorbed into the first factor, every tensor is a finite sum of pure tensors.

**Symmetric monoidal structure.** The tensor product makes $\mathsf{Mod}_R$ a [[symmetric-monoidal-category|symmetric monoidal category]] with unit $R$ and symmetry given by $m\otimes n\mapsto n\otimes m$.

**Tensor–Hom adjunction.** For each $m$, the map $n\mapsto b(m,n)$ is linear from $N$ to $P$ and depends linearly on $m$. Thus we can describe bilinear maps from $M\times N$ to $P$ in two equivalent ways,
$$
\begin{aligned}\operatorname{Hom}_R(M\otimes_R N,P)&\cong \operatorname{Hom}_R(M,\operatorname{Hom}_R(N,P)),\\ \varphi&\longmapsto \bigl(m\mapsto(n\mapsto\varphi(m\otimes n))\bigr).\end{aligned}
$$
As a left adjoint, $(-)\otimes_R N$ preserves all small colimits, in particular direct sums and [[cokernel|cokernels]], so it is right exact.

**Tensoring with a quotient ring.** For an ideal $I$ of $R$, tensoring $I\to R\to R/I\to 0$ with $M$ gives an exact sequence
$$
I\otimes_R M\longrightarrow M\longrightarrow (R/I)\otimes_R M\longrightarrow0.
$$
The first map sends $a\otimes m$ to $am$ and has image $IM$. Hence
$$
(R/I)\otimes_R M\cong M/IM,\qquad\bar r\otimes m\longmapsto rm+IM.
$$
The inverse sends $m+IM$ to $\bar 1\otimes m$.

**Tensor products need not preserve injections.** Tensoring $\mathbb Z\xrightarrow{2}\mathbb Z$ with $\mathbb Z/2$ gives the zero map $\mathbb Z/2\xrightarrow{0}\mathbb Z/2$. Its kernel is isomorphic to $\operatorname{Tor}_1^{\mathbb Z}(\mathbb Z/2,\mathbb Z/2)\cong\mathbb Z/2$.

## Connections

**Extension of scalars and affine fiber products.** For a commutative $R$-algebra $B$, the functor $B\otimes_R(-)$ extends scalars from $R$ to $B$. If $A$ is also a commutative $R$-algebra, $A\otimes_R B$ has multiplication and unit
$$
\begin{aligned}(a\otimes b)(a'\otimes b')&=aa'\otimes bb',\\1&=1\otimes1.\end{aligned}
$$
Let $x,y$ be $T$-points of $\operatorname{Spec}A$ and $\operatorname{Spec}B$ for a commutative ring $T$. When do they give a $T$-point of $\operatorname{Spec}(A\otimes_R B)$?

![Compatible maps from the spectrum of T to the spectra of A and B determine a unique map to the spectrum of their tensor product over R.](#fig-2)
*Let $\alpha\colon R\to A$ and $\beta\colon R\to B$. The projections $p_A,p_B$ are induced by $a\mapsto a\otimes1$ and $b\mapsto1\otimes b$. The pair $x,y$ defines a point of the fiber product exactly when their images in $\operatorname{Spec}R$ agree.*

Write $\varphi\colon A\to T$ and $\psi\colon B\to T$ for the ring maps corresponding to $x$ and $y$. If they agree on $R$, the map $(a,b)\mapsto\varphi(a)\psi(b)$ is $R$-bilinear and gives a linear map
$$
A\otimes_R B\longrightarrow T,\qquad a\otimes b\longmapsto\varphi(a)\psi(b).
$$
By the multiplication formula and commutativity of $T$, this map preserves products and the unit. It is the only possible ring map with the prescribed restrictions since $a\otimes b=(a\otimes1)(1\otimes b)$. The correspondence is natural in $T$, so the square is a pullback.

**Derived tensor products and intersection multiplicity.** In the example of multiplication by $2$, the kernel after tensoring is the first homology of the [[derived-tensor-product|derived tensor product]] $(\mathbb Z/2)\otimes^{\mathbf L}_{\mathbb Z}(\mathbb Z/2)$. In general,
$$
H_i(M\otimes_R^{\mathbf L}N)\cong\operatorname{Tor}_i^R(M,N),\quad H_0\cong M\otimes_R N.
$$
Suppose $R$ is a regular local ring and $M,N$ are finitely generated with $M\otimes_R N$ of finite length. Serre's intersection multiplicity is
$$
\chi^R(M,N)=\sum_{i\ge 0}(-1)^i\ell_R(\operatorname{Tor}_i^R(M,N)).
$$
Regularity makes the sum finite. Each $\operatorname{Tor}$ module is finitely generated and has support contained in
$$
\operatorname{Supp} M\cap\operatorname{Supp}N=\operatorname{Supp}(M\otimes_R N),
$$
so it has finite length.

## Supplements

### Why are the dualizable objects under the tensor product of modules precisely the finitely generated projective modules?

**Symmetric monoidal duality and triangle identities.** In $(\mathsf{Mod}_R,\otimes_R,\mathbb{1})$ with monoidal unit $\mathbb{1}\coloneqq R$, an $R$-module $P$ is dualizable if there exist an $R$-module $Q$, evaluation $\varepsilon\colon Q\otimes_R P\to R$, and coevaluation $\eta\colon R\to P\otimes_R Q$ satisfying the two triangle identities. Suppressing associativity and unit isomorphisms, these are
$$
\begin{aligned}(\operatorname{id}_P\otimes\varepsilon)\circ(\eta\otimes\operatorname{id}_P)&=\operatorname{id}_P,\\(\varepsilon\otimes\operatorname{id}_Q)\circ(\operatorname{id}_Q\otimes\eta)&=\operatorname{id}_Q.\end{aligned}
$$

**A dualizable module is a summand of a finite free module.** Write $\eta(1)$ as a finite sum $\sum_{i=1}^r p_i\otimes q_i$ and put $\lambda_i(p)=\varepsilon(q_i\otimes p)$. The first triangle identity gives $p=\sum_{i=1}^r\lambda_i(p)p_i$. Thus the maps $P\xrightarrow{\alpha}R^r\xrightarrow{\beta}P$ defined by
$$
\alpha(p)=(\lambda_i(p))_{i=1}^r,\qquad \beta((a_i))=\sum_{i=1}^r a_i p_i
$$
factor the identity as shown below.

![The composite from P through the finite free module back to P is the identity.](#fig-3)
*The first triangle identity gives $\beta\circ\alpha=\operatorname{id}_P$, so $\alpha$ embeds $P$ as a direct summand of $R^r$.*

Hence $P$ is finitely generated projective. Over a nonzero ring, an infinite-rank free module is not dualizable.

**Constructing a dual from a splitting.** Conversely, if $P$ is finitely generated projective, choose $\alpha$ and $\beta$ as in the diagram with $\beta\circ\alpha=\mathrm{id}_P$. For the standard basis $e_i$ of $R^r$, put $p_i=\beta(e_i)$ and let $\lambda_i$ be the $i$th component of $\alpha$. Take $Q=P^*=\operatorname{Hom}_R(P,R)$ and define
$$
\varepsilon(\varphi\otimes p)=\varphi(p),\qquad\eta(1)=\sum_{i=1}^r p_i\otimes\lambda_i.
$$
The first triangle identity is $p=\sum_i\lambda_i(p)p_i$. Applying any $\varphi\in P^*$ to both sides gives $\varphi=\sum_i\varphi(p_i)\lambda_i$, the second identity.

# 图源 / Figure sources

```tikz fig-1 zh
\begin{tikzcd}[column sep=3.8em, row sep=2.7em]
M \times N \arrow[r, "\tau"] \arrow[dr, "{b\ \text{（双线性）}}"'] & M \otimes_R N \arrow[d, dashed, draw=teal!65!black, text=teal!65!black, "{\exists!\,\tilde{b}\ \text{（线性）}}"] \\
& P
\end{tikzcd}
```

```tikz fig-1 en
\begin{tikzcd}[column sep=3.8em, row sep=2.7em]
M \times N \arrow[r, "\tau"] \arrow[dr, "{b\ \text{(bilinear)}}"'] & M \otimes_R N \arrow[d, dashed, draw=teal!65!black, text=teal!65!black, "{\exists!\,\tilde{b}\ \text{(linear)}}"] \\
& P
\end{tikzcd}
```

```tikz fig-2
\begin{tikzcd}[column sep=1.9em,row sep=1.6em]
\operatorname{Spec}T \arrow[drr,bend left=14,"x"] \arrow[ddr,bend right=14,"y"'] \arrow[dr,dashed,"{(x,y)}" description] & & \\
& \operatorname{Spec}(A\otimes_R B) \arrow[r,"p_A"] \arrow[d,"p_B"'] \arrow[dr,phantom,"\lrcorner",very near start] & \operatorname{Spec}A \arrow[d,"\operatorname{Spec}\alpha"] \\
& \operatorname{Spec}B \arrow[r,"\operatorname{Spec}\beta"'] & \operatorname{Spec}R
\end{tikzcd}
```

```tikz fig-3
\begin{tikzcd}[column sep=2.6em,row sep=2em]
P \arrow[rr, "\operatorname{id}_P"] \arrow[dr, hook, "\alpha"'] & & P\\
& R^r \arrow[ur,two heads,"\beta"'] &
\end{tikzcd}
```
