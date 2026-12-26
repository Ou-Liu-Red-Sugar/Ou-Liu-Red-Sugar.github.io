+++
order = 13
keywords = ["结合分次对象"]
catalog_order = 11
related = ["filtration", "associated-graded-algebra", "cofiber", "exact-triangle", "exact-sequence"]
glossary = ["I:associated graded object"]

[[references]]
author = "The Stacks Project Authors"
title = "Spectral sequences: filtered complexes"
url = "https://stacks.math.columbia.edu/tag/012K"
lang = "en"
locators = [{ locator = "§12.24 (Tag 012K)" }]
+++

# 相伴分次对象

设 $H$ 是交换群 $M$ 的子群。知道 $H$ 和 $M/H$，能否确定 $M$ 的同构类？即使子群和商群都是二阶群，$M$ 也可能是 $\mathbb Z/4$，还可能是 $(\mathbb Z/2)^2$。前者有四阶元，后者没有。

把 $0\subseteq H\subseteq M$ 看成一条[[filtration|滤链]]。对相邻两项取商，依次得到 $H$ 和 $M/H$。滤链有更多项时，也可以逐步取商。把这些商按原来的次序编号，就得到滤链的**相伴分次对象**。

取商这一步还有另一种说法。从 $M/H$ 到交换群 $P$ 的同态，恰好对应于在 $H$ 上为零的同态 $M\to P$。把包含映射 $H\hookrightarrow M$ 换成一般态射时，仍可以要求复合为零，只是还得指定一条零同伦。带有这种泛性质的对象就是余纤维。

## 定义

设范畴 $\mathcal C$ 有零对象和推出。对象 $X$ 上的升滤链由函子 $F_\bullet X\colon(\mathbb Z,\leq)\to\mathcal C$ 和从它到常值函子 $X$ 的自然变换给出。这样就指定了各步到 $X$ 的态射以及它们与滤链相容的全部同伦数据。

滤链的**相伴分次对象**是由相邻两项间态射的[[cofiber|余纤维]]组成的族。降滤链用反向的次序 $(\mathbb Z,\geq)$，分量用上标标记。两种编号下分别有
$$
\begin{aligned}
\operatorname{gr}_n^F X&=\operatorname{cofib}(F_{n-1}X\to F_nX),\\
\operatorname{gr}_F^n X&=\operatorname{cofib}(F^{n+1}X\to F^nX).
\end{aligned}
$$

下文的有限滤链都在两端作常值延拓。

## 例子

**稳定范畴.** 在[[stable-category|稳定范畴]]中，每一步的余纤维序列都能延长，给出从分次项到前一项的纬悬的连接态射。

