+++
order = 5
catalog_order = 1
related = ["enriched-category", "kernel", "cokernel", "exact-sequence", "derived-category", "quasi-coherent-sheaf", "zero-object"]
aliases = ["阿贝尔范畴"]
keywords = ["Abel 群-范畴", "预加性范畴", "Ab-范畴", "Ab-enriched category", "preadditive category", "additive category", "双积", "biproduct", "加性范畴", "加法范畴", "第一同构定理", "first isomorphism theorem"]
glossary = ["I:abelian category"]
tags = ["GL7W"]

[[references]]
author = "The Stacks Project Authors"
title = "Preadditive and additive categories"
url = "https://stacks.math.columbia.edu/tag/09SE"
lang = "en"
locators = [{locator = "§12.3, Definitions 12.3.1 and 12.3.8, Lemma 12.3.4"}]

[[references]]
author = "The Stacks Project Authors"
title = "Abelian categories"
url = "https://stacks.math.columbia.edu/tag/00ZX"
lang = "en"
locators = [{locator = "Definition 12.5.1"}]
+++

# Abel 范畴

**Abel 范畴**是满足第一同构定理的加性范畴。典型的例子是环 $R$ 上的左模范畴。给定左 $R$-模 $M,N$，从 $M$ 到 $N$ 的同态可以逐点相加。有限个左 $R$-模还可以取直和。这两种运算体现了模范畴的加性。

现在取模同态 $f\colon M\to N$。它的像 $f(M)$ 是 $N$ 的子模，也可以看成 $M$ 的商模。事实上，$M$ 中的元素 $x,y$ 在 $f$ 下有相同的像，当且仅当 $x-y\in\ker f$。因此 $f$ 诱导同构
$$
M/\ker f\xrightarrow{\;\sim\;} f(M),\qquad [x]\longmapsto f(x).
$$
这就是模的第一同构定理。

如果不借助元素，怎样用核与余核来描述这里的商模和像？

## 定义

