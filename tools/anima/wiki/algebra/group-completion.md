+++
order = 40
keywords = ["群化", "群完备化定理", "群化定理", "group completion theorem", "McDuff–Segal"]
tags = ["GS3M", "GX9D", "GG7L", "G364"]
catalog_order = 289
related = ["grouplike", "graded-determinant", "vector-bundle", "connective-k-theory", "virtual-vector-bundle", "motivic-recognition-principle", "grothendieck-group", "anima", "sphere-spectrum", "geometric-realization-simplicial"]
glossary = ["II:group completion"]

[[references]]
author = "Jacob Lurie"
title = "Higher Algebra"
url = "https://www.math.ias.edu/~lurie/papers/HA.pdf#page=873"
lang = "en"
locators = [{ locator = "§5.2.6" }]

[[references]]
author = "Dusa McDuff and Graeme Segal"
title = "Homology Fibrations and the Group-Completion Theorem"
url = "https://www.sas.rochester.edu/mth/sites/doug-ravenel/otherpapers/mcduff-segal.pdf#page=1"
lang = "en"
locators = [{ locator = "Proposition 1" }]

[[references]]
author = "Marc Hoyois"
title = "Homotopy theory and the Bloch–Kato conjecture"
url = "https://hoyois.app.uni-regensburg.de/papers/bkslides.pdf#page=8"
lang = "en"
locators = [{ locator = "Barratt–Priddy–Quillen–Segal" }]
+++

# 群完备化

两个有限集作不交并时，元素个数相加。若只记个数，我们得到自然数的加法。在 $\mathbb N$ 中找不到满足 $n+3=2$ 的 $n$。要让任意两个自然数都能作差，可以给每个自然数添上加法逆元，从 $\mathbb N$ 得到 $\mathbb Z$。这就是一个**群完备化**的例子。

计数会忘掉哪些信息？两个单元素集作不交并，得到的二元素集有两种自同构，恒等和换位。只记数目 $2$ 就分不出它们了。

我们也可以把有限集看成点，把双射看成路径。恒等和换位就给出了以同一个二元素集为基点的两条环路。对有限集和双射组成的群胚作群完备化后，这两条环路会不会变得同伦？

## 定义

设 $M$ 是[[anima|生象]]范畴 $\mathsf{An}$ 中的交换幺半群。若 $\pi_0 M$ 是群，就称 $M$ 是[[grouplike|群状]]的。生象中的交换幺半群组成范畴 $\mathsf{CMon}(\mathsf{An})$，其中群状对象构成的满子范畴记作 $\mathsf{CGrp}(\mathsf{An})$。

$M$ 的**群完备化**由群状交换幺半群 $M^{\mathrm{gp}}$ 和交换幺半群态射 $\eta\colon M\to M^{\mathrm{gp}}$ 给出，要求对每个群状交换幺半群 $G$，沿 $\eta$ 预复合都诱导映射生象的等价
$$
\begin{aligned}
&\operatorname{Map}_{\mathsf{CGrp}(\mathsf{An})}(M^{\mathrm{gp}},G)\\
&\qquad\xrightarrow[\sim]{\eta^*}
\operatorname{Map}_{\mathsf{CMon}(\mathsf{An})}(M,G).
\end{aligned}
$$
给定交换幺半群态射 $f\colon M\to G$，沿 $\eta$ 分解 $f$ 需要哪些数据？

