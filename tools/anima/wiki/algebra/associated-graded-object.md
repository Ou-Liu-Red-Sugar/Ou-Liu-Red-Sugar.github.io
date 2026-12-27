+++
order = 13
keywords = ["结合分次对象"]
catalog_order = 11
related = ["filtration", "associated-graded-algebra", "cofiber", "exact-triangle", "exact-sequence"]
glossary = ["I:associated graded object"]

[[references]]
author = "Benjamin Antieau"
title = "Spectral sequences, décalage, and the Beilinson t-structure"
url = "https://arxiv.org/pdf/2411.09115"
lang = "en"
locators = [{ locator = "Lemma 3.18 and the preceding construction", page = 9 }, { locator = "Definition 4.4", page = 14 }]
+++

# 相伴分次对象

设 $H$ 是交换群 $M$ 的子群。知道 $H$ 和 $M/H$，能否确定 $M$ 的同构类？即使子群和商群都是二阶群，$M$ 也可能是 $\mathbb Z/4$，还可能是 $(\mathbb Z/2)^2$。前者有四阶元，后者没有。

把 $0\subseteq H\subseteq M$ 看成一条[[filtration|滤链]]。对相邻两项取商，依次得到 $H$ 和 $M/H$。滤链有更多项时，也可以逐步取商。把每个商放在相应的次数上，所得的族就称为这条滤链的**相伴分次对象**。

滤链中的态射未必是包含映射。这时，怎样理解“取商”？记 $i\colon H\hookrightarrow M$ 为包含映射。从 $M/H$ 到交换群 $P$ 的同态，恰好对应于在 $H$ 上为零的同态 $g\colon M\to P$，也就是满足 $g\circ i=0$ 的同态。

在有零对象和[[pushout|推出]]的范畴中，把 $i$ 换成任意态射 $u\colon A\to B$，作如下推出。

