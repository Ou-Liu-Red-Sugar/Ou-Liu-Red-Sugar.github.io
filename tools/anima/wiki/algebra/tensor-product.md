+++
order = 5
catalog_order = 347
related = ["extension-of-scalars", "ring-action", "pushout", "scheme-fiber", "derived-tensor-product"]
tags = ["GAN5", "G3UZ"]
keywords = ["纯张量", "pure tensor", "双线性映射", "bilinear map", "张量积与 Hom 的伴随", "tensor–Hom adjunction", "Serre 相交重数", "Serre intersection multiplicity"]

[[references]]
author = "The Stacks Project Authors"
title = "Tensor products"
url = "https://stacks.math.columbia.edu/tag/00CV"
lang = "en"
locators = [{ locator = "§10.12 (Tag 00CV)" }]

[[references]]
author = "The Stacks Project Authors"
title = "Fibre products of schemes"
url = "https://stacks.math.columbia.edu/tag/01JO"
lang = "en"
locators = [{ locator = "Lemma 26.17.2" }]

[[references]]
author = "Greg Piepmeyer and Paul Roberts"
title = "Constructing Modules of Finite Projective Dimension with Prescribed Intersection Multiplicities"
url = "https://www.math.utah.edu/~roberts/mfin.pdf"
lang = "en"
locators = [{ locator = "§1", page = 1 }]
+++

# 张量积（模）

**张量积**是把双线性映射化为线性映射的一种构造。

先看实数的乘法 $\mu(x,y)=xy$。固定 $y$，乘法对 $x$ 是线性的。固定 $x$，乘法对 $y$ 也是线性的。这就是双线性。

若把 $x,y$ 合在一起，看成平面上的点 $(x,y)$，乘法还是线性的吗？在平面上有 $(1,1)=(1,0)+(0,1)$，可是
$$
\begin{aligned}
\mu(1,1)&=1,\\
\mu(1,0)+\mu(0,1)&=0.
\end{aligned}
$$
可见 $\mu$ 连加法都不保持。

那么，线性映射从哪里来？设 $P$ 是实向量空间，$b\colon\mathbb R\times\mathbb R\to P$ 是双线性映射。依次利用 $b$ 对两个变元的线性，得到
$$
b(x,y)=x\,b(1,y)=xy\,b(1,1).
$$
所以计算 $b(x,y)$ 时，可以先把 $x$ 与 $y$ 相乘，再把乘积代入线性映射 $L(t)=t\,b(1,1)$。

