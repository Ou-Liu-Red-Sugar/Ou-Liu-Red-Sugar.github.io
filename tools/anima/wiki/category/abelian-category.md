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

在模范畴里，既可以把同态相加，也可以对模取直和。这两种运算有什么联系？

给定模同态 $f,g\colon M\to N$，单凭它们的和，一般无法确定原来的两个同态。例如，若 $f\ne 0$，两对同态 $(f,0)$ 和 $(0,f)$ 不同，求和却都得到 $f$。

要想分别取回 $f$ 和 $g$，可以先用两个包含映射 $i_1,i_2\colon N\to N\oplus N$ 把 $f(x)$ 和 $g(x)$ 放在不同的分量里，再相加。这样得到的同态 $h=i_1f+i_2g$ 满足
$$
\begin{aligned}
h(x)&=(f(x),0)+(0,g(x))\\
    &=(f(x),g(x)).
\end{aligned}
$$
把 $h$ 分别与两个投影复合，就得到 $f$ 和 $g$。

在加性范畴里，态射也可以相加，对象也可以取直和。若模的第一同构定理在这里也成立，就称这个范畴为 **Abel 范畴**。

## 定义

**Abel 群-范畴.** 两个模之间的同态组成 Abel 群，复合对每个变元都可加。用[[enriched-category|充实范畴]]的语言来说，模范畴充实于 Abel 群组成的幺半范畴
$$
(\mathsf{Ab},\otimes_{\mathbb Z},\mathbb Z).
$$
充实于这个幺半范畴的范畴称为 **Abel 群-范畴**，也称**预加性范畴**。

具体地，给经典范畴 $\mathcal C$ 赋予这样的充实结构，就是在每个态射集 $\mathcal C(A,B)$ 上给定 Abel 群结构，使复合对每个变元都可加。由张量积的泛性质，复合给出群同态
$$
\begin{aligned}
\mathcal C(B,C)\otimes_{\mathbb Z}\mathcal C(A,B)
   &\longrightarrow\mathcal C(A,C),\\
g\otimes f &\longmapsto g\circ f.
\end{aligned}
$$
单位同态 $\mathbb Z\to\mathcal C(A,A)$ 把 $1$ 送到恒等态射 $1_A$。结合律和单位律就是原来范畴中复合所满足的等式。

每个态射群的零元给出**零态射**。有了零态射，未必就有[[zero-object|零对象]]。例如，考虑只有一个对象 $*$ 的范畴，令 $\mathcal C(*,*)=\mathbb Z$，以整数乘法为复合。乘法对加法满足分配律，所以这是 Abel 群-范畴。但 $*$ 有不同的自态射 $0$ 和 $1$，因而不是零对象。

**加性范畴.** 具有有限直和的 Abel 群-范畴称为**加性范畴**。空直和就是零对象。只要有零对象和任意两个对象的直和，就能构造所有有限直和。

所谓 $A,B$ 的**直和**，是指对象 $A\oplus B$ 连同下图中的包含态射和投影。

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

现在可以沿用开头的办法写出到直和的态射，两个分量的目标也可以不同。给定 $f\colon T\to A$ 和 $g\colon T\to B$，令
$$
h=i_Af+i_Bg\colon T\to A\oplus B.
$$
由前四个等式可知 $p_Ah=f$，$p_Bh=g$。若 $u$ 也有这两个分量，则由最后一个等式得
$$
u=(i_Ap_A+i_Bp_B)u=i_Af+i_Bg=h.
$$
这正是积的泛性质。对偶地，直和也满足[[coproduct|余积]]的泛性质，因而又称**双积**。

**Abel 范畴.** 满足第一同构定理的加性范畴称为 **Abel 范畴**。

这里说第一同构定理成立，已包括每个态射都有[[kernel|核]]和[[cokernel|余核]]。对 $f\colon A\to B$，记其核与余核为 $i$ 和 $p$。称下列两个对象为 $f$ 的**余像**和**像**。
$$
\operatorname{coim}f=\operatorname{coker} i,\qquad \operatorname{im}f=\ker p.
$$