![从 A 出发，沿 u 和到零对象的态射作推出，得到 Q。右侧为从 B 到 Q 的典范态射 q。](#fig-q)
*方块指定了从 $q\circ u$ 到零态射的同伦。*

对任意对象 $P$，从 $Q$ 到 $P$ 的态射相当于给出 $g\colon B\to P$ 和一条零同伦 $g\circ u\simeq0$。这个 $Q$ 就是 $u$ 的余纤维。

## 定义

设范畴 $\mathcal C$ 有零对象和推出。对象 $X$ 上的升滤链由函子 $F_\bullet X\colon(\mathbb Z,\leq)\to\mathcal C$ 和从它到常值函子 $\operatorname{const}_X$ 的自然变换给出。自然变换指定各项到 $X$ 的态射及其与滤链相容的全部同伦数据。

滤链的**相伴分次对象**是由相邻两项间态射的[[cofiber|余纤维]]组成的族。降滤链用反向的次序 $(\mathbb Z,\geq)$，分量用上标标记。两种编号下分别有
$$
\begin{aligned}
\operatorname{gr}_n^F X&=\operatorname{cofib}(F_{n-1}X\to F_nX),\\
\operatorname{gr}_F^n X&=\operatorname{cofib}(F^{n+1}X\to F^nX).
\end{aligned}
$$

下文的有限滤链都在两端作常值延拓。

## 例子

**稳定范畴.** 设 $F_\bullet X$ 是[[stable-category|稳定范畴]]中的升滤链。取相邻两项间态射 $i_n$ 的余纤维，便得到 $q_n$ 和连接态射 $\delta_n$。后者从第 $n$ 次分量映到前一项的[[suspension|纬悬]]。

![沿滤链的每一步取余纤维，连接态射从该分次项指向前一项的纬悬。](#fig-1)
*沿 $i_n,q_n$ 和虚线标出的 $\delta_n$ 可以读出滤链的第 $n$ 步及其分次项。*

把这三个态射映到同伦范畴，就得到[[exact-triangle|正合三角]]。

同样的构造也适用于降滤链。例如，母题谱 $E$ 的[[slice-filtration|切片滤链]]中，连接相邻两项的态射为 $f_{j+1}E\to f_jE$。取它的余纤维，便得到 $E$ 的第 $j$ 切片。

**Abel 范畴.** 在 [[abelian-category|Abel 范畴]]中，映射生象是静止的。只有当 $g\circ u=0$ 时才有零同伦，此时所有零同伦组成可缩生象。因此余纤维就是经典的[[cokernel|余核]]。如果滤链由 $M$ 的子对象组成，取余核就得到相邻两项的商。
$$
\begin{aligned}
F_{n-1}M\subseteq F_nM
&\quad\Longrightarrow\quad \operatorname{gr}_n^F M=F_nM/F_{n-1}M,\\
F^{n+1}M\subseteq F^nM
&\quad\Longrightarrow\quad \operatorname{gr}_F^n M=F^nM/F^{n+1}M.
\end{aligned}
$$
对模，常把这些分量写成分次直和，例如 $\bigoplus_n\operatorname{gr}_n^F M$。

**两种扩张.** 在 $\mathbb Z/4$ 中取子群 $H=\{0,2\}$，在 $(\mathbb Z/2)^2$ 中取 $H=(\mathbb Z/2)\oplus0$。把 $0,H,M$ 依次编号为 $0,1,2$，则两条滤链的一次和二次分量都同构于 $\mathbb Z/2$。

![两条短正合列的首尾非零项分别同构，中间的两个群不同构。下排虚线给出截面。](#fig-2)
*上排取模 $2$ 的余数，下排投影到第二个分量。虚线是截面 $s(b)=(0,b)$。*

上排的商映射为什么没有截面？商群的生成元只有 $1$ 和 $3$ 两个提升，它们的阶都是 $4$，而截面必须把生成元送到二阶元。这个不分裂的扩张代表 $\operatorname{Ext}^1_{\mathbb Z}(\mathbb Z/2,\mathbb Z/2)\cong\mathbb Z/2$ 中的非零类。

**向量空间.** 对域上的向量空间，有限滤链 $0=F_0V\subseteq\cdots\subseteq F_rV=V$ 的每一步都分裂。在每个 $F_nV$ 中为 $F_{n-1}V$ 选一个补空间，就得到
$$
V\cong\bigoplus_{n=1}^r\operatorname{gr}_n^F V.
$$
这个同构一般依赖于补空间的选择。

## 性质

**用分次项判别等价.** 开头的两个群有同构的分次项。这些同构能否由同一个滤链态射诱导？先在稳定范畴中看一般的判据。

设 $M,N$ 带有有限升滤链，满足
$$
\begin{aligned}
F_0M&=0,& F_rM&=M,\\
F_0N&=0,& F_rN&=N.
\end{aligned}
$$
给定两条滤链之间的自然变换 $f$，记它在第 $n$ 步的分量为 $f_n$。若每个 $\operatorname{gr}_n f$ 都是等价，则每个 $f_n$ 都是等价。

**证明.** 在稳定范畴中，将 $i_n$ 的余纤维序列旋转一次，就得到由 $q_n$ 和 $\delta_n$ 组成的纤维序列。于是 $F_nM$ 是 $\delta_n$ 的纤维。对两条滤链同时作这个构造，由函子性得到下图。

![两行都是纤维序列。右方块由连接态射的自然性给出，左边的竖箭头是它在纤维上诱导的态射。](#fig-3)
*由假设，$\operatorname{gr}_n f$ 是等价。若 $f_{n-1}$ 也是等价，则 $\Sigma f_{n-1}$ 也是，故纤维之间的 $f_n$ 是等价。*

从 $f_0\colon0\to0$ 开始逐步归纳，便知 $f_r\colon M\to N$ 是等价。

在 Abel 范畴中，设 $f\colon M\to N$ 保持这样的有限子对象滤链，记 $f_n$ 为它在第 $n$ 步的限制。若各次分量之间的映射都是同构，就可以用[[exact-sequence|短正合列]]作同样的归纳。

![上排和下排分别由 M 和 N 的第 n 步给出，竖箭头由同一态射诱导。](#fig-4)
*两行都是短正合列。左边和右边的竖箭头若是同构，中间的 $f_n$ 也是同构。*

于是 $f=f_r$ 也是同构。开头的两个群不同构，所以它们的分次项之间的同构不可能来自同一个滤链态射。

**加性不变量.** 在本质小的 Abel 范畴中，上排短正合列在 [[grothendieck-group|Grothendieck 群]]中给出
$$
[F_nM]-[F_{n-1}M]=[\operatorname{gr}_n^F M].
$$
从 $n=1$ 加到 $r$，中间各项抵消，得到
$$
[M]=\sum_{n=1}^r[\operatorname{gr}_n^F M].
$$
对有限长模取长度，对有限维向量空间取维数，也都得到同样的加法公式。

**无穷降滤链.** 若滤链有无穷多步，逐次归纳还能得到什么？设 $p$ 是素数，给 $\mathbb Z$ 和 $p$-进整数环 $\mathbb Z_p$ 都配上 $p$-进滤链。在每个非负次数上，包含 $\mathbb Z\hookrightarrow\mathbb Z_p$ 诱导的映射都是 $\mathbb Z/p$ 的恒等映射。这个包含却不是满射。例如，$p+1$ 与 $p$ 互素，所以 $1/(p+1)$ 是 $p$-进整数，却不是整数。

对每个 $n\ge1$，这个包含都诱导同构 $\mathbb Z/p^n\mathbb Z\cong\mathbb Z_p/p^n\mathbb Z_p$。问题在于能否从这些商群恢复原群。

一般地，设模 $M,N$ 各带有一条由子模组成的降滤链，且 $F^0M=M$，$F^0N=N$。设 $f\colon M\to N$ 保持滤链并在各次分量上诱导同构。固定 $n\ge1$，商模 $M/F^nM$ 上的滤链
$$
M/F^nM\supseteq F^1M/F^nM\supseteq\cdots\supseteq F^nM/F^nM=0
$$
只有有限步，前 $n$ 个分次项和原滤链相同。对 $N$ 也这样取商。把两条有限滤链从零开始反向编号，应用上面的判据，得到
$$
M/F^nM\xrightarrow{\sim}N/F^nN\qquad(n\ge1).
$$
若两个模都完备且分离，就能从这些商模的逆极限恢复原来的模。

![原同态与商模同构的逆极限组成方块，完备且分离时两边的典范映射都是同构。](#fig-5)
*此时两条竖箭头和下边的箭头都是同构，所以 $f$ 也是同构。*

## 关联

**连接态射.** 两条滤链的分次项分别等价，连接态射也会相同吗？取 [[eilenberg-maclane-spectrum|Eilenberg–MacLane 谱]] $A=\mathrm H\mathbb Z$。考虑两条形如 $0\to A\to X$ 的降滤链，其中 $F^1=A$，$p\ge2$ 时恒为零，$p\le0$ 时恒为 $X$。记 $G^p=\operatorname{gr}_F^p X$。下图分别把两条滤链的 $F^1\to F^0$ 补成余纤维序列。

![上排从 A 映到零谱，下排把 A 映到直和的第一个分量。两行的余纤维都是 A 的纬悬，连接态射一个是等价，一个是零。](#fig-connect)
*下排投影到第二个分量，虚线是第二个分量的包含。*

两条滤链都有 $G^0\simeq\Sigma A$、$G^1\simeq A$。上排 $F^0=0$，故连接态射是等价。下排的投影有截面，而投影与连接态射的复合零同伦，所以连接态射本身就零同伦。

两条滤链的谱序列在第一页上有相同的群，$\pi_1G^0\cong\pi_0G^1\cong\mathbb Z$。由于 $F^1\to G^1$ 是等价，《[[filtration|滤链]]》中的微分 $\mathrm{d}_1\colon\pi_1G^0\to\pi_0G^1$ 就由图中的连接态射诱导。它在上排是同构，在下排是零。

**法锥.** 在交换环 $A$ 中取理想 $I$。由于 $I^mI^n\subseteq I^{m+n}$，降滤链 $F^nA=I^n$（$n\ge0$）的相伴分次对象带有乘法。取所得[[associated-graded-algebra|相伴分次代数]]的谱，得到闭浸入 $\operatorname{Spec}(A/I)\hookrightarrow\operatorname{Spec}A$ 的[[normal-cone|法锥]]。

# associated graded object

Let $H$ be a subgroup of an abelian group $M$. Do $H$ and $M/H$ determine $M$ up to isomorphism? Even if both have order two, $M$ could be $\mathbb Z/4$ or $(\mathbb Z/2)^2$. Only the first group has an element of order four.

Regard $0\subseteq H\subseteq M$ as a [[filtration|filtration]]. The successive quotients are $H$ and $M/H$, in that order. The same construction works with more steps. The family of successive quotients indexed by their degrees is the **associated graded object** of the filtration.

The maps in a filtration need not be inclusions. What can replace the quotient in that case? Write $i\colon H\hookrightarrow M$ for the inclusion. Homomorphisms from $M/H$ to an abelian group $P$ correspond to homomorphisms $g\colon M\to P$ that vanish on $H$, that is, satisfy $g\circ i=0$.

In a category with a zero object and [[pushout|pushouts]], replace $i$ by any morphism $u\colon A\to B$ and form the following pushout.

![The pushout of u and the map from A to the zero object is Q, with canonical map q from B to Q.](#fig-q)
*The square specifies a homotopy from $q\circ u$ to the zero map.*

For any object $P$, giving a map $Q\to P$ amounts to giving a map $g\colon B\to P$ together with a nullhomotopy $g\circ u\simeq0$. The object $Q$ is the cofiber of $u$.

## Definition

Let $\mathcal C$ be a category with a zero object and pushouts. An increasing filtration on $X$ consists of a functor $F_\bullet X\colon(\mathbb Z,\leq)\to\mathcal C$ and a natural transformation to the constant functor $\operatorname{const}_X$. This specifies the maps from all stages to $X$ together with their coherences.

The **associated graded object** is the family of [[cofiber|cofibers]] of the maps between consecutive stages. A decreasing filtration uses the reverse order $(\mathbb Z,\geq)$ and superscripts. In the two conventions, respectively,
$$
\begin{aligned}
\operatorname{gr}_n^F X&=\operatorname{cofib}(F_{n-1}X\to F_nX),\\
\operatorname{gr}_F^n X&=\operatorname{cofib}(F^{n+1}X\to F^nX).
\end{aligned}
$$

We extend finite filtrations by constants at both ends.

## Examples

**Stable categories.** Let $F_\bullet X$ be an increasing filtration in a [[stable-category|stable category]]. Taking the cofiber of the transition map $i_n\colon F_{n-1}X\to F_nX$ gives $q_n$ and a connecting map $\delta_n$ from the graded piece to the [[suspension|suspension]] of the preceding stage.

![Each graded piece is the cofiber of one step, with a connecting map to the suspension of the preceding stage.](#fig-1)
*The arrows $i_n$, $q_n$ and the dashed arrow $\delta_n$ show how the graded piece fits into the filtration at stage $n$.*

In the homotopy category these three maps form an [[exact-triangle|exact triangle]].

The same construction works for decreasing filtrations. For example, in the [[slice-filtration|slice filtration]] of a motivic spectrum $E$, the cofiber of $f_{j+1}E\to f_jE$ is the $j$th slice of $E$.

**Abelian categories.** In an [[abelian-category|abelian category]], mapping animae are static. A nullhomotopy of $g\circ u$ exists precisely when $g\circ u=0$, in which case the anima of choices is contractible. Thus the cofiber is the classical [[cokernel|cokernel]]. For a filtration by subobjects of $M$, this cokernel is the quotient of consecutive terms.
$$
\begin{aligned}
F_{n-1}M\subseteq F_nM
&\quad\Longrightarrow\quad \operatorname{gr}_n^F M=F_nM/F_{n-1}M,\\
F^{n+1}M\subseteq F^nM
&\quad\Longrightarrow\quad \operatorname{gr}_F^n M=F^nM/F^{n+1}M.
\end{aligned}
$$
For modules we often write this family as a graded direct sum, for instance $\bigoplus_n\operatorname{gr}_n^F M$.

**Two extensions.** Take $H=\{0,2\}$ in $\mathbb Z/4$ and $H=(\mathbb Z/2)\oplus0$ in $(\mathbb Z/2)^2$. Index $0,H,M$ by $0,1,2$. Both filtrations have $\mathbb Z/2$ in degrees one and two.

![The outer nonzero terms of the two short exact sequences are isomorphic in pairs. The middle groups are not isomorphic. The lower row has a section.](#fig-2)
*The top quotient is reduction modulo $2$. The bottom quotient is the second projection with section $s(b)=(0,b)$.*

Why is there no section in the top row? The generator of the quotient lifts only to $1$ and $3$, both of order four. A section would have to lift it to an element of order two. This nonsplit extension represents the nonzero class in $\operatorname{Ext}^1_{\mathbb Z}(\mathbb Z/2,\mathbb Z/2)\cong\mathbb Z/2$.

**Vector spaces.** Over a field each step of a finite filtration $0=F_0V\subseteq\cdots\subseteq F_rV=V$ splits. Choosing a complement to $F_{n-1}V$ in each $F_nV$ gives
$$
V\cong\bigoplus_{n=1}^r\operatorname{gr}_n^F V.
$$
This isomorphism generally depends on the choices.

## Properties

**Detecting equivalences.** The two groups in the opening example have isomorphic graded pieces. Can these isomorphisms come from a single map of filtrations? Consider first the general criterion in a stable category.

Suppose $M$ and $N$ have finite increasing filtrations with
$$
\begin{aligned}
F_0M&=0,& F_rM&=M,\\
F_0N&=0,& F_rN&=N.
\end{aligned}
$$
Let $f_n$ be the component at stage $n$ of a natural transformation $f$ between the filtrations. If each $\operatorname{gr}_n f$ is an equivalence, then so is each $f_n$.

**Proof.** In a stable category, rotating the cofiber sequence of $i_n$ once gives a fiber sequence with maps $q_n$ and $\delta_n$. Thus $F_nM$ is the fiber of $\delta_n$. Applying this construction to both filtrations gives the following diagram by functoriality.

![Both rows are fiber sequences. The square on the right comes from naturality of the connecting maps and induces the left vertical map on fibers.](#fig-3)
*By hypothesis, $\operatorname{gr}_n f$ is an equivalence. If $f_{n-1}$ is an equivalence, so is $\Sigma f_{n-1}$. The induced map $f_n$ on fibers is then an equivalence.*

Since $f_0$ is an equivalence between zero objects, induction shows that $f_r\colon M\to N$ is an equivalence.

In an abelian category, let $f\colon M\to N$ preserve finite filtrations by subobjects with the same endpoints as above. Write $f_n$ for its restriction at stage $n$. If the induced maps on graded pieces are isomorphisms, we can run the same induction using [[exact-sequence|short exact sequences]].

![The rows come from stage n of the filtrations on M and N. The same map of filtrations induces all three vertical maps.](#fig-4)
*Both rows are short exact. If the outer vertical maps are isomorphisms, the middle map $f_n$ is one as well.*

It follows that $f=f_r$ is an isomorphism. Since the two groups in the opening example are not isomorphic, no single map of filtrations can induce the isomorphisms between their graded pieces.

**Additive invariants.** In an essentially small abelian category the top row gives a relation in the [[grothendieck-group|Grothendieck group]],
$$
[F_nM]-[F_{n-1}M]=[\operatorname{gr}_n^F M].
$$
Summing over $n=1,\ldots,r$ cancels the intermediate terms and gives
$$
[M]=\sum_{n=1}^r[\operatorname{gr}_n^F M].
$$
The same formula holds for lengths of finite-length modules and dimensions of finite-dimensional vector spaces.

**Infinite decreasing filtrations.** What does induction tell us if there are infinitely many steps? For a prime $p$, equip $\mathbb Z$ and the ring of $p$-adic integers $\mathbb Z_p$ with their $p$-adic filtrations. The inclusion $\mathbb Z\hookrightarrow\mathbb Z_p$ induces the identity of $\mathbb Z/p$ in each nonnegative degree but is not surjective. For example, $p+1$ is prime to $p$, so $1/(p+1)$ belongs to $\mathbb Z_p$ but not to $\mathbb Z$.

For every $n\ge1$ the inclusion induces an isomorphism $\mathbb Z/p^n\mathbb Z\cong\mathbb Z_p/p^n\mathbb Z_p$. The issue is recovering the original group from these quotients.

In general, let $M,N$ be modules with decreasing filtrations by submodules starting at $F^0M=M$ and $F^0N=N$. Suppose a filtered map $f\colon M\to N$ induces isomorphisms on all graded pieces. For $n\ge1$, the filtration
$$
M/F^nM\supseteq F^1M/F^nM\supseteq\cdots\supseteq F^nM/F^nM=0
$$
has only finitely many steps and the same first $n$ graded pieces as the original filtration. Form the analogous quotient for $N$. Numbering both filtrations in reverse order from zero and applying the finite case gives
$$
M/F^nM\xrightarrow{\sim}N/F^nN\qquad(n\ge1).
$$
If both modules are complete and separated, they can be recovered as the inverse limits of these quotients.

![The original map and the inverse limit of the quotient isomorphisms form a square whose vertical maps are isomorphisms for complete separated modules.](#fig-5)
*The vertical maps and the bottom map are then isomorphisms, hence so is $f$.*

## Connections

**Connecting maps.** If two filtrations have equivalent graded pieces, must their connecting maps agree? Take the [[eilenberg-maclane-spectrum|Eilenberg–MacLane spectrum]] $A=\mathrm H\mathbb Z$. Consider two decreasing filtrations of the form $0\to A\to X$, with $F^1=A$, constant at zero for $p\ge2$ and at $X$ for $p\le0$. Write $G^p=\operatorname{gr}_F^p X$. Each row below completes $F^1\to F^0$ to a cofiber sequence.

![The top row maps A to zero. The bottom row includes A as the first summand. Both cofibers are the suspension of A. One connecting map is an equivalence, the other zero.](#fig-connect)
*The lower projection onto the second summand has the dashed inclusion as a section.*

In both cases $G^0\simeq\Sigma A$ and $G^1\simeq A$. In the top row $F^0=0$, so the connecting map is an equivalence. In the bottom row the connecting map is nullhomotopic since its composite with the projection is nullhomotopic and the projection has a section.

The spectral sequence of each [[filtration|filtration]] has the same groups on the first page, $\pi_1G^0\cong\pi_0G^1\cong\mathbb Z$. Since $F^1\to G^1$ is an equivalence, the connecting map in each row induces the differential $\mathrm{d}_1\colon\pi_1G^0\to\pi_0G^1$. It is an isomorphism in the top row and zero in the bottom row.

**Normal cones.** For an ideal $I$ of a commutative ring $A$, the inclusion $I^mI^n\subseteq I^{m+n}$ gives a multiplication on the graded pieces of $F^nA=I^n$ for $n\ge0$. The spectrum of this [[associated-graded-algebra|associated graded algebra]] is the [[normal-cone|normal cone]] of $\operatorname{Spec}(A/I)\hookrightarrow\operatorname{Spec}A$.

# 图源 / Figure sources

```tikz fig-q
\begin{tikzcd}[column sep=2.6em,row sep=2em]
A\arrow[r,"u"]\arrow[d] & B\arrow[d,"q"]\\
0\arrow[r] & Q\arrow[ul,phantom,very near start,"\ulcorner"]
\end{tikzcd}
```

```tikz fig-1
\begin{tikzcd}[column sep=1.9em, row sep=2.5em]
\cdots \arrow[r] & F_{n-1}X \arrow[r, "i_n"] & F_n X \arrow[r, "i_{n+1}"] \arrow[d, "q_n"', draw=teal!65!black, text=teal!65!black] & F_{n+1}X \arrow[r] \arrow[d, "q_{n+1}"', draw=teal!65!black, text=teal!65!black] & \cdots \\
& & \operatorname{gr}_n^F X \arrow[dl, dashed, "\delta_n", draw=red!62!black, text=red!62!black] & \operatorname{gr}_{n+1}^F X \arrow[dl, dashed, "\delta_{n+1}", draw=red!62!black, text=red!62!black] & \\
& \Sigma F_{n-1}X & \Sigma F_n X & &
\end{tikzcd}
```

```tikz fig-2
\begin{tikzcd}[column sep=2.1em, row sep=2.4em]
0 \arrow[r] & \{0,2\} \arrow[r, hook] \arrow[d, "\wr"', draw=teal!65!black, text=teal!65!black] & \mathbb{Z}/4 \arrow[r, two heads,"\pi"] \arrow[d, phantom, "{\not\cong}" description, text=red!62!black] & \mathbb{Z}/2 \arrow[r] \arrow[d, equal, draw=teal!65!black] & 0 \\
0 \arrow[r] & \mathbb{Z}/2 \oplus 0 \arrow[r, hook] & (\mathbb{Z}/2)^2 \arrow[r, two heads,"\mathrm{pr}_2"] & \mathbb{Z}/2 \arrow[r] \arrow[l, bend left=24, dashed, "s", draw=teal!65!black, text=teal!65!black] & 0
\end{tikzcd}
```

```tikz fig-3
\begin{tikzcd}[column sep=2.9em,row sep=2.9em]
F_nM \arrow[r,"q_n"] \arrow[d,"f_n"',teal!65!black] & \operatorname{gr}_n^F M \arrow[r,"\delta_n"] \arrow[d,"{\operatorname{gr}_n f}"'] & \Sigma F_{n-1}M \arrow[d,"{\Sigma f_{n-1}}"]\\
F_nN \arrow[r,"q'_n"'] & \operatorname{gr}_n^F N \arrow[r,"\delta'_n"'] & \Sigma F_{n-1}N
\end{tikzcd}
```

```tikz fig-4
\begin{tikzcd}[column sep=1.8em,row sep=2.4em]
0\arrow[r] & F_{n-1}M \arrow[r,hook] \arrow[d,"f_{n-1}"'] & F_nM \arrow[r,two heads] \arrow[d,"f_n",draw=teal!65!black,text=teal!65!black] & \operatorname{gr}_n^F M\arrow[r] \arrow[d,"\operatorname{gr}_n f"] & 0\\
0\arrow[r] & F_{n-1}N \arrow[r,hook] & F_nN \arrow[r,two heads] & \operatorname{gr}_n^F N \arrow[r] & 0
\end{tikzcd}
```

```tikz fig-5
\begin{tikzcd}[column sep=3.5em,row sep=2.4em]
M\arrow[r,"f"]\arrow[d,"\sim"'] & N\arrow[d,"\sim"]\\
\varprojlim_n M/F^nM\arrow[r,"\sim"'] &\varprojlim_n N/F^nN
\end{tikzcd}
```

```tikz fig-connect
\begin{tikzcd}[column sep=2.0em,row sep=1.45em]
F^1 & F^0 & G^0 & \Sigma F^1\\
A \ar[r] & 0 \ar[r] & \Sigma A\ar[r,"\sim",teal!70!black] & \Sigma A\\
A \ar[r,"{\iota_1}"'] & A\oplus\Sigma A \ar[r,"{\mathrm{pr}_2}"] & \Sigma A \ar[l,bend left=28,dashed,"{\iota_2}",teal!70!black] \ar[r,"0",red!65!black] & \Sigma A
\end{tikzcd}
```