::: definition [Abel 群-范畴] {#def-preadditive}
**Abel 群-范畴**也称**预加性范畴**，是以 Abel 群为映射对象的[[enriched-category|充实范畴]]。这里所用的幺半范畴是
$$
(\mathsf{Ab},\otimes_{\mathbb Z},\mathbb Z).
$$
其中 $\otimes_{\mathbb Z}$ 是 Abel 群的通常张量积，单位对象是 $\mathbb Z$。

具体地说，在这样的经典范畴 $\mathcal C$ 中，每个态射集 $\mathcal C(A,B)$ 都带有 Abel 群结构，复合对两个变元分别可加。
:::

例如，从 $M$ 到 $N$ 的模同态在逐点加法下构成 Abel 群，模同态的复合对加法满足左右分配律。

由张量积的泛性质，任意 Abel 群-范畴 $\mathcal C$ 中的复合都给出群同态
$$
\begin{aligned}
\mathcal C(B,C)\otimes_{\mathbb Z}\mathcal C(A,B)
   &\longrightarrow\mathcal C(A,C),\\
g\otimes f &\longmapsto g\circ f.
\end{aligned}
$$
单位同态 $\mathbb Z\to\mathcal C(A,A)$ 把 $1$ 送到恒等态射 $1_A$。结合律和单位律就是原来范畴中复合所满足的等式。

每个态射群的零元给出**零态射**。有了零态射，未必就有[[zero-object|零对象]]。例如，考虑只有一个对象 $*$ 的范畴，令 $\mathcal C(*,*)=\mathbb Z$，以整数乘法为复合。乘法对加法满足分配律，所以这是 Abel 群-范畴。但 $*$ 有不同的自态射 $0$ 和 $1$，因而不是零对象。

::: definition [加性范畴] {#def-additive}
具有有限直和的 Abel 群-范畴称为**加性范畴**。这等价于要求它有零对象（空直和），并且任意两个对象都有直和。

$A$ 和 $B$ 的**直和**由对象 $A\oplus B$ 和下图中的包含态射与投影组成。

![包含态射由 A 和 B 分别指向直和，投影由直和分别指向 A 和 B。](#fig-sum)

这些态射须满足
$$
\begin{aligned}
p_Ai_A&=1_A,&p_Bi_B&=1_B,\\
p_Ai_B&=0,&p_Bi_A&=0,
\end{aligned}
$$
$$
i_Ap_A+i_Bp_B=1_{A\oplus B}.
$$
:::

这些等式如何把态射的加法和对象的直和联系起来？在模范畴中，给定同态 $f\colon T\to A$ 和 $g\colon T\to B$，可以把它们合在一起，得到同态 $h\colon T\to A\oplus B$。对 $x\in T$，有
$$
\begin{aligned}
 h(x)&=(f(x),g(x))\\
     &=(f(x),0)+(0,g(x))\\
     &=(i_Af)(x)+(i_Bg)(x).
\end{aligned}
$$
由于模同态逐点相加，最后一行正是同态 $i_Af+i_Bg$ 在 $x$ 处的值。把 $h$ 写成两个态射的和，就不必再提元素了。在任意加性范畴中，给定 $f\colon T\to A$ 和 $g\colon T\to B$，都可以令
$$
h=i_Af+i_Bg\colon T\to A\oplus B.
$$
由直和定义中的前四个等式可知 $p_Ah=f$，$p_Bh=g$。若 $u$ 也有这两个分量，则由最后一个等式得
$$
u=(i_Ap_A+i_Bp_B)u=i_Af+i_Bg=h.
$$
这正是积的泛性质。对偶地，直和也满足[[coproduct|余积]]的泛性质，因而又称**双积**。

::: definition [Abel 范畴] {#def-abelian}
满足第一同构定理的加性范畴称为 **Abel 范畴**。

这里的第一同构定理要求每个态射 $f\colon A\to B$ 都有[[kernel|核]] $i$ 和[[cokernel|余核]] $p$。$f$ 的**余像**和**像**分别定义为
$$
\operatorname{coim}f=\operatorname{coker}i,\qquad
\operatorname{im}f=\ker p.
$$
定理还要求对每个 $f$，下图中从余像到像的典范态射 $\bar f$ 都是同构。

![上排是态射 f 及其核 i 和余核 p。从 A 出发，先经 q 到余像，再沿虚线到像，最后经 j 到 B。](#fig-1)
*$q$ 是 $i$ 的余核，$j$ 是 $p$ 的核。虚线由 $j\bar f q=f$ 唯一确定。*
:::

在开头的例子中，模同态 $f\colon M\to N$ 的余像就是商模 $M/\ker f$，像就是子模 $f(M)$。对于一般的态射 $f$，怎样构造图中虚线所示的态射 $\bar f$？

因为 $fi=0$，存在唯一的 $r\colon\operatorname{coim}f\to B$ 使得 $f=rq$。此时 $prq=pf=0$。由于 $q$ 是满态射，便有 $pr=0$，所以 $r$ 唯一地经 $j$ 分解为 $r=j\bar f$。

## 例子

**模.** 设 $f\colon M\to N$ 是模同态。图中的 $q$ 是商映射 $M\to M/\ker f$，$p$ 是商映射 $N\to N/f(M)$。由于 $p$ 的核恰好是 $f(M)$，$j$ 就是包含映射 $f(M)\hookrightarrow N$。虚线所示的典范态射为
$$
\bar f\colon M/\ker f\longrightarrow f(M),\qquad [x]\longmapsto f(x).
$$
由于 $f(x)=f(y)$ 当且仅当 $x-y\in\ker f$，逆映射 $f(x)\mapsto[x]$ 有良定义。这就证明了模的第一同构定理，因而模范畴是 Abel 范畴。

**Abel 群.** 在 $\mathsf{Ab}$ 中，取 $f\colon\mathbb Z\to\mathbb Z/6\mathbb Z$，$n\mapsto[2n]$。$f$ 的核为 $3\mathbb Z$，余核映射是模 $2$ 约化。这个约化映射的核由三个偶数类组成，故典范同构为
$$
\bar f\colon\mathbb Z/3\mathbb Z\xrightarrow{\;\sim\;}\{[0],[2],[4]\},\quad[n]\longmapsto[2n].
$$

**无挠 Abel 群.** 对于给定的 $f$，若已知它的余像和像同构，能否断定 $\bar f$ 就是同构？在无挠 Abel 群组成的满子范畴 $\mathsf{Ab}_{\mathrm{tf}}$ 中，乘二映射 $g\colon\mathbb Z\to\mathbb Z$ 的核与余核都为零。余核为零，是因为从 $\mathbb Z/2\mathbb Z$ 到无挠群的同态只能是零同态。这样，$g$ 的余像和像都是 $\mathbb Z$，但典范态射 $\bar g$ 仍是乘二映射，$1$ 没有原像。因此这个加性范畴不是 Abel 范畴。

**Banach 空间.** 在 Banach 空间与有界线性映射组成的范畴中，考虑包含映射 $\ell^1\hookrightarrow\ell^2$。由于 $\ell^1$ 包含所有有限支撑的序列，它在 $\ell^2$ 中稠密。不过，$(1/n)_{n\ge 1}$ 属于 $\ell^2$ 而不属于 $\ell^1$。求余核要对值域的闭包取商，所以余核是 $\ell^2/\overline{\ell^1}=0$。范畴中的像是 $\ell^2$，余像是 $\ell^1$，典范态射就是原来的包含映射，因而也不可逆。

## 性质

**单态射与满态射.** 在 Abel 范畴中，若 $f\colon A\to B$ 是单态射，则 $\ker f=0$，余像是 $A$。由第一同构定理，$f$ 就是其余核的核。对偶地，每个满态射都是其核的余核。若 $f$ 既是单态射又是满态射，则分解中的 $q,j$ 都是同构，故 $f$ 也是同构。

**有限极限与有限余极限.** 有限直和同时给出有限积和有限余积。对平行态射 $u,v$，又有
$$
\operatorname{eq}(u,v)=\ker(u-v),\qquad\operatorname{coeq}(u,v)=\operatorname{coker}(u-v).
$$
由此可构造所有有限极限和有限余极限。满态射沿任意态射拉回仍是满态射，单态射沿任意态射推出仍是单态射。

**链复形的同调.** 设 $C_\bullet$ 是 Abel 范畴中的链复形。由 $d_n d_{n+1}=0$，$\operatorname{im}d_{n+1}$ 是 $\ker d_n$ 的子对象。将 $\ker d_n$ 对这个子对象取商，就得到复形的**第 $n$ 次同调**，即
$$
H_n(C_\bullet)=\operatorname{coker}\!\bigl(\operatorname{im}d_{n+1}\hookrightarrow\ker d_n\bigr).
$$
对复形的[[exact-sequence|短正合列]]
$$
0\to A_\bullet\to B_\bullet\to C_\bullet\to 0,
$$
蛇引理给出连接态射 $\partial_n$，把各次同调连成长正合列。

![长正合列依次经过 A、B、C 的第 n 次同调。连接态射从 C 的第 n 次同调指向 A 的第 n−1 次同调。随后两支箭头由原短正合列中从 A 到 B、从 B 到 C 的映射在第 n−1 次同调上诱导。](#fig-2 "preview")

## 关联

**拟凝聚层.** 两个局部自由层之间的态射，其余核未必局部自由。例如，设 $k$ 是域，$t$ 是仿射直线 $X=\mathbb A^1_k$ 的坐标。$\mathcal O_X\xrightarrow{\cdot t}\mathcal O_X$ 的余核是 $\mathcal O_X/(t)$，只支撑在原点。它在原点的茎中有非零元 $1\bmod t$，乘以 $t$ 就变成零。自由的 $k[t]_{(t)}$-模中没有这样的元素。在[[quasi-coherent-sheaf|拟凝聚层]]范畴 $\mathsf{QCoh}(X)$ 中，核和余核都可以在仿射开集上按模来计算。模的第一同构定理在每个仿射开集上都成立，所以 $\mathsf{QCoh}(X)$ 是 Abel 范畴。

**导出范畴.** 将 Abel 范畴 $\mathcal A$ 中的链复形按拟同构作无穷范畴意义下的局部化，得到稳定导出范畴 $\mathcal D(\mathcal A)$。把对象看作集中在第零次的复形，便把 $\mathcal A$ 等同于标准 $t$-结构的心脏。

## 补充

### 无挠 Abel 群中，乘二映射的余核为什么是零？

无挠 Abel 群的有限直和仍然无挠，子群也无挠。因而 $\mathsf{Ab}_{\mathrm{tf}}$ 是加性范畴，核仍按 Abel 群来算。余核却不能一概这样算，因为无挠群的商群可能有挠元。

---

设 $u\colon A\to B$ 是无挠 Abel 群之间的同态，记 $Q=B/u(A)$，$T(Q)$ 为 $Q$ 的挠子群。若 $D$ 无挠，同态 $v\colon B\to D$ 满足 $vu=0$，则 $v$ 唯一地经 $Q$ 分解。由于挠元只能映到零，所得的 $Q\to D$ 又唯一地经 $Q/T(Q)$ 分解。这个商群确实无挠。若 $[x]\in Q/T(Q)$ 满足 $n[x]=0$，其中 $n$ 是正整数，则 $nx\in T(Q)$。于是存在正整数 $m$ 使得 $mnx=0$，故 $x\in T(Q)$，即 $[x]=0$。

![从 B 到无挠群 D 的同态 v 先经商群 Q 分解。虚线从 Q 的商群 Q/T(Q) 指向 D。](#fig-3)
*图中各态射都在 $\mathsf{Ab}$ 中。商群 $Q$ 未必无挠。在无挠 Abel 群范畴中，$u$ 的余核映射是复合 $B\to Q\to Q/T(Q)$。*

这正是余核的泛性质，所以
$$
\operatorname{coker}_{\mathsf{Ab}_{\mathrm{tf}}}u\cong Q/T(Q).
$$

---

取 $g\colon\mathbb Z\to\mathbb Z$ 为乘二映射。此时 $Q=\mathbb Z/2\mathbb Z$ 全由挠元组成，因而余核为零。由于核也是零，分解图中的 $q,j$ 都可以取恒等态射。

![图中两个竖直方向的态射均为恒等态射。下方的虚线和上方的实线都将整数乘以二。](#fig-4)
*在无挠 Abel 群范畴中，乘二映射的余像和像都是 $\mathbb Z$。虚线所示的比较态射仍是乘二映射，因而不可逆。*

这样，$g$ 同时是单态射和满态射，却没有逆。再看集中在第 $1$ 次和第 $0$ 次的二项复形
$$
0\longrightarrow\mathbb Z\xrightarrow{\cdot 2}\mathbb Z\longrightarrow0.
$$
若在无挠 Abel 群范畴中仍按上面的公式计算同调，就会得到 $H_1=H_0=0$。这是因为 $g$ 的核为零，而它在这个范畴中的像是整个 $\mathbb Z$。

# abelian category

An **abelian category** is an additive category in which the first isomorphism theorem holds. A standard example is the category of left modules over a ring $R$. For any two such modules $M$ and $N$, we can add homomorphisms from $M$ to $N$ pointwise. We can also form finite direct sums. These two operations give the category its additive structure.

Now take a homomorphism $f\colon M\to N$. Its image $f(M)$ is a submodule of $N$, but we can also describe it as a quotient of $M$. Indeed, $f(x)=f(y)$ precisely when $x-y\in\ker f$. Thus $f$ induces an isomorphism
$$
M/\ker f\xrightarrow{\;\sim\;} f(M),\qquad [x]\longmapsto f(x).
$$
This is the first isomorphism theorem for modules.

How can we describe the quotient and the image in terms of kernels and cokernels without referring to elements?

## Definition

::: definition [Preadditive category] {#def-preadditive}
A **preadditive category**, also called an **Ab-enriched category**, is an [[enriched-category|enriched category]] over the monoidal category of abelian groups
$$
(\mathsf{Ab},\otimes_{\mathbb Z},\mathbb Z).
$$
The tensor product is the usual one over $\mathbb Z$, and the unit is $\mathbb Z$.

In concrete terms, each morphism set $\mathcal C(A,B)$ of an ordinary category $\mathcal C$ carries an abelian group structure, and composition is additive in each variable.
:::

For example, module homomorphisms from $M$ to $N$ form an abelian group under pointwise addition, and composition distributes over addition on both sides.

In any preadditive category $\mathcal C$, the universal property of the tensor product lets us express composition as a homomorphism
$$
\begin{aligned}
\mathcal C(B,C)\otimes_{\mathbb Z}\mathcal C(A,B)
   &\longrightarrow\mathcal C(A,C),\\
g\otimes f &\longmapsto g\circ f.
\end{aligned}
$$
The unit map $\mathbb Z\to\mathcal C(A,A)$ sends $1$ to the identity $1_A$. Associativity and the unit laws follow from the corresponding laws in $\mathcal C$.

The zero element of each morphism group gives a **zero morphism**. There need not be a [[zero-object|zero object]]. For instance, take a category with a single object $*$, with $\mathcal C(*,*)=\mathbb Z$ and composition given by multiplication. Distributivity makes this category preadditive. The distinct endomorphisms $0$ and $1$ show that $*$ is not a zero object.

::: definition [Additive category] {#def-additive}
An **additive category** is a preadditive category with finite direct sums. Equivalently, one can require a zero object (the empty direct sum) and all binary direct sums.

A **direct sum** of $A$ and $B$ consists of an object $A\oplus B$ and the inclusions and projections shown below.

![Two inclusions go from A and B to their direct sum, and two projections go back to A and B.](#fig-sum)

These morphisms must satisfy
$$
\begin{aligned}
p_Ai_A&=1_A,&p_Bi_B&=1_B,\\
p_Ai_B&=0,&p_Bi_A&=0,
\end{aligned}
$$
$$
i_Ap_A+i_Bp_B=1_{A\oplus B}.
$$
:::

How do these equations relate the addition of morphisms to direct sums? For modules, we can pair two homomorphisms $f\colon T\to A$ and $g\colon T\to B$ to obtain $h\colon T\to A\oplus B$. For $x\in T$ we have
$$
\begin{aligned}
h(x)&=(f(x),g(x))\\
    &=(f(x),0)+(0,g(x))\\
    &=(i_Af)(x)+(i_Bg)(x).
\end{aligned}
$$
Since homomorphisms add pointwise, the last line is the value of $i_Af+i_Bg$ at $x$. This description of $h$ as a sum makes sense without referring to elements. Given morphisms $f\colon T\to A$ and $g\colon T\to B$ in any additive category, we can therefore set
$$
h=i_Af+i_Bg\colon T\to A\oplus B.
$$
The first four identities in the definition of a direct sum give $p_Ah=f$ and $p_Bh=g$. If $u$ has the same components, the last identity gives
$$
u=(i_Ap_A+i_Bp_B)u=i_Af+i_Bg=h.
$$
This is the universal property of a product. Dually, the direct sum is also a [[coproduct|coproduct]], hence the name **biproduct**.

::: definition [Abelian category] {#def-abelian}
An **abelian category** is an additive category in which the first isomorphism theorem holds.

Here the theorem requires every morphism $f\colon A\to B$ to have a [[kernel|kernel]] $i$ and a [[cokernel|cokernel]] $p$. The **coimage** and **image** of $f$ are defined by
$$
\operatorname{coim}f=\operatorname{coker} i,\qquad \operatorname{im}f=\ker p.
$$

For every $f$, the canonical map $\bar f$ from the coimage to the image must be an isomorphism.

![The top row displays f with its kernel i and cokernel p. The lower route runs through q, the dashed arrow from coimage to image, and j.](#fig-1)
*Here $q$ is the cokernel of $i$ and $j$ is the kernel of $p$. The equation $j\bar f q=f$ determines the dashed arrow uniquely.*
:::

For the module homomorphism $f\colon M\to N$ above, the coimage is the quotient $M/\ker f$ and the image is the submodule $f(M)$. How do we construct the dashed arrow $\bar f$ for a general morphism $f$?

Since $fi=0$, there is a unique $r\colon\operatorname{coim}f\to B$ such that $f=rq$. We have $prq=pf=0$, so $pr=0$ because $q$ is an epimorphism. Thus $r$ factors uniquely through $j$ as $r=j\bar f$.

## Examples

**Modules.** For a homomorphism $f\colon M\to N$, the maps $q$ and $p$ in the diagram are the quotient maps $M\to M/\ker f$ and $N\to N/f(M)$, respectively. Since the kernel of $p$ is $f(M)$, the map $j$ is the inclusion $f(M)\hookrightarrow N$. The dashed arrow is therefore
$$
\bar f\colon M/\ker f\longrightarrow f(M),\qquad [x]\longmapsto f(x).
$$
Since $f(x)=f(y)$ exactly when $x-y\in\ker f$, the inverse $f(x)\mapsto[x]$ is well defined. This proves the first isomorphism theorem for modules, so the category of modules is abelian.

**Abelian groups.** In $\mathsf{Ab}$ let $f\colon\mathbb Z\to\mathbb Z/6\mathbb Z$ send $n$ to $[2n]$. Its kernel is $3\mathbb Z$ and its cokernel map is reduction modulo $2$. The kernel of this reduction consists of the three even classes, so the canonical isomorphism is
$$
\bar f\colon\mathbb Z/3\mathbb Z\xrightarrow{\;\sim\;}\{[0],[2],[4]\},\quad[n]\longmapsto[2n].
$$

**Torsion-free abelian groups.** If the coimage and the image of a given morphism $f$ are isomorphic, must the canonical map $\bar f$ be an isomorphism? In the full subcategory $\mathsf{Ab}_{\mathrm{tf}}$ of torsion-free abelian groups, consider the map $g\colon\mathbb Z\to\mathbb Z$ given by multiplication by two. Its kernel is zero. Its cokernel is also zero because every homomorphism from $\mathbb Z/2\mathbb Z$ to a torsion-free group is zero. The coimage and the image of $g$ are both $\mathbb Z$, but $\bar g$ is still multiplication by two, and $1$ has no preimage. Thus this additive category is not abelian.

**Banach spaces.** In the category of Banach spaces and bounded linear maps, consider the inclusion $\ell^1\hookrightarrow\ell^2$. The space $\ell^1$ contains all finitely supported sequences, so it is dense in $\ell^2$. Yet $(1/n)_{n\ge 1}$ lies in $\ell^2$ and not in $\ell^1$. The cokernel is the quotient $\ell^2/\overline{\ell^1}$ by the closure of the range, so it is zero. The categorical image is $\ell^2$ and the coimage is $\ell^1$. The canonical map is the original inclusion, which again fails to be invertible.

## Properties

**Monomorphisms and epimorphisms.** In an abelian category a monomorphism $f\colon A\to B$ has zero kernel and coimage $A$. By the first isomorphism theorem, $f$ is the kernel of its cokernel. Dually, every epimorphism is the cokernel of its kernel. If $f$ is both monic and epic, $q$ and $j$ in the factorization are isomorphisms, so $f$ is an isomorphism as well.

**Finite limits and colimits.** Finite biproducts provide both finite products and finite coproducts. For parallel maps $u,v$ we have
$$
\operatorname{eq}(u,v)=\ker(u-v),\qquad\operatorname{coeq}(u,v)=\operatorname{coker}(u-v).
$$
These suffice to construct all finite limits and colimits. Pullbacks preserve epimorphisms and pushouts preserve monomorphisms.

**Homology of a chain complex.** Let $C_\bullet$ be a chain complex in an abelian category. Since $d_n d_{n+1}=0$, the image of $d_{n+1}$ is a subobject of the kernel of $d_n$. Taking the quotient gives
$$
H_n(C_\bullet)=\operatorname{coker}\!\bigl(\operatorname{im}d_{n+1}\hookrightarrow\ker d_n\bigr).
$$
For a [[exact-sequence|short exact sequence]] of complexes
$$
0\to A_\bullet\to B_\bullet\to C_\bullet\to 0,
$$
the snake lemma supplies connecting morphisms $\partial_n$ joining the homology objects in a long exact sequence.

![The long exact sequence passes through the degree n homology of A, B and C. The connecting morphism goes from the degree n homology of C to the degree n−1 homology of A. The next two arrows are induced in degree n−1 by the maps from A to B and from B to C in the original short exact sequence.](#fig-2 "preview")

## Connections

**Quasi-coherent sheaves.** The cokernel of a map between locally free sheaves need not be locally free. For example, let $t$ be the coordinate on the affine line $X=\mathbb A^1_k$ over a field $k$. The cokernel of $\mathcal O_X\xrightarrow{\cdot t}\mathcal O_X$ is $\mathcal O_X/(t)$, supported at the origin. In the stalk at the origin, multiplication by $t$ kills the nonzero class of $1$. This cannot happen in a free $k[t]_{(t)}$-module. In the category $\mathsf{QCoh}(X)$ of [[quasi-coherent-sheaf|quasi-coherent sheaves]], kernels and cokernels can be computed on affine opens using modules. The first isomorphism theorem holds on each such open, so $\mathsf{QCoh}(X)$ is abelian.

**Derived categories.** The $\infty$-categorical localization of chain complexes in an abelian category $\mathcal A$ at quasi-isomorphisms gives the stable derived category $\mathcal D(\mathcal A)$. Viewing objects as complexes concentrated in degree zero identifies $\mathcal A$ with the heart of the standard $t$-structure.

## Supplements

### Why does multiplication by two have zero cokernel among torsion-free abelian groups?

Finite direct sums and subgroups of torsion-free abelian groups are torsion-free. Thus $\mathsf{Ab}_{\mathrm{tf}}$ is additive and kernels are computed as in $\mathsf{Ab}$. Cokernels require more care because a quotient may have torsion.

---

Let $u\colon A\to B$ be a homomorphism of torsion-free abelian groups. Write $Q=B/u(A)$ and let $T(Q)$ be its torsion subgroup. If $D$ is torsion-free and $v\colon B\to D$ satisfies $vu=0$, then $v$ factors uniquely through $Q$. Since torsion elements must map to zero, the induced map $Q\to D$ factors uniquely through $Q/T(Q)$. To see that this quotient is torsion-free, suppose $[x]\in Q/T(Q)$ satisfies $n[x]=0$ for some positive integer $n$. Then $nx\in T(Q)$, so $mnx=0$ for some positive integer $m$. Thus $x\in T(Q)$ and $[x]=0$.

![The map v from B to D first factors through Q. The dashed arrow goes from the torsion-free quotient of Q to D.](#fig-3)
*The diagram lies in $\mathsf{Ab}$. The quotient $Q$ may have torsion. In the category of torsion-free abelian groups, the cokernel map of $u$ is the composite $B\to Q\to Q/T(Q)$.*

This is the universal property of the cokernel, so
$$
\operatorname{coker}_{\mathsf{Ab}_{\mathrm{tf}}}u\cong Q/T(Q).
$$

---

Take $g\colon\mathbb Z\to\mathbb Z$ to be multiplication by two. The quotient $Q=\mathbb Z/2\mathbb Z$ is all torsion, so the cokernel vanishes. Since the kernel also vanishes, both $q$ and $j$ in the factorization can be taken to be identities.

![Both vertical maps are identities. The dashed map below and the solid map above both multiply integers by two.](#fig-4)
*In torsion-free abelian groups, multiplication by two has both coimage and image equal to $\mathbb Z$. The dashed comparison map is multiplication by two again, so it is not invertible.*

Thus $g$ is both monic and epic but has no inverse. Consider the two-term complex concentrated in degrees $1$ and $0$
$$
0\longrightarrow\mathbb Z\xrightarrow{\cdot 2}\mathbb Z\longrightarrow0.
$$
Applying the homology formula above in the category of torsion-free abelian groups gives $H_1=H_0=0$. The kernel of $g$ is zero and its image in this category is all of $\mathbb Z$.

# 图源 / Figure sources

```tikz fig-sum
\begin{tikzcd}[column sep=3.1em]
A\arrow[r,shift left=0.8ex,hook,"i_A"] &
A\oplus B\arrow[l,shift left=0.8ex,two heads,"p_A"]\arrow[r,shift right=0.8ex,two heads,"p_B"'] &
B\arrow[l,shift right=0.8ex,hook',"i_B"']
\end{tikzcd}
```

```tikz fig-1
\begin{tikzcd}[column sep=2.7em, row sep=2.4em]
\ker f \arrow[r, hook, "i"] & A \arrow[r, "f"] \arrow[d, two heads, "q"'] & B \arrow[r, two heads, "p"] & \operatorname{coker} f \\
& \operatorname{coim} f \arrow[r, dashed, draw=teal!65!black, text=teal!65!black, "\bar f"'] & \operatorname{im} f \arrow[u, hook, "j"'] &
\end{tikzcd}
```

```tikz fig-2
\begin{tikzcd}[column sep=1.8em,row sep=3em]
\cdots\arrow[r]&H_n(A_\bullet)\arrow[r]&H_n(B_\bullet)\arrow[r]&H_n(C_\bullet)\arrow[dll,"\partial_n" description]&\\
&H_{n-1}(A_\bullet)\arrow[r]&H_{n-1}(B_\bullet)\arrow[r]&H_{n-1}(C_\bullet)\arrow[r]&\cdots
\end{tikzcd}
```

```tikz fig-3
\begin{tikzcd}
A\arrow[r,"u"]&B\arrow[r,two heads]\arrow[dr,"v"']&Q\arrow[r,two heads]\arrow[d]&Q/T(Q)\arrow[dl,dashed]\\
&&D&
\end{tikzcd}
```

```tikz fig-4 zh
\begin{tikzcd}[column sep=3.8em, row sep=2.4em]
0 \arrow[r, hook] & \mathbb{Z} \arrow[r, "{\cdot 2}"] \arrow[d, equal] & \mathbb{Z} \arrow[r, two heads] & 0 \\
& \mathbb{Z} \arrow[r, dashed, draw=red!62!black, text=red!62!black, "{\bar g = \cdot 2}"', "{\text{不可逆}}"] & \mathbb{Z} \arrow[u, equal] &
\end{tikzcd}
```

```tikz fig-4 en
\begin{tikzcd}[column sep=3.8em, row sep=2.4em]
0 \arrow[r, hook] & \mathbb{Z} \arrow[r, "{\cdot 2}"] \arrow[d, equal] & \mathbb{Z} \arrow[r, two heads] & 0 \\
& \mathbb{Z} \arrow[r, dashed, draw=red!62!black, text=red!62!black, "{\bar g = \cdot 2}"', "{\text{not iso.}}"] & \mathbb{Z} \arrow[u, equal] &
\end{tikzcd}
```
