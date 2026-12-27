+++
order = 46
catalog_order = 290
related = ["group-completion", "loop-space", "anima", "static-anima", "classifying-space", "geometric-realization-simplicial", "vector-bundle", "invertible-sheaf", "connective-k-theory", "framed-motivic-space", "framed-correspondence", "motivic-recognition-principle", "very-effective-motivic-spectrum"]
glossary = ["II:grouplike"]
tags = ["GX9D", "GGRE", "G364"]
keywords = ["群状幺半群", "群状交换幺半群", "剪切映射", "grouplike monoid", "grouplike commutative monoid", "shear map"]

[[references]]
author = "Jacob Lurie"
title = "Higher Algebra"
url = "https://www.math.ias.edu/~lurie/papers/HA.pdf"
lang = "en"
locators = [{ locator = "Definition 5.2.6.6", page = 873 }, { locator = "Example 5.2.6.13", page = 874 }, { locator = "Theorem 5.2.6.15", page = 875 }]

[[references]]
author = "Elden Elmanto, Marc Hoyois, Adeel A. Khan, Vladimir Sosnilo and Maria Yakerson"
title = "Motivic infinite loop spaces"
url = "https://arxiv.org/pdf/1711.05248"
lang = "en"
locators = [{ locator = "§§3.1.3–3.1.4", page = 28 }, { locator = "Lemma 3.2.5", page = 32 }, { locator = "Theorem 3.5.14(i)", page = 40 }]
+++

# 群状

走完一条环路，再按原路返回，所得的环路未必是常值环路。如果把折返点沿原路逐渐移回起点，往返的路程就一起缩短，直到整条环路收缩到基点。因此，取同伦类后，反向环路就给出了原环路的逆元。

环路的同伦类就是环路空间的连通分支。对生象中的一般幺半群，每个连通分支也都有逆元吗？

## 定义

设 $M$ 是[[anima|生象]]中的幺半群，即 $\mathbb E_1$-幺半群。它配有乘法和单位元，也配有表达结合律、单位律的同伦以及相应的高阶相容数据。于是连通分支集 $\pi_0 M$ 在乘法
$$
[a][b]=[ab]
$$
下构成经典幺半群。若 $\pi_0 M$ 是群，就称 $M$ 是**群状**的。

若 $M$ 是交换幺半群，即 $\mathbb E_\infty$-幺半群，那么 $\pi_0 M$ 上的乘法也交换。此时群状条件要求 $\pi_0 M$ 是交换群。

## 等价刻画

固定 $a\in M$，左乘 $a$ 给出平移 $L_a\colon M\to M$。$M$ 是群状的，当且仅当每个 $L_a$ 都是等价。把所有左平移合在一起，就得到剪切映射
$$
\begin{aligned}
\sigma\colon M\times M&\longrightarrow M\times M,\\
(x,y)&\longmapsto(x,xy).
\end{aligned}
$$