![乘法把实数对映到实数，线性映射 L 把乘积送到 b 的取值。](#fig-multiply)
*无论 $b$ 怎样选，第一步都是乘法。第二步的线性映射 $L$ 由 $L(1)=b(1,1)$ 唯一确定。*

现在把两份 $\mathbb R$ 换成交换环 $R$ 上的模 $M,N$。一般来说，$M$ 的元素与 $N$ 的元素之间没有现成的乘法。能否也为所有从 $M\times N$ 出发的双线性映射找到共同的第一步？

我们可以把 $m\in M$ 与 $n\in N$ 的形式乘积记作 $m\otimes n$，用这些符号生成一个 $R$-模，只加上使乘法对两个变元分别线性所需的关系。这样得到的模就是 $M$ 与 $N$ 的张量积。

## 定义

设 $R$ 是交换环，$M,N$ 是 $R$-模。它们的**张量积**是 $R$-模 $M\otimes_R N$，连同满足下述泛性质的 $R$-双线性映射
$$
\tau\colon M\times N\longrightarrow M\otimes_R N,\qquad(m,n)\longmapsto m\otimes n.
$$
对任意 $R$-模 $P$ 和 $R$-双线性映射 $b\colon M\times N\to P$，存在唯一的 $R$-线性映射 $\widetilde b\colon M\otimes_R N\to P$ 使下图交换。

![双线性映射 b 经由张量积唯一分解为典范双线性映射和线性映射的复合。](#fig-1)
*图中 $\tau$ 和 $b$ 是双线性映射。虚线所示的线性映射由 $\widetilde b(m\otimes n)=b(m,n)$ 唯一确定。*

形如 $m\otimes n$ 的元素称为**纯张量**。

## 等价刻画

**生成元与关系.** 先把 $M\times N$ 看作集合，取以它为基的自由 $R$-模。把对应于 $(m,n)$ 的基向量记作 $[m,n]$。为了使 $(m,n)\mapsto[m,n]$ 在取商后成为双线性映射，我们加上以下关系
$$
\begin{aligned}
{}[m+m',n]&=[m,n]+[m',n],\\
{}[m,n+n']&=[m,n]+[m,n'],\\
{}[rm,n]&=r[m,n],\\
{}[m,rn]&=r[m,n].
\end{aligned}
$$
设 $K$ 是各等式两边之差生成的子模。模去 $K$ 后，记 $[m,n]$ 的像为 $m\otimes n$。这些像生成商模。由于 $r(m\otimes n)=(rm)\otimes n$，每个系数都可以并入第一个因子，所以商模中的每个元素都能写成有限个纯张量之和。

为什么这个商模满足张量积的泛性质？给定映射 $b\colon M\times N\to P$，令 $[m,n]\mapsto b(m,n)$，就唯一确定了自由模上的线性映射。它在 $K$ 上为零，当且仅当 $b$ 是双线性的。这时它经由商模分解，得到上图中的 $\widetilde b$。由于商映射是满射，这样的分解是唯一的。

## 例子

**与环本身作张量积.** $R$ 对 $M$ 的作用 $(r,m)\mapsto rm$ 是双线性映射，因而诱导线性映射
$$
R\otimes_R M\longrightarrow M,\qquad r\otimes m\longmapsto rm.
$$
由于 $1\otimes(rm)=r\otimes m$，它的逆映射是 $m\mapsto 1\otimes m$。取 $R=M=\mathbb R$，就回到了开头的乘法。

**矩阵与纯张量.** 设 $k$ 是域，$V=k^2$，取标准基 $e_1,e_2$。给定从 $V\times V$ 到任意 $k$-向量空间 $P$ 的双线性映射 $b$，把列向量 $u,v$ 分别按基展开，得
$$
b(u,v)=\sum_{i,j=1}^2 u_i v_j\,b(e_i,e_j).
$$
这次第一步要算出四个乘积 $u_i v_j$。把它们排成矩阵，得到
$$
uv^{\mathsf T}=\begin{pmatrix}u_1v_1&u_1v_2\\u_2v_1&u_2v_2\end{pmatrix}.
$$
映射 $(u,v)\mapsto uv^{\mathsf T}$ 是双线性的。矩阵 $e_i e_j^{\mathsf T}$ 只有第 $(i,j)$ 项为 $1$，其余各项都为零。这四个矩阵组成一组基。把它们分别送到 $b(e_i,e_j)$，就唯一确定了把 $uv^{\mathsf T}$ 送到 $b(u,v)$ 的线性映射。因此在所选的基下，有
$$
V\otimes_k V\cong\operatorname{Mat}_{2\times 2}(k),\qquad u\otimes v\longmapsto uv^{\mathsf T}.
$$
纯张量对应的矩阵秩至多为 $1$，而 $e_1\otimes e_1+e_2\otimes e_2$ 对应单位矩阵，秩为 $2$。可见两个纯张量的和未必是纯张量。

**有限循环群.** 把 Abel 群看作 $\mathbb Z$-模。在 $(\mathbb Z/4)\otimes_{\mathbb Z}(\mathbb Z/6)$ 中，令 $e=\bar 1\otimes\bar 1$。每个纯张量 $\bar a\otimes\bar b$ 都等于 $ab\,e$，所以 $e$ 生成整个张量积。由 $4e=6e=0$ 得 $2e=0$。$e$ 本身会不会就是零？双线性映射 $(\bar a,\bar b)\mapsto ab\bmod 2$ 诱导的同态把 $e$ 送到 $\mathbb Z/2$ 中的非零元，所以 $e$ 的阶恰为 $2$。

一般地，设 $m,n$ 是正整数，$d=\gcd(m,n)$。由 Bézout 等式，相应的生成元 $\bar 1\otimes\bar 1$ 的阶整除 $d$。又因为 $d$ 同时整除 $m,n$，乘积模 $d$ 只依赖于这两个剩余类。所得同态把生成元送到 $\mathbb Z/d$ 中阶为 $d$ 的元素 $\bar 1$，因而是同构
$$
(\mathbb Z/m)\otimes_{\mathbb Z}(\mathbb Z/n)\xrightarrow{\sim}\mathbb Z/d,\qquad\bar a\otimes\bar b\mapsto ab\bmod d.
$$

**可除群与挠群的张量积.** 设 $G$ 是可除交换群，$T$ 是挠交换群。给定 $g\otimes t\in G\otimes_{\mathbb Z}T$，先取正整数 $n$ 使 $nt=0$，再取 $h\in G$ 使 $nh=g$。于是
$$
g\otimes t=(nh)\otimes t=h\otimes(nt)=0.
$$
纯张量生成整个张量积，故 $G\otimes_{\mathbb Z}T=0$。例如，对每个正整数 $n$，都有 $\mathbb Q\otimes_{\mathbb Z}(\mathbb Z/n)=0$。

## 性质

**对称幺半结构.** 张量积使 $\mathsf{Mod}_R$ 成为[[symmetric-monoidal-category|对称幺半范畴]]。幺半单位是 $R$，交换同构由 $m\otimes n\mapsto n\otimes m$ 给出。

**张量积与 Hom 的伴随.** 给定双线性映射 $b\colon M\times N\to P$，固定 $m\in M$，就得到线性映射 $b(m,-)\colon N\to P$。让 $m$ 变化，所得映射
$$
M\longrightarrow \operatorname{Hom}_R(N,P),\qquad m\longmapsto b(m,-)
$$
也是线性的。反过来，给定线性映射 $f\colon M\to\operatorname{Hom}_R(N,P)$，令 $b(m,n)=f(m)(n)$，就得到双线性映射。结合张量积的泛性质，便有自然同构
$$
\begin{aligned}
\operatorname{Hom}_R(M\otimes_R N,P)
&\cong\operatorname{Hom}_R(M,\operatorname{Hom}_R(N,P)),\\
\varphi&\longmapsto\bigl(m\mapsto(n\mapsto\varphi(m\otimes n))\bigr).
\end{aligned}
$$
因此，固定 $N$ 后，函子 $(-)\otimes_R N$ 左伴随于 $\operatorname{Hom}_R(N,-)$。左伴随保持所有小余极限，特别是直和与[[cokernel|余核]]。在正合列 $A\to B\to C\to 0$ 中，$B\to C$ 是 $A\to B$ 的余核，所以与 $N$ 作张量积后，序列仍然正合。这就是张量积的右正合性。

**与商环作张量积.** 设 $I$ 是 $R$ 的理想。把正合列
$$
0\longrightarrow I\longrightarrow R\longrightarrow R/I\longrightarrow 0
$$
与 $M$ 作张量积。由右正合性和 $R\otimes_R M\cong M$，得到正合列
$$
I\otimes_R M\longrightarrow M\longrightarrow (R/I)\otimes_R M\longrightarrow0.
$$
第一个映射将 $a\otimes m$ 送到 $am$，像为 $IM$，故
$$
(R/I)\otimes_R M\cong M/IM,\qquad\bar r\otimes m\longmapsto rm+IM.
$$
逆映射把 $m+IM$ 送到 $\bar 1\otimes m$。

**张量积未必保持单射.** 为什么与 $M$ 作张量积后，正合列的左端少了一个零？取 $R=\mathbb Z$，$I=2\mathbb Z$，$M=\mathbb Z/2$。用 $a\mapsto 2a$ 把 $\mathbb Z$ 与 $I$ 认同后，包含映射 $I\hookrightarrow R$ 就是乘以 $2$。原来的短正合列写成
$$
0\longrightarrow\mathbb Z\xrightarrow{2}\mathbb Z
\longrightarrow\mathbb Z/2\longrightarrow 0.
$$
与 $\mathbb Z/2$ 作张量积后，乘以 $2$ 变成零映射，因而不再是单射。所得正合列为
$$
\mathbb Z/2\xrightarrow{0}\mathbb Z/2
\xrightarrow{\sim}\mathbb Z/2\longrightarrow 0.
$$

## 关联

**纯量扩张与仿射纤维积.** 给定交换 $R$-代数 $B$，沿 $R\to B$ 作[[extension-of-scalars|纯量扩张]]，就把 $R$-模 $M$ 变为 $B$-模 $B\otimes_R M$。若 $A$ 也是交换 $R$-代数，则 $A\otimes_R B$ 上有乘法和单位元
$$
\begin{aligned}(a\otimes b)(a'\otimes b')&=aa'\otimes bb',\\1&=1\otimes1.\end{aligned}
$$
这个公式对两个因子分别保持双线性关系，因而在张量积上定义了乘法。

设 $T$ 是交换环，$x,y$ 分别为 $\operatorname{Spec} A,\operatorname{Spec} B$ 的 $T$-点。什么时候它们能给出 $\operatorname{Spec}(A\otimes_R B)$ 的 $T$-点？

![从 T 的谱到 A 和 B 的谱的两个态射若在 R 的谱上相合，便唯一地给出一个到张量积的谱的态射。](#fig-2)
*设 $\alpha\colon R\to A$，$\beta\colon R\to B$。图中 $p_A,p_B$ 分别由 $a\mapsto a\otimes1$ 和 $b\mapsto1\otimes b$ 诱导。虚线所示的态射存在且唯一，当且仅当从 $\operatorname{Spec}T$ 到 $\operatorname{Spec}R$ 的两个复合态射相等。*

记 $x,y$ 对应的环同态分别为 $\varphi\colon A\to T$ 和 $\psi\colon B\to T$。若 $\varphi\circ\alpha=\psi\circ\beta$，这个共同的复合就给出了 $T$ 的 $R$-代数结构。于是 $(a,b)\mapsto\varphi(a)\psi(b)$ 是 $R$-双线性映射，因而诱导线性映射
$$
A\otimes_R B\longrightarrow T,\qquad a\otimes b\longmapsto\varphi(a)\psi(b).
$$
由乘法公式和 $T$ 的交换性，这个映射保持乘法和单位元。又因 $a\otimes b=(a\otimes1)(1\otimes b)$，满足要求的环同态只能这样取。因此在交换环范畴中，$A\otimes_R B$ 是 $A\leftarrow R\to B$ 的[[pushout|推出]]。对每个测试环 $T$，我们就有自然双射
$$
\begin{aligned}
\bigl(\operatorname{Spec}(A\otimes_R B)\bigr)(T)
&\cong(\operatorname{Spec} A)(T)
\times_{(\operatorname{Spec}R)(T)}(\operatorname{Spec} B)(T).
\end{aligned}
$$
对任意测试概形，可以在仿射开覆盖的各片上构造虚线所示的态射，再由唯一性把它们粘合起来。所以上图中的方块是拉回方块。

**导出张量积与相交重数.** 回到乘以 $2$ 的例子。那里的短正合列给出了 $\mathbb Z/2$ 的自由分解。把分解中的两个自由模与 $\mathbb Z/2$ 作张量积，就得到表示[[derived-tensor-product|导出张量积]] $(\mathbb Z/2)\otimes^{\mathbf L}_{\mathbb Z}(\mathbb Z/2)$ 的复形
$$
0\longrightarrow\underbrace{\mathbb Z/2}_{C_1}\xrightarrow{0}\underbrace{\mathbb Z/2}_{C_0}\longrightarrow0.
$$
这个复形的一次同调就是零映射 $C_1\to C_0$ 的核，故 $\operatorname{Tor}^{\mathbb Z}_1(\mathbb Z/2,\mathbb Z/2)\cong\mathbb Z/2$。一般地，对 $R$-模 $M,N$ 和 $i\ge 0$，有
$$
H_i(M\otimes_R^{\mathbf L}N)\cong\operatorname{Tor}_i^R(M,N),\quad H_0\cong M\otimes_R N.
$$
设 $R$ 为正则局部环，$M,N$ 为有限生成的 $R$-模，且 $M\otimes_R N$ 的长度有限。用 $\ell_R$ 表示 $R$-模的长度。Serre 相交重数定义为
$$
\chi^R(M,N)=\sum_{i\ge 0}(-1)^i\ell_R(\operatorname{Tor}_i^R(M,N)).
$$
正则局部环 $R$ 的全局维数是 $\dim R$，所以只有有限项可能非零。每个 $\operatorname{Tor}_i^R(M,N)$ 都有限生成。由局部化可知，它的支撑包含在
$$
\operatorname{Supp} M\cap\operatorname{Supp}N=\operatorname{Supp}(M\otimes_R N)
$$
中。为说明这里的等式，取同时属于两个支撑的点。由 Nakayama 引理，两个模在该点的纤维都非零，它们在剩余域上的张量积也就非零。由于 $M\otimes_R N$ 的长度有限，它只能支撑在闭点上，故各阶 $\operatorname{Tor}$ 的长度也都有限。

## 补充

### 哪些 $R$-模可对偶？

**对称幺半对偶与三角恒等式.** 设 $P$ 是 $R$-模。若存在 $R$-模 $Q$、求值同态 $\varepsilon\colon Q\otimes_R P\to R$ 与余求值同态 $\eta\colon R\to P\otimes_R Q$，满足下图中的两条三角恒等式，就称 $P$ 为对称幺半范畴 $(\mathsf{Mod}_R,\otimes_R,R)$ 中的[[dualizable-object|可对偶对象]]。图中各张量积都取在 $R$ 上，$1$ 表示相应的恒等映射，省略了结合与单位同构。

![三角恒等式分别给出 P 和 Q 的恒等映射。](#fig-triangles)
*上图在 $P$ 的左边插入余求值，再在右边求值。下图在 $Q$ 的右边插入余求值，再在左边求值。*

**可对偶模是有限秩自由模的直和项.** 为什么可对偶性会限制所需生成元的数目？把 $\eta(1)$ 写成有限和 $\sum_{i=1}^r p_i\otimes q_i$，令 $\lambda_i(p)=\varepsilon(q_i\otimes p)$。由第一条三角恒等式，每个 $p\in P$ 都能写成 $p=\sum_{i=1}^r\lambda_i(p)p_i$。令
$$
\alpha(p)=(\lambda_i(p))_{i=1}^r,\qquad \beta((a_i))=\sum_{i=1}^r a_i p_i,
$$
便得到下图中的两个映射。

![从 P 经由有限秩自由模到 P 的复合等于恒等映射。](#fig-3)
*第一条三角恒等式给出 $\beta\circ\alpha=\operatorname{id}_P$，故 $\alpha$ 把 $P$ 嵌入 $R^r$，其像是直和项。*

于是 $P$ 是有限生成投射模。若 $R\ne0$，则无穷秩自由模不可对偶。

**由直和分解构造对偶.** 反过来，若 $P$ 是有限生成投射模，就能选取图中的 $\alpha,\beta$ 使 $\beta\circ\alpha=\mathrm{id}_P$。记 $e_i$ 为 $R^r$ 的标准基，取 $p_i=\beta(e_i)$，$\lambda_i$ 为 $\alpha$ 的第 $i$ 个分量。令 $Q=P^*=\operatorname{Hom}_R(P,R)$，定义
$$
\varepsilon(\varphi\otimes p)=\varphi(p),\qquad\eta(1)=\sum_{i=1}^r p_i\otimes\lambda_i.
$$
第一条三角恒等式就是 $p=\sum_i\lambda_i(p)p_i$。在等式两边同时施以任意 $\varphi\in P^*$，便有 $\varphi=\sum_i\varphi(p_i)\lambda_i$，这正是第二条三角恒等式。

# tensor product (modules)

The **tensor product** lets us describe bilinear maps in terms of linear maps.

Consider multiplication of real numbers, $\mu(x,y)=xy$. For fixed $y$, this map is linear in $x$. For fixed $x$, it is linear in $y$. This is what it means to be bilinear.

Is multiplication linear as a function on the plane? We have $(1,1)=(1,0)+(0,1)$, yet
$$
\begin{aligned}
\mu(1,1)&=1,\\
\mu(1,0)+\mu(0,1)&=0.
\end{aligned}
$$
So $\mu$ fails to preserve addition on $\mathbb R^2$.

Where does the linear map come in? Consider any bilinear map $b\colon\mathbb R\times\mathbb R\to P$ into a real vector space $P$. By linearity in the first variable and then in the second,
$$
b(x,y)=x\,b(1,y)=xy\,b(1,1).
$$
We can therefore multiply $x$ and $y$ first and then apply the linear map $L(t)=t\,b(1,1)$ to their product.

![Multiplication takes a pair of real numbers to their product. The linear map L sends that product to the value of b.](#fig-multiply)
*The first step is multiplication for every $b$. The value $L(1)=b(1,1)$ determines the linear map $L$ uniquely.*

Now replace the two copies of $\mathbb R$ by modules $M,N$ over a commutative ring $R$. In general there is no given way to multiply an element of $M$ by an element of $N$. Can all bilinear maps out of $M\times N$ still share the same first step?

Write $m\otimes n$ for the formal product of $m\in M$ and $n\in N$. The tensor product is the $R$-module generated by these symbols subject only to the relations that make multiplication linear in each variable.

## Definition

Let $M,N$ be modules over a commutative ring $R$. Their **tensor product** is an $R$-module $M\otimes_R N$ together with an $R$-bilinear map
$$
\tau\colon M\times N\longrightarrow M\otimes_R N,\qquad(m,n)\longmapsto m\otimes n
$$
with the following universal property. For any $R$-module $P$ and $R$-bilinear map $b\colon M\times N\to P$, there is a unique $R$-linear map $\widetilde b\colon M\otimes_R N\to P$ making the diagram commute.

![A bilinear map b factors uniquely through the tensor product as the canonical bilinear map followed by a linear map.](#fig-1)
*Both $\tau$ and $b$ are bilinear. The formula $\widetilde b(m\otimes n)=b(m,n)$ uniquely determines the dashed linear map.*

An element of the form $m\otimes n$ is a **pure tensor**.

## Equivalent characterizations

**Generators and relations.** Regard $M\times N$ as a set and form the free $R$-module on it. Write $[m,n]$ for the basis element indexed by $(m,n)$. To make $(m,n)\mapsto [m,n]$ bilinear in the quotient, impose the relations
$$
\begin{aligned}
{}[m+m',n]&=[m,n]+[m',n],\\
{}[m,n+n']&=[m,n]+[m,n'],\\
{}[rm,n]&=r[m,n],\\
{}[m,rn]&=r[m,n].
\end{aligned}
$$
Let $K$ be the submodule generated by the differences between the two sides of each equality. Take the quotient by $K$ and write $m\otimes n$ for the image of $[m,n]$. These images generate the quotient. Since $r(m\otimes n)=(rm)\otimes n$, we can absorb each coefficient into the first factor. Thus every element of the quotient is a finite sum of pure tensors.

Why does this quotient have the universal property? Given a map $b\colon M\times N\to P$, the assignment $[m,n]\mapsto b(m,n)$ determines a unique linear map on the free module. It vanishes on $K$ precisely when $b$ is bilinear. In that case it factors through the quotient, giving the map $\widetilde b$ in the diagram. The factorization is unique because the quotient map is surjective.

## Examples

**Tensoring with the ring.** The action $(r,m)\mapsto rm$ of $R$ on $M$ is bilinear and induces the linear map
$$
R\otimes_R M\longrightarrow M,\qquad r\otimes m\longmapsto rm.
$$
Its inverse sends $m$ to $1\otimes m$, since $1\otimes(rm)=r\otimes m$. Taking $R=M=\mathbb R$ recovers our example of multiplication.

**Matrices and pure tensors.** Let $k$ be a field and take the standard basis $e_1,e_2$ of $V=k^2$. For any bilinear map $b\colon V\times V\to P$ into a $k$-vector space $P$, expanding the column vectors $u,v$ in this basis gives
$$
b(u,v)=\sum_{i,j=1}^2 u_i v_j\,b(e_i,e_j).
$$
This time the first step gives four products $u_iv_j$. Arrange them in a matrix
$$
uv^{\mathsf T}=\begin{pmatrix}u_1v_1&u_1v_2\\u_2v_1&u_2v_2\end{pmatrix}.
$$
The map $(u,v)\mapsto uv^{\mathsf T}$ is bilinear. Each matrix $e_i e_j^{\mathsf T}$ has a single $1$ in position $(i,j)$ and zeros elsewhere. These four matrices form a basis. Sending each to $b(e_i,e_j)$ determines the unique linear map taking every $uv^{\mathsf T}$ to $b(u,v)$. Thus our choice of basis gives an isomorphism
$$
V\otimes_k V\cong\operatorname{Mat}_{2\times 2}(k),\qquad u\otimes v\longmapsto uv^{\mathsf T}.
$$
A pure tensor gives a matrix of rank at most $1$. But $e_1\otimes e_1+e_2\otimes e_2$ gives the identity matrix, of rank $2$. Thus the sum of two pure tensors need not be pure.

**Finite cyclic groups.** Regard abelian groups as $\mathbb Z$-modules. In $(\mathbb Z/4)\otimes_{\mathbb Z}(\mathbb Z/6)$, put $e=\bar 1\otimes\bar 1$. Every pure tensor $\bar a\otimes\bar b$ equals $ab\,e$, so $e$ generates the tensor product. Since $4e=6e=0$, we have $2e=0$. Could $e$ itself vanish? The homomorphism induced by the bilinear map $(\bar a,\bar b)\mapsto ab\bmod 2$ sends $e$ to the nonzero element of $\mathbb Z/2$, so $e$ has order exactly $2$.

More generally, for positive integers $m,n$ put $d=\gcd(m,n)$. By Bézout's identity, the order of the corresponding generator $\bar 1\otimes\bar 1$ divides $d$. Since $d$ divides both $m$ and $n$, the product modulo $d$ depends only on the two residue classes. The resulting homomorphism sends the generator to $\bar 1$ of order $d$ in $\mathbb Z/d$, so it is an isomorphism
$$
(\mathbb Z/m)\otimes_{\mathbb Z}(\mathbb Z/n)\xrightarrow{\sim}\mathbb Z/d,\qquad\bar a\otimes\bar b\mapsto ab\bmod d.
$$

**A divisible group tensored with a torsion group.** Let $G$ be a divisible abelian group and $T$ a torsion abelian group. Given $g\otimes t\in G\otimes_{\mathbb Z}T$, first choose $n\ge1$ with $nt=0$, then $h\in G$ with $nh=g$. Thus
$$
g\otimes t=(nh)\otimes t=h\otimes(nt)=0.
$$
Since pure tensors generate, $G\otimes_{\mathbb Z}T=0$. In particular, $\mathbb Q\otimes_{\mathbb Z}(\mathbb Z/n)=0$ for every positive integer $n$.

## Properties

**Symmetric monoidal structure.** The tensor product makes $\mathsf{Mod}_R$ a [[symmetric-monoidal-category|symmetric monoidal category]] with unit $R$ and symmetry given by $m\otimes n\mapsto n\otimes m$.

**Tensor–Hom adjunction.** Given a bilinear map $b\colon M\times N\to P$, fix $m\in M$ to obtain a linear map $b(m,-)\colon N\to P$. As $m$ varies, this gives a linear map
$$
M\longrightarrow \operatorname{Hom}_R(N,P),\qquad m\longmapsto b(m,-).
$$
Conversely, each linear map $f\colon M\to\operatorname{Hom}_R(N,P)$ gives a bilinear map by $b(m,n)=f(m)(n)$. The universal property of the tensor product now gives a natural isomorphism
$$
\begin{aligned}
\operatorname{Hom}_R(M\otimes_R N,P)
&\cong\operatorname{Hom}_R(M,\operatorname{Hom}_R(N,P)),\\
\varphi&\longmapsto\bigl(m\mapsto(n\mapsto\varphi(m\otimes n))\bigr).
\end{aligned}
$$
Thus for fixed $N$ the functor $(-)\otimes_R N$ is left adjoint to $\operatorname{Hom}_R(N,-)$. Left adjoints preserve all small colimits, including direct sums and [[cokernel|cokernels]]. In an exact sequence $A\to B\to C\to 0$, the map $B\to C$ is the cokernel of $A\to B$. The sequence therefore remains exact after tensoring with $N$. This is the right exactness of the tensor product.

**Tensoring with a quotient ring.** For an ideal $I$ of $R$, tensor the exact sequence
$$
0\longrightarrow I\longrightarrow R\longrightarrow R/I\longrightarrow 0
$$
with $M$. Right exactness and the identification $R\otimes_R M\cong M$ give the exact sequence
$$
I\otimes_R M\longrightarrow M\longrightarrow (R/I)\otimes_R M\longrightarrow0.
$$
The first map sends $a\otimes m$ to $am$ and has image $IM$. Hence
$$
(R/I)\otimes_R M\cong M/IM,\qquad\bar r\otimes m\longmapsto rm+IM.
$$
The inverse sends $m+IM$ to $\bar 1\otimes m$.

**Tensor products need not preserve injections.** Why did we drop the zero at the left end when tensoring with $M$? Take $R=\mathbb Z$, $I=2\mathbb Z$ and $M=\mathbb Z/2$. Identifying $\mathbb Z$ with $I$ by $a\mapsto 2a$ turns the inclusion $I\hookrightarrow R$ into multiplication by $2$. The original short exact sequence becomes
$$
0\longrightarrow\mathbb Z\xrightarrow{2}\mathbb Z
\longrightarrow\mathbb Z/2\longrightarrow 0.
$$
After tensoring with $\mathbb Z/2$, multiplication by $2$ becomes the zero map, which is no longer injective. The resulting exact sequence is
$$
\mathbb Z/2\xrightarrow{0}\mathbb Z/2
\xrightarrow{\sim}\mathbb Z/2\longrightarrow 0.
$$

## Connections

**Extension of scalars and affine fiber products.** For a commutative $R$-algebra $B$, [[extension-of-scalars|extension of scalars]] along $R\to B$ takes an $R$-module $M$ to the $B$-module $B\otimes_R M$. If $A$ is also a commutative $R$-algebra, $A\otimes_R B$ has multiplication and unit given by
$$
\begin{aligned}(a\otimes b)(a'\otimes b')&=aa'\otimes bb',\\1&=1\otimes1.\end{aligned}
$$
Multiplication respects the bilinearity relations in each factor, so it is well defined on the tensor product.

Let $T$ be a commutative ring and let $x$ and $y$ be $T$-points of $\operatorname{Spec}A$ and $\operatorname{Spec}B$, respectively. When do they determine a $T$-point of $\operatorname{Spec}(A\otimes_R B)$?

![Compatible maps from the spectrum of T to the spectra of A and B determine a unique map to the spectrum of their tensor product over R.](#fig-2)
*Let $\alpha\colon R\to A$ and $\beta\colon R\to B$. The projections $p_A,p_B$ are induced by $a\mapsto a\otimes1$ and $b\mapsto1\otimes b$. There is a unique dashed map making the diagram commute precisely when the two composites from $\operatorname{Spec}T$ to $\operatorname{Spec}R$ agree.*

Write $\varphi\colon A\to T$ and $\psi\colon B\to T$ for the ring maps corresponding to $x$ and $y$. If $\varphi\circ\alpha=\psi\circ\beta$, the common composite makes $T$ an $R$-algebra. Then the map $(a,b)\mapsto\varphi(a)\psi(b)$ is $R$-bilinear and gives a linear map
$$
A\otimes_R B\longrightarrow T,\qquad a\otimes b\longmapsto\varphi(a)\psi(b).
$$
By the multiplication formula and commutativity of $T$, this map preserves products and the unit. It is the only possible ring map with the prescribed restrictions since $a\otimes b=(a\otimes1)(1\otimes b)$. This identifies $A\otimes_R B$ with the [[pushout]] of $A\leftarrow R\to B$ in commutative rings. For every test ring $T$ we have a natural bijection
$$
\bigl(\operatorname{Spec}(A\otimes_R B)\bigr)(T)
\cong(\operatorname{Spec} A)(T)
\times_{(\operatorname{Spec}R)(T)}(\operatorname{Spec} B)(T).
$$
For an arbitrary test scheme, construct the dashed map on each member of an affine open cover. Uniqueness lets us glue these maps, so the square in the diagram is a pullback.

**Derived tensor products and intersection multiplicity.** Recall the short exact sequence with multiplication by $2$. It gives a free resolution of $\mathbb Z/2$. Tensoring its two free terms with $\mathbb Z/2$ yields a complex representing the [[derived-tensor-product|derived tensor product]] $(\mathbb Z/2)\otimes^{\mathbf L}_{\mathbb Z}(\mathbb Z/2)$,
$$
0\longrightarrow\underbrace{\mathbb Z/2}_{C_1}\xrightarrow{0}\underbrace{\mathbb Z/2}_{C_0}\longrightarrow0.
$$
Its first homology is the kernel of the zero map $C_1\to C_0$, so $\operatorname{Tor}^{\mathbb Z}_1(\mathbb Z/2,\mathbb Z/2)\cong\mathbb Z/2$. In general, for $R$-modules $M,N$ and $i\ge 0$,
$$
H_i(M\otimes_R^{\mathbf L}N)\cong\operatorname{Tor}_i^R(M,N),\quad H_0\cong M\otimes_R N.
$$
Let $R$ be a regular local ring and let $M,N$ be finitely generated $R$-modules such that $M\otimes_R N$ has finite length. Write $\ell_R$ for length as an $R$-module. Serre's intersection multiplicity is
$$
\chi^R(M,N)=\sum_{i\ge 0}(-1)^i\ell_R(\operatorname{Tor}_i^R(M,N)).
$$
The global dimension of $R$ is $\dim R$, so only finitely many terms can be nonzero. Each module $\operatorname{Tor}_i^R(M,N)$ is finitely generated, and localization shows that its support lies in
$$
\operatorname{Supp} M\cap\operatorname{Supp}N=\operatorname{Supp}(M\otimes_R N).
$$
To see the equality, take a point in both supports. By Nakayama's lemma, the fibers of both modules at this point are nonzero, so their tensor product over the residue field is nonzero. Since $M\otimes_R N$ has finite length, its support is contained in the closed point. Hence each $\operatorname{Tor}$ module has finite length.

## Supplements

### Which $R$-modules are dualizable?

**Symmetric monoidal duality and triangle identities.** An $R$-module $P$ is dualizable in $(\mathsf{Mod}_R,\otimes_R,R)$ if there exist an $R$-module $Q$, an evaluation map $\varepsilon\colon Q\otimes_R P\to R$ and a coevaluation map $\eta\colon R\to P\otimes_R Q$ satisfying the two triangle identities below. All tensor products are over $R$, and $1$ denotes an identity map. We suppress the associativity and unit isomorphisms.

![The triangle identities recover the identity maps of P and Q.](#fig-triangles)
*For $P$, apply coevaluation on the left and evaluation on the right. For $Q$, apply coevaluation on the right and evaluation on the left.*

**A dualizable module is a summand of a finite free module.** Why does dualizability put a bound on the number of generators needed? Write $\eta(1)$ as a finite sum $\sum_{i=1}^r p_i\otimes q_i$ and put $\lambda_i(p)=\varepsilon(q_i\otimes p)$. The first triangle identity gives $p=\sum_{i=1}^r\lambda_i(p)p_i$. Thus the maps $P\xrightarrow{\alpha}R^r\xrightarrow{\beta}P$ defined by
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

```tikz fig-multiply
\begin{tikzcd}[column sep=4.0em,row sep=2.5em]
\mathbb R\times\mathbb R \arrow[r,"\mu"]\arrow[dr,"b"'] & \mathbb R \arrow[d,dashed,"L",teal!65!black]\\
& P
\end{tikzcd}
```

```tikz fig-1
\begin{tikzcd}[column sep=4.0em,row sep=2.5em]
M\times N \arrow[r,"\tau"]\arrow[dr,"b"'] & M\otimes_R N \arrow[d,dashed,"{\widetilde b}",teal!65!black]\\
& P
\end{tikzcd}
```

```tikz fig-triangles
\begin{tikzcd}[column sep=0.4em,row sep=1.8em]
P \arrow[rr,"\operatorname{id}_P"] \arrow[dr,"{\eta\otimes1}"'] && P\\
& P\otimes Q\otimes P\arrow[ur,"{1\otimes\varepsilon}"']&\\[0.2em]
Q \arrow[rr,"\operatorname{id}_Q"] \arrow[dr,"{1\otimes\eta}"'] && Q\\
& Q\otimes P\otimes Q\arrow[ur,"{\varepsilon\otimes1}"']&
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