![上排是态射 f 及其核 i 和余核 p。f 先经 q 映到余像，虚线从余像指向像，再经 j 映到 B。](#fig-1)
*$q$ 是 $i$ 的余核，$j$ 是 $p$ 的核。虚线由 $j\bar f q=f$ 唯一确定。*

因为 $fi=0$，存在唯一的 $r\colon\operatorname{coim}f\to B$ 使得 $f=rq$。此时 $prq=pf=0$。由于 $q$ 是满态射，便有 $pr=0$，所以 $r$ 唯一地经 $j$ 分解为 $r=j\bar f$。第一同构定理要求对每个 $f$，这样得到的典范态射 $\bar f$ 都是同构。

## 例子

**模.** 设 $f\colon M\to N$ 是模同态。图中的 $q$ 是商映射 $M\to M/\ker f$，$p$ 是商映射 $N\to N/f(M)$。在后一个商模中变成零的元素恰好组成 $f(M)$，所以 $j$ 就是包含映射 $f(M)\hookrightarrow N$。虚线所示的典范态射为
$$
\bar f\colon M/\ker f\longrightarrow f(M),\qquad [x]\longmapsto f(x).
$$
由于 $f(x)=f(y)$ 当且仅当 $x-y\in\ker f$，逆映射 $f(x)\mapsto[x]$ 有良定义。这就证明了模的第一同构定理，因而模范畴是 Abel 范畴。

**Abel 群.** 在 $\mathsf{Ab}$ 中，取 $f\colon\mathbb Z\to\mathbb Z/6\mathbb Z$，$n\mapsto[2n]$。核为 $3\mathbb Z$，余核映射是模 $2$ 约化。它的核由三个偶数类组成，故典范同构为
$$
\bar f\colon\mathbb Z/3\mathbb Z\xrightarrow{\;\sim\;}\{[0],[2],[4]\},\quad[n]\longmapsto[2n].
$$

**无挠 Abel 群.** 如果余像和像作为对象同构，能否断定 $\bar f$ 是同构？在无挠 Abel 群组成的满子范畴 $\mathsf{Ab}_{\mathrm{tf}}$ 中，乘二映射 $g\colon\mathbb Z\to\mathbb Z$ 的核与余核都为零。余核为零，是因为从 $\mathbb Z/2\mathbb Z$ 到无挠群的同态只能是零同态。$g$ 的余像和像都是 $\mathbb Z$，可典范态射 $\bar g$ 仍是乘二映射，$1$ 没有原像。因此这个加性范畴不是 Abel 范畴。

**Banach 空间.** 在 Banach 空间与有界线性映射组成的范畴中，考虑包含 $\ell^1\hookrightarrow\ell^2$。有限支撑的序列在 $\ell^2$ 中稠密，但 $(1/n)_{n\ge 1}$ 属于 $\ell^2$ 而不属于 $\ell^1$。余核要除以像的闭包，所以余核为零。范畴中的像是 $\ell^2$，余像是 $\ell^1$，典范态射就是原来的包含，因而也不可逆。

## 性质

**单态射与满态射.** 在 Abel 范畴中，若 $f\colon A\to B$ 是单态射，则 $\ker f=0$，余像是 $A$。由第一同构定理，$f$ 就是其余核的核。对偶地，每个满态射都是其核的余核。若 $f$ 既是单态射又是满态射，则分解中的 $q,j$ 都是同构，故 $f$ 也是同构。

**有限极限与有限余极限.** 有限直和同时给出有限积和有限余积。对平行态射 $u,v$，又有
$$
\operatorname{eq}(u,v)=\ker(u-v),\qquad\operatorname{coeq}(u,v)=\operatorname{coker}(u-v).
$$
由此可构造所有有限极限和有限余极限。满态射沿任意态射拉回仍是满态射，单态射沿任意态射推出仍是单态射。

**链复形的同调.** 设 $C_\bullet$ 是 Abel 范畴中的链复形。由 $d_n d_{n+1}=0$，$\operatorname{im}d_{n+1}$ 是 $\ker d_n$ 的子对象。把它商掉就得到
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

**拟凝聚层.** 两个局部自由层之间的态射，其余核未必局部自由。例如，设 $k$ 是域，$t$ 是仿射直线 $X=\mathbb A^1_k$ 的坐标。$\mathcal O_X\xrightarrow{\cdot t}\mathcal O_X$ 的余核是 $\mathcal O_X/(t)$，只支撑在原点。在[[quasi-coherent-sheaf|拟凝聚层]]范畴 $\mathsf{QCoh}(X)$ 中，核和余核都可以在仿射开集上按模来计算。模的第一同构定理在每片上成立，所以 $\mathsf{QCoh}(X)$ 是 Abel 范畴。

**导出范畴.** 将 Abel 范畴 $\mathcal A$ 中的链复形按拟同构局部化，得到稳定导出范畴 $\mathcal D(\mathcal A)$。把对象看作集中在次数零的复形，便把 $\mathcal A$ 等同于标准 $t$-结构的心脏。

## 补充

### 无挠 Abel 群中，乘二映射的余核为什么是零？

无挠 Abel 群的有限直和仍然无挠，子群也无挠。因而 $\mathsf{Ab}_{\mathrm{tf}}$ 是加性范畴，核仍按 Abel 群来算。余核却不能一概这样算，因为无挠群的商群可能有挠元。

---

给定同态 $u\colon A\to B$，记 $Q=B/u(A)$，$T(Q)$ 为 $Q$ 的挠子群。若 $D$ 无挠，同态 $v\colon B\to D$ 满足 $vu=0$，则 $v$ 先经 $Q$ 分解。由于挠元只能映到零，所得的 $Q\to D$ 又唯一地经无挠商分解。

![从 B 到 D 的同态 v 先经过商群 Q，虚线从 Q 除以挠子群所得的商群到 D。](#fig-3)
*分解图画在 $\mathsf{Ab}$ 中。商群 $Q$ 未必无挠，$Q/T(Q)$ 才是无挠群范畴中的余核。*

这正是余核的泛性质，所以
$$
\operatorname{coker}_{\mathsf{Ab}_{\mathrm{tf}}}u\cong Q/T(Q).
$$

---

取 $g\colon\mathbb Z\to\mathbb Z$ 为乘二映射。此时 $Q=\mathbb Z/2\mathbb Z$ 全由挠元组成，因而余核为零。由于核也是零，分解图中的 $q,j$ 都可以取恒等态射。

![图中两个竖直方向的态射均为恒等态射。下方的虚线和上方的实线都将整数乘以二。](#fig-4)
*在无挠 Abel 群范畴中，乘二映射的余像和像都是 $\mathbb Z$。虚线所示的比较态射仍是乘二映射，因而不可逆。*

这样，$g$ 同时是单态射和满态射，却没有逆。这也说明，在这个范畴里，若仍用上述同调公式计算二项复形
$$
0\longrightarrow\mathbb Z\xrightarrow{\cdot 2}\mathbb Z\longrightarrow0,
$$
两处同调都会消失。左边的核为零，右边的像已经是整个 $\mathbb Z$。

# abelian category

In a category of modules we can add homomorphisms and take direct sums of modules. How are these operations related?

In general, the sum of two homomorphisms $f,g\colon M\to N$ does not determine them individually. For instance, if $f\ne 0$, the distinct pairs $(f,0)$ and $(0,f)$ both have sum $f$.

To recover both homomorphisms, we can place $f(x)$ and $g(x)$ in separate summands of $N\oplus N$ before adding them. Let $i_1,i_2\colon N\to N\oplus N$ be the two inclusions. The homomorphism $h=i_1f+i_2g$ satisfies
$$
\begin{aligned}
h(x)&=(f(x),0)+(0,g(x))\\
    &=(f(x),g(x)).
\end{aligned}
$$
Composing $h$ with the two projections recovers $f$ and $g$, respectively.

Addition of morphisms and direct sums of objects both make sense in an additive category. If the first isomorphism theorem for modules carries over as well, we call the category **abelian**.

## Definition

**Preadditive categories.** The homomorphisms between two modules form an abelian group, and composition is additive in each variable. In the language of [[enriched-category|enriched categories]], the category of modules is enriched over
$$
(\mathsf{Ab},\otimes_{\mathbb Z},\mathbb Z).
$$
A category enriched over this monoidal category is called an **Ab-enriched category**, or a **preadditive category**.

Concretely, such an enrichment equips each morphism set $\mathcal C(A,B)$ of an ordinary category $\mathcal C$ with an abelian group structure so that composition is additive in each variable. By the universal property of the tensor product, composition induces a homomorphism
$$
\begin{aligned}
\mathcal C(B,C)\otimes_{\mathbb Z}\mathcal C(A,B)
   &\longrightarrow\mathcal C(A,C),\\
g\otimes f &\longmapsto g\circ f.
\end{aligned}
$$
The unit map $\mathbb Z\to\mathcal C(A,A)$ sends $1$ to the identity $1_A$. Associativity and the unit laws follow from the corresponding laws in $\mathcal C$.

The zero element of each morphism group gives a **zero morphism**. There need not be a [[zero-object|zero object]]. For instance, take a category with a single object $*$, with $\mathcal C(*,*)=\mathbb Z$ and composition given by multiplication. Distributivity makes this category preadditive. The distinct endomorphisms $0$ and $1$ show that $*$ is not a zero object.

**Additive categories.** A preadditive category with finite direct sums is **additive**. The empty direct sum is a zero object. A zero object and binary direct sums suffice to construct all finite direct sums.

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

We can use the same construction as in the opening example, now allowing the two components to have different codomains. Given $f\colon T\to A$ and $g\colon T\to B$, set
$$
h=i_Af+i_Bg\colon T\to A\oplus B.
$$
The first four identities give $p_Ah=f$ and $p_Bh=g$. If $u$ has the same components, the last identity gives
$$
u=(i_Ap_A+i_Bp_B)u=i_Af+i_Bg=h.
$$
This is the universal property of a product. Dually, the direct sum is also a [[coproduct|coproduct]], hence the name **biproduct**.

**Abelian categories.** An **abelian category** is an additive category in which the first isomorphism theorem holds.

The theorem includes the existence of a [[kernel|kernel]] and a [[cokernel|cokernel]] for every morphism. For $f\colon A\to B$, write $i$ and $p$ for its kernel and cokernel maps. The **coimage** and **image** of $f$ are
$$
\operatorname{coim}f=\operatorname{coker} i,\qquad \operatorname{im}f=\ker p.
$$

![The top row displays f with its kernel i and cokernel p. The lower route runs through q, the dashed arrow from coimage to image, and j.](#fig-1)
*Here $q$ is the cokernel of $i$ and $j$ is the kernel of $p$. The equation $j\bar f q=f$ determines the dashed arrow uniquely.*

Since $fi=0$, there is a unique $r\colon\operatorname{coim}f\to B$ such that $f=rq$. We have $prq=pf=0$, so $pr=0$ because $q$ is an epimorphism. Thus $r$ factors uniquely through $j$ as $r=j\bar f$. The first isomorphism theorem requires this canonical map $\bar f$ to be an isomorphism for every $f$.

## Examples

**Modules.** For a homomorphism $f\colon M\to N$, the maps $q$ and $p$ in the diagram are the quotient maps $M\to M/\ker f$ and $N\to N/f(M)$, respectively. The elements of $N$ that map to zero under $p$ form precisely $f(M)$, so the kernel of $p$ is the inclusion $j\colon f(M)\hookrightarrow N$. The dashed arrow is therefore
$$
\bar f\colon M/\ker f\longrightarrow f(M),\qquad [x]\longmapsto f(x).
$$
Since $f(x)=f(y)$ exactly when $x-y\in\ker f$, the inverse $f(x)\mapsto[x]$ is well defined. This proves the first isomorphism theorem for modules, so the category of modules is abelian.

**Abelian groups.** In $\mathsf{Ab}$ let $f\colon\mathbb Z\to\mathbb Z/6\mathbb Z$ send $n$ to $[2n]$. Its kernel is $3\mathbb Z$ and its cokernel map is reduction modulo $2$. The kernel of this reduction consists of the three even classes, so the canonical isomorphism is
$$
\bar f\colon\mathbb Z/3\mathbb Z\xrightarrow{\;\sim\;}\{[0],[2],[4]\},\quad[n]\longmapsto[2n].
$$

**Torsion-free abelian groups.** Does an abstract isomorphism between the coimage and the image imply that $\bar f$ is an isomorphism? In the full subcategory $\mathsf{Ab}_{\mathrm{tf}}$ of torsion-free abelian groups, multiplication by two $g\colon\mathbb Z\to\mathbb Z$ has zero kernel and cokernel. Every homomorphism from $\mathbb Z/2\mathbb Z$ to a torsion-free group is zero. Both coimage and image are $\mathbb Z$, but $\bar g$ is still multiplication by two, and $1$ has no preimage. Thus this additive category is not abelian.

**Banach spaces.** In the category of Banach spaces and bounded linear maps, consider the inclusion $\ell^1\hookrightarrow\ell^2$. The finitely supported sequences are dense in $\ell^2$, but $(1/n)_{n\ge 1}$ lies in $\ell^2$ and not in $\ell^1$. The cokernel is zero since it is the quotient by the closure of the range. The categorical image is $\ell^2$ and the coimage is $\ell^1$. The canonical map is the original inclusion, which again fails to be invertible.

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

**Quasi-coherent sheaves.** The cokernel of a map between locally free sheaves need not be locally free. For example, let $t$ be the coordinate on the affine line $X=\mathbb A^1_k$ over a field $k$. The cokernel of $\mathcal O_X\xrightarrow{\cdot t}\mathcal O_X$ is $\mathcal O_X/(t)$, supported at the origin. In the category $\mathsf{QCoh}(X)$ of [[quasi-coherent-sheaf|quasi-coherent sheaves]], kernels and cokernels can be computed on affine opens using modules. The first isomorphism theorem holds on each such open, so $\mathsf{QCoh}(X)$ is abelian.

**Derived categories.** Localizing complexes in an abelian category $\mathcal A$ at quasi-isomorphisms gives the stable derived category $\mathcal D(\mathcal A)$. Viewing objects as complexes concentrated in degree zero identifies $\mathcal A$ with the heart of the standard $t$-structure.

## Supplements

### Why does multiplication by two have zero cokernel among torsion-free abelian groups?

Finite direct sums and subgroups of torsion-free abelian groups are torsion-free. Thus $\mathsf{Ab}_{\mathrm{tf}}$ is additive and kernels are computed as in $\mathsf{Ab}$. Cokernels require more care because a quotient may have torsion.

---

For a homomorphism $u\colon A\to B$, put $Q=B/u(A)$ and let $T(Q)$ be its torsion subgroup. If $D$ is torsion-free and $v\colon B\to D$ satisfies $vu=0$, then $v$ factors through $Q$. Since torsion elements must map to zero, the induced map $Q\to D$ factors uniquely through the torsion-free quotient.

![The map v from B to D first factors through Q. The dashed arrow goes from the torsion-free quotient of Q to D.](#fig-3)
*The diagram lies in $\mathsf{Ab}$. The quotient $Q$ may have torsion. It is $Q/T(Q)$ that gives the cokernel among torsion-free groups.*

This is the universal property of the cokernel, so
$$
\operatorname{coker}_{\mathsf{Ab}_{\mathrm{tf}}}u\cong Q/T(Q).
$$

---

Take $g\colon\mathbb Z\to\mathbb Z$ to be multiplication by two. The quotient $Q=\mathbb Z/2\mathbb Z$ is all torsion, so the cokernel vanishes. Since the kernel also vanishes, both $q$ and $j$ in the factorization can be taken to be identities.

![Both vertical maps are identities. The dashed map below and the solid map above both multiply integers by two.](#fig-4)
*In torsion-free abelian groups, multiplication by two has both coimage and image equal to $\mathbb Z$. The dashed comparison map is multiplication by two again, so it is not invertible.*

Thus $g$ is both monic and epic but has no inverse. Even so, applying the homology formula above to the two-term complex
$$
0\longrightarrow\mathbb Z\xrightarrow{\cdot 2}\mathbb Z\longrightarrow0
$$
in this category gives zero in both degrees. The kernel on the left is zero and the categorical image on the right is all of $\mathbb Z$.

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
