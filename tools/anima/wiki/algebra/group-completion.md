+++
order = 40
keywords = ["群化"]
tags = ["GG7L", "G364"]
catalog_order = 289
related = ["grouplike", "vector-bundle", "connective-k-theory", "virtual-vector-bundle", "motivic-recognition-principle", "grothendieck-group", "anima", "sphere-spectrum", "geometric-realization-simplicial"]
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

有限集作不交并时，元素个数相加。若只记个数，我们得到自然数的加法。再允许作差，就从 $\mathbb N$ 得到 $\mathbb Z$。这就是一个**群完备化**的例子。

两个单元素集作不交并，得到的二元素集有两种自同构。一种保持两个元素不动，另一种交换它们。只记数目 $2$ 就分不出这两种自同构了。若要把双射也保留下来，可以直接对有限集和双射组成的群胚作群完备化。那时，这两种自同构还分得开吗？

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
也就是说，给定交换幺半群态射 $f\colon M\to G$，我们要找下图中的虚线，并给出使三角形交换的同伦。

![从群完备化到群状对象的虚线与指定同伦一起给出分解。](#fig-1)
*一份分解包括 $\tilde f$ 和同伦 $\alpha\colon\tilde f\circ\eta\simeq f$。所有分解组成的生象是 $\eta^*$ 在 $f$ 处的纤维，因而可缩。*

## 例子

**经典交换幺半群.** 当 $M$ 是经典交换幺半群，$G$ 是经典交换群时，到 $G$ 的映射生象是静止的。三角形交换就只要求 $\tilde f\circ\eta=f$。这时用形式差构造 $M$ 的 [[grothendieck-group|Grothendieck 群]]。以 $(a,b)$ 表示 $a-b$，按分量相加，等价关系为
$$
\begin{aligned}
&(a,b)\sim(a',b')\\
&\iff \exists c\in M,\quad a+b'+c=a'+b+c.
\end{aligned}
$$
自然映射取 $a\mapsto[(a,0)]$，唯一的分解由 $\tilde f([(a,b)])=f(a)-f(b)$ 给出。在群 $G$ 里可以消去 $f(c)$，但在 $M$ 里未必能消去 $c$。

**球面的切丛.** 在有限投射模的同构类组成的交换幺半群里，加法是直和。直和中的自由模未必能消去。取
$$
A=\mathbb R[x,y,z]/(x^2+y^2+z^2-1).
$$
记 $(x,y,z)\colon A^3\to A$ 的核为 $P$。列向量 $(x,y,z)^{\mathsf{T}}$ 给出右逆，故
$$
P\oplus A\simeq A^2\oplus A,\qquad [P]=[A^2]\in K_0(A).
$$
在每个实点 $p$，$P$ 的纤维就是与 $p$ 正交的切平面。若 $P\simeq A^2$，任取一个基向量便得到 $S^2$ 上处处非零的连续切向量场，与毛球定理矛盾。
因此 $P\not\simeq A^2$。在形式差的等价关系中，这个例子要加上的 $c$ 正是自由模 $A$ 的同构类。

**有限集与球谱.** 回到开头的例子。每个 $n$ 元集的自同构群都是对称群 $\Sigma_n$，所以有限集和双射组成的生象为
$$
\mathsf{Fin}^\simeq\simeq\coprod_{n\ge0}B\Sigma_n.
$$
在 $B\Sigma_2$ 中，恒等和换位分别给出常值环路和换位环路。不交并使 $\mathsf{Fin}^\simeq$ 成为由一点自由生成的交换幺半群。由 Barratt–Priddy–Quillen 定理，它的群完备化是[[sphere-spectrum|球谱]]的无穷环路生象。
$$
(\mathsf{Fin}^\simeq)^{\mathrm{gp}}\simeq\Omega^\infty\mathbb S.
$$
取连通分支得到 $\mathbb Z$。要分辨同一分支内的两条环路，下面还要看第一同调群。

## 性质

**伴随与连通分支.** 定义中的自然等价表明，群完备化是群状对象的包含函子的左伴随。若 $M$ 已经群状，$\eta$ 就是等价。把 $G$ 取为任意经典交换群时，映射只依赖于连通分支。由经典群完备化的泛性质可得
$$
\pi_0(M^{\mathrm{gp}})\cong(\pi_0 M)^{\mathrm{gp}}.
$$

**群状条件.** $M$ 群状当且仅当下式给出等价。
$$
M\times M\longrightarrow M\times M,\quad (x,y)\longmapsto(x,xy).
$$
事实上，若每个分支可逆，选取逆分支中的一点作乘法，就得到左乘 $x$ 的同伦逆。反过来，对上式取连通分支，便知左乘每个元素都是双射。

**杠构造.** 要计算整个生象，可以先取单纯生象 $[n]\mapsto M^n$ 的[[geometric-realization-simplicial|几何实现]]。两端的面映射删去首项或末项，中间的面映射合并相邻两项，退化映射插入单位元。记所得的分类生象为
$$
BM=\operatorname{colim}_{[n]\in\mathbb{\Delta}^{\mathrm{op}}} M^n.
$$
零次的 $M^0=*$ 给出基点。取这个基点到自身的路径，就得到群完备化。

![将分类生象的基点沿自身拉回，左上角是环路生象。](#fig-2)
*两条基点映射的拉回给出 $M^{\mathrm{gp}}\simeq\Omega BM$。一维单形给出环路，因而有自然映射 $M\to\Omega BM$。*

**McDuff–Segal 群完备化定理.** 设 $k$ 是交换环。每个连通分支给出 $H_0(M;k)$ 中的元素。因为 $M$ 的乘法同伦交换，这些元素都在分次 Pontryagin 环 $H_*(M;k)$ 的中心。沿 $\eta$ 诱导的同调映射使它们可逆，并给出局部化同构
$$
H_*(M;k)[(\pi_0 M)^{-1}]\xrightarrow{\sim}H_*(M^{\mathrm{gp}};k).
$$
McDuff–Segal 的命题 1 给出整数系数的结论。结合泛系数定理和滤过余极限的正合性，就得到一般系数的情形。

回到有限集，取整数系数。换位在 $H_1(B\Sigma_2;\mathbb Z)$ 中的类非零，因为符号同态将它送到 $-1$。与其他有限集作不交并，只会给这个置换添上不动点，符号仍为 $-1$。所以这个类在局部化后仍然非零，群完备化后换位给出的环路与恒等环路依然不同伦。

**非交换情形.** 对一般的 $\mathbb E_1$-幺半群，$\Omega BM$ 仍给出群完备化，但未必能用右分式表示每个元素。以两个字母 $a,b$ 生成的自由幺半群 $M$ 为例，它的群完备化的连通分支组成自由群 $F_2$。若 $a^{-1}b=uv^{-1}$，其中 $u,v\in M$，就有 $bv=au$。这两个字的首字母不同，不可能相等。这里右 Ore 条件要求的 $aM\cap bM\ne\varnothing$ 已经不成立。

## 关联

**向量丛的 Grothendieck 群.** 在仿射概形 $\operatorname{Spec}A$ 上，[[vector-bundle|向量丛]]的短正合列都分裂，因为商丛对应的模是投射模。因此把有限投射 $A$-模的同构类按直和作群完备化就得到 $K_0(A)$。在一般概形上定义向量丛的 Grothendieck 群，还要对每个短正合列 $0\to E'\to E\to E''\to0$ 加上关系 $[E]=[E']+[E'']$。

**连合 $K$-理论与母题识别原理.** 在群状交换幺半群与连合谱的等价下，$\mathsf{Vect}(A)^{\mathrm{gp}}$ 对应[[connective-k-theory|连合 $K$-理论]]谱 $\mathrm{k}(A)$。这里 $\mathsf{Vect}(A)$ 保留了有限投射模之间的所有同构。在完美域上，母题识别原理给出群状标架母题空间与强有效母题谱之间的等价。

## 补充

### 为什么二维球面上的连续切向量场必定在某一点处为零？

假设单位球面 $S^2\subset\mathbb{R}^3$ 上存在处处非零的连续切向量场。把各点的向量除以自身的长度，得到连续单位切向量场 $v$。由于 $\langle p,v(p)\rangle=0$，下式给出的点始终在球面上
$$
H(p,t)=p\cos(\pi t)+v(p)\sin(\pi t),\qquad 0\leq t\leq 1.
$$

![从球面上一点沿单位切向量确定的大圆走到对径点。](#fig-3)
*在 $p$ 处选定单位切向量，就确定了大圆上从 $p$ 到 $-p$ 的一段半圆弧。若能随 $p$ 连续地选取 $v(p)$，所有这些路径就给出一个同伦。*

$H(-,0)$ 是恒等映射，度为 $+1$。$H(-,1)$ 是对径映射 $p\mapsto-p$，可以分解成三次坐标反射。每次反射都反转球面的定向，故对径映射的度为 $(-1)^3=-1$。

同伦的映射在 $H_2(S^2;\mathbb{Z})\cong\mathbb{Z}$ 上诱导同一个同态，因而度相等。这与上面的计算矛盾。奇数维球面 $S^{2n-1}\subset\mathbb{C}^n$ 上则有现成的单位切向量场 $v(p)=ip$，因为 $ip$ 与 $p$ 在实内积下正交。

# group completion

Disjoint union of finite sets adds their cardinalities. Keeping only the cardinalities gives the additive monoid $\mathbb N$. Allowing differences gives $\mathbb Z$. This is an example of **group completion**.

The disjoint union of two singletons has two automorphisms, the identity and the transposition. The number $2$ alone cannot distinguish them. Instead of counting, we can apply group completion to the groupoid of finite sets and bijections under disjoint union. Do the two automorphisms remain distinguishable?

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
In other words, given a map $f\colon M\to G$ of commutative monoids, we seek the dashed map together with a homotopy making the triangle commute.

![The dashed map from the group completion to the grouplike object and the indicated homotopy give a factorization.](#fig-1)
*A factorization consists of $\tilde f$ and a homotopy $\alpha\colon\tilde f\circ\eta\simeq f$. The anima of all factorizations is the fibre of $\eta^*$ at $f$ and is therefore contractible.*

## Examples

**Classical commutative monoids.** Take a classical commutative monoid $M$ and a classical abelian group $G$. Mapping animae into $G$ are discrete, so the triangle requires just the equality $\tilde f\circ\eta=f$. The classical completion is the [[grothendieck-group|Grothendieck group]] of $M$. Represent the formal difference $a-b$ by $(a,b)$, add componentwise, and impose the relation
$$
\begin{aligned}
&(a,b)\sim(a',b')\\
&\iff \exists c\in M,\quad a+b'+c=a'+b+c.
\end{aligned}
$$
The unit sends $a$ to $[(a,0)]$, and the unique factorization is given by $\tilde f([(a,b)])=f(a)-f(b)$. We can cancel $f(c)$ in $G$ even when we cannot cancel $c$ in $M$.

**The tangent bundle of the sphere.** In the commutative monoid of isomorphism classes of finite projective modules, addition is direct sum. A free summand need not cancel. Put
$$
A=\mathbb R[x,y,z]/(x^2+y^2+z^2-1).
$$
Let $P$ be the kernel of $(x,y,z)\colon A^3\to A$. The column vector $(x,y,z)^{\mathsf{T}}$ gives a right inverse, so
$$
P\oplus A\simeq A^2\oplus A,\qquad [P]=[A^2]\in K_0(A).
$$
At each real point $p$, the fibre of $P$ is the tangent plane perpendicular to $p$. If $P\simeq A^2$, a basis vector would give a nowhere-vanishing continuous tangent field on $S^2$, contradicting the hairy ball theorem.
Thus $P\not\simeq A^2$. The extra term $c$ in the relation on formal differences is the isomorphism class of $A$.

**Finite sets and the sphere spectrum.** Return to the opening example. An $n$-element set has automorphism group $\Sigma_n$, so the anima of finite sets and bijections is
$$
\mathsf{Fin}^\simeq\simeq\coprod_{n\ge0}B\Sigma_n.
$$
In $B\Sigma_2$ the identity and the transposition give the constant loop and the transposition loop, respectively. Under disjoint union $\mathsf{Fin}^\simeq$ is the free commutative monoid on a point. The Barratt–Priddy–Quillen theorem identifies its group completion with the infinite loop anima of the [[sphere-spectrum|sphere spectrum]].
$$
(\mathsf{Fin}^\simeq)^{\mathrm{gp}}\simeq\Omega^\infty\mathbb S.
$$
Its components form $\mathbb Z$. To distinguish two loops in the same component, we will use first homology.

## Properties

**Adjunction and components.** The natural equivalence in the definition makes group completion left adjoint to the inclusion of grouplike objects. If $M$ is already grouplike, $\eta$ is an equivalence. For a classical abelian group $G$, maps to $G$ depend only on components. The classical universal property therefore gives
$$
\pi_0(M^{\mathrm{gp}})\cong(\pi_0 M)^{\mathrm{gp}}.
$$

**Grouplikeness.** The monoid $M$ is grouplike if and only if the following map is an equivalence.
$$
M\times M\longrightarrow M\times M,\quad (x,y)\longmapsto(x,xy).
$$
Indeed, when every component is invertible, left multiplication by a point in the inverse component gives a homotopy inverse to left multiplication by $x$. Conversely, passing to components shows that every left translation is bijective.

**The bar construction.** To compute the entire anima, take the [[geometric-realization-simplicial|geometric realization]] of the simplicial anima $[n]\mapsto M^n$. The outer faces drop the first or last entry, the inner faces multiply adjacent entries, and degeneracies insert the unit. The resulting classifying anima is
$$
BM=\operatorname{colim}_{[n]\in\mathbb{\Delta}^{\mathrm{op}}} M^n.
$$
The term $M^0=*$ gives a basepoint. Taking paths from this point to itself gives the group completion.

![Pulling the basepoint back along itself gives the loop anima in the upper left.](#fig-2)
*The pullback of the two basepoint maps gives $M^{\mathrm{gp}}\simeq\Omega BM$. The edges supply loops and hence the natural map $M\to\Omega BM$.*

**The McDuff–Segal group completion theorem.** Let $k$ be a commutative ring. Each component determines a class in $H_0(M;k)$. Homotopy commutativity puts these classes in the centre of the graded Pontryagin ring $H_*(M;k)$. The map induced by $\eta$ inverts them and gives a localization isomorphism
$$
H_*(M;k)[(\pi_0 M)^{-1}]\xrightarrow{\sim}H_*(M^{\mathrm{gp}};k).
$$
Proposition 1 of McDuff and Segal gives the integral statement. The universal coefficient theorem and exactness of filtered colimits extend it to general coefficients.

For finite sets, take integral coefficients. The transposition gives a nonzero class in $H_1(B\Sigma_2;\mathbb Z)$, detected by the sign homomorphism. Disjoint union with any finite set just adds fixed points, so the sign remains $-1$. The class survives localization. Thus the loop given by the transposition is still not homotopic to the constant loop after group completion.

**The noncommutative case.** For an $\mathbb E_1$-monoid, $\Omega BM$ still gives group completion, but right fractions need not suffice. For the free monoid $M$ on $a,b$, the components of its group completion form the free group $F_2$. If $a^{-1}b=uv^{-1}$ for $u,v\in M$, then $bv=au$, impossible since the initial letters differ. Even the requirement $aM\cap bM\ne\varnothing$ of the right Ore condition fails here.

## Connections

**The Grothendieck group of vector bundles.** Short exact sequences of vector bundles split on $\operatorname{Spec}A$ because the quotient corresponds to a projective module. Thus group-completing the isomorphism classes of finite projective $A$-modules under direct sum gives $K_0(A)$. For vector bundles on a general scheme, one imposes the relation $[E]=[E']+[E'']$ for every short exact sequence $0\to E'\to E\to E''\to0$.

**Connective $K$-theory and motivic recognition.** Under the equivalence between grouplike commutative monoids in animae and connective spectra, $\mathsf{Vect}(A)^{\mathrm{gp}}$ corresponds to the [[connective-k-theory|connective $K$-theory]] spectrum $\mathrm{k}(A)$. Here $\mathsf{Vect}(A)$ retains all isomorphisms between finite projective modules. Over a perfect field, the motivic recognition principle identifies grouplike framed motivic spaces with very effective motivic spectra.

## Supplements

### Why must every continuous tangent vector field on the two-sphere vanish somewhere?

Suppose there were a nowhere-vanishing continuous tangent field on the unit sphere $S^2\subset\mathbb{R}^3$. Dividing each vector by its length gives a continuous unit tangent field $v$. Since $\langle p,v(p)\rangle=0$, the following homotopy takes values in the sphere
$$
H(p,t)=p\cos(\pi t)+v(p)\sin(\pi t),\qquad 0\leq t\leq 1.
$$

![The great semicircle determined by a unit tangent vector runs to the antipode.](#fig-3)
*A unit tangent vector determines a path from $p$ to $-p$ along a great circle. If $v(p)$ varies continuously with $p$, these paths fit together into a homotopy.*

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
\begin{tikzcd}[column sep=2.75em,row sep=2.0em]
\Omega BM\arrow[r]\arrow[d]\arrow[dr,phantom,"\lrcorner"{pos=.15}] & *\arrow[d,"e"]\\
*\arrow[r,"e"']& BM
\end{tikzcd}
```

```tikz fig-3
\begin{tikzpicture}[scale=1.05, >=Latex]
  \fill[teal!8] (0,0) circle (1.55);
  \draw[teal!65!black!45, densely dashed, line width=0.75pt] (1.55,0) arc (0:180:1.55 and 0.44);
  \draw[teal!65!black!70, line width=0.75pt] (-1.55,0) arc (180:360:1.55 and 0.44);
  \draw[teal!65!black, thick] (0,0) circle (1.55);
  \node[font=\small, text=teal!65!black] at (1.68,-1.28) {$S^2 \subset \mathbb{R}^3$};
  \draw[black!35, densely dotted, line width=0.75pt] (-1.096,-1.096) -- (1.096,1.096);
  \fill[black!55] (0,0) circle (1.4pt);
  \draw[->, teal!65!black, very thick] (1.096,1.096) -- node[above right, font=\small] {$v(p)$} (0.32,1.872);
  \draw[teal!65!black, line width=0.65pt] (0.97,0.97) -- (0.844,1.096) -- (0.97,1.222);
  \draw[->, red!62!black, line width=1.45pt] (45:1.55) arc (45:224:1.55);
  \node[above left, font=\scriptsize, text=red!62!black] at (-1.08,1.24) {$H(p,t) = p\cos(\pi t) + v(p)\sin(\pi t)$};
  \fill[teal!65!black] (45:1.55) circle (2.3pt);
  \node[right, font=\small, text=teal!65!black] at (1.18,1.08) {$p\;(t=0,\ \deg H_0=+1)$};
  \fill[red!62!black] (225:1.55) circle (2.3pt);
  \node[below left, font=\small, text=red!62!black] at (-1.12,-1.12) {$-p\;(t=1,\ \deg H_1=-1)$};
\end{tikzpicture}
```