![剪切映射与第一投影相容，在点 a 上的纤维间诱导左平移。](#fig-shear)
*$p_1$ 是第一投影。把 $y$ 映到 $i_a(y)=(a,y)$，就把 $M$ 与 $p_1$ 在 $a$ 处的纤维等同起来。上方的方块说明 $\sigma$ 在这个纤维上就是 $L_a$。*

要判断底生象 $M$ 上的映射 $\sigma$ 是否为等价，只需逐个检查它在各个纤维上诱导的映射。所以，要求每个 $L_a$ 都是等价，也就等于要求 $\sigma$ 是等价。

**证明.** 设 $M$ 是群状的。取 $b$ 使得 $[b]=[a]^{-1}$，则 $ab$ 和 $ba$ 都能由路径连到单位元 $1$。结合律和这两条路径给出
$$
\begin{aligned}
L_a\circ L_b&\simeq L_{ab}\simeq\mathrm{id}_M,\\
L_b\circ L_a&\simeq L_{ba}\simeq\mathrm{id}_M.
\end{aligned}
$$
因而 $L_b$ 是 $L_a$ 的同伦逆。

反过来，若每个 $L_a$ 都是等价，左乘 $[a]$ 就是 $\pi_0 M$ 上的双射。由满射性可取 $[b]$ 使 $[a][b]=[1]$。又因为
$$
[a]([b][a])=[a]=[a][1],
$$
由单射性得 $[b][a]=[1]$。所以每个分支都有双边逆元。

## 例子

**环路.** 带基点生象 $(Y,y)$ 的[[loop-space|环路空间]] $\Omega_y Y$ 以环路的拼接为乘法。开头的构造说明它是群状的，其分支群正是基本群 $\pi_1(Y,y)$。取 $Y=BS_3$ 为三元对称群的[[classifying-space|分类空间]]，就得到非交换的分支群 $S_3$。因而环路的拼接未必同伦交换。

**圆周.** 单位圆周 $S^1$ 在复数乘法下是群状的，因为它只有一个连通分支。这个分支并不可缩，它的基本群是 $\mathbb Z$。

**自然数.** 若 $M$ 是[[static-anima|静止生象]]，每个分支都可缩，因而 $M\simeq\pi_0 M$。例如，给自然数集 $\mathbb N$ 赋予加法，$1$ 没有加法逆元。平移 $n\mapsto n+1$ 漏掉了 $0$。

**向量丛的直和.** 记 $\mathsf{Vect}(X)$ 为概形 $X$ 上的有限秩[[vector-bundle|向量丛]]及其同构组成的群胚，以直和为加法。它的连通分支就是向量丛的同构类。域 $k$ 上的有限维向量空间由维数决定同构类，而 $k^n$ 的自同构群是 $\mathrm{GL}_n(k)$。因此
$$
\begin{aligned}
\mathsf{Vect}(\operatorname{Spec}k)
&\simeq \coprod_{n\geq 0}B\mathrm{GL}_n(k),\\
\pi_0\mathsf{Vect}(\operatorname{Spec}k)&\cong\mathbb N.
\end{aligned}
$$

在一般概形上，秩相同的向量丛未必同构。例如，$\mathbb P^1_k$ 上的[[invertible-sheaf|线丛]] $\mathcal O$ 和 $\mathcal O(1)$ 的整体截面空间维数分别为 $1$ 和 $2$。

不过，若 $X$ 非空，只看一个点就能断定 $\mathsf{Vect}(X)$ 不是群状的。取 $x\in X$。对任意向量丛 $E$，$\mathcal O_X\oplus E$ 在 $x$ 处的纤维维数至少为 $1$，所以它不可能是零丛。于是 $[\mathcal O_X]$ 没有加法逆元。

## 性质

**各分支之间的平移.** 若 $M$ 是群状的，左平移 $L_a$ 就把单位元所在的分支等价地映到 $a$ 所在的分支。利用单位律给出的路径 $a\cdot 1\simeq a$，还得到环路生象的等价 $\Omega_1 M\simeq\Omega_a M$。

**群完备化.** 幺半群 $M$ 的杠构造是第 $n$ 层为 $M^n$ 的单纯生象，其[[geometric-realization-simplicial|几何实现]]记为 $BM$。这个单纯生象只有一个顶点，每个 $a\in M$ 给出一条从这个顶点回到自身的边。由此得到自然映射
$$
\eta\colon M\longrightarrow\Omega BM.
$$
这就是 $M$ 的[[group-completion|群完备化]]。环路空间识别定理表明，$\eta$ 是等价当且仅当 $M$ 是群状的。

对加法幺半群 $\mathbb N$ 作群完备化得到 $\mathbb Z$。若 $X$ 是仿射概形，对向量丛群胚 $\mathsf{Vect}(X)$ 按直和作群完备化，就得到[[connective-k-theory|连合 $K$-理论]]空间
$$
\mathsf{Vect}(X)^{\mathrm{gp}}\simeq\Omega^\infty\mathrm{k}(X).
$$
这里用到了仿射概形上向量丛的短正合列都分裂。在一般概形上，还需考虑不分裂的短正合列。

## 关联

**标架母题空间.** 设 $F$ 是基概形 $S$ 上的[[framed-motivic-space|标架母题空间]]，$X\in\mathsf{Sm}_S$。在[[framed-correspondence|标架对应]]范畴中，$X\amalg X$ 也是 $X$ 与自身的积。因此有对角态射 $\delta\colon X\to X\amalg X$。由于 $F$ 把有限余积映为有限积，沿 $\delta$ 作拉回就给出截面上的加法
$$
F(X)\times F(X)\simeq F(X\amalg X)
\xrightarrow{F(\delta)}F(X).
$$
这使每个 $F(X)$ 都成为交换幺半群，且加法与标架转移相容。若每个 $\pi_0 F(X)$ 都是群，就称 $F$ 是群状的。

在完美域 $k$ 上，[[motivic-recognition-principle|母题识别原理]]给出群状标架母题空间与[[very-effective-motivic-spectrum|强有效母题谱]]之间的对称幺半等价
$$
\mathsf H^{\mathrm{fr}}(k)^{\mathrm{gp}}
\simeq\mathsf{SH}^{\mathrm{veff}}(k).
$$
左边的上标 $\mathrm{gp}$ 表示群状对象构成的满子范畴。

# grouplike

Traversing a loop and then retracing it need not give the constant loop. But as the turning point moves back along the loop to the basepoint, both parts of the trip shrink to a point. Thus the reverse loop represents the inverse homotopy class.

These homotopy classes are the connected components of the loop space. For a general monoid in animae, does every component have an inverse?

## Definition

Let $M$ be a monoid in the category of [[anima|animae]], also called an $\mathbb E_1$-monoid. Its structure includes a multiplication, a unit, homotopies expressing associativity and the unit laws, and all higher coherences. The set $\pi_0 M$ of connected components is then a classical monoid under the multiplication
$$
[a][b]=[ab].
$$
We call $M$ **grouplike** if $\pi_0 M$ is a group.

If $M$ is a commutative monoid, or $\mathbb E_\infty$-monoid, the multiplication on $\pi_0 M$ is commutative. In this case, grouplikeness means that $\pi_0 M$ is an abelian group.

## Equivalent characterizations

For $a\in M$, let $L_a\colon M\to M$ denote left multiplication by $a$. Then $M$ is grouplike if and only if every $L_a$ is an equivalence. These left translations assemble into the shear map
$$
\begin{aligned}
\sigma\colon M\times M&\longrightarrow M\times M,\\
(x,y)&\longmapsto(x,xy).
\end{aligned}
$$

![The shear map preserves the first projection and acts by left translation on the fiber over a.](#fig-shear)
*Write $p_1$ for the first projection. The map $i_a(y)=(a,y)$ identifies $M$ with the fiber of $p_1$ over $a$. The upper square identifies the restriction of $\sigma$ to this fiber with $L_a$.*

A map over a fixed base is an equivalence if and only if it induces an equivalence on every fiber. Thus one can equally well test whether $\sigma$ is an equivalence.

**Proof.** Suppose $M$ is grouplike. Choose $b$ with $[b]=[a]^{-1}$. There are paths from both $ab$ and $ba$ to the unit $1$. Associativity and these paths give
$$
\begin{aligned}
L_a\circ L_b&\simeq L_{ab}\simeq\mathrm{id}_M,\\
L_b\circ L_a&\simeq L_{ba}\simeq\mathrm{id}_M.
\end{aligned}
$$
Thus $L_b$ is a homotopy inverse of $L_a$.

Conversely, if each $L_a$ is an equivalence, left multiplication by $[a]$ is a bijection on $\pi_0 M$. Surjectivity gives a class $[b]$ with $[a][b]=[1]$. Since
$$
[a]([b][a])=[a]=[a][1],
$$
injectivity gives $[b][a]=[1]$. Hence every component has a two-sided inverse.

## Examples

**Loops.** The multiplication on the [[loop-space|loop space]] $\Omega_y Y$ of a pointed anima $(Y,y)$ is concatenation. The contraction described above shows that this monoid is grouplike. Its group of components is the fundamental group $\pi_1(Y,y)$. For the [[classifying-space|classifying space]] $Y=BS_3$ of the symmetric group on three letters, this group is nonabelian. Loop concatenation need not be homotopy commutative.

**The circle.** The unit circle $S^1$ under complex multiplication is grouplike because it has just one component. That component is not contractible. Its fundamental group is $\mathbb Z$.

**Natural numbers.** For a [[static-anima|static anima]] $M$, we can identify $M$ with $\pi_0 M$. In the additive monoid $\mathbb N$, the element $1$ has no inverse. Translation by $1$ misses $0$.

**Direct sums of vector bundles.** Let $\mathsf{Vect}(X)$ be the groupoid of finite-rank [[vector-bundle|vector bundles]] on a scheme $X$ and their isomorphisms, with direct sum as addition. Its components are the isomorphism classes of vector bundles. Over a field $k$, dimension classifies finite-dimensional vector spaces up to isomorphism, and the automorphism group of $k^n$ is $\mathrm{GL}_n(k)$. Thus
$$
\begin{aligned}
\mathsf{Vect}(\operatorname{Spec}k)
&\simeq \coprod_{n\geq 0}B\mathrm{GL}_n(k),\\
\pi_0\mathsf{Vect}(\operatorname{Spec}k)&\cong\mathbb N.
\end{aligned}
$$

On a general scheme, bundles of the same rank need not be isomorphic. For instance, on $\mathbb P^1_k$ the [[invertible-sheaf|line bundles]] $\mathcal O$ and $\mathcal O(1)$ have spaces of global sections of dimensions $1$ and $2$, respectively.

A single point suffices to rule out grouplikeness when $X$ is nonempty. Choose $x\in X$. For every vector bundle $E$, the fiber of $\mathcal O_X\oplus E$ at $x$ has dimension at least $1$. The sum can never be the zero bundle, so $[\mathcal O_X]$ has no additive inverse.

## Properties

**Translation between components.** If $M$ is grouplike, $L_a$ restricts to an equivalence from the component of the unit to that of $a$. Using the path $a\cdot 1\simeq a$ supplied by the unit law gives an equivalence of loop animae $\Omega_1 M\simeq\Omega_a M$.

**Group completion.** The bar construction on $M$ is a simplicial anima with $M^n$ in degree $n$. Write $BM$ for its [[geometric-realization-simplicial|geometric realization]]. The simplicial anima has a single vertex, and each $a\in M$ gives an edge from this vertex to itself. These edges define a natural map
$$
\eta\colon M\longrightarrow\Omega BM.
$$
This is the [[group-completion|group completion]] of $M$. By the recognition theorem for loop spaces, $\eta$ is an equivalence if and only if $M$ is grouplike.

Group completion takes the additive monoid $\mathbb N$ to $\mathbb Z$. For an affine scheme $X$, group completion of the groupoid of vector bundles under direct sum gives the underlying space of [[connective-k-theory|connective $K$-theory]]
$$
\mathsf{Vect}(X)^{\mathrm{gp}}\simeq\Omega^\infty\mathrm{k}(X).
$$
This uses the fact that every short exact sequence of vector bundles splits on an affine scheme. On a general scheme one must also account for nonsplit sequences.

## Connections

**Framed motivic spaces.** Let $F$ be a [[framed-motivic-space|framed motivic space]] over a scheme $S$ and let $X\in\mathsf{Sm}_S$. In the category of [[framed-correspondence|framed correspondences]], $X\amalg X$ is also the product of two copies of $X$. Thus there is a diagonal $\delta\colon X\to X\amalg X$. Since $F$ takes finite coproducts to products, pullback along $\delta$ gives addition on sections
$$
F(X)\times F(X)\simeq F(X\amalg X)
\xrightarrow{F(\delta)}F(X).
$$
This makes each $F(X)$ a commutative monoid, with addition compatible with framed transfers. We call $F$ grouplike if $\pi_0 F(X)$ is a group for every $X$.

Over a perfect field $k$, the [[motivic-recognition-principle|motivic recognition principle]] gives a symmetric monoidal equivalence between grouplike framed motivic spaces and [[very-effective-motivic-spectrum|very effective motivic spectra]]
$$
\mathsf H^{\mathrm{fr}}(k)^{\mathrm{gp}}
\simeq\mathsf{SH}^{\mathrm{veff}}(k).
$$
The superscript $\mathrm{gp}$ on the left denotes the full subcategory of grouplike objects.

# 图源 / Figure sources

```tikz fig-shear
\begin{tikzcd}[column sep=3.35em,row sep=1.9em]
M \arrow[r,"L_a",draw=teal!65!black,text=teal!65!black] \arrow[d,"i_a"'] & M \arrow[d,"i_a"]\\
M\times M \arrow[r,"\sigma"] \arrow[d,"p_1"'] & M\times M \arrow[d,"p_1"]\\
M \arrow[r,equal] & M
\end{tikzcd}
```