![沿滤链的每一步取余纤维，连接态射从该分次项指向前一项的纬悬。](#fig-1)
*从 $i_n$ 开始，接上 $q_n$ 和虚线标出的 $\delta_n$，投影到同伦范畴后就得到正合三角。*

例如，母题谱的[[slice-filtration|切片滤链]]是降滤链，相邻两项之间的态射为 $f_{j+1}E\to f_jE$。第 $j$ 切片就是第 $j$ 次分量 $\operatorname{cofib}(f_{j+1}E\to f_jE)$。

**Abel 范畴.** 在 [[abelian-category|Abel 范畴]]中，映射生象是静止的，因而相容性化为复合的等式，余纤维就是经典的余核。取 $M$ 的子对象组成的滤链时，这个余核就是相邻两项的商。
$$
\begin{aligned}
F_{n-1}M\subseteq F_nM
&\quad\Longrightarrow\quad \operatorname{gr}_n^F M=F_nM/F_{n-1}M,\\
F^{n+1}M\subseteq F^nM
&\quad\Longrightarrow\quad \operatorname{gr}_F^n M=F^nM/F^{n+1}M.
\end{aligned}
$$
对模，常把这些分量写成分次直和，例如 $\bigoplus_n\operatorname{gr}_n^F M$。

**两种扩张.** 在开头的两个群里分别取子群 $\{0,2\}$ 和 $(\mathbb Z/2)\oplus0$。把 $0,H,M$ 依次编号为 $0,1,2$，则两条滤链的一次和二次分量都同构于 $\mathbb Z/2$。

![两条短正合列的首尾非零项分别同构，中间的两个群不同构。下排虚线给出截面。](#fig-2)
*上排取模 $2$ 的余数，下排投影到第二个分量。虚线是截面 $s(b)=(0,b)$。*

上排的商映射为什么没有截面？商群的生成元只有 $1$ 和 $3$ 两个提升，它们的阶都是 $4$，而截面必须把生成元送到二阶元。这个不分裂的扩张代表 $\operatorname{Ext}^1_{\mathbb Z}(\mathbb Z/2,\mathbb Z/2)\cong\mathbb Z/2$ 中的非零类。

**向量空间.** 对域上的向量空间，有限滤链 $0=F_0V\subseteq\cdots\subseteq F_rV=V$ 的每一步都分裂。在每个 $F_nV$ 中为 $F_{n-1}V$ 选一个补空间，就得到
$$
V\cong\bigoplus_{n=1}^r\operatorname{gr}_n^F V.
$$
这个同构一般依赖于补空间的选择。

## 性质

**用分次项判别等价.** 在开头的例子中，我们只比较了各次分量。若这些比较都由同一个滤链态射诱导，结果就不同了。设稳定范畴中的两条升滤链都从 $F_0=0$ 开始，分别以 $F_rM=M$ 和 $F_rN=N$ 结束。给定滤链之间的自然变换 $f$，记它在第 $n$ 步的分量为 $f_n$。若每个 $\operatorname{gr}_n f$ 都是等价，则每个 $f_n$ 都是等价。

**证明.** 回到第一张图，$F_nM$ 正是连接态射 $\delta_n$ 的纤维。连接态射的自然性给出下图。

![两行都是纤维序列。右方块由连接态射的自然性给出，左边的竖箭头是它在纤维上诱导的态射。](#fig-3)
*若 $f_{n-1}$ 是等价，则右边的两条竖箭头都是等价，因而纤维之间的 $f_n$ 也是等价。*

从 $f_0\colon0\to0$ 开始逐步归纳，便知 $f_r\colon M\to N$ 是等价。

在 Abel 范畴中，若 $f\colon M\to N$ 保持这样的有限子对象滤链，记它在第 $n$ 步的限制为 $f_n$。此时可直接用短正合列完成同样的归纳。

![两条滤链的第 n 步给出两行短正合列，左右两列是同构时，中列也是同构。](#fig-4)
*两行都是短正合列。左边和右边的竖箭头若是同构，中间的 $f_n$ 也是同构。*

**加性不变量.** 在本质小的 Abel 范畴中，把上排各步给出的关系在 [[grothendieck-group|Grothendieck 群]]中相加，得到
$$
[M]=\sum_{n=1}^r[\operatorname{gr}_n^F M].
$$
对有限长模取长度，对有限维向量空间取维数，也都得到同样的加法公式。

**无穷降滤链.** 取素数 $p$，给 $\mathbb Z$ 和 $\mathbb Z_p$ 都取 $p$-进滤链。包含 $\mathbb Z\hookrightarrow\mathbb Z_p$ 在每个分次项上都是 $\mathbb Z/p$ 的恒等映射，却不是满射。例如 $p+1$ 与 $p$ 互素，所以 $1/(p+1)$ 是 $p$-进整数，却不是整数。

对每个 $n\ge1$，这个包含都诱导同构 $\mathbb Z/p^n\mathbb Z\cong\mathbb Z_p/p^n\mathbb Z_p$。问题在于能否从这些商群恢复原群。

一般地，设模 $M,N$ 带有降滤链，且 $F^0M=M$，$F^0N=N$。若保持滤链的同态 $f\colon M\to N$ 在每个分次项上诱导同构，对商模上的有限滤链应用上面的结论，便得到
$$
M/F^nM\xrightarrow{\sim}N/F^nN\qquad(n\ge1).
$$
若两个模都完备且分离，就能从这些商模的逆极限恢复原来的模。

![原同态与商模同构的逆极限组成方块，完备且分离时两边的典范映射都是同构。](#fig-5)
*此时两条竖箭头和下边的箭头都是同构，所以 $f$ 也是同构。*

## 关联

**法锥.** 在交换环 $A$ 中取理想 $I$。由于 $I^mI^n\subseteq I^{m+n}$，降滤链 $F^nA=I^n$（$n\ge0$）的相伴分次对象带有乘法。取所得[[associated-graded-algebra|相伴分次代数]]的谱，得到闭浸入 $\operatorname{Spec}(A/I)\hookrightarrow\operatorname{Spec}A$ 的[[normal-cone|法锥]]。

**谱序列与扩张.** 在稳定范畴中，对滤链的余纤维序列施以同调理论，所得长正合列可以组成谱序列。例如，设上链复形 $K$ 带有有限降滤链。当 $p$ 充分小时，$F^pK=K$。当 $p$ 充分大时，$F^pK=0$。采用上同调编号，有
$$
\begin{aligned}
E_1^{p,q}&=H^{p+q}(\operatorname{gr}_F^pK),\\
E_\infty^{p,q}&\cong\operatorname{gr}_F^p H^{p+q}(K).
\end{aligned}
$$
这里上同调群的滤链由 $H^j(F^pK)\to H^j(K)$ 的像给出。因此，即使知道了 $E_\infty$，仍可能要解决扩张问题。

把开头的两个群放在零次，用 $F^p=F_{2-p}$ 把升滤链改记为降滤链。两条谱序列都只有 $(p,q)=(0,0),(1,-1)$ 两项非零。它们的总次数都是 $0$，而每个微分把总次数提高 $1$，所以微分全为零。各页分别同构，零次上同调群却不同构。

# associated graded object

Let $H$ be a subgroup of an abelian group $M$. Do $H$ and $M/H$ determine $M$ up to isomorphism? Even if both have order two, $M$ could be $\mathbb Z/4$ or $(\mathbb Z/2)^2$. Only the first group has an element of order four.

Regard $0\subseteq H\subseteq M$ as a [[filtration|filtration]]. The successive quotients are $H$ and $M/H$, in that order. The same construction works with more steps. The family of successive quotients indexed by their degrees is the **associated graded object** of the filtration.

There is another way to describe the quotient. Maps from $M/H$ to an abelian group $P$ correspond to homomorphisms $M\to P$ that vanish on $H$. Replacing the inclusion $H\hookrightarrow M$ by an arbitrary morphism, we can still ask that the composite be zero, now with a specified nullhomotopy. The cofiber has this universal property.

## Definition

Let $\mathcal C$ be a category with a zero object and pushouts. An increasing filtration on $X$ consists of a functor $F_\bullet X\colon(\mathbb Z,\leq)\to\mathcal C$ and a natural transformation to the constant functor at $X$. This specifies the maps from all stages to $X$ together with their coherences.

The **associated graded object** is the family of [[cofiber|cofibers]] of the maps between consecutive stages. A decreasing filtration uses the reverse order $(\mathbb Z,\geq)$ and superscripts. In the two conventions, respectively,
$$
\begin{aligned}
\operatorname{gr}_n^F X&=\operatorname{cofib}(F_{n-1}X\to F_nX),\\
\operatorname{gr}_F^n X&=\operatorname{cofib}(F^{n+1}X\to F^nX).
\end{aligned}
$$

We extend finite filtrations by constants at both ends.

## Examples

**Stable categories.** In a [[stable-category|stable category]], the cofiber sequence at each step extends by a connecting map from the graded piece to the suspension of the preceding stage.

![Each graded piece is the cofiber of one step, with a connecting map to the suspension of the preceding stage.](#fig-1)
*Starting with $i_n$ and continuing along $q_n$ and the dashed connecting map $\delta_n$ gives an exact triangle in the homotopy category.*

For instance, the [[slice-filtration|slice filtration]] of a motivic spectrum is a decreasing filtration with maps $f_{j+1}E\to f_jE$. The $j$th slice is precisely the graded piece $\operatorname{cofib}(f_{j+1}E\to f_jE)$.

**Abelian categories.** In an [[abelian-category|abelian category]], mapping anima are discrete. The coherence data reduce to equalities of composites, and a cofiber is an ordinary cokernel. For a filtration by subobjects of $M$, this cokernel is the quotient of consecutive terms.
$$
\begin{aligned}
F_{n-1}M\subseteq F_nM
&\quad\Longrightarrow\quad \operatorname{gr}_n^F M=F_nM/F_{n-1}M,\\
F^{n+1}M\subseteq F^nM
&\quad\Longrightarrow\quad \operatorname{gr}_F^n M=F^nM/F^{n+1}M.
\end{aligned}
$$
For modules we often write this family as a graded direct sum, for instance $\bigoplus_n\operatorname{gr}_n^F M$.

**Two extensions.** In the two groups above, take the subgroups $\{0,2\}$ and $(\mathbb Z/2)\oplus0$, respectively. Index $0,H,M$ by $0,1,2$. Both filtrations have $\mathbb Z/2$ in degrees one and two.

![The outer nonzero terms of the two short exact sequences are isomorphic in pairs. The middle groups are not isomorphic. The lower row has a section.](#fig-2)
*The top quotient is reduction modulo $2$. The bottom quotient is the second projection with section $s(b)=(0,b)$.*

Why is there no section in the top row? The generator of the quotient lifts only to $1$ and $3$, both of order four. A section would have to lift it to an element of order two. This nonsplit extension represents the nonzero class in $\operatorname{Ext}^1_{\mathbb Z}(\mathbb Z/2,\mathbb Z/2)\cong\mathbb Z/2$.

**Vector spaces.** Over a field each step of a finite filtration $0=F_0V\subseteq\cdots\subseteq F_rV=V$ splits. Choosing a complement to $F_{n-1}V$ in each $F_nV$ gives
$$
V\cong\bigoplus_{n=1}^r\operatorname{gr}_n^F V.
$$
This isomorphism generally depends on the choices.

## Properties

**Detecting equivalences.** In the opening example we compared the graded pieces separately. The conclusion changes if the comparisons come from a single map of filtrations. In a stable category let two increasing filtrations begin at $F_0=0$ and end at $F_rM=M$ and $F_rN=N$. Let $f_n$ be the component at stage $n$ of a natural transformation $f$ between them. If each $\operatorname{gr}_n f$ is an equivalence, then so is each $f_n$.

**Proof.** In the first diagram $F_nM$ is the fiber of the connecting map $\delta_n$. Naturality of the connecting maps gives the diagram below.

![Both rows are fiber sequences. The square on the right comes from naturality of the connecting maps and induces the left vertical map on fibers.](#fig-3)
*If $f_{n-1}$ is an equivalence, the two vertical maps on the right are equivalences. Hence the induced map $f_n$ on fibers is an equivalence.*

Since $f_0$ is an equivalence between zero objects, induction shows that $f_r\colon M\to N$ is an equivalence.

In an abelian category let $f\colon M\to N$ preserve finite filtrations by subobjects with the same endpoints as above. Write $f_n$ for its restriction at stage $n$. Short exact sequences give the analogous induction.

![The two short exact sequences at stage n form a commutative diagram. If the outer vertical maps are isomorphisms, so is the middle one.](#fig-4)
*Both rows are short exact. If the outer vertical maps are isomorphisms, the middle map $f_n$ is one as well.*

**Additive invariants.** In an essentially small abelian category, summing the relations from the top rows in the [[grothendieck-group|Grothendieck group]] gives
$$
[M]=\sum_{n=1}^r[\operatorname{gr}_n^F M].
$$
The same formula holds for lengths of finite-length modules and dimensions of finite-dimensional vector spaces.

**Infinite decreasing filtrations.** For a prime $p$, equip $\mathbb Z$ and $\mathbb Z_p$ with their $p$-adic filtrations. The inclusion $\mathbb Z\hookrightarrow\mathbb Z_p$ induces the identity of $\mathbb Z/p$ on each graded piece but is not surjective. For example, $p+1$ is prime to $p$, so $1/(p+1)$ belongs to $\mathbb Z_p$ but not to $\mathbb Z$.

For every $n\ge1$ the inclusion induces an isomorphism $\mathbb Z/p^n\mathbb Z\cong\mathbb Z_p/p^n\mathbb Z_p$. The issue is recovering the original group from these quotients.

In general, let $M,N$ be modules with decreasing filtrations starting at $F^0M=M$ and $F^0N=N$. If a filtered map $f\colon M\to N$ induces isomorphisms on all graded pieces, the finite case applied to the filtrations on the quotients gives
$$
M/F^nM\xrightarrow{\sim}N/F^nN\qquad(n\ge1).
$$
If both modules are complete and separated, they can be recovered as the inverse limits of these quotients.

![The original map and the inverse limit of the quotient isomorphisms form a square whose vertical maps are isomorphisms for complete separated modules.](#fig-5)
*The vertical maps and the bottom map are then isomorphisms, hence so is $f$.*

## Connections

**Normal cones.** For an ideal $I$ of a commutative ring $A$, the inclusion $I^mI^n\subseteq I^{m+n}$ gives a multiplication on the graded pieces of $F^nA=I^n$ for $n\ge0$. The spectrum of this [[associated-graded-algebra|associated graded algebra]] is the [[normal-cone|normal cone]] of $\operatorname{Spec}(A/I)\hookrightarrow\operatorname{Spec}A$.

**Spectral sequences and extensions.** In a stable category the long exact sequences obtained by applying a homology theory to the cofiber sequences of a filtration assemble into a spectral sequence. For example, let $K$ be a cochain complex with a finite decreasing filtration. The filtration is $K$ for $p\ll0$ and zero for $p\gg0$. In cohomological indexing we have
$$
\begin{aligned}
E_1^{p,q}&=H^{p+q}(\operatorname{gr}_F^pK),\\
E_\infty^{p,q}&\cong\operatorname{gr}_F^p H^{p+q}(K).
\end{aligned}
$$
The filtration on $H^j(K)$ is given by the images of $H^j(F^pK)\to H^j(K)$. Thus recovering cohomology from $E_\infty$ can still involve extension problems.

Place the two groups from the opening example in degree zero and reindex their filtrations by $F^p=F_{2-p}$. In both spectral sequences the only nonzero terms occur at $(p,q)=(0,0),(1,-1)$, both of total degree zero. Every differential raises total degree by one and therefore vanishes. The pages are isomorphic, but the degree-zero cohomology groups are not.

# 图源 / Figure sources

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
