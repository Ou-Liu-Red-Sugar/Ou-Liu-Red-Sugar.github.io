+++
order = 7
catalog_order = 361
related = ["equalizer", "cokernel", "exact-sequence", "core"]
tags = ["GCP8", "GGVL"]
+++

# 核（代数）

模同态 $f\colon M\to N$ 的**核**是零元在 $f$ 下的原像，也就是齐次方程 $f(x)=0$ 的解所成的子模
$$
\ker f=\{x\in M\mid f(x)=0\}.
$$
若同态 $g\colon L\to M$ 的每个值都是这个方程的解，就可以把 $g$ 看成从 $L$ 到 $\ker f$ 的同态 $\tilde g$。记 $\iota\colon\ker f\to M$ 为包含映射。

![虚线从 L 指向核。沿虚线再沿包含映射到 M，所得的复合就是 g。](#fig-2)
*已知 $f\circ g=0$，要找 $\tilde g$ 使 $\iota\circ\tilde g=g$。*

对每个 $x\in L$，$\tilde g(x)$ 只能是核中的元素 $g(x)$。因此只要 $f\circ g=0$，$g$ 就能唯一地经 $\iota$ 分解。

这样表述就不必再提元素了。在有零对象的范畴中，复合 $L\to 0\to N$ 给出从 $L$ 到 $N$ 的零态射。它和 $f\circ g$ 都是映射生象 $\operatorname{Map}(L,N)$ 中的点。若这两点之间有路径，就说 $f\circ g$ 零同伦。

这样的路径可能不止一条。用核的泛性质分解 $g$ 时，我们先选定一条零同伦 $H\colon f\circ g\simeq 0$，再要求分解与 $H$ 相容。

## 定义

设 $\mathcal C$ 是有[[zero-object|零对象]] $0$ 的范畴，$f\colon M\to N$ 是其中的态射。若下图是[[pullback-category|拉回]]方块，就称 $K$ 连同投影 $\iota$ 及方块给出的零同伦 $\eta\colon f\circ\iota\simeq0$ 为 $f$ 的**核**，记作 $\ker f$。

![沿 f 拉回从零对象到 N 的零态射，得到从 K 到 M 的投影 ι。](#fig-1)
*从 $K$ 经 $0$ 到 $N$ 的复合是零态射。$\eta$ 是从 $f\circ\iota$ 到这个零态射的同伦。*

因此核就是 $f$ 在零点处的[[fiber|纤维]]。

## 等价刻画

对任意对象 $L$，映射生象 $\operatorname{Map}(L,0)$ 都可缩。因此上图是拉回方块，当且仅当对每个 $L$，由 $\iota$ 和 $\eta$ 诱导的下列映射都是等价。
$$
\begin{aligned}
\operatorname{Map}(L,K)&\longrightarrow
\operatorname{Map}(L,M)\times_{\operatorname{Map}(L,N)}\{0\},\\
u&\longmapsto(\iota\circ u,\eta u).
\end{aligned}
$$
这里 $\{0\}\to\operatorname{Map}(L,N)$ 选出零态射 $L\to 0\to N$。所以右边的一点就是一对 $(g,H)$，其中 $g\colon L\to M$ 是态射，$H\colon f\circ g\simeq0$ 是选定的零同伦。

怎样给出与 $H$ 相容的分解？若取态射 $u\colon L\to K$ 和同伦 $h\colon\iota\circ u\simeq g$，在 $\operatorname{Map}(L,N)$ 中就有两条从 $f\iota u$ 到 $0$ 的路径。一条是把 $h$ 与 $f$ 复合，再接上 $H$。另一条是把拉回方块中的 $\eta$ 与 $u$ 复合。

![从 fιu 到零，上方先沿 fh 到 fg，再沿 H 到零。下方直接沿 ηu 到零。双箭头表示两条路径之间固定端点的同伦。](#fig-paths)
*要使分解与 $H$ 相容，还须给出这两条路径之间保持端点不动的同伦，图中用双箭头表示。*

固定 $(g,H)$ 后，所有这样的分解（包括 $u$、$h$ 及图中的同伦）组成可缩生象，因为这正是上述等价在 $(g,H)$ 处的纤维。

## 例子

**经典范畴.** 此时映射生象都是静止的。路径 $H$ 存在当且仅当 $f\circ g=0$，一旦存在便是唯一的。可缩的静止生象恰有一个元素，所以每个满足 $f\circ g=0$ 的 $g$ 都能唯一地经 $\iota$ 分解。

由此可见，$\iota$ 是单态射。若 $\iota\circ u=\iota\circ v$，则 $u,v$ 给出同一态射的两种分解，故 $u=v$。在有零态射的经典范畴中，即使没有零对象，也可以用 $f\circ\iota=0$ 和上述唯一分解性质来定义核。

**整系数方程.** 考虑同态 $f\colon\mathbb Z^2\to\mathbb Z$，$f(a,b)=2a+3b$。若 $2a=-3b$，则 $b$ 是偶数。写成 $b=-2t$，就有 $a=3t$，故可取
$$
K=\mathbb Z,\qquad \iota(t)=(3t,-2t).
$$
怎样从解 $(a,b)$ 找回 $t$？把两个坐标相加，恰好得到 $t$。因此对满足 $2g_1+3g_2=0$ 的群同态 $g=(g_1,g_2)\colon L\to\mathbb Z^2$，经 $K$ 的分解由下式给出。
$$
\tilde g=g_1+g_2,\qquad (3\tilde g,-2\tilde g)=(g_1,g_2).
$$

把方程改为 $2a+3b=6$，就有一组解 $(3,0)$。加上齐次方程的解，便得到全部整数解
$$
(a,b)=(3,0)+t(3,-2),\qquad t\in\mathbb Z.
$$
这是因为任意两个解之差都属于核。对一般的模同态 $f\colon M\to N$ 作同样的减法，就有
$$
f(x)=f(x')\quad\Longleftrightarrow\quad x-x'\in\ker f.
$$
因此，若 $f(x_0)=y$，方程 $f(x)=y$ 的解就组成陪集 $x_0+\ker f$。特别地，$f$ 是单射当且仅当 $\ker f=0$。

**非负整数解.** 若只允许 $a,b$ 取非负整数，还能作同样的减法吗？同一个公式 $2a+3b$ 也定义了加法幺半群同态 $f_+\colon\mathbb N^2\to\mathbb N$。此时只有原点映到零，但图中的两个红点都映到 $6$。

![直线 2a+3b=0 在非负象限只经过原点，平行线 2a+3b=6 经过非负格点 (3,0) 与 (0,2)。](#fig-3)
*绿色直线上的格点组成 $\ker f$。浅绿色象限内及其边界上的格点组成 $\mathbb N^2$。*

在 $\mathbb Z^2$ 中，两个红点的差 $(3,0)-(0,2)=(3,-2)$ 正好生成 $\ker f$，却不属于 $\mathbb N^2$。这里 $\ker f_+=0$，但 $f_+$ 不是单射。

## 性质

**等化子.** 记从 $M$ 到 $N$ 的零态射为 $0$。对任意 $g\colon L\to M$，复合 $0\circ g$ 仍是零态射。因此给出 $f\circ g$ 的零同伦就等于给出同伦 $f\circ g\simeq0\circ g$。由上面的等价刻画，核也是 $f$ 与零态射的[[equalizer|等化子]]。

**右伴随保持核.** 有零对象的范畴之间的右伴随函子 $G$ 保持终对象，因而把零对象送到零对象。将 $G$ 作用于定义中的拉回方块，所得方块仍为拉回，故有自然等价
$$
G(\ker f)\xrightarrow{\sim}\ker G(f).
$$

例如，固定左 $R$-模 $P$，取值于交换群范畴的函子 $\operatorname{Hom}_R(P,-)$ 就保持核。交换群层的整体截面函子 $\Gamma(X,-)$ 也保持核。

**逐项取核与拟同构.** 在上链复形的经典范畴中，复形同态的核可以逐项计算。设交换方块中的两条竖箭头都是拟同构。对两个水平态射逐项取核后，两个核之间的态射还是拟同构吗？

记 $\mathbb Z[n]$ 为只在 $-n$ 次有一项 $\mathbb Z$ 的上链复形。考虑零映射 $0\to\mathbb Z[1]$。把零复形换成复形 $E$，它只在 $-1,0$ 次有非零项，微分为 $\mathbb Z\xrightarrow{1}\mathbb Z$。再取投影 $p\colon E\to\mathbb Z[1]$，它在 $-1$ 次是恒等映射。下图右边的方块比较这两个态射，左列给出它们的逐项核及其间的态射。

![右边的方块比较零映射和投影 p。中间和右边的竖箭头都是拟同构，左边两个逐项核之间的箭头从零复形指向 Z[0]。](#fig-4)
*上行零映射的核是零复形。下行的 $p$ 在 $0$ 次的核是 $\mathbb Z$，在其余次数的核都是零。*

由于 $E$ 的上同调全为零，中间的竖箭头是拟同构。右边的恒等映射也是拟同构。左边的竖箭头却在 $H^0$ 上诱导 $0\to\mathbb Z$，所以逐项取核未必保持拟同构。

在保留映射生象的[[derived-category|导出范畴]] $D(\mathbb Z)$ 中，拟同构成为等价。因此右边方块中的两个水平态射有等价的纤维，也就是等价的核。具体来说，
$$
\operatorname{fib}(p)\simeq
\operatorname{fib}(0\to\mathbb Z[1])
\simeq\Omega\mathbb Z[1]\simeq\mathbb Z[0].
$$
中间的等价来自环路对象的定义。现在看上行的零映射 $0\to\mathbb Z[1]$。从 $L$ 映到它的纤维，得到
$$
\begin{aligned}
\operatorname{Map}(L,\Omega\mathbb Z[1])
&\simeq *\times_{\operatorname{Map}(L,\mathbb Z[1])}*\\
&\simeq\Omega_0\operatorname{Map}(L,\mathbb Z[1]).
\end{aligned}
$$

在这里，$g\colon L\to0$ 的选择组成可缩生象。对同一个 $g$，零同伦 $H$ 却可以是 $\operatorname{Map}(L,\mathbb Z[1])$ 中以零态射为基点的任意环路。例如，取 $L=\mathbb Z[0]$，这样的环路对应于 $\mathbb Z[0]$ 的自同态，因而
$$
\pi_0\Omega_0\operatorname{Map}(\mathbb Z[0],\mathbb Z[1])
\cong\mathbb Z.
$$
每个整数 $n$ 对应于乘以 $n$ 的自同态。只记住 $g$，就无法区分这些选择。

这个例子中的核投影 $\mathbb Z[0]\to0$ 不是单态射。事实上，$\mathbb Z[0]$ 的恒等态射和零态射在 $H^0$ 上诱导不同的同态，因而不同伦。但与这个投影复合后，两者都给出从 $\mathbb Z[0]$ 到 $0$ 的零态射。

## 关联

**正合列与纯量扩张.** 模同态列 $L\xrightarrow{g}M\xrightarrow{f}N$ 在 $M$ 处[[exact-sequence|正合]]，是指 $\operatorname{im}g=\ker f$。若[[extension-of-scalars|纯量扩张]]保持正合列，它也保持核。事实上，对正合列
$$
0\to\ker f\xrightarrow{\iota}M\xrightarrow{f}N
$$
作纯量扩张后，所得的列仍然正合。因此，先取核再扩张与先扩张再取核之间的典范映射是同构。

例如，沿平坦环同态作纯量扩张就保持核。若沿 $\mathbb Z\to\mathbb F_2$ 作纯量扩张，情形便不同。取 $f\colon\mathbb Z\to\mathbb Z$ 为乘以 $2$ 的同态。它的核是零，扩张后所得的同态 $\bar f$ 却是零映射。

![上行先取乘二同态的核，再扩张到二元域。下行取扩张后的零映射的核。左边的比较映射从零指向二元域。](#fig-scalar)
*上行先取核，再作纯量扩张，左端仍为 $0$。下行先作纯量扩张，再取零映射 $\bar f$ 的核，得到整个 $\mathbb F_2$。*

因此，从 $(\ker f)\otimes_{\mathbb Z}\mathbb F_2$ 到 $\ker\bar f$ 的典范映射就是左边的 $0\to\mathbb F_2$，它不是同构。

**同名术语.** 这里讨论的是态射的核。范畴 $\mathcal C$ 的核则指它的[[core|群胚核]] $\mathcal C^\simeq$。它保留 $\mathcal C$ 的所有对象，态射只保留等价。

# kernel (algebra)

The **kernel** of a module homomorphism $f\colon M\to N$ is the inverse image of zero. It is the submodule of solutions of the homogeneous equation $f(x)=0$,
$$
\ker f=\{x\in M\mid f(x)=0\}.
$$
Suppose every value of a homomorphism $g\colon L\to M$ is a solution. We can then regard $g$ as a homomorphism $\tilde g\colon L\to\ker f$. Write $\iota\colon\ker f\to M$ for the inclusion.

![The dashed arrow goes from L to the kernel. Following it by the inclusion into M gives g.](#fig-2)
*Given $f\circ g=0$, we seek $\tilde g$ such that $\iota\circ\tilde g=g$.*

For each $x\in L$, the only possible value of $\tilde g(x)$ is $g(x)$ viewed as an element of the kernel. Thus whenever $f\circ g=0$, the morphism $g$ factors uniquely through $\iota$.

This formulation makes no mention of elements. In a category with a zero object, the composite $L\to 0\to N$ is the zero morphism from $L$ to $N$. Both $f\circ g$ and this zero morphism are points of the mapping anima $\operatorname{Map}(L,N)$. If there is a path between them, $f\circ g$ is nullhomotopic.

There may be many such paths. To apply the universal property of the kernel, we choose a nullhomotopy $H\colon f\circ g\simeq 0$ and ask for a factorization of $g$ compatible with $H$.

## Definition

Let $\mathcal C$ be a category with a [[zero-object|zero object]] $0$, and let $f\colon M\to N$ be a morphism. If the square below is a [[pullback-category|pullback]], the object $K$ together with the projection $\iota$ and the nullhomotopy $\eta\colon f\circ\iota\simeq0$ supplied by the square is a **kernel** of $f$, written $\ker f$.

![Pulling back the map from the zero object to N along f gives the projection from K to M.](#fig-1)
*The top and right arrows compose to the zero map from $K$ to $N$. The square supplies a homotopy $\eta$ from $f\circ\iota$ to this zero map.*

Thus the kernel is the [[fiber|fiber]] of $f$ over zero.

## Equivalent characterizations

For any object $L$, the mapping anima $\operatorname{Map}(L,0)$ is contractible. Thus the square is a pullback if and only if the following map induced by $\iota$ and $\eta$ is an equivalence for every $L$.
$$
\begin{aligned}
\operatorname{Map}(L,K)&\longrightarrow
\operatorname{Map}(L,M)\times_{\operatorname{Map}(L,N)}\{0\},\\
u&\longmapsto(\iota\circ u,\eta u).
\end{aligned}
$$
Here $\{0\}\to\operatorname{Map}(L,N)$ picks out the zero map $L\to 0\to N$. A point on the right is therefore a pair $(g,H)$ consisting of a map $g\colon L\to M$ and a chosen nullhomotopy $H\colon f\circ g\simeq0$.

What makes a factorization compatible with $H$? A map $u\colon L\to K$ and a homotopy $h\colon\iota\circ u\simeq g$ give us two paths from $f\iota u$ to $0$ in $\operatorname{Map}(L,N)$. For the first, we postcompose $h$ with $f$ and then follow $H$. For the second, we precompose $\eta$ with $u$.

![The upper path follows fh and then H. The lower path is ηu. The double arrow denotes a homotopy between the two paths fixing both endpoints.](#fig-paths)
*The double arrow indicates the homotopy required for compatibility with $H$. It connects the two paths while keeping their endpoints fixed.*

For fixed $(g,H)$, the choices of $u$, $h$ and this homotopy form the fiber of the equivalence above at $(g,H)$. This anima is contractible.

## Examples

**Ordinary categories.** Mapping animae are discrete. A path $H$ exists exactly when $f\circ g=0$ and is then unique. Since a contractible discrete anima has a single element, every $g$ satisfying $f\circ g=0$ factors uniquely through $\iota$.

It follows that $\iota$ is a monomorphism. If $\iota\circ u=\iota\circ v$, uniqueness of the factorization gives $u=v$. In an ordinary category with zero morphisms, the equation $f\circ\iota=0$ and this unique factorization property define a kernel even in the absence of a zero object.

**An equation over the integers.** Consider $f\colon\mathbb Z^2\to\mathbb Z$ given by $f(a,b)=2a+3b$. If $2a=-3b$, then $b$ is even. Writing $b=-2t$ gives $a=3t$, so we may take
$$
K=\mathbb Z,\qquad \iota(t)=(3t,-2t).
$$
How can we recover $t$ from a solution $(a,b)$? Simply add the two coordinates. Thus for every group homomorphism $g=(g_1,g_2)\colon L\to\mathbb Z^2$ with $2g_1+3g_2=0$, the factorization through $K$ is given by
$$
\tilde g=g_1+g_2,\qquad (3\tilde g,-2\tilde g)=(g_1,g_2).
$$

Now consider $2a+3b=6$. Adding the solutions of the homogeneous equation to the particular solution $(3,0)$ gives all the integer solutions
$$
(a,b)=(3,0)+t(3,-2),\qquad t\in\mathbb Z.
$$
Indeed, any two solutions differ by an element of the kernel. For an arbitrary module homomorphism $f\colon M\to N$, the same subtraction gives
$$
f(x)=f(x')\quad\Longleftrightarrow\quad x-x'\in\ker f.
$$
If $f(x_0)=y$, the solutions of $f(x)=y$ therefore form the coset $x_0+\ker f$. In particular, $f$ is injective if and only if $\ker f=0$.

**Nonnegative integer solutions.** Can we still subtract solutions if we require $a$ and $b$ to be nonnegative? The same formula $2a+3b$ defines a homomorphism of additive monoids $f_+\colon\mathbb N^2\to\mathbb N$. Only the origin maps to zero, yet the two red points in the picture both map to $6$.

![The line 2a+3b=0 meets the nonnegative quadrant only at the origin. The parallel line 2a+3b=6 contains (3,0) and (0,2).](#fig-3)
*The lattice points on the green line form $\ker f$. The lattice points in the shaded quadrant, including its boundary, form $\mathbb N^2$.*

In $\mathbb Z^2$, the difference $(3,0)-(0,2)=(3,-2)$ generates $\ker f$ but lies outside $\mathbb N^2$. Thus $f_+$ has trivial kernel even though it is not injective.

## Properties

**Equalizer.** Write $0$ for the zero morphism from $M$ to $N$. For any $g\colon L\to M$, the composite $0\circ g$ is again zero. Giving a nullhomotopy of $f\circ g$ therefore amounts to giving a homotopy $f\circ g\simeq0\circ g$. By the mapping property above, the kernel is also the [[equalizer|equalizer]] of $f$ and zero.

**Preservation by right adjoints.** A right adjoint $G$ between categories with zero objects preserves terminal objects, so it takes a zero object to a zero object. Applying $G$ to the defining square again gives a pullback, hence a natural equivalence
$$
G(\ker f)\xrightarrow{\sim}\ker G(f).
$$

For example, fix a left $R$-module $P$. The functor $\operatorname{Hom}_R(P,-)$ with values in abelian groups preserves kernels, as does the global sections functor $\Gamma(X,-)$ on sheaves of abelian groups.

**Termwise kernels and quasi-isomorphisms.** In the ordinary category of cochain complexes, we can compute kernels degree by degree. Suppose both vertical maps in a commutative square are quasi-isomorphisms. Is the induced map between the kernels of the horizontal maps also a quasi-isomorphism?

Write $\mathbb Z[n]$ for the cochain complex with $\mathbb Z$ in degree $-n$ and zero elsewhere. Start with the zero map $0\to\mathbb Z[1]$. Replace the zero complex by the two-term complex $E$ with differential $\mathbb Z\xrightarrow{1}\mathbb Z$ in degrees $-1,0$. The projection $p\colon E\to\mathbb Z[1]$ is the identity in degree $-1$. Taking the termwise kernels of the horizontal maps in the right-hand square gives the left column.

![Quasi-isomorphisms compare the zero map from zero to Z[1] with the projection from E to Z[1]. The induced map on termwise kernels goes from zero to Z[0].](#fig-4)
*The kernel in the top row is the zero complex. In the bottom row, the kernel of $p$ is $\mathbb Z$ in degree $0$ and zero in every other degree.*

The middle vertical map is a quasi-isomorphism because $E$ has zero cohomology. The identity on the right is a quasi-isomorphism as well. The left vertical map, however, induces $0\to\mathbb Z$ on $H^0$, so taking termwise kernels need not preserve quasi-isomorphisms.

In the [[derived-category|derived category]] $D(\mathbb Z)$, where we retain the mapping animae, quasi-isomorphisms become equivalences. Hence the two horizontal maps in the right-hand square have equivalent fibers, or kernels. In fact,
$$
\operatorname{fib}(p)\simeq
\operatorname{fib}(0\to\mathbb Z[1])
\simeq\Omega\mathbb Z[1]\simeq\mathbb Z[0].
$$
The middle equivalence follows from the definition of the loop object. Consider the zero map $0\to\mathbb Z[1]$ in the top row. Mapping $L$ into its fiber gives
$$
\begin{aligned}
\operatorname{Map}(L,\Omega\mathbb Z[1])
&\simeq *\times_{\operatorname{Map}(L,\mathbb Z[1])}*\\
&\simeq\Omega_0\operatorname{Map}(L,\mathbb Z[1]).
\end{aligned}
$$

The choices of $g\colon L\to0$ form a contractible anima. Even for a fixed $g$, the nullhomotopy $H$ can be any loop in $\operatorname{Map}(L,\mathbb Z[1])$ based at the zero morphism. For $L=\mathbb Z[0]$, these loops correspond to endomorphisms of $\mathbb Z[0]$, so
$$
\pi_0\Omega_0\operatorname{Map}(\mathbb Z[0],\mathbb Z[1])
\cong\mathbb Z.
$$
Each integer $n$ corresponds to multiplication by $n$. Remembering only $g$ loses this distinction.

The kernel projection $\mathbb Z[0]\to0$ in this example is not a monomorphism. The identity and zero endomorphisms of $\mathbb Z[0]$ induce different maps on $H^0$, so they are not homotopic. Yet both give the zero map after composition with the projection.

## Connections

**Exactness and extension of scalars.** A sequence of module homomorphisms $L\xrightarrow{g}M\xrightarrow{f}N$ is [[exact-sequence|exact]] at $M$ if $\operatorname{im}g=\ker f$. If [[extension-of-scalars|extension of scalars]] preserves exact sequences, it also preserves kernels. Indeed, the sequence
$$
0\to\ker f\xrightarrow{\iota}M\xrightarrow{f}N
$$
remains exact after extension of scalars. Hence the canonical map from the extended kernel to the kernel of the extended map is an isomorphism.

This holds, for instance, for extension of scalars along a flat ring map. Now extend scalars along $\mathbb Z\to\mathbb F_2$. Let $f\colon\mathbb Z\to\mathbb Z$ be multiplication by $2$. Its kernel is zero, but the induced map $\bar f$ is the zero map.

![The top row extends multiplication by two and its kernel to the field of two elements. The bottom row takes the kernel of the resulting zero map. The comparison map on the left goes from zero to the field.](#fig-scalar)
*Taking the kernel first and then extending scalars gives $0$ on the left of the top row. Extending scalars first and then taking the kernel of $\bar f$ gives all of $\mathbb F_2$ in the bottom row.*

The comparison map from $(\ker f)\otimes_{\mathbb Z}\mathbb F_2$ to $\ker\bar f$ is the map $0\to\mathbb F_2$ on the left, so it is not an isomorphism.

**Related terminology.** In Chinese, the same word can mean the kernel of a morphism or the [[core|core of a category]]. The core $\mathcal C^\simeq$ retains all the objects of $\mathcal C$ and only the equivalences between them.

# 图源 / Figure sources

```tikz fig-1
\begin{tikzcd}[column sep=3.4em,row sep=2.1em]
K \arrow[r,"0"] \arrow[d,"\iota"'] \arrow[dr,phantom,very near start,"\lrcorner"] & 0 \arrow[d,"0"] \\
M \arrow[r,"f"'] & N
\end{tikzcd}
```

```tikz fig-2
\begin{tikzcd}[column sep=3.6em, row sep=2.5em]
L \arrow[dr, "{g\ (f \circ g = 0)}"] \arrow[d, dashed, draw=teal!65!black, text=teal!65!black, "{\exists!\,\tilde{g}}"'] & & \\
\ker f \arrow[r, "\iota"'] & M \arrow[r, shift left=0.8ex, "f"] \arrow[r, shift right=0.8ex, "0"'] & N
\end{tikzcd}
```

```tikz fig-paths
\begin{tikzpicture}[>=Latex]
\node (a) at (0,0) {$f\iota u$};
\node (b) at (2,1.55) {$fg$};
\node (c) at (4,0) {$0$};
\draw[->] (a) -- node[above left] {$fh$} (b);
\draw[->] (b) -- node[above right] {$H$} (c);
\draw[->,teal!70!black] (a) -- node[below] {$\eta u$} (c);
\node[teal!70!black] at (2,0.57) {$\Downarrow$};
\end{tikzpicture}
```

```tikz fig-3
\begin{tikzpicture}[scale=0.68, >=Latex]
  \fill[teal!8, rounded corners=2pt] (0,0) rectangle (3.55,2.55);
  \node[font=\small, text=teal!65!black] at (2.95,2.22) {$\mathbb{N}^2$};
  \draw[->, black!45, line width=0.6pt] (-3.55,0) -- (3.75,0) node[right, font=\small, text=black] {$a$};
  \draw[->, black!45, line width=0.6pt] (0,-2.45) -- (0,2.75) node[above, font=\small, text=black] {$b$};
  \foreach \x in {-3,-2,-1,0,1,2,3} {
    \foreach \y in {-2,-1,0,1,2} {
      \fill[black!28] (\x,\y) circle (1.3pt);
    }
  }
  \draw[teal!65!black, very thick] (-3.3,2.2) -- (3.3,-2.2);
  \foreach \x/\y in {-3/2, 0/0, 3/-2} {
    \fill[teal!65!black] (\x,\y) circle (3.0pt);
  }
  \node[fill=white, inner sep=1pt, font=\small, text=teal!65!black] at (-2.35,0.74) {$\ker f$};
  \node[right, font=\small, text=teal!65!black] at (3.08,-2.05) {$(3,-2)$};
  \draw[red!62!black, thick, dashed] (-0.45,2.3) -- (3.45,-0.3);
  \fill[red!62!black] (0,2) circle (3.0pt);
  \fill[red!62!black] (3,0) circle (3.0pt);
  \node[above right, font=\small, text=red!62!black] at (0.08,2.02) {$(0,2)$};
  \node[above right, font=\small, text=red!62!black] at (3.02,0.06) {$(3,0)$};
  \node[right, font=\small, text=red!62!black] at (1.45,1.55) {$2a+3b=6$};
\end{tikzpicture}
```

```tikz fig-4
\begin{tikzcd}[column sep=2.6em,row sep=2.4em]
0 \arrow[r,hook] \arrow[d,draw=red!70!black,"0"'] & 0 \arrow[r,"0"] \arrow[d,"\sim"] & \mathbb Z[1] \arrow[d,"\mathrm{id}"] \\
\mathbb Z[0] \arrow[r,hook,"\iota"'] & E \arrow[r,"p"'] & \mathbb Z[1]
\end{tikzcd}
```

```tikz fig-scalar
\begin{tikzcd}[column sep=2.6em,row sep=2em]
0 \arrow[r,hook] \arrow[d,dashed,draw=teal!70!black] & \mathbb F_2 \arrow[r,"{\bar f=0}"] \arrow[d,equal] & \mathbb F_2 \arrow[d,equal] \\
\mathbb F_2 \arrow[r,"\mathrm{id}"'] & \mathbb F_2 \arrow[r,"{\bar f=0}"'] & \mathbb F_2
\end{tikzcd}
```