![从群完备化到群状对象的虚线与指定同伦一起给出分解。](#fig-1)
*一份分解包括 $\tilde f$ 和同伦 $\alpha\colon\tilde f\circ\eta\simeq f$。所有分解组成的生象是 $\eta^*$ 在 $f$ 处的纤维，因而可缩。*

## 例子

**有限集与双射.** 记 $\mathcal F$ 为有限集和双射组成的生象。同样大小的有限集之间总有双射，而一个 $n$ 元集的自同构群是对称群 $\Sigma_n$。因此
$$
\mathcal F\simeq\coprod_{n\ge0}B\Sigma_n.
$$
不交并使它成为交换幺半群。要分辨开头的两条环路，我们只需找到一个到群状对象的交换幺半群态射，使它们的像不同伦。由定义，这个态射会经由群完备化分解。

设 $\mathbb R^S$ 是以有限集 $S$ 为基的实向量空间。在 $S=\{1,2\}$ 时，换位交换两个基向量，从而
$$
e_1\wedge e_2\longmapsto e_2\wedge e_1=-e_1\wedge e_2.
$$
因此，取最高外幂就能分辨换位和恒等。要让这个构造还与不交并的交换相容，需要把维数也记下来。

把一维实向量空间 $L$ 和整数 $r$ 合成一对，记作 $L[r]$。这些对象和保持次数的线性同构组成群胚 $\mathcal L$。规定
$$
L[r]\otimes N[s]=(L\otimes N)[r+s].
$$
每个 $L[r]$ 都有逆 $L^\vee[-r]$。交换 $L[r]$ 和 $N[s]$ 时，给通常的交换同构 $\tau$ 乘上符号 $(-1)^{rs}$。

对 $r$ 元集 $S$，取[[graded-determinant|分次行列式]]
$$
D(S)=\Bigl(\bigwedge^r\mathbb R^S\Bigr)[r].
$$
不交并对应于向量空间的直和。将两组基向量依次作外积，就得到下图的水平同构。若有三组基向量，先合并哪两组相邻的向量都得到同一结果。空集则对应张量单位 $\mathbb R[0]$。

交换两组基向量时会怎样？设 $|S|=r$、$|T|=s$，以 $\sigma$ 记交换两组元素的双射。

![左边先交换不交并的两项再取分次行列式，右边交换两个张量因子并乘以相应的符号。](#fig-2)
*把第一组的 $r$ 个基向量移过第二组的 $s$ 个基向量，共交换 $rs$ 次。外积因而多出因子 $(-1)^{rs}$，恰好与右侧交换同构的符号一致。*

于是 $D$ 给出从 $\mathcal F$ 到群状交换幺半群 $\mathcal L$ 的态射。恒等和换位在同一条线上分别给出 $+1$ 和 $-1$，是这个群胚中不同的自同构。因此，群完备化后两条环路依然不同伦。

**经典交换幺半群.** 如果只关心连通分支，就可以取经典交换群 $G$ 作检验。把 $G$ 看作静止生象后，映到其中的态射只依赖于连通分支，映射生象也是静止的。这时定义中的同伦简化为等式 $\tilde f\circ\eta=f$。

设 $M$ 是经典交换幺半群，用加法记运算。以 $(a,b)$ 表示形式差 $a-b$，按分量相加，规定
$$
\begin{aligned}
&(a,b)\sim(a',b')\\
&\iff \exists c\in M,\quad a+b'+c=a'+b+c.
\end{aligned}
$$
所得的群称为 $M$ 的 **Grothendieck 群**。交换两项就得到逆元。自然映射取 $a\mapsto[(a,0)]$，任意幺半群同态 $f\colon M\to G$ 都唯一地延拓为
$$
\tilde f([(a,b)])=f(a)-f(b).
$$
为什么允许两边加上同一个 $c$？只要加上它以后两边相等，映到任何群里就能消去 $f(c)$，所以这两个形式差必须代表同一个群元素。在 $M$ 中却未必能消去 $c$。

**球面的切丛.** 有限生成投射模的同构类在直和下构成交换幺半群。这里即使加上的是一个自由模，也未必能消去。取
$$
A=\mathbb R[x,y,z]/(x^2+y^2+z^2-1).
$$
记 $q=(x,y,z)\colon A^3\to A$ 的核为 $P$，取列向量 $s=(x,y,z)^{\mathsf T}$。由环 $A$ 的定义，$qs=1$。

![短正合列的满射 q 有右逆 s，P 是 q 的核。](#fig-3)
*右逆给出分解 $A^3\simeq P\oplus A$，所以 $P$ 是有限生成投射模。*

比较 $A^3$ 的两种分解，得到
$$
P\oplus A\simeq A^2\oplus A.
$$
若能消去 $A$，就有 $P\simeq A^2$。然而在每个实点 $p$，$P$ 的纤维是与 $p$ 正交的切平面。假如 $P$ 有一组基，把第一个基向量在各点取值，就得到 $S^2$ 上处处非零的连续切向量场，与毛球定理矛盾。

因此 $P\not\simeq A^2$，但在群完备化中有 $[P]=[A^2]$。这里加上的 $c$ 就是自由模 $A$ 的同构类。

## 性质

**伴随与连通分支.** 定义中的自然等价表明，群完备化是群状对象的包含函子的左伴随。若 $M$ 已经群状，$\eta$ 就是等价。把 $G$ 取为任意经典交换群时，映射只依赖于连通分支。由经典群完备化的泛性质可得
$$
\pi_0(M^{\mathrm{gp}})\cong(\pi_0 M)^{\mathrm{gp}}.
$$

**有限集与球谱.** 有限集按双射分类只剩下元素个数。因此 $\pi_0\mathcal F\cong\mathbb N$，从而 $\pi_0(\mathcal F^{\mathrm{gp}})\cong\mathbb Z$。在不交并下，$\mathcal F$ 是由一点自由生成的交换幺半生象。由 Barratt–Priddy–Quillen–Segal 定理，它的群完备化是[[sphere-spectrum|球谱]]的无穷环路生象
$$
\mathcal F^{\mathrm{gp}}\simeq\Omega^\infty\mathbb S.
$$

**群状条件.** $M$ 群状当且仅当下式给出等价。
$$
M\times M\longrightarrow M\times M,\quad (x,y)\longmapsto(x,xy).
$$
这条映射保持第一坐标。在 $x$ 上方的纤维上，它就是左乘 $x$。若 $M$ 群状，则对每个 $x\in M$，都可取 $y\in M$ 使 $[y]=[x]^{-1}$。这时 $xy$ 与单位元在同一分支上，因而有路径相连。于是左乘 $y$ 是左乘 $x$ 的同伦逆。每条纤维上的映射都是等价，故原映射是等价。反过来，对原映射取连通分支，便知左乘每个元素都是双射，因而每个元素都有逆元。

**杠构造.** 怎样从 $M$ 构造整个群完备化？取单纯生象 $[n]\mapsto M^n$ 的[[geometric-realization-simplicial|几何实现]]。两端的面映射删去首项或末项，中间的面映射把相邻两项相乘，退化映射插入单位元。记所得的分类生象为
$$
BM=\operatorname{colim}_{[n]\in\mathbb{\Delta}^{\mathrm{op}}} M^n.
$$
零次的 $M^0=*$ 给出基点 $e$。一维单形的两个端点都落在 $e$，所以每个 $x\in M$ 都给出一条环路 $\ell_x$。这时乘法对应什么？

![二单形的三条边标为 x、y 和 xy 所给的三条环路，三个顶点都映到基点。](#fig-4)
*二单形 $(x,y)$ 给出一条同伦，把先走 $\ell_x$ 再走 $\ell_y$ 得到的环路连到 $\ell_{xy}$。*

高维单形给出这些同伦之间的相容关系。单纯生象的几何实现与有限积交换，环路函子也保持有限积，因此这个构造保留了交换幺半群结构。由杠构造与环路函子的伴随及环路空间识别定理，所得的 $M\to\Omega BM$ 就是群完备化。

![将分类生象的基点沿自身拉回，左上角是环路生象。](#fig-5)
*左上角的点给出两条基点映射之间的同伦，也就是 $BM$ 中以 $e$ 为基点的环路。*

**McDuff–Segal 群完备化定理.** 设 $k$ 是交换环。每个连通分支给出 $H_0(M;k)$ 中的元素。因为 $M$ 的乘法同伦交换，这些元素都在分次 Pontryagin 环 $H_*(M;k)$ 的中心。沿 $\eta$ 诱导的同调映射使它们可逆，并给出局部化同构
$$
H_*(M;k)[(\pi_0 M)^{-1}]\xrightarrow{\sim}H_*(M^{\mathrm{gp}};k).
$$
McDuff–Segal 的命题 1 给出整数系数的结论。对同调的泛系数短正合列作局部化，利用滤过余极限的正合性以及张量积和 $\operatorname{Tor}_1$ 都与滤过余极限交换，就得到一般系数的情形。

用这个定理可以算出 $\mathcal F^{\mathrm{gp}}$ 每个分支的第一同调群。取整数系数，记 $t$ 为单元素集在零次同调中的类。乘以 $t$ 就是给置换添一个不动点。局部化后，若要把分支 $n$ 上的类 $z$ 移到分支 $0$，只须乘以 $t^{-n}$。由于 $t^{-n}z=t^{-(n+1)}(tz)$，便有
$$
H_1(\mathcal F^{\mathrm{gp}}_0;\mathbb Z)
\cong\operatorname{colim}_n H_1(B\Sigma_n;\mathbb Z).
$$
当 $n\ge2$ 时，$H_1(B\Sigma_n;\mathbb Z)$ 是 $\Sigma_n$ 的交换化，符号同态把它与 $\mathbb Z/2$ 等同起来。添上不动点不改变符号，所以右边的余极限仍是 $\mathbb Z/2$。各分支之间的平移是等价，把换位的类平移到任一分支，就得到该分支第一同调群的生成元。

**非交换情形.** 在 $\mathbb E_1$-幺半群范畴中，$\Omega BM$ 仍给出群完备化，但连通分支群中的元素未必都能写成右分式。以两个字母 $a,b$ 生成的自由幺半群 $M$ 为例，$\pi_0(\Omega BM)$ 是自由群 $F_2$。若 $a^{-1}b=uv^{-1}$，其中 $u,v\in M$，就有 $bv=au$。这两个字的首字母不同，不可能相等。这里右 Ore 条件要求的 $aM\cap bM\ne\varnothing$ 已经不成立。

## 关联

**向量丛的 Grothendieck 群.** 在球面切丛的例子里，我们只用了有限生成投射模的同构类。在仿射概形 $\operatorname{Spec}A$ 上，[[vector-bundle|向量丛]]的短正合列都分裂，因为商丛对应的模是投射模。因此，对同构类按直和作群完备化就得到[[grothendieck-group|向量丛的 Grothendieck 群]] $K_0(A)$。在一般概形上，还要对每个短正合列加上相应的关系
$$
\begin{gathered}
0\to E'\to E\to E''\to0,\\
[E]=[E']+[E''].
\end{gathered}
$$

**连合 $K$-理论.** 若把有限生成投射 $A$-模之间的同构也保留下来，就得到群胚 $\mathsf{Vect}(A)$。其群完备化在群状交换幺半生象与连合谱的等价下，对应于[[connective-k-theory|连合 $K$-理论]]谱 $\mathrm{k}(A)$。取连通分支就回到 $K_0(A)$。

群状条件在母题同伦论中也起着类似的作用。完美域上的[[motivic-recognition-principle|母题识别原理]]给出群状标架母题空间与强有效母题谱之间的等价。

## 补充

### 为什么二维球面上的连续切向量场必定在某一点处为零？

假设单位球面 $S^2\subset\mathbb R^3$ 上存在处处非零的连续切向量场。把各点的向量除以自身的长度，得到连续单位切向量场 $v$。由于 $p$ 和 $v(p)$ 是相互垂直的单位向量，当 $0\le t\le1$ 时，下式给出的点始终在球面上。
$$
H(p,t)=p\cos(\pi t)+v(p)\sin(\pi t).
$$

![从球面上一点沿单位切向量确定的大圆走到对径点。](#fig-6)
*从 $p$ 沿大圆走到 $-p$，半途经过的点是 $H(p,\tfrac12)=v(p)$。若能随 $p$ 连续地选取 $v(p)$，所有这些半圆弧就给出一个同伦。*

$H(-,0)$ 是恒等映射，度为 $+1$。$H(-,1)$ 是对径映射 $p\mapsto-p$，可以分解成三次坐标反射。每次反射都反转球面的定向，故对径映射的度为 $(-1)^3=-1$。

同伦的映射在 $H_2(S^2;\mathbb{Z})\cong\mathbb{Z}$ 上诱导同一个同态，因而度相等。这与上面的计算矛盾。奇数维球面 $S^{2n-1}\subset\mathbb{C}^n$ 上则有现成的单位切向量场 $v(p)=ip$，因为 $ip$ 与 $p$ 在实内积下正交。

# group completion

Disjoint union of finite sets adds their cardinalities. If we keep just the cardinalities, we get the additive monoid $\mathbb N$. In $\mathbb N$ we cannot subtract $3$ from $2$. Adjoining additive inverses so that we can take arbitrary differences gives $\mathbb Z$. This is an example of **group completion**.

What does counting forget? The disjoint union of two singletons has two automorphisms, the identity and the transposition. The number $2$ alone cannot distinguish them.

We can also regard finite sets as points and bijections as paths. The identity and the transposition then give two loops based at the same two-element set. Do these loops become homotopic when we group-complete the groupoid of finite sets and bijections?

## Definition

Let $M$ be a commutative monoid in the category $\mathsf{An}$ of [[anima|animae]]. We call $M$ [[grouplike|grouplike]] if $\pi_0 M$ is a group. Write $\mathsf{CGrp}(\mathsf{An})$ for the full subcategory of grouplike objects in $\mathsf{CMon}(\mathsf{An})$.

A **group completion** of $M$ consists of a grouplike commutative monoid $M^{\mathrm{gp}}$ and a map of commutative monoids $\eta\colon M\to M^{\mathrm{gp}}$ such that for every grouplike commutative monoid $G$, precomposition with $\eta$ induces an equivalence of mapping animae
$$
\begin{aligned}
&\operatorname{Map}_{\mathsf{CGrp}(\mathsf{An})}(M^{\mathrm{gp}},G)\\
&\qquad\xrightarrow[\sim]{\eta^*}
\operatorname{Map}_{\mathsf{CMon}(\mathsf{An})}(M,G).
\end{aligned}
$$
Given a map $f\colon M\to G$ of commutative monoids, what data do we need to factor it through $\eta$?

![The dashed map from the group completion to the grouplike object and the indicated homotopy give a factorization.](#fig-1)
*A factorization consists of $\tilde f$ and a homotopy $\alpha\colon\tilde f\circ\eta\simeq f$. The anima of all factorizations is the fibre of $\eta^*$ at $f$ and is therefore contractible.*

## Examples

**Finite sets and bijections.** Write $\mathcal F$ for the anima of finite sets and bijections. Any two finite sets of the same cardinality are isomorphic, and the automorphism group of an $n$-element set is the symmetric group $\Sigma_n$. Thus
$$
\mathcal F\simeq\coprod_{n\ge0}B\Sigma_n.
$$
Disjoint union makes it a commutative monoid. To distinguish the two loops in the introduction, it suffices to find a map of commutative monoids to a grouplike object under which their images are not homotopic. By the universal property, this map factors through the group completion.

Let $\mathbb R^S$ be the real vector space with basis indexed by a finite set $S$. For $S=\{1,2\}$, the transposition interchanges the two basis vectors, so
$$
e_1\wedge e_2\longmapsto e_2\wedge e_1=-e_1\wedge e_2.
$$
The top exterior power thus distinguishes the transposition from the identity. To make the construction compatible with the symmetry of disjoint union, we also record the dimension.

Write $L[r]$ for a real line $L$ together with an integer $r$. These pairs and degree-preserving linear isomorphisms form a groupoid $\mathcal L$. Define
$$
L[r]\otimes N[s]=(L\otimes N)[r+s].
$$
Each $L[r]$ has inverse $L^\vee[-r]$. To interchange $L[r]$ and $N[s]$, multiply the usual flip $\tau$ by $(-1)^{rs}$.

For an $r$-element set $S$, take the [[graded-determinant|graded determinant]]
$$
D(S)=\Bigl(\bigwedge^r\mathbb R^S\Bigr)[r].
$$
Disjoint union corresponds to direct sum of the associated vector spaces. Wedging the two blocks of basis vectors in order gives the horizontal isomorphisms below. For three blocks, associativity of the wedge product gives the same map for either parenthesization. The empty set gives the tensor unit $\mathbb R[0]$.

What happens when we interchange the blocks? Let $|S|=r$, $|T|=s$, and write $\sigma$ for the bijection interchanging them.

![The left map interchanges the two blocks before taking the graded determinant. The right map flips the tensor factors with a sign.](#fig-2)
*Moving the first $r$ basis vectors past the next $s$ takes $rs$ interchanges. The resulting factor $(-1)^{rs}$ in the wedge product is exactly the sign in the symmetry on the right.*

Thus $D$ defines a map of commutative monoids from $\mathcal F$ to the grouplike object $\mathcal L$. The identity and the transposition act on the same line by $+1$ and $-1$, distinct automorphisms in this groupoid. The loops therefore remain nonhomotopic after group completion.

**Classical commutative monoids.** To study components, take a classical abelian group $G$ as the target. When $G$ is regarded as a discrete anima, maps into it depend only on components, and the mapping animae are discrete. The homotopy in the definition reduces to the equality $\tilde f\circ\eta=f$.

Let $M$ be a classical commutative monoid, written additively. Represent a formal difference $a-b$ by a pair $(a,b)$, add componentwise, and impose the relation
$$
\begin{aligned}
&(a,b)\sim(a',b')\\
&\iff \exists c\in M,\quad a+b'+c=a'+b+c.
\end{aligned}
$$
The resulting group is the **Grothendieck group** of $M$. Interchanging the entries gives the inverse. The natural map sends $a$ to $[(a,0)]$. Every monoid homomorphism $f\colon M\to G$ extends uniquely by
$$
\tilde f([(a,b)])=f(a)-f(b).
$$
Why allow the extra term $c$ on both sides? If adding it makes the two sides equal, we can cancel $f(c)$ in any abelian group, so the two differences must represent the same group element. We need not be able to cancel $c$ in $M$.

**The tangent bundle of the sphere.** Isomorphism classes of finitely generated projective modules form a commutative monoid under direct sum. Even a free summand need not cancel. Put
$$
A=\mathbb R[x,y,z]/(x^2+y^2+z^2-1).
$$
Let $P$ be the kernel of $q=(x,y,z)\colon A^3\to A$ and let $s=(x,y,z)^{\mathsf T}$ be the column vector. The defining relation of $A$ gives $qs=1$.

![The surjection q in the short exact sequence has kernel P and a right inverse s.](#fig-3)
*The right inverse gives a decomposition $A^3\simeq P\oplus A$, so $P$ is finitely generated and projective.*

Comparing two decompositions of $A^3$ gives
$$
P\oplus A\simeq A^2\oplus A.
$$
If we could cancel $A$, we would have $P\simeq A^2$. But at each real point $p$, the fibre of $P$ is the tangent plane perpendicular to $p$. Evaluating the first vector of a basis of $P$ at every point would give a nowhere-vanishing continuous tangent vector field on $S^2$, contradicting the hairy ball theorem.

Thus $P\not\simeq A^2$, yet $[P]=[A^2]$ in the group completion. The extra term $c$ is the isomorphism class of $A$.

## Properties

**Adjunction and components.** The natural equivalence in the definition makes group completion left adjoint to the inclusion of grouplike objects. If $M$ is already grouplike, $\eta$ is an equivalence. For a classical abelian group $G$, maps to $G$ depend only on components. The classical universal property therefore gives
$$
\pi_0(M^{\mathrm{gp}})\cong(\pi_0 M)^{\mathrm{gp}}.
$$

**Finite sets and the sphere spectrum.** Up to bijection, a finite set is determined by its cardinality. Thus $\pi_0\mathcal F\cong\mathbb N$ and $\pi_0(\mathcal F^{\mathrm{gp}})\cong\mathbb Z$. Under disjoint union, $\mathcal F$ is the free commutative monoid in animae on a point. The Barratt–Priddy–Quillen–Segal theorem identifies its group completion with the infinite loop anima of the [[sphere-spectrum|sphere spectrum]],
$$
\mathcal F^{\mathrm{gp}}\simeq\Omega^\infty\mathbb S.
$$

**Grouplikeness.** The monoid $M$ is grouplike if and only if the following map is an equivalence.
$$
M\times M\longrightarrow M\times M,\quad (x,y)\longmapsto(x,xy).
$$
This map preserves the first coordinate and acts on the fibre over $x$ by left multiplication by $x$. If $M$ is grouplike, then for each $x\in M$ we can choose $y\in M$ with $[y]=[x]^{-1}$. A path from $xy$ to the unit makes left multiplication by $y$ a homotopy inverse to left multiplication by $x$. An equivalence on every fibre is an equivalence. Conversely, passing to components shows that each left translation is bijective, so every element has an inverse.

**The bar construction.** How can we construct the entire group completion from $M$? Take the [[geometric-realization-simplicial|geometric realization]] of the simplicial anima $[n]\mapsto M^n$. The outer faces drop the first or last entry, the inner faces multiply adjacent entries, and degeneracies insert the unit. The resulting classifying anima is
$$
BM=\operatorname{colim}_{[n]\in\mathbb{\Delta}^{\mathrm{op}}} M^n.
$$
The term $M^0=*$ gives a basepoint $e$. Both endpoints of each edge map to $e$, so every $x\in M$ determines a loop $\ell_x$. How does multiplication enter the picture?

![The edges of the two-simplex give the loops for x, y and xy. All three vertices map to the basepoint.](#fig-4)
*The two-simplex $(x,y)$ gives a homotopy from the concatenation of $\ell_x$ followed by $\ell_y$ to $\ell_{xy}$.*

Higher simplices supply the coherences between these homotopies. Geometric realization of simplicial animae commutes with finite products, and the loop functor also preserves finite products, so this construction preserves the commutative monoid structure. By the bar–loop adjunction and the recognition theorem for loop spaces, the resulting map $M\to\Omega BM$ exhibits $\Omega BM$ as the group completion.

![Pulling the basepoint back along itself gives the loop anima in the upper left.](#fig-5)
*A point in the upper left specifies a homotopy between the two basepoint maps, that is, a loop in $BM$ based at $e$.*

**The McDuff–Segal group completion theorem.** Let $k$ be a commutative ring. Each component determines a class in $H_0(M;k)$. Homotopy commutativity puts these classes in the centre of the graded Pontryagin ring $H_*(M;k)$. The map induced by $\eta$ inverts them and gives a localization isomorphism
$$
H_*(M;k)[(\pi_0 M)^{-1}]\xrightarrow{\sim}H_*(M^{\mathrm{gp}};k).
$$
Proposition 1 of McDuff and Segal gives the integral statement. For general coefficients, localize the universal coefficient short exact sequence. Filtered colimits are exact and commute with both tensor products and $\operatorname{Tor}_1$.

We can now compute the first homology of each component of $\mathcal F^{\mathrm{gp}}$. Take integral coefficients and write $t$ for the class of a singleton in degree zero. Multiplication by $t$ adds a fixed point to a permutation. After localization we can move a class $z$ on component $n$ to component $0$ by multiplying by $t^{-n}$. Since $t^{-n}z=t^{-(n+1)}(tz)$, we obtain
$$
H_1(\mathcal F^{\mathrm{gp}}_0;\mathbb Z)
\cong\operatorname{colim}_n H_1(B\Sigma_n;\mathbb Z).
$$
For $n\ge2$, $H_1(B\Sigma_n;\mathbb Z)$ is the abelianization of $\Sigma_n$, which the sign homomorphism identifies with $\mathbb Z/2$. Adding a fixed point preserves the sign, so the colimit is again $\mathbb Z/2$. Translation gives equivalences between components. Translating the transposition class to any component gives a generator of its first homology group.

**The noncommutative case.** In the category of $\mathbb E_1$-monoids, $\Omega BM$ still gives the group completion, but elements of its group of components need not be right fractions. For the free monoid $M$ on $a,b$, the group $\pi_0(\Omega BM)$ is the free group $F_2$. If $a^{-1}b=uv^{-1}$ for $u,v\in M$, then $bv=au$, impossible since the initial letters differ. Here $aM\cap bM$ is empty, violating the right Ore condition.

## Connections

**The Grothendieck group of vector bundles.** In the tangent bundle example we used only the isomorphism classes of finitely generated projective modules. On an affine scheme $\operatorname{Spec}A$, short exact sequences of [[vector-bundle|vector bundles]] split because the quotient corresponds to a projective module. Group-completing the isomorphism classes under direct sum therefore gives the [[grothendieck-group|Grothendieck group of vector bundles]] $K_0(A)$. On a general scheme, each short exact sequence imposes a relation
$$
\begin{gathered}
0\to E'\to E\to E''\to0,\\
[E]=[E']+[E''].
\end{gathered}
$$

**Connective $K$-theory.** Keeping the isomorphisms between finitely generated projective $A$-modules gives the groupoid $\mathsf{Vect}(A)$. Under the equivalence between grouplike commutative monoids in animae and connective spectra, its group completion corresponds to the [[connective-k-theory|connective $K$-theory]] spectrum $\mathrm{k}(A)$. Taking components recovers $K_0(A)$.

Grouplikeness plays a similar role in motivic homotopy theory. Over a perfect field, the [[motivic-recognition-principle|motivic recognition principle]] identifies grouplike framed motivic spaces with very effective motivic spectra.

## Supplements

### Why must every continuous tangent vector field on the two-sphere vanish somewhere?

Suppose there were a nowhere-vanishing continuous tangent field on the unit sphere $S^2\subset\mathbb R^3$. Dividing each vector by its length gives a continuous unit tangent field $v$. Since $p$ and $v(p)$ are orthogonal unit vectors, the following formula gives a point on the sphere for every $0\le t\le1$.
$$
H(p,t)=p\cos(\pi t)+v(p)\sin(\pi t).
$$

![The great semicircle determined by a unit tangent vector runs to the antipode.](#fig-6)
*The great semicircle from $p$ to $-p$ passes through $H(p,\tfrac12)=v(p)$ halfway along. If $v(p)$ varies continuously with $p$, these semicircles fit together into a homotopy.*

The identity $H(-,0)$ has degree $+1$. The antipodal map $H(-,1)$ sends $p$ to $-p$ and is a composite of three coordinate reflections. Each reverses the orientation of the sphere, so the antipodal map has degree $(-1)^3=-1$.

Homotopic maps induce the same homomorphism on $H_2(S^2;\mathbb{Z})\cong\mathbb{Z}$ and hence have the same degree, a contradiction. On the odd sphere $S^{2n-1}\subset\mathbb{C}^n$, the formula $v(p)=ip$ gives a unit tangent field because $ip$ is orthogonal to $p$ for the real inner product.

# 图源 / Figure sources

```tikz fig-1
\begin{tikzcd}[column sep=4em,row sep=2.25em]
M\arrow[r,"\eta"]\arrow[dr,"f"',"{\alpha}"{pos=.58,above right}]&M^{\mathrm{gp}}\arrow[d,dashed,draw=teal!65!black,"\tilde f"]\\
& G
\end{tikzcd}
```

```tikz fig-2
\begin{tikzcd}[column sep=3.2em,row sep=2.8em]
D(S\sqcup T)\arrow[d,"{D(\sigma)}"'] & D(S)\otimes D(T)\arrow[l,"\sim"']\arrow[d,"{(-1)^{rs}\tau}"]\\
D(T\sqcup S) & D(T)\otimes D(S)\arrow[l,"\sim"]
\end{tikzcd}
```

```tikz fig-3
\begin{tikzcd}[column sep=1.75em]
0\arrow[r]&P\arrow[r,hook]&A^3\arrow[r,shift left=.5ex,"q"]&A\arrow[l,shift left=.5ex,"s",draw=teal!65!black,text=teal!65!black]\arrow[r]&0
\end{tikzcd}
```

```tikz fig-4
\begin{tikzcd}[column sep=2.1em,row sep=2.2em]
& e\arrow[dr,"{\ell_y}"]&\\
e\arrow[ur,"{\ell_x}"]\arrow[rr,"{\ell_{xy}}"']&& e
\end{tikzcd}
```

```tikz fig-5
\begin{tikzcd}[column sep=2.75em,row sep=2.0em]
\Omega BM\arrow[r]\arrow[d]\arrow[dr,phantom,"\lrcorner"{pos=.15}] & *\arrow[d,"e"]\\
*\arrow[r,"e"']& BM
\end{tikzcd}
```

```tikz fig-6
\begin{tikzpicture}[scale=1.05, >=Latex]
  \fill[teal!8] (0,0) circle (1.55);
  \draw[teal!65!black!45, densely dashed, line width=0.75pt] (1.55,0) arc (0:180:1.55 and 0.44);
  \draw[teal!65!black!70, line width=0.75pt] (-1.55,0) arc (180:360:1.55 and 0.44);
  \draw[teal!65!black, thick] (0,0) circle (1.55);
  \node[font=\small,text=teal!65!black] at (1.35,-1.12) {$S^2$};
  \draw[black!35, densely dotted, line width=0.75pt] (-1.096,-1.096) -- (1.096,1.096);
  \fill[black!55] (0,0) circle (1.4pt);
  \draw[->,teal!65!black,very thick] (1.096,1.096) -- node[above right,font=\small] {$v(p)$} (0,2.192);
  \draw[teal!65!black, line width=0.65pt] (0.97,0.97) -- (0.844,1.096) -- (0.97,1.222);
  \draw[red!62!black,line width=1.45pt] (45:1.55) arc (45:225:1.55);
  \draw[->,red!62!black,line width=1.45pt] (83:1.55) arc (83:97:1.55);
  \draw[->,red!62!black,line width=1.45pt] (172:1.55) arc (172:186:1.55);
  \fill[red!62!black] (135:1.55) circle (2.0pt)
    node[above left,font=\small] {$H(p,\tfrac12)$};
  \fill[teal!65!black] (45:1.55) circle (2.3pt);
  \node[right,font=\small,text=teal!65!black] at (1.16,1.08) {$p$};
  \fill[red!62!black] (225:1.55) circle (2.3pt);
  \node[below left,font=\small,text=red!62!black] at (-1.12,-1.12) {$-p$};
\end{tikzpicture}
```
